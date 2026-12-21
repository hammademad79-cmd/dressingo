# v24 (21 Dec 2026) — desktop compact single-row sticky search/filter/sort bar (>=980) + compact size/sort selects
import io, os

def load(p):
    return io.open(p, encoding='utf-8').read()

def save(p, s, s0):
    if s != s0:
        io.open(p, 'w', encoding='utf-8').write(s)
        print('patched', p)
    else:
        print('no change', p)

CSS24 = """
/* ---------- v24 (21 Dec 2026): desktop compact single-row sticky filter bar (>=980) ---------- */
.fx-sz,.fx-sort{display:none}
@media (min-width:980px){
 .tools{position:sticky;top:0;z-index:30;flex-direction:row;flex-wrap:nowrap;align-items:center;gap:6px;height:56px;padding:8px var(--gut);margin-top:0;background:var(--bg);border-bottom:1px solid var(--line);box-shadow:0 8px 18px -14px rgba(27,25,21,.55);overflow:visible}
 .tools::before{inset:0;background:transparent;border:0}
 .search{flex:0 0 184px}
 .search input{height:40px;min-height:40px;padding:7px 38px 7px 12px;font-size:14.5px;border-radius:10px}
 .search::before{right:14px;margin-top:-8px;width:14px;height:14px}
 .search::after{right:10px;margin-top:5px}
 .chips{flex:1 1 0;min-width:0;display:flex;flex-wrap:nowrap;gap:6px;overflow-x:auto;padding:0;scrollbar-width:none}
 .chips::-webkit-scrollbar{display:none}
 .chips[hidden]{display:none}
 .chip{flex:none;min-height:36px;height:36px;padding:4px 12px;font-size:13.5px;line-height:1;display:inline-flex;align-items:center;white-space:nowrap}
 .fx{flex:0 1 auto;display:flex;flex-wrap:nowrap;align-items:center;gap:6px;margin:0;min-width:0}
 .fx-sel select{height:38px;min-height:38px;padding:4px 12px;font-size:13.5px;border-radius:999px}
 #f-fab{width:160px;max-width:160px}
 .fx-sort{display:block}
 .fx-sort select{width:148px}
 .fchip{flex:none;min-height:36px;height:36px;padding:4px 11px;font-size:13px;line-height:1;display:inline-flex;align-items:center;white-space:nowrap}
 .fbig-l{display:none}
 .fx-sz{display:block;height:38px;min-height:38px;padding:4px 12px;font-size:13.5px;border-radius:999px;width:110px}
 .szb{display:none}
 #f-n{font-size:12.5px;white-space:nowrap}
 html{scroll-padding-top:64px}
}
"""

s0 = load('styles.css')
s = s0
if 'v24 (21 Dec 2026)' not in s:
    s = s.rstrip('\n') + '\n' + CSS24
save('styles.css', s, s0)

# script.js — compact size select + sort select + state/sort in grid
s0 = load('script.js')
s = s0
old = """if(so.length>=2)h+='<span class="szf" role="group" aria-label="تصفية حسب المقاس" style="display:contents"><button type="button" class="fchip szb" data-sz="" aria-pressed="true">كل المقاسات</button>'+so.map(function(x){return '<button type="button" class="fchip szb" data-sz="'+esc(x)+'" aria-pressed="false">'+esc(x)+'</button>'}).join("")+'</span>';"""
new = """if(so.length>=2)h+='<span class="szf" role="group" aria-label="تصفية حسب المقاس" style="display:contents"><select id="f-sz" class="fx-sz" aria-label="تصفية حسب المقاس"><option value="">كل المقاسات</option>'+so.map(function(x){return '<option value="'+esc(x)+'">'+esc(x)+'</option>'}).join("")+'</select><button type="button" class="fchip szb" data-sz="" aria-pressed="true">كل المقاسات</button>'+so.map(function(x){return '<button type="button" class="fchip szb" data-sz="'+esc(x)+'" aria-pressed="false">'+esc(x)+'</button>'}).join("")+'</span>';"""
if old in s: s = s.replace(old, new, 1)

old = """if(nb>=2&&nb<ms.length)h+='<button type="button" class="fchip" id="f-big" aria-pressed="false">مقاسات كبيرة 3XL+ ('+nb+')</button>';"""
new = """if(nb>=2&&nb<ms.length)h+='<button type="button" class="fchip" id="f-big" aria-pressed="false" aria-label="مقاسات كبيرة 3XL+ ('+nb+')"><span class="fbig-l">مقاسات كبيرة </span>3XL+ ('+nb+')</button>';"""
if old in s: s = s.replace(old, new, 1)

old = """h+='<span class="fx-n" id="f-n" aria-live="polite"></span>';"""
new = """h+='<label class="fx-sel fx-sort"><span class="vh">ترتيب النتائج</span><select id="f-sort" aria-label="ترتيب النتائج"><option value="">الترتيب: الافتراضي</option><option value="new">الأحدث أولاً</option><option value="plow">السعر: الأقل أولاً</option><option value="phigh">السعر: الأعلى أولاً</option></select></label><span class="fx-n" id="f-n" aria-live="polite"></span>';"""
if old in s: s = s.replace(old, new, 1)

