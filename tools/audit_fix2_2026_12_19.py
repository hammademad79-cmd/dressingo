# -*- coding: utf-8 -*-
# Batch 2: trust pages + 404 (AR), extra P0 fixes, EN trust pages.
import io, re, json, glob, os, importlib.util

def rd(p): return io.open(p, encoding='utf-8').read()
def wr(p, s): io.open(p, 'w', encoding='utf-8').write(s)

# ---------- AR trust pages + 404 ----------
idx = rd('index.html')
header = re.search(r'<header class="top">.*?</header>', idx, re.S).group(0)
footer = re.search(r'<footer class="foot">.*?</footer>', idx, re.S).group(0)
if 'foot-links' not in footer:
    footer = footer.replace('<p class="foot-s">', '<p class="foot-links"><a href="about.html">من نحن</a> · <a href="privacy.html">سياسة الخصوصية</a> · <a href="terms.html">الشروط والأحكام</a> · <a href="returns.html">الإرجاع والاستبدال</a></p>\n  <p class="foot-s">', 1)
BASE = 'https://hammademad79-cmd.github.io/dressingo/'

def page(fname, title, desc, h1, body, robots='index, follow, max-image-preview:large'):
    canon = BASE + fname
    html = '''<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>%(title)s</title>
<meta name="description" content="%(desc)s">
<meta name="robots" content="%(robots)s">
<meta name="theme-color" content="#0b0b0b">
<link rel="icon" href="img/icon.png" sizes="192x192"><link rel="icon" href="img/favicon-32.png" sizes="32x32" type="image/png"><link rel="apple-touch-icon" href="img/apple-touch-icon.png">
<link rel="preload" href="fonts/tajawal-bold.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="styles.css?v=13">
<link rel="canonical" href="%(canon)s">
<meta property="og:title" content="%(title)s">
<meta property="og:description" content="%(desc)s">
<meta property="og:type" content="website">
<meta property="og:locale" content="ar_AR">
<meta property="og:url" content="%(canon)s">
<meta property="og:site_name" content="Dressingo Toptan">
<meta property="og:image" content="https://hammademad79-cmd.github.io/dressingo/og.jpg?v=2">
<link rel="alternate" hreflang="ar" href="%(canon)s">
<link rel="alternate" hreflang="x-default" href="%(canon)s">
</head>
<body>
<a class="skip" href="#main">تخطَّ إلى المحتوى</a>
%(header)s
<main id="main">
<section class="cat-hero"><p class="crumb"><a href="index.html">الرئيسية</a> ‹ %(h1)s</p><h1>%(h1)s</h1></section>
<article class="wrap" style="max-width:820px;margin:0 auto;padding:8px 16px 36px;line-height:1.95">
%(body)s
</article>
</main>
%(footer)s
<script src="track.js?v=4" defer></script>
</body>
</html>
''' % dict(title=title, desc=desc, canon=canon, h1=h1, body=body, header=header, footer=footer, robots=robots)
    wr(fname, html)

