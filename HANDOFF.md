# HANDOFF: rencana migrasi dashboard owner ke Supabase

Dibuat: 2026-12-08. Untuk AI agent / developer yang melanjutkan pekerjaan ini. Baca semua sebelum mengubah kode.

## Konteks
- Repo: https://github.com/Tazfasyarif/tazfasyarif.github.io (situs statis HTML/CSS/JS di GitHub Pages, branch `main`).
- Semua konten ada di `site-data.js` (`window.SITE`). Dashboard owner di `#/owner` (`owner.js`, `owner.css`, `owner-config.js`).
- Saat ini tombol Publish di dashboard = commit ke repo lewat GitHub API (token GitHub di browser). Masalah: lambat (commit + rebuild Pages + cache), sering error, dan login pakai token GitHub kurang aman.
- Bug cache: `index.html` memuat `site-data.js?v=2` dan versinya tidak pernah naik, jadi perubahan dari dashboard bisa tidak tampil sampai hard refresh.

## Tujuan akhir
Dashboard owner seperti panel web app profesional: owner edit semua bagian situs, hasil langsung tampil tanpa rebuild. Situs membaca data dari database saat dibuka. Semua layanan harus gratis.

## Keputusan dari pemilik (sudah final)
1. Pakai **Supabase** (database + Auth) sebagai arah migrasi.
2. Kerjakan **tahap login dulu**.
3. **JANGAN ubah sistem komentar** (`comments.js`, `firebase-rules.json`, Firebase Realtime Database). Tetap Firebase seperti sekarang, jalan dan tidak perlu disentuh.

## Belum diputuskan
- Tempat file foto dan musik: Supabase Storage (gratis 1 GB, egress 5 GB/bulan) atau Cloudflare R2 (gratis 10 GB, egress gratis). Usulan: R2 untuk musik karena traffic-nya berat. Tanyakan pemilik sebelum memulai.
- Hosting situs: tetap GitHub Pages atau pindah ke Cloudflare Pages.

## Status tahap
| Tahap | Isi | Status |
|---|---|---|
| 1-7 | Data terpusat, login token GitHub, mesin Publish, editor teks, foto, musik, projects/produk | Selesai (versi GitHub-commit) |
| 8a | **Login owner via Supabase Auth (email + sandi)** | **Kode selesai (2026-12-08), menunggu tes pemilik di browser live** |
| 8b | Simpan data situs ke tabel Supabase `site_content`, situs membaca dari DB saat dibuka | **Kode selesai (2026-12-08), menunggu tes pemilik di browser live** |
| 8c | Upload foto/musik ke storage (Supabase atau R2), ganti mesin Publish | Belum |
| 8d | Aturan akses (RLS) agar hanya owner yang bisa menulis, hapus ketergantungan token GitHub | Belum |
| - | Komentar Firebase | Selesai, jangan diubah |

## Hasil tahap 8a (login), sudah dikodekan
- Project Supabase: https://yyexlediwsjahflbifwm.supabase.co (kunci publishable ada di `owner-config.js`, memang publik).
- `owner.js` v7: gerbang login 2 langkah. Langkah 1 email + sandi lewat Supabase Auth REST (`/auth/v1/token`, tanpa SDK, header `apikey`). Langkah 2 token GitHub (mesin Publish lama tetap jalan). Sesi dipulihkan dari refresh token di sessionStorage (`own-sb`), logout/kunci menghapusnya.
- Diuji di jsdom dengan fetch palsu (sandi salah, login sukses, pemulihan sesi saat reload). BELUM diuji ke server Supabase asli karena sandbox tidak bisa mengaksesnya.
- `comments.js` dan `firebase-rules.json` tidak diubah.
- Pastikan di Supabase: user owner dibuat dengan Auto Confirm User, dan "Allow new users to sign up" dimatikan. Kalau pendaftaran masih terbuka, orang lain bisa membuat akun dan melewati gerbang (Publish tetap butuh token GitHub, tapi gerbang jadi tidak berarti).

