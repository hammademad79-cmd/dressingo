#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Convert the remaining old-style Dressingo card images (dr-*.jpg, cm-*.webp) to the unified card template.

Runs inside the repo: python3 tools/cards_rest_convert.py [--only img/p/a.jpg,img/p/b.webp] [--dry]

- for every model whose image is one of the old Dressingo cards (img/p/dr-*.jpg or img/p/cm-*.webp):
  crop the product photo out of the old card (right of the gold sidebar line) and rebuild it
  on the same card template used for the 778 batch (sidebar = tools/cards778_sidebar.png,
  else the sidebar of any not-yet-converted full-size card in img/p).
- replaces the file in place with the 480x640 grid crop of the new 1080x1350 card
  (JPEG for the .jpg files, WEBP for the .webp files)
- sets catalog w/h to 480/640 for those models.
"""
import glob
import json
import os
import re
import sys
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
SIDEBAR_PATH = 'tools/cards778_sidebar.png'
# any full-size old card works as the sidebar source (same logo, MODEL CODE, المقاسات, MADE IN TÜRKİYE)
SIDEBAR_SOURCES = ['img/p/dr-12101.jpg', 'img/p/dr-1005.jpg', 'img/p/dr-out-1007.jpg',
                   'img/p/dr-1955.jpg', 'img/p/dr-4434.jpg']
W, H = 1080, 1350
SIDE_W = 263
BEIGE = (228, 220, 217)
BLACK = (20, 19, 19)
PILL_FILL = (255, 255, 251)
PILL_LINE = (160, 153, 124)
# the old cards are 1080x1350 (dr) or 520x650 (cm); the gold divider line sits at 261..264 / 125..127
OLD_SIDEBAR_RATIO = 265.0 / 1080.0
PILL_TOP, PILL_BOTTOM = 540, 930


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
    """Sidebar template: the 263px sidebar of the unified card (same artwork as the 778 batch).
    If the template PNG is not in tools/, take the sidebar of any old card in img/p (same logo/labels).
    """
    if os.path.exists(SIDEBAR_PATH):
        base = Image.open(SIDEBAR_PATH).convert('RGB')
    else:
        base = None
        for cand in SIDEBAR_SOURCES:
            if not os.path.exists(cand):
                continue
            im = Image.open(cand).convert('RGB')
            if im.size == (W, H):      # only a not-yet-converted full-size card
                base = im
                break
        if base is None:
            for cand in sorted(glob.glob('img/p/dr-*.jpg')) + sorted(glob.glob('img/p/dr-*.webp')):
                im = Image.open(cand).convert('RGB')
                if im.size == (W, H):
                    base = im
                    break
        if base is None:
            raise SystemExit('sidebar template missing: tools/cards778_sidebar.png and no full-size old card in img/p')
    side = base.crop((0, 0, SIDE_W, H))
    # one cream for every card, the same as the 778 batch, so the grid looks uniform
    bg = BEIGE
    d = ImageDraw.Draw(side)
    d.rectangle([0, 340, 257, 445], fill=bg)
    d.rectangle([0, 540, 257, 930], fill=bg)
    return side


SIDEBAR = None


def split_sizes(sizes):
    """Sizes string -> pill labels. Mirrors the 778 batch: split on - or = ; age ranges (with ·) split on ·."""
    s = str(sizes or '').strip()
    if not s:
        return []
    if '·' in s:
        parts = [p.strip() for p in s.split('·') if p.strip()]
        out = []
        for p in parts:
            p = re.sub(r'\s*سنة\s*$', '', p).strip()
            out.append(p)
        return out
    return [p.strip() for p in re.split(r'[-=]', s) if p.strip()]


GOLD = (170, 140, 78)


def draw_label(cd, text):
    """Repaint the gold label above the pills (template says المقاسات; age-range cards need الأعمار بالسنة)."""
    cd.rectangle([36, 452, 228, 518], fill=BEIGE)
    fsize = 34
    while True:
        thisf = ImageFont.truetype(AR_FONT, fsize)
        bb = cd.textbbox((0, 0), text, font=thisf)
        if bb[2] - bb[0] <= 176 or fsize <= 14:
            break
        fsize -= 1
    tw = bb[2] - bb[0]
    cd.text((129 - tw / 2 - bb[0], 484 - (bb[1] + bb[3]) / 2), text, font=thisf, fill=GOLD)


def draw_pills(cd, parts):
    n = len(parts)
    gap = 14 if n <= 6 else 10
    zone = PILL_BOTTOM - PILL_TOP
    pill_h = 66
    if n * pill_h + (n - 1) * gap > zone:
        pill_h = max(30, int((zone - (n - 1) * gap) / n))
    total = n * pill_h + (n - 1) * gap
    top0 = round((PILL_TOP + PILL_BOTTOM) / 2 - total / 2)
    for i, ss in enumerate(parts):
        top = top0 + i * (pill_h + gap)
        cd.rounded_rectangle([35, top, 200, top + pill_h], radius=min(33, pill_h // 2),
                             fill=PILL_FILL, outline=PILL_LINE, width=2)
        is_ar = bool(re.search(r'[\u0600-\u06FF]', ss))
        fsize = (31 if is_ar else 35) if pill_h >= 56 else max(16, pill_h - 14)
        while True:
            thisf = ImageFont.truetype(AR_FONT, fsize) if is_ar else font(fsize)
            bb = cd.textbbox((0, 0), ss, font=thisf)
            if bb[2] - bb[0] <= 145 or fsize <= 12:
                break
            fsize -= 1
        tw = bb[2] - bb[0]
        cd.text((35 + (200 - 35) / 2 - tw / 2 - bb[0],
                 top + pill_h / 2 - (bb[1] + bb[3]) / 2), ss, font=thisf, fill=BLACK)


def old_photo(path):
    """Crop the product photo out of an old Dressingo card (everything right of the sidebar divider)."""
    im = Image.open(path).convert('RGB')
    w, h = im.size
    cut = int(round(w * OLD_SIDEBAR_RATIO))
    # sanity: the gold divider line must be right before the cut column
    px = im.load()
    def is_gold(x):
        hits = 0
        for y in range(0, h, max(1, h // 60)):
            r, g, b = px[x, y]
            if (r - b) > 30 and 100 < r < 215 and g < r:
                hits += 1
        return hits >= 30
    while cut > 2 and not is_gold(cut - 2):
        cut -= 1
        if cut < int(w * 0.18):
            raise SystemExit('sidebar divider not found in ' + path)
    return im.crop((cut, 0, w, h))


def make_card(code, sizes, src_path, out_path):
    global SIDEBAR
    if SIDEBAR is None:
        SIDEBAR = build_sidebar()
    photo = old_photo(src_path)
    pw, ph = W - SIDE_W, H
    s = max(pw / photo.width, ph / photo.height)
    nw, nh = round(photo.width * s), round(photo.height * s)
    photo = photo.resize((nw, nh), Image.LANCZOS)
    left = (nw - pw) // 2
    top = (nh - ph) // 2
    photo = photo.crop((left, top, left + pw, top + ph))
    canvas = Image.new('RGB', (W, H), BEIGE)
    canvas.paste(SIDEBAR, (0, 0))
    canvas.paste(photo, (SIDE_W, 0))
    cd = ImageDraw.Draw(canvas)
    size = 54
    f = font(size)
    while size > 20:
        f = font(size)
        bb = cd.textbbox((0, 0), code, font=f)
        if bb[2] - bb[0] <= 190:
            break
        size -= 1
    bb = cd.textbbox((0, 0), code, font=f)
    tw = bb[2] - bb[0]
    cd.text((129 - tw / 2 - bb[0], 384.5 - (bb[1] + bb[3]) / 2), code, font=f, fill=BLACK)
    parts = split_sizes(sizes)
    if parts:
        if '·' in str(sizes or ''):
            draw_label(cd, 'الأعمار بالسنة')
        draw_pills(cd, parts)
    gw = round(H * 0.75)  # 1012 px: keeps the full sidebar, drops the photo's far right edge
    grid = canvas.crop((0, 0, gw, H)).resize((480, 640), Image.LANCZOS)
    os.makedirs(os.path.dirname(out_path) or '.', exist_ok=True)
    if out_path.lower().endswith('.jpg') or out_path.lower().endswith('.jpeg'):
        grid.save(out_path, 'JPEG', quality=86, optimize=True)
    else:
        grid.save(out_path, 'WEBP', quality=86, method=5)
    return canvas


def is_old_model(m):
    imgs = m.get('img') or []
    if not imgs:
        return False
    return all(i.endswith('.jpg') or i.startswith('img/p/cm-') for i in imgs)


def main():
    args = sys.argv[1:]
    only = None
    dry = '--dry' in args
    if '--only' in args:
        only = set(x.strip() for x in args[args.index('--only') + 1].split(',') if x.strip())
    cat_path = os.environ.get('CATALOG_PATH', 'data/catalog.json')
    cat = json.load(open(cat_path, encoding='utf-8'))
    models = cat.get('models', [])
    targets = [m for m in models if is_old_model(m) and (only is None or any(i in only for i in m['img']))]
    print('old models:', len(targets), 'photos:', sum(len(m['img']) for m in targets))
    global SIDEBAR
    if not dry and targets:
        SIDEBAR = build_sidebar()  # read the sidebar source before any image is overwritten
    done = 0
    for m in targets:
        code = str(m['c'])
        sizes = (m.get('sizes') or '').strip()
        for rel in m['img']:
            if not os.path.exists(rel):
                raise SystemExit('missing source image: ' + rel)
            if dry:
                print('would convert', rel, code, repr(sizes))
            else:
                make_card(code, sizes, rel, rel)
            done += 1
        m['w'] = 480
        m['h'] = 640
    if not dry:
        json.dump(cat, open(cat_path, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print('converted photos:', done)


if __name__ == '__main__':
    main()
