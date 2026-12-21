# v24b (21 Dec 2026) — compact desktop filter bar: let the controls scroll inside .fx instead of widening the bar (EN page size chips), cache bump
import io, os

def load(p):
    return io.open(p, encoding='utf-8').read()

def save(p, s, s0):
    if s != s0:
        io.open(p, 'w', encoding='utf-8').write(s)
        print('patched', p)
    else:
        print('no change', p)

CSS = """
/* ---------- v24b (21 Dec 2026): compact desktop filter row — controls scroll inside .fx instead of overflowing the bar ---------- */
@media (min-width:980px){
 .fx{overflow-x:auto;scrollbar-width:none;-ms-overflow-style:none}
 .fx::-webkit-scrollbar{display:none}
}
"""
s0 = load('styles.css')
s = s0
if 'v24b (21 Dec 2026)' not in s:
    s = s.rstrip('\n') + '\n' + CSS
save('styles.css', s, s0)

s0 = load('sw.js')
s = s0.replace("var V = 'dg-v24';", "var V = 'dg-v25';").replace('styles.css?v=17', 'styles.css?v=18')
save('sw.js', s, s0)

n = 0
for root, dirs, files in os.walk('.'):
    dirs[:] = [d for d in dirs if d not in ('.git', 'tmp', 'node_modules')]
    for fn in files:
        if not fn.endswith('.html'):
            continue
        p = os.path.join(root, fn)
        try:
            t0 = load(p)
        except Exception:
            continue
        t = t0.replace('styles.css?v=17', 'styles.css?v=18')
        if t != t0:
            io.open(p, 'w', encoding='utf-8').write(t)
            n += 1
print('html updated:', n)
