# HANDOFF: Portofolio tazfasyarif.github.io

Dokumen serah-terima untuk AI atau developer lain. Baca ini dulu sebelum mengubah apa pun.
**Jangan taruh token, sandi, atau secret key di file ini maupun di repo (repo ini publik).**

## 1. Ringkasan
- Situs portofolio statis (HTML, CSS, JS murni, tanpa build step) di GitHub Pages: https://tazfasyarif.github.io
- Repo: `Tazfasyarif/tazfasyarif.github.io`, branch `main` (push ke `main` = langsung deploy, jeda sekitar 1 menit).
- Pemilik: Shiren (Indonesia). Bahasa komunikasi: Indonesia santai.

## 2. Arsitektur singkat
| Bagian | Teknologi | Catatan |
|---|---|---|
| Hosting | GitHub Pages | Statis, tanpa server. |
| Konten situs | Supabase tabel `site_content` | Dibaca saat situs dibuka lewat `site-loader.js`. Cadangan: `site-data.js` (`window.SITE`). |
| Foto dan lagu upload | Supabase Storage bucket publik `media` | File lama di `img/` dan `music/` masih dipakai. |
| Komentar | Firebase Realtime Database (REST, `comments.js`) | Aturan keamanan di Firebase Console. |
| Dashboard admin | `#/owner` (`owner.js`, `owner-config.js`) | Login email + sandi Supabase. Hak tulis dijaga RLS. |
| UI | React 18 UMD dari cdnjs (dipakai `sidebar.js`) | Tanpa bundler. |

## 3. Urutan muat script (`site-loader.js`)
`projects-data.js` -> `site-data.js` (hanya jika DB gagal) -> `script.js` -> `comments.js` -> `sidebar.js` -> `music.js` -> `skills.js` -> `app.js` -> `owner.js` -> `water.js`

Perhatikan: `sidebar.js` dimuat **sebelum** `music.js`. Sidebar harus menunggu `window.MPX` (lihat bagian 5).

## 4. ATURAN CACHE (sering bikin "perubahan tidak muncul")
Setiap mengubah file, naikkan versi query-nya di tempat yang memanggilnya:
- `style.css`, `sidebar.css`, `music.css`, dst: naikkan `?v=` di `index.html`.
- `sidebar.js`, `music.js`, `script.js`, dst: naikkan `?v=` di array `JS` dalam `site-loader.js`.
- **Jika `site-loader.js` berubah, naikkan juga `site-loader.js?v=` di `index.html`.** Kalau lupa, browser tetap memakai loader lama yang menunjuk ke versi lama.
- Versi saat dokumen ini ditulis: `site-loader.js?v=7`, `sidebar.js?v=12`, `music.js?v=5`, `sidebar.css?v=7`.

## 5. Sidebar dan widget musik
- `sidebar.js`: sidebar React (menu, tema, pencarian, widget musik mini, tombol Warna/CV/Bagikan/Atur, Login Admin).
- Tema ada 4: `aurora`, `emerald`, `sunset`, `violet` (disimpan di `localStorage` `gs-theme`). CSS memakai variabel `--ac`, `--ac2`, `--ar` per `data-gs`.
- Kelas CSS React diberi awalan `gs-` otomatis oleh helper `h()`. Jadi di JS tulis `mini`, di CSS tulis `.gs-mini`.
- `music.js`: pemutar utama (bagian About) + API global `window.MPX`:
  `info()` (title, artist, cover, playing, ready, progress, cur, dur), `toggle()`, `next()`, `prev()`, `seek(0..1)`, `canAirplay`, `airplay()`.
  Event `mp-change` dikirim ke `document` tiap status berubah.
- Widget mini (`Mini` di `sidebar.js`) selalu menampilkan lagu aktif, musik baru jalan setelah diklik, posisinya tepat di atas Login Admin, warnanya ikut tema.
- Lagu hanya yang punya `src`. Lagu placeholder tanpa file audio diabaikan kalau ada lagu lain yang punya `src`.

## 6. Cara kerja dan push
- Clone, edit, lalu `git push origin HEAD:main`.
- Repo besar/shallow: pakai `git -c push.negotiate=true push origin HEAD:main`.
- Tes lokal cepat: `python3 -m http.server 8123` di root repo. Catatan: server ini tidak mendukung Range, jadi seek audio tidak bisa dites di sana.
- Tanpa akses Supabase/Firebase, situs jatuh ke `site-data.js` dan tetap jalan.

## 7. Rencana berikutnya (belum dikerjakan)
Urutan yang disarankan, dari paling mudah:

### A. Harga live ala TradingView (tanpa server)
1. **Widget resmi TradingView** (gratis, tanpa API key): Ticker Tape (pita harga berjalan), Advanced Chart, Market Overview, Mini Chart. Cukup tempel `<script>` embed di `index.html` atau di section baru. Cocok untuk tampilan "mirip TradingView" karena memang TradingView.
2. **Kripto realtime tanpa key**: WebSocket publik Binance (`wss://stream.binance.com:9443/ws/btcusdt@trade`), bisa dipanggil langsung dari browser. Alternatif REST: CoinGecko.
3. **Chart buatan sendiri**: pustaka `lightweight-charts` (TradingView, open source) + data dari WebSocket di atas.

### B. Saham, forex, emas (perlu API key)
Penyedia seperti Twelve Data, Finnhub, atau Alpha Vantage memakai API key. **Key tidak boleh ditaruh di JS browser** (siapa pun bisa melihatnya).
Solusi tanpa VPS: proxy serverless gratis di **Cloudflare Workers** (key disimpan sebagai secret Worker, situs memanggil Worker). Alternatif: Supabase Edge Functions (sudah dipakai untuk database).
Cek batas gratis dan syarat realtime di situs penyedia sebelum memilih, karena sering berubah.

### C. Kapan perlu server/VPS
- Perlu menyimpan riwayat harga, alert, bot trading, atau menjalankan proses terus-menerus -> VPS (Shiren sudah punya VPS Linux dengan PM2) atau Worker + Supabase.
- Hanya menampilkan harga -> tidak perlu VPS.

### D. Domain, hosting, produk
- **Domain**: beli `.com` atau `.id`, arahkan ke GitHub Pages lewat file `CNAME` + record DNS. Opsi registrar: Cloudflare Registrar, Niagahoster, Rumahweb, Namecheap. Aktifkan HTTPS di pengaturan Pages.
- **Hosting**: GitHub Pages cukup untuk situs statis. Pindah ke Cloudflare Pages jika butuh Workers/redirect/analytics di satu tempat.
- **Backend ringan**: Cloudflare Workers atau Supabase (database, auth, storage, edge functions).
- **Produk/pembayaran** (bagian Projects/Produk): tautkan ke marketplace atau payment gateway Indonesia (Midtrans, Xendit, atau Trakteer/Saweria untuk donasi). Jangan proses pembayaran langsung di JS klien; pakai halaman checkout dari penyedia.
- **Monitoring**: UptimeRobot atau sejenisnya untuk cek situs dan API.

## 8. Checklist sebelum selesai mengerjakan apa pun
- [ ] Versi cache sudah dinaikkan (bagian 4).
- [ ] Tidak ada secret di file.
- [ ] Dites di lebar 390px dan desktop, di 4 tema.
- [ ] Commit jelas, push ke `main`, tunggu sekitar 1 menit, hard refresh.
- [ ] Perbarui dokumen ini bila arsitektur berubah.
