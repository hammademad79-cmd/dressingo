# -*- coding: utf-8 -*-
import json, io, os, re

def read(p):
    return io.open(p, encoding='utf-8').read()

def write(p, s):
    io.open(p, 'w', encoding='utf-8', newline='').write(s)

# 1) data/groups.json — add remaining Pijamoni codes to pijamoni group (carton bar)
g = json.loads(read('data/groups.json'))
add = ["4210-2","4210-4","4210-5","4210-6","4210-7","4210-10","4230-2","4230-7","5655-6",
       "5660-12","5660-14","5660-20","7900-15","7930-12","7930-14","7930-15","7930-16",
       "8720-2","8720-8","8720-9","8900-7","8900-9","8910-1","8910-10","8910-12","8910-15",
       "8940-5","8940-6","8940-7","8945-7","6400-12"]
pij = g['codes']['pijamoni']
others = set(x for k, v in g['codes'].items() if k != 'pijamoni' for x in v)
cat = json.loads(read('data/catalog.json'))
allc = set(m['c'] for m in cat['models'])
for c in add:
    assert c in allc, 'not in catalog: ' + c
    assert c not in others, 'in another group: ' + c
    if c not in pij:
        pij.append(c)
write('data/groups.json', json.dumps(g, ensure_ascii=False))
print('groups: pijamoni', len(pij))

# 2) cart.html — replace print button with quote button
h = read('cart.html')
old = '<button type="button" class="cart-tbtn" id="cart-print"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="7" rx="1"/></svg><span>طباعة / PDF</span></button>'
new = '<button type="button" class="cart-tbtn" id="cart-quote"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></svg><span>عرض سعر PDF</span></button>'
if 'id="cart-quote"' not in h:
    assert old in h, 'cart button not found'
    h = h.replace(old, new)
h = h.replace('track.js?v=26', 'track.js?v=27')
write('cart.html', h)
print('cart.html ok')

# 3) track.js — wire quote button (save buyer fields + open quote.html)
t = read('track.js')
oldp = ' var prB=document.getElementById("cart-print");\n if(prB&&!prB.dataset.dgWired){prB.dataset.dgWired="1";prB.addEventListener("click",function(){try{window.print()}catch(e){}})}'
newp = ''' var qB=document.getElementById("cart-quote");
 if(qB&&!qB.dataset.dgWired){qB.dataset.dgWired="1";qB.addEventListener("click",function(){
  try{
   var b={};try{b=JSON.parse(localStorage.getItem("dt_buyer_v2")||"{}")||{}}catch(e){}
   var gv=function(id){var x=document.getElementById(id);return x?String(x.value||"").trim():""};
   if(gv("o-name"))b.name=gv("o-name");if(gv("o-phone"))b.phone=gv("o-phone");if(gv("o-email"))b.email=gv("o-email");
   if(gv("o-country"))b.country=gv("o-country");if(gv("o-city"))b.city=gv("o-city");if(gv("o-note"))b.note=gv("o-note");
   try{localStorage.setItem("dt_buyer_v2",JSON.stringify(b))}catch(e){}
  }catch(e){}
  location.href=BASE+"quote.html?auto=1";
 })}
 var prB=document.getElementById("cart-print");
 if(prB&&!prB.dataset.dgWired){prB.dataset.dgWired="1";prB.addEventListener("click",function(){try{window.print()}catch(e){}})}'''
if 'getElementById("cart-quote")' not in t:
    assert oldp in t, 'track print block not found'
    t = t.replace(oldp, newp)
write('track.js', t)
print('track.js ok')

# 4) sw.js — bump cache version, add quote.html, track.js v27
s = read('sw.js')
s = re.sub(r"var V = 'dg-v\d+';", "var V = 'dg-v57';", s, count=1)
if "'./quote.html'" not in s:
    assert "'./cart.html'" in s
    s = s.replace("'./cart.html'", "'./quote.html', './cart.html'", 1)
s = s.replace("./track.js?v=26", "./track.js?v=27")
write('sw.js', s)
print('sw.js ok')

# 5) checks
assert os.path.exists('quote.html') and 'عرض سعر PDF' in read('quote.html')
assert 'id="cart-quote"' in read('cart.html')
assert 'quote.html?auto=1' in read('track.js')
assert 'dg-v57' in read('sw.js') and './quote.html' in read('sw.js')
print('ALL OK')
