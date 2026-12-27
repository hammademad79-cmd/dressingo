#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""قاعدة «وصل جديد» الدايمة: الجديد = علم new في data/catalog.json (بلا قائمة NEW24) + الجدد أول كل قسم تلقائياً."""
import json
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
NL = chr(10)
log = []


def note(s):
    print(s)
    log.append(str(s))


def load(p):
    return open(p, encoding="utf-8").read()


def save(p, s):
    open(p, "w", encoding="utf-8").write(s)


def cut_obj(s, start_marker):
    """يحذف كائن NEW24 من نص الجافاسكربت: من start_marker لحد '};' التالية."""
    i = s.find(start_marker)
    if i < 0:
        raise SystemExit("marker not found: " + start_marker)
    j = s.find("};", i)
    if j < 0:
        raise SystemExit("end of marker not found: " + start_marker)
    return s[:i] + ("/* legacy: new flag in data/catalog.json */" if start_marker.endswith("=") else "") + s[j + 2:]


def main():
    # ---- script.js (AR) ----
    s = load("script.js")
    n = s.count("m.new=!!(m.new&&NEW24[m.c])")
    if n != 2:
        raise SystemExit("script.js normalize count %d" % n)
    s = s.replace("m.new=!!(m.new&&NEW24[m.c])", "m.new=!!m.new")

    old = "msAll.sort(function(a,b){return CAT_ORDER.indexOf(a.cat)-CAT_ORDER.indexOf(b.cat)});"
    new = "msAll.sort(function(a,b){return (CAT_ORDER.indexOf(a.cat)-CAT_ORDER.indexOf(b.cat))||((b.newD?1:0)-(a.newD?1:0))});"
    if s.count(old) != 1:
        raise SystemExit("script.js msAll.sort not found")
    s = s.replace(old, new)

    old = ',ms=k==="new"?vis.filter(function(m){return m.newD&&m.cat!=="kids"}):vis.filter(function(m){return m.cat===k});if(k==="new")ms.forEach'
    new2 = ',ms=k==="new"?vis.filter(function(m){return m.newD&&m.cat!=="kids"}):vis.filter(function(m){return m.cat===k});if(k!=="new")ms=ms.slice().sort(function(a,b){return (b.newD?1:0)-(a.newD?1:0)});if(k==="new")ms.forEach'
    if s.count(old) != 1:
        raise SystemExit("script.js section ms not found")
    s = s.replace(old, new2)

    i = s.find("var NEW24={")
    if i < 0:
        raise SystemExit("script.js NEW24 def not found")
    j = s.find("};", i) + 2
    s = s[:i] + "/* NEW24 retired: «جديد» = علم new في data/catalog.json */" + s[j:]
    if "NEW24[" in s:
        raise SystemExit("script.js still uses NEW24[")
    save("script.js", s)
    note("script.js: new = catalog flag | new-first sort in sections/all | NEW24 retired")

    # ---- en.js ----
    s = load("en.js")
    reps = [
        ("var badge = (m.new && NEW24[m.c]) ?", "var badge = m.new ?"),
        ("if (m.new && !NEW24[m.c]) m.new = 0;", ""),
        ("var rawNew = vis.filter(function (m) { return m.new && NEW24[m.c]; });",
         "var rawNew = vis.filter(function (m) { return m.new; });"),
        ("var badges = ((m.new && NEW24[m.c]) ?", "var badges = (m.new ?"),
        ("if (isAll) cool.sort(function (a, b) { return CAT_ORDER.indexOf(a.cat) - CAT_ORDER.indexOf(b.cat); });",
         "if (isAll) cool.sort(function (a, b) { return (CAT_ORDER.indexOf(a.cat) - CAT_ORDER.indexOf(b.cat)) || ((b.new ? 1 : 0) - (a.new ? 1 : 0)); });" + NL + "    else if (!isNew) cool.sort(function (a, b) { return (b.new ? 1 : 0) - (a.new ? 1 : 0); });"),
    ]
    for old, new in reps:
        c = s.count(old)
        if c != 1:
            raise SystemExit("en.js pattern count %d for: %s" % (c, old[:60]))
        s = s.replace(old, new)
    i = s.find("var NEW24 = {")
    if i < 0:
        raise SystemExit("en.js NEW24 def not found")
    j = s.find("};", i) + 2
    s = s[:i] + "/* NEW24 retired: new = catalog flag */" + s[j:]
    if "NEW24[" in s:
        raise SystemExit("en.js still uses NEW24[")
    save("en.js", s)
    note("en.js: new = catalog flag | new-first sort in sections/all | NEW24 retired")

    # ---- generator: no more NEW24 pop ----
    g = load("tools/generate_model_pages.py")
    old = NL + '    for m in models:' + NL + '        if m.get("new") and m.get("c") not in NEW24:' + NL + '            m.pop("new", None)'
    if g.count(old) != 1:
        raise SystemExit("generator NEW24 pop not found (%d)" % g.count(old))
    g = g.replace(old, NL + '    # «جديد» = علم new في data/catalog.json (بلا قائمة NEW24)')
    save("tools/generate_model_pages.py", g)
    note("generator: keeps new flag from catalog.json")

    # ---- cache bust ----
    n1 = 0
    files1 = 0
    for root, dirs, files in os.walk("."):
        if root.startswith("./.git") or "/.git" in root or root == "./model" or root.startswith("./model"):
            continue
        for f in files:
            if not f.endswith(".html"):
                continue
            fp = os.path.join(root, f)
            t = load(fp)
            if "script.js?v=38" in t:
                save(fp, t.replace("script.js?v=38", "script.js?v=39"))
                n1 += t.count("script.js?v=38")
                files1 += 1
    note("script.js v38->v39 in %d files (%d refs)" % (files1, n1))

    n2 = 0
    files2 = 0
    for root, dirs, files in os.walk("."):
        if root.startswith("./.git") or "/.git" in root or root == "./model" or root.startswith("./model"):
            continue
        for f in files:
            if not f.endswith(".html"):
                continue
            fp = os.path.join(root, f)
            t = load(fp)
            if "en.js?v=24" in t:
                save(fp, t.replace("en.js?v=24", "en.js?v=25"))
                n2 += t.count("en.js?v=24")
                files2 += 1
    note("en.js v24->v25 in %d files (%d refs)" % (files2, n2))

    s = load("sw.js")
    i = s.find("var V = 'dg-v")
    if i < 0:
        raise SystemExit("sw.js version not found")
    j = s.find("'", i + len("var V = 'dg-v"))
    nv = int(s[i + len("var V = 'dg-v"):j]) + 1
    s = s[:i] + "var V = 'dg-v%d'" % nv + s[j + 1:]
    s = s.replace("script.js?v=38", "script.js?v=39").replace("en.js?v=24", "en.js?v=25")
    save("sw.js", s)
    note("sw.js -> dg-v%d" % nv)

    # ---- verify ----
    cat = json.load(open("data/catalog.json", encoding="utf-8"))
    models = cat["models"]
    nnew = sum(1 for m in models if m.get("new"))
    note("catalog models=%d new=%d" % (len(models), nnew))
    js = load("script.js")
    note("script.js: NEW24[ left=%d | new-first sort=%d | normalize=%d" % (
        js.count("NEW24["), js.count("(b.newD?1:0)-(a.newD?1:0)"), js.count("m.new=!!m.new")))
    ej = load("en.js")
    note("en.js: NEW24[ left=%d | new-first sort=%d | rawNew new-only=%s" % (
        ej.count("NEW24["), ej.count("(b.new ? 1 : 0) - (a.new ? 1 : 0)"),
        "function (m) { return m.new; }" in ej))
    g = load("tools/generate_model_pages.py")
    note("generator: NEW24 pop gone=%s | keeps flag=%s" % ('m.pop("new"' not in g, "علم new" in g))

    hits = []
    for root, dirs, files in os.walk("."):
        if root.startswith("./.git") or "/.git" in root:
            continue
        for f in files:
            if not f.endswith((".js", ".html", ".py")):
                continue
            fp = os.path.join(root, f)
            try:
                t = load(fp)
            except Exception:
                continue
            if "NEW24[" in t:
                hits.append(fp)
    note("files still using NEW24[: %s" % hits[:20])

    bad = []
    for k in ("women", "men"):
        lst = [m for m in models if m.get("cat") == k]
        seen_non = False
        for m in lst:
            if m.get("new"):
                if seen_non:
                    bad.append((k, str(m["c"])))
            else:
                seen_non = True
    note("catalog new-first violations: %s" % bad[:10])

    os.makedirs("qa", exist_ok=True)
    save("qa/newin_rule_2026-12-27.md", "# قاعدة «وصل جديد» الدايمة (2026-12-27)" + NL + NL + NL.join("- " + x for x in log) + NL)


if __name__ == "__main__":
    main()
