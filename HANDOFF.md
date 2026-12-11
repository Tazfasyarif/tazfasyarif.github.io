# HANDOFF: Market Monitor (web app pasar real-time di bawah grafik Hard Skill)

Diperbarui: 2026-12-10. Baca semua sebelum mengubah kode.

## Keputusan pemilik
- Bentuknya **web app buatan sendiri**, bukan widget TradingView. Tampilan profesional, ikut tema situs.
- Harus gratis dan sebisa mungkin real-time tanpa delay.
- Sistem komentar (`comments.js`, Firebase) tidak boleh diubah.

## Status
| Tahap | Isi | Status |
|---|---|---|
| 1 | Kerangka app: kartu, watchlist, chart, timeframe, status koneksi | **Selesai (kode), belum diuji di browser nyata** |
| 2 | Data real-time crypto dari Binance (REST + WebSocket) | **Selesai (kode), belum diuji ke Binance asli** |
| 3 | Editor daftar simbol di dashboard owner | **Selesai (kode, 2026-12-10), diuji di jsdom; belum dicoba pemilik di browser nyata** |
| 4 | Forex, emas spot, saham AS, saham Indonesia | Belum, lihat "Batas data gratis" |
| 5 | Fitur lanjutan (lihat daftar ide) | Belum |

## Tahap 3 dan ikon koin asli (2026-12-10)
- **Ikon koin asli:** 161 SVG di `vendor/coins/<ticker>.svg` (paket `@web3icons/core` 4.0.62, MIT, dikecilkan dengan SVGO, total sekitar 250 KB; lisensi dan catatan merek di `vendor/coins/LICENSE.txt`). `market.js` memakai `<img>` lokal per koin (dimuat malas, hanya yang ada di watchlist) dan jatuh kembali ke badge huruf kalau koinnya tidak punya ikon atau gambar gagal dimuat. `window.MK_COINS` (Set ticker huruf kecil) dibagikan ke dashboard. Tidak ada request ke situs lain. Koin baru yang belum ada di paket (mis. INJ, WIF, BONK, HYPE, TRUMP, ENA) memakai badge huruf; tambah SVG-nya ke `vendor/coins/` lalu tambahkan tickernya ke `COINS` di `market.js`.
- **Editor Market** di dashboard owner (menu Konten, Market; `owner.js` v15): daftar pasar dengan ikon, ubah nama tampil, naik/turun/hapus, kolom "Cek dan tambah" (simbol diperiksa ke `data-api.binance.vision/api/v3/ticker/24hr?symbol=`; 400 berarti tidak ada di Binance), chip tambah cepat, pilihan timeframe awal, tombol kembalikan bawaan. Hanya pasangan USDT, USDC, FDUSD; maksimal 12; nama maksimal 24 karakter; tanpa duplikat. Data disimpan di `market = {symbols:[{s,n}], interval}` dalam `site_content`. Belum diubah = situs memakai daftar bawaan (`MKDEF` di `owner.js` harus tetap sama dengan `DEF` di `market.js`).
- Diuji di jsdom dengan Supabase dan Binance palsu: ikon watchlist dan header, fallback huruf, tambah (valid, tidak ada, Binance tak terjangkau, dobel), chip, urutan, hapus, validasi nama kosong memblokir Publish, Publish menyimpan ke DB, reset. Belum diuji ke Binance asli dari dashboard (CORS endpoint ticker diasumsikan sama dengan yang dipakai market.js).

## Editor Katalog di dashboard owner (2026-12-10)
Daftar Katalog dibuat ringkas: tiap item satu baris lipat (`<details class="o-pj o-cr" data-ok="c<index>">`) berisi ikon, nama, kategori, badge, dan harga. Isi form baru terlihat saat baris dibuka. Dengan 14 item, tinggi halaman turun dari sekitar 14.000 px menjadi sekitar 1.400 px.
- Di `owner.js` (v16): `vCat` menggantikan `vList('catalog')` untuk menu Katalog. Ada kotak cari, chip filter kategori, tombol Buka semua dan Tutup semua, tombol Tambah item di atas daftar, dan kartu "Judul bagian" yang bisa dilipat.
- Status buka disimpan di `O.open` dengan kunci `c<index>` (dan `cmeta`). Saat item digeser atau dihapus, kunci ikut dipindah lewat `cOpenMap`. Filter dan kata cari ada di `CATUI` (hanya di memori) dan hanya menyembunyikan baris, tidak mengubah data. Tombol geser dimatikan saat filter aktif.
- Hapus item katalog meminta konfirmasi (`ask`). Bagian lain (galeri, musik, sertifikat, dst) tetap memakai jalur lama `it-add`, `it-del`, `it-up`, `it-dn`.
- Baris yang punya isian salah diberi tanda "Perlu dicek" walau tertutup, dan Publish otomatis membuka baris itu. Pemilih ikon kini lipat (`.o-icd`) dan menutup sendiri setelah memilih. Urutan field: nama, kategori, badge, harga, teks tombol, ikon, deskripsi, detail, link.
- Gaya ada di akhir `owner.css` (v11), semuanya di bawah `#own`. Data katalog (`catalog`, `catalogMeta`) tidak berubah bentuk.
- Diuji di Chromium (Playwright) dengan Supabase palsu: buka/tutup, ubah judul dan kategori, cari, filter, tambah, hapus, geser, validasi, pilih ikon, dan tampilan HP. Belum dicoba pemilik di browser nyata.

