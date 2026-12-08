/* Pemuat data situs (Tahap 8b).
   Saat situs dibuka: ambil data dari tabel Supabase (baca publik, hanya kunci publishable), lalu pasang ke window.SITE
   dan jalankan script situs berurutan. Kalau database tidak terjawab (offline, timeout 3,5 detik, tabel kosong),
   dipakai site-data.js sebagai cadangan, yang otomatis disalin tiap Publish dari dashboard. */
(function(){
'use strict';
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

function fromDb(){
 if(!BASE||!S.anonKey||!window.fetch)return Promise.resolve(null);
 var ac=window.AbortController?new AbortController():null,t=setTimeout(function(){if(ac)ac.abort()},3500);
 return fetch(BASE+'/rest/v1/'+encodeURIComponent(T)+'?select=*&limit=20',{headers:{apikey:S.anonKey,Accept:'application/json'},cache:'no-store',signal:ac?ac.signal:undefined})
  .then(function(r){return r.ok?r.json():null})
  .then(function(rows){clearTimeout(t);var p=pick(rows);return p?p.data:null})
  .catch(function(){clearTimeout(t);return null})}

var JS=['projects-data.js?v=1','@site','script.js?v=15','comments.js?v=1','sidebar.js?v=8','music.js?v=3','skills.js?v=8','app.js?v=3','owner.js?v=10','water.js?v=2'];
function boot(useFile){
 JS.forEach(function(src){
  if(src==='@site'){if(!useFile)return;src='site-data.js?v='+Math.floor(Date.now()/60000)}
  var s=document.createElement('script');s.src=src;s.async=false;document.body.appendChild(s)})}

var dom=new Promise(function(res){if(document.readyState==='complete')res();else document.addEventListener('DOMContentLoaded',function(){res()})});
Promise.all([fromDb(),dom]).then(function(a){
 var d=a[0];if(d){window.SITE=d;window.SITE_SRC='db'}else window.SITE_SRC='file';
 boot(!d)});
})();
