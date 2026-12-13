(function(){
'use strict';
var OFFICIAL=['tazfasyarif.web.id','www.tazfasyarif.web.id','tazfasyarif.github.io'];
var SEAL='a058768c0b4f6e0e2731e546d3cb519c942fb44364441b22ed4a2a8472c10335';
var ORIGIN='https://github.com/Tazfasyarif/tazfasyarif.github.io';
var MUST=['Attribution Source License','Copyright (c) 2026 Tazfa Syarif',ORIGIN,'tazfasyarif.github.io | By Tazfasyarif'];

function norm(t){return String(t).replace(/\r\n?/g,'\n').replace(/[ \t]+\n/g,'\n').replace(/\s+$/,'')+'\n'}
function hex(b){var a=new Uint8Array(b),s='';for(var i=0;i<a.length;i++)s+=(a[i]<16?'0':'')+a[i].toString(16);return s}
function digest(t){
 var c=window.crypto;
 if(!c||!c.subtle||!window.TextEncoder)return Promise.resolve(null);
 return c.subtle.digest('SHA-256',new TextEncoder().encode(t)).then(hex,function(){return null})}
function fetchText(){
 if(!window.fetch)return Promise.resolve('');
 return fetch('/LICENSE',{cache:'no-store',credentials:'omit'}).then(function(r){return r.ok?r.text():''}).catch(function(){return ''})}
function verify(){
 return fetchText().then(function(raw){
  if(!raw||!String(raw).trim())return false;
  var t=norm(raw);
  for(var i=0;i<MUST.length;i++)if(t.indexOf(MUST[i])<0)return false;
  return digest(t).then(function(h){return h===null||h===SEAL})})}
function lock(){
 var e=document.documentElement;
 e.className='';
 e.innerHTML='<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Situs terkunci</title></head><body style="margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#0b0d12;color:#e8eaf0;font:16px/1.6 system-ui,sans-serif;padding:24px;box-sizing:border-box"><main style="max-width:520px"><h1 style="font-size:22px;margin:0 0 12px">Situs ini terkunci</h1><p style="margin:0 0 12px">File <b>LICENSE</b> asli tidak ditemukan atau sudah diubah, jadi salinan ini tidak dapat dijalankan.</p><p style="margin:0 0 12px">Pulihkan file LICENSE dari repositori resmi tanpa perubahan, lalu muat ulang halaman.</p><p style="margin:0 0 12px;opacity:.75">This copy is locked: the original LICENSE file is missing or modified. Restore it unchanged from the official repository and reload.</p><p style="margin:16px 0 0"><a href="'+ORIGIN+'" style="color:#7ab8ff">'+ORIGIN+'</a></p><p style="margin:16px 0 0;opacity:.6;font-size:14px">Karya asli oleh Tazfa Syarif | By Tazfasyarif</p></main></body>'}

var official=OFFICIAL.indexOf(location.hostname)>-1;
window.LICENSE_READY=official?Promise.resolve(true):verify().then(function(ok){if(!ok)lock();return ok});
})();
