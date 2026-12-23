# -*- coding: utf-8 -*-
import json, os, re, glob
CODES = set(json.load(open("tools/rm137_codes.json")))
codes_sorted = sorted(CODES, key=len, reverse=True)
alt = "|".join(re.escape(c) for c in codes_sorted)
print("start b-clean, codes", len(CODES))
# telegram queue + telegram images
p = "telegram_queue.json"
if os.path.exists(p):
    d = json.load(open(p, encoding="utf-8"))
    items = d.get("items", [])
    keep = [x for x in items if str(x.get("code", "")).strip() not in CODES]
    print("telegram_queue: %d -> %d items" % (len(items), len(keep)))
    d["items"] = keep
    open(p, "w", encoding="utf-8", newline="").write(json.dumps(d, ensure_ascii=False, indent=1))
for c in CODES:
    for g in ("telegram/img/%s.*" % c,):
        for f in glob.glob(g):
            os.remove(f); print("deleted", f)
# files: strip article cards + map entries
art_pat = re.compile(r'<article\b[^>]*>.*?</article>', re.S)
a_pat = re.compile(r'<a\b[^>]*href="model/(?:' + alt + r')\.html"[^>]*>.*?</a>', re.S)
edited = 0; left = {}
for root, dirs, fs in os.walk("."):
    dirs[:] = [x for x in dirs if x not in (".git", "node_modules", ".github", "tools", "data", "img", "wa-feed", "telegram", "fonts")]
    for fn in fs:
        if not fn.endswith((".html", ".js", ".txt", ".xml", ".json")): continue
        path = os.path.join(root, fn)
        if path in ("./sitemap.xml", "./telegram_queue.json"): continue
        try: s = open(path, encoding="utf-8").read()
        except Exception: continue
        s0 = s
        def art_sub(m):
            t = m.group(0)
            mm = re.search(r'data-code="([^"]+)"', t)
            if mm and mm.group(1).strip() in CODES: return ""
            if re.search(r'href="model/(?:' + alt + r')\.html"', t): return ""
            return t
        s = art_pat.sub(art_sub, s)
        s = a_pat.sub("", s)
        def key_sub(m):
            return "" if m.group(1) in CODES else m.group(0)
        s = re.sub(r'"(' + alt + r')":1(?:,)?', key_sub, s)
        if s != s0:
            open(path, "w", encoding="utf-8", newline="").write(s); edited += 1
        for c in CODES:
            for mm in re.finditer(r'(?<![0-9A-Za-z-])' + re.escape(c) + r'(?![0-9A-Za-z-])', s):
                i = mm.start()
                left.setdefault(path, []).append(s[max(0, i-70):i+60].replace("\n", " "))
                if len(left[path]) >= 3: break
print("edited", edited)
print("leftover files", len(left))
for k in sorted(left)[:25]:
    print("##", k)
    for x in left[k][:2]: print("   ", x[:130])
