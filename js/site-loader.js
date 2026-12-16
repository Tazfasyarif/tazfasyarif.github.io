(function(){
'use strict';
Array.prototype.forEach.call(document.querySelectorAll('link[data-sl-async]'),function(l){l.media='all'});
var C=window.OWNER_CFG||{},S=C.supabase||{},T=S.table||'site_content',BASE=String(S.url||'').replace(/\/+$/,'');
var IDC=['id','key','slug','name','pk'];
function isSite(o){return !!o&&typeof o==='object'&&!Array.isArray(o)&&!!(o.profile||o.projects||o.skills)}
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

function pull(ms){
 if(!BASE||!S.anonKey||!window.fetch)return Promise.resolve(null);
 var ac=window.AbortController?new AbortController():null,t=setTimeout(function(){if(ac)ac.abort()},ms);
 return fetch(BASE+'/rest/v1/'+encodeURIComponent(T)+'?select=*&limit=20',{headers:{apikey:S.anonKey,Accept:'application/json'},cache:'no-store',signal:ac?ac.signal:undefined})
  .then(function(r){return r.ok?r.json():null})
  .then(function(rows){clearTimeout(t);var p=pick(rows);return p?p.data:null})
  .catch(function(){clearTimeout(t);return null})}

function pullR(){var t0=Date.now();
 return pull(15000).then(function(d){return d||(Date.now()-t0<3000?pull(10000):null)}).then(function(d){if(d)saveSnap(d);return d})}
function fromStore(ms){var ac=window.AbortController?new AbortController():null,t=setTimeout(function(){if(ac)ac.abort()},ms);
 return fetch(BASE+'/storage/v1/object/public/'+encodeURIComponent(S.bucket||'media')+'/site.json',{signal:ac?ac.signal:undefined})
  .then(function(r){return r.ok?r.json():null})
  .then(function(d){clearTimeout(t);return isSite(d)?d:null})
  .catch(function(){clearTimeout(t);return null})}
var JS=['/js/brands.js?v=41c534aa','/js/script.js?v=eb07d870','/js/i18n.js?v=0379ef55','/js/catalog.js?v=79b67b98','/js/promo.js?v=cb62f340','/js/comments.js?v=754b00f7','/js/sidebar.js?v=efd9660e','/js/music.js?v=7f795817','/js/skills.js?v=a44a66af','/js/market.js?v=bf82608f','/js/app.js?v=a1e0ea20','/js/kurs.js?v=7a8916b8','/js/water.js?v=2e47647e'];
var FX=['/vendor/gsap-3.15.1.min.js','/vendor/ScrollTrigger-3.15.1.min.js','/vendor/lenis-1.3.30.min.js','/vendor/motion-15.0.2.js','/js/fx.js?v=fb8ac59b'];
var fxState=0;
function loadFx(){
 if(fxState)return;fxState=1;
 if(/^\/owner(\/|$)/.test(location.pathname))return;
 FX.forEach(function(src){var s=document.createElement('script');s.src=src;s.async=false;document.body.appendChild(s)})}
var OWNER=['/css/owner.css?v=13d2d666','/js/owner.js?v=c63d00ed','/js/owner-ui.js?v=9bb56c6e'];
var ownerState=0;
function loadOwner(cb){
 if(ownerState===2){cb&&cb();return}
 if(ownerState===1)return;ownerState=1;
 var l=document.createElement('link');l.rel='stylesheet';l.href=OWNER[0];document.head.appendChild(l);
 var u=document.createElement('script');u.src=OWNER[2];u.async=false;document.body.appendChild(u);
 var s=document.createElement('script');s.src=OWNER[1];s.async=false;s.onload=s.onerror=function(){ownerState=2;cb&&cb()};document.body.appendChild(s)}
addEventListener('routechange',function(){if(/^\/owner(\/|$)/.test(location.pathname))loadOwner()});
function boot(done){
 var need=0,fin=false;
 function one(){if(!fin&&--need<=0){fin=true;done()}}
 JS.forEach(function(src){
  var s=document.createElement('script');s.src=src;s.async=false;need++;s.onload=s.onerror=one;
  document.body.appendChild(s)});
 if(/^\/owner(\/|$)/.test(location.pathname))loadOwner();
 if(!need){fin=true;done()}}

function reveal(){var h=document.documentElement;h.className=h.className.replace(/\s*sl-boot\b/g,'')}
var WAIT_MAX=30000;
function pause(){return new Promise(function(r){setTimeout(r,120)})}
function loadImg(src){return new Promise(function(res){var im=new Image();im.onload=im.onerror=function(){res()};im.src=src})}
function waitEl(im){
 im.loading='eager';
 if('fetchPriority' in im)im.fetchPriority='auto';
 if(im.complete)return Promise.resolve();
 return new Promise(function(res){
  function end(){im.removeEventListener('load',end);im.removeEventListener('error',end);res()}
  im.addEventListener('load',end);im.addEventListener('error',end)})}
function allImages(){
 var seen=[];
 function round(){
  var fresh=Array.prototype.filter.call(document.images,function(im){return seen.indexOf(im)<0});
  if(!fresh.length)return Promise.resolve();
  seen=seen.concat(fresh);
  return Promise.all(fresh.map(waitEl)).then(pause).then(round)}
 return pause().then(round)}
function afterBoot(){
 var fin=false;
 function go(){if(!fin){fin=true;reveal();setTimeout(loadFx,60)}}
 if(/^\/owner(\/|$)/.test(location.pathname)){go();return}
 var u=window.SITE&&window.SITE.profile&&window.SITE.profile.heroImg,jobs=[allImages()];
 if(typeof u==='string'&&u&&!/^\/projects(\/|$)/.test(location.pathname))jobs.push(loadImg(u));
 if(document.fonts&&document.fonts.ready)jobs.push(document.fonts.ready);
 Promise.all(jobs).then(go,go);
 setTimeout(go,WAIT_MAX)}

var GSEAL='aa2ef9dfc57f5c499af2e02a925d301bc090060ce42ea80ed479a7d9bdad4c1c';
var OFFH=['tazfasyarif.web.id','www.tazfasyarif.web.id','tazfasyarif.github.io','localhost','127.0.0.1'];
function gate(){
 var p=window.LICENSE_READY;
 if(!p||typeof p.then!=='function')return Promise.resolve(false);
 if(OFFH.indexOf(location.hostname)>-1)return p;
 if(!document.querySelector('script[src*="/js/license-guard.js"]'))return Promise.resolve(false);
 var c=window.crypto;
 if(!c||!c.subtle||!window.fetch||!window.TextEncoder)return p;
 return fetch('/js/license-guard.js',{cache:'no-store',credentials:'omit'}).then(function(r){return r.ok?r.text():''}).then(function(t){
  return c.subtle.digest('SHA-256',new TextEncoder().encode(String(t).replace(/\r\n?/g,'\n')))}).then(function(b){
  var a=new Uint8Array(b),s='',i;for(i=0;i<a.length;i++)s+=(a[i]<16?'0':'')+a[i].toString(16);
  return s===GSEAL?p:false}).catch(function(){return false})}

gate().then(function(ok){
if(!ok)return;
var dom=new Promise(function(res){if(document.readyState==='complete')res();else document.addEventListener('DOMContentLoaded',function(){res()})});
var snap=loadSnap();
if(snap){
 pullR();
 dom.then(function(){window.SITE=RT.fix(snap);window.SITE_SRC='cache';boot(afterBoot)})}
else{
 Promise.all([fromStore(4000).then(function(d){if(d){saveSnap(d);window.SITE_SRC='store';return d}return pullR().then(function(x){if(x)window.SITE_SRC='db';return x})}),dom]).then(function(a){
  var d=a[0];
  if(d){window.SITE=RT.fix(d);boot(afterBoot)}
  else{window.SITE_SRC='none';boot(afterBoot)}})}
});
})();
