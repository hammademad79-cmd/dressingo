#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Convert the 778 old-image Dressingo models (932 photos) in-place to the unified card style.
Runs inside the repo: python3 tools/cards778_convert.py
"""
import glob, json, os, re
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
SIDEBAR_PATH = 'tools/cards778_sidebar.png'
W, H = 1080, 1350
SIDE_W = 263
BEIGE = (228, 220, 217)
BLACK = (20, 19, 19)
PILL_FILL = (255, 255, 251)
PILL_LINE = (160, 153, 124)
BOTTOM_CROP = 0.11
SIZES_OVERRIDES = {
    '257': 'S-M-L-XL', '732': 'S-M-L-XL', '245': 'S-M-L-XL', '703': 'S-M-L-XL',
    '210': 'S-M-L-XL', '265': 'S-M-L-XL', '542': 'S-M-L-XL', '725': 'S-M-L-XL',
    '597': 'S-M-L-XL', '734': 'S-M-L-XL', '912': 'S-M-L-XL', '742': 'S-M-L-XL',
}

def find_font(cands, fallbacks):
    for pat in cands:
        if '*' not in pat and '?' not in pat:
            if os.path.exists(pat):
                return pat
            continue
        pat2 = pat.replace('[wght]', '[[]wght[]]')
        hits = sorted(glob.glob(pat2, recursive=True))
        if hits:
            return hits[0]
    for p in fallbacks:
        if os.path.exists(p):
            return p
    raise SystemExit('font not found: %s' % cands)

NS = os.environ.get('FONT_LATIN')
if not NS or not os.path.exists(NS):
    NS = find_font(
        ['/usr/share/fonts/google-noto-vf/NotoSans[wght].ttf',
         '/usr/share/fonts/truetype/noto/NotoSans[wght].ttf',
         '/usr/share/fonts/**/NotoSans[wght].ttf', '/usr/share/fonts/**/NotoSans-Bold.ttf'],
        ['/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', '/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf'])
AR_FONT = os.environ.get('FONT_AR')
if not AR_FONT or not os.path.exists(AR_FONT):
    AR_FONT = find_font(
        ['/usr/share/fonts/**/DroidKufi-Bold.ttf', '/usr/share/fonts/**/NotoSansArabic-Bold.ttf',
         '/usr/share/fonts/**/NotoNaskhArabic-Bold.ttf', '/usr/share/fonts/**/DroidKufi-Regular.ttf'],
        ['/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'])
print('fonts:', NS, '|', AR_FONT)

def font(size, weight='Bold'):
    f = ImageFont.truetype(NS, size)
    try:
        f.set_variation_by_name(weight)
    except Exception:
        pass
    return f

def build_sidebar():
    base = Image.open(SIDEBAR_PATH).convert('RGB')
    side = base.crop((0, 0, SIDE_W, H))
    d = ImageDraw.Draw(side)
    d.rectangle([0, 340, 257, 445], fill=BEIGE)
    d.rectangle([0, 540, 257, 930], fill=BEIGE)
    return side

SIDEBAR = None

def make_card(code, sizes, src_path, out_path):
    global SIDEBAR
    if SIDEBAR is None:
        SIDEBAR = build_sidebar()
    im = Image.open(src_path).convert('RGB')
    w, h = im.size
    im = im.crop((0, 0, w, int(round(h * (1 - BOTTOM_CROP)))))
    pw, ph = W - SIDE_W, H
    s = max(pw / im.width, ph / im.height)
    nw, nh = round(im.width * s), round(im.height * s)
    im = im.resize((nw, nh), Image.LANCZOS)
    left = (nw - pw) // 2
    top = (nh - ph) // 2
    photo = im.crop((left, top, left + pw, top + ph))
    canvas = Image.new('RGB', (W, H), BEIGE)
    canvas.paste(SIDEBAR, (0, 0))
    canvas.paste(photo, (SIDE_W, 0))
    cd = ImageDraw.Draw(canvas)
    size = 54
    while size > 20:
        f = font(size)
        bb = cd.textbbox((0, 0), code, font=f)
        if bb[2] - bb[0] <= 190:
            break
        size -= 1
    bb = cd.textbbox((0, 0), code, font=f)
    tw = bb[2] - bb[0]
    cd.text((129 - tw / 2 - bb[0], 384.5 - (bb[1] + bb[3]) / 2), code, font=f, fill=BLACK)
    if sizes:
        parts = [p.strip() for p in re.split(r'[-=]', str(sizes)) if p.strip()]
        n = len(parts)
        pill_h, gap = 66, 14
        total = n * pill_h + (n - 1) * gap
        if total > 420:
            pill_h = max(44, int((420 - (n - 1) * gap) / n))
        total = n * pill_h + (n - 1) * gap
        top0 = round(729 - total / 2)
        pf = font(35)
        for i, ss in enumerate(parts):
            top = top0 + i * (pill_h + gap)
            cd.rounded_rectangle([35, top, 200, top + pill_h], radius=min(33, pill_h // 2),
                                 fill=PILL_FILL, outline=PILL_LINE, width=2)
            is_ar = bool(re.search(r'[\u0600-\u06FF]', ss))
            fsize = 31 if is_ar else 35
            while True:
                thisf = ImageFont.truetype(AR_FONT, fsize) if is_ar else font(fsize)
                bb = cd.textbbox((0, 0), ss, font=thisf)
                if bb[2] - bb[0] <= 145 or fsize <= 15:
                    break
                fsize -= 1
            tw = bb[2] - bb[0]
            cd.text((35 + (200 - 35) / 2 - tw / 2 - bb[0],
                     top + pill_h / 2 - (bb[1] + bb[3]) / 2), ss, font=thisf, fill=BLACK)
    gw = round(H * 0.75)
    grid = canvas.crop((0, 0, gw, H)).resize((480, 640), Image.LANCZOS)
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    grid.save(out_path, 'WEBP', quality=86, method=5)

def main():
    cat_path = 'data/catalog.json'
    cat = json.load(open(cat_path, encoding='utf-8'))
    models = cat.get('models', [])
    old = [m for m in models
           if m.get('cat') not in ('modest', 'kids', 'broken_series')
           and m.get('img')
           and not m['img'][0].endswith('.jpg')
           and not m['img'][0].startswith('img/p/l-mn')]
    print('old models:', len(old), 'photos:', sum(len(m['img']) for m in old))
    done = 0
    for m in old:
        code = str(m['c'])
        if code in SIZES_OVERRIDES:
            m['sizes'] = SIZES_OVERRIDES[code]
        sizes = (m.get('sizes') or '').strip()
        for rel in m['img']:
            if not os.path.exists(rel):
                raise SystemExit('missing source image: ' + rel)
            make_card(code, sizes, rel, rel)
            done += 1
        m['w'] = 480
        m['h'] = 640
    json.dump(cat, open(cat_path, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print('converted photos:', done)

if __name__ == '__main__':
    main()
