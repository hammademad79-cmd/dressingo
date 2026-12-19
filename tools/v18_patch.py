#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Dressingo v18 (19/12/2026): phone-review fixes.
1) hero ghost buttons readable on the dark hero
2) category tiles (الأقسام) in the new card style
3) sticky search/filter bar: opaque, full-width, never cut
4) card photos never cropped (contain), model page too
5) text fixes: «الشتاءء», «وصل جديد · New Collection», Arabic-Indic digits
6) service worker cache bump
"""
import io, os, re, glob


def rw(p):
    return io.open(p, encoding='utf-8').read()


def save(p, s):
    io.open(p, 'w', encoding='utf-8').write(s)


log = []

CSS = r"""

/* ---------- v18 (19 Dec 2026): phone review ---------- */
/* 1) hero ghost button: gold on dark, readable */
.hero .btn-ghost{color:var(--gd2);border-color:var(--gd);background:rgba(212,175,106,.08)}
.hero .btn-ghost:hover{background:rgba(212,175,106,.18);color:#fff;border-color:var(--gd2)}
/* 2) category tiles: white card, product photo on white, gold count line */
.tiles .tile{background:#fff;border:1px solid var(--line);border-radius:var(--r);aspect-ratio:auto;height:auto;padding:0;overflow:hidden;display:flex;flex-direction:column;box-shadow:var(--sh1);color:var(--ink);isolation:auto}
.tiles .tile img{width:100%;height:auto;aspect-ratio:3/4;object-fit:contain;object-position:center;background:#fff;border-bottom:1px solid var(--line);transition:none}
.tiles .tile:hover{border-color:var(--gd);box-shadow:var(--sh2)}
.tiles .tile:hover img{transform:none}
.tiles .tile-t{position:static;inset:auto;padding:11px 12px 12px;background:#fff;display:flex;flex-direction:column;gap:1px}
.tiles .tile-t b{font-size:15.5px;color:var(--ink);font-weight:800;line-height:1.45}
.tiles .tile-t small{color:var(--gd-ink);font-weight:700;font-size:13px;line-height:1.5}
.tiles .tile.soon{background:var(--bk);border-color:#4a3e24}
.tiles .tile.soon .tile-t{background:none;padding:16px}
.tiles .tile.soon b{color:#fff}
/* 3) sticky search/filter bar: full-width, opaque, clean edge — nothing cut */
@media (max-width:979px){
 .tools{padding-top:10px;padding-bottom:8px;gap:10px;background:var(--bg);border-bottom:1px solid var(--line);box-shadow:0 10px 16px -14px rgba(27,25,21,.6);z-index:28}
 .tools::before{display:none!important}
}
@media (min-width:980px){.tools{z-index:28}}
/* 4) photos: show the whole garment — contain, never a hard crop */
.card .ph img,.card .ph img.fit{object-fit:contain!important;object-position:center center!important;left:0!important;top:0!important;width:100%!important;height:100%!important}
.mp-imgs img{width:auto;max-width:100%;margin-inline:auto;object-fit:contain}
/* 5) typography polish */
.card .meta span{margin-inline-end:4px}
.foot-s{direction:rtl}
.svc-bigc,.svc-c{text-align:start}
.mp-g{line-height:1.65}
"""

css = rw('styles.css')
if 'v18 (19 Dec 2026): phone review' not in css:
    save('styles.css', css + CSS)
    log.append('styles.css: v18 block appended')
else:
    log.append('styles.css: v18 already present')

idx = rw('index.html')
o = idx
for a, b in [
    ('موسم الشتاءء هلق', 'موسم الشتاء هلق'),
    ('وصل جديد · New Collection', 'وصل جديد · تشكيلة جديدة'),
    ('٢٤–٤٨ ساعة', '24–48 ساعة'),
    ('٢٤-٤٨ ساعة', '24-48 ساعة'),
]:
    idx = idx.replace(a, b)
if idx != o:
    save('index.html', idx)
    log.append('index.html: text fixes (الشتاءء / وصل جديد / أرقام عربية → 24–48)')
else:
    log.append('index.html: no text change')

for p in sorted(glob.glob('*.html')):
    s = rw(p)
    if 'جوارب بامبو نسائي ورجالي' in s:
        s = s.replace('جوارب بامبو نسائي ورجالي', 'جوارب بامبو نسائية ورجالية')
        save(p, s)
        log.append('hero wording fixed: ' + p)

sw = rw('sw.js')
if "var V = 'dg-v6';" in sw:
    save('sw.js', sw.replace("var V = 'dg-v6';", "var V = 'dg-v7';"))
    log.append('sw.js: cache dg-v6 -> dg-v7')
else:
    log.append('sw.js: cache version untouched')

os.makedirs('qa', exist_ok=True)
io.open('qa/v18_applied.md', 'w', encoding='utf-8').write('# v18 applied\n\n' + '\n'.join('- ' + x for x in log) + '\n')
print('\n'.join(log))
