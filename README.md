<h1 align="center">TAZFA SYARIF</h1>

<p align="center"><b>PORTOFOLIO</b></p>

<p align="center">
Situs portofolio pribadi: profil, skill, project, sertifikat, galeri, dan kontak.<br>
Dibuat dengan HTML, CSS, dan JavaScript. Live di <a href="https://tazfasyarif.github.io">tazfasyarif.github.io</a>
</p>

---

## Struktur Project

```text
tazfasyarif.github.io/
│
├── index.html                Halaman utama
├── README.md                 Dokumentasi ini
├── AGENTS.md                 Aturan wajib baca sebelum commit dan push
├── CNAME                     Domain kustom
├── favicon.ico               Ikon tab
├── site.webmanifest          Manifest PWA
├── robots.txt                Aturan crawler
├── sitemap.xml               Peta situs
├── NOTICE.md                 Atribusi dan aset pihak ketiga
├── LICENSE                   Lisensi
│
├── .githooks/                Hook git
│   └── pre-commit                Memeriksa segel LICENSE, lalu menjalankan tools/ownui.js dan tools/stamp.js sebelum commit
│
├── tools/
│   ├── stamp.js                  Mengisi versi ?v= aset dari hash isi file
│   ├── license-seal.js           Menyegel hash LICENSE ke js/license-guard.js (--check hanya memeriksa)
│   ├── ownui.js                  Membuat js/owner-ui.js dari teks di js/owner.js dan kamus di bawah
│   └── owner-dict.txt            Kamus terjemahan label dashboard (id|en|zh|es|hi|ja|fr|ko)
│
├── css/                      Gaya tampilan
│   ├── style.css                 Gaya utama situs
│   ├── sidebar.css               Sidebar
│   ├── music.css                 Pemutar musik
│   ├── catalog.css               Katalog layanan
│   ├── skills.css                Bagian Hard Skill
│   ├── market.css                Harga live
│   ├── kurs.css                  Aplikasi Kurs IDR
│   ├── app.css                   Tampilan Projects
│   ├── water.css                 Efek air
│   └── owner.css                 Dashboard admin
│
├── js/                       Logika situs
│   ├── license-guard.js          Gerbang lisensi: memeriksa LICENSE asli sebelum situs jalan di domain lain
│   ├── site-loader.js            Pemuat data Supabase dan pemuat script situs (menunggu gerbang lisensi)
│   ├── script.js                 Logika halaman utama
│   ├── i18n.js                   Terjemahan
│   ├── sidebar.js                Sidebar, menu, tema warna
│   ├── music.js                  Pemutar musik
│   ├── catalog.js                Katalog layanan
│   ├── skills.js                 Bagian Hard Skill
│   ├── brands.js                 Daftar ikon platform dan teknologi (Simple Icons)
│   ├── market.js                 Harga live
│   ├── kurs.js                   Aplikasi Kurs IDR (route /kurs)
│   ├── app.js                    Tampilan Projects
│   ├── comments.js               Komentar pengunjung
│   ├── water.js                  Efek air
│   ├── owner.js                  Dashboard admin
│   └── owner-config.js           Konfigurasi dashboard dan Supabase (anon key publik)
│
├── alert-login/              Alert login ke Telegram (skrip di VPS)
│   ├── notify.py                 Skrip Python pengecek login (berhasil dan gagal) dan pengirim Telegram
│   └── .env.example              Contoh env, salin jadi alert-login/.env lalu isi
│
├── vendor/                   Library pihak ketiga (React, lightweight-charts, ikon koin)
│
└── img/                      Hanya aset kode
    ├── icons/                    Favicon dan ikon PWA
    ├── skills/                   Ikon skill kustom (svg), dipakai kalau tidak ada ikon platform
    └── og-image.jpg              Gambar pratinjau link
```

**Data dan media tidak disimpan di repo.** Konten situs dibaca dari Supabase (tabel `site_content`), sedangkan gambar dan lagu dari bucket `media`. Repo hanya berisi code.

**Dashboard Owner** (`/owner`) hanya memakai Supabase: masuk dengan email dan sandi akun owner, isi situs disimpan ke tabel `site_content`, dan gambar atau lagu diunggah ke bucket `media`. Tidak ada token GitHub dan tidak ada commit dari dashboard. Perubahan konten langsung tampil di situs tanpa menunggu build. Pengaturan ada di `owner-config.js` (`idleMinutes` dan blok `supabase`, anon key bersifat publik). Sesi login disimpan 30 hari di browser (opsi Ingat saya) dan dipakai bersama semua tab: perpanjangan token dikunci antar tab dan login atau logout di satu tab ikut berlaku di tab lain. Kunci otomatis setelah 12 jam tanpa aktivitas di semua tab (`idleMinutes: 720`). Keamanan penulisan dijaga oleh Row Level Security di Supabase, bukan oleh file di repo.

---

## Fitur