## Redesain tampilan Market (2026-12-11)
Tampilan Market Monitor dibuat ulang bergaya platform trading (acuan TradingView), bukan lagi terminal. Logika data (Binance REST dan WebSocket, reconnect, jeda saat keluar layar, editor simbol di dashboard) tidak diubah.
- `market.css` ditulis ulang: permukaan netral gelap, font mengikuti situs (bukan mono), aksen tetap ikut tema warna lewat `--g1` dan `--g1r`. Candle memakai warna klasik TradingView (`#26a69a` naik, `#ef5350` turun).
- `market.js` (`build`, `paintHead`, `buildChart` diubah): titik terminal dan teks `root@portfolio` dihapus. Header berisi ikon, nama, pasangan, status Live, jam WIB, harga besar, perubahan, dan statistik 24 jam sebaris. Timeframe datar, jenis chart berupa ikon (candle atau area). Watchlist pindah ke kanan di desktop (di HP jadi kartu yang bisa digeser di atas chart).
- **Legenda OHLC** di dalam chart mengikuti crosshair (`legend()`, `cmap`, `lastBar`, `hov`). Margin atas skala harga menyesuaikan tinggi legenda (`fitTop`) supaya candle tidak tertimpa. Crosshair putus-putus, grid hanya garis horizontal.
- Jangan memakai elemen `<section>`, `<header>`, atau `<footer>` untuk bagian baru: `style.css` memberi `section` padding besar dan `footer` latar sendiri, sehingga tata letak rusak. Pakai `<div>`.
- Atribusi TradingView Lightweight Charts tetap tampil. Id dan class yang dipakai dashboard dan skrip lain (`#mkList`, `.mk-r`, `#mkChart`, dst) dipertahankan.
- Diuji di Chromium (Playwright) dengan Binance dan WebSocket tiruan: harga live, crosshair, ganti simbol dan timeframe, area, jeda dan lanjut, HTTP 451 dan coba lagi, empat warna tema, tampilan HP. Belum dicoba pemilik dengan data Binance asli.

## Yang sudah ada
File baru: `market.js`, `market.css`, `vendor/lightweight-charts.standalone.production.js` (v5.4.0, Apache-2.0) dan lisensinya.
File diubah: `index.html` (kartu `#market` tepat di bawah `.sk-card`, link `market.css`), `site-loader.js` (`market.js?v=1` di daftar `JS`, setelah `skills.js`).

Isi app:
- Header (ikon, nama, harga, perubahan 24 jam), jam WIB, indikator status: Live, Menyambung ulang, Jeda, Offline. Gaya terminal sudah diganti (lihat Redesain tampilan Market).
- Watchlist 7 pasar (BTC, ETH, BNB, SOL, XRP, DOGE, PAXG sebagai proxy emas): harga, persen 24 jam, sparkline 24 jam, kedip hijau atau merah saat harga bergerak.
- Panel utama: harga besar, perubahan 24 jam, tertinggi, terendah, volume. Chart candle atau area dengan volume, timeframe 1m, 5m, 15m, 1H, 4H, 1D. Sumbu waktu WIB. Pilihan terakhir tersimpan di localStorage (`mk:v1`).
- Di HP: watchlist menjadi barisan chip yang bisa digeser.
- Opsional: `window.SITE.market = { symbols:[{s:'BTCUSDT',n:'Bitcoin'}], interval:'15m' }` mengganti daftar bawaan (maks 12 simbol, format simbol Binance huruf besar).

Perilaku penting:
- Hemat: pustaka chart dan koneksi hanya dimuat saat kartu mendekati layar (IntersectionObserver, margin 400px). Koneksi ditutup saat kartu keluar layar atau tab disembunyikan, lalu candle yang terlewat diisi ulang saat kembali.
- WebSocket: reconnect dengan backoff eksponensial (maks 30 detik), watchdog menutup koneksi yang diam lebih dari 15 detik, status Offline setelah 6 kali gagal. Ganti simbol atau timeframe memakai SUBSCRIBE/UNSUBSCRIBE di socket yang sama.
- Error jelas: pesan khusus untuk HTTP 451 (diblokir) dan 429 (terlalu banyak request), tombol "Coba lagi".
- Atribusi TradingView Lightweight Charts (logo di chart dan tautan di footer) wajib dipertahankan.

