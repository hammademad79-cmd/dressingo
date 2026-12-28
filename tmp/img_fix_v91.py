import json, os, re, io, subprocess, shutil
from PIL import Image

SRC = '28f76839dd99939ea934225b6efa3487efc3203a'
MEN = ['C940-027', 'C940-028', 'C940-106', 'C940-107', 'C940-137', 'C940-138', 'C940-140',
       'C940-154', 'C940-155', 'C940-156', 'C940-157', 'C940-158', 'C940-159', 'C940-162',
       'C940-163', 'C940-164', 'C940-160']
LING = ['820', '826', '828']

def git_show(path):
    return subprocess.run(['git', 'show', SRC + ':' + path], check=True, stdout=subprocess.PIPE).stdout

c = json.load(open('data/catalog.json', encoding='utf-8'))
models = c['models']

revert_models = []
for m in models:
    cu = m['c'].upper()
    if m['cat'] == 'socks':
        revert_models.append(m)
    elif m['cat'] == 'men' and cu in MEN:
        revert_models.append(m)
    elif m['cat'] == 'lingerie' and cu in LING:
        revert_models.append(m)

rev_paths = []
for m in revert_models:
    for p in m['img']:
        if p not in rev_paths:
            rev_paths.append(p)
print('revert models', len(revert_models), 'paths', len(rev_paths))

dims_map = {}
rev_ok = 0
for p in rev_paths:
    data = git_show(p)
    im = Image.open(io.BytesIO(data))
    assert im.size == (480, 640), (p, im.size)
    cur = open(p, 'rb').read()
    if data != cur:
        open(p, 'wb').write(data)
        rev_ok += 1
    dims_map[os.path.basename(p)] = (480, 640)

for m in revert_models:
    m['w'] = 480
    m['h'] = 640

dimfixed = []
for m in models:
    p = m['img'][0]
    im = Image.open(p)
    if (m.get('w'), m.get('h')) != im.size:
        m['w'], m['h'] = im.size
        dimfixed.append(m['id'])
        b = os.path.basename(p)
        if b not in dims_map:
            dims_map[b] = im.size

print('reverted files changed', rev_ok, 'dimfixed', len(dimfixed))
print('DIMFIX', json.dumps(dimfixed))
print('REVERT_MODELS', json.dumps([m['id'] for m in revert_models]))

assert rev_ok == 69, rev_ok
assert len(dimfixed) == 55, len(dimfixed)

json.dump(c, open('data/catalog.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))

IMG = re.compile(r'<img\b[^>]*>')
SRC_RE = re.compile(r'src="img/p/([^"?#]+)')
counts = {'tags': 0, 'files': 0}
for root, dirs, fs in os.walk('.'):
    dirs[:] = [d for d in dirs if d not in ('.git', 'node_modules')]
    for f in fs:
        if not f.endswith(('.html', '.js')):
            continue
        fp = os.path.join(root, f)
        try:
            s = open(fp, encoding='utf-8').read()
        except Exception:
            continue
        if 'img/p/' not in s:
            continue
        def fix(mt):
            tag = mt.group(0)
            mm = SRC_RE.search(tag)
            if not mm:
                return tag
            b = os.path.basename(mm.group(1))
            if b not in dims_map:
                return tag
            w, h = dims_map[b]
            nt = re.sub(r'width="\d+"', 'width="%d"' % w, tag)
            nt = re.sub(r'height="\d+"', 'height="%d"' % h, nt)
            if nt != tag:
                counts['tags'] += 1
            return nt
        ns = IMG.sub(fix, s)
        if ns != s:
            open(fp, 'w', encoding='utf-8').write(ns)
            counts['files'] += 1
print('html/js files', counts['files'], 'tags', counts['tags'])

mfiles = set(os.listdir('model'))
changed_models = {m['id'] for m in revert_models} | set(dimfixed)
mpages = 0
for m in models:
    if m['id'] not in changed_models:
        continue
    fn = (m['c'] + '.html') if (m['c'] + '.html') in mfiles else (m['c'].lower() + '.html')
    fp = os.path.join('model', fn)
    if not os.path.exists(fp):
        print('missing model page', m['id'])
        continue
    s = open(fp, encoding='utf-8').read()
    o = s
    s = re.sub(r'(og:image:width" content=")\d+(")', lambda mm: mm.group(1) + str(m['w']) + mm.group(2), s)
    s = re.sub(r'(og:image:height" content=")\d+(")', lambda mm: mm.group(1) + str(m['h']) + mm.group(2), s)
    if s != o:
        open(fp, 'w', encoding='utf-8').write(s)
        mpages += 1
print('model pages og updated', mpages)

s = open('sw.js', encoding='utf-8').read()
assert s.count("var V = 'dg-v90';") == 1
s = s.replace("var V = 'dg-v90';", "var V = 'dg-v91';")
open('sw.js', 'w', encoding='utf-8').write(s)
print('sw -> dg-v91')

for f in ['.github/workflows/img-audit-v91.yml', '.github/workflows/img-fix-v91.yml', 'tmp/audit91_build.py', 'tmp/img_fix_v91.py']:
    if os.path.exists(f):
        os.remove(f)
if os.path.isdir('tmp/audit91'):
    shutil.rmtree('tmp/audit91')
print('OK')
