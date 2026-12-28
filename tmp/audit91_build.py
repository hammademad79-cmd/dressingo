import json, os, subprocess, io
from PIL import Image, ImageDraw, ImageFont

OUT = 'tmp/audit91'
os.makedirs(OUT + '/sheets', exist_ok=True)

def sh(cmd):
    return subprocess.run(cmd, shell=True, stdout=subprocess.PIPE, stderr=subprocess.PIPE).stdout.decode('utf-8', 'replace')

def cat_blob(blob):
    return subprocess.run(['git', 'cat-file', 'blob', blob], stdout=subprocess.PIPE, check=True).stdout

def blob_info(blob):
    try:
        b = cat_blob(blob)
        im = Image.open(io.BytesIO(b))
        return len(b), im.size
    except Exception:
        return 0, None

def history(path):
    out = sh('git log --format="%%H|%%ad|%%s" --date=short -- "%s"' % path)
    res = []
    for l in [x for x in out.splitlines() if x.strip()]:
        parts = l.split('|', 2)
        sha = parts[0]; date = parts[1]; msg = parts[2] if len(parts) > 2 else ''
        b = sh('git rev-parse %s:"%s"' % (sha, path)).strip()
        if not b:
            continue
        if res and res[-1]['blob'] == b:
            continue
        res.append({'commit': sha[:12], 'date': date, 'msg': msg[:90], 'blob': b})
    cur = sh('git hash-object "%s"' % path).strip()
    if not res or res[0]['blob'] != cur:
        res.insert(0, {'commit': 'HEAD', 'date': '', 'msg': 'current', 'blob': cur})
    for r in res:
        sz, dim = blob_info(r['blob'])
        r['bytes'] = sz
        r['dim'] = list(dim) if dim else None
    return res

c = json.load(open('data/catalog.json', encoding='utf-8'))
models = c['models']
byid = {m['id']: m for m in models}

targets = ('s-073 l-820 l-826 l-828 m-c940-027 m-c940-028 m-c940-106 m-c940-107 m-c940-137 m-c940-138 '
           'm-c940-140 m-c940-154 m-c940-155 m-c940-156 m-c940-157 m-c940-158 m-c940-159 m-c940-162 '
           'dr-1313 dr-1529 s-c832-003 s-c832-009 s-c832-014 s-c832-019 s-c832-023 s-c932-013 '
           's-c932-004 s-c932-005 s-c932-008 s-c932-009 s-c932-015 s-259 s-529 l-958 l-763 l-353 '
           'l-251 u-c804-510 m-c940-163 m-c940-164 m-c940-160 dr-1233 s-c932-028').split()
socks = [m['id'] for m in models if m['cat'] == 'socks']
mismatch = []
for m in models:
    try:
        sz = Image.open(m['img'][0]).size
    except Exception:
        continue
    if [m.get('w'), m.get('h')] != list(sz):
        mismatch.append(m['id'])

hist = {}
for ids in (targets, socks, mismatch):
    for i in ids:
        m = byid.get(i)
        if not m:
            continue
        p = m['img'][0]
        if p in hist:
            continue
        hist[p] = {'id': i, 'code': m['c'], 'cat': m['cat'], 'catalog_wh': [m.get('w'), m.get('h')],
                   'history': history(p)}

