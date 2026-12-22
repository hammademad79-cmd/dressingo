# -*- coding: utf-8 -*-
"""Remove the 8975 series (9 models) completely from the site (22 Dec 2026).

- data/catalog.json, data/prices.json, sitemap.xml, wa-feed/feed.csv
- model pages, webp photos, wa-feed jpgs
- counts: 1,185 -> 1,176 (site), 1,187 -> 1,178 (full catalogue incl. kids),
  women's section 217 -> 208
"""
import csv
import glob
import io
import json
import os
import re
import sys

os.chdir(sys.argv[1] if len(sys.argv) > 1 else ".")
CODES = ["8975-%d" % i for i in range(1, 10)]
IDS = {"w-" + c for c in CODES}
log = []

# 1) catalog.json
p = "data/catalog.json"
d = json.load(open(p, encoding="utf-8"))
before = len(d["models"])
d["models"] = [m for m in d["models"] if m.get("id") not in IDS]
log.append("catalog.json: removed %d of %d models (-> %d)" % (before - len(d["models"]), before, len(d["models"])))
open(p, "w", encoding="utf-8", newline="").write(json.dumps(d, ensure_ascii=False, separators=(",", ":")))

# 2) prices.json
p = "data/prices.json"
d = json.load(open(p, encoding="utf-8"))
gone = [c for c in CODES if c in d.get("p", {})]
for c in gone:
    del d["p"][c]
for c in CODES:
    d.get("sizes", {}).pop(c, None)
log.append("prices.json: removed %d price rows" % len(gone))
open(p, "w", encoding="utf-8", newline="").write(json.dumps(d, ensure_ascii=False, separators=(",", ":")))

# 3) sitemap.xml
p = "sitemap.xml"
s = open(p, encoding="utf-8").read()
pat = re.compile(r"<url>(?:(?!</url>).)*?/model/8975-[1-9]\.html.*?</url>\s*", re.S)
n = len(pat.findall(s))
s = pat.sub("", s)
log.append("sitemap.xml: removed %d urls" % n)
open(p, "w", encoding="utf-8", newline="").write(s)

# 4) wa-feed/feed.csv
p = "wa-feed/feed.csv"
raw = open(p, encoding="utf-8", newline="").read()
rows = list(csv.reader(io.StringIO(raw)))
head, body = rows[0], rows[1:]
body2 = [r for r in body if r and not r[0].startswith("8975-")]
log.append("wa-feed/feed.csv: removed %d rows" % (len(body) - len(body2)))
out = io.StringIO()
w = csv.writer(out, lineterminator="\r\n")
w.writerow(head)
w.writerows(body2)
open(p, "w", encoding="utf-8", newline="").write(out.getvalue())

# 5) delete files
files = []
for g in ("model/8975-*.html", "img/p/w-8975-*.webp", "wa-feed/img/w-8975-*.jpg"):
    files += sorted(glob.glob(g))
for f in files:
    os.remove(f)
log.append("deleted %d files: %s" % (len(files), ", ".join(files)))

# 6) text files: strip any 8975 card/block + update counts
remains = []
edited = []
for root, dirs, fs in os.walk("."):
    dirs[:] = [x for x in dirs if x not in (".git", "node_modules", ".github")]
    for fn in fs:
        if not fn.endswith((".html", ".js", ".txt", ".xml")):
            continue
        path = os.path.join(root, fn)
        s = open(path, encoding="utf-8").read()
        s0 = s
        s = re.sub(r'<article\b[^>]*data-code="8975-[1-9]"[^>]*>.*?</article>', "", s, flags=re.S)
        s = re.sub(r'<a class="hs-card" href="model/8975-[1-9]\.html">.*?</a>', "", s, flags=re.S)
        s = s.replace("1,185", "1,176")
        s = s.replace("1,187", "1,178")
        s = s.replace("217 \u0645\u0648\u062f\u064a\u0644", "208 \u0645\u0648\u062f\u064a\u0644")
        s = s.replace("217 models", "208 models")
        s = s.replace("c:'217'", "c:'208'")
        if s != s0:
            open(path, "w", encoding="utf-8", newline="").write(s)
            edited.append(path)
        if "8975" in s:
            remains.append(path)
log.append("text files edited (%d): %s" % (len(edited), ", ".join(sorted(edited))))
log.append("files still mentioning 8975: %s" % (", ".join(sorted(remains)) or "none"))
print("\n".join(log))
