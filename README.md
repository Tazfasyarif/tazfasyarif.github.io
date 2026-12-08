# Portofolio

Situs statis (HTML, CSS, JS), tanpa server. Jalan di GitHub Pages: https://tazfasyarif.github.io

## Sumber data
Semua konten dipusatkan di **`site-data.js`** (objek `window.SITE`): profil, link, skill, galeri, musik, sertifikat, penghargaan, pendidikan, pengalaman, projects.
- Boleh diedit manual (hati-hati format JSON-nya) atau lewat Mode Owner.
- Nilai bawaan di bagian atas `script.js` (objek `D`) dan `projects-data.js` (`APPDATA`) hanya dipakai sebagai cadangan kalau `site-data.js` kosong.
- Foto: taruh file di folder `img/`, lalu isi path-nya di data (mis. `img/nama.jpg`). Folder di About menampilkan 5 item pertama saat dibuka; klik foto untuk melihat besar.
- Form kontak: isi `profile.formEndpoint` (mis. Formspree) atau `profile.email`.
- Komentar: live lewat Firebase Realtime Database (`comments.js`, tanpa SDK, pakai REST + streaming). Titik hijau LIVE di judul menandakan terhubung. Alamat database ada di bagian atas `comments.js`. Aturan keamanan ada di `firebase-rules.json`, tempel di Firebase Console, Realtime Database, tab Rules, lalu Publish. Hapus komentar lewat Firebase Console (tab Data).

## App Projects
Klik **Projects** di sidebar membuka tampilan aplikasi layar penuh (routing hash: `#/projects`, `#/projects/<id>`, `#/projects/<id>/<produk>`).
- Isi project dan produk ada di `site-data.js` (`projects`). Petunjuk field lengkap ada di komentar atas `projects-data.js`.
- Cover kosong = gradient otomatis dari `c:['#warna1','#warna2']`. Foto: isi `img` (project/produk) dan `gallery` (produk).
- Warna aksen mengikuti 4 mode tema sidebar.

## Mode Owner
Dashboard kelola situs, dibuka lewat `#/owner`. Login memakai email + sandi Supabase.
- Konfigurasi ada di `owner-config.js` (repo, branch, file data). File itu publik, jangan taruh token di sana.
- Token hanya dikirim ke `api.github.com`, disimpan di memori (atau sessionStorage kalau "ingat" dicentang), tidak pernah ke file/repo.
- Pakai fine-grained token yang hanya punya akses *Contents: read/write* ke repo ini.
- Progres: tahap 1-7 selesai (data terpusat, login, mesin Publish, editor teks, foto, musik, projects dan produk). Tahap 8a selesai: gerbang login Supabase (email + sandi) sebelum login token GitHub, konfigurasi `supabase` di `owner-config.js`. Tahap 8b selesai: data situs disimpan di tabel Supabase `site_content` dan dibaca situs saat dibuka (`site-loader.js`), `site-data.js` jadi cadangan otomatis. Tahap 8c selesai: foto dan lagu baru diunggah ke Supabase Storage (bucket `media`, setup di `supabase-setup.sql`). Tahap 8d selesai: login dashboard cukup email + sandi Supabase, tanpa token GitHub (aturan akses di RLS database dan bucket). `site-data.js` kini hanya cadangan awal yang tidak diperbarui otomatis.
- Musik: upload MP3/M4A/OGG/WAV (maks 15 MB per lagu) ke folder `music/`, durasi terbaca otomatis, sampul dikompres, urutan bisa digeser.
- Projects & Produk: tambah, edit, hapus, dan urutkan project beserta produknya. Foto cover dan produk diunggah ke `img/projects/`.
- Pembersihan file: saat Publish, foto/lagu yang sudah tidak dipakai data (dihapus atau diganti) ikut dihapus dari folder `img/` dan `music/` di repo, dalam satu commit yang sama dengan `site-data.js`. File yang masih dirujuk file HTML/CSS situs tidak dihapus. Daftar file yang akan dihapus tampil di dialog konfirmasi Publish.