page('about.html', 'من نحن — Dressingo Toptan | جملة ملابس تركية من إسطنبول',
     'Dressingo Toptan: شبكة مصانع تركية بإسطنبول وتوريد مباشر من المصنع بلا معارض لأصحاب المحلات في العالم العربي — بيجامات ولانجري وملابس داخلية بأسعار جملة.',
     'من نحن',
'''<p><b>Dressingo Toptan</b> منصة جملة أونلاين من إسطنبول لبيع الملابس التركية بالجملة لأصحاب المحلات والبوتيكات في العالم العربي.</p>
<h2>مين نحنا</h2>
<p>شبكة مصانع تركية بإسطنبول، توريد مباشر من المصنع بلا معارض. نشتغل مع أصحاب المحلات والبوتيكات: بيجامات ولبس بيت، لانجري، أطقم وفساتين، ملابس داخلية رجالية ونسائية، جوارب وسيريات أوتلت — صناعة تركية.</p>
<p>فكرتنا إنك تشتري من المصنع مباشرة: الكود الواحد بسعر المصنع مضاف عليه هامش بسيط، بلا وسيط ولا معرض يرفع السعر.</p>
<h2>الكتالوج والأسعار</h2>
<p>الكتالوج فيه 1,187 موديل موزّعين على 11 قسماً. سعر القطعة أو الطقم وسعر السيري مكتوبين على صفحة كل موديل، والكتالوج الكامل PDF وقائمة الأسعار Excel متوفرين بصفحة «شو بدك؟» بضغطة وحدة بلا انتظار رد.</p>
<h2>كيف نشتغل</h2>
<ul>
<li><b>الحد الأدنى:</b> كرتونة واحدة — تقديري تقريباً 50 إلى 80 قطعة (يزيد أو ينقص حسب القطعة، وممكن يوصل 20 لفساتين الأعراس) أو 30 كيلو وما فوق.</li>
<li><b>المجموعات:</b> كل مصنع كرتونة لحال — ما منخلط مصنعين بكرتونة وحدة. السلة بتوريك لكل مجموعة كم قطعة عندك وكم ناقص.</li>
<li><b>التجهيز:</b> البضاعة الجاهزة 24–48 ساعة، ولغاية أسبوع إذا الموديل بدّه تصنيع.</li>
<li><b>الشحن:</b> منسلّم البضاعة لشركة الشحن اللي بتختارها بإسطنبول، أو مننصحك بشركة إلها تقييمات منيحة لبلدك. التفاصيل بصفحة <a href="shipping.html">الشحن لبلدك</a>.</li>
<li><b>الدفع:</b> الطريقة منتفق عليها سوا على واتساب.</li>
</ul>
<h2>معلومات التواصل</h2>
<p>واتساب: <a href="https://wa.me/905334491040" target="_blank" rel="noopener" dir="ltr">+90 533 449 10 40</a> — كل يوم من 10:00 إلى 21:00 بتوقيت إسطنبول.<br>
المكان: إسطنبول، تركيا.<br>
حساباتنا: <a href="https://www.instagram.com/dressingo.toptan/" target="_blank" rel="noopener">إنستغرام</a> · <a href="https://t.me/Dressingo_Toptan" target="_blank" rel="noopener">تلغرام</a> · <a href="https://www.facebook.com/102001679302800" target="_blank" rel="noopener">فيسبوك</a> · <a href="https://www.snapchat.com/add/dressingotoptan" target="_blank" rel="noopener">سناب شات</a></p>
<p>نعمل أونلاين؛ ما عندنا معرض للزيارة. أي طلب عن بيانات الشركة أو الفواتير يُبعث على واتساب ومنرد عليه.</p>
<p><a href="privacy.html">سياسة الخصوصية</a> · <a href="terms.html">الشروط والأحكام</a> · <a href="returns.html">الإرجاع والاستبدال</a></p>''')

page('privacy.html', 'سياسة الخصوصية | Dressingo Toptan',
     'سياسة الخصوصية في Dressingo Toptan: شو البيانات اللي بنجمعها من نموذج الطلب والمحادثات، كيف بنستخدمها، الكوكيز وMeta Pixel، وحقوقك.',
     'سياسة الخصوصية',
'''<p>آخر تحديث: 19/12/2026. هاي السياسة تشرح شو البيانات اللي بتوصلنا لما تستعمل موقع Dressingo Toptan وكيف منتعامل معها.</p>
<h2>شو بنجمع</h2>
<ul>
<li><b>نموذج الطلب:</b> الاسم، رقم الهاتف، الإيميل (اختياري)، البلد، المدينة، ملاحظتك، والأكواد وعدد السيري اللي اخترتها.</li>
<li><b>محادثات واتساب:</b> الرسائل اللي بتبعتلنا على رقم الواتساب.</li>
<li><b>على جهازك:</b> السلة واختيار اللغة ومعلومات الزيارة الأخيرة بتنخزن بمتصفحك (localStorage) وما بتبعت لحدا إلا لما تكبس «أرسل الطلب».</li>
<li><b>قياس الزوار:</b> نستخدم Meta Pixel وأداة إحصاء زوار (بتوصل إلنا عنوان الصفحة والبلد ونوع الجهاز تقريباً) لنعرف أي أقسام بتهم الناس ونحسّن الموقع. كمان بنستعمل country.is لتحديد بلد الزائر لاختيار لغة الموقع. هاي الخدمات بتشوف عنوان IP تبع الزيارة.</li>
</ul>
<h2>كيف بنستخدمها</h2>
<p>للرد على طلبك، تجهيزه، التسليم لشركة الشحن، وحل أي مشكلة. وبإجمالي أرقام بلا أسماء لنحسّن الموقع والأقسام.</p>
<h2>مع مين بنشاركها</h2>
<p>بس مع اللي يلزم لإتمام طلبك: شركة الشحن اللي تختارها، وخدمة استلام الطلبات اللي بيوصلها نموذج الطلب، ومزود الاستضافة والتحليلات. ما منبيع البيانات ولا منأجّرها لحدا.</p>
<h2>الكوكيز</h2>
<p>الموقع بيستعمل تخزين المتصفح (localStorage) للسلة واللغة، وملفات تعريف من Meta Pixel وأدوات القياس. فيك تمسحها من إعدادات المتصفح بأي وقت؛ الموقع بيضل شغال بس السلة بتنمسح.</p>
<h2>حقوقك</h2>
<p>فيك تطلب منّا تشوف بياناتك اللي عندنا أو تصححها أو تنمسح، على واتساب: <a href="https://wa.me/905334491040" target="_blank" rel="noopener" dir="ltr">+90 533 449 10 40</a>. منرد عليك بأسرع وقت ممكن.</p>''')

