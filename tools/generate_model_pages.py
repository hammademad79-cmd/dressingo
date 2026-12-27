#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Dressingo Toptan — توليد صفحات ثابتة لكل موديل + تحديث sitemap + إصلاح meta robots + تحسين العناوين.
يشغّل من جذر الريبو: python3 tools/generate_model_pages.py
"""
import html
import json
import os
import re
import sys
from urllib.parse import quote_plus

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = "https://hammademad79-cmd.github.io/dressingo"
WA = "905334491040"
TODAY = "2026-12-19"
SCRIPT_V = "16"

WA_ICON = (
    '<svg class="wa-ic" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" '
    'd="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2'
    'l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1'
    '-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4'
    'l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 '
    '11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></svg>'
)

WA_HOME = (
    "https://wa.me/905334491040?text=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7%D9%8B%20Dressingo%D8%8C"
    "%20%D8%A3%D9%86%D8%A7%20%D8%B5%D8%A7%D8%AD%D8%A8%20%D9%85%D8%AD%D9%84%20%D9%88%D8%A8%D8%AF"
    "%D9%8A%20%D8%A7%D9%84%D9%83%D8%AA%D8%A7%D9%84%D9%88%D8%AC%20%D9%88%D8%A7%D9%84%D8%A3%D8%B3"
    "%D8%B9%D8%A7%D8%B1%20%D8%A8%D8%A7%D9%84%D8%AC%D9%85%D9%84%D8%A9."
)

HEADER = """<a class="skip" href="%(self)s#main">تخطَّ إلى المحتوى</a>
<header class="top">
 <a class="brand" href="index.html" aria-label="Dressingo الصفحة الرئيسية"><img class="logo" src="img/logo-mark.svg" alt="" width="40" height="40"><span class="brand-t"><b>DRESSINGO</b><small>جملة أونلاين · إسطنبول</small></span></a>
 <a class="top-link" href="shipping.html">الشحن لبلدك</a>
 <a class="top-link" href="blog/">المدونة</a>
 <a class="top-cart" href="cart.html" aria-label="سلة الطلب">السلة<b class="cart-n" hidden></b></a>
 <a class="top-wa" aria-label="اطلب على واتساب" href="%(wa_home)s" target="_blank" rel="noopener">%(wa_icon)s<span>اطلب على واتساب</span></a>
 <nav class="catnav" aria-label="أقسام الكتالوج"><a href="women.html">بيجامات وملابس منزلية نسائية</a><a href="men.html">بيجامات وأطقم رجالي</a><a href="sets.html">أطقم نوم وروبات ستان</a><a href="shorts.html">أطقم ستان</a><a href="lingerie.html">لانجري</a><a href="women_underwear.html">داخلي نسائي</a><a href="men_underwear.html">داخلي رجالي</a><a href="socks.html">جوارب</a><a href="kids.html">أطفال</a><a class="cn-sec" href="shipping.html">الشحن</a><a class="cn-sec" href="blog/">المدونة</a></nav>