## Batas data gratis (diriset 2026-12-10)
- **Crypto: real-time gratis.** Endpoint khusus data pasar Binance (`data-api.binance.vision`, `data-stream.binance.vision`) tidak butuh API key. Stream kline mendorong update tiap sekitar 1 detik. Satu koneksi WebSocket hanya valid 24 jam, jadi reconnect memang wajib (sudah ditangani).
- **Forex dan emas spot:** tidak ada sumber gratis real-time tanpa key yang diketahui. Widget TradingView menampilkan forex real-time gratis, tapi itu widget (branding TradingView, bukan app sendiri). PAXG di watchlist hanyalah proxy emas.
- **Saham AS:** Finnhub paket gratis punya WebSocket real-time maks 50 simbol dan 60 call per menit, lisensi personal use, butuh API key. Key tidak boleh ada di frontend, wajib lewat proxy (Supabase Edge Function atau Cloudflare Worker) yang menyimpannya sebagai secret.
- **Saham Indonesia:** tidak ada sumber gratis real-time yang diketahui. Jangan menjanjikan real-time.
- Widget TradingView: saham selalu delayed karena aturan bursa. Upgrade akun TradingView tidak mengubahnya.

## Belum terverifikasi (cek dulu, jangan anggap pasti)
- Tidak pernah dijalankan di browser nyata. Sandbox agent tidak bisa mengakses Binance, situs live, atau CDN. Yang diuji hanya logika di jsdom dengan chart, fetch, dan WebSocket palsu (36 skenario lolos: kerangka, muat data, tick live, ganti simbol dan timeframe, putus lalu reconnect, jeda saat keluar layar, error 451, konfigurasi SITE.market). Tampilan visual, performa chart, dan koneksi asli HARUS dites pemilik.
- Binance bisa diblokir di sebagian ISP atau wilayah. Kalau pemilik atau pengunjung melihat "Data belum bisa dimuat", itu kemungkinan penyebabnya. Pertimbangkan sumber cadangan.
- Dukungan CORS REST dari browser ke `data-api.binance.vision` diasumsikan jalan (endpoint ini memang untuk market data). Konfirmasi di Network tab.
- Font mono, warna, dan jarak belum dilihat langsung di empat tema warna situs.

## Rencana tahap berikutnya
**Tahap 3: editor simbol di dashboard owner (SELESAI, lihat di atas; teks di bawah ini rencana awal)**
- Tambah kunci `market: { symbols:[{s,n,c?}], interval }` ke data situs (tabel Supabase `site_content`, baris `id=main`). `market.js` sudah membacanya dari `window.SITE.market`.
- Tambah editor "Market" di `owner.js` mengikuti pola editor Katalog (`catalog.js` + skema `SCH`). Validasi simbol `^[A-Z0-9]{5,20}$`, maks 12, cek ke `exchangeInfo?symbol=` sebelum menyimpan.

**Tahap 4: pasar non-crypto**
- Opsi A: tab "Forex dan Saham" memuat widget TradingView secara lazy (cepat, branding TradingView, saham delayed).
- Opsi B: saham AS lewat Finnhub + proxy (lihat batas data).
- Tanyakan pemilik pasar mana yang benar-benar dibutuhkan sebelum memilih.

**Tahap 5: ide lanjutan** (tanyakan prioritas)
- Harga dalam Rupiah (pasangan USDT/IDR Binance, verifikasi ketersediaan) atau konversi kurs.
- Alert harga di browser, tooltip OHLC di chart, mode layar penuh, indikator sederhana (MA, volume sudah ada).
- Cadangan sumber data bila Binance tidak terjangkau.

## Aturan repo
- Script situs dimuat lewat `site-loader.js` (daftar `JS`). Setiap file yang berubah, naikkan `?v=` di daftar itu. File CSS dinaikkan di `index.html`. Setelah mengubah `site-loader.js`, naikkan `?v=` di `index.html`.
- Data situs ada di Supabase (`site_content`, `id=main`). Baca publik, tulis hanya akun owner (RLS). Dashboard Publish menyimpan ke database tanpa commit GitHub.
- Tidak ada rahasia di repo atau frontend. Hanya kunci publishable Supabase yang boleh publik.
- Perubahan harus aditif. Jangan ubah komentar, musik, katalog, atau logika `skills.js`.
- Sandbox agent tidak bisa mengakses internet luas. Minta pemilik tes di browser (hard refresh) dan kirim screenshot atau pesan error.
- Jangan menaruh token apa pun di chat atau repo.

## Sumber
- Binance data pasar saja: https://developers.binance.com/en/docs/products/spot/faqs/market_data_only
- Binance WebSocket Streams: https://raw.githubusercontent.com/binance/binance-spot-api-docs/master/web-socket-streams.md
- TradingView widget (batas data): https://www.tradingview.com/widget-docs/getting-started/
- Finnhub harga dan batas: https://finnhub.io/pricing
- Lightweight Charts: https://www.tradingview.com/lightweight-charts/