page('terms.html', 'الشروط والأحكام | Dressingo Toptan',
     'شروط وأحكام البيع بالجملة في Dressingo Toptan: الأسعار، الحد الأدنى للطلب، المجموعات، التجهيز، والشحن.',
     'الشروط والأحكام',
'''<p>آخر تحديث: 19/12/2026. استعمال الموقع أو إرسال طلب يعني إنك قرأت هاي الشروط.</p>
<h2>البيع بالجملة</h2>
<p>الموقع مخصص لأصحاب المحلات والبوتيكات (بيع جملة). الحد الأدنى للطلب كرتونة واحدة — تقديري تقريباً 50 إلى 80 قطعة أو 30 كيلو وما فوق (يزيد أو ينقص حسب القطعة).</p>
<h2>الأسعار</h2>
<p>الأسعار بالدولار الأمريكي لكل قطعة أو طقم أو دزينة حسب الموديل، وهي أسعار جملة قياسية قابلة للتغيير. الكميات الكبيرة إلها سعر أفضل — اسألنا على واتساب. السعر المعتمد هو اللي بنثبته معك على واتساب عند تأكيد الطلب.</p>
<h2>الموديلات والمقاسات والألوان</h2>
<p>المقاسات والألوان المتوفرة بتتأكد مع المصنع وقت الطلب، ومنرد عليك فيها على واتساب. الصور معروضة كما وصلتنا من المصانع، وممكن يختلف اللون شوي حسب الشاشة.</p>
<h2>المجموعات</h2>
<p>كل مصنع إله مجموعة لحال: الكراتين ما بتنخلط بين مصنعين. سلة الطلب بتوضّح لكل مجموعة كم قطعة عندك وكم ناقص لتكمل الكرتونة.</p>
<h2>التجهيز والشحن</h2>
<p>البضاعة الجاهزة بتاخد 24–48 ساعة، والموديل اللي بدّه تصنيع لغاية أسبوع. منسلّم البضاعة لشركة الشحن اللي تختارها بإسطنبول، أو مننصحك بشركة إلها تقييمات منيحة لبلدك (هالشركات مستقلة والمسؤولية عنها إلها). تفاصيل الشحن بصفحة <a href="shipping.html">الشحن لبلدك</a>.</p>
<h2>الدفع</h2>
<p>طريقة الدفع منتفق عليها سوا على واتساب.</p>
<h2>الطلبات</h2>
<p>إرسال النموذج أو رسالة الواتساب طلب عرض/تأكيد، والطلب بيصير مؤكد لما نتفق على التفاصيل على واتساب.</p>
<h2>تواصل</h2>
<p>واتساب: <a href="https://wa.me/905334491040" target="_blank" rel="noopener" dir="ltr">+90 533 449 10 40</a> — كل يوم 10:00–21:00 بتوقيت إسطنبول.</p>''')

