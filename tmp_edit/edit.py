# -*- coding: utf-8 -*-
import os, re, hashlib, datetime

ROOT = os.getcwd()
OLD_ID = "1WTXizkPBtqXpX5_yVQqjWW-IIvontwSd"
NEW_URL = "https://drive.google.com/file/d/1jgTvgl59J50rF9i6Msns8WSRINMY0FvF/view"
XLSX = ""
log = []

def rd(p): return open(os.path.join(ROOT, p), encoding='utf-8').read()
def wr(p, s): open(os.path.join(ROOT, p), 'w', encoding='utf-8').write(s)

# 1) replace the old Drive Excel link everywhere (html, js, json, xml, txt)
pat = re.compile(r'https?://(?:drive\.google\.com/file/d/|docs\.google\.com/spreadsheets/d/)' + re.escape(OLD_ID) + r'(?:/[^\s"\'<>)\]]*)?')
total = 0
for dirpath, dirnames, filenames in os.walk(ROOT):
    dirnames[:] = [d for d in dirnames if d not in ('.git', 'node_modules', 'img', 'fonts')]
    for fn in filenames:
        if not fn.lower().endswith(('.html', '.js', '.json', '.xml', '.txt', '.md', '.css')):
            continue
        fp = os.path.join(dirpath, fn)
        rel = os.path.relpath(fp, ROOT)
        if rel.startswith('tmp_edit') or rel.startswith('qa/'):
            continue
        try:
            s = open(fp, encoding='utf-8').read()
        except Exception:
            continue
        n = len(pat.findall(s))
        if n:
            s2 = pat.sub(NEW_URL, s)
            open(fp, 'w', encoding='utf-8').write(s2)
            log.append('link replaced x%d: %s' % (n, rel))
            total += n
log.append('TOTAL link replacements: %d' % total)

# 2) bump the service worker cache
sw = rd('sw.js')
if "dg-v58" in sw:
    sw = sw.replace("var V = 'dg-v58';", "var V = 'dg-v59';")
    wr('sw.js', sw)
    log.append('sw.js: dg-v58 -> dg-v59')
else:
    log.append('sw.js: dg-v58 not found; left as is')

# 3) diagnostics: does the card render a price on the live site?
sjs = rd('script.js')
has_pb = 'function priceBit' in sjs
n_pb = sjs.count('priceBit')
card_fn = re.search(r'function card\([^\n]*\{(?:.|\n)*?\n\}', sjs)
card_has_price = bool(card_fn and 'priceBit' in card_fn.group(0))
card_has_ser = bool(card_fn and 'serLine' in card_fn.group(0))
log.append('script.js: function priceBit=%s; priceBit occurrences=%d; card() calls priceBit=%s; card() calls serLine=%s' % (has_pb, n_pb, card_has_price, card_has_ser))
m = re.search(r'function priceBit\([^\n]*\n(?:.|\n)*?\n\}', sjs)
if m:
    log.append('priceBit source:\n' + m.group(0)[:900])

# static (no-JS) card sample in women.html: does it carry a price?
wh = rd('women.html')
st = re.search(r'<article class="card".*?</article>', wh, re.S)
if st:
    block = st.group(0)
    log.append('women.html first static card: has cp=%s, has $=%s, len=%d' % ('class="cp' in block, '$' in block, len(block)))

# other drive links remaining
for dirpath, dirnames, filenames in os.walk(ROOT):
    dirnames[:] = [d for d in dirnames if d not in ('.git', 'node_modules', 'img', 'fonts')]
    for fn in filenames:
        if fn.lower().endswith(('.html', '.js', '.json', '.xml', '.txt', '.md')):
            fp = os.path.join(dirpath, fn)
            rel = os.path.relpath(fp, ROOT)
            if rel.startswith('tmp_edit'):
                continue
            try: s = open(fp, encoding='utf-8').read()
            except Exception: continue
            for mm in re.findall(r'https?://drive\.google\.com/[^\s"\'<>)\]]+', s):
                log.append('drive link remains: %s -> %s' % (rel, mm))

# 4) write a small report that stays in qa/
if XLSX and os.path.exists(os.path.join(ROOT, XLSX)):
    sha = hashlib.sha256(open(os.path.join(ROOT, XLSX), 'rb').read()).hexdigest()[:16]
    size = os.path.getsize(os.path.join(ROOT, XLSX))
    log.append('xlsx in repo: %s (%d bytes, sha256 %s)' % (XLSX, size, sha))
else:
    log.append('WARNING: xlsx not found in repo')
log.append('new Excel link: ' + NEW_URL)
os.makedirs(os.path.join(ROOT, 'qa'), exist_ok=True)
today = datetime.date.today().isoformat()
wr(os.path.join('qa', 'price-list-update-%s.md' % today), '# Price-list update %s\n\n' % today + '\n'.join('- ' + x for x in log) + '\n')

# 5) remove the temp workflow/script/flag before commit
for rel in ['.github/workflows/price-list-2026-12-26.yml', 'tmp_edit/edit.py', 'tmp_edit/run.flag']:
    p = os.path.join(ROOT, rel)
    if os.path.exists(p):
        os.remove(p)
print('\n'.join(log))
