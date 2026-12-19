#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Dressingo — English QA round 2 fixes (idempotent).

Fixes, applied to the live files:
 1. track.js loader: relative path + new version (?v=4) on every page, so no doubled
    path and returning visitors get the new file past the service-worker cache.
 2. mp-dl: remove duplicate Sizes / Series rows whatever added them.
 3. H1 «Code 723 Factory 1»: a real non-breaking space before the factory chip, so the
    separator survives Google Translate.
 4. Sizes keep their hyphens (S-M-L-XL): sizes and codes are marked notranslate.
 5. Cards added by «عرض المزيد» get re-translated: window.dgLangRefresh() + explicit
    re-translate trigger, called after the grid redraws.
 6. Cache bumped: script.js?v=15, lang.js?v=4, track.js?v=4, sw cache dg-v11.
 7. Model-page generator: same loader, sizes notranslate, script version.

Run from the repo root: python3 tools/fix_en_qa2.py
"""
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SCRIPT_V = "15"
TRACK_V = "4"
LANG_V = "4"

changed = []
missed = []


def read(p):
    with open(p, encoding="utf-8") as f:
        return f.read()


def write(p, s):
    with open(p, "w", encoding="utf-8") as f:
        f.write(s)


def edit(p, pairs, label):
    """pairs: list of (old, new). Skips a pair already applied; records a miss otherwise."""
    s = read(p)
    o = s
    for old, new in pairs:
        if new in s:
            continue
        if old not in s:
            missed.append("%s: %s" % (label, old[:60].replace("\n", "\\n")))
            continue
        s = s.replace(old, new, 1)
    if s != o:
        write(p, s)
        changed.append(label)


# ---------------------------------------------------------------- lang.js
LANG_PROTECT = r"""
  /* ---------- عناصر لازم تضل زي ما هي بالترجمة: المقاسات والأكواد ---------- */
  var NT_SEL = '.mp-dl dd[dir="ltr"],.mp-dl dd[dir="LTR"],h1.mp-h span[dir="ltr"],.pni-code,.code b,.mp-ch b';
  function protectNoTranslate(lang) {
    try {
      var els = document.querySelectorAll(NT_SEL), i, el;
      for (i = 0; i < els.length; i++) {
        el = els[i];
        if (lang === 'ar') {
          if (el.getAttribute('data-dg-nt')) {
            el.removeAttribute('data-dg-nt');
            el.removeAttribute('translate');
            el.classList.remove('notranslate');
          }
          continue;
        }
        if (el.getAttribute('data-dg-nt')) continue;
        el.setAttribute('data-dg-nt', '1');
        el.setAttribute('translate', 'no');
        el.classList.add('notranslate');
      }
    } catch (e) {}
  }
  /* ---------- إعادة الترجمة عند إضافة كروت جديدة (عرض المزيد / بحث / فلترة) ---------- */
  function forceTranslate() {
    try {
      var tries = 0;
      var iv = setInterval(function () {
        var sel = document.querySelector('.goog-te-combo');
        if (!sel) { if (++tries > 40) clearInterval(iv); return; }
        clearInterval(iv);
        sel.value = '';
        sel.dispatchEvent(new Event('change'));
        setTimeout(function () {
          try {
            sel.value = desired;
            sel.dispatchEvent(new Event('change'));
          } catch (e) {}
        }, 90);
      }, 150);
    } catch (e) {}
  }
  window.dgLangRefresh = function (root) {
    try {
      if (desired === 'ar') return;
      if (desired === 'en') {
        glossify(root && root.nodeType === 1 ? root : document.body);
        applyMeta('en');
        applyFull('en');
        applyAria(null, 'en');
      }
      protectNoTranslate(desired);
      forceTranslate();
    } catch (e) {}
  };
