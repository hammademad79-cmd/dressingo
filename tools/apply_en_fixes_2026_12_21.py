#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Publish EN colours draft + EN live fixes + eyedropper colour corrections; rebuild model pages."""
import base64, gzip, hashlib, io, json, glob, re, subprocess

EN_JS_SHA = '928a255e9bdd6020db8398279cfb471971d518296925fda64e076f8fba587bb0'

def main():
    b64 = ''.join(io.open('tools/en_new_2026_12_21.%d.txt' % i, encoding='ascii').read().strip() for i in (1, 2, 3))
    data = gzip.decompress(base64.b64decode(b64))
    h = hashlib.sha256(data).hexdigest()
    assert h == EN_JS_SHA, 'en.js sha mismatch: ' + h
    io.open('en.js', 'wb').write(data)
    print('en.js written:', len(data))

    pages = sorted(glob.glob('en/*.html'))
    bumped = 0; h1 = 0
    for p in pages:
        s = io.open(p, encoding='utf-8').read(); o = s
        s = re.sub(r'en\.js\?v=\d+', 'en.js?v=3', s)
        if s != o: bumped += 1
        if 'T\u00fcrkiye<br>' in s:
            s = s.replace('T\u00fcrkiye<br>', 'T\u00fcrkiye <br>'); h1 += 1
        if s != o:
            io.open(p, 'w', encoding='utf-8').write(s)
    left = [q for q in pages if re.search(r'en\.js\?v=(?!3)\d+', io.open(q, encoding='utf-8').read())]
    assert not left, left
    assert 'en.js?v=3' in io.open('en/socks.html', encoding='utf-8').read()
    assert 'T\u00fcrkiye<br>' not in io.open('en/index.html', encoding='utf-8').read()
    print('en pages bumped:', bumped, '| H1 fixed in:', h1)

    pj = ''.join(io.open('tools/eyedrop_patch_2026_12_21.%d.json' % i, encoding='utf-8').read() for i in (1, 2))
    PATCH = json.loads(pj)
    assert len(PATCH) == 358, len(PATCH)
    cat = json.load(io.open('data/catalog.json', encoding='utf-8'))
    n = 0
    for m in cat['models']:
        c = str(m.get('c'))
        if c in PATCH:
            m['colors'] = PATCH[c]; n += 1
    assert n == 358, n
    out = json.dumps(cat, ensure_ascii=False, separators=(',', ':')).encode('utf-8')
    ch = hashlib.sha256(out).hexdigest()
    assert ch == '4ba53ce1cc1999cdbcd648b89b904ae9e0f65e2671f6f2d956caf7cf4635e9e7', 'catalog hash mismatch: ' + ch
    io.open('data/catalog.json', 'wb').write(out)
    empty = sum(1 for m in cat['models'] if not m.get('colors'))
    print('eyedrop patched:', n, '| models without colours after:', empty)

    sw = io.open('sw.js', encoding='utf-8').read()
    sw2 = re.sub(r"var V = 'dg-v\d+';", "var V = 'dg-v18';", sw, count=1)
    assert sw2 != sw or "var V = 'dg-v18';" in sw
    io.open('sw.js', 'w', encoding='utf-8').write(sw2)
    print('sw cache bumped')

    subprocess.run(['python3', 'tools/generate_model_pages.py'], check=True)
    subprocess.run(['python3', 'tools/add_offers.py'], check=True)
    print('all patches applied')

if __name__ == '__main__':
    main()
