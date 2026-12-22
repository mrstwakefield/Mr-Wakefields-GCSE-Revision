"""Fails if the site uses an emoji newer than Emoji 11 (2018): older school Windows 10 computers show those as empty squares.
Run with:  pip install emoji && python tests/check_emoji.py"""
import sys, pathlib, emoji

ROOT = pathlib.Path(__file__).resolve().parent.parent
FILES = ["index.html", "styles.css", "extras.js", "content.js", "card-data.js", "content-extra.js", "guide.html", "editor.html"]
# Old emoji that are only there so saves from older versions get switched to the safe ones.
ALLOWED = {"🩺", "🪔"}

bad = []
for name in FILES:
    f = ROOT / name
    if not f.exists():
        continue
    for n, line in enumerate(f.read_text(encoding="utf-8").splitlines(), 1):
        for m in emoji.emoji_list(line):
            e = m["emoji"]
            d = emoji.EMOJI_DATA.get(e) or emoji.EMOJI_DATA.get(e.replace("️", ""))
            if d and d["E"] > 11 and e not in ALLOWED:
                bad.append(f"  {name}:{n}  {e}  (Emoji {d['E']})")

if bad:
    print("These emoji are too new for older Windows 10 computers (they'll show as squares):")
    print("\n".join(bad))
    sys.exit(1)
print("✓ All emoji are Emoji 11 or older")
