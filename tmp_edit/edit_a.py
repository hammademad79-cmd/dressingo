# -*- coding: utf-8 -*-
import os, re, glob

ROOT = os.getcwd()
log = []
def rd(p): return open(os.path.join(ROOT, p), encoding='utf-8').read()
def wr(p, s): open(os.path.join(ROOT, p), 'w', encoding='utf-8').write(s)

# 1) gift copy: flexible welcome gift (site.json lead line)
s = rd('data/site.json')
old_gift = "🎁 هدية مجانية مع أول طلب: دزينة جوارب (12 قطعة) لكل محل جديد."
new_gift = "🎁 هدية ترحيبية مع أول طلب لكل محل جديد — نختارها معك حسب طلبك."
if old_gift in s:
    s = s.replace(old_gift, new_gift); wr('data/site.json', s); log.append('site.json: gift line updated')
elif 'هدية ترحيبية مع أول طلب' in s:
    log.append('site.json: gift line already new')
else:
    raise SystemExit('site.json: gift line not found')

# 2) sw.js v58 + pre-cache new page
s = rd('sw.js')
if "dg-v57" in s:
    s = s.replace("var V = 'dg-v57';", "var V = 'dg-v58';")
if './catalog-prices.html' not in s:
    s = s.replace("./all.html', './new.html',", "./all.html', './new.html', './catalog-prices.html',")
    if './catalog-prices.html' not in s:
        raise SystemExit('sw.js: CORE insert failed')
wr('sw.js', s); log.append('sw.js: dg-v58 + catalog-prices.html pre-cached')

# 3) SEO titles/descriptions (target: جملة بيجامات تركية · لانجري جملة · جوارب جملة)
seo = {
 'women.html': (
  'جملة بيجامات تركيا — بيجامات وملابس منزلية نسائية بالجملة | Dressingo Toptan',
  'جملة بيجامات تركية — بيجامات نسائية وملابس منزلية بالجملة من إسطنبول | Dressingo Toptan',
  '139 موديل بيجامات وملابس منزلية نسائية جملة من تركيا لأصحاب المحلات. بيجامات شتوي ومنزلية، قمصان نوم وحوامل — مقاسات حتى 4XL — اختار الأكواد وابعتها على واتساب. Dressingo Toptan — جملة ملابس تركية من إسطنبول. شحن وتوصيل للعراق وفلسطين وليبيا والسعودية والإمارات وعُمان ومصر والجزائر والمغرب.',
  'جملة بيجامات تركية من مصانع إسطنبول لأصحاب المحلات: 139 موديل بيجامات شتوي ومنزلية، قمصان نوم وحوامل، مقاسات حتى 4XL، وسعر كل موديل مكتوب بصفحته. اختار الأكواد وابعتها على واتساب — شحن للعراق وفلسطين وليبيا والسعودية والإمارات وعُمان ومصر والجزائر والمغرب. Dressingo Toptan.',
  'جملة بيجامات تركيا، جملة بيجامات من تركيا، بيجامات نسائية جملة، بيجامات شتوي جملة، قمصان نوم جملة، ملابس حوامل جملة، جملة ملابس من تركيا، ملابس تركية بالجملة',
  'جملة بيجامات تركية، جملة بيجامات تركيا، جملة بيجامات من تركيا، بيجامات نسائية جملة، بيجامات شتوي جملة، قمصان نوم جملة، ملابس حوامل جملة، جملة ملابس من تركيا، ملابس تركية بالجملة'),
 'lingerie.html': (
  'لانجري جملة اسطنبول — لانجري وجارتير وقمصان نوم بالجملة | Dressingo Toptan',
  'لانجري جملة — لانجري وجارتير وقمصان نوم بالجملة من تركيا | Dressingo Toptan',
  '54 موديل لانجري جملة من تركيا لأصحاب المحلات. لانجري وجارتير وقمصان نوم دانتيل — موديلات دائمة طول السنة — اختار الأكواد وابعتها على واتساب. Dressingo Toptan — جملة ملابس تركية من إسطنبول. شحن وتوصيل للعراق وفلسطين وليبيا والسعودية والإمارات وعُمان ومصر والجزائر والمغرب.',
  'لانجري جملة من تركيا لأصحاب المحلات: 54 موديل لانجري وجارتير وقمصان نوم دانتيل — موديلات دائمة طول السنة، مقاسات من S حتى 5XL، وسعر كل موديل مكتوب بصفحته. اختار الأكواد وابعتها على واتساب — شحن للعراق وفلسطين وليبيا والسعودية والإمارات وعُمان ومصر والجزائر والمغرب. Dressingo Toptan.',
  'لانجري جملة اسطنبول، لانجري جملة من تركيا، جملة لانجري تركيا، أطقم جارتير جملة، قمصان نوم دانتيل جملة، لانجري بالجملة',
  'لانجري جملة، لانجري جملة اسطنبول، لانجري جملة من تركيا، جملة لانجري تركيا، أطقم جارتير جملة، قمصان نوم دانتيل جملة، لانجري بالجملة'),
 'socks.html': (
  'جملة جوارب من تركيا — جوارب نسائية ورجالية بالجملة | Dressingo Toptan',
  'جوارب جملة — جوارب بامبو وقطن نسائية ورجالية بالجملة من تركيا | Dressingo Toptan',
  '48 موديل جوارب جملة من تركيا لأصحاب المحلات. جوارب بامبو نسائية ورجالية — اختار الأكواد وابعتها على واتساب. Dressingo Toptan — جملة ملابس تركية من إسطنبول. شحن وتوصيل للعراق وفلسطين وليبيا والسعودية والإمارات وعُمان ومصر والجزائر والمغرب.',
  'جوارب جملة من تركيا لأصحاب المحلات: 48 موديل جوارب بامبو وقطن نسائية ورجالية، ون سايز، والسعر بالدزينة (12 زوج) ومكتوب بصفحة كل موديل. اختار الأكواد وابعتها على واتساب — شحن للعراق وفلسطين وليبيا والسعودية والإمارات وعُمان ومصر والجزائر والمغرب. Dressingo Toptan.',
  'جملة جوارب من تركيا، جوارب جملة، جوارب بامبو جملة، جوارب نسائية جملة، جوارب رجالية جملة، جملة جوارب تركية',
  'جوارب جملة، جملة جوارب من تركيا، جوارب بامبو جملة، جوارب نسائية جملة، جوارب رجالية جملة، جملة جوارب تركية، جوارب تركية بالجملة'),
}
for fn, tup in seo.items():
    s = rd(fn); t_old, t_new, d_old, d_new, k_old, k_new = tup
    for old, new, lab in ((t_old, t_new, 'title'), (d_old, d_new, 'desc'), (k_old, k_new, 'kw')):
        n = s.count(old)
        if n == 0:
            raise SystemExit('SEO: old %s not found in %s' % (lab, fn))
        s = s.replace(old, new); log.append('%s: %s x%d' % (fn, lab, n))
    wr(fn, s)

