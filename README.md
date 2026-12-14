<h1 align="center">TAZFA SYARIF</h1>

<p align="center"><b>PORTOFOLIO</b></p>

<p align="center">
Situs portofolio pribadi: profil, skill, project, sertifikat, galeri, dan kontak.<br>
Dibuat dengan HTML, CSS, dan JavaScript. Live di <a href="https://tazfasyarif.web.id">tazfasyarif.web.id</a>
</p>

---

## Fitur

- Profil, Hard Skill, Projects, Sertifikat, Galeri, Kontak, dan komentar pengunjung
- Katalog layanan, harga live, aplikasi Kurs IDR, dan pemutar musik
- 8 bahasa untuk situs dan dashboard
- Dashboard owner di `/owner` (login Supabase) untuk mengelola semua isi situs
- Alert login dashboard ke Telegram, panduannya di [alert-login/README.md](alert-login/README.md)

## Struktur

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
├── 404.html                  Halaman tidak ditemukan
├── NOTICE.md                 Atribusi dan aset pihak ketiga
├── LICENSE                   Lisensi
│
├── .github/
│   ├── CODEOWNERS                Pemilik wajib untuk file kunci lisensi
│   └── workflows/
│       └── license-lock.yml          Menolak push kalau segel LICENSE tidak cocok
│
├── .githooks/                Hook git
│   └── pre-commit                Memeriksa segel LICENSE, lalu menjalankan tools/ownui.js dan tools/stamp.js sebelum commit
│
├── tools/
│   ├── stamp.js                  Mengisi versi ?v= aset dari hash isi file
│   ├── license-seal.js           Menyegel LICENSE ke js/license-guard.js dan guard ke js/site-loader.js (--check hanya memeriksa)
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
│   ├── fx.css                    Gaya efek gerak dan scroll halus
│   ├── water.css                 Efek air
│   └── owner.css                 Dashboard admin
│
├── js/                       Logika situs
│   ├── license-guard.js          Gerbang lisensi: memeriksa LICENSE asli, kredit wajib, dan pemeriksaan berkala di domain lain
│   ├── site-loader.js            Pemuat data Supabase dan pemuat script situs (menunggu gerbang lisensi)
│   ├── route.js                  Rute halaman (/projects, /kurs, /owner)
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
│   ├── fx.js                     Efek gerak dan scroll halus (GSAP, Lenis, Motion)
│   ├── water.js                  Efek air
│   ├── owner.js                  Dashboard admin
│   ├── owner-ui.js               Terjemahan dashboard (dibuat otomatis oleh tools/ownui.js)
│   └── owner-config.js           Konfigurasi dashboard dan Supabase (anon key publik)
│
├── alert-login/              Alert login ke Telegram (skrip di VPS)
│   ├── README.md                 Panduan pasang alert login
│   ├── notify.py                 Skrip Python pengecek login (berhasil dan gagal) dan pengirim Telegram
│   └── .env.example              Contoh env, salin jadi alert-login/.env lalu isi
│
├── vendor/                   Library pihak ketiga (React, GSAP, Lenis, Motion, lightweight-charts, ikon koin)
│
└── img/                      Hanya aset kode
    ├── icons/                    Favicon dan ikon PWA
    ├── skills/                   Ikon skill kustom (svg), dipakai kalau tidak ada ikon platform
    └── og-image.jpg              Gambar pratinjau link
```

Data dan media tidak disimpan di repo. Isi situs dibaca dari Supabase (tabel `site_content`), gambar dan lagu dari bucket `media`.

## Menjalankan lokal

```
git clone https://github.com/Tazfasyarif/tazfasyarif.github.io.git
cd tazfasyarif.github.io
git config core.hooksPath .githooks
python3 -m http.server 8000
```

Buka `http://localhost:8000`.

## Lisensi

**Attribution Source License** (berbasis MIT, wajib atribusi):

- Boleh dipakai dan diubah, asal `LICENSE` dan `NOTICE.md` tetap utuh dan kredit "Design and code by Tazfa Syarif" tampil di situs.
- Konten pribadi (nama, foto, CV, sertifikat, proyek, logo) bukan bagian lisensi dan wajib diganti.
- Dilarang melatih AI dengan konten pemilik, menjual ulang sebagai template tanpa izin, dan mengakali kunci integritas.

Di domain selain milik Tazfa Syarif, situs memeriksa `LICENSE` lewat `js/license-guard.js` dan terkunci kalau LICENSE hilang atau diubah. Kalau owner sengaja mengubah `LICENSE`, perbarui segel:

```
node tools/license-seal.js
node tools/stamp.js
```

Teks lengkap ada di [LICENSE](LICENSE) dan [NOTICE.md](NOTICE.md).
