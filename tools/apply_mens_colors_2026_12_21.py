# -*- coding: utf-8 -*-
"""تطبيق تصحيحات ألوان بيجاما الرجالي المعتمدة (21/12/2026) — لون واحد سائد من القطعة نفسها."""
import json, subprocess

PATCH = {
    '6400-10': 'أحمر',    # كان: أسود — قماش مقلم أحمر/كحلي، السائد أحمر
    '6400-12': 'أخضر',    # كان: فيروزي — أخضر مقلم
    '6405-12': 'كحلي',    # كان: أبيض — الطقم كحلي غامق
    '6410-15': 'أخضر',    # كان: أبيض — الطقم أخضر غامق
    '6500-6': 'زيتي',     # كان: بني — زيتي/أوليف
    '6510-2': 'خمري',     # كان: أسود — خمري مقلم
    '6510-3': 'خمري',     # كان: أبيض، رمادي — خمري منقّط
    '6400-9': 'خمري',     # كان: أسود — خمري مقلم
    'C940-161': 'كحلي',   # كان: ألوان مشكّلة — قطعة وحدة كحلي/أزرق مقلم
}

cat = json.load(open('data/catalog.json', encoding='utf-8'))
n = 0
for m in cat['models']:
    c = str(m.get('c'))
    if c in PATCH:
        print(c, m.get('colors'), '->', PATCH[c], flush=True)
        m['colors'] = PATCH[c]
        n += 1
json.dump(cat, open('data/catalog.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print('patched colours:', n)

subprocess.run(['python3', 'tools/generate_model_pages.py'], check=True)
subprocess.run(['python3', 'tools/add_offers.py'], check=True)
print('done')