- **Katalog layanan**: bagian kartu di atas pemutar musik (`js/catalog.js`, `css/catalog.css`), lengkap dengan kolom pencarian, filter kategori, dan popup detail saat kartu diklik. Isinya dikelola di Owner dashboard, menu **Katalog**: tambah, hapus, urutkan, ganti kategori, harga, dan link tombol. Ikon dipilih dari daftar (49 ikon), bukan upload logo. Judul bagian juga bisa diganti di sana. Kalau data katalog belum ada di database, bagian Katalog disembunyikan.
- **Ikon platform** (`js/brands.js`): dipakai di **Link sosial** (profil) dan **Hard Skill**. Di dashboard, klik kotak ikon untuk memilih dari daftar dengan kolom pencarian, atau ketik nama di kolom Nama lalu pilih saran yang muncul. Ikon juga terdeteksi otomatis dari nama, dan untuk link sosial juga dari alamat link. Link sosial punya batas 30 link. Hard Skill punya tambahan ikon teknologi (PHP, Laravel, HTML5, Docker, dan lainnya) yang tidak muncul di pilihan link sosial. Skill tetap bisa memakai ikon kustom lewat path atau upload (`img/skills/`) kalau tidak memilih ikon platform.
- **Bahasa situs dan dashboard** (`js/i18n.js`, `js/owner-ui.js`): 8 bahasa (Indonesia sebagai sumber, ditambah Inggris, Mandarin, Spanyol, Hindi, Jepang, Prancis, Korea), masing-masing dengan ikon bendera SVG. Menu **Bahasa** di sidebar dashboard, tepat di bawah Pengaturan, dipakai untuk memilih bahasa: pilihannya mengubah seluruh dashboard dan situs publik sekaligus dan diingat di browser. Label dashboard diterjemahkan dari kamus `tools/owner-dict.txt`, teks lain yang ada di `js/owner.js` diterjemahkan otomatis di browser lalu disimpan di cache. Isi yang diketik owner (judul, bio, deskripsi) tidak pernah ikut diterjemahkan di tampilan dashboard. Daftar teks yang boleh diterjemahkan dibuat otomatis oleh `node tools/ownui.js` (dijalankan hook pre-commit, jalankan manual bila hook belum aktif). Tombol Terjemahkan konten ada di Pengaturan, bagian Data. Terjemahan otomatis memakai cache bersama di Supabase: tabel `translations` (dibaca publik lewat fungsi `get_translations`, ditulis hanya oleh Edge Function `translate`). Saat bahasa dipilih, bundel bahasa itu dimuat dulu lalu ditampilkan sekaligus supaya tidak berkedip, dan teks yang belum ada diterjemahkan sekali oleh fungsi lalu dipakai semua pengunjung. Bila fungsi tidak terjangkau, browser kembali memakai terjemahan langsung seperti sebelumnya.
- **Alert login ke Telegram** (`alert-login/`): setiap login ke dashboard (metode Email + sandi) dikirim ke channel dan atau akun Telegram. Login berhasil menampilkan hasil MASUK dashboard, email, waktu, IP, lokasi, ISP, dan perangkat. Percobaan gagal menampilkan hasil TIDAK MASUK dashboard, email yang dicoba, alasan, dan penanda VPN, Proxy, Tor, atau Datacenter. Cukup salin `.env.example` jadi `.env`, isi dengan `nano`, lalu jalankan skripnya di VPS. Panduan copy-paste ada di bagian [Alert login Telegram](#alert-login-telegram).
- **Versi aset otomatis**: `?v=` di `index.html` dan `js/site-loader.js` diisi dari hash isi file oleh `tools/stamp.js`. Aktifkan sekali per clone dengan `git config core.hooksPath .githooks`, atau jalankan manual `node tools/stamp.js`.

---

## Alert login Telegram

Skrip Python kecil di VPS mengecek tabel `login_log` setiap 10 detik. Login berhasil maupun percobaan gagal langsung dikirim ke Telegram. Tidak perlu domain, Nginx, atau mengubah kode situs. Cukup isi `.env` dengan `nano`.

### 1. Siapkan bot dan ID Telegram

1. Di Telegram buka @BotFather, kirim `/newbot`, ikuti langkahnya, simpan token bot.
2. ID akun pribadi: kirim `/start` ke bot kamu, lalu ambil ID lewat @userinfobot atau perintah di bawah.
3. ID channel: jadikan bot sebagai admin channel, kirim satu pesan di channel, lalu jalankan perintah di bawah.

```
curl "https://api.telegram.org/bot<TOKEN_BOT>/getUpdates"
```

Cari `"chat":{"id":...}`. ID akun berupa angka, ID channel biasanya diawali `-100`.

### 2. Ambil secret key Supabase

Buka dashboard Supabase, Project Settings, API Keys, lalu salin **Secret key** (diawali `sb_secret_`). Key lama `service_role` juga bisa dipakai.

### 3. Jalankan di VPS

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

### 4. Biarkan jalan terus di background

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

### Catatan

- Secret key Supabase punya akses penuh ke database. Simpan hanya di `alert-login/.env` di VPS (sudah ada di `.gitignore`), pakai `chmod 600`, dan jangan dibagikan.
- Kalau VPS sempat mati, login yang terjadi saat itu tetap dikirim begitu skrip hidup lagi.
- `supabase menolak kunci`: `SUPABASE_SECRET_KEY` salah. `telegram 400` atau `403`: chat ID salah, belum `/start` ke bot, atau bot belum jadi admin channel.
- Alert hanya muncul untuk login lewat halaman dashboard, karena riwayat login dicatat oleh dashboard. Login lewat API Supabase langsung tidak tercatat.
- Banjir percobaan gagal: maksimal 5 pesan per pengecekan, sisanya diringkas jadi satu pesan berisi jumlah, email, dan IP.
- Baris gagal bisa ditulis siapa pun yang punya anon key yang publik (dibatasi 10 per menit oleh database). Anggap notifikasi gagal sebagai petunjuk, bukan bukti.
- Mau pindah dari versi Node lama: hentikan dulu `pm2 stop alert-login` dan `pm2 delete alert-login`, supaya notifikasi tidak dobel.

---

## Lisensi

Kode dirilis dengan **Attribution Source License** (berbasis MIT, wajib atribusi). Ringkasnya:

- Boleh dipakai, diubah, dan dibagikan hanya di bawah lisensi yang sama: file `LICENSE`, `NOTICE.md`, dan baris hak cipta Tazfa Syarif tetap utuh, tanpa sublisensi dengan syarat lain.
- Wajib mencantumkan tautan ke repo asli dan menampilkan kredit "Design and code by Tazfa Syarif" yang terlihat di situs hasil turunan.
- Konten pribadi (nama, foto, suara, CV, sertifikat, proyek, logo, katalog) **bukan** bagian lisensi dan tidak boleh dipakai ulang.
- Dilarang melatih AI dengan konten pemilik, menyalin situs sebagai milik sendiri, menjual ulang sebagai template tanpa izin tertulis, dan mengakali kunci integritas.
- Pelanggaran Pasal 2, 3, 4, atau 5 mencabut izin secara otomatis, dan pemilik dapat menempuh upaya hukum berdasarkan UU No. 28 Tahun 2014 tentang Hak Cipta.

### Kunci lisensi

Kunci bekerja berlapis. Di domain resmi (`tazfasyarif.web.id`, `tazfasyarif.github.io`, dan `localhost` untuk pengembangan) tidak ada pemeriksaan. Di domain lain:

1. `js/license-guard.js` mengambil `/LICENSE`, memeriksa teks wajib, panjang, hash SHA-256, hash SHA-512, dan checksum cadangan untuk konteks tanpa `crypto.subtle`.
2. LICENSE salinan dibandingkan dengan LICENSE yang disajikan situs resmi. Kalau situs resmi terjangkau dan isinya beda, situs terkunci.
3. `js/site-loader.js` memeriksa hash `js/license-guard.js` (segel `GSEAL`) dan keberadaan tag skripnya di `index.html` sebelum memuat apa pun.
4. Kredit "Design and code by Tazfa Syarif" dipasang otomatis dan diawasi: dihapus, disembunyikan, diubah, atau digeser keluar layar akan memasang ulang, lalu mengunci kalau gagal.
5. Pemeriksaan LICENSE diulang tiap 90 detik selama halaman terbuka, dan layar kunci dipasang ulang kalau dibuang.
6. GitHub Actions (`.github/workflows/license-lock.yml`) menolak push dan pull request kalau rantai segel tidak cocok, dan `.github/CODEOWNERS` mewajibkan persetujuan pemilik untuk file kunci.

Halaman yang terkunci diganti layar "Situs ini terkunci" dan `js/site-loader.js` tidak memuat apa pun, termasuk dashboard owner.

Kalau owner sengaja mengubah `LICENSE`, rantai segel harus diperbarui:

```
node tools/license-seal.js
node tools/stamp.js
git add LICENSE js/license-guard.js js/site-loader.js index.html
```

Hook `pre-commit` dan workflow menolak kalau segel tidak cocok. Kunci ini penghalang teknis, bukan pengganti lisensi: JavaScript di browser orang lain selalu bisa diakali oleh yang cukup ahli, jadi yang mengikat secara hukum tetap teks di `LICENSE`, Pasal 5 melarang melepas atau mengakali kunci. Library pihak ketiga di `vendor/` tetap memakai lisensi aslinya masing-masing dan nggak diubah.

Teks lengkap ada di [LICENSE](LICENSE) dan [NOTICE.md](NOTICE.md). Ikon platform di `js/brands.js` berasal dari [Simple Icons](https://simpleicons.org) (CC0 1.0), logonya tetap merek dagang pemiliknya.

<p align="center"><b>TAZFA SYARIF</b> © 2026</p>
