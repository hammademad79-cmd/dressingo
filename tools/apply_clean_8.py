#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Apply the 8 restored clean model images (1080x1440, no side band)."""
import json
import os
import re
import sys

if len(sys.argv) < 2:
    print('usage: apply_clean_8.py <names_file>')
    sys.exit(2)
NAMES = set(x.strip() for x in open(sys.argv[1], encoding='utf-8') if x.strip())
W, H = 1080, 1440
MODEL_IDS = {'w-c840-902', 'w-c840-750', 'u-c801-501', 'u-c804-501'}
EXPECTED = {
    'w-c840-902-0.webp', 'w-c840-750-0.webp', 'w-c840-750-1.webp', 'w-c840-750-2.webp',
    'u-c801-501-0.webp', 'u-c804-501-0.webp', 'u-c804-501-1.webp', 'u-c804-501-2.webp',
}
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
print('names:', sorted(NAMES))
if NAMES != EXPECTED:
    print('unexpected names set'); sys.exit(1)

CAT = 'data/catalog.json'
raw = open(CAT, encoding='utf-8').read()
cat = json.loads(raw)
models = cat.get('models', [])
n_cat = 0
for m in models:
    if m.get('id') in MODEL_IDS:
        if m.get('w') != W or m.get('h') != H:
            m['w'] = W
            m['h'] = H
            n_cat += 1
out = json.dumps(cat, ensure_ascii=False, separators=(',', ':'))
if out != raw:
    open(CAT, 'w', encoding='utf-8').write(out)
print('catalog: %d models set to %dx%d' % (n_cat, W, H))

sw = 'sw.js'
t = open(sw, encoding='utf-8').read()
prev = re.search(r"var V = 'dg-v(\d+)';", t).group(0)
t2 = re.sub(r"var V = 'dg-v\d+';", "var V = 'dg-v56';", t)
if t2 != t:
    open(sw, 'w', encoding='utf-8').write(t2)
print('sw: %s -> %s' % (prev, re.search(r"var V = 'dg-v\d+';", t2).group(0)))

IMG_TAG = re.compile(r'<img\b[^>]*>')
RC = re.compile(r'width="\d+"')
RH = re.compile(r'height="\d+"')
pages = 0
tags = 0
metas = 0
changed_pages = []
for dp, dn, fn in os.walk('.'):
    dn[:] = [d for d in dn if d != '.git']
    for f in fn:
        if not f.endswith('.html'):
            continue
        fp = os.path.join(dp, f)
        t = open(fp, encoding='utf-8').read()
        orig = t
        cnt = [0]

        def fix_tag(m):
            tag = m.group(0)
            sm = re.search(r'src="([^"]+)"', tag)
            if not sm:
                return tag
            base = sm.group(1).rsplit('/', 1)[-1]
            if base not in NAMES:
                return tag
            tag2 = RH.sub('height="%d"' % H, RC.sub('width="%d"' % W, tag))
            if tag2 != tag:
                cnt[0] += 1
            return tag2

        t = IMG_TAG.sub(fix_tag, t)
        tags += cnt[0]
        om = re.search(r'<meta property="og:image" content="[^"]*/([^"/]+\.webp)"', t)
        if om and om.group(1) in NAMES:
            t2 = re.sub(r'(<meta property="og:image:width" content=")\d+(")', lambda m: m.group(1) + str(W) + m.group(2), t)
            t2 = re.sub(r'(<meta property="og:image:height" content=")\d+(")', lambda m: m.group(1) + str(H) + m.group(2), t2)
            if t2 != t:
                metas += 1
            t = t2
        if t != orig:
            open(fp, 'w', encoding='utf-8').write(t)
            pages += 1
            changed_pages.append(fp)
print('html: %d pages updated (%d img tags, %d og:image meta pairs)' % (pages, tags, metas))
print('changed pages:', sorted(changed_pages))

errors = []
print('models total:', len(models))
if len(models) != 1041:
    errors.append('models total %d != 1041' % len(models))
hit = [m for m in models if any(os.path.basename(x) in NAMES for x in (m.get('img') or []))]
print('models using the 8 images:', [m['id'] for m in hit])
if set(m['id'] for m in hit) != MODEL_IDS:
    errors.append('models using images mismatch: %s' % [m['id'] for m in hit])
baddim = [m['id'] for m in hit if m.get('w') != W or m.get('h') != H]
if baddim:
    errors.append('models with wrong dims: %s' % baddim)
for name in NAMES:
    p = os.path.join('img/p', name)
    if not os.path.exists(p):
        errors.append('missing new image: %s' % name)
print('new images present in img/p: %d / 8' % sum(1 for n in NAMES if os.path.exists(os.path.join('img/p', n))))
stale = []
for dp, dn, fn in os.walk('.'):
    dn[:] = [d for d in dn if d != '.git']
    for f in fn:
        if not f.endswith('.html'):
            continue
        fp = os.path.join(dp, f)
        t = open(fp, encoding='utf-8').read()
        for tag in IMG_TAG.findall(t):
            sm = re.search(r'src="([^"]+)"', tag)
            if sm and sm.group(1).rsplit('/', 1)[-1] in NAMES:
                if ('width="%d"' % W) not in tag or ('height="%d"' % H) not in tag:
                    stale.append((fp, tag[:120]))
print('stale html img dims:', len(stale))
if stale:
    errors.append('stale html tags: %s' % stale[:3])
if pages != 12:
    errors.append('expected 12 pages changed, got %d' % pages)
if tags != 16:
    errors.append('expected 16 img tags changed, got %d' % tags)
if metas != 4:
    errors.append('expected 4 og:image meta pairs, got %d' % metas)
swt = open(sw, encoding='utf-8').read()
if "var V = 'dg-v56';" not in swt:
    errors.append('sw not at dg-v56')
if errors:
    print('VERIFY FAILED:')
    for e in errors:
        print(' -', e)
    sys.exit(1)
print('VERIFY OK')
