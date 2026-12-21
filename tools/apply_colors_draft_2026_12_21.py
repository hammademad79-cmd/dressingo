# -*- coding: utf-8 -*-
"""Dressingo — تطبيق مسودّة الألوان والقماش 21/12: توحيد تسميات الألوان المضافة (عربي فقط) مثل باقي الكتالوج."""
import base64, json, zlib

B64 = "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"

patch = json.loads(zlib.decompress(base64.b64decode(B64)).decode("utf-8"))
cat = json.load(open("data/catalog.json", encoding="utf-8"))
n = 0
for m in cat.get("models", []):
    c = str(m.get("c", ""))
    if c in patch["colors"]:
        if m.get("colors") != patch["colors"][c]:
            m["colors"] = patch["colors"][c]
            n += 1
json.dump(cat, open("data/catalog.json", "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
cols = sum(1 for m in cat.get("models", []) if (m.get("colors") or "").strip())
fab = sum(1 for m in cat.get("models", []) if (m.get("fabric") or "").strip())
print("colors updated", n, "| colors total", cols, "| fabric total", fab)
