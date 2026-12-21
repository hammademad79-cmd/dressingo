# -*- coding: utf-8 -*-
"""Remove the hero trust line (index.html hero-trust + /en/ equivalent) — 21 Dec 2026."""
import io, re

def rd(p):
    return io.open(p, encoding='utf-8').read()

def wr(p, s):
    io.open(p, 'w', encoding='utf-8', newline='').write(s)

pat = re.compile(r'\n[ \t]*<p class="hero-trust">[^<]*</p>')
changed = []
for p in ['index.html', 'en/index.html', 'tools/gen_en_pages.py']:
    s = rd(p)
    s2 = pat.sub('', s, count=1)
    if s2 != s:
        wr(p, s2)
        changed.append(p)
        assert 'hero-trust' not in s2, p
print('changed:', changed)