</header>"""

FOOTER = """<footer class="foot">
 <div class="foot-in">
  <div class="foot-col"><div class="foot-brand"><img class="logo" src="img/logo-mark.svg" alt="" width="48" height="48" loading="lazy"><div><b>Dressingo Toptan</b><span>جملة أونلاين من إسطنبول إلى العالم العربي: بيجامات، لانجري، ملابس داخلية، لبس بيت، ملابس حوامل وجوارب.</span></div></div></div>
  <div class="foot-col"><h3>الأقسام</h3><nav class="foot-nav" aria-label="الأقسام"><a href="women.html">بيجامات وملابس منزلية نسائية</a><a href="men.html">بيجامات وأطقم رجالي</a><a href="sets.html">أطقم نوم وروبات ستان</a><a href="shorts.html">أطقم ستان</a><a href="lingerie.html">لانجري</a><a href="women_underwear.html">داخلي نسائي</a><a href="men_underwear.html">داخلي رجالي</a><a href="socks.html">جوارب</a><a href="kids.html">أطفال</a></nav></div>
  <div class="foot-col"><h3>تواصل معنا</h3><ul class="foot-info"><li><span>واتساب:</span><a class="foot-c" href="%(wa_home)s" target="_blank" rel="noopener" dir="ltr">+90 533 449 10 40</a></li><li><span>أوقات الرد:</span><b>كل يوم <span dir="ltr">10:00–21:00</span></b></li><li><span>الموقع:</span><b>إسطنبول، تركيا</b></li></ul><div class="foot-soc"><a href="https://www.instagram.com/dressingo.toptan/" target="_blank" rel="noopener">إنستغرام</a><a href="https://t.me/Dressingo_Toptan" target="_blank" rel="noopener">تلغرام</a><a href="https://www.facebook.com/102001679302800" target="_blank" rel="noopener">فيسبوك</a><a href="https://www.snapchat.com/add/dressingotoptan" target="_blank" rel="noopener">سناب شات</a></div></div>
  <p class="foot-links"><a href="about.html">من نحن</a> · <a href="privacy.html">سياسة الخصوصية</a> · <a href="terms.html">الشروط والأحكام</a> · <a href="returns.html">الإرجاع والاستبدال</a></p>
  <p class="foot-s">© 2026 Dressingo Toptan · جملة أونلاين · إسطنبول، تركيا</p>
 </div>
