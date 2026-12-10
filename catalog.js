/* Katalog layanan: kartu + pencarian + popup detail, tampil tepat di atas pemutar musik (#catalog di index.html).
   Data: window.SITE.catalog (array) dan window.SITE.catalogMeta ({eyebrow,title,sub}), dikelola di Owner dashboard, bagian Katalog.
   Kalau data belum ada di situs, dipakai daftar bawaan di bawah (CATALOG_DEFAULT). Daftar ikon juga dipakai pemilih ikon di dashboard. */
(function(){
'use strict';
/* ---------- set ikon (gaya garis 24x24). Dashboard memilih salah satu kunci ini ---------- */
var ICONS={
 layout:['Panel','M3 3h7v9H3zM14 3h7v5h-7zM14 12h7v9h-7zM3 16h7v5H3z'],
 cart:['Keranjang','M6 6h15l-1.5 9h-12zM6 6L5 3H2M9 20.5a.5.5 0 1 0 0 .01M18 20.5a.5.5 0 1 0 0 .01'],
 bot:['Bot','M12 8V4H8M4 8h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2zM2 14h2M20 14h2M15 13v2M9 13v2'],
 users:['Grup','M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75'],
 usercheck:['Akun','M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M16 11l2 2 4-4'],
 key:['Kunci','M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.78 7.78 5.5 5.5 0 0 1 7.78-7.78zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4'],
 badge:['Lisensi','M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76zM9 12l2 2 4-4'],
 calclock:['Kedaluwarsa','M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5M16 2v4M8 2v4M3 10h5M17.5 17.5L16 16.3V14M22 16a6 6 0 1 1-12 0 6 6 0 0 1 12 0z'],
 card:['Pembayaran','M3 5h18a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM1 10h22'],
 tag:['Harga','M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82zM7 7h.01'],
 chat:['Chat','M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z'],
 globe:['Domain','M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z'],
 star:['Bintang','M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z'],
 headset:['Bantuan','M3 14v-2a9 9 0 0 1 18 0v2M21 19a2 2 0 0 1-2 2h-1v-6h3zM3 19a2 2 0 0 0 2 2h1v-6H3z'],
 store:['Toko','M3 9l1.5-5h15L21 9M3 9v11h18V9M3 9h18M9 20v-6h6v6'],
 share:['Bagikan','M18 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM18 22a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM8.6 13.5l6.8 4M15.4 6.5l-6.8 4'],
 table:['Tabel','M3 3h18v18H3zM3 9h18M3 15h18M9 3v18'],
 link:['Kemitraan','M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71'],
 settings:['Pengaturan','M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z'],
 history:['Riwayat','M3 3v5h5M3.05 13A9 9 0 1 0 6 5.3L3 8M12 7v5l4 2'],
 terminal:['Terminal','M4 17l6-6-6-6M12 19h8'],
 download:['Unduh','M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3'],
 refresh:['Perpanjang','M23 4v6h-6M1 20v-6h6M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15'],
 zap:['Kilat','M13 2L3 14h9l-1 8 10-12h-9z'],
 package:['Paket','M16.5 9.4L7.5 4.21M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16zM3.27 6.96L12 12.01l8.73-5.05M12 22.08V12'],
 gem:['Permata','M6 3h12l4 6-10 13L2 9zM11 3L8 9l4 13 4-13-3-6M2 9h20'],
 rocket:['Roket','M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09zM12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2zM9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5'],
 crown:['Mahkota','M2 20h20M4 20L2 6l6 5 4-7 4 7 6-5-2 14'],
 trophy:['Piala','M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3'],
 building:['Perusahaan','M4 21V3h10v18M14 9h6v12M8 7h2M8 11h2M8 15h2M4 21h16'],
 infinity:['Selamanya','M18.178 8c5.096 0 5.096 8 0 8-5.095 0-7.133-8-12.739-8-4.585 0-4.585 8 0 8 5.606 0 7.644-8 12.74-8z'],
 shield:['Keamanan','M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z'],
 lock:['Gembok','M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4'],
 bell:['Notifikasi','M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0'],
 mail:['Email','M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM22 6l-10 7L2 6'],
 phone:['Telepon','M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z'],
 smartphone:['Ponsel','M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM12 18h.01'],
 code:['Kode','M16 18l6-6-6-6M8 6l-6 6 6 6'],
 chart:['Grafik','M18 20V10M12 20V4M6 20v-6'],
 database:['Database','M12 8c4.97 0 9-1.34 9-3s-4.03-3-9-3-9 1.34-9 3 4.03 3 9 3zM21 12c0 1.66-4 3-9 3s-9-1.34-9-3M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5'],
 layers:['Lapisan','M12 2L2 7l10 5 10-5zM2 17l10 5 10-5M2 12l10 5 10-5'],
 wallet:['Dompet','M20 12V8H6a2 2 0 0 1-2-2c0-1.1.9-2 2-2h12v4M4 6v12c0 1.1.9 2 2 2h14v-4M18 12a2 2 0 0 0 0 4h4v-4z'],
 gift:['Hadiah','M20 12v10H4V12M2 7h20v5H2zM12 22V7M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7zM12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z'],
 heart:['Favorit','M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z'],
 clock:['Waktu','M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 6v6l4 2'],
 check:['Selesai','M22 11.08V12a10 10 0 1 1-5.93-9.14M22 4L12 14.01l-3-3'],
 search:['Cari','M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.35-4.35'],
 help:['Bantuan FAQ','M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3M12 17h.01'],
 sparkles:['Umum','M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9zM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z']
};
var UI={chev:['Panah','M9 18l6-6-6-6'],x:['Tutup','M18 6L6 18M6 6l12 12']};
function svg(k,s){var i=ICONS[k]||UI[k]||ICONS.sparkles;return '<svg width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+i[1]+'"/></svg>'}

/* ---------- data bawaan (dipakai kalau situs belum punya data katalog) ---------- */
function mk(t,cat,icon,d){return {t:t,cat:cat,icon:icon,d:d,long:'',price:'',badge:'',link:'',btn:''}}
var L='Layanan',P='Paket';
var DEFAULT=[
 mk('PANEL PRODYTICAL',L,'layout','Dashboard terpusat untuk mengelola layanan, lisensi, dan order dalam satu tempat.'),
 mk('BUY PACKAGE',L,'cart','Pilih dan beli paket bot sesuai kebutuhan kamu.'),
 mk('BOT UNTUK GROUP',L,'users','Bot otomatis untuk membantu mengelola dan menjalankan grup.'),
 mk('ACCOUNT STATUS',L,'usercheck','Lihat status akun dan masa aktif layanan kamu.'),
 mk('ACTIVATE LICENSE',L,'key','Aktifkan lisensi setelah pembelian dengan cepat.'),
 mk('MY LICENSE',L,'badge','Daftar semua lisensi yang kamu miliki.'),
 mk('CHECK EXPIRED',L,'calclock','Cek tanggal kedaluwarsa lisensi kapan saja.'),
 mk('PAYMENT METHOD BOT',L,'card','Metode pembayaran yang tersedia untuk order bot.'),
 mk('PRICE LIST BOT',L,'tag','Daftar harga lengkap untuk semua paket bot.'),
 mk('BOT CHECKER WHATSAPP',L,'chat','Bot untuk mengecek nomor WhatsApp secara otomatis.'),
 mk('PANEL BOT CEKDOMAIN',L,'globe','Panel bot untuk mengecek domain dengan praktis.'),
 mk('BEST SELLER',L,'star','Layanan dan paket yang paling banyak diminati.'),
 mk('SUPPORT CENTER',L,'headset','Bantuan dan dukungan kalau kamu mengalami kendala.'),
 mk('RESELLER PROGRAM',L,'store','Program untuk kamu yang ingin menjual ulang layanan.'),
 mk('AFFILIATE SYSTEM',L,'share','Dapatkan komisi dari setiap referral yang berhasil.'),
 mk('RECAP SHEET BOT',L,'table','Bot rekap data otomatis ke spreadsheet.'),
 mk('PARTNER PROGRAM',L,'link','Program kemitraan untuk berkembang bersama.'),
 mk('ACCOUNT SETTINGS',L,'settings','Atur profil dan preferensi akun kamu.'),
 mk('PANEL ORDER HISTORY',L,'history','Riwayat semua order dalam satu halaman.'),
 mk('USER BOT',L,'bot','Userbot untuk membantu otomatisasi akun pribadi.'),
 mk('DOWNLOAD UBOT',L,'download','Unduh userbot versi terbaru.'),
 mk('RENEW LICENSE',L,'refresh','Perpanjang lisensi sebelum masa aktif habis.'),
 mk('PLAN LITE',P,'zap','Paket paling ringan untuk mulai mencoba.'),
 mk('PLAN BASIC',P,'package','Fitur dasar untuk kebutuhan sehari-hari.'),
 mk('PLAN PREMIUM',P,'gem','Fitur lebih lengkap untuk penggunaan rutin.'),
 mk('PLAN PRO',P,'rocket','Untuk kamu yang butuh performa dan fitur lanjutan.'),
 mk('PLAN VIP',P,'crown','Layanan prioritas dengan fitur eksklusif.'),
 mk('PLAN ULTIMATE',P,'trophy','Semua fitur terbuka tanpa batasan berarti.'),
 mk('PLAN ENTERPRISE',P,'building','Solusi untuk tim dan bisnis dengan kebutuhan khusus.'),
 mk('LIFETIME ACCESS',P,'infinity','Sekali bayar, akses selamanya.')
];
var DMETA={eyebrow:'WHAT I BUILD',title:'Katalog Layanan',sub:'Panel, bot, dan paket yang bisa saya buat. Cari atau klik salah satu untuk melihat detailnya.'};
window.CATALOG_ICONS=ICONS;window.CATALOG_DEFAULT=DEFAULT;window.CATALOG_META_DEFAULT=DMETA;

/* ---------- tampilan ---------- */
var root=document.getElementById('catalog');if(!root)return;
var S=window.SITE||{},raw=Array.isArray(S.catalog)?S.catalog:DEFAULT,M=S.catalogMeta&&typeof S.catalogMeta==='object'?S.catalogMeta:{};
function str(v){return v==null?'':String(v).trim()}
var items=raw.filter(function(x){return x&&typeof x==='object'&&str(x.t)}).map(function(x,i){var o={t:str(x.t),cat:str(x.cat)||'Lainnya',icon:ICONS[x.icon]?x.icon:'sparkles',d:str(x.d),long:str(x.long),price:str(x.price),badge:str(x.badge),link:str(x.link),btn:str(x.btn)};
 o.hay=(o.t+' '+o.cat+' '+o.d+' '+o.long+' '+o.badge+' '+o.price).toLowerCase();return o});
if(!items.length){root.hidden=true;return}
function meta(k){return str(M[k])||DMETA[k]}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function rx(s){return s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}
/* Kategori bernama Populer atau Free/Gratis otomatis diurutkan paling atas pada tombol kategori. */
function rk(s){s=str(s).toLowerCase();return /^(populer|popular|terpopuler|terlaris|best ?seller)$/.test(s)?0:/^(free|gratis)$/.test(s)?1:2}
function bt(b){var s=str(b).toLowerCase();return /^(populer|popular|terpopuler|terlaris|best ?seller)$/.test(s)?'hot':/^(free|gratis)$/.test(s)?'free':/^(baru|new)$/.test(s)?'new':'tag'}
/* Prioritas label: Populer, Free/Gratis, Baru, label lain, lalu item tanpa label. Item berlabel (badge) otomatis tampil paling atas di bagian Unggulan. */
function lp(x){if(!x.badge)return 9;var k=bt(x.badge);return k==='hot'?0:k==='free'?1:k==='new'?2:3}
var cats=[];items.forEach(function(x,i){x.o=i;var c=rk(x.cat);x.rk=Math.min(c<2?c:9,lp(x));if(cats.indexOf(x.cat)<0)cats.push(x.cat)});
var cats0=cats.slice();cats.sort(function(a,b){return rk(a)-rk(b)||cats0.indexOf(a)-cats0.indexOf(b)});
items.sort(function(a,b){return a.rk-b.rk||a.o-b.o});
root.innerHTML='<div class="cat-h"><span class="cat-ey">'+esc(meta('eyebrow'))+'</span><h3>'+esc(meta('title'))+'</h3><p>'+esc(meta('sub'))+'</p></div>'+
 '<div class="cat-bar"><label class="cat-s">'+svg('search',20)+'<input id="catQ" type="search" placeholder="Cari panel, bot, atau paket..." autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Cari di katalog"><kbd aria-hidden="true">/</kbd><button type="button" class="cat-x" aria-label="Hapus pencarian" hidden>&times;</button></label><div class="cat-chips" role="group" aria-label="Filter kategori"></div></div>'+
 '<div class="cat-n" aria-live="polite"></div><div class="cat-w"></div>';
root.hidden=false;
var q=root.querySelector('#catQ'),clr=root.querySelector('.cat-x'),chips=root.querySelector('.cat-chips'),cnt=root.querySelector('.cat-n'),grid=root.querySelector('.cat-w');
var act='',terms=[],view=[];
function hl(s){if(!terms.length)return esc(s);var re=new RegExp('('+terms.map(rx).join('|')+')','ig');return s.split(re).map(function(p,i){return i%2?'<mark>'+esc(p)+'</mark>':esc(p)}).join('')}
function drawChips(){var n={};items.forEach(function(x){n[x.cat]=(n[x.cat]||0)+1});
 chips.innerHTML=cats.length<2?'':[''].concat(cats).map(function(c){var on=c===act;return '<button type="button" class="cat-chip'+(on?' on':'')+'" data-c="'+esc(c)+'" aria-pressed="'+on+'">'+(c?esc(c):'Semua')+' <em>'+(c?n[c]:items.length)+'</em></button>'}).join('')}
function cardH(x,i,o){o=o||{};
 return '<button type="button" class="cat-c'+(o.f?' ft':'')+'" data-i="'+i+'" style="--i:'+Math.min(i,14)+'"><span class="cat-top"><span class="cat-ic">'+svg(x.icon,20)+'</span>'+(x.badge?'<em class="cat-bd '+bt(x.badge)+'">'+esc(x.badge)+'</em>':'')+'</span>'+
  '<span class="cat-tx">'+(o.c?'<small class="cat-k">'+esc(x.cat)+'</small>':'')+'<b>'+hl(x.t)+'</b>'+(x.d?'<small class="cat-d">'+hl(x.d)+'</small>':'')+'</span>'+
  '<span class="cat-ft">'+(x.price?'<span class="cat-pc">'+esc(x.price)+'</span>':'<span class="cat-ct">Lihat detail</span>')+'<span class="cat-go" aria-hidden="true">'+svg('chev',16)+'</span></span></button>'}
function draw(){
 var qs=q.value.trim().toLowerCase();terms=qs?qs.split(/\s+/).sort(function(a,b){return b.length-a.length}):[];
 clr.hidden=!q.value;
 var res=items.filter(function(x){return (!act||x.cat===act)&&terms.every(function(t){return x.hay.indexOf(t)>-1})}),html='',n=0;view=[];
 cnt.textContent=(terms.length||act)?(res.length?res.length+' dari '+items.length+' item':''):items.length+' item';
 if(!res.length){grid.innerHTML='<div class="cat-e">'+svg('search',34)+'<b>Tidak ada hasil'+(qs?' untuk &ldquo;'+esc(q.value.trim())+'&rdquo;':'')+'</b><span>Coba kata kunci lain atau pilih kategori berbeda.</span><button type="button" class="cat-rs">Reset pencarian</button></div>';return}
 if(!act&&!terms.length){
  /* Semua: Unggulan (item berbadge, otomatis paling atas) lalu grup per kategori */
  var F=res.filter(function(x){return x.badge}).slice(0,6),useF=F.length>=2;
  if(useF)html+='<div class="cat-sec"><div class="cat-sh"><span class="cat-st">'+svg('star',16)+'</span><h4>Unggulan</h4></div><div class="cat-g cat-gf">'+F.map(function(x){view.push(x);return cardH(x,n++,{f:1,c:1})}).join('')+'</div></div>';
  cats.forEach(function(c){var L=res.filter(function(x){return x.cat===c&&!(useF&&F.indexOf(x)>-1)});if(!L.length)return;
   html+='<div class="cat-sec">'+(cats.length>1?'<div class="cat-sh"><h4>'+esc(c)+'</h4></div>':'')+'<div class="cat-g">'+L.map(function(x){view.push(x);return cardH(x,n++)}).join('')+'</div></div>'})
 }else html='<div class="cat-g">'+res.map(function(x){view.push(x);return cardH(x,n++,{c:1})}).join('')+'</div>';
 grid.innerHTML=html}
function reset(){q.value='';act='';drawChips();draw()}
q.addEventListener('input',draw);
q.addEventListener('keydown',function(e){if(e.key==='Escape'){if(q.value){q.value='';draw()}else q.blur()}});
clr.addEventListener('click',function(){q.value='';draw();q.focus()});
chips.addEventListener('click',function(e){var b=e.target.closest('.cat-chip');if(!b)return;act=b.dataset.c;drawChips();draw()});
grid.addEventListener('click',function(e){if(e.target.closest('.cat-rs')){reset();q.focus();return}var b=e.target.closest('.cat-c');if(b)openM(+b.dataset.i,b)});
document.addEventListener('keydown',function(e){if(e.key!=='/'||e.ctrlKey||e.metaKey||e.altKey||mOpen)return;var t=e.target,tn=t&&t.tagName;if(tn==='INPUT'||tn==='TEXTAREA'||tn==='SELECT'||(t&&t.isContentEditable))return;if(document.getElementById('own'))return;e.preventDefault();q.scrollIntoView({block:'center',behavior:'smooth'});q.focus({preventScroll:true})});

/* ---------- popup detail ---------- */
var m=document.createElement('div');m.className='cat-m';m.hidden=true;
m.innerHTML='<div class="cat-bk" data-x></div><div class="cat-p" role="dialog" aria-modal="true" aria-labelledby="catMT" tabindex="-1"><button type="button" class="cat-px" data-x aria-label="Tutup">'+svg('x',18)+'</button>'+
 '<div class="cat-ph"><span class="cat-ic big"></span><div><span class="cat-pill"></span><h4 id="catMT"></h4></div></div><p class="cat-pd"></p><div class="cat-pl"></div>'+
 '<div class="cat-pf"><div class="cat-pr" hidden><small>Harga</small><b></b></div><a class="btn cat-cta" href="#contact"></a></div>'+
 '<div class="cat-pn"><button type="button" data-n="-1">&lsaquo; Sebelumnya</button><span></span><button type="button" data-n="1">Berikutnya &rsaquo;</button></div></div>';
document.body.appendChild(m);
var P_=m.querySelector('.cat-p'),mOpen=false,cur=0,from=null,tm=0;
function safe(u){return /^(https?:\/\/|mailto:|tel:|#)/i.test(u)?u:''}
function fill(i){var x=view[i];if(!x)return;cur=i;
 m.querySelector('.cat-ic.big').innerHTML=svg(x.icon,26);
 m.querySelector('.cat-pill').innerHTML=esc(x.cat)+(x.badge?' <em class="cat-bd '+bt(x.badge)+'">'+esc(x.badge)+'</em>':'');
 m.querySelector('#catMT').textContent=x.t;
 m.querySelector('.cat-pd').textContent=x.d;m.querySelector('.cat-pd').hidden=!x.d;
 m.querySelector('.cat-pl').innerHTML=x.long?x.long.split(/\n{2,}|\r\n\r\n/).map(function(p){return '<p>'+esc(p).replace(/\n/g,'<br>')+'</p>'}).join(''):'';
 var pr=m.querySelector('.cat-pr');pr.hidden=!x.price;pr.querySelector('b').textContent=x.price;
 var a=m.querySelector('.cat-cta'),u=safe(x.link);
 if(u&&u!=='#contact'){a.href=u;a.textContent=x.btn||'Pesan sekarang';if(/^https?:/i.test(u)){a.target='_blank';a.rel='noopener noreferrer'}else{a.removeAttribute('target');a.removeAttribute('rel')}}
 else{a.href='#contact';a.removeAttribute('target');a.removeAttribute('rel');a.textContent=x.btn||'Hubungi saya'}
 m.querySelector('.cat-pn span').textContent=(i+1)+' / '+view.length;
 var nb=m.querySelectorAll('.cat-pn button');nb[0].disabled=i===0;nb[1].disabled=i===view.length-1;
 P_.scrollTop=0}
function openM(i,el){if(!view[i])return;clearTimeout(tm);from=el||null;fill(i);
 var vw=innerWidth,vh=innerHeight,dx=0,dy=0;if(el){var r=el.getBoundingClientRect();dx=r.left+r.width/2-vw/2;dy=r.top+r.height/2-vh/2}
 P_.style.setProperty('--dx',Math.round(dx)+'px');P_.style.setProperty('--dy',Math.round(dy)+'px');
 var sb=innerWidth-document.documentElement.clientWidth;if(sb>0)document.documentElement.style.paddingRight=sb+'px';
 document.documentElement.classList.add('cat-lock');m.classList.remove('out');m.hidden=false;mOpen=true;
 requestAnimationFrame(function(){P_.focus({preventScroll:true})})}
function closeM(){if(!mOpen)return;mOpen=false;m.classList.add('out');
 tm=setTimeout(function(){m.hidden=true;m.classList.remove('out');document.documentElement.classList.remove('cat-lock');document.documentElement.style.paddingRight='';if(from&&document.contains(from))from.focus({preventScroll:true})},210)}
m.addEventListener('click',function(e){if(e.target.closest('[data-x]')){closeM();return}var n=e.target.closest('[data-n]');if(n){fill(Math.max(0,Math.min(view.length-1,cur+(+n.dataset.n))));return}if(e.target.closest('.cat-cta')&&m.querySelector('.cat-cta').getAttribute('href')==='#contact')closeM()});
document.addEventListener('keydown',function(e){if(!mOpen)return;
 if(e.key==='Escape'){e.preventDefault();closeM();return}
 if(e.key==='ArrowRight'&&cur<view.length-1){fill(cur+1);return}
 if(e.key==='ArrowLeft'&&cur>0){fill(cur-1);return}
 if(e.key==='Tab'){var f=[].slice.call(m.querySelectorAll('button:not([disabled]),a[href]')).filter(function(n){return n.offsetParent!==null});if(!f.length)return;var a=f[0],b=f[f.length-1];
  if(e.shiftKey&&(document.activeElement===a||document.activeElement===P_)){e.preventDefault();b.focus()}else if(!e.shiftKey&&document.activeElement===b){e.preventDefault();a.focus()}}});
drawChips();draw();
})();
