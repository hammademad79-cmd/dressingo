# -*- coding: utf-8 -*-
import os
ROOT = os.getcwd()
p = os.path.join(ROOT, 'catalog-prices.html')
s = open(p, encoding='utf-8').read()
old = '<a class="cn-sec" href="catalog-prices.html" aria-current="page">كتالوج الأسعار</a><a class="cn-sec" href="shipping.html">الشحن</a><a class="cn-sec" href="catalog-prices.html">كتالوج الأسعار</a>'
new = '<a class="cn-sec" href="shipping.html">الشحن</a><a class="cn-sec" href="catalog-prices.html" aria-current="page">كتالوج الأسعار</a>'
if old in s:
    s = s.replace(old, new)
    open(p, 'w', encoding='utf-8').write(s)
    print('dedup done')
else:
    print('pattern not found (already clean?)')
for rel in ['.github/workflows/site-edit-c.yml', 'tmp_edit/edit_c.py', 'tmp_edit/run_c.flag']:
    fp = os.path.join(ROOT, rel)
    if os.path.exists(fp): os.remove(fp)
