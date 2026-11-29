"""Merge the checked multiple-choice wrong answers (scratch JSON files) into content.js as window.FOUNT_WRONG.
Usage: python3 tools/merge-wrong.py path/to/wrong/*.json   (then run tools/stamp-content.py)"""
import json, re, sys
p = "content.js"; src = open(p, encoding="utf8").read()
m = re.search(r"window\.FOUNT_WRONG=(\{.*?\});\n", src, re.S)
cur = json.loads(m.group(1)) if m else {}
for f in sys.argv[1:]:
    data = json.load(open(f, encoding="utf8"))
    for k, v in data.items():
        assert isinstance(v, list) and len(v) == 3 and all(isinstance(x, str) and x.strip() for x in v), (f, k)
    cur.update(data)
line = "window.FOUNT_WRONG=" + json.dumps(cur, ensure_ascii=False, separators=(",", ":")) + ";\n"
src = src.replace(m.group(0), line) if m else src.rstrip("\n") + "\n" + line
open(p, "w", encoding="utf8").write(src)
print(len(cur), "cards with checked wrong answers")