</footer>"""


def esc(s):
    return html.escape(str(s if s is not None else ""), quote=True)


def slug_of(code):
    s = str(code).strip().lower()
    s = re.sub(r"[^a-z0-9-]+", "-", s).strip("-")
    return s


def ser_n(m):
    sizes = m.get("sizes") or ""
    if not sizes:
        return 0
    return len([t for t in re.split(r"[\-–\/,\s]+", sizes) if t])


def ser_txt(m):
    if m.get("cat") == "socks":
        return "دزينة (12 زوج)"
    n = int(m.get("n") or ser_n(m) or 0)
    if n == 0:
        return ""
    if n == 1:
        return "قطعة واحدة"
    if n == 2:
        return "قطعتين"
    if str(m.get("c") or "").upper().startswith("MN") and n == 6:
        return "6 قطع"
    return "%d قطع، قطعة من كل مقاس" % n


def trim_desc(s, limit=190):
    if len(s) <= limit:
        return s
    cut = s[:limit]
    if " " in cut:
        cut = cut.rsplit(" ", 1)[0]
    return cut.rstrip("،,. ") + "…"


def build_page(m, cats, models, by_index):
    code = str(m["c"])
    cat = cats.get(m.get("cat"), {})
    cat_title = cat.get("title") or ""
    group = (m.get("g") or cat_title or "").strip()
    hname = (m.get("title") or "").strip() or group
    imgs = m.get("img") or []
    w = int(m.get("w") or 480)
    h = int(m.get("h") or 600)
    slug = slug_of(code)
    url = "%s/model/%s.html" % (BASE, slug)
    abs_imgs = [("%s/%s" % (BASE, i.lstrip("/"))) for i in imgs]
    main_img = abs_imgs[0] if abs_imgs else "%s/og.jpg?v=2" % BASE
    sizes = (m.get("sizes") or "").strip()
    fabric = (m.get("fabric") or "").strip()
    colors = (m.get("colors") or "").strip()
    is_new = bool(m.get("new"))
    is_socks = m.get("cat") == "socks"

    title = "كود %s — %s جملة من تركيا | Dressingo Toptan" % (code, hname or cat_title)
    desc_parts = ["موديل %s — %s (%s) جملة من إسطنبول." % (code, hname, cat_title)]
    if sizes:
        desc_parts.append("المقاسات: %s." % sizes)
    if is_socks:
        desc_parts.append("البيع بالدزينة (12 زوج).")
    if fabric:
        desc_parts.append("القماش: %s." % fabric)
    if colors:
        desc_parts.append("الألوان: %s." % colors)
    desc_parts.append("السعر منشور على صفحة الموديل — اطلب من Dressingo Toptan على واتساب.")
    desc = trim_desc(" ".join(desc_parts))
    og_desc = trim_desc("موديل %s — %s من %s جملة من تركيا. %sاطلب على واتساب." % (
        code, group, cat_title, ("المقاسات: %s. " % sizes) if sizes else ""), 170)

    dl = ""
    def row(k, v, ltr=False):
        nonlocal dl
        dl += '<div><dt>%s</dt> <dd%s>%s</dd></div>' % (
            esc(k), ' dir="ltr"' if ltr else "", esc(v))

    if sizes:
        dl += '<div><dt>المقاسات</dt> <dd dir="ltr"><span class="notranslate" translate="no">%s</span></dd></div>' % esc(sizes)
    st = ser_txt(m)
    if st:
        row("السيري", st)
    if fabric:
        row("القماش", fabric)
    if colors:
        row("الألوان", colors)
    if not sizes and not is_socks:
        row("المقاسات", "اسأل على واتساب")

    imgs_html = ""
    if imgs:
        for i, src in enumerate(imgs):
            imgs_html += (
                '<img src="%s" alt="%s" width="%d" height="%d" loading="%s" decoding="async"%s>'
                % (
                    esc(src),
                    esc("موديل %s — %s — صورة %d" % (code, group, i + 1)),
                    w, h,
                    "eager" if i == 0 else "lazy",
                    ' fetchpriority="high"' if i == 0 else "",
                )
            )
    else:
        imgs_html = '<p class="muted">الصورة قريباً</p>'

    wa_text = (
        "مرحباً Dressingo 👋\nبدي سعر الجملة لهالموديل: كود %s%s%s\n%s"
        % (
            code,
            (" (%s)" % cat_title) if cat_title else "",
            " 🆕 موديل جديد" if is_new else "",
            url,
        )
    )
    wa_href = "https://wa.me/%s?text=%s" % (WA, quote_plus(wa_text))

    rel = [x for x in models if x.get("id") != m.get("id") and x.get("cat") == m.get("cat") and x.get("g") == m.get("g")][:4]
    if len(rel) < 4:
        have = set(x.get("id") for x in rel) | {m.get("id")}
        for x in models:
            if len(rel) >= 4:
                break
            if x.get("id") in have or x.get("cat") != m.get("cat"):
                continue
            rel.append(x)
            have.add(x.get("id"))
    rel_html = ""
    for x in rel:
        xs = slug_of(x["c"])
        ximgs = x.get("img") or []
        xsrc = ximgs[0] if ximgs else "img/logo-mark.svg"
        xw = int(x.get("w") or 480)
        xh = int(x.get("h") or 600)
        rel_html += (
            '<article class="card"><a class="ph" href="model/%s.html" aria-label="%s">'
            '<img src="%s" alt="%s" loading="lazy" decoding="async" width="%d" height="%d"></a>'
            '<div class="cb"><p class="code"><a href="model/%s.html">كود <b dir="ltr">%s</b></a></p>'
            '<p class="cat-l">%s</p></div></article>'
            % (
                xs,
                esc("صور وتفاصيل الكود %s" % x["c"]),
                esc(xsrc),
                esc("موديل %s — %s" % (x["c"], x.get("g") or cat_title)),
                xw, xh, xs, esc(x["c"]), esc(x.get("g") or cat_title),
            )
        )

    crumb_cat = '%s.html' % esc(cat.get("key", ""))
    new_badge = ' <span class="nbadge in">جديد</span>' if is_new else ""

    ld = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "Product",
                "name": "كود %s — %s" % (code, group),
                "sku": code,
                "mpn": code,
                "category": cat_title,
                "description": desc,
                "image": abs_imgs,
                "brand": {"@type": "Brand", "name": "Dressingo Toptan"},
                "url": url,
            },
            {
                "@type": "BreadcrumbList",
                "itemListElement": [
                    {"@type": "ListItem", "position": 1, "name": "الرئيسية", "item": BASE + "/"},
                    {"@type": "ListItem", "position": 2, "name": cat_title, "item": "%s/%s.html" % (BASE, cat.get("key", ""))},
                    {"@type": "ListItem", "position": 3, "name": "كود %s" % code, "item": url},
                ],
            },
        ],
    }
    ld_json = json.dumps(ld, ensure_ascii=False, separators=(",", ":"))
    ld_json = ld_json.replace("</", "<\\/")

    share_text = json.dumps("موديل %s — %s · Dressingo Toptan" % (code, group), ensure_ascii=False)
    share_url = json.dumps(url)
    share_copy_ok = json.dumps("✓ اتنسخ الرابط", ensure_ascii=False)
    share_copy_prompt = json.dumps("انسخ الرابط:", ensure_ascii=False)

    page = """<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<base href="../">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>%(title)s</title>
