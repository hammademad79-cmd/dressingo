# -*- coding: utf-8 -*-
import io, re, json, os, glob

def rd(p): return io.open(p, encoding='utf-8').read()
def wr(p, s): io.open(p, 'w', encoding='utf-8').write(s)

cat = json.load(open('data/catalog.json', encoding='utf-8'))
id_to_code = {m['id']: m['c'] for m in cat['models']}
def slug(code):
    return re.sub(r'[^a-z0-9-]+', '-', str(code).strip().lower()).strip('-')
code_to_slug = {m['c']: slug(m['c']) for m in cat['models']}
id_to_slug = {m['id']: slug(m['c']) for m in cat['models']}
for m in cat['models']:
    id_to_slug.setdefault(m['c'], slug(m['c']))

SOCIALS = ["https://www.instagram.com/dressingo.toptan/", "https://t.me/Dressingo_Toptan", "https://www.facebook.com/102001679302800", "https://www.snapchat.com/add/dressingotoptan"]

root_html = [f for f in glob.glob('*.html') if f not in ('about.html',)]
html_files = root_html + ['blog/index.html', 'blog/import-clothes-from-turkey.html', 'model.html']

def patch_org(obj):
    if isinstance(obj, dict):
        if obj.get('@type') == 'Organization' and 'sameAs' not in obj:
            obj['sameAs'] = SOCIALS
        for v in obj.values(): patch_org(v)
    elif isinstance(obj, list):
        for v in obj: patch_org(v)

def patch_ld(s):
    def repl(m):
        tag_open, body = m.group(1), m.group(2)
        try:
            d = json.loads(body)
        except Exception:
            return m.group(0)
        patch_org(d)
        return tag_open + json.dumps(d, ensure_ascii=False, separators=(',', ':')) + '</script>'
    return re.sub(r'(<script[^>]*application/ld\+json[^>]*>)(.*?)</script>', repl, s, flags=re.S)

def patch_footer(s, prefix=''):
    if 'foot-links' in s: return s
    links = ('<p class="foot-links"><a href="%sabout.html">من نحن</a> · <a href="%sprivacy.html">سياسة الخصوصية</a> · '
             '<a href="%sterms.html">الشروط والأحكام</a> · <a href="%sreturns.html">الإرجاع والاستبدال</a></p>') % (prefix, prefix, prefix, prefix)
    if '<p class="foot-s">' in s:
        s = s.replace('<p class="foot-s">', links + '\n  <p class="foot-s">', 1)
    return s

for f in html_files:
    s = rd(f)
    o = s
    s = s.replace('ووالسعر', 'والسعر')
    s = re.sub(r'(?:\.\./)?model\.html\?c=([A-Za-z0-9\-]+)', lambda m: m.group(0).split('?')[0].rsplit('model.html',1)[0] + 'model/' + id_to_slug.get(m.group(1), slug(m.group(1))) + '.html', s)
    s = patch_ld(s)
    pre = '../' if f.startswith('blog/') else ''
    s = patch_footer(s, pre)
    if s != o: wr(f, s); print('patched', f)

s = rd('cart.html')
s = s.replace('<meta name="robots" content="noindex">', '<meta name="robots" content="noindex, follow">')
s = s.replace('<meta name="robots" content="index, follow, max-image-preview:large">\n', '')
wr('cart.html', s)

s = rd('blog/index.html')
s = s.replace('../styles.css?v=12', '../styles.css?v=13').replace('underwear.html', 'women_underwear.html')
wr('blog/index.html', s)

s = rd('kids.html')
s = re.sub(r'<meta name="robots" content="[^"]*">', '<meta name="robots" content="noindex, follow">', s, count=1)
wr('kids.html', s)

new = ('<!doctype html>\n<html lang="ar" dir="rtl">\n<head>\n<meta charset="utf-8">\n'
       '<meta name="viewport" content="width=device-width, initial-scale=1">\n'
       '<title>الملابس الداخلية — داخلي نسائي ورجالي | Dressingo Toptan</title>\n'
       '<meta name="description" content="قسم الملابس الداخلية انقسم لقسمين: داخلي نسائي وداخلي رجالي — اختار القسم اللي بدك ياه.">\n'
       '<meta http-equiv="refresh" content="0; url=women_underwear.html">\n'
       '<link rel="canonical" href="https://hammademad79-cmd.github.io/dressingo/women_underwear.html">\n'
       '<meta name="robots" content="noindex, follow">\n</head>\n<body>\n'
       '<p>انتقلت الصفحة: <a href="women_underwear.html">داخلي نسائي</a> · <a href="men_underwear.html">داخلي رجالي</a></p>\n'
       '<script>location.replace("women_underwear.html");</script>\n</body>\n</html>\n')
wr('underwear.html', new)

s = rd('script.js')
s = s.replace('if(q){q.addEventListener("input",filt);', 'if(q){var qt=0;q.addEventListener("input",function(){clearTimeout(qt);qt=setTimeout(filt,180)});')
wr('script.js', s)

