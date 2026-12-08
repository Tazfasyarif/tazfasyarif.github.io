# Portofolio

Situs statis (HTML, CSS, JS), tanpa server. Jalan di GitHub Pages: https://tazfasyarif.github.io

> Status tahap, pekerjaan yang belum selesai, dan aturan teks UI ada di [`HANDOFF.md`](HANDOFF.md). Baca dulu sebelum mengubah apa pun.

## Sumber data
Konten situs disimpan di tabel Supabase `site_content` dan dibaca saat situs dibuka (`site-loader.js`). **`site-data.js`** (objek `window.SITE`) adalah cadangan yang dipakai kalau database tidak terjawab. Isinya: profil, link, skill, galeri, musik, sertifikat, penghargaan, pendidikan, pengalaman, projects.
- Nilai bawaan di bagian atas `script.js` (objek `D`) dan `projects-data.js` (`APPDATA`) hanya cadangan terakhir kalau data kosong.
- Foto dan lagu yang diunggah lewat dashboard disimpan di Supabase Storage (bucket publik `media`). File lama di folder `img/` dan `music/` tetap dipakai kalau masih dirujuk data.
- Form kontak: isi `profile.formEndpoint` (mis. Formspree) atau `profile.email`.
- Komentar: live lewat Firebase Realtime Database (`comments.js`, REST + streaming, tanpa SDK). Aturan keamanan diatur di Firebase Console. Hapus komentar lewat Console (tab Data).

## App Projects
Klik **Projects** di sidebar membuka tampilan aplikasi layar penuh (routing hash: `#/projects`, `#/projects/<id>`, `#/projects/<id>/<produk>`). Petunjuk field ada di komentar atas `projects-data.js`.

## Mode Owner
Dashboard kelola situs di `#/owner`. Login memakai email + sandi Supabase; hak tulis dijaga oleh RLS di database dan bucket.
- Konfigurasi di `owner-config.js`. File itu **publik**: hanya URL dan kunci publishable Supabase yang boleh ada di sana, jangan pernah `service_role`, token, atau sandi.
- Token GitHub tidak lagi diperlukan untuk login. Kalau mode lama diaktifkan (`requireGithub: true`), pakai fine-grained token yang hanya punya akses Contents read/write ke repo ini.
- Fitur: editor profil dan konten, foto (kompres otomatis), musik, projects dan produk, Publish.

## Keamanan
- Jangan simpan token, sandi, atau secret key di file mana pun di repo ini.
- Aktifkan 2FA di GitHub dan MFA di Supabase, dan matikan sign-ups di Supabase Auth.
