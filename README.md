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
├── index.html            Halaman utama
├── README.md             Dokumentasi ini
│
├── style.css             Gaya utama situs
├── script.js             Logika halaman utama
├── site-loader.js        Pemuat script situs
├── site-data.js          Data konten situs
│
├── sidebar.css           Gaya sidebar
├── sidebar.js            Sidebar, menu, tema warna
│
├── music.css             Gaya pemutar musik
├── music.js              Pemutar musik
│
├── skills.css            Gaya bagian Hard Skill
├── skills.js             Bagian Hard Skill
│
├── app.css               Gaya tampilan Projects
├── app.js                Tampilan Projects
├── projects-data.js      Data project
│
├── comments.js           Komentar pengunjung
├── water.css             Efek air
├── water.js              Efek air
│
├── owner.css             Gaya dashboard admin
├── owner.js              Dashboard admin
├── owner-config.js       Konfigurasi dashboard
│
├── sidebar/
│   └── index.html        Halaman sidebar
│
├── music/                File lagu (mp3)
│
└── img/                  Gambar
    ├── hero.jpg, foto.png        Foto profil
    ├── g1.jpg ... g5.jpg         Galeri
    ├── sert-*.jpg                Sertifikat
    ├── award-*.jpg               Penghargaan
    ├── edu-*.png                 Logo pendidikan
    └── skills/                   Ikon skill (svg)
```

---

<p align="center"><b>TAZFA SYARIF</b> © 2026</p>
- Katalog layanan: bagian kartu di atas pemutar musik (`catalog.js`, `catalog.css`), lengkap dengan kolom pencarian, filter kategori, dan popup detail saat kartu diklik. Isinya dikelola di Owner dashboard, menu **Katalog**: tambah, hapus, urutkan, ganti kategori, harga, dan link tombol. Ikon dipilih dari daftar (49 ikon), bukan upload logo. Judul bagian juga bisa diganti di sana. Kalau data belum ada di situs, dipakai 30 item bawaan di `catalog.js`.
