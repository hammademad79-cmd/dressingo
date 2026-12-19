#!/usr/bin/env python3
# -*- coding: utf-8 -*-
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
P = os.path.join(ROOT, "data", "prices.json")
C = os.path.join(ROOT, "data", "catalog.json")
pr = json.load(open(P, encoding="utf-8"))
pr["p"]["236"] = [10.75, 2, 0]
json.dump(pr, open(P, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
cat = json.load(open(C, encoding="utf-8"))
n = 0
for m in cat.get("models", []):
    if str(m.get("c")) == "236":
        m["p"] = 10.75
        m["u"] = "للطقم"
        n += 1
print("236 models updated:", n)
assert n == 1
json.dump(cat, open(C, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
for f in (os.path.join(ROOT, "tools", "pricefix_236.py"), os.path.join(ROOT, ".github", "workflows", "pricefix-236.yml")):
    if os.path.exists(f):
        os.remove(f)
print("cleaned up")
