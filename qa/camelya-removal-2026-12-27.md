# إزالة Camelya (cm-) من موقع Dressingo — 27/12/2026

أمر المالك 27/12 13:54: الستوك مش ثابت وممكن يتبدل — تنشال موديلات Camelya (63، أكواد cm-) من الموقع والكتالوجات، والمصنع يوقف.

- الموديلات: 903 → 840 (انشال 63 كلهم من قسم «أطقم وفساتين نسائية» — القسم صار فاضي فانشال: 10 → 9 أقسام)
- data/catalog.json: 840 موديل · 9 أقسام
- data/prices.json: 840 سعر
- data/groups.json: مجموعة camelya (63 كود) انشالت
- sitemap.xml: 938 → 873 رابط (63 صفحة موديل + صفحتي القسم ar/en)
- صفحات الموديل: 63 صفحة model/<code>.html انحذفت (840 باقية)
- الصور: 63 صورة img/p/cm-*.webp انحذفت
- الصفحات: modest.html و en/modest.html و أيقونات img/cats/modest.* انحذفت؛ روابط القسم انشالت من 890 صفحة (1774 رابط)؛ الكروت/الأسطر بالقوائم انشالت
- العدّادات: 903/1,039 → 840 · 10 أقسام → 9 أقسام بالصفحات العربية والإنجليزية وllms.txt وsvc.js/en.js/engage.js
- data/site.json: رابط كتالوج PDF لقسم modest انشال · data/mn.json: مجموعة modest انشالت
- sw.js: dg-v64 → dg-v65 · script.js?v=37 · en.js?v=23 · track.js?v=29 (svc.js?v=8)
- tools/generate_model_pages.py: روابط modest وbroken_series انشالت من القالب