page('returns.html', 'الإرجاع والاستبدال | Dressingo Toptan',
     'سياسة الإرجاع والاستبدال في Dressingo Toptan للطلبات بالجملة: شو تعمل إذا وصلك موديل غلط أو ناقص أو فيه عيب.',
     'الإرجاع والاستبدال',
'''<p>آخر تحديث: 19/12/2026.</p>
<h2>افحص البضاعة عند الاستلام</h2>
<p>لأن البضاعة جملة وبتُشترى من المصانع حسب الطلب، افحص الكراتين والقطع لما تستلمها ومعك مندوب الشحن إذا ممكن.</p>
<h2>موديل غلط، ناقص، أو فيه عيب</h2>
<p>إذا وصلك كود غلط أو كمية ناقصة أو قطعة فيها عيب مصنع، بلّغنا على واتساب خلال 48 ساعة من الاستلام مع صور أو فيديو للكرتونة والقطعة وبوليصة الشحن. منراجع المصنع وشركة الشحن ومنرد عليك بالحل: استبدال أو تعويض حسب اللي متوفر عند المصنع.</p>
<h2>البضاعة اللي بتوصل متأخرة أو متضررة بالشحن</h2>
<p>أي ضرر واضح بالكرتونة وقت التسليم لازم يتسجّل على بوليصة شركة الشحن، ومنساعدك بالمتابعة معها.</p>
<h2>ما بينقبل الإرجاع</h2>
<p>ما في إرجاع بسبب تغيير الرأي أو طلب زيادة بعد ما تجهّز الطلب وتأكدت معنا على واتساب، وما في استرجاع نقدي للبضاعة السليمة. المقاسات والألوان بتتأكد قبل تأكيد الطلب.</p>
<h2>تواصل</h2>
<p>واتساب: <a href="https://wa.me/905334491040" target="_blank" rel="noopener" dir="ltr">+90 533 449 10 40</a> — كل يوم 10:00–21:00 بتوقيت إسطنبول.</p>''')

wr('404.html', '''<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الصفحة مش موجودة | Dressingo Toptan</title>
<meta name="robots" content="noindex, follow">
<meta name="theme-color" content="#0b0b0b">
<link rel="icon" href="/dressingo/img/icon.png" sizes="192x192">
<link rel="stylesheet" href="/dressingo/styles.css?v=13">
</head>
<body>
<main id="main" style="max-width:760px;margin:0 auto;padding:48px 18px;text-align:center">
<h1>الصفحة مش موجودة</h1>
<p style="line-height:1.9">يمكن الرابط قديم أو الكود اتغيّر. دور بالكتالوج أو ابعتلنا الكود على واتساب ومنساعدك.</p>
<p style="line-height:2.2"><a href="/dressingo/index.html">الرئيسية</a> · <a href="/dressingo/women.html">بيجامات نسائية</a> · <a href="/dressingo/men.html">رجالي</a> · <a href="/dressingo/lingerie.html">لانجري</a> · <a href="/dressingo/socks.html">جوارب</a> · <a href="/dressingo/shipping.html">الشحن لبلدك</a></p>
<p><a class="btn-wa" href="https://wa.me/905334491040" target="_blank" rel="noopener">اطلب على واتساب</a></p>
</main>
</body>
</html>
''')

# ---------- extra P0 fixes ----------
for f in glob.glob('*.html'):
    s = rd(f); o = s
    s = s.replace('script.js?v=15', 'script.js?v=16')
    if s != o: wr(f, s)

s = rd('tools/generate_model_pages.py')
s = s.replace('SCRIPT_V = "15"', 'SCRIPT_V = "16"')
if 'NEW24 = {' not in s:
    s = s.replace('    models = [m for m in d.get("models", []) if not m.get("off") and m.get("cat") in cats]',
                  '    NEW24 = {"900","901","902","918","929","940","942","723","340","205","960","354","061","091","2078","532","529","574","346","355","8945-7","021","4101","335"}\n    models = [m for m in d.get("models", []) if not m.get("off") and m.get("cat") in cats]\n    for m in models:\n        if m.get("new") and m.get("c") not in NEW24:\n            m.pop("new", None)')
wr('tools/generate_model_pages.py', s)

