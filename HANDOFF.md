# HANDOFF untuk AI / kontributor berikutnya

Terakhir diperbarui: 8 Des 2026. Baca file ini dulu sebelum mengubah apa pun.

## Gambaran singkat
Situs portofolio statis (HTML, CSS, JS murni, tanpa build) di GitHub Pages: https://tazfasyarif.github.io
- Data situs dibaca dari tabel Supabase `site_content` saat halaman dibuka (`site-loader.js`). `site-data.js` hanya **cadangan** kalau database tidak terjawab. Perubahan di `site-data.js` TIDAK mengubah situs live selama database terjawab.
- Dashboard pemilik: `#/owner` (`owner.js`). Login email + sandi Supabase. Tombol Publish menyimpan ke database lalu membuat cadangan commit ke GitHub.
- Detail arsitektur: lihat `README.md`.

## Status tahap
| Tahap | Isi | Status |
|---|---|---|
| 1-7 | Data terpusat, dashboard, mesin Publish, editor teks, foto, musik, projects/produk | Selesai |
| 8a-8d | Login Supabase, data di database, upload ke Storage, token GitHub tidak wajib | Selesai di kode, **belum dites penuh di browser** |
| 9 | Pembersihan teks tombol dan file tidak terpakai (bahasa Indonesia seragam) | Selesai (commit ini) |
| 10 | Isi konten asli menggantikan data contoh | **BELUM** (lihat di bawah) |

## Yang BELUM selesai (urut prioritas)
1. **Data contoh masih tampil di situs live** (isi ada di database, bukan di kode). Harus diganti lewat dashboard `#/owner`, lalu Publish:
   - Pengalaman: 9 entri "Nama Perusahaan 1..9" dengan "Kota · Bidang Kerja".
   - Projects: "Contoh Project Lengkap" dan "Nama Project 2..6", beserta produk "Produk Satu/Dua/Tiga", "Nama Produk 2A..6B". Teks, tag, tahun, dan status semuanya contoh.
   - Judul halaman Projects di database masih `Projects`. Ganti jadi `Proyek` (di `site-data.js` sudah diganti, tapi database yang dipakai).
   - Musik: 4 slot "Judul Lagu 2..5" / "Nama Artis" tanpa file audio (sudah otomatis disembunyikan di pemutar, tapi sebaiknya dihapus dari data).
   - Link sosial: LinkedIn dan TikTok masih `#` (otomatis disembunyikan; isi atau hapus).
   - `profile.formEndpoint` kosong: form kontak jatuh ke `mailto:` ke `profile.email`. Kalau mau kirim tanpa membuka aplikasi email, isi endpoint (mis. Formspree).
2. **Tes menyeluruh di browser** untuk tahap 8: login, edit, upload foto/lagu, Publish, hapus file yatim di bucket, tampilan HP.
3. **Keamanan** (di luar repo, dikerjakan pemilik):
   - Cabut dan buat ulang semua token GitHub yang pernah ditempel di chat atau dokumen.
   - Aktifkan 2FA GitHub dan MFA Supabase, matikan sign-ups di Supabase Auth.
   - Cek aturan Firebase Realtime Database untuk komentar (`comments.js`) agar tidak terbuka penuh untuk tulis/hapus.
4. Opsional: `index.html` belum punya meta deskripsi, Open Graph, dan favicon. Tambahkan supaya tampil rapi saat dibagikan.
5. Opsional: `img/foto.png` (450 KB) dan `img/hero.jpg` (270 KB) bisa dikompres lagi.

## Aturan teks UI (jangan dilanggar)
- Seluruh teks tampilan memakai **bahasa Indonesia**: Beranda, Tentang, Keahlian, Portofolio, Kontak; Proyek, Sertifikat, Penghargaan; Lihat CV, Lihat Proyek, Kirim Pesan, Kirim Komentar.
- Tombol tanpa emoji dan tanpa simbol dekoratif (➤, </>). Ikon pakai SVG yang sudah ada.
- Istilah "proyek" (bukan "project") di teks yang dilihat pengunjung. Pengecualian: id/route `#/projects` dan nama field data `projects` tetap, jangan diubah (dipakai link dan database).
- Placeholder yang tampil ke pengunjung memakai kalimat netral ("Gambar belum tersedia"), bukan "menyusul" atau "segera hadir". Fitur yang belum jalan jangan diberi tombol.
- "Publish" di dashboard owner sengaja dipertahankan sebagai istilah tetap.

## Aturan teknis
- Jangan simpan token, sandi, atau `service_role` di repo. `owner-config.js` publik: hanya URL dan kunci `sb_publishable_...`.
- Setelah mengubah file JS/CSS, naikkan angka `?v=` di `index.html` atau `site-loader.js` supaya cache browser ikut segar.
- Jalankan `node --check <file>.js` sebelum commit. Tidak ada build step.
- Komentar kode ditulis singkat dalam bahasa Indonesia.

## Riwayat pembersihan terakhir
- Hapus `sidebar/index.html` (demo mandiri "Glassy Sidebar V10", tidak dirujuk mana pun).
- Hapus tombol "Upload" di sidebar (hanya menampilkan "segera hadir"); grid aksi cepat jadi 3 kolom.
- Hapus elemen `#hnote` ("foto hero menyusul") dan CSS-nya.
- Hapus referensi bawaan `img/contact.jpg` yang filenya tidak ada.
- Seragamkan teks tombol dan label di `index.html`, `script.js`, `sidebar.js`, `app.js`, `owner.js`.
