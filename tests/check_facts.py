"""Checks that the same study is described with the same numbers everywhere on the site.

A lot of the content has been written at different times, so a study's sample size or result can
drift (e.g. 18 divers in one place and 20 in another). This finds those clashes.

1. FACTS: for each key study, any sentence that names that study (and no other) and gives a number
   in the listed form must use one of the allowed values.
2. HILO: every Higher or Lower answer must appear in its own explanation.

Some games show deliberately false statements (the Escape Room's "pick the FALSE one", wrong
options in quizzes). Those sentences are listed in DELIBERATELY_FALSE so they don't count.

Run:  python3 tests/check_facts.py
"""
import json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
FILES = ["content.js", "card-data.js", "content-extra.js", "extras.js", "index.html"]

# (study name as written, regex with one number group, allowed values)
FACTS = [
    ("Milgram", r"(\d+)\s*(?:volts|V)\b", {15, 300, 450}),
    ("Milgram", r"(\d+)%", {65, 35, 100}),
    ("Milgram", r"(\d+) (?:American )?men\b", {40}),
    ("Godden", r"(\d+) (?:divers|participants)\b", {18}),
    ("Peterson", r"(\d+) seconds", {3, 6, 9, 12, 15, 18}),
    ("Asch", r"(\d+(?:\.\d+)?)%", {75, 25, 5, 32, 33, 36.8, 37}),
    ("Piliavin", r"(\d+)%", {95, 50}),
    ("Bartlett", r"(\d+) (?:English |Cambridge )?(?:students|participants)", {20}),
    ("Hughes", r"(\d+)%", {90, 62}),
    ("Dweck", r"(\d+) students", {48}),
    ("Bahrick", r"(\d+) (?:people|participants)", {392, 400}),
    ("Kaij", r"(\d+(?:\.\d+)?)%", {54, 54.2, 28, 100}),
    ("Kaij", r"(\d+) (?:male )?(?:twin )?pairs", {174}),
    ("Kendler", r"(\d+)%", {48, 33}),
    ("Wiles", r"(\d+)%", {46, 22}),
    ("Wiles", r"(\d+) (?:adults|participants|people)", {469}),
    ("Yuki", r"(\d+) Japanese", {95}),
    ("Yuki", r"(\d+) American", {118}),
    ("Miller", r"7 ± (\d)", {2}),
]
STUDIES = sorted({f[0] for f in FACTS} | {"Murdock", "Loftus", "Latané", "Penfield", "Tulving", "Gibson", "Piaget", "McGarrigle", "Sperry", "Broca"})

# deliberately false statements used as wrong options (kept so they don't fail the check)
DELIBERATELY_FALSE = [
    "MZ twins had a 100% chance and DZ twins a 0% chance",
    "MZ and DZ twins had the same chance (about 40%)",
    "MZ twins had a 33% chance and DZ twins a 48% chance",
]
# sentences that name a study but give a later study's figures for it ("... – supporting Kaij")
ABOUT_OTHER = re.compile(r"(supporting|challenging|supports|challenges) (Kaij|Milgram|Asch|Piaget|Murdock|Bartlett)\b")


def strings(text):
    """Every quoted string in a JS/JSON file."""
    for m in re.finditer(r'"((?:[^"\\\n]|\\.){8,})"|`([^`]{8,})`', text):
        yield next(g for g in m.groups() if g)


def sentences(s):
    # split into sentences, but not after "et al." or "e.g.", and also between items of a list ("a","b")
    return [x for x in re.split(r'(?<!\bal\.)(?<!e\.g\.)(?<=[.!?;])\s+|\\n|\n|",\s*"|"\]', s) if x.strip()]


def main():
    problems = []
    texts = {f: (ROOT / f).read_text(encoding="utf8") for f in FILES}
    for f, text in texts.items():
        for s in strings(text):
            for sent in sentences(s):
                if any(x in sent for x in DELIBERATELY_FALSE) or ABOUT_OTHER.search(sent):
                    continue
                named = [st for st in STUDIES if st in sent]
                if len(named) != 1:
                    continue
                for study, pat, ok in FACTS:
                    if study != named[0]:
                        continue
                    for m in re.finditer(pat, sent):
                        v = float(m.group(1))
                        if v not in {float(x) for x in ok}:
                            problems.append(f"{f}: {study} given as {m.group(0)!r} (expected one of {sorted(ok)}):\n      {sent[:160]}")

    # Higher or Lower: the real answer must appear in its own explanation
    ex = texts["extras.js"]
    block = ex[ex.index("const HILO = ["):]
    block = block[:block.index("\n];") + 3]
    for line in block.splitlines():
        line = line.strip().rstrip(",")
        if not line.startswith('["'):
            continue
        try:
            t, q, lo, hi, fmt, why = json.loads(line)
        except Exception:
            continue
        def shown(n):
            forms = {str(n), f"{n:,}"}
            if isinstance(n, float) and n.is_integer():
                forms |= {str(int(n)), f"{int(n):,}"}
            return any(re.search(r"(?<![\d.,])" + re.escape(x) + r"(?![\d])", why) for x in forms)
        missing = [n for n in {lo, hi} if not shown(n)]
        if missing:
            problems.append(f"extras.js HILO: answer {lo}–{hi} isn't in the explanation:\n      {q} → {why}")

    if problems:
        print(f"✗ {len(problems)} fact clash(es):")
        for p in problems:
            print("  - " + p)
        sys.exit(1)
    print("✓ Study facts are consistent across the site")


if __name__ == "__main__":
    main()