<meta name="description" content="%(desc)s">
<meta name="robots" content="index, follow, max-image-preview:large">
<meta name="theme-color" content="#0b0b0b">
<link rel="icon" href="img/icon.png" sizes="192x192"><link rel="icon" href="img/favicon-32.png" sizes="32x32" type="image/png"><link rel="apple-touch-icon" href="img/apple-touch-icon.png">
<link rel="preload" href="fonts/tajawal-bold.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="styles.css?v=13">
<link rel="canonical" href="%(url)s">
<meta property="og:type" content="product">
<meta property="og:site_name" content="Dressingo Toptan">
<meta property="og:locale" content="ar_AR">
<meta property="og:title" content="%(og_title)s">
<meta property="og:description" content="%(og_desc)s">
<meta property="og:image" content="%(main_img)s">
<meta property="og:image:width" content="%(w)d">
<meta property="og:image:height" content="%(h)d">
<meta property="og:url" content="%(url)s">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="%(og_title)s">
<meta name="twitter:description" content="%(og_desc)s">
<meta name="twitter:image" content="%(main_img)s">
<link rel="alternate" hreflang="ar" href="%(url)s">
<link rel="alternate" hreflang="x-default" href="%(url)s">
<script type="application/ld+json">%(ld)s</script>
</head>
<body>
%(header)s
<main id="main">
<div class="mp" id="model-page">
 <p class="crumb"><a href="index.html">الرئيسية</a> ‹ <a href="%(crumb_cat)s">%(cat_title)s</a> ‹ كود <span dir="ltr">%(code)s</span></p>
 <h1 class="mp-h">كود <span dir="ltr">%(code)s</span> — %(hname)s%(new_badge)s</h1>
 <p class="mp-g">%(group)s · %(cat_title)s</p>
 <div class="mp-imgs">%(imgs_html)s</div>
 <dl class="mp-dl">%(dl)s</dl>
 <div class="mp-act"><button type="button" class="cart-add" data-id="%(id)s" data-code="%(code)s" data-cat="%(cat_title)s" aria-pressed="false">+ أضف للسلة</button>
  <a class="btn-wa" href="%(wa_href)s" target="_blank" rel="noopener" data-code="%(code)s">%(wa_icon)s اسأل عن هالموديل</a>
  <button type="button" class="btn-ghost" id="mp-share">شارك الموديل</button></div>
 <p class="mp-terms">الحد الأدنى: كرتونة واحدة — تقديري تقريباً من 50 إلى 80 قطعة (يزيد أو ينقص حسب القطعة — ممكن يوصل 20 لفساتين الأعراس) أو 30 كيلو. الأسعار بالدولار للقطعة أو للطقم كما هو مكتوب · قابلة للتغيير · الكميات الكبيرة لها سعر أفضل. فيك تخلط موديلات من أقسام مختلفة — وكل مجموعة إلها كرتونة لحال.</p>
%(rel_section)s
</div>
</main>
%(footer)s
<script src="script.js?v=%(sv)s" defer></script>
<script src="track.js?v=5" defer></script>
<script>
(function(){var b=document.getElementById("mp-share");if(!b)return;
b.addEventListener("click",function(){
 var u=location.href.split("#")[0];
 if(navigator.share){navigator.share({title:document.title,text:%(share_text)s,url:u}).catch(function(){});return}
 if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(u).then(function(){b.textContent=%(share_ok)s;setTimeout(function(){b.textContent="شارك الموديل"},2000)}).catch(function(){window.prompt(%(share_prompt)s,u)});return}
 window.prompt(%(share_prompt)s,u)})})();
