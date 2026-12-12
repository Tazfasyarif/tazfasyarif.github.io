/* Pemuat data situs.
   Saat situs dibuka: ambil data dari tabel Supabase (baca publik, hanya kunci publishable), lalu pasang ke window.SITE
   dan jalankan script situs berurutan. Kalau database tidak terjawab (offline, timeout 3,5 detik, tabel kosong),
   dipakai salinan terakhir yang sukses (localStorage), dan kalau belum ada, site-data.js sebagai cadangan awal. */
(function(){
'use strict';
Array.prototype.forEach.call(document.querySelectorAll('link[data-sl-async]'),function(l){l.media='all'});
var C=window.OWNER_CFG||{},S=C.supabase||{},T=S.table||'site_content',BASE=String(S.url||'').replace(/\/+$/,'');
var IDC=['id','key','slug','name','pk'];
function isSite(o){return !!o&&typeof o==='object'&&!Array.isArray(o)&&!!(o.profile||o.projects||o.skills)}
/* Cari baris yang memuat data situs. Tidak bergantung pada nama kolom: kolom mana pun yang berisi objek situs (atau string JSON-nya) dipakai. */
function pick(rows){
 if(!Array.isArray(rows))return null;
 var list=rows.slice().sort(function(a,b){return (b&&(b.id==='main'||b.key==='main')?1:0)-(a&&(a.id==='main'||a.key==='main')?1:0)});
 for(var i=0;i<list.length;i++){var r=list[i];if(!r||typeof r!=='object')continue;
  var ks=Object.keys(r);
  for(var j=0;j<ks.length;j++){var v=r[ks[j]];
   if(typeof v==='string'&&v.charAt(0)==='{'){try{v=JSON.parse(v)}catch(e){continue}}
   if(isSite(v)){var ic=null;for(var k=0;k<IDC.length;k++){if(IDC[k] in r&&IDC[k]!==ks[j]){ic=IDC[k];break}}
    return {row:r,col:ks[j],data:v,idCol:ic,idVal:ic?r[ic]:null}}}}
 return null}
window.SITEDB={table:T,pick:pick,isSite:isSite};

var CK='sl:last:v1';
function saveSnap(d){try{localStorage.setItem(CK,JSON.stringify(d))}catch(e){}}
function loadSnap(){try{var s=localStorage.getItem(CK),d=s&&JSON.parse(s);return isSite(d)?d:null}catch(e){return null}}

/* Satu kali tarik dari database. Mengembalikan data situs, atau null kalau gagal / timeout / kosong. */
function pull(ms){
 if(!BASE||!S.anonKey||!window.fetch)return Promise.resolve(null);
 var ac=window.AbortController?new AbortController():null,t=setTimeout(function(){if(ac)ac.abort()},ms);
 return fetch(BASE+'/rest/v1/'+encodeURIComponent(T)+'?select=*&limit=20',{headers:{apikey:S.anonKey,Accept:'application/json'},cache:'no-store',signal:ac?ac.signal:undefined})
  .then(function(r){return r.ok?r.json():null})
  .then(function(rows){clearTimeout(t);var p=pick(rows);return p?p.data:null})
  .catch(function(){clearTimeout(t);return null})}

/* Permintaan ke database tetap jalan di belakang layar sampai selesai (maks 15 detik) dan hasilnya disimpan untuk kunjungan berikutnya,
   walau halaman sudah memakai salinan lama karena jaringan lambat. Gagal cepat (koneksi goyang) dicoba sekali lagi. */
function pullR(){var t0=Date.now();
 return pull(15000).then(function(d){return d||(Date.now()-t0<3000?pull(10000):null)}).then(function(d){if(d)saveSnap(d);return d})}
/* Tunggu paling lama ms supaya data terbaru yang tampil. Ada salinan terakhir: tunggu singkat lalu pakai salinan itu (bukan site-data.js yang bisa basi). */
function fromDb(ms){var p=pullR();
 return Promise.race([p,new Promise(function(r){setTimeout(function(){r(null)},ms)})])}

var JS=['projects-data.js?v=1','@site','script.js?v=23','catalog.js?v=3','comments.js?v=1','sidebar.js?v=17','music.js?v=7','skills.js?v=8','market.js?v=3','app.js?v=5','water.js?v=2'];
var OWNER=['owner.css?v=11','owner.js?v=20'];
/* done() jalan setelah semua script penting termuat. Dashboard owner (owner.js + owner.css, berat) TIDAK dimuat pada kunjungan biasa:
   baru diunduh saat alamat #/owner dibuka (langsung atau lewat tombol Masuk). */
var ownerState=0;
function loadOwner(cb){
 if(ownerState===2){cb&&cb();return}
 if(ownerState===1)return;ownerState=1;
 var l=document.createElement('link');l.rel='stylesheet';l.href=OWNER[0];document.head.appendChild(l);
 var s=document.createElement('script');s.src=OWNER[1];s.async=false;s.onload=s.onerror=function(){ownerState=2;cb&&cb()};document.body.appendChild(s)}
addEventListener('hashchange',function(){if(/^#\/owner/.test(location.hash))loadOwner()});
function boot(useFile,done){
 var need=0,fin=false;
 function one(){if(!fin&&--need<=0){fin=true;done()}}
 var list=JS.filter(function(s){return s!=='@site'||useFile});
 list.forEach(function(src){
  if(src==='@site')src='site-data.js?v='+Math.floor(Date.now()/60000);
  var s=document.createElement('script');s.src=src;s.async=false;need++;s.onload=s.onerror=one;
  document.body.appendChild(s)});
 if(/^#\/owner/.test(location.hash))loadOwner();
 if(!need){fin=true;done()}}

/* Halaman disembunyikan (class sl-boot dari index.html) sampai data dan foto hero siap, supaya tidak ada kilatan placeholder atau foto lama. */
function reveal(){var h=document.documentElement;h.className=h.className.replace(/\s*sl-boot\b/g,'')}
function afterBoot(){
 var u=window.SITE&&window.SITE.profile&&window.SITE.profile.heroImg,fin=false;
 function go(){if(!fin){fin=true;reveal()}}
 /* foto hero ditunggu paling lama 500 ms (biasanya sudah ter-cache); sisanya muncul menyusul tanpa menahan halaman */
 if(typeof u==='string'&&u&&window.Image&&!/^#\/(owner|projects)/.test(location.hash)){var im=new Image();im.onload=im.onerror=go;im.src=u;setTimeout(go,500)}
 else go()}

var dom=new Promise(function(res){if(document.readyState==='complete')res();else document.addEventListener('DOMContentLoaded',function(){res()})});
var snap=loadSnap();
/* Ada salinan terakhir: pakai langsung (tanpa menunggu jaringan), sementara data terbaru ditarik di belakang layar
   dan disimpan untuk kunjungan berikutnya. Belum ada salinan (kunjungan pertama): tunggu database paling lama 1,5 detik, lalu site-data.js. */
if(snap){
 pullR();
 dom.then(function(){window.SITE=snap;window.SITE_SRC='cache';boot(false,afterBoot)})}
else{
 Promise.all([fromDb(1500),dom]).then(function(a){
  var d=a[0];
  if(d){window.SITE=d;window.SITE_SRC='db';boot(false,afterBoot)}
  else{window.SITE_SRC='file';boot(true,afterBoot)}})}
})();
