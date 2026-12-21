# v23 (21 Dec 2026) — layout QA fixes: full category labels, footer/WA clearance,
# one content edge on desktop, static filter bar, even «شو بدك؟» card rows.
import io

def load(p):
    return io.open(p, encoding='utf-8').read()

def save(p, s, s0):
    if s != s0:
        io.open(p, 'w', encoding='utf-8').write(s)
        print('patched', p)
    else:
        print('no change', p)

# 1) styles.css — append the v23 block once
CSS23 = """
/* ---------- v23 (21 Dec 2026): layout QA — full category labels, footer/WA clearance, one content edge, static filter bar ---------- */
/* 1) the category name on the «وصل جديد» cards (home rail) and on product card labels wraps to 2 lines instead of being cut */
.nwc-k{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;white-space:normal;overflow:hidden;text-overflow:clip;line-height:1.35;padding:2px 8px}
.card .cat-l{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;white-space:normal;overflow:hidden;text-overflow:clip;line-height:1.4}
/* 2) the floating WhatsApp button never sits on the footer copyright line (it is 74px tall from the bottom edge) */
.foot{padding-bottom:96px}
/* 3) one content edge on desktop: hero, category hero, «كيف تطلب» and the footer share the 1168px content column */
@media (min-width:1232px){
 .hero-in,.cat-hero>*,.how>*,.foot-in{padding-inline:var(--gut)}
}
/* 4) search + filters bar: no sideways clip from the full-bleed backdrop, and it scrolls away on desktop too (it is ~180px tall) */
.tools{position:static;box-shadow:none}
@media (min-width:980px){.tools::before{inset:0}}
"""

s0 = load('styles.css')
s = s0
if 'v23 (21 Dec 2026)' not in s:
    s = s.rstrip('\n') + '\n' + CSS23
save('styles.css', s, s0)

# 2) svc.js — «شو بدك؟» cards: all grid rows the same height (until a card is opened)
s0 = load('svc.js')
s = s0
old = '.svc-g{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:14px}\n.svc-c{position:relative'
new = '.svc-g{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:14px;grid-auto-rows:1fr}\n.svc-g:has(details[open]){grid-auto-rows:auto}\n.svc-c{position:relative'
if old in s:
    s = s.replace(old, new, 1)
save('svc.js', s, s0)

# 3) track.js — cache-bust svc.js
s0 = load('track.js')
s = s0.replace('svc.js?v=3', 'svc.js?v=4')
save('track.js', s, s0)

# 4) sw.js — bump the service worker cache version
s0 = load('sw.js')
s = s0.replace("var V = 'dg-v22';", "var V = 'dg-v23';")
save('sw.js', s, s0)
