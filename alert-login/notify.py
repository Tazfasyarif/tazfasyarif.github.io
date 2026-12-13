import json
import os
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from datetime import datetime, timedelta, timezone
from html import escape

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
STATE_FILE = os.path.join(BASE_DIR, ".state")
ENV_FILE = os.path.join(BASE_DIR, ".env")
WIB = timezone(timedelta(hours=7))
MAX_FAILED_INDIVIDUAL = 5
BATCH_LIMIT = 100
COLUMNS = "id,created_at,status,email,ip,city,region,country,isp,browser,os,device_model,info"


def log(message):
    print(f"[{datetime.now(timezone.utc).isoformat(timespec='seconds')}] {message}", flush=True)


def load_env():
    if not os.path.exists(ENV_FILE):
        return
    with open(ENV_FILE, encoding="utf-8") as handle:
        for raw in handle:
            line = raw.strip()
            if "=" not in line:
                continue
            key, value = line.split("=", 1)
            key = key.strip()
            value = value.strip()
            if len(value) >= 2 and value[0] == value[-1] and value[0] in "\"'":
                value = value[1:-1]
            os.environ.setdefault(key, value)


def read_env(key, default=""):
    return os.environ.get(key, default).strip()


load_env()

SUPABASE_URL = read_env("SUPABASE_URL").rstrip("/")
SUPABASE_KEY = read_env("SUPABASE_SECRET_KEY")
TELEGRAM_TOKEN = read_env("TELEGRAM_BOT_TOKEN")
CHAT_IDS = [c.strip() for c in read_env("TELEGRAM_CHAT_IDS").split(",") if c.strip()]
LOGIN_METHOD = read_env("LOGIN_METHOD", "Email + sandi")
try:
    POLL_SECONDS = max(3, int(read_env("POLL_SECONDS", "10")))
except ValueError:
    POLL_SECONDS = 10


def check_env():
    required = [
        ("SUPABASE_URL", SUPABASE_URL),
        ("SUPABASE_SECRET_KEY", SUPABASE_KEY),
        ("TELEGRAM_BOT_TOKEN", TELEGRAM_TOKEN),
        ("TELEGRAM_CHAT_IDS", ",".join(CHAT_IDS)),
    ]
    missing = [name for name, value in required if not value or value.startswith("isi_")]
    if missing:
        log("Isi dulu di alert-login/.env: " + ", ".join(missing))
        sys.exit(1)


def http_json(url, headers=None, payload=None, timeout=20):
    data = None
    request_headers = dict(headers or {})
    if payload is not None:
        data = json.dumps(payload).encode("utf-8")
        request_headers["Content-Type"] = "application/json"
    request = urllib.request.Request(url, data=data, headers=request_headers)
    with urllib.request.urlopen(request, timeout=timeout) as response:
        body = response.read().decode("utf-8")
        return json.loads(body) if body else None


def send_telegram(chat_id, text):
    url = f"https://api.telegram.org/bot{TELEGRAM_TOKEN}/sendMessage"
    http_json(
        url,
        payload={
            "chat_id": chat_id,
            "text": text,
            "parse_mode": "HTML",
            "disable_web_page_preview": True,
        },
    )


def broadcast(text):
    delivered = False
    for chat_id in CHAT_IDS:
        try:
            send_telegram(chat_id, text)
            delivered = True
        except urllib.error.HTTPError as error:
            log(f"gagal kirim ke {chat_id}: telegram {error.code}")
        except Exception as error:
            log(f"gagal kirim ke {chat_id}: {error}")
    return delivered


def fetch_rows(since):
    query = (
        f"select={COLUMNS}"
        f"&method=eq.{urllib.parse.quote(LOGIN_METHOD)}"
        f"&status=in.(ok,failed)"
        f"&created_at=gt.{urllib.parse.quote(since)}"
        f"&order=created_at.asc&limit={BATCH_LIMIT}"
    )
    headers = {"apikey": SUPABASE_KEY, "Accept": "application/json"}
    if SUPABASE_KEY.startswith("eyJ"):
        headers["Authorization"] = f"Bearer {SUPABASE_KEY}"
    try:
        return http_json(f"{SUPABASE_URL}/rest/v1/login_log?{query}", headers=headers) or []
    except urllib.error.HTTPError as error:
        if error.code in (401, 403):
            raise RuntimeError(f"supabase menolak kunci ({error.code}), cek SUPABASE_SECRET_KEY")
        raise RuntimeError(f"supabase {error.code}")


