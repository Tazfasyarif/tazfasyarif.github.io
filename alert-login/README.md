# Alert login Telegram

Skrip Python kecil di VPS mengecek tabel `login_log` setiap 10 detik. Login berhasil maupun percobaan gagal langsung dikirim ke Telegram. Tidak perlu domain, Nginx, atau mengubah kode situs. Cukup isi `.env` dengan `nano`.

## 1. Siapkan bot dan ID Telegram

1. Di Telegram buka @BotFather, kirim `/newbot`, ikuti langkahnya, simpan token bot.
2. ID akun pribadi: kirim `/start` ke bot kamu, lalu ambil ID lewat @userinfobot atau perintah di bawah.
3. ID channel: jadikan bot sebagai admin channel, kirim satu pesan di channel, lalu jalankan perintah di bawah.

```
curl "https://api.telegram.org/bot<TOKEN_BOT>/getUpdates"
```

Cari `"chat":{"id":...}`. ID akun berupa angka, ID channel biasanya diawali `-100`.

## 2. Ambil secret key Supabase

Buka dashboard Supabase, Project Settings, API Keys, lalu salin **Secret key** (diawali `sb_secret_`). Key lama `service_role` juga bisa dipakai.

## 3. Jalankan di VPS

Butuh Python 3.8 atau lebih baru, tanpa pip. Cek dengan `python3 --version`. Kalau belum ada (Debian atau Ubuntu):

```
sudo apt install -y python3 git
```

Lalu:

```
git clone https://github.com/Tazfasyarif/tazfasyarif.github.io.git
cd tazfasyarif.github.io/alert-login
cp .env.example .env
nano .env
chmod 600 .env
python3 notify.py --test
```

Isi `.env` seperti ini. Chat ID boleh lebih dari satu, pisahkan dengan koma (channel dan akun):

```
SUPABASE_URL=https://yyexlediwsjahflbifwm.supabase.co
SUPABASE_SECRET_KEY=sb_secret_isi_key_kamu
TELEGRAM_BOT_TOKEN=123456:isi_token_bot
TELEGRAM_CHAT_IDS=-1001234567890,123456789
```

Simpan di nano dengan `Ctrl+O`, `Enter`, keluar `Ctrl+X`. Perintah `--test` mengirim satu contoh pesan login berhasil dan satu contoh login gagal ke semua chat. Kalau dua-duanya masuk, `.env` sudah benar. Untuk menjalankan sungguhan:

```
python3 notify.py
```

Saat jalan pertama kali, pesan "Alert login dashboard aktif" masuk ke semua chat. Setelah itu coba login ke dashboard owner, notifikasi masuk dalam sekitar 10 detik.

## 4. Biarkan jalan terus di background

Buat service systemd:

```
sudo tee /etc/systemd/system/alert-login.service >/dev/null <<EOF
[Unit]
Description=Alert login dashboard ke Telegram
After=network-online.target
Wants=network-online.target

[Service]
WorkingDirectory=$(pwd)
ExecStart=/usr/bin/python3 $(pwd)/notify.py
Restart=always
RestartSec=5
User=$(whoami)

[Install]
WantedBy=multi-user.target
EOF
sudo systemctl daemon-reload
sudo systemctl enable --now alert-login
```

Perintah berguna:

```
sudo systemctl status alert-login
sudo journalctl -u alert-login -f
sudo systemctl restart alert-login
```

Setelah mengubah `.env`, jalankan `sudo systemctl restart alert-login`.

## Catatan

- Secret key Supabase punya akses penuh ke database. Simpan hanya di `alert-login/.env` di VPS (sudah ada di `.gitignore`), pakai `chmod 600`, dan jangan dibagikan.
- Kalau VPS sempat mati, login yang terjadi saat itu tetap dikirim begitu skrip hidup lagi.
- `supabase menolak kunci`: `SUPABASE_SECRET_KEY` salah. `telegram 400` atau `403`: chat ID salah, belum `/start` ke bot, atau bot belum jadi admin channel.
- Alert hanya muncul untuk login lewat halaman dashboard, karena riwayat login dicatat oleh dashboard. Login lewat API Supabase langsung tidak tercatat.
- Banjir percobaan gagal: maksimal 5 pesan per pengecekan, sisanya diringkas jadi satu pesan berisi jumlah, email, dan IP.
- Baris gagal bisa ditulis siapa pun yang punya anon key yang publik (dibatasi 10 per menit oleh database). Anggap notifikasi gagal sebagai petunjuk, bukan bukti.
- Mau pindah dari versi Node lama: hentikan dulu `pm2 stop alert-login` dan `pm2 delete alert-login`, supaya notifikasi tidak dobel.