cat = json.load(open('data/catalog.json', encoding='utf-8'))
by = {m['c']: m for m in cat['models']}
for f in glob.glob('*.html'):
    s = rd(f); o = s
    def fix(mo):
        blk = mo.group(0)
        cm = re.search(r'data-code="([^"]+)"', blk)
        if not cm: return blk
        m = by.get(cm.group(1))
        if m and m.get('sizes') and 'اسأل على واتساب' in blk:
            return blk.replace('<b>اسأل على واتساب</b>', '<b dir="ltr">' + m['sizes'] + '</b>')
        return blk
    s = re.sub(r'<article class="card".*?</article>', fix, s, flags=re.S)
    if s != o: wr(f, s)

s = rd('script.js')
if 'var NEW24=' not in s:
    s = s.replace('var WA="905334491040"',
                  'var NEW24={"900":1,"901":1,"902":1,"918":1,"929":1,"940":1,"942":1,"723":1,"340":1,"205":1,"960":1,"354":1,"061":1,"091":1,"2078":1,"532":1,"529":1,"574":1,"346":1,"355":1,"8945-7":1,"021":1,"4101":1,"335":1};\nvar WA="905334491040"', 1)
    s = s.replace('var vis=(d.models||[]).filter(function(m){return !m.off&&cats[m.cat]});',
                  'var vis=(d.models||[]).filter(function(m){return !m.off&&cats[m.cat]});vis.forEach(function(m){if(m.new&&!NEW24[m.c])m.new=0;if(m.new)m.newD=1});')
wr('script.js', s)

s = rd('track.js')
s = s.replace('lang.js?v=4', 'lang.js?v=5')
wr('track.js', s)

s = rd('sw.js')
s = s.replace("var V = 'dg-v13';", "var V = 'dg-v14';")
if './en/index.html' not in s:
    s = s.replace("./blog/', './blog/index.html',", "./blog/', './blog/index.html', './en/', './en/index.html', './en/women.html', './en/men.html', './en/modest.html', './en/sets.html', './en/shorts.html', './en/lingerie.html', './en/women_underwear.html', './en/men_underwear.html', './en/socks.html', './en/broken_series.html', './en/cart.html', './en/model.html', './en/shipping.html', './en/about.html', './en/privacy.html', './en/terms.html', './en/returns.html', './en.js?v=1', './lang-en.js?v=1',")
wr('sw.js', s)

s = rd('tools/generate_model_pages.py')
if '/en/index.html' not in s:
    s = s.replace('    for tp in ["about.html", "shipping.html", "privacy.html", "terms.html", "returns.html"]:\n        add("%s/%s" % (BASE, tp), "0.5")',
                  '    for tp in ["about.html", "shipping.html", "privacy.html", "terms.html", "returns.html"]:\n        add("%s/%s" % (BASE, tp), "0.5")\n    for ep in ["index", "women", "men", "modest", "sets", "shorts", "lingerie", "women_underwear", "men_underwear", "socks", "broken_series", "cart", "shipping", "about", "privacy", "terms", "returns"]:\n        add("%s/en/%s.html" % (BASE, ep), "0.5")')
wr('tools/generate_model_pages.py', s)

# ---------- English trust pages + switch style ----------
spec = importlib.util.spec_from_file_location('gen_en', 'tools/gen_en_pages.py')
gen = importlib.util.module_from_spec(spec)
spec.loader.exec_module(gen)

