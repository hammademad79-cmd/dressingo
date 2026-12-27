#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""«وصل جديد»: الـ152 موديل Pijamoni الجداد — وسم new + ترتيبهم أول كل قسم + NEW24 + صفحات وسايتماب + كاش.
يعمل من جذر الريبو: python3 tools/newin_arrivals.py
"""
import json
import os
import re
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
NEW_CODES = ["1150-1",
    "1150-3",
    "1150-4",
    "1150-5",
    "1150-6",
    "1150-8",
    "1155-1",
    "1155-2",
    "1155-4",
    "1155-5",
    "1155-8",
    "1155-9",
    "2805-1",
    "2805-2",
    "2805-3",
    "2805-4",
    "2805-5",
    "2805-6",
    "4200-24",
    "4200-28",
    "4210-17",
    "4220-11",
    "4220-12",
    "4220-13",
    "4220-15",
    "4220-16",
    "4220-17",
    "4220-18",
    "4220-19",
    "5655-29",
    "5660-33",
    "7520-36",
    "7520-37",
    "7520-38",
    "7520-40",
    "7520-41",
    "7520-42",
    "7520-43",
    "7520-44",
    "7520-45",
    "7520-46",
    "7520-47",
    "7520-48",
    "7520-49",
    "7600-35",
    "7600-36",
    "7600-37",
    "7600-38",
    "7600-39",
    "7600-40",
    "7600-41",
    "7600-43",
    "7600-44",
    "7600-45",
    "7600-46",
    "7600-47",
    "7666-54",
    "7666-59",
    "7666-60",
    "7666-61",
    "7666-62",
    "7666-63",
    "7666-64",
    "7666-65",
    "7666-66",
    "8700-8",
    "8700-12",
    "8700-15",
    "8700-18",
    "8700-19",
    "8700-20",
    "8700-21",
    "8710-4",
    "8710-5",
    "8710-7",
    "8710-8",
    "8710-13",
    "8710-14",
    "8710-15",
    "8710-16",
    "8710-17",
    "8710-18",
    "8710-19",
    "8710-20",
    "8710-21",
    "8720-1",
    "8720-10",
    "8720-11",
    "8720-12",
    "8720-13",
    "8760-1",
    "8760-2",
    "8760-7",
    "8760-8",
    "8760-9",
    "8760-10",
    "8801-1",
    "8801-2",
    "8801-3",
    "8801-4",
    "8801-5",
    "8801-6",
    "8801-7",
    "8811-1",
    "8811-5",
    "8811-8",
    "8811-9",
    "8811-13",
    "8811-14",
    "8811-15",
    "8811-16",
    "8811-17",
    "8811-18",
    "8811-19",
    "8811-20",
    "8820-3",
    "8820-4",
    "8820-5",
    "8820-7",
    "8860-11",
    "8910-20",
    "8940-1",
    "8940-2",
    "8940-3",
    "8940-8",
    "8940-9",
    "8940-10",
    "8940-11",
    "8950-1",
    "8950-2",
    "8960-1",
    "8980-8",
    "8980-9",
    "8980-10",
    "8980-11",
    "8980-12",
    "8980-13",
    "8980-14",
    "8980-15",
    "8980-16",
    "8980-17",
    "6100-20",
    "6260-3",
    "6727-1",
    "6727-2",
    "6727-3",
    "6727-4",
    "6727-5",
    "6727-6",
    "6727-7",
    "6727-8",
    "6837-1"]
log = []


def note(s):
    print(s)
    log.append(str(s))


def load(p):
    return open(p, encoding="utf-8").read()


def save(p, s):
    open(p, "w", encoding="utf-8").write(s)


def main():
    S = set(NEW_CODES)
    assert len(NEW_CODES) == len(S) == 152, "duplicate codes in list"

    # 1) catalog.json — new flags + reorder (new first inside each category)
    cat = json.load(open("data/catalog.json", encoding="utf-8"))
    models = cat["models"]
    have = {str(m.get("c")) for m in models}
    missing = [c for c in NEW_CODES if c not in have]
    if missing:
        raise SystemExit("codes not in catalog: %s" % missing[:20])
    for m in models:
        if str(m.get("c")) in S:
            m["new"] = True
        else:
            m.pop("new", None)

    blocks = []
    for m in models:
        k = m.get("cat")
        if blocks and blocks[-1][0] == k:
            blocks[-1][1].append(m)
        else:
            blocks.append((k, [m]))
    runs = {}
    for k, _ in blocks:
        runs[k] = runs.get(k, 0) + 1
    multi = [k for k, n in runs.items() if n > 1]
    out = []
    done = set()
    for k, lst in blocks:
        if k in done:
            continue
        done.add(k)
        allk = [mm for kk, ll in blocks if kk == k for mm in ll]
        news = [m for m in allk if str(m.get("c")) in S]
        rest = [m for m in allk if str(m.get("c")) not in S]
        out.extend(news + rest)
    assert len(out) == len(models), "model count changed"
    assert {id(x) for x in out} == {id(x) for x in models}, "models lost"
    cat["models"] = out
    json.dump(cat, open("data/catalog.json", "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    note("catalog: total %d | new=%d | multi-run cats=%s" % (
        len(out), sum(1 for m in out if m.get("new")), multi))
    for k in ("women", "men"):
        first = [str(m["c"]) for m in out if m.get("cat") == k][:14]
        note("catalog first %s: %s" % (k, first))

    # 2) NEW24 in script.js + en.js + tools/generate_model_pages.py
    obj = "{" + ",".join('"%s":1' % c for c in NEW_CODES) + "}"
    s = load("script.js")
    s2, n1 = re.subn(r"var NEW24=\{([^}]*)\};", lambda m: "var NEW24=" + obj + ";", s, count=1)
    if n1 != 1:
        raise SystemExit("script.js NEW24 not replaced (%d)" % n1)
    save("script.js", s2)
    note("script.js NEW24 replaced")

    s = load("en.js")
    s2, n2 = re.subn(r"var NEW24\s*=\s*\{([^}]*)\};", lambda m: "var NEW24 = " + obj + ";", s, count=1)
    if n2 != 1:
        raise SystemExit("en.js NEW24 not replaced (%d)" % n2)
    save("en.js", s2)
    note("en.js NEW24 replaced")

    gp = "tools/generate_model_pages.py"
    s = load(gp)
    pyset = "{" + ", ".join('"%s"' % c for c in NEW_CODES) + "}"
    s2, n3 = re.subn(r"NEW24 = \{[^}]*\}", lambda m: "NEW24 = " + pyset, s, count=1)
    if n3 != 1:
        raise SystemExit("generator NEW24 not replaced (%d)" % n3)
    save(gp, s2)
    note("generator NEW24 replaced")

    # 3) regenerate model pages + sitemap + offers
    for tool in ("tools/generate_model_pages.py", "tools/add_offers.py"):
        r = subprocess.run([sys.executable, tool], capture_output=True, text=True)
        outmsg = ((r.stdout or "") + " " + (r.stderr or "")).strip().replace("\n", " ")[-300:]
        note("%s rc=%s | %s" % (tool, r.returncode, outmsg))
        if r.returncode != 0:
            raise SystemExit("tool failed: " + tool)

    # 4) cache busting
    n_s = 0
    touched = []
    for root, dirs, files in os.walk("."):
        if root.startswith("./.git") or "/.git" in root or root == "./model" or root.startswith("./model"):
            continue
        for f in files:
            if not f.endswith(".html"):
                continue
            fp = os.path.join(root, f)
            s = load(fp)
            if "script.js?v=37" in s:
                save(fp, s.replace("script.js?v=37", "script.js?v=38"))
                n_s += s.count("script.js?v=37")
                touched.append(fp)
    note("script.js v37->v38 in %d files (%d refs)" % (len(touched), n_s))

    vers = []
    for root, dirs, files in os.walk("."):
        if root.startswith("./.git") or "/.git" in root:
            continue
        for f in files:
            if not f.endswith(".html"):
                continue
            vers += [int(x) for x in re.findall(r"en\.js\?v=(\d+)", load(os.path.join(root, f)))]
    new_en = None
    if vers:
        old = max(vers)
        new_en = old + 1
        n_e = 0
        for root, dirs, files in os.walk("."):
            if root.startswith("./.git") or "/.git" in root:
                continue
            for f in files:
                if not f.endswith(".html"):
                    continue
                fp = os.path.join(root, f)
                s = load(fp)
                if "en.js?v=%d" % old in s:
                    save(fp, s.replace("en.js?v=%d" % old, "en.js?v=%d" % new_en))
                    n_e += 1
        note("en.js v%d->v%d in %d files" % (old, new_en, n_e))
    else:
        note("WARN: no en.js?v= found in html")

    s = load("sw.js")
    m = re.search(r"var V = 'dg-v(\d+)'", s)
    if not m:
        raise SystemExit("sw.js version not found")
    nv = int(m.group(1)) + 1
    s = re.sub(r"var V = 'dg-v\d+'", "var V = 'dg-v%d'" % nv, s, count=1)
    s = s.replace("script.js?v=37", "script.js?v=38")
    if new_en:
        s = re.sub(r"en\.js\?v=\d+", "en.js?v=%d" % new_en, s)
    save("sw.js", s)
    note("sw.js -> dg-v%d" % nv)

    # 5) verify
    cat = json.load(open("data/catalog.json", encoding="utf-8"))
    models = cat["models"]
    nnew = sum(1 for m in models if m.get("new"))
    newset = {str(m["c"]) for m in models if m.get("new")}
    ok_set = newset == S
    js = load("script.js")
    mj = re.search(r"var NEW24=\{([^}]*)\};", js)
    cnt_js = len(re.findall(r'"([^"]+)":1', mj.group(1))) if mj else -1
    ej = load("en.js")
    me = re.search(r"var NEW24\s*=\s*\{([^}]*)\};", ej)
    cnt_en = len(re.findall(r'"([^"]+)":1', me.group(1))) if me else -1
    g = load(gp)
    mg = re.search(r"NEW24 = \{([^}]*)\}", g)
    cnt_g = len(re.findall(r'"([^"]+)"', mg.group(1))) if mg else -1
    sm = load("sitemap.xml")
    pages = len([f for f in os.listdir("model") if f.endswith(".html")])
    note("VERIFY models=%d new=%d set_matches=%s | NEW24 script=%d en=%d gen=%d | model_pages=%d | sitemap_urls=%d" % (
        len(models), nnew, ok_set, cnt_js, cnt_en, cnt_g, pages, sm.count("<loc>")))
    for p in ("model/1150-1.html", "model/6837-1.html"):
        if os.path.exists(p):
            t = load(p)
            note("%s badge=%s" % (p, "جديد</span>" in t))
    if os.path.exists("model/900.html"):
        t2 = load("model/900.html")
        note("model/900.html badge=%s" % ("nbadge in" in t2))
    ids = {str(m["c"]) for m in models}
    note("old NEW24 codes still in catalog: %s" % [c for c in ("900", "901", "723", "061", "4101") if c in ids])
    note("women new count=%d | men new count=%d" % (
        sum(1 for m in models if m.get("cat") == "women" and m.get("new")),
        sum(1 for m in models if m.get("cat") == "men" and m.get("new"))))
    note("women order head: %s" % [str(m["c"]) for m in models if m.get("cat") == "women"][:16])
    note("men order head: %s" % [str(m["c"]) for m in models if m.get("cat") == "men"][:14])

    miss_img = [m["id"] for m in models if not m.get("img") or not os.path.exists(m["img"][0])]
    miss_page = [str(m["c"]) for m in models if not os.path.exists("model/%s.html" % re.sub(r"[^a-z0-9-]+", "-", str(m["c"]).lower()).strip("-"))]
    import collections
    cnt = collections.Counter(m.get("cat") for m in models)
    note("images missing=%d | model pages missing=%d" % (len(miss_img), len(miss_page)))
    note("cats: %s" % dict(cnt))
    note("new without price: %d" % sum(1 for m in models if m.get("new") and not m.get("p")))
    for f in ("index.html", "women.html", "men.html", "all.html", "en/index.html", "en/women.html", "en/men.html"):
        if os.path.exists(f):
            t = load(f)
            note("%s: 992=%s 280=%s 69=%s" % (f, "992" in t, "280" in t, "69" in t))
    try:
        pr = json.load(open("data/prices.json", encoding="utf-8"))
        note("prices entries=%d" % len(pr.get("p", {})))
    except Exception as e:
        note("prices read error: %s" % e)
    try:
        gr = json.load(open("data/groups.json", encoding="utf-8"))
        note("groups pijamoni=%d" % len(gr.get("codes", {}).get("pijamoni", [])))
    except Exception as e:
        note("groups read error: %s" % e)

    os.makedirs("qa", exist_ok=True)
    save("qa/newin_arrivals_2026-12-27.md", "# وصل جديد — الـ152 الجداد (2026-12-27)\n\n" + "\n".join("- " + x for x in log) + "\n")


if __name__ == "__main__":
    main()