## Hasil tahap 8b (data ke database), sudah dikodekan
- `site-loader.js` (baru): saat situs dibuka, ambil baris dari tabel `site_content` lewat REST (hanya kunci publishable, policy "baca publik"), pasang ke `window.SITE`, lalu jalankan script situs berurutan. Timeout 3,5 detik. Kalau DB gagal atau kosong, otomatis pakai `site-data.js` (cadangan). `index.html` sekarang hanya memuat `owner-config.js` dan `site-loader.js`; daftar script dan versinya ada di `site-loader.js` (array `JS`). Ini sekaligus menutup bug cache `site-data.js?v=2`.
- `owner.js` v8: setelah login, data dibaca dari DB (sumber utama). Tabel kosong = data yang tampil disalin otomatis sebagai isi awal. Publish: simpan ke DB dulu (langsung tayang, tanpa build), lalu salinan cadangan `site-data.js` + pembersihan file yatim tetap di-commit ke GitHub (kalau gagal hanya peringatan). Konflik dicek dengan membandingkan isi DB (urutan key diabaikan, karena jsonb mengurutkan ulang). RLS yang menolak diam-diam (0 baris berubah) terdeteksi. Token login otomatis di-refresh kalau kedaluwarsa.
- Kolom dideteksi otomatis saat baca (kolom yang berisi objek situs). Skema yang diasumsikan untuk seed: `id text 'main'`, `data jsonb`, `updated_at`. Lihat `supabase-setup.sql`.
- Diuji: loader di jsdom (DB ok, DB gagal, DB kosong) dan logika DB dengan fetch palsu (baca, tulis, konflik, RLS, seed, kolom `content`, string JSON). BELUM diuji ke Supabase asli (sandbox tidak bisa mengakses). Alur Publish end-to-end di UI belum diuji di browser.
- Masih dipakai: token GitHub untuk upload foto/musik dan salinan cadangan (dihapus di 8c-8d). Komentar Firebase tidak disentuh.

## Rencana tahap 8a (versi awal, untuk referensi)
1. Pemilik membuat project Supabase (region Singapore), membuat 1 user owner (Auto Confirm), dan mematikan pendaftaran publik ("Allow new users to sign up").
2. Pemilik mengirim **Project URL** dan **anon/publishable key**. Jangan pernah menerima atau memakai `service_role`/secret key di kode frontend.
3. Isi `owner-config.js`, kolom `supabase: { url, anonKey }` (file ini PUBLIK, key anon memang boleh publik asal RLS aktif).
4. Di `owner.js`: tambah layar login email + sandi memakai `supabase-js` (UMD, versi dipin, dari cdn.jsdelivr.net atau cdnjs). Sesi disimpan oleh supabase-js, ada tombol keluar, kunci otomatis mengikuti `idleMinutes`.
5. Selama transisi, mesin Publish lama (GitHub commit) boleh tetap jalan di belakang login baru. Jangan hapus sebelum 8b-8c selesai dan dites.
6. Naikkan `?v=` untuk file yang diubah di `index.html` (owner.js, owner-config.js) dan pertimbangkan cache-bust otomatis untuk `site-data.js`.

## Temuan yang masih terbuka
- `site-data.js`: TikTok `"u": "attayourtata"` bukan URL (seharusnya `https://www.tiktok.com/@attayourtata`), handle `"h"` tampak tertukar.
- Bio, lagu 2-5, link LinkedIn/Instagram/GitHub, dan `cv` masih placeholder.
- Verifikasi tampilan live belum pernah dilakukan dari sisi agent (sandbox tidak bisa membuka tazfasyarif.github.io dan firebasedatabase.app). Minta pemilik tes di browser.

## Aturan keamanan
- Token GitHub pernah ditempel di chat (lagi pada 2026-12-08). Pemilik harus revoke dan membuat yang baru (fine-grained, hanya Contents read/write ke repo ini). Jangan simpan token, sandi, atau secret key di file apa pun.
- Kunci yang boleh di frontend: Supabase URL + anon/publishable key saja.
