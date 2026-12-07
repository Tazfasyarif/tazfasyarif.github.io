# Portofolio

Situs statis (HTML, CSS, JS), tanpa server.

- Isi konten: ubah objek `D` di bagian atas `script.js`.
- Foto: isi `heroImg` dan `photo` di `D`, taruh file gambarnya di folder ini.
- Form kontak: isi `formEndpoint` (mis. Formspree) atau `email`.
- Komentar masih demo (localStorage); butuh database kalau mau dibaca semua pengunjung.
- Foto proyek/sertifikat/penghargaan: tambahkan `img:'img/nama.jpg'` pada item di `D.projects`, `D.certs`, `D.awards`. Folder di About menampilkan 5 item pertama saat dibuka; klik foto untuk melihat besar.

## App Projects
Klik **Projects** di sidebar membuka tampilan aplikasi layar penuh (routing hash: `#/projects`, `#/projects/<id>`, `#/projects/<id>/<produk>`).
- Semua isi ada di `projects-data.js`: project, dan produk di dalam tiap project. Petunjuk field ada di komentar atas file itu.
- Cover kosong = gradient otomatis dari `c:['#warna1','#warna2']`. Foto: isi `img` (project/produk) dan `gallery` (produk).
- Warna aksen mengikuti 4 mode tema sidebar.