"""

edit(
    os.path.join(ROOT, "lang.js"),
    [
        (
            "  function boot() {",
            LANG_PROTECT + "\n  function boot() {",
        ),
        (
            "      applyFull('en');\n      glossify(document.body);\n      applyAria(null, 'en');",
            "      applyFull('en');\n      glossify(document.body);\n      applyAria(null, 'en');\n      protectNoTranslate('en');",
        ),
        (
            "      applyFull('ar');\n      applyMeta('ar');\n      applyAria(null, 'ar');\n      return;",
            "      applyFull('ar');\n      applyMeta('ar');\n      applyAria(null, 'ar');\n      protectNoTranslate('ar');\n      return;",
        ),
        (
            "      var sel = document.querySelector('.goog-te-combo');\n"
            "      if (sel) {\n"
            "        if (sel.value === desired) sel.value = '';\n"
            "        sel.value = desired;\n"
            "        sel.dispatchEvent(new Event('change'));\n"
            "      }\n"
            "      if (desired === 'en') { applyMeta('en'); applyFull('en'); applyAria(null, 'en'); }",
            "      forceTranslate();\n"
            "      if (desired === 'en') { applyMeta('en'); applyFull('en'); applyAria(null, 'en'); protectNoTranslate('en'); }",
        ),
        (
            "            if (en && tn.parentNode && !isSkipped(tn.parentNode)) glossTextNode(tn);",
            "            if (en && tn.parentNode && !isSkipped(tn.parentNode)) glossTextNode(tn);\n            if (en) protectNoTranslate('en');",
        ),
        (
            "              if (en && nd.parentNode && !isSkipped(nd.parentNode)) glossTextNode(nd);",
            "              if (en && nd.parentNode && !isSkipped(nd.parentNode)) glossTextNode(nd);\n              if (en) protectNoTranslate('en');",
        ),
        (
            "            if (en) { applyFull('en'); applyAria(nd, 'en'); }",
            "            if (en) { applyFull('en'); applyAria(nd, 'en'); protectNoTranslate('en'); }",
        ),
    ],
    "lang.js",
)

# ---------------------------------------------------------------- track.js
DEDUPE_FN = r"""
function dedupeDl(dl){
 try{
  if(!dl)return;
  var seen={},rows=Array.prototype.slice.call(dl.querySelectorAll("div"));
  for(var i=0;i<rows.length;i++){
   var dt=rows[i].querySelector("dt");if(!dt)continue;
   var k=(dt.textContent||"").replace(/\s+/g," ").trim();
   if(!k)continue;
   if(seen[k]){if(rows[i].parentNode)rows[i].parentNode.removeChild(rows[i])}else{seen[k]=1}
  }
 }catch(e){}
}
"""
edit(
    os.path.join(ROOT, "track.js"),
    [
        (
            "function tagModel(){",
            DEDUPE_FN.strip() + "\nfunction tagModel(){",
        ),
        (
            ' sp.parentNode.insertBefore(document.createTextNode(" "),sp.nextSibling);sp.parentNode.insertBefore(el,sp.nextSibling);',
            ' sp.parentNode.insertBefore(document.createTextNode("\\u00a0"),sp.nextSibling);sp.parentNode.insertBefore(el,sp.nextSibling);',
        ),
        (
            'if(m.sizes&&/اسأل على واتساب/.test(dd.textContent)){dd.textContent=m.sizes;dd.setAttribute("dir","ltr")}',
            'if(m.sizes&&/اسأل على واتساب/.test(dd.textContent)){dd.textContent=m.sizes;dd.setAttribute("dir","ltr");dd.setAttribute("translate","no");dd.classList.add("notranslate")}',
        ),
        (
            "  if(!hasSeri&&units(m)>1){var d2=document.createElement(\"div\");d2.innerHTML='<dt>السيري</dt><dd></dd>';d2.querySelector(\"dd\").textContent=seriLine(m);dl.appendChild(d2)}\n }",
            "  if(!hasSeri&&units(m)>1){var d2=document.createElement(\"div\");d2.innerHTML='<dt>السيري</dt><dd></dd>';d2.querySelector(\"dd\").textContent=seriLine(m);dl.appendChild(d2)}\n }\n dedupeDl(page.querySelector(\".mp-dl\"));",
        ),
        (
            'ln.href=BASE+"data/dg.css?v=2"',
            'ln.href=BASE+"data/dg.css?v=3"',
        ),
    ],
    "track.js",
)

# ---------------------------------------------------------------- script.js
edit(
    os.path.join(ROOT, "script.js"),
    [
        (
            ' mw.innerHTML=left>0?\'<button type="button" class="btn-ghost more-btn" id="more-btn">عرض المزيد (\'+Math.min(PAGE,left)+\' من \'+list.length+\' موديل)</button>\':(list.length>PAGE?\'<span class="muted">هيك شفت كل الموديلات (\'+list.length+\')</span>\':"");\n try{cUI()}catch(e){}}',
            ' mw.innerHTML=left>0?\'<button type="button" class="btn-ghost more-btn" id="more-btn">عرض المزيد (\'+Math.min(PAGE,left)+\' من \'+list.length+\' موديل)</button>\':(list.length>PAGE?\'<span class="muted">هيك شفت كل الموديلات (\'+list.length+\')</span>\':"");\n try{cUI()}catch(e){}\n try{if(window.dgLangRefresh)window.dgLangRefresh(grid)}catch(e){}}',
        ),
    ],
    "script.js",
)

# ---------------------------------------------------------------- sw.js
s = read(os.path.join(ROOT, "sw.js"))
o = s
s = s.replace("var V = 'dg-v10';", "var V = 'dg-v11';")
s = s.replace("'./data/dg.css?v=2'", "'./data/dg.css?v=3'")
s = s.replace("'./script.js?v=14'", "'./script.js?v=%s'" % SCRIPT_V)
s = s.replace("'./lang.js?v=3'", "'./lang.js?v=%s'" % LANG_V)
s = s.replace("'./track.js?v=2'", "'./track.js?v=%s'" % TRACK_V)
if s != o:
    write(os.path.join(ROOT, "sw.js"), s)
    changed.append("sw.js")

# ---------------------------------------------------------------- data/dg.css (version bump target must exist)
css_path = os.path.join(ROOT, "data", "dg.css")
if os.path.exists(css_path) and "dg-qa2" not in read(css_path):
    s = read(css_path)
    s = s + "\n/* dg-qa2: المقاسات والأكواد بلا ترجمة + شارة المصنع بمسافة حقيقية */\n" \
            ".mp-dl dd[dir=\"ltr\"]{unicode-bidi:isolate;direction:ltr}\n" \
            "h1.mp-h .gtag{white-space:nowrap}\n"
    write(css_path, s)
    changed.append("data/dg.css")

# ---------------------------------------------------------------- generate_model_pages.py
edit(
    os.path.join(ROOT, "tools", "generate_model_pages.py"),
    [
        ('SCRIPT_V = "14"', 'SCRIPT_V = "%s"' % SCRIPT_V),
        (
            '<script src="/dressingo/track.js?v=2" defer></script>',
            '<script src="track.js?v=%s" defer></script>' % TRACK_V,
        ),
        (
            '    if sizes:\n        row("المقاسات", sizes, True)',
            '    if sizes:\n        dl += \'<div><dt>المقاسات</dt> <dd dir="ltr"><span class="notranslate" translate="no">%s</span></dd></div>\' % esc(sizes)',
        ),
    ],
    "tools/generate_model_pages.py",
)

# ---------------------------------------------------------------- every page's loader
LOADER_RE = re.compile(r'src="(?:\.\./)?(?:/dressingo/)?track\.js\?v=\d+"')
JS_RE = re.compile(r'src="(?:\.\./)?(?:/dressingo/)?(script\.js)\?v=\d+"')
pages = 0
for root, dirs, files in os.walk(ROOT):
    rel = os.path.relpath(root, ROOT)
    if rel.startswith(("model", "img", "fonts", ".git", "data", "tools")) or rel.startswith("e-"):
        continue
    in_blog = rel == "blog" or rel.startswith("blog" + os.sep)
    for f in files:
        if not f.endswith(".html"):
            continue
        p = os.path.join(root, f)
        s = read(p)
        o = s
        tgt = ("../track.js?v=%s" % TRACK_V) if in_blog else ("track.js?v=%s" % TRACK_V)
        s = LOADER_RE.sub('src="%s"' % tgt, s)
        s = JS_RE.sub(lambda m: 'src="%s?v=%s"' % (m.group(1), SCRIPT_V), s)
        if s != o:
            write(p, s)
            pages += 1
if pages:
    changed.append("%d html pages" % pages)

print("changed: " + (", ".join(changed) if changed else "nothing"))
if missed:
    print("NOT APPLIED (%d):" % len(missed))
    for m in missed:
        print("  - " + m)
else:
    print("all patches applied")