json.dump({'targets': targets, 'socks': socks, 'mismatch': mismatch, 'files': hist},
          open(OUT + '/history.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)

def font(sz):
    for fp in ['/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',
               '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf']:
        if os.path.exists(fp):
            return ImageFont.truetype(fp, sz)
    return ImageFont.load_default()

F_T = font(15); F_L = font(12)

def draw_cell(canvas, dr, x, y, w, h, blob, label):
    dr.rectangle([x, y, x + w, y + 18], fill=(30, 30, 30))
    dr.text((x + 3, y + 2), label[:40], fill=(255, 255, 255), font=F_L)
    try:
        im = Image.open(io.BytesIO(cat_blob(blob))).convert('RGB')
        im.thumbnail((w - 4, h - 22))
        canvas.paste(im, (x + (w - im.width) // 2, y + 20 + (h - 22 - im.height) // 2))
    except Exception:
        dr.text((x + 5, y + 30), 'ERR', fill=(255, 0, 0), font=F_T)

CW, CH = 232, 310
PER_SHEET = 5
rows = []
for i in targets:
    m = byid.get(i)
    if not m:
        continue
    p = m['img'][0]
    h = hist[p]['history']
    rows.append((i, m, h))

for si in range(0, len(rows), PER_SHEET):
    chunk = rows[si:si + PER_SHEET]
    W = 4 * CW
    H = len(chunk) * (CH + 28)
    canvas = Image.new('RGB', (W, H), (240, 240, 240))
    dr = ImageDraw.Draw(canvas)
    for ri, (i, m, h) in enumerate(chunk):
        y0 = ri * (CH + 28)
        title = '%s | code %s | cat %s | cat_wh %s | %d versions' % (i, m['c'], m['cat'], hist[m['img'][0]]['catalog_wh'], len(h))
        dr.rectangle([0, y0, W, y0 + 22], fill=(0, 60, 120))
        dr.text((5, y0 + 2), title, fill=(255, 255, 255), font=F_T)
        for k, v in enumerate(h[:4]):
            if k == 0:
                lab = 'LIVE %s %s %s' % (v['blob'][:7], 'x'.join(map(str, v['dim'] or [])), v['date'])
            else:
                lab = 'OLD%s %s %s %s' % (k, v['blob'][:7], 'x'.join(map(str, v['dim'] or [])), v['date'])
            draw_cell(canvas, dr, k * CW, y0 + 24, CW, CH, v['blob'], lab)
    canvas.save('%s/sheets/t_%02d.jpg' % (OUT, si // PER_SHEET), quality=85)

SCW, SCH = 170, 226
pairs = []
for i in socks:
    m = byid.get(i)
    p = m['img'][0]
    h = hist[p]['history']
    live = h[0]
    old = None
    for v in h[1:]:
        if v['dim'] == [480, 640]:
            old = v
            break
    if old is None and len(h) > 1:
        old = h[1]
    pairs.append((i, m, live, old))

PAIRS_PER_ROW = 3
ROWS_PER_SHEET = 8
for si in range(0, len(pairs), PAIRS_PER_ROW * ROWS_PER_SHEET):
    chunk = pairs[si:si + PAIRS_PER_ROW * ROWS_PER_SHEET]
    W = PAIRS_PER_ROW * 2 * SCW
    H = ROWS_PER_SHEET * (SCH + 26)
    canvas = Image.new('RGB', (W, H), (240, 240, 240))
    dr = ImageDraw.Draw(canvas)
    for k, (i, m, live, old) in enumerate(chunk):
        r = k // PAIRS_PER_ROW; cc = k % PAIRS_PER_ROW
        x0 = cc * 2 * SCW; y0 = r * (SCH + 26)
        dr.rectangle([x0, y0, x0 + 2 * SCW, y0 + 20], fill=(0, 60, 120))
        dr.text((x0 + 4, y0 + 1), '%s %s' % (i, m['c']), fill=(255, 255, 255), font=F_T)
        draw_cell(canvas, dr, x0, y0 + 22, SCW, SCH, live['blob'],
                  'LIVE %s %s' % (live['blob'][:7], 'x'.join(map(str, live['dim'] or []))))
        if old:
            draw_cell(canvas, dr, x0 + SCW, y0 + 22, SCW, SCH, old['blob'],
                      'OLD %s %s %s' % (old['blob'][:7], 'x'.join(map(str, old['dim'] or [])), old['date']))
    canvas.save('%s/sheets/socks_%02d.jpg' % (OUT, si // (PAIRS_PER_ROW * ROWS_PER_SHEET)), quality=85)

print('done', len(rows), 'targets,', len(pairs), 'socks,', len(mismatch), 'mismatch')