old = """ var sel=document.getElementById("f-fab");if(sel)sel.addEventListener("change",filt);"""
new = """ var sel=document.getElementById("f-fab");if(sel)sel.addEventListener("change",filt);
 var ssz=document.getElementById("f-sz");if(ssz)ssz.addEventListener("change",function(){box.querySelectorAll(".szb").forEach(function(x){x.setAttribute("aria-pressed",x.dataset.sz===ssz.value?"true":"false")});filt()});
 var sor=document.getElementById("f-sort");if(sor)sor.addEventListener("change",filt);"""
if old in s: s = s.replace(old, new, 1)

old = """box.querySelectorAll(".szb").forEach(function(b){b.addEventListener("click",function(){box.querySelectorAll(".szb").forEach(function(x){x.setAttribute("aria-pressed",x===b?"true":"false")});filt()})});"""
new = """box.querySelectorAll(".szb").forEach(function(b){b.addEventListener("click",function(){box.querySelectorAll(".szb").forEach(function(x){x.setAttribute("aria-pressed",x===b?"true":"false")});var zz=document.getElementById("f-sz");if(zz)zz.value=b.dataset.sz||"";filt()})});"""
if old in s: s = s.replace(old, new, 1)

old = """function fState(){var raw=q?q.value:"",v=raw.trim().toUpperCase().replace(/[\\s\\-]+/g,""),vn=nrm(raw),on=document.querySelector(".chip.on");
 var fs=document.getElementById("f-fab"),bg=document.getElementById("f-big"),nw=document.getElementById("f-new"),sz=document.querySelector(".szb[aria-pressed='true']");
 return {v:v,vn:vn,ln:on?on.dataset.line:"",fv:fs?fs.value:"",sz:sz?sz.dataset.sz:"",bv:!!(bg&&bg.getAttribute("aria-pressed")==="true"),nv:!!(nw&&nw.getAttribute("aria-pressed")==="true")}}"""
new = """function fState(){var raw=q?q.value:"",v=raw.trim().toUpperCase().replace(/[\\s\\-]+/g,""),vn=nrm(raw),on=document.querySelector(".chip.on");
 var fs=document.getElementById("f-fab"),bg=document.getElementById("f-big"),nw=document.getElementById("f-new"),sz=document.querySelector(".szb[aria-pressed='true']");
 var ss=document.getElementById("f-sz"),so=document.getElementById("f-sort"),szv=(ss&&ss.offsetParent!==null)?ss.value:(sz?sz.dataset.sz:"");
 return {v:v,vn:vn,ln:on?on.dataset.line:"",fv:fs?fs.value:"",sz:szv,bv:!!(bg&&bg.getAttribute("aria-pressed")==="true"),nv:!!(nw&&nw.getAttribute("aria-pressed")==="true"),sr:so?so.value:""}}"""
if old in s: s = s.replace(old, new, 1)

old = """ var s=fState(),list=GRID.ms.filter(function(m){return fMatch(m,s)}),all=GRID.ms.length;"""
new = """ var s=fState(),list=GRID.ms.filter(function(m){return fMatch(m,s)}),all=GRID.ms.length;
 if(s.sr==="new")list=list.slice().sort(function(a,b){return (b.newD?1:0)-(a.newD?1:0)});
 else if(s.sr==="plow"||s.sr==="phigh"){var sk=s.sr==="plow"?1:-1;list=list.slice().sort(function(a,b){var pa=a.p==null?1e9:a.p,pb=b.p==null?1e9:b.p;return (pa-pb)*sk});}"""
if old in s: s = s.replace(old, new, 1)
save('script.js', s, s0)

# sw.js + html cache versions
s0 = load('sw.js')
s = s0.replace("var V = 'dg-v23';", "var V = 'dg-v24';")
s = s.replace('styles.css?v=16', 'styles.css?v=17').replace('script.js?v=20', 'script.js?v=21')
save('sw.js', s, s0)

n_css = n_js = 0
for root, dirs, files in os.walk('.'):
    dirs[:] = [d for d in dirs if d not in ('.git', 'tmp', 'node_modules')]
    for fn in files:
        if not fn.endswith('.html'):
            continue
        p = os.path.join(root, fn)
        try:
            t0 = load(p)
        except Exception:
            continue
        t = t0.replace('styles.css?v=16', 'styles.css?v=17').replace('script.js?v=20', 'script.js?v=21')
        if t != t0:
            io.open(p, 'w', encoding='utf-8').write(t)
            if 'styles.css?v=17' in t and 'styles.css?v=16' not in t: n_css += 1
            if 'script.js?v=21' in t and 'script.js?v=20' not in t: n_js += 1
print('html updated: css', n_css, 'js', n_js)
