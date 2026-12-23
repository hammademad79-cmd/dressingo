import json, os
CODES = {c.lower() for c in json.load(open('tools/rm137_codes.json'))}
log = []
for f in ['model/048-l.html', 'img/p/s-048-0.webp', 'telegram/img/960.webp', 'telegram/img/902.webp']:
    if os.path.exists(f):
        os.remove(f); log.append('deleted ' + f)
s = open('sitemap.xml', encoding='utf-8').read()
parts = s.split('<url>'); kept = [parts[0]]; n = 0
for p in parts[1:]:
    if '/model/048-l.html' in p:
        n += 1; continue
    kept.append('<url>' + p)
open('sitemap.xml', 'w', encoding='utf-8').write(''.join(kept)); log.append('sitemap removed %d' % n)
e = open('en/index.html', encoding='utf-8').read()
a = e.find('<a class="hs-card" href="model.html?c=6400-10">')
if a >= 0:
    b = e.find('</a>', a) + 4
    e = e[:a] + e[b:]
    open('en/index.html', 'w', encoding='utf-8').write(e); log.append('removed en card 6400-10')
x = open('en.js', encoding='utf-8').read()
x2 = x.replace("['723','529','902','960']", "['723','529']")
open('en.js', 'w', encoding='utf-8').write(x2); log.append('en.js mw changed %s' % (x != x2))
x = open('track.js', encoding='utf-8').read()
x2 = x.replace('["723","529","902","960"]', '["723","529"]')
open('track.js', 'w', encoding='utf-8').write(x2); log.append('track.js MW changed %s' % (x != x2))
fq = json.load(open('facebook_queue.json', encoding='utf-8'))
n0 = len(fq['items']); fq['items'] = [i for i in fq['items'] if str(i.get('code', '')).lower() not in CODES]
json.dump(fq, open('facebook_queue.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=2); log.append('fb %d->%d' % (n0, len(fq['items'])))
tq = json.load(open('telegram_queue.json', encoding='utf-8'))
n0 = len(tq['items']); tq['items'] = [i for i in tq['items'] if str(i.get('code', '')).lower() not in CODES]
json.dump(tq, open('telegram_queue.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1); log.append('tg %d->%d' % (n0, len(tq['items'])))
g = json.load(open('data/groups.json', encoding='utf-8'))
t = 0
for k, lst in g.get('codes', {}).items():
    n2 = [c for c in lst if str(c).lower() not in CODES]; t += len(lst) - len(n2); g['codes'][k] = n2
json.dump(g, open('data/groups.json', 'w', encoding='utf-8'), ensure_ascii=False); log.append('groups -%d' % t)
lines = open('wa-feed/feed_test.csv', encoding='utf-8').read().splitlines()
out = [lines[0]]; rm = 0
for ln in lines[1:]:
    if not ln.strip(): continue
    if ln.split(',', 1)[0].strip().lower() in CODES:
        rm += 1; continue
    out.append(ln)
open('wa-feed/feed_test.csv', 'w', encoding='utf-8').write('\n'.join(out) + '\n'); log.append('feed_test -%d' % rm)
print('\n'.join(log))
