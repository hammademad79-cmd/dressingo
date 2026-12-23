# -*- coding: utf-8 -*-
"""Remove the 137 finished models (89 Pijamoni + 48 UST GRUP) from the site (23 Dec 2026)."""
import csv, glob, io, json, os, re, sys
CODES = set(sys.argv[1].split(",")) if len(sys.argv) > 1 else set()
if not CODES:
    CODES = set(json.load(open("tools/rm137_codes.json")))
log = []
# 1) catalog.json
p = "data/catalog.json"
d = json.load(open(p, encoding="utf-8"))
ms = d["models"] if isinstance(d, dict) else d
cat_of = lambda m: m.get("cat")
old_cnt = {}
for m in ms: old_cnt[cat_of(m)] = old_cnt.get(cat_of(m), 0) + 1
before = len(ms)
ms2 = [m for m in ms if str(m.get("c", "")).strip() not in CODES]
if isinstance(d, dict): d["models"] = ms2
else: d = ms2
new_cnt = {}
for m in ms2: new_cnt[cat_of(m)] = new_cnt.get(cat_of(m), 0) + 1
log.append("catalog.json: %d -> %d models" % (before, len(ms2)))
open(p, "w", encoding="utf-8", newline="").write(json.dumps(d, ensure_ascii=False, separators=(",", ":")))
old_total_full = before; new_total_full = len(ms2)
old_total_site = before - old_cnt.get("kids", 0); new_total_site = new_total_full - new_cnt.get("kids", 0)
# 2) prices.json
p = "data/prices.json"
d = json.load(open(p, encoding="utf-8"))
gone = [c for c in CODES if c in d.get("p", {})]
for c in CODES:
    d.get("p", {}).pop(c, None)
    d.get("sizes", {}).pop(c, None)
log.append("prices.json: removed %d price rows" % len(gone))
open(p, "w", encoding="utf-8", newline="").write(json.dumps(d, ensure_ascii=False, separators=(",", ":")))
# 3) sitemap.xml
p = "sitemap.xml"
s = open(p, encoding="utf-8").read()
n = 0
for c in CODES:
    pat = re.compile(r"<url>(?:(?!</url>).)*?/model/" + re.escape(c) + r"\.html.*?</url>\s*", re.S)
    n += len(pat.findall(s)); s = pat.sub("", s)
log.append("sitemap.xml: removed %d urls" % n)
open(p, "w", encoding="utf-8", newline="").write(s)
# 4) wa-feed/feed.csv
p = "wa-feed/feed.csv"
if os.path.exists(p):
    raw = open(p, encoding="utf-8", newline="").read()
    rows = list(csv.reader(io.StringIO(raw)))
    head, body = rows[0], rows[1:]
    body2 = [r for r in body if r and str(r[0]).strip() not in CODES]
    log.append("wa-feed/feed.csv: removed %d rows" % (len(body) - len(body2)))
    out = io.StringIO(); w = csv.writer(out, lineterminator="\r\n"); w.writerow(head); w.writerows(body2)
    open(p, "w", encoding="utf-8", newline="").write(out.getvalue())
# 5) delete files
files = []
for c in CODES:
    for g in ("model/%s.html" % c, "img/p/w-%s-*.webp" % c, "img/p/*-%s-*.webp" % c,
              "wa-feed/img/w-%s-*.jpg" % c, "wa-feed/img/*-%s-*.jpg" % c):
        files += glob.glob(g)
files = sorted(set(files))
for f in files: os.remove(f)
log.append("deleted %d files" % len(files))
# 6) strip cards + counters from text files
changed_cats = {k: (old_cnt[k], new_cnt.get(k, 0)) for k in old_cnt if new_cnt.get(k, 0) != old_cnt[k]}
edited = []; remains = {}
for root, dirs, fs in os.walk("."):
    dirs[:] = [x for x in dirs if x not in (".git", "node_modules", ".github")]
    for fn in fs:
        if not fn.endswith((".html", ".js", ".txt", ".xml", ".json")): continue
        path = os.path.join(root, fn)
        if path.startswith("./data/catalog.json") or path.startswith("./data/prices.json") or path == "./sitemap.xml": continue
        try: s = open(path, encoding="utf-8").read()
        except Exception: continue
        s0 = s
        for c in CODES:
            ec = re.escape(c)
            s = re.sub(r'<article\b[^>]*>(?:(?!</article>).)*?</article>',
                       lambda m, ec=ec: "" if re.search(r'model/' + ec + r'\.html', m.group(0)) else m.group(0), s, flags=re.S)
            s = re.sub(r'<a class="hs-card" href="model/' + ec + r'\.html">.*?</a>', "", s, flags=re.S)
        if old_total_site != new_total_site:
            s = s.replace("{:,}".format(old_total_site), "{:,}".format(new_total_site))
        if old_total_full != new_total_full:
            s = s.replace("{:,}".format(old_total_full), "{:,}".format(new_total_full))
        for cat, (o, nw) in changed_cats.items():
            s = s.replace("%d موديل" % o, "%d موديل" % nw).replace("%d models" % o, "%d models" % nw).replace("c:'%d'" % o, "c:'%d'" % nw)
        if s != s0:
            open(path, "w", encoding="utf-8", newline="").write(s); edited.append(path)
        hit = [c for c in CODES if c in s]
        if hit: remains[path] = hit[:5]
log.append("counts: site %d->%d, full %d->%d; cats %s" % (old_total_site, new_total_site, old_total_full, new_total_full, changed_cats))
log.append("edited %d text files" % len(edited))
log.append("files still mentioning removed codes: %s" % json.dumps(remains, ensure_ascii=False)[:1500])
print("\n".join(log))
