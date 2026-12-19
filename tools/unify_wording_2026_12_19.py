# -*- coding: utf-8 -*-
"""Unify 'who we are' wording on the homepage (AR + EN) to the approved positive wording (owner 2026-12-19 22:52)."""
import json, re, sys

AR_OLD_FAQ = "شبكة مصانع تركية وتوريد مباشر"
AR_NEW_FAQ = "شراكاتنا مع مصانع تركية مختارة بإسطنبول، وتوريد مباشر"
AR_OLD_TR = "Dressingo Toptan شبكة مصانع تركية بإسطنبول، توريد مباشر"
AR_NEW_TR = "Dressingo Toptan: شراكاتنا مع مصانع تركية مختارة بإسطنبول، وتوريد مباشر"
EN_OLD_META = "at wholesale prices, direct from the factory. Choose your codes"
EN_NEW_META = "at wholesale prices — partnerships with selected Turkish factories in Istanbul, supplied direct from the factory with no showrooms. Choose your codes"
EN_OLD_LEAD = "Direct from the factory, no showrooms.</p>"
EN_NEW_LEAD = "Partnerships with selected Turkish factories in Istanbul, supplied direct from the factory with no showrooms.</p>"


def update(path, reps, forbid=()):
    t = open(path, encoding="utf-8").read()
    orig = t
    for old, new, expect in reps:
        n = t.count(old)
        if n != expect:
            sys.exit("%s: expected %d of %r, found %d" % (path, expect, old, n))
        t = t.replace(old, new)
    for bad in forbid:
        if bad in t:
            sys.exit("%s: still contains %r" % (path, bad))
    open(path, "w", encoding="utf-8", newline="").write(t)
    print("%s: updated (%d -> %d chars)" % (path, len(orig), len(t)))


def check_ld(path):
    t = open(path, encoding="utf-8").read()
    blocks = re.findall(r'<script[^>]*application/ld\+json[^>]*>(.*?)</script>', t, re.S)
    for b in blocks:
        json.loads(b)
    print("%s: %d JSON-LD blocks valid" % (path, len(blocks)))


update("index.html", [
    (AR_OLD_FAQ, AR_NEW_FAQ, 3),
    (AR_OLD_TR, AR_NEW_TR, 1),
], forbid=("شبكة مصانع",))
check_ld("index.html")

update("en/index.html", [
    (EN_OLD_META, EN_NEW_META, 2),
    (EN_OLD_LEAD, EN_NEW_LEAD, 1),
], forbid=("Direct from the factory, no showrooms",))
print("all wording unified")