def parse_time(value):
    text = value.replace("Z", "+00:00")
    match = re.match(r"^(.*?\.)(\d+)(.*)$", text)
    if match:
        text = match.group(1) + match.group(2)[:6].ljust(6, "0") + match.group(3)
    return datetime.fromisoformat(text)


def format_time(value):
    return parse_time(value).astimezone(WIB).strftime("%d %b %Y %H:%M:%S") + " WIB"


MONTHS = [
    "Januari",
    "Februari",
    "Maret",
    "April",
    "Mei",
    "Juni",
    "Juli",
    "Agustus",
    "September",
    "Oktober",
    "November",
    "Desember",
]
DIVIDER = "━━━━━━━━━━━━━━━━━━"


def format_time(value):
    moment = parse_time(value).astimezone(WIB)
    return f"{moment.day} {MONTHS[moment.month - 1]} {moment.year}, {moment:%H.%M.%S} WIB"


def clean(value):
    if value is None or value == "":
        return "-"
    return escape(str(value))


def join_parts(parts):
    return ", ".join(p for p in parts if p) or "-"


def device_text(row):
    parts = [row.get("device_model"), row.get("browser"), row.get("os")]
    return " / ".join(p for p in parts if p) or "-"


def field(icon, label, value):
    return f"{icon} <b>{label}:</b> {value}"


def network_flags(info):
    flags = []
    if info.get("geo_vpn"):
        label = "VPN"
        if info.get("geo_vsvc"):
            label += f" ({info['geo_vsvc']})"
        flags.append(label)
    if info.get("geo_proxy"):
        flags.append("Proxy")
    if info.get("geo_tor"):
        flags.append("Tor")
    if info.get("geo_dc"):
        flags.append("Datacenter")
    return flags


def network_lines(info):
    flags = network_flags(info)
    if not flags:
        return []
    return [field("🛡️", "Jaringan", clean(", ".join(flags)))]


def detail_lines(row):
    return [
        field("🕒", "Waktu", clean(format_time(row["created_at"]))),
        field("🌐", "IP", f"<code>{clean(row.get('ip'))}</code>"),
        field("📍", "Lokasi", clean(join_parts([row.get("city"), row.get("region"), row.get("country")]))),
        field("🏢", "ISP", clean(row.get("isp"))),
        field("💻", "Perangkat", clean(device_text(row))),
    ]


def format_success(row):
    info = row.get("info") or {}
    lines = [
        "✅ <b>LOGIN BERHASIL</b>",
        DIVIDER,
        field("🔓", "Status", "Masuk ke dashboard"),
        field("👤", "Akun", clean(row.get("email"))),
    ]
    lines += detail_lines(row)
    lines += network_lines(info)
    lines += [
        DIVIDER,
        "ℹ️ Jika ini bukan Anda, segera buka Pengaturan dashboard, akhiri sesi, lalu ganti sandi.",
    ]
    return "\n".join(lines)


def format_failure(row):
    info = row.get("info") or {}
    lines = [
        "🚨 <b>PERCOBAAN LOGIN GAGAL</b>",
        DIVIDER,
        field("🔒", "Status", "Ditolak, tidak masuk dashboard"),
        field("📧", "Email dicoba", clean(row.get("email") or "tidak diisi")),
        field("⚠️", "Alasan", clean(info.get("reason") or "tidak tercatat")),
    ]
    lines += detail_lines(row)
    lines += network_lines(info)
    lines += [
        DIVIDER,
        "🛡️ Tidak ada akses yang diberikan. Jika percobaan berulang dari IP yang sama, segera ganti sandi.",
    ]
    return "\n".join(lines)


