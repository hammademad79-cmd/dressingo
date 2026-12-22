#!/usr/bin/env python3
"""Dressingo Toptan — Telegram channel queue poster.

Reads telegram_queue.json from the repo root and posts every pending item that
is due (run_at <= now, Asia/Jerusalem) to the channel through the Bot API.
Each item: code, run_at (ISO, +02:00 or local Jerusalem), file (path in repo),
caption. Successful posts are marked sent (message id + link) and committed
back by the workflow; failed ones stay pending with last_error.
"""
import io
import json
import os
import sys
import urllib.request
import uuid
from datetime import datetime, timedelta, timezone
from pathlib import Path

try:
    from zoneinfo import ZoneInfo
    TZ = ZoneInfo("Asia/Jerusalem")
except Exception:  # noqa: BLE001
    TZ = timezone(timedelta(hours=2))

ROOT = Path(__file__).resolve().parent.parent
QUEUE = ROOT / "telegram_queue.json"
CHANNEL = os.environ.get("TELEGRAM_CHANNEL", "@Dressingo_Toptan").strip()
TOKEN = os.environ.get("TELEGRAM_BOT_TOKEN", "").strip()
ONLY = os.environ.get("ONLY_CODE", "").strip()
MAX_LATE_HOURS = float(os.environ.get("MAX_LATE_HOURS", "3"))
API = f"https://api.telegram.org/bot{TOKEN}"


def now():
    return datetime.now(TZ)


def parse_dt(s):
    d = datetime.fromisoformat(s.replace("Z", "+00:00"))
    if d.tzinfo is None:
        d = d.replace(tzinfo=TZ)
    return d.astimezone(TZ)


def esc(s):
    return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


def encode_multipart(fields, files):
    boundary = "----dressingo" + uuid.uuid4().hex
    buf = io.BytesIO()
    for k, v in fields.items():
        buf.write(f"--{boundary}\r\n".encode())
        buf.write(f'Content-Disposition: form-data; name="{k}"\r\n\r\n'.encode())
        buf.write(str(v).encode("utf-8"))
        buf.write(b"\r\n")
    for k, (fname, ctype, data) in files.items():
        buf.write(f"--{boundary}\r\n".encode())
        buf.write(
            f'Content-Disposition: form-data; name="{k}"; filename="{fname}"\r\n'.encode()
        )
        buf.write(f"Content-Type: {ctype}\r\n\r\n".encode())
        buf.write(data)
        buf.write(b"\r\n")
    buf.write(f"--{boundary}--\r\n".encode())
    return boundary, buf.getvalue()


def load_photo(item):
    path = ROOT / item["file"]
    if not path.exists():
        raise RuntimeError(f"image missing: {item['file']}")
    data = path.read_bytes()
    name = path.name
    ctype = "image/jpeg"
    if path.suffix.lower() == ".webp":
        try:
            from PIL import Image

            im = Image.open(io.BytesIO(data)).convert("RGB")
            out = io.BytesIO()
            im.save(out, "JPEG", quality=90, optimize=True)
            data = out.getvalue()
            name = path.stem + ".jpg"
        except Exception as e:  # noqa: BLE001
            print("webp->jpeg skipped:", e)
            ctype = "image/webp"
    elif path.suffix.lower() == ".png":
        ctype = "image/png"
    return name, ctype, data


def send_photo(item):
    name, ctype, data = load_photo(item)
    caption = esc(item["caption"])[:1024]
    fields = {"chat_id": CHANNEL, "caption": caption, "parse_mode": "HTML"}
    boundary, body = encode_multipart(fields, {"photo": (name, ctype, data)})
    req = urllib.request.Request(
        API + "/sendPhoto",
        data=body,
        headers={"Content-Type": f"multipart/form-data; boundary={boundary}"},
    )
    with urllib.request.urlopen(req, timeout=90) as r:
        resp = json.load(r)
    if not resp.get("ok"):
        raise RuntimeError(resp.get("description") or "telegram error")
    return resp["result"]


def main():
    if not TOKEN:
        print("TELEGRAM_BOT_TOKEN is empty", file=sys.stderr)
        return 2
    queue = json.loads(QUEUE.read_text(encoding="utf-8"))
    items = queue.get("items", [])
    current = now()
    targets = []
    changed = False

    if ONLY:
        for it in items:
            if str(it.get("code")) == ONLY:
                if it.get("status") == "sent":
                    print(f"{ONLY}: already sent: {it.get('post_url')}")
                    return 0
                targets.append(it)
        if not targets:
            print(f"{ONLY}: not in queue", file=sys.stderr)
            return 1
    else:
        for it in items:
            if it.get("status") != "pending":
                continue
            run_at = parse_dt(it["run_at"])
            if run_at > current:
                continue
            late = current - run_at
            if late > timedelta(hours=MAX_LATE_HOURS):
                it["status"] = "missed"
                it["missed_at"] = current.isoformat(timespec="seconds")
                changed = True
                print(f"{it['code']}: missed ({late} late) — skipped")
                continue
            targets.append(it)

    targets.sort(key=lambda x: parse_dt(x["run_at"]))
    failed = False
    for it in targets:
        it["attempts"] = int(it.get("attempts", 0)) + 1
        changed = True
        try:
            msg = send_photo(it)
            mid = msg.get("message_id")
            username = (msg.get("chat") or {}).get("username") or CHANNEL.lstrip("@")
            it["status"] = "sent"
            it["sent_at"] = now().isoformat(timespec="seconds")
            it["message_id"] = mid
            it["post_url"] = f"https://t.me/{username}/{mid}"
            it.pop("last_error", None)
            print(f"{it['code']}: SENT {it['post_url']}")
        except Exception as e:  # noqa: BLE001
            it["last_error"] = str(e)
            failed = True
            print(f"{it['code']}: FAILED {e}", file=sys.stderr)
            break

    if changed:
        queue["updated"] = now().isoformat(timespec="seconds")
        QUEUE.write_text(
            json.dumps(queue, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
        )
    if not targets:
        print("nothing due")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
