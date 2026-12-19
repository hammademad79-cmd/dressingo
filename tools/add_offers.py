#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""يضيف حقل offers (schema.org Offer: السعر بالدولار، التوفر، الحالة) لبيانات Product المنظمة بصفحات الموديل."""
import json
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def slug(code):
    s = str(code).strip().lower()
    s = re.sub(r"[^a-z0-9-]+", "-", s).strip("-")
    return s


def main():
    cat = json.load(open(os.path.join(ROOT, "data", "catalog.json"), encoding="utf-8"))
    pr = {}
    try:
        p = json.load(open(os.path.join(ROOT, "data", "prices.json"), encoding="utf-8"))
        pr = p.get("p") or {}
    except Exception:
        pr = {}
    cats = {c.get("key") for c in cat.get("cats", [])}
    n_offer = n_no = n_miss = 0
    for m in cat.get("models", []):
        if m.get("off") or m.get("cat") not in cats:
            continue
        code = str(m.get("c") or "")
        fn = os.path.join(ROOT, "model", slug(code) + ".html")
        if not os.path.exists(fn):
            n_miss += 1
            continue
        price = None
        a = pr.get(code.upper())
        if a:
            try:
                if a[0]:
                    price = float(a[0])
            except (TypeError, ValueError):
                price = None
        if not price and m.get("p"):
            try:
                price = float(m.get("p"))
            except (TypeError, ValueError):
                price = None
        html = open(fn, encoding="utf-8").read()
        mm = re.search(r'<script type="application/ld\+json">(.*?)</script>', html, re.S)
        if not mm:
            n_miss += 1
            continue
        try:
            ld = json.loads(mm.group(1))
        except Exception:
            n_miss += 1
            continue
        prods = [x for x in ld.get("@graph", []) if isinstance(x, dict) and x.get("@type") == "Product"]
        if not prods:
            n_miss += 1
            continue
        prod = prods[0]
        if price and price > 0:
            prod["offers"] = {
                "@type": "Offer",
                "url": prod.get("url") or "",
                "price": "%.2f" % price,
                "priceCurrency": "USD",
                "availability": "https://schema.org/InStock",
                "itemCondition": "https://schema.org/NewCondition",
                "seller": {"@type": "Organization", "name": "Dressingo Toptan"},
            }
            n_offer += 1
        else:
            prod.pop("offers", None)
            n_no += 1
        new_ld = json.dumps(ld, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
        new_html = html[: mm.start(1)] + new_ld + html[mm.end(1):]
        if new_html != html:
            open(fn, "w", encoding="utf-8").write(new_html)
    print("offers added:", n_offer, "| no price (inquiry):", n_no, "| skipped:", n_miss)


if __name__ == "__main__":
    main()