about_en = '''<section class="cat-hero"><p class="crumb"><a href="index.html">Home</a> ‹ About us</p><h1>About us</h1></section>
<article class="wrap" style="max-width:820px;margin:0 auto;padding:8px 16px 36px;line-height:1.95">
<p><b>Dressingo Toptan</b> is an online wholesale platform from Istanbul selling Turkish clothing wholesale to shop owners and boutiques in the Arab world.</p>
<h2>Who we are</h2>
<p>A network of Turkish factories in Istanbul, supplied direct from the factory with no showrooms. We work with shop owners and boutiques: pyjamas and homewear, lingerie, sets and dresses, women's and men's underwear, socks and outlet broken series — made in Türkiye.</p>
<p>Our idea is that you buy direct from the factory: the model price is the factory price plus a small margin, with no middleman and no showroom raising the price.</p>
<h2>Catalogue and prices</h2>
<p>The piece or set price and the series price are shown on every model page, and the full PDF catalogue and Excel price list are available in one tap, with no waiting for a reply.</p>
<h2>How we work</h2>
<ul>
<li><b>Minimum order:</b> one carton — estimated about 50 to 80 pieces (more or less depending on the piece, as low as 20 for wedding dresses) or 30 kg and above.</li>
<li><b>Groups:</b> each factory is packed in its own carton — factories are never mixed in one carton.</li>
<li><b>Preparation:</b> ready stock 24–48 hours, up to a week if the model needs production.</li>
<li><b>Shipping:</b> we deliver to the freight forwarder you choose in Istanbul, or recommend one with good reviews in your country. See <a href="shipping.html">Shipping</a>.</li>
<li><b>Payment:</b> agreed with you on WhatsApp.</li>
</ul>
<h2>Contact</h2>
<p>WhatsApp: <a href="https://wa.me/905334491040" target="_blank" rel="noopener" dir="ltr">+90 533 449 10 40</a> — daily 10:00 to 21:00 Istanbul time.<br>
Location: Istanbul, Türkiye.<br>
Social: <a href="https://www.instagram.com/dressingo.toptan/" target="_blank" rel="noopener">Instagram</a> · <a href="https://t.me/Dressingo_Toptan" target="_blank" rel="noopener">Telegram</a> · <a href="https://www.facebook.com/102001679302800" target="_blank" rel="noopener">Facebook</a> · <a href="https://www.snapchat.com/add/dressingotoptan" target="_blank" rel="noopener">Snapchat</a></p>
<p>We operate online; we have no showroom to visit. Any request about company details or invoices can be sent on WhatsApp.</p>
<p><a href="privacy.html">Privacy policy</a> · <a href="terms.html">Terms</a> · <a href="returns.html">Returns</a></p>
</article>'''
gen.page('about.html', 'About us — Dressingo Toptan | Turkish wholesale clothing from Istanbul', 'Dressingo Toptan: a network of Turkish factories in Istanbul, supplied direct from the factory with no showrooms for shop owners in the Arab world.', about_en, ar_file='about.html')

privacy_en = '''<section class="cat-hero"><p class="crumb"><a href="index.html">Home</a> ‹ Privacy policy</p><h1>Privacy policy</h1></section>
<article class="wrap" style="max-width:820px;margin:0 auto;padding:8px 16px 36px;line-height:1.95">
<p>Last updated: 19/12/2026. This policy explains what data reaches us when you use the Dressingo Toptan website and how we handle it.</p>
<h2>What we collect</h2>
<ul>
<li><b>Order form:</b> name, phone number, email (optional), country, city, your note, and the codes and number of series you chose.</li>
<li><b>WhatsApp conversations:</b> the messages you send us on our WhatsApp number.</li>
<li><b>On your device:</b> the cart, language choice and last-visit info are stored in your browser (localStorage) and are not sent anywhere unless you tap “Send order”.</li>
<li><b>Visitor analytics:</b> we use Meta Pixel and a visitor counting tool to see which sections people care about and improve the site. We also use country.is to read the visitor's country to choose the site language. These services see the visit's IP address.</li>
</ul>
<h2>How we use it</h2>
<p>To answer your order, prepare it, hand it to the freight forwarder and resolve any problem. And in aggregate numbers without names to improve the site.</p>
<h2>Who we share it with</h2>
<p>Only what is needed to fulfil your order: the freight forwarder you choose, the order-receiving service that the order form posts to, and our hosting and analytics providers. We do not sell or rent data to anyone.</p>
<h2>Cookies</h2>
<p>The site uses browser storage (localStorage) for the cart and language, and cookies from Meta Pixel and measurement tools. You can clear them from your browser settings at any time.</p>
<h2>Your rights</h2>
<p>You can ask us to see, correct or delete your data on WhatsApp: <a href="https://wa.me/905334491040" target="_blank" rel="noopener" dir="ltr">+90 533 449 10 40</a>.</p>
</article>'''
gen.page('privacy.html', 'Privacy policy | Dressingo Toptan', 'Dressingo Toptan privacy policy: what data we collect, how we use it, cookies and Meta Pixel, and your rights.', privacy_en, ar_file='privacy.html')

