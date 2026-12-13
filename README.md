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
│   └── pre-commit                Menjalankan tools/ownui.js dan tools/stamp.js sebelum commit
│
├── tools/
│   ├── stamp.js                  Mengisi versi ?v= aset dari hash isi file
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
│   ├── site-loader.js            Pemuat data Supabase dan pemuat script situs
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
├── supabase/                 Alert login ke Telegram
│   ├── config.toml               Pengaturan fungsi (tanpa JWT, dijaga secret webhook)
│   ├── .env.example              Contoh env, salin jadi supabase/.env lalu isi
│   └── functions/notify-login/   Edge Function pengirim notifikasi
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
- **Alert login ke Telegram** (`supabase/functions/notify-login`): setiap login baru ke dashboard (metode Email + sandi, status ok) dikirim ke bot atau channel Telegram berisi akun, waktu, IP, lokasi, ISP, dan perangkat. Sesi tersimpan yang dimuat ulang dan percobaan gagal tidak dikirim. Token bot tidak pernah ada di browser atau repo, hanya di secret Supabase. Pemasangan, sekali per proyek, dari VPS atau mesin mana pun yang punya Supabase CLI:
  1. Buat bot di @BotFather, lalu dapatkan chat ID (kirim pesan ke bot, buka `https://api.telegram.org/bot<TOKEN>/getUpdates`). Untuk channel, jadikan bot admin, ID biasanya diawali `-100`.
  2. `git clone` repo, lalu `cp supabase/.env.example supabase/.env` dan `nano supabase/.env` untuk mengisi nilai asli. File `.env` sudah ada di `.gitignore`.
  3. `supabase login`, `supabase link --project-ref yyexlediwsjahflbifwm`, `supabase secrets set --env-file supabase/.env`, lalu `supabase functions deploy notify-login --no-verify-jwt`.
  4. Di Supabase, buka Database, Webhooks, buat webhook baru: tabel `login_log`, event Insert, tipe Supabase Edge Functions atau HTTP Request ke `https://yyexlediwsjahflbifwm.supabase.co/functions/v1/notify-login`, tambahkan header `x-webhook-secret` berisi nilai `WEBHOOK_SECRET` yang sama.
  5. Coba login ke dashboard, notifikasi masuk dalam beberapa detik. Kalau tidak masuk, cek log fungsi di Supabase, bagian Edge Functions.
- **Versi aset otomatis**: `?v=` di `index.html` dan `js/site-loader.js` diisi dari hash isi file oleh `tools/stamp.js`. Aktifkan sekali per clone dengan `git config core.hooksPath .githooks`, atau jalankan manual `node tools/stamp.js`.

---

## Lisensi

Kode dirilis dengan **Attribution Source License** (berbasis MIT, wajib atribusi). Ringkasnya:

- Boleh dipakai, diubah, dan dibagikan, **asal** file `LICENSE`, `NOTICE.md`, dan baris hak cipta Tazfa Syarif tetap ada.
- Wajib mencantumkan tautan ke repo asli dan menampilkan kredit yang terlihat di situs hasil turunan.
- Konten pribadi (nama, foto, CV, sertifikat, proyek, logo, katalog) **bukan** bagian lisensi dan tidak boleh dipakai ulang.
- Pelanggaran mencabut izin secara otomatis.

Teks lengkap ada di [LICENSE](LICENSE) dan [NOTICE.md](NOTICE.md). Ikon platform di `js/brands.js` berasal dari [Simple Icons](https://simpleicons.org) (CC0 1.0), logonya tetap merek dagang pemiliknya.

<p align="center"><b>TAZFA SYARIF</b> © 2026</p>
