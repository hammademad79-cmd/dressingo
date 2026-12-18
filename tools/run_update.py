#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Dressingo - apply site update: text fixes, prices/catalog merge, model pages, sitemap."""
import html, json, os, re, sys, runpy
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def patch_index():
    p = os.path.join(ROOT, "index.html")
    s = open(p, encoding="utf-8").read()
    s = s.replace("جرابات", "جوارب").replace("الجرابات", "الجوارب")
    s = re.sub(r"الشتا(?!ء)", "الشتاء", s)
    s = s.replace("<li><b>1149</b><span>موديل بالموقع</span></li>", "<li><b>1,187</b><span>موديل بالموقع</span></li>")
    s = s.replace("<small>62 موديل</small>", "<small>68 موديل</small>")
    s = s.replace("<small>163 موديل</small>", "<small>176 موديل</small>")
    s = s.replace("<small>45 موديل</small>", "<small>64 موديل</small>")
    s = s.replace("اطلب الأسعار على واتساب", "اطلب على واتساب")
    s = s.replace("بيجامات شتوي نسائي", "بيجامات شتوي نسائية").replace("بيجامات شتوي رجالي", "بيجامات شتوي رجالية")
    s = s.replace("ومنرد عليك بالأسعار والألوان المتوفرة.", "ومنرد عليك بالألوان والمقاسات المتوفرة.")
    s = s.replace("والمجموع يوصل كرتونة)", "والمجموع يوصل كرتونة تقديرية)")
    s = s.replace("لحد ما تكمّل كرتونة (الحد الأدنى كرتونة)", "لحد ما تكمّل كرتونة (الحد الأدنى كرتونة تقديري من 50 إلى 80 قطعة)")
    # terms list
    m = re.search(r'<ul class="terms">.*?</ul>', s, re.S)
    if m:
        s = s.replace(m.group(0), '''<ul class="terms">
  <li><b>الحد الأدنى للطلب:</b> كرتونة واحدة — تقديري تقريباً من 50 إلى 80 قطعة (يزيد أو ينقص حسب القطعة — ممكن يوصل 20 لفساتين الأعراس) أو 30 كيلو وما فوق.</li>
  <li><b>السعر:</b> للقطعة أو للطقم حسب الموديل (مكتوب على صفحة كل موديل)، والجوارب بالدزينة (12 زوج).</li>
  <li><b>السيري:</b> قطعة من كل مقاس، إلا إذا كان مكتوب غير هيك.</li>
  <li><b>الشحن:</b> منسلّم لشركة الشحن تبعك بإسطنبول، أو مننصحك بشركة إلها تقييمات منيحة ببلدك.</li>
 </ul>''')
    # FAQ: replace two answers, insert new questions
    s = s.replace(
        "<details><summary>وين الأسعار؟</summary><p>الأسعار ما منحطها عالموقع لأنها بتختلف حسب كمية كل زبون. ابعتلنا الأكواد على واتساب ومنبعتلك الأسعار.</p></details>",
        "<details><summary>وين الأسعار؟</summary><p>الأسعار منشورة عالموقع: سعر الطقم أو القطعة وسعر السيري على صفحة كل موديل، وقائمة الأسعار الكاملة (Excel) موجودة بصفحة «شو بدك؟» — <a href=\"https://drive.google.com/file/d/1WTXizkPBtqXpX5_yVQqjWW-IIvontwSd/view\" target=\"_blank\" rel=\"noopener\">تحميل قائمة الأسعار الكاملة (Excel)</a>. هي أسعار الجملة القياسية، والكميات الكبيرة إلها سعر أفضل — اسألنا عالواتساب. الأسعار بالدولار وقابلة للتغيير.</p></details>")
    s = s.replace(
        "<details><summary>شو الحد الأدنى للطلب؟</summary><p><span data-term=\"الحد الأدنى للطلب\">كرتون واحد (تقريباً 50–80 قطعة) أو 30 كيلو وما فوق.</span></p></details>",
        "<details><summary>كم قطعة بالكرتونة؟</summary><p>تقديري — تقريباً من 50 إلى 80 قطعة للكرتونة، يزيد أو ينقص حسب القطعة (ممكن يوصل 20 لفساتين الأعراس).</p></details>\n"
        " <details><summary>شو الحد الأدنى للطلب؟</summary><p><span data-term=\"الحد الأدنى للطلب\">كرتونة واحدة — تقديري تقريباً من 50 إلى 80 قطعة (يزيد أو ينقص حسب القطعة — ممكن يوصل 20 لفساتين الأعراس) أو 30 كيلو وما فوق.</span></p></details>\n"
        " <details><summary>شو يعني «المجموعة»؟</summary><p>المجموعة = مصنع واحد، وكل موديل إله مجموعة (أ، ب، ج…). الكرتونة بتتجمع من موديلات نفس المجموعة بس، ما منخلط مصنعين بكرتونة وحدة. بسلة الطلب بتشوف لكل مجموعة شريط تقدّم: كم قطعة عندك، وكم ناقص تقريباً لتكمل الكرتونة.</p></details>\n"
        " <details><summary>ليش مكتوب «المجموعة —» على بعض الموديلات؟</summary><p>لما يكون المصنع لسا مش محدد للموديل. اطلب عادي ومنأكدها مع المصنع ونقول لك.</p></details>\n"
        " <details><summary>بقدر أخلط موديلات من أكثر من مجموعة؟</summary><p>بسلة الطلب، كل مجموعة بتنحسب كرتونة لحالها — ما منخلط مصنعين بكرتونة وحدة. بتقدر تكمّل الناقص من نفس المجموعة أو تبعت طلبك متل ما هو ومنفصّل لك.</p></details>")
    s = s.replace("<summary>شو يعني «سيري»؟</summary>",
                  "<summary>السعر للقطعة ولا للطقم؟</summary><p>حسب الموديل: السعر مكتوب على صفحة كل موديل — للقطعة أو للطقم أو للدزينة أو للباكج — ومع السعر سعر السيري.</p></details>\n <details><summary>شو يعني «سيري»؟</summary>", 1)
    # rebuild FAQPage JSON-LD from the visible FAQ so they always match
    faq = re.search(r'<section class="faq".*?</section>', s, re.S)
    items = []
    if faq:
        for q, a in re.findall(r"<summary>(.*?)</summary><p>(.*?)</p>", faq.group(0), re.S):
            txt = html.unescape(re.sub(r"<[^>]+>", "", a)).strip()
            items.append({"@type": "Question", "name": html.unescape(q).strip(),
                          "acceptedAnswer": {"@type": "Answer", "text": txt}})
    ld = json.dumps({"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": items},
                    ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
    s = re.sub(r'<script type="application/ld\+json">\{"@context":"https://schema\.org","@type":"FAQPage".*?</script>',
               lambda x: '<script type="application/ld+json">' + ld + "</script>", s, count=1, flags=re.S)
    open(p, "w", encoding="utf-8").write(s)


def patch_svc():
    p = os.path.join(ROOT, "svc.js")
    s = open(p, encoding="utf-8").read()
    s = s.replace("1,170 موديل", "1,187 موديل")
    s = s.replace("{n:'لانجري', c:'47',", "{n:'لانجري', c:'64',")
    s = s.replace("{ n: 'اللانجري والستان', c: '291' }", "{ n: 'اللانجري والستان', c: '308' }")
    s = s.replace("ضمن ملف أسعار اللانجري والستان (291 موديل)", "ضمن ملف أسعار اللانجري والستان (308 موديل)")
    s = s.replace("ومنرد عليك بالأسعار", "ومنرد عليك بالألوان والمقاسات المتوفرة")
    open(p, "w", encoding="utf-8").write(s)


def patch_shipping():
    p = os.path.join(ROOT, "shipping.html")
    s = open(p, encoding="utf-8").read()
    s = re.sub(r"الشتا(?!ء)", "الشتاء", s)
    s = s.replace("جرابات", "جوارب")
    s = s.replace("تخطيط بكير للموسم", "تخطيط مبكر للموسم")
    s = s.replace("ومع التخليص الجمركي أو بلاه", "ومع التخليص الجمركي أو بدونه")
    s = s.replace("بين الوزن الحقيقي والحجمي", "بين الوزن الحقيقي والوزن الحجمي")
    s = s.replace("اطلب الأسعار على واتساب", "اطلب على واتساب")
    open(p, "w", encoding="utf-8").write(s)


def patch_model_html():
    p = os.path.join(ROOT, "model.html")
    s = open(p, encoding="utf-8").read()
    open(p, "w", encoding="utf-8").write(s.replace("جرابات", "جوارب"))


def patch_sw():
    p = os.path.join(ROOT, "sw.js")
    s = open(p, encoding="utf-8").read()
    s = s.replace("var V = 'dg-v2';", "var V = 'dg-v3';")
    s = s.replace("  './data/catalog.json',", "  './data/catalog.json', './data/groups.json', './data/prices.json', './data/mn.json', './data/dg.css?v=1',")
    open(p, "w", encoding="utf-8").write(s)


def patch_groups():
    p = os.path.join(ROOT, "data", "groups.json")
    g = json.load(open(p, encoding="utf-8"))
    g["carton"] = {"min": 50, "max": 80, "note": "تقريبي — ممكن يوصل 20 لفساتين الأعراس"}
    json.dump(g, open(p, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))


def patch_site_json():
    p = os.path.join(ROOT, "data", "site.json")
    s = json.load(open(p, encoding="utf-8"))
    s["lead"] = "بيجامات، لانجري، ملابس داخلية، لبس بيت، ملابس حوامل وجوارب — صناعة تركية، لأصحاب المحلات والبوتيكات."
    s["feat_title"] = "موسم الشتاء هلق"
    for x in s.get("steps", []):
        x["d"] = x.get("d", "").replace("اضغط «أضف للقائمة» على كل موديل بيعجبك", "اضغط «أضف للسلة» تحت كل موديل بيعجبك").replace("بنرد عليك بالأسعار والألوان المتوفرة.", "بنرد عليك بالألوان والمقاسات المتوفرة.")
        if x.get("t") == "ابعت الأكواد على واتساب":
            x["t"] = "افتح «السلة» وابعت الطلب"
            x["d"] = "بزر «أرسل الطلب» أو «أرسل عالواتساب» برسالة وحدة، ومنرد عليك بالألوان والمقاسات المتوفرة."
    for x in s.get("terms", []):
        if x.get("t") == "الحد الأدنى للطلب":
            x["d"] = "كرتونة واحدة — تقديري تقريباً من 50 إلى 80 قطعة (يزيد أو ينقص حسب القطعة — ممكن يوصل 20 لفساتين الأعراس) أو 30 كيلو وما فوق."
        if x.get("t") == "السعر":
            x["d"] = "للقطعة أو للطقم حسب الموديل (مكتوب على صفحة كل موديل)، والجوارب بالدزينة (12 زوج)."
    mx = s.get("mixed", {})
    mx["steps"] = [t.replace("المهم المجموع يوصل كرتونة)", "المهم المجموع يوصل كرتونة تقديرية)") for t in mx.get("steps", [])]
    json.dump(s, open(p, "w", encoding="utf-8"), ensure_ascii=False, indent=1)


def patch_all():
    for fn in (patch_index, patch_svc, patch_shipping, patch_model_html, patch_sw, patch_groups, patch_site_json):
        try:
            fn()
        except Exception as e:
            print("WARN", fn.__name__, e)



def patch_script():
    p = os.path.join(ROOT, "script.js")
    s = open(p, encoding="utf-8").read()
    if "data/prices.json" in s and "function getCat()" in s:
        return
    s = s.replace("});\n})();\n\n/* v14: after", "});\n\n/* v14: after", 1)
    s = s.rstrip("\n") + "\n\n})();\n"
    s = s.replace('function serTxt(m){if(m.cat==="socks")return "دزينة (12 قطعة)";', 'function serTxt(m){if(m.cat==="socks")return "دزينة (12 زوج)";')
    old_terms = '<p class="mp-terms">الحد الأدنى: كرتون واحد (تقريباً 50–80 قطعة) أو 30 كيلو. السعر للقطعة الواحدة، والجرابات بالدزينة. فيك تخلط موديلات من أقسام مختلفة.</p>'
    new_terms = '<p class="mp-terms">الحد الأدنى: كرتونة واحدة — تقديري تقريباً من 50 إلى 80 قطعة (يزيد أو ينقص حسب القطعة — ممكن يوصل 20 لفساتين الأعراس) أو 30 كيلو. الأسعار بالدولار للقطعة أو للطقم كما هو مكتوب · قابلة للتغيير · الكميات الكبيرة لها سعر أفضل. فيك تخلط موديلات من أقسام مختلفة — وكل مجموعة إلها كرتونة لحال.</p>'
    s = s.replace(old_terms, new_terms)
    old_img = "im.length?im.map(function(s,i){return '<img src=\"'+esc(s)+'\" alt=\"موديل '+esc(m.c)+' — صورة '+(i+1)+'\" width=\"'+w+'\" height=\"'+h+'\" loading=\"'+(i?'lazy':'eager')+'\" decoding=\"async\">'}).join(\"\"):'<p class=\"muted\">ما في صورة لهالموديل لسا.</p>'"
    new_img = "im.length?im.map(function(s,i){return '<img src=\"'+esc(s)+'\" alt=\"موديل '+esc(m.c)+' — صورة '+(i+1)+'\" width=\"'+w+'\" height=\"'+h+'\" loading=\"'+(i?'lazy':'eager')+'\" decoding=\"async\">'}).join(\"\"):'<span class=\"mp-noimg ph-noimg\" role=\"img\" aria-label=\"موديل '+esc(m.c)+' — الصورة قريباً\"><span class=\"pni-mark\">DRESSINGO</span><span class=\"pni-code\" dir=\"ltr\">'+esc(m.c)+'</span><span class=\"pni-note\">الصورة قريباً</span></span>'"
    s = s.replace(old_img, new_img)
    i = s.find("function fixSite(s){")
    j = s.find("function get(p){", i)
    if i > 0 and j > i:
        new_fix = ('function fixSite(s){try{(s.steps||[]).forEach(function(x){if(x.d)x.d=x.d.replace("اضغط «أضف للقائمة» على كل موديل بيعجبك","اضغط «أضف للسلة» تحت كل موديل بيعجبك");\n'
                   '  if(x.t==="ابعت الأكواد على واتساب"){x.t="افتح «السلة» وابعت الطلب";x.d="بزر «أرسل الطلب» أو «أرسل عالواتساب» برسالة وحدة، ومنرد عليك بالألوان والمقاسات المتوفرة."}});\n'
                   ' (s.terms||[]).forEach(function(x){if(x.t==="السعر")x.d="للقطعة أو للطقم حسب الموديل (مكتوب على صفحة كل موديل)، والجوارب بالدزينة (12 زوج).";\n'
                   '  if(x.t==="الحد الأدنى للطلب")x.d="كرتونة واحدة — تقديري تقريباً من 50 إلى 80 قطعة (يزيد أو ينقص حسب القطعة — ممكن يوصل 20 لفساتين الأعراس) أو 30 كيلو وما فوق."});\n'
                   ' if(s.feat_title)s.feat_title=String(s.feat_title).replace("الشتا","الشتاء");\n'
                   ' if(s.lead)s.lead=String(s.lead).replace("جرابات","جوارب");\n'
                   '}catch(e){}return s}\n')
        s = s[:i] + new_fix + s[j:]
    s = s.replace("ما قدرنا نبعت الطلب هلأ", "ما قدرنا نبعت الطلب هلق")
    s = s.replace("أضف للقائمة", "أضف للسلة")
    old_card = "<a class=\"ph\" href=\"'+mUrl(m)+'\" aria-label=\"صور وتفاصيل الكود '+c+'\">'+(m.new?'<span class=\"nbadge\">جديد 🆕</span>':'' )+'<img src=\"'+esc(im[0]||\"\")+'\"'+fitAttr(im[0]||\"\")+' alt=\"موديل '+c+' — '+tt+'\" loading=\"lazy\" decoding=\"async\" width=\"'+w+'\" height=\"'+h+'\"></a>"
    # build old_card exactly as live text
    old_card = '<a class="ph" href="\'+mUrl(m)+\'" aria-label="صور وتفاصيل الكود \'+c+\'">\'+(m.new?\'<span class="nbadge">جديد 🆕</span>\':\'\')+\'<img src="\'+esc(im[0]||"")+\'"\'+fitAttr(im[0]||"")+\' alt="موديل \'+c+\' — \'+tt+\'" loading="lazy" decoding="async" width="\'+w+\'" height="\'+h+\'"></a>'
    new_card = '<a class="ph" href="\'+mUrl(m)+\'" aria-label="صور وتفاصيل الكود \'+c+\'">\'+(m.new?\'<span class="nbadge">جديد 🆕</span>\':\'\')+(im.length?\'<img src="\'+esc(im[0])+\'"\'+fitAttr(im[0])+\' alt="موديل \'+c+\' — \'+tt+\'" loading="lazy" decoding="async" width="\'+w+\'" height="\'+h+\'">\':\'<span class="ph-noimg" role="img" aria-label="موديل \'+c+\' — الصورة قريباً"><span class="pni-mark">DRESSINGO</span><span class="pni-code" dir="ltr">\'+c+\'</span><span class="pni-note">الصورة قريباً</span></span>\')+\'</a>'
    s = s.replace(old_card, new_card)
    anchor = 'function applySite(s){\n if(!s)return;\n fixSite(s);\n'
    s = s.replace(anchor, anchor + ' try{document.querySelectorAll(".foot-brand span").forEach(function(el){if(el.textContent.indexOf("جرابات")>-1)el.textContent=el.textContent.replace("جرابات","جوارب")})}catch(e){}\n')
    anchor2 = 'var needCat=document.getElementById("hsearch")'
    helper = ('function getCat(){return Promise.all([get("data/catalog.json"),get("data/prices.json").catch(function(){return null}),get("data/mn.json").catch(function(){return null})]).then(function(r){\n'
              ' var cat=r[0],pr=r[1],mn=r[2];\n'
              ' function fixName(x){return String(x||"").replace(/نسائي(?!ة)/g,"نسائية").replace(/رجالي(?!ة)/g,"رجالية")}\n'
              ' if(cat&&pr){var U=pr.units||[],P=pr.p||{},SZ=pr.sizes||{};(cat.models||[]).forEach(function(m){var a=P[String(m.c||"").toUpperCase()];if(a){if(a[0])m.p=a[0];if(a[1])m.u=U[a[1]-1]||"للقطعة";if(a[2])m.n=a[2];if(a[3])m.pk=a[3]}if(SZ[m.c])m.sizes=SZ[m.c];if(m.g)m.g=fixName(m.g)});(cat.cats||[]).forEach(function(c){if(c.groups)c.groups=c.groups.map(fixName);if(c.sub)c.sub=String(c.sub).replace("جرابات","جوارب")})}\n'
              ' if(cat&&mn&&mn.models)mn.models.forEach(function(m){m.g=fixName(m.g);if(!cat.models.some(function(x){return x.id===m.id}))cat.models.push(m)});\n'
              ' return cat}).catch(function(){return null})}\n')
    s = s.replace(anchor2, helper + anchor2, 1)
    s = s.replace('needCat?get("data/catalog.json").catch(function(){return null}):Promise.resolve(null)', 'needCat?getCat():Promise.resolve(null)')
    open(p, "w", encoding="utf-8").write(s)


PRICE_URL = "https://drive.google.com/uc?export=download&id=1WTXizkPBtqXpX5_yVQqjWW-IIvontwSd"
SIZES_FIX = {"1740-2": "S-M-L-XL", "259": "S-M-L-XL", "335": "S-M-L-XL", "338": "S-M-L-XL", "550": "S-M-L-XL"}
UNITS = ["للقطعة", "للطقم", "للدزينة", "لباكج 3 قطع", "لباكج قطعتين"]
NOTE_UNIT = {"السعر للقطعة": "للقطعة", "السعر للطقم": "للطقم", "السعر للدزينة (12 قطعة)": "للدزينة",
             "السعر للقطعة · السيري 6 قطع": "للقطعة", "السعر لباكج 3 قطع": "لباكج 3 قطع",
             "السعر لباكج قطعتين": "لباكج قطعتين", "عيّنة بالكتالوج — للتصنيع حسب الطلب، السعر عالواتساب": "للقطعة"}

def fetch_and_write_prices():
    import io, urllib.request, openpyxl
    req = urllib.request.Request(PRICE_URL, headers={"User-Agent": "Mozilla/5.0"})
    data = urllib.request.urlopen(req, timeout=60).read()
    if not data[:2] == b"PK":
        raise SystemExit("price list download did not return xlsx (%d bytes)" % len(data))
    wb = openpyxl.load_workbook(io.BytesIO(data), read_only=True, data_only=True)
    ws = wb[wb.sheetnames[0]]
    ui = {u: i + 1 for i, u in enumerate(UNITS)}
    pm = {}
    for r in ws.iter_rows(min_row=4, values_only=True):
        if not r or r[0] is None:
            continue
        code = str(r[0]).strip()
        if not code or code == "ملاحظة" or r[4] is None or not isinstance(r[4], (int, float)):
            continue
        u = NOTE_UNIT.get(str(r[5] or "").strip(), "للقطعة")
        pm[code.upper()] = [round(float(r[4]), 2), ui[u]]
    if len(pm) < 1100:
        raise SystemExit("price list parsed too few rows: %d" % len(pm))
    with open(os.path.join(ROOT, "data", "prices.json"), "w", encoding="utf-8") as f:
        json.dump({"v": 1, "units": UNITS, "p": pm}, f, ensure_ascii=False, separators=(",", ":"))


UNITS = ["للقطعة", "للطقم", "للدزينة", "لباكج 3 قطع", "لباكج قطعتين"]
SIZES_FIX = {"1740-2": "S-M-L-XL", "259": "S-M-L-XL", "335": "S-M-L-XL", "338": "S-M-L-XL", "550": "S-M-L-XL"}

def fix_name(s):
    s = re.sub(r"نسائي(?!ة)", "نسائية", str(s or ""))
    return re.sub(r"رجالي(?!ة)", "رجالية", s)

def size_n(m):
    s = m.get("sizes") or ""
    return len([t for t in re.split(r"[\-–\/,\s]+", s) if t]) if s else 0

def merge_data():
    p = os.path.join(ROOT, "data", "catalog.json")
    cat = json.load(open(p, encoding="utf-8"))
    pp = os.path.join(ROOT, "data", "prices.json")
    pr = json.load(open(pp, encoding="utf-8"))
    U, PM = pr.get("units") or UNITS, pr.get("p") or {}
    for m in cat.get("models", []):
        c = str(m.get("c") or "")
        if c in SIZES_FIX:
            m["sizes"] = SIZES_FIX[c]
        a = PM.get(c.upper())
        if a:
            if a[0]:
                m["p"] = a[0]
            if len(a) > 1 and a[1]:
                m["u"] = U[a[1] - 1] if a[1] - 1 < len(U) else "للقطعة"
        m.setdefault("u", "للقطعة")
        if m.get("cat") == "socks":
            m["n"] = 1; m["pk"] = 12
        elif c.upper().startswith("MN"):
            m["n"] = 6
        else:
            sn = size_n(m)
            if sn: m["n"] = sn
            if m.get("u") == "لباكج 3 قطع": m["pk"] = 3
            elif m.get("u") == "لباكج قطعتين": m["pk"] = 2
        if m.get("g"): m["g"] = fix_name(m["g"])
    for c in cat.get("cats", []):
        if c.get("groups"): c["groups"] = [fix_name(g) for g in c["groups"]]
        if c.get("sub"): c["sub"] = str(c["sub"]).replace("جرابات", "جوارب")
    mp = os.path.join(ROOT, "data", "mn.json")
    if os.path.exists(mp):
        mn = json.load(open(mp, encoding="utf-8"))
        have = {x.get("id") for x in cat.get("models", [])}
        for m in mn.get("models", []):
            m["g"] = fix_name(m.get("g"))
            m.setdefault("u", "للقطعة")
            m.setdefault("n", 6)
            if m.get("id") not in have:
                cat["models"].append(m)
    ui = {u: i + 1 for i, u in enumerate(UNITS)}
    out_p = {}
    for m in cat.get("models", []):
        arr = [m.get("p") or 0, ui.get(m.get("u"), 1), m.get("n") or 0]
        if m.get("pk"): arr.append(m["pk"])
        out_p[str(m.get("c") or "").upper()] = arr
    with open(pp, "w", encoding="utf-8") as f:
        json.dump({"v": 1, "units": UNITS, "sizes": SIZES_FIX, "p": out_p}, f, ensure_ascii=False, separators=(",", ":"))
    with open(p, "w", encoding="utf-8") as f:
        json.dump(cat, f, ensure_ascii=False, separators=(",", ":"))

def patch_generator():
    p = os.path.join(ROOT, "tools", "generate_model_pages.py")
    s = open(p, encoding="utf-8").read()
    s = s.replace('TODAY = "2026-12-17"', 'TODAY = "2026-12-18"')
    old_ser = "\n".join([
        "def ser_txt(m):",
        "    if m.get(\"cat\") == \"socks\":",
        "        return \"دزينة (12 قطعة)\"",
        "    n = ser_n(m)",
        "    if n == 0:",
        "        return \"\"",
        "    return \"قطعة واحدة\" if n == 1 else (\"قطعتين\" if n == 2 else \"%d قطع\" % n)"])
    new_ser = "\n".join([
        "def ser_txt(m):",
        "    if m.get(\"cat\") == \"socks\":",
        "        return \"دزينة (12 زوج)\"",
        "    n = int(m.get(\"n\") or ser_n(m) or 0)",
        "    if n == 0:",
        "        return \"\"",
        "    if n == 1:",
        "        return \"قطعة واحدة\"",
        "    if n == 2:",
        "        return \"قطعتين\"",
        "    if str(m.get(\"c\") or \"\").upper().startswith(\"MN\") and n == 6:",
        "        return \"6 قطع\"",
        "    return \"%d قطع، قطعة من كل مقاس\" % n"])
    s = s.replace(old_ser, new_ser)
    s = s.replace('البيع بالدزينة (12 قطعة).', 'البيع بالدزينة (12 زوج).')
    s = s.replace('اطلب سعر الجملة على واتساب من Dressingo Toptan.', 'السعر منشور على صفحة الموديل — اطلب من Dressingo Toptan على واتساب.')
    s = s.replace('اطلب السعر على واتساب.', 'اطلب على واتساب.')
    s = s.replace('الحد الأدنى: كرتون واحد (تقريباً 50–80 قطعة) أو 30 كيلو. السعر للقطعة الواحدة، والجرابات بالدزينة. فيك تخلط موديلات من أقسام مختلفة.',
                  'الحد الأدنى: كرتونة واحدة — تقديري تقريباً من 50 إلى 80 قطعة (يزيد أو ينقص حسب القطعة — ممكن يوصل 20 لفساتين الأعراس) أو 30 كيلو. الأسعار بالدولار للقطعة أو للطقم كما هو مكتوب · قابلة للتغيير · الكميات الكبيرة لها سعر أفضل. فيك تخلط موديلات من أقسام مختلفة — وكل مجموعة إلها كرتونة لحال.')
    s = s.replace('ما في صورة لهالموديل لسا.', 'الصورة قريباً')
    s = s.replace('وجرابات', 'وجوارب')
    s = s.replace('جرابات', 'جوارب')
    open(p, "w", encoding="utf-8").write(s)

def main():
    for fn in (patch_index, patch_svc, patch_shipping, patch_model_html, patch_sw, patch_groups, patch_site_json):
        try:
            fn()
        except Exception as e:
            print("WARN", fn.__name__, e)
    patch_script()
    fetch_and_write_prices()
    merge_data()
    patch_generator()
    runpy.run_path(os.path.join(ROOT, "tools", "generate_model_pages.py"), run_name="__main__")

if __name__ == "__main__":
    main()