NEW24 = ['900','901','902','918','929','940','942','723','340','205','960','354','061','091','2078','532','529','574','346','355','8945-7','021','4101','335']
for m in cat['models']:
    if m['c'] in NEW24:
        m['new'] = 1
    else:
        m.pop('new', None)
json.dump(cat, open('data/catalog.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print('new count', sum(1 for m in cat['models'] if m.get('new')))

s = rd('tools/add_offers.py')
s = s.replace('"availability": "https://schema.org/InStock",', '"priceValidUntil": "2027-06-30",')
wr('tools/add_offers.py', s)

s = rd('tools/generate_model_pages.py')
if 'xmlns:image' not in s:
    s = s.replace("'<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\">',",
                  "'<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\" xmlns:image=\"http://www.google.com/schemas/sitemap-image/1.1\">',")
    s = s.replace('''    def add(loc, prio):
        lines.append("<url><loc>%s</loc><lastmod>%s</lastmod><priority>%s</priority></url>" % (loc, TODAY, prio))''',
'''    def add(loc, prio, imgs=None):
        row = "<url><loc>%s</loc><lastmod>%s</lastmod><priority>%s</priority>" % (loc, TODAY, prio)
        for im in (imgs or [])[:4]:
            row += "<image:image><image:loc>%s</image:loc></image:image>" % im
        row += "</url>"
        lines.append(row)''')
    s = s.replace('''    cat_keys = ["women", "men", "modest", "sets", "shorts", "lingerie", "women_underwear", "men_underwear", "socks", "kids", "broken_series"]''',
                  '''    cat_keys = ["women", "men", "modest", "sets", "shorts", "lingerie", "women_underwear", "men_underwear", "socks", "broken_series"]''')
    s = s.replace('''    add(BASE + "/blog/", "0.8")''',
'''    add(BASE + "/blog/", "0.8")
    for tp in ["about.html", "shipping.html", "privacy.html", "terms.html", "returns.html"]:
        add("%s/%s" % (BASE, tp), "0.5")''')
    s = s.replace('''    for m in models:
        add("%s/model/%s.html" % (BASE, slug_of(m["c"])), "0.6")''',
'''    for m in models:
        if m.get("cat") == "kids":
            continue
        imgs = [("%s/%s" % (BASE, i.lstrip("/"))) for i in (m.get("img") or [])]
        add("%s/model/%s.html" % (BASE, slug_of(m["c"])), "0.6", imgs)''')
    s = s.replace('TODAY = "2026-12-18"', 'TODAY = "2026-12-19"')
s = s.replace('title = "كود %s — %s جملة من تركيا | Dressingo Toptan" % (code, cat_title or group)',
              'title = "كود %s — %s جملة من تركيا | Dressingo Toptan" % (code, group or cat_title)')
s = s.replace('<h1 class="mp-h">\u0643\u0648\u062f <span dir="ltr">%(code)s</span>%(new_badge)s</h1>',
              '<h1 class="mp-h">\u0643\u0648\u062f <span dir="ltr">%(code)s</span> \u2014 %(group)s%(new_badge)s</h1>')
s = s.replace('<p class="foot-s">', '<p class="foot-links"><a href="about.html">من نحن</a> · <a href="privacy.html">سياسة الخصوصية</a> · <a href="terms.html">الشروط والأحكام</a> · <a href="returns.html">الإرجاع والاستبدال</a></p>\n  <p class="foot-s">', 1) if 'foot-links' not in s else s
wr('tools/generate_model_pages.py', s)

s = rd('sw.js')
s = s.replace("var V = 'dg-v12';", "var V = 'dg-v13';")
s = s.replace("./styles.css?v=13', './script.js?v=14', './lang.js?v=3', './track.js?v=2', './engage.js?v=1'",
              "./styles.css?v=13', './script.js?v=16', './lang.js?v=5', './track.js?v=4', './engage.js?v=1'")
s = s.replace("./kids.html', './broken_series.html', './model.html', './cart.html', './shipping.html', './underwear.html',",
              "./kids.html', './broken_series.html', './model.html', './cart.html', './shipping.html', './about.html', './privacy.html', './terms.html', './returns.html',")
s = s.replace("  if (cached) return cached;            // بسرعة من الكاش، والتحديث بالخلفية",
              "  var fresh = /\\/data\\/.*\\.json$|\\.html$/.test(new URL(req.url).pathname);\n  if (cached && !fresh) return cached;\n  if (cached && fresh) return net.then(function (r) { return r || cached; });")
wr('sw.js', s)

s = rd('styles.css')
if 'foot-links' not in s:
    s += "\n/* trust links in footer */\n.foot-links{margin:10px 0 0;font-size:12px;color:#b7b0a2;line-height:1.9}.foot-links a{color:#e6c98c;text-decoration:underline;text-underline-offset:2px}\n"
    wr('styles.css', s)
print('done')