</script>
</body>
</html>
""" % {
        "title": esc(title),
        "desc": esc(desc),
        "url": esc(url),
        "og_title": esc("كود %s — %s | Dressingo Toptan" % (code, group)),
        "og_desc": esc(og_desc),
        "main_img": esc(main_img),
        "w": w,
        "h": h,
        "ld": ld_json,
        "header": HEADER % {"self": "model/%s.html" % slug, "wa_home": WA_HOME, "wa_icon": WA_ICON},
        "footer": FOOTER % {"wa_home": WA_HOME},
        "crumb_cat": crumb_cat,
        "cat_title": esc(cat_title),
        "code": esc(code),
        "new_badge": new_badge,
        "group": esc(group),
        "hname": esc(hname),
        "imgs_html": imgs_html,
        "dl": dl,
        "id": esc(m.get("id", "")),
        "wa_href": esc(wa_href),
        "wa_icon": WA_ICON,
        "rel_section": (
            '<section class="mp-rel" aria-labelledby="rel-h"><h2 id="rel-h" class="sec">موديلات من نفس التشكيلة</h2><div class="grid">%s</div></section>' % rel_html
            if rel_html else ""
        ),
        "sv": SCRIPT_V,
        "share_text": share_text,
        "share_ok": share_copy_ok,
        "share_prompt": share_copy_prompt,
    }
    return slug, url, page


def build_sitemap(models, cats):
    lines = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
    ]
    def add(loc, prio, imgs=None):
        row = "<url><loc>%s</loc><lastmod>%s</lastmod><priority>%s</priority>" % (loc, TODAY, prio)
        for im in (imgs or [])[:4]:
            row += "<image:image><image:loc>%s</image:loc></image:image>" % im
        row += "</url>"
        lines.append(row)

    add(BASE + "/", "1.0")
    cat_keys = ["women", "men", "sets", "shorts", "lingerie", "women_underwear", "men_underwear", "socks"]
    for k in cat_keys:
        add("%s/%s.html" % (BASE, k), "0.8")
    add(BASE + "/shipping.html", "0.8")
    add(BASE + "/blog/", "0.8")
    for tp in ["about.html", "privacy.html", "terms.html", "returns.html"]:
        add("%s/%s" % (BASE, tp), "0.5")
    for ep in ["index", "women", "men", "sets", "shorts", "lingerie", "women_underwear", "men_underwear", "socks", "shipping", "about", "privacy", "terms", "returns"]:
        add("%s/en/%s.html" % (BASE, ep), "0.5")
    blog_posts = [
        "blog/choose-pyjamas-homewear-by-season.html",
        "blog/customs-paperwork-basics.html",
        "blog/import-clothes-from-turkey.html",
        "blog/order-from-dressingo-whatsapp.html",
        "blog/shipping-istanbul-to-arab-countries.html",
        "blog/what-is-seri-turkish-wholesale.html",
    ]
    for b in blog_posts:
        add("%s/%s" % (BASE, b), "0.7")
    for m in models:
        if m.get("cat") == "kids":
            continue
        imgs = [("%s/%s" % (BASE, i.lstrip("/"))) for i in (m.get("img") or [])]
        add("%s/model/%s.html" % (BASE, slug_of(m["c"])), "0.6", imgs)
    lines.append("</urlset>")
    return "\n".join(lines) + "\n"


INDEX_OLD_TITLE = "جملة ملابس تركية من إسطنبول — بيجامات ولانجري بالجملة | Dressingo Toptan"
INDEX_NEW_TITLE = "Dressingo Toptan | جملة ملابس تركية من إسطنبول — بيجامات ولانجري وملابس داخلية بالجملة"
INDEX_OLD_DESC = "جملة ملابس تركية من إسطنبول لأصحاب المحلات في العالم العربي: بيجامات، لانجري، ملابس داخلية، لبس بيت، ملابس حوامل وجوارب. اختار الأكواد واطلب على واتساب."
INDEX_NEW_DESC = "Dressingo Toptan: جملة ملابس تركية من إسطنبول لأصحاب المحلات — بيجامات، لانجري، ملابس داخلية وجوارب بأسعار جملة، توريد مباشر من المصنع. اختار الأكواد واطلب على واتساب."

CAT_PAGES = ["women", "men", "sets", "shorts", "lingerie", "women_underwear", "men_underwear", "socks", "kids"]


def patch_files():
    changed = []

    p = os.path.join(ROOT, "index.html")
    s = open(p, encoding="utf-8").read()
    o = s
    if INDEX_OLD_TITLE in s:
        s = s.replace(INDEX_OLD_TITLE, INDEX_NEW_TITLE)
    if INDEX_OLD_DESC in s:
        s = s.replace(INDEX_OLD_DESC, INDEX_NEW_DESC)
    if s != o:
        open(p, "w", encoding="utf-8").write(s)
        changed.append("index.html")

    suff = " Dressingo Toptan — جملة ملابس تركية من إسطنبول."
    meta_re = re.compile(r'<meta (?:name|property)="(?:description|og:description|twitter:description)" content="([^"]*)">')
    for k in CAT_PAGES:
        p = os.path.join(ROOT, k + ".html")
        if not os.path.exists(p):
            continue
        s = open(p, encoding="utf-8").read()
        o = s
        olds = []
        for mm in meta_re.finditer(s):
            val = mm.group(1)
            if val and val not in olds and "Dressingo Toptan" not in val and "توريد مباشر" not in val:
                olds.append(val)
        for val in olds:
            newval = val.rstrip() + suff
            s = s.replace(val, newval)
        if s != o:
            open(p, "w", encoding="utf-8").write(s)
            changed.append(k + ".html")

    p = os.path.join(ROOT, "model.html")
    s = open(p, encoding="utf-8").read()
    o = s
    s = s.replace('<meta name="robots" content="noindex">\n', "")
    s = s.replace('<meta name="robots" content="noindex">', "")
    s = s.replace("<head>\n", "<head>\n", 1)
    if s != o:
        open(p, "w", encoding="utf-8").write(s)
        changed.append("model.html")

    p = os.path.join(ROOT, "script.js")
    s = open(p, encoding="utf-8").read()
    o = s
    old_murl = 'function mUrl(m){return (/\\/blog\\//.test(location.pathname)?"../":"")+"model.html?c="+encodeURIComponent(m.id||"")}'
    new_murl = 'function mUrl(m){return (/\\/blog\\//.test(location.pathname)?"../":"")+"model/"+encodeURIComponent(String(m.c||"").toLowerCase())+".html"}'
    if old_murl in s:
        s = s.replace(old_murl, new_murl)
    anchor = ' var m=ms.filter(function(x){return x.id===id&&!x.off})[0]||ms.filter(function(x){return String(x.c).toUpperCase()===String(id).toUpperCase()&&!x.off})[0];\n'
    redirect = ' if(m&&/(^|\\/)model\\.html$/.test(location.pathname)){try{location.replace("model/"+encodeURIComponent(String(m.c).toLowerCase())+".html");return}catch(e){}}\n'
    if anchor in s and 'location.replace("model/"' not in s:
        s = s.replace(anchor, anchor + redirect)
    old_canon = 'ln.href=location.origin+location.pathname+"?c="+encodeURIComponent(m.id)'
    new_canon = 'ln.href=location.origin+location.pathname.replace(/model\\.html$/,"")+"model/"+encodeURIComponent(String(m.c).toLowerCase())+".html"'
    if old_canon in s:
        s = s.replace(old_canon, new_canon)
    old_link = 'var link="";try{link=location.origin+location.pathname+"?c="+encodeURIComponent(m.id)}catch(e){}'
    new_link = 'var link="";try{link=location.origin+location.pathname.replace(/model\\.html$/,"")+"model/"+encodeURIComponent(String(m.c).toLowerCase())+".html"}catch(e){}'
    if old_link in s:
        s = s.replace(old_link, new_link)
    if s != o:
        open(p, "w", encoding="utf-8").write(s)
        changed.append("script.js")

    for root, dirs, files in os.walk(ROOT):
        rel = os.path.relpath(root, ROOT)
        if rel.startswith(("model", "img", "fonts", ".git")) or rel.startswith("e-"):
            continue
        for f in files:
            if not f.endswith(".html"):
                continue
            fp = os.path.join(root, f)
            s = open(fp, encoding="utf-8").read()
            o = s
            s = re.sub(r'script\.js\?v=13\b', 'script.js?v=%s' % SCRIPT_V, s)
            if s != o:
                open(fp, "w", encoding="utf-8").write(s)
                changed.append(os.path.relpath(fp, ROOT))
    p = os.path.join(ROOT, "sw.js")
    s = open(p, encoding="utf-8").read()
    o = s
    s = re.sub(r'script\.js\?v=13\b', 'script.js?v=%s' % SCRIPT_V, s)
    if s != o:
        open(p, "w", encoding="utf-8").write(s)
        changed.append("sw.js")

    return changed


def main():
    cat_path = os.path.join(ROOT, "data", "catalog.json")
    d = json.load(open(cat_path, encoding="utf-8"))
    cats = {c["key"]: c for c in d.get("cats", [])}
    NEW24 = {"1150-1", "1150-3", "1150-4", "1150-5", "1150-6", "1150-8", "1155-1", "1155-2", "1155-4", "1155-5", "1155-8", "1155-9", "2805-1", "2805-2", "2805-3", "2805-4", "2805-5", "2805-6", "4200-24", "4200-28", "4210-17", "4220-11", "4220-12", "4220-13", "4220-15", "4220-16", "4220-17", "4220-18", "4220-19", "5655-29", "5660-33", "7520-36", "7520-37", "7520-38", "7520-40", "7520-41", "7520-42", "7520-43", "7520-44", "7520-45", "7520-46", "7520-47", "7520-48", "7520-49", "7600-35", "7600-36", "7600-37", "7600-38", "7600-39", "7600-40", "7600-41", "7600-43", "7600-44", "7600-45", "7600-46", "7600-47", "7666-54", "7666-59", "7666-60", "7666-61", "7666-62", "7666-63", "7666-64", "7666-65", "7666-66", "8700-8", "8700-12", "8700-15", "8700-18", "8700-19", "8700-20", "8700-21", "8710-4", "8710-5", "8710-7", "8710-8", "8710-13", "8710-14", "8710-15", "8710-16", "8710-17", "8710-18", "8710-19", "8710-20", "8710-21", "8720-1", "8720-10", "8720-11", "8720-12", "8720-13", "8760-1", "8760-2", "8760-7", "8760-8", "8760-9", "8760-10", "8801-1", "8801-2", "8801-3", "8801-4", "8801-5", "8801-6", "8801-7", "8811-1", "8811-5", "8811-8", "8811-9", "8811-13", "8811-14", "8811-15", "8811-16", "8811-17", "8811-18", "8811-19", "8811-20", "8820-3", "8820-4", "8820-5", "8820-7", "8860-11", "8910-20", "8940-1", "8940-2", "8940-3", "8940-8", "8940-9", "8940-10", "8940-11", "8950-1", "8950-2", "8960-1", "8980-8", "8980-9", "8980-10", "8980-11", "8980-12", "8980-13", "8980-14", "8980-15", "8980-16", "8980-17", "6100-20", "6260-3", "6727-1", "6727-2", "6727-3", "6727-4", "6727-5", "6727-6", "6727-7", "6727-8", "6837-1"}
    models = [m for m in d.get("models", []) if not m.get("off") and m.get("cat") in cats]
    for m in models:
        if m.get("new") and m.get("c") not in NEW24:
            m.pop("new", None)
    out_dir = os.path.join(ROOT, "model")
    os.makedirs(out_dir, exist_ok=True)

    seen = {}
    for m in models:
        slug, url, page = build_page(m, cats, models, None)
        if slug in seen:
            raise SystemExit("duplicate slug %s for %s and %s" % (slug, m["c"], seen[slug]))
        seen[slug] = m["c"]
        with open(os.path.join(out_dir, slug + ".html"), "w", encoding="utf-8") as f:
            f.write(page)

    for f in os.listdir(out_dir):
        if f.endswith(".html") and f[:-5] not in seen:
            os.remove(os.path.join(out_dir, f))

    sitemap = build_sitemap(models, cats)
    with open(os.path.join(ROOT, "sitemap.xml"), "w", encoding="utf-8") as f:
        f.write(sitemap)

    changed = patch_files()
    print("generated %d model pages" % len(seen))
    print("patched: " + ", ".join(changed))


if __name__ == "__main__":
    main()
