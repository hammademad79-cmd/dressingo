#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Arabic typography audit for the Dressingo site: writes qa/typo_report.md (read-only on the site)."""
import io, os, re, glob, html, json, collections


issues = collections.OrderedDict()

AR = '\u0600-\u06FF'


def add(kind, fname, text):
    issues.setdefault(kind, []).append((fname, text[:120]))


def check(fname, t):
    t = html.unescape(t)
    if not re.search('[' + AR + ']', t):
        return
    p = t.strip()
    if not p:
        return
    if '  ' in p:
        add('double-space', fname, p)
    if re.search('[' + AR + ']' + r'\s+[،.:؛؟!]', p):
        add('space-before-punctuation', fname, p)
    if re.search(r'[،؛](?![\s\d' + AR + '])', p):
        add('no-space-after-punctuation', fname, p)
    for bad in ['الشتاءء', 'جرابات', 'هلأ', 'كرتون ']:
        if bad in p:
            add('typo:' + bad, fname, p)
    if re.search('[\u0660-\u0669]', p):
        add('arabic-indic-digits', fname, p)
    if re.search('(?<![' + AR + 'ة])نسائي(?![ة' + AR + '])', p):
        add('singular-gender-word-نسائي', fname, p)
    if re.search('(?<![' + AR + 'ة])رجالي(?![ة' + AR + '])', p):
        add('singular-gender-word-رجالي', fname, p)
    if re.search(r'\(\s+', p) or re.search(r'\s+\)', p):
        add('paren-spacing', fname, p)
    if re.search('[' + AR + ']\s*[,!?]', p):
        add('latin-punctuation-in-arabic', fname, p)
    if p.count('«') != p.count('»'):
        add('unbalanced-quotes', fname, p)


for f in sorted(glob.glob('*.html')):
    if f.startswith('model') or f.startswith('google') or f.startswith('600b'):
        continue
    s = io.open(f, encoding='utf-8').read()
    s = re.sub(r'<script.*?</script>|<style.*?</style>', '', s, flags=re.S)
    for node in re.findall(r'>([^<>]+)<', s):
        check(f, node)

for f in ['script.js', 'svc.js', 'lang.js', 'track.js']:
    s = io.open(f, encoding='utf-8').read()
    for pat in (r"'([^'\n]*[" + AR + "][^'\n]*)'", r'"([^"\n]*[' + AR + '][^"\n]*)"'):
        for m in re.findall(pat, s):
            check(f, m)
    for m in re.findall(r'`([^`]*[' + AR + '][^`]*)`', s, flags=re.S):
        for line in m.split('\n'):
            check(f, line)

cat_vals = collections.Counter()
p = 'data/catalog.json'
if os.path.exists(p):
    cat = json.load(io.open(p, encoding='utf-8'))
    for m in cat.get('models', []):
        for k in ('g', 'fabric', 'colors', 'u', 'sizes'):
            v = m.get(k)
            if isinstance(v, str) and v:
                cat_vals[v] += 1
    for v in cat_vals:
        check('data/catalog.json', v)

out = ['# Dressingo — تدقيق الطباعة العربية', '', 'ناتج آلي على ملفات الموقع (HTML + JS + قيم الكتالوج). الحالات المفردة في أسماء المنتجات مش خطأ (منتج/تشكيلة).', '']
out.append('| النوع | العدد |')
out.append('|---|---|')
for k, v in issues.items():
    out.append('| %s | %d |' % (k, len(v)))
out.append('')
for k, v in issues.items():
    out.append('## ' + k + ' — %d' % len(v))
    seen = set()
    for fname, ex in v:
        if (fname, ex) in seen:
            continue
        seen.add((fname, ex))
        out.append('- [%s] %s' % (fname, ex))
        if len(seen) >= 12:
            out.append('- …')
            break
    out.append('')

os.makedirs('qa', exist_ok=True)
io.open('qa/typo_report.md', 'w', encoding='utf-8').write('\n'.join(out))
print('audit kinds:', {k: len(v) for k, v in issues.items()})
