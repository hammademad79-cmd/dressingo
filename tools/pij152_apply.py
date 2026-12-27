#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""إضافة 152 موديل Pijamoni جديد (141 نسائي + 11 رجالي): صور نظيفة + catalog/prices/groups + عدّادات + صفحات + sitemap."""
import json, os, re, subprocess, sys, glob, shutil, zipfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
log = []

def note(s):
    print(s); log.append(str(s))

DATA_ID = "17a5rk34xdmltaqKhU7HYwEg7j-qx_kiH"
os.makedirs("/tmp/pijzips", exist_ok=True)
_dj = "/tmp/pijzips/pij152_data.json"
if not os.path.exists(_dj):
    r = subprocess.run(["gdown", "--id", DATA_ID, "-O", _dj], capture_output=True, text=True)
    if r.returncode != 0:
        raise SystemExit("data download failed: " + (r.stderr or r.stdout)[-300:])
sd = json.load(open(_dj, encoding="utf-8"))
models_new = sd["models"]
fix_sizes = sd.get("fix", {})

# 1) download zips from Drive -> img/p
os.makedirs("img/p", exist_ok=True)
os.makedirs("/tmp/pijzips", exist_ok=True)
for zid in sd.get("zips", []):
    out = "/tmp/pijzips/%s.zip" % zid
    if not os.path.exists(out):
        r = subprocess.run(["gdown", "--id", zid, "-O", out], capture_output=True, text=True)
        note("gdown %s rc=%s %s" % (zid, r.returncode, (r.stderr or r.stdout)[-200:].replace("\n", " ")))
        if r.returncode != 0:
            raise SystemExit("download failed for " + zid)
    with zipfile.ZipFile(out) as z:
        z.extractall("/tmp/pijimgs")
imgs = glob.glob("/tmp/pijimgs/*.webp")
note("images extracted: %d" % len(imgs))
for f in imgs:
    shutil.copyfile(f, os.path.join("img/p", os.path.basename(f)))

# 2) catalog.json
cat = json.load(open("data/catalog.json", encoding="utf-8"))
have = {str(m.get("c")) for m in cat["models"]}
added = 0
for m0 in models_new:
    c = str(m0["c"])
    if c in have:
        continue
    catk = "men" if m0.get("k") == "m" else "women"
    mid = ("m-" if catk == "men" else "w-") + c
    m = {"id": mid, "c": c, "cat": catk, "g": m0["g"], "img": ["img/p/%s-0.webp" % mid],
         "w": 1080, "h": 1440, "sizes": m0["s"], "p": m0["p"], "u": "للطقم", "n": m0.get("n", 6),
         "fabric": m0["f"], "colors": m0["col"]}
    idx = max([i for i, x in enumerate(cat["models"]) if x.get("cat") == catk], default=len(cat["models"]) - 1)
    cat["models"].insert(idx + 1, m)
    added += 1
for m in cat["models"]:
    if str(m.get("c")) in fix_sizes:
        m["sizes"] = fix_sizes[str(m.get("c"))]
json.dump(cat, open("data/catalog.json", "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
note("catalog: added %d, total models %d" % (added, len(cat["models"])))

# 3) prices.json
pr = json.load(open("data/prices.json", encoding="utf-8"))
for m in models_new:
    pr.setdefault("p", {})[str(m["c"])] = [m["p"], 2, m.get("n", 6)]
if isinstance(pr.get("sizes"), dict):
    for c, s in fix_sizes.items():
        pr["sizes"][c] = s
json.dump(pr, open("data/prices.json", "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
note("prices: %d entries" % len(pr["p"]))

# 4) groups.json
gr = json.load(open("data/groups.json", encoding="utf-8"))
codes = gr.setdefault("codes", {}).setdefault("pijamoni", [])
for m in models_new:
    if str(m["c"]) not in codes:
        codes.append(str(m["c"]))
json.dump(gr, open("data/groups.json", "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
note("groups pijamoni codes: %d" % len(codes))

# 5) counters + sw version
REPL = [
    ("840 موديل", "992 موديل"), ("840 models", "992 models"),
    ("<b>139</b> موديل", "<b>280</b> موديل"), ("139 موديل", "280 موديل"),
    ("<b>58</b> موديل", "<b>69</b> موديل"), ("58 موديل", "69 موديل"),
    ("139 models", "280 models"), ("139 model", "280 model"),
    ("58 models", "69 models"), ("58 model", "69 model"),
]
files = ["index.html", "women.html", "men.html", "catalog-prices.html", "svc.js", "llms.txt",
         "about.html", "ai-faq.html", "shipping.html", "all.html",
         "en/index.html", "en/women.html", "en/men.html", "en/ai-faq.html", "en/about.html"]
for fn in files:
    if not os.path.exists(fn):
        continue
    s = open(fn, encoding="utf-8").read(); o = s
    for a, b in REPL:
        s = s.replace(a, b)
    if s != o:
        open(fn, "w", encoding="utf-8").write(s)
        note("counts updated: " + fn)
# sw bump
s = open("sw.js", encoding="utf-8").read()
m = re.search(r"var V = 'dg-v(\d+)'", s)
if m:
    nv = int(m.group(1)) + 1
    s = re.sub(r"var V = 'dg-v\d+'", "var V = 'dg-v%d'" % nv, s, count=1)
    open("sw.js", "w", encoding="utf-8").write(s)
    note("sw.js -> dg-v%d" % nv)

# 6) regenerate model pages + sitemap + offers
for tool in ("tools/generate_model_pages.py", "tools/add_offers.py"):
    if os.path.exists(tool):
        r = subprocess.run([sys.executable, tool], capture_output=True, text=True)
        note("%s rc=%s %s" % (tool, r.returncode, (r.stdout or r.stderr)[-400:].replace("\n", " ")))
        if r.returncode != 0:
            raise SystemExit("tool failed: " + tool)

# 7) verify
cat = json.load(open("data/catalog.json", encoding="utf-8"))
miss_img = [m["id"] for m in cat["models"] if not m.get("img") or not os.path.exists(m["img"][0])]
miss_page = [m["c"] for m in cat["models"] if not os.path.exists("model/%s.html" % str(m["c"]).lower())]
sm = open("sitemap.xml", encoding="utf-8").read()
note("VERIFY models=%d img_missing=%d page_missing=%d sitemap_urls=%d" % (
    len(cat["models"]), len(miss_img), len(miss_page), sm.count("<loc>")))
if miss_img:
    note("missing imgs: %s" % miss_img[:20])
if miss_page:
    note("missing pages: %s" % miss_page[:20])
# remaining stray old counts
for fn in ("index.html", "women.html", "men.html", "catalog-prices.html", "svc.js", "llms.txt"):
    if not os.path.exists(fn): continue
    s = open(fn, encoding="utf-8").read()
    left = [x for x in ("840", "139 موديل", "58 موديل") if x in s]
    if left:
        note("WARN %s still has %s" % (fn, left))

os.makedirs("qa", exist_ok=True)
open("qa/pij152_apply_report.md", "w", encoding="utf-8").write("# Pijamoni 152 add — 2026-12-27\n\n" + "\n".join("- " + x for x in log) + "\n")
