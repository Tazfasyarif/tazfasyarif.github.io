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
| 3 | Editor daftar simbol di dashboard owner | Belum |
| 4 | Forex, emas spot, saham AS, saham Indonesia | Belum, lihat "Batas data gratis" |
| 5 | Fitur lanjutan (lihat daftar ide) | Belum |

## Yang sudah ada
File baru: `market.js`, `market.css`, `vendor/lightweight-charts.standalone.production.js` (v5.4.0, Apache-2.0) dan lisensinya.
File diubah: `index.html` (kartu `#market` tepat di bawah `.sk-card`, link `market.css`), `site-loader.js` (`market.js?v=1` di daftar `JS`, setelah `skills.js`).

Isi app:
- Header gaya terminal, jam WIB, indikator status: Live, Menyambung ulang, Jeda, Offline.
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
**Tahap 3: editor simbol di dashboard owner**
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