# 5) links on root pages + count fix 1,039 -> 1,041
pages = [p for p in glob.glob(os.path.join(ROOT, '*.html')) if os.path.basename(p) != 'catalog-prices.html']
link_top = '<a class="top-link" href="shipping.html">الشحن لبلدك</a>'
add_top = link_top + '\n <a class="top-link" href="catalog-prices.html">كتالوج الأسعار</a>'
link_nav = '<a class="cn-sec" href="shipping.html">الشحن</a>'
add_nav = link_nav + '<a class="cn-sec" href="catalog-prices.html">كتالوج الأسعار</a>'
foot_old = '<p class="foot-links"><a href="about.html">من نحن</a>'
foot_new = '<p class="foot-links"><a href="catalog-prices.html">كتالوج الجملة بالأسعار</a> · <a href="about.html">من نحن</a>'
for p in pages:
    fn = os.path.basename(p); s = rd(fn); orig = s
    if 'catalog-prices.html' not in s:
        if link_top in s: s = s.replace(link_top, add_top)
        if link_nav in s: s = s.replace(link_nav, add_nav)
        if foot_old in s: s = s.replace(foot_old, foot_new)
    c = s.count('1,039')
    if c: s = s.replace('1,039', '1,041')
    if s != orig:
        wr(fn, s); log.append('%s updated%s' % (fn, (' (1,039->1,041 x%d)' % c) if c else ''))

# 6) sitemap
if os.path.exists(os.path.join(ROOT, 'sitemap.xml')):
    sm = rd('sitemap.xml')
    if 'catalog-prices.html' not in sm:
        m = re.search(r'<url>\s*<loc>https://hammademad79-cmd\.github\.io/dressingo/</loc>.*?</url>', sm, re.S)
        if m:
            block = m.group(0)
            nb = block.replace('<loc>https://hammademad79-cmd.github.io/dressingo/</loc>', '<loc>https://hammademad79-cmd.github.io/dressingo/catalog-prices.html</loc>')
            nb = re.sub(r'<lastmod>[^<]+</lastmod>', '<lastmod>2026-12-26</lastmod>', nb)
            sm = sm.replace(block, block + '\n' + nb, 1)
            wr('sitemap.xml', sm); log.append('sitemap updated')
        else:
            log.append('sitemap: home block not found')

# 7) remove temp workflow/script/flag
for rel in ['.github/workflows/site-edit-a.yml', 'tmp_edit/edit_a.py', 'tmp_edit/run_a.flag']:
    fp = os.path.join(ROOT, rel)
    if os.path.exists(fp):
        os.remove(fp); log.append('removed ' + rel)

open(os.path.join(ROOT, 'tmp_edit_a_log.txt'), 'w', encoding='utf-8').write('\n'.join(log))
print('\n'.join(log))