def format_summary(rows):
    emails = sorted({r.get("email") or "tidak diisi" for r in rows})
    ips = sorted({r.get("ip") or "-" for r in rows})
    lines = [
        "🚨 <b>LOGIN GAGAL BERUNTUN</b>",
        DIVIDER,
        field("🔒", "Status", "Semua ditolak, tidak masuk dashboard"),
        field("🔢", "Jumlah", f"{len(rows)} percobaan lainnya"),
        field("🕒", "Mulai", clean(format_time(rows[0]["created_at"]))),
        field("🕒", "Terakhir", clean(format_time(rows[-1]["created_at"]))),
        field("📧", "Email dicoba", clean(", ".join(emails[:5]))),
        field("🌐", "IP", clean(", ".join(ips[:5]))),
        DIVIDER,
        "⚠️ Banyak percobaan dalam waktu singkat. Segera tinjau Riwayat login di dashboard.",
    ]
    return "\n".join(lines)


def format_startup():
    return "\n".join(
        [
            "🟢 <b>ALERT LOGIN AKTIF</b>",
            DIVIDER,
            "Pemantauan login dashboard sudah berjalan.",
            "Notifikasi login berhasil dan gagal akan dikirim ke sini.",
        ]
    )


def build_messages(rows):
    messages = []
    failed = []
    for row in rows:
        if row.get("status") == "ok":
            messages.append((row["created_at"], format_success(row)))
        else:
            failed.append(row)
    for row in failed[:MAX_FAILED_INDIVIDUAL]:
        messages.append((row["created_at"], format_failure(row)))
    overflow = failed[MAX_FAILED_INDIVIDUAL:]
    if overflow:
        messages.append((overflow[-1]["created_at"], format_summary(overflow)))
    messages.sort(key=lambda m: parse_time(m[0]))
    return messages


def read_state():
    try:
        with open(STATE_FILE, encoding="utf-8") as handle:
            return json.load(handle)
    except (OSError, ValueError):
        return None


def write_state(state):
    descriptor = os.open(STATE_FILE, os.O_WRONLY | os.O_CREAT | os.O_TRUNC, 0o600)
    with os.fdopen(descriptor, "w", encoding="utf-8") as handle:
        json.dump(state, handle)


def tick(state):
    rows = fetch_rows(state["since"])
    for created_at, text in build_messages(rows):
        if not broadcast(text):
            return
        state["since"] = created_at
        write_state(state)
    if len(rows) == BATCH_LIMIT:
        state["since"] = rows[-1]["created_at"]
        write_state(state)


def run_test():
    now = datetime.now(timezone.utc).isoformat()
    success = {
        "created_at": now,
        "email": "owner@contoh.com",
        "ip": "203.0.113.10",
        "city": "Jakarta",
        "region": "Jakarta",
        "country": "Indonesia",
        "isp": "Contoh ISP",
        "browser": "Chrome 131",
        "os": "Android 14",
        "device_model": "Pixel 8",
    }
    failure = dict(
        success,
        email="penyerang@contoh.com",
        ip="198.51.100.7",
        city="Frankfurt",
        region="Hesse",
        country="Germany",
        isp="Contoh Hosting",
        browser="Firefox 120",
        os="Windows 10",
        device_model=None,
        info={"reason": "Sandi salah", "geo_vpn": True, "geo_vsvc": "ContohVPN", "geo_dc": True},
    )
    ok = broadcast("🧪 <b>PESAN UJI</b>\nContoh tampilan notifikasi login berhasil (data contoh, bukan login asli):\n\n" + format_success(success))
    ok = broadcast("🧪 <b>PESAN UJI</b>\nContoh tampilan notifikasi login gagal (data contoh, bukan login asli):\n\n" + format_failure(failure)) and ok
    log("tes terkirim" if ok else "tes gagal terkirim ke semua chat, cek token bot dan chat id")
    sys.exit(0 if ok else 1)


def main():
    check_env()
    if "--test" in sys.argv[1:]:
        run_test()
    state = read_state()
    if not state:
        state = {"since": datetime.now(timezone.utc).isoformat()}
        write_state(state)
        broadcast(format_startup())
    log(f"alert-login jalan, cek tiap {POLL_SECONDS} detik, kirim ke {len(CHAT_IDS)} chat")
    while True:
        try:
            tick(state)
        except Exception as error:
            log(f"error: {error}")
        time.sleep(POLL_SECONDS)


if __name__ == "__main__":
    main()
