# -*- coding: utf-8 -*-
import json, os, re, glob, csv, io
CODES = set(json.load(open("tools/rm137_codes.json")))
low = set(c.lower() for c in CODES)
log=[]
log.append("start c-clean codes %d" % len(CODES))
files=[]
for c in low:
    files += glob.glob("model/%s.html" % c)
    files += glob.glob("img/p/*-%s-*.webp" % c) + glob.glob("img/p/*%s*.webp" % c)
    files += glob.glob("wa-feed/img/*-%s-*.jpg" % c) + glob.glob("wa-feed/img/*%s*.jpg" % c)
    files += glob.glob("telegram/img/%s.*" % c)
files=sorted(set(files))
for f in files: os.remove(f)
log.append("deleted %d files: %s" % (len(files), files[:20]))
s=open("sitemap.xml",encoding="utf-8").read(); n=0
for c in low:
    pat=re.compile(r"<url>(?:(?!</url>).)*?/model/"+re.escape(c)+r"\.html.*?</url>\s*", re.S)
    n+=len(pat.findall(s)); s=pat.sub("",s)
open("sitemap.xml","w",encoding="utf-8",newline="").write(s)
log.append("sitemap removed %d" % n)
if os.path.exists("wa-feed/feed.csv"):
    raw=open("wa-feed/feed.csv",encoding="utf-8",newline="").read()
    rows=list(csv.reader(io.StringIO(raw))); head,body=rows[0],rows[1:]
    b2=[r for r in body if r and str(r[0]).strip().lower() not in low]
    log.append("feed removed %d" % (len(body)-len(b2)))
    out=io.StringIO(); w=csv.writer(out,lineterminator="\r\n"); w.writerow(head); w.writerows(b2)
    open("wa-feed/feed.csv","w",encoding="utf-8",newline="").write(out.getvalue())
hs=re.compile(r'<a\b[^>]*class="hs-card"[^>]*>.*?</a>', re.S)
edited=[]; left={}
for root,dirs,fs in os.walk("."):
    dirs[:]=[x for x in dirs if x not in (".git","node_modules",".github","tools","data","img","wa-feed","telegram","fonts")]
    for fn in fs:
        if not fn.endswith((".html",".js",".txt",".xml",".json")): continue
        p=os.path.join(root,fn)
        if p in ("./sitemap.xml",): continue
        try: s=open(p,encoding="utf-8").read()
        except Exception: continue
        s0=s
        def hs_sub(m):
            t=m.group(0)
            mm=re.search(r'[?&]c=([^"&]+)', t)
            if mm and mm.group(1).strip().lower() in low: return ""
            return t
        s=hs.sub(hs_sub, s)
        for c in CODES:
            s=re.sub(r"['\"]"+re.escape(c)+r"['\"](?:,\s*)?", "", s)
        if s!=s0:
            open(p,"w",encoding="utf-8",newline="").write(s); edited.append(p)
        for c in CODES:
            if re.search(r'(?<![0-9A-Za-z-])'+re.escape(c)+r'(?![0-9A-Za-z-])', s):
                left.setdefault(p,[]).append(c)
log.append("edited %d files: %s" % (len(edited), edited[:15]))
log.append("leftover: %s" % json.dumps({k:v[:6] for k,v in list(left.items())[:20]}, ensure_ascii=False))
print("\n".join(log))