terms_en = '''<section class="cat-hero"><p class="crumb"><a href="index.html">Home</a> ‹ Terms</p><h1>Terms &amp; conditions</h1></section>
<article class="wrap" style="max-width:820px;margin:0 auto;padding:8px 16px 36px;line-height:1.95">
<p>Last updated: 19/12/2026. Using the site or sending an order means you have read these terms.</p>
<h2>Wholesale sales</h2>
<p>The site is for shop owners and boutiques (wholesale). The minimum order is one carton — estimated about 50 to 80 pieces or 30 kg and above.</p>
<h2>Prices</h2>
<p>Prices are in US dollars per piece, set or dozen depending on the model, and are standard wholesale prices subject to change. Larger quantities get a better price. The price we confirm with you on WhatsApp when confirming the order is the one that applies.</p>
<h2>Models, sizes and colours</h2>
<p>Available sizes and colours are confirmed with the factory at order time. Photos are shown as received from the factories; colours may vary slightly by screen.</p>
<h2>Groups</h2>
<p>Each factory is its own group: cartons are not mixed between factories.</p>
<h2>Preparation and shipping</h2>
<p>Ready stock takes 24–48 hours, and a model that needs production up to a week. We deliver to the freight forwarder you choose in Istanbul, or recommend one with good reviews in your country (those companies are independent and responsible for the shipment). See <a href="shipping.html">Shipping</a>.</p>
<h2>Payment</h2>
<p>The payment method is agreed with you on WhatsApp.</p>
<h2>Orders</h2>
<p>Sending the form or a WhatsApp message is a request for a quote/confirmation; the order is confirmed once we agree on the details on WhatsApp.</p>
<h2>Contact</h2>
<p>WhatsApp: <a href="https://wa.me/905334491040" target="_blank" rel="noopener" dir="ltr">+90 533 449 10 40</a> — daily 10:00–21:00 Istanbul time.</p>
</article>'''
gen.page('terms.html', 'Terms & conditions | Dressingo Toptan', 'Wholesale terms and conditions at Dressingo Toptan: prices, minimum order, groups, preparation and shipping.', terms_en, ar_file='terms.html')

returns_en = '''<section class="cat-hero"><p class="crumb"><a href="index.html">Home</a> ‹ Returns</p><h1>Returns &amp; replacements</h1></section>
<article class="wrap" style="max-width:820px;margin:0 auto;padding:8px 16px 36px;line-height:1.95">
<p>Last updated: 19/12/2026.</p>
<h2>Check the goods on receipt</h2>
<p>Because this is wholesale stock bought from the factories on order, check the cartons and pieces when you receive them, with the driver if possible.</p>
<h2>Wrong, missing or faulty item</h2>
<p>If you receive the wrong code, a short quantity or a piece with a factory defect, tell us on WhatsApp within 48 hours of receipt with photos or a video of the carton, the piece and the shipping document. We follow up with the factory and the freight company and come back with a solution: replacement or compensation depending on what the factory has available.</p>
<h2>Damage during shipping</h2>
<p>Any visible damage to the carton at delivery must be recorded on the freight company's document; we help you follow up with them.</p>
<h2>Not accepted</h2>
<p>No returns for change of mind, and no cash refunds for sound goods. Sizes and colours are confirmed before the order is confirmed.</p>
<h2>Contact</h2>
<p>WhatsApp: <a href="https://wa.me/905334491040" target="_blank" rel="noopener" dir="ltr">+90 533 449 10 40</a> — daily 10:00–21:00 Istanbul time.</p>
</article>'''
gen.page('returns.html', 'Returns & replacements | Dressingo Toptan', 'Returns and replacements policy for wholesale orders at Dressingo Toptan: what to do if a model arrives wrong, missing or faulty.', returns_en, ar_file='returns.html')

s = rd('styles.css')
if '.dg-lang-btn' not in s:
    s += "\n/* language switch (AR/EN) */\n.dg-lang-btn{display:inline-flex;align-items:center;height:34px;padding:0 12px;border:1px solid #3a3324;border-radius:999px;color:#e6c98c;font-size:12px;font-weight:700;text-decoration:none;white-space:nowrap}\n.dg-lang-btn:hover{border-color:#c9a86a}\n"
    wr('styles.css', s)
print('audit fix2 done')
