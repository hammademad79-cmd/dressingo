#!/usr/bin/env python3
"""Dressingo: add the New Year 2027 card to the 31/12 queues.

Reassembles telegram/img/ny2027.webp from the base64 chunks in
occasions_2027/ny2027.b64.* (only when all chunks are present), then swaps the
duplicated 31/12 card in telegram_queue.json (code 235) and facebook_queue.json
(code 115) for the NY2027 card. Safe to run more than once.
"""
import base64
import hashlib
import json
import pathlib
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
NY_DIR = ROOT / "occasions_2027"
CHUNKS = ["ny2027.b64.00", "ny2027.b64.01", "ny2027.b64.02", "ny2027.b64.03"]
EXPECTED_SHA256 = "d64d037f963ab72e451cee993f15efb6e0a419758b3f68305fbd6af4999f4ba4"

CAP_HEAD = (
    "كل عام وأنتم بخير\n"
    "سنة جديدة مليئة بالنجاح والبركة.\n"
    "\n"
    "Dressingo Toptan: شبكة مصانع تركية بإسطنبول، وتوريد مباشر من المصنع بلا معارض.\n"
    "١١٧٠ موديل: بيجامات وملابس بيت، لانجري وستان، أطقم وفساتين، داخلي نسائي ورجالي، وجوارب.\n"
    "\n"
    "الكتالوج كامل:\n"
    "https://tinyurl.com/{link}\n"
    "#رأس_السنة #جملة_ملابس #Dressingo"
)
CAP_TG = CAP_HEAD.format(link="dressingotg")
CAP_FB = CAP_HEAD.format(link="dressingofb")


def main():
    paths = [NY_DIR / name for name in CHUNKS]
    if not all(p.exists() and p.stat().st_size > 0 for p in paths):
        print("chunks incomplete — skip")
        return 0

    b64 = "".join(p.read_text(encoding="ascii").strip() for p in paths)
    img = base64.b64decode(b64)
    sha = hashlib.sha256(img).hexdigest()
    if EXPECTED_SHA256 != "__SHA__" and sha != EXPECTED_SHA256:
        print("sha256 mismatch:", sha)
        return 1

    out = ROOT / "telegram" / "img" / "ny2027.webp"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_bytes(img)
    print("wrote", out.relative_to(ROOT), len(img), "bytes", sha)

    tg_path = ROOT / "telegram_queue.json"
    tg = json.loads(tg_path.read_text(encoding="utf-8"))
    new_tg = {
        "code": "NY2027",
        "run_at": "2026-12-31T20:00:00+02:00",
        "file": "telegram/img/ny2027.webp",
        "caption": CAP_TG,
        "status": "pending",
    }
    idx = [i for i, it in enumerate(tg["items"]) if it.get("code") == "NY2027"]
    if idx:
        tg["items"][idx[0]] = new_tg
    else:
        hits = [
            i
            for i, it in enumerate(tg["items"])
            if it.get("code") == "235"
            and str(it.get("run_at", "")).startswith("2026-12-31")
        ]
        if len(hits) != 1:
            print("telegram 235 on 31/12 not found", hits)
            return 1
        tg["items"][hits[0]] = new_tg
    tg["updated"] = "2026-12-25T16:20:00+02:00"
    tg_path.write_text(
        json.dumps(tg, ensure_ascii=False, separators=(",", ":")), encoding="utf-8"
    )
    print("telegram_queue.json updated")

    fb_path = ROOT / "facebook_queue.json"
    fb = json.loads(fb_path.read_text(encoding="utf-8"))
    new_fb = {
        "code": "NY2027",
        "run_at": "2026-12-31T20:00:00+02:00",
        "slot": "20:00",
        "kind": "photo",
        "file": "facebook/queue/ny2027.jpg",
        "caption": CAP_FB,
        "status": "pending",
    }
    idx = [i for i, it in enumerate(fb["items"]) if it.get("code") == "NY2027"]
    if idx:
        fb["items"][idx[0]] = new_fb
    else:
        hits = [
            i
            for i, it in enumerate(fb["items"])
            if it.get("code") == "115"
            and str(it.get("run_at", "")).startswith("2026-12-31")
        ]
        if len(hits) != 1:
            print("facebook 115 on 31/12 not found", hits)
            return 1
        fb["items"][hits[0]] = new_fb
    fb["updated"] = "2026-12-25T16:20:00+02:00"
    fb_path.write_text(
        json.dumps(fb, ensure_ascii=False, separators=(",", ":")), encoding="utf-8"
    )
    print("facebook_queue.json updated")

    for p in paths:
        p.unlink()
    print("chunks removed")
    return 0


if __name__ == "__main__":
    sys.exit(main())
