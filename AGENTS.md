# AGENTS: wajib dibaca pertama sebelum mengubah apa pun

Pengingat untuk siapa pun (manusia atau AI agent) yang mengerjakan repo ini. Baca seluruhnya sebelum mengubah file, lalu ikuti aturan commit dan push di bawah pada setiap commit, jangan dilewatkan.

## Identitas commit

Semua commit memakai identitas `Tazfasyarif <tazfasyarif9@gmail.com>` (author dan committer). Atur sebelum commit pertama:

```
git config user.name "Tazfasyarif"
git config user.email "tazfasyarif9@gmail.com"
```

Jangan pakai nama atau email bawaan alat.

## Pesan commit

- Bahasa Indonesia, singkat, menjelaskan perubahan.
- Jangan menambahkan nama agent AI, baris `Co-authored-by`, atau tanda tangan alat apa pun.

## Cara push

1. Periksa identitas commit terakhir:
   ```
   git log -1 --format='%an <%ae> | %cn <%ce>'
   ```
   Kalau yang muncul bukan identitas di atas, perbaiki dengan `git commit --amend --reset-author --no-edit`.
2. Push ke `main`:
   ```
   git push origin HEAD:main
   ```
3. Cek hasilnya dengan `git fetch` lalu `git log origin/main`.

## Keamanan

- Jangan simpan token, password, atau service key di repo, di konfigurasi git, atau di catatan.
- Token GitHub tidak pernah ditulis di repo, termasuk file ini. Kalau butuh push dan belum punya token, minta ke pemilik repo di chat, pakai sementara lewat environment atau URL sekali pakai, jangan ditulis ke `git config`.
- Kode ditulis bersih tanpa komentar (`//`, `/* */`, `#`).
- Dilarang menghapus data atau file sebelum ada cadangan dan verifikasi di situs.

## Kunci lisensi

Rantai segel: `LICENSE` disegel (panjang, SHA-256, SHA-512, checksum cadangan) di `js/license-guard.js`, lalu hash `js/license-guard.js` disegel di `js/site-loader.js` (`GSEAL`). Jangan mengubah `LICENSE` atau `js/license-guard.js` tanpa menjalankan `node tools/license-seal.js`, lalu `node tools/stamp.js`. Jangan menghapus watermark `tazfasyarif.github.io | By Tazfasyarif`, kredit "Design and code by Tazfa Syarif", gerbang `gate()` di `js/site-loader.js`, tag skrip guard di `index.html`, workflow `.github/workflows/license-lock.yml`, atau `.github/CODEOWNERS`. Hook `pre-commit` dan workflow menolak kalau segel tidak cocok. Periksa manual dengan `node tools/license-seal.js --check`.

## Versi aset otomatis

Versi `?v=` di `index.html` dan `js/site-loader.js` diisi otomatis dari hash isi file, jadi tidak perlu dinaikkan manual. Aktifkan sekali di setiap clone:

```
git config core.hooksPath .githooks
```

Setelah itu setiap `git commit` menjalankan `node tools/stamp.js` dan menyertakan hasilnya. Bisa juga dijalankan manual dengan `node tools/stamp.js`. File yang tidak berubah tetap memakai cache browser, file yang berubah langsung diunduh ulang.
