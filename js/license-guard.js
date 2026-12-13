(function(){
'use strict';
var OFFICIAL=['tazfasyarif.web.id','www.tazfasyarif.web.id','tazfasyarif.github.io','localhost','127.0.0.1'];
var SEAL='bd81a8b3803f4fa059d8dd8048fc3d5a029cdc841a4641cc4290e5a8595ff798';
var SEAL512='565117c1a360fc4efdebe9434c08699b314111148a2b3d6b7b651c3405a623df9bc16bb3fecd922aa3f4b773987fa0ab0f5651508f585fe19d74f9ba15d86f2d';
var LEN=6273;
var WEAK='255cb84f82df37f1';
var ORIGIN='https://github.com/Tazfasyarif/tazfasyarif.github.io';
var REMOTE=['https://tazfasyarif.web.id/LICENSE','https://tazfasyarif.github.io/LICENSE'];
var CREDIT='Design and code by Tazfa Syarif';
var MUST=['Attribution Source License','Copyright (c) 2026 Tazfa Syarif',ORIGIN,'tazfasyarif.github.io | By Tazfasyarif','Anti-circumvention','Integrity lock','Undang-Undang Republik'];
var state={locked:false,pending:false};

function norm(t){return String(t).replace(/\r\n?/g,'\n').replace(/[ \t]+\n/g,'\n').replace(/\s+$/,'')+'\n'}
function pad(n){return ('00000000'+n.toString(16)).slice(-8)}
function hex(b){var a=new Uint8Array(b),s='';for(var i=0;i<a.length;i++)s+=(a[i]<16?'0':'')+a[i].toString(16);return s}
function weak(t){
 var a=2166136261,b=2654435761,i,c;
 for(i=0;i<t.length;i++){c=t.charCodeAt(i);a=Math.imul(a^c,16777619)>>>0;b=Math.imul(b^((c+i)&255),16777619)>>>0}
 return pad(a)+pad(b)}
function digest(alg,t){
 var c=window.crypto;
 if(!c||!c.subtle||!window.TextEncoder)return Promise.resolve(null);
 return c.subtle.digest(alg,new TextEncoder().encode(t)).then(hex,function(){return null})}
function sealed(t){
 if(t.length!==LEN||weak(t)!==WEAK)return Promise.resolve(false);
 return Promise.all([digest('SHA-256',t),digest('SHA-512',t)]).then(function(h){
  if(h[0]===null||h[1]===null)return true;
  return h[0]===SEAL&&h[1]===SEAL512})}
function get(u){
 if(!window.fetch)return Promise.resolve(null);
 return fetch(u,{cache:'no-store',credentials:'omit'}).then(function(r){return r.ok?r.text():null}).catch(function(){return null})}
function remote(){return get(REMOTE[0]).then(function(a){return a!==null?a:get(REMOTE[1])})}

function verify(){
 return get('/LICENSE').then(function(raw){
  if(raw===null||!String(raw).trim())return false;
  var t=norm(raw),i;
  for(i=0;i<MUST.length;i++)if(t.indexOf(MUST[i])<0)return false;
  return sealed(t).then(function(ok){
   if(!ok)return false;
   return remote().then(function(r){
    if(r===null)return true;
    var n=norm(r);
    if(n.indexOf(MUST[0])<0)return true;
    return n===t})})})}

function lock(){
 state.locked=true;
 var e=document.documentElement;
 e.className='';
 e.innerHTML='<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Situs terkunci</title></head><body style="margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#0b0d12;color:#e8eaf0;font:16px/1.6 system-ui,sans-serif;padding:24px;box-sizing:border-box"><main id="lic-lock" style="max-width:520px"><h1 style="font-size:22px;margin:0 0 12px">Situs ini terkunci</h1><p style="margin:0 0 12px">File <b>LICENSE</b> asli tidak ditemukan atau sudah diubah, atau kredit wajib disembunyikan, jadi salinan ini tidak dapat dijalankan.</p><p style="margin:0 0 12px">Pulihkan file LICENSE dari repositori resmi tanpa perubahan, lalu muat ulang halaman.</p><p style="margin:0 0 12px;opacity:.75">This copy is locked: the original LICENSE file is missing or modified, or the mandatory credit is hidden. Restore it unchanged from the official repository and reload.</p><p style="margin:16px 0 0"><a href="'+ORIGIN+'" style="color:#7ab8ff">'+ORIGIN+'</a></p><p style="margin:16px 0 0;opacity:.6;font-size:14px">Karya asli oleh Tazfa Syarif | By Tazfasyarif</p></main></body>'}

function mountCredit(){
 if(!document.body)return;
 var old=document.getElementById('lic-credit');
 if(old&&old.parentNode)old.parentNode.removeChild(old);
 var a=document.createElement('a');
 a.id='lic-credit';a.href=ORIGIN;a.target='_blank';a.rel='noopener';a.textContent=CREDIT;
 var css={position:'fixed',left:'12px',bottom:'12px','z-index':'2147483647',display:'block',visibility:'visible',opacity:'0.92',padding:'6px 10px','border-radius':'8px',background:'#0b0d12',color:'#e8eaf0',font:'12px/1.4 system-ui,sans-serif','text-decoration':'none','pointer-events':'auto',transform:'none',filter:'none','clip-path':'none',width:'auto',height:'auto','max-width':'90vw',overflow:'visible'};
 for(var k in css)if(Object.prototype.hasOwnProperty.call(css,k))a.style.setProperty(k,css[k],'important');
 document.body.appendChild(a)}

function creditOk(){
 var a=document.getElementById('lic-credit');
 if(!a||!document.body||!document.body.contains(a))return false;
 if(a.getAttribute('href')!==ORIGIN||a.textContent!==CREDIT)return false;
 var s=window.getComputedStyle(a),r=a.getBoundingClientRect(),n;
 if(s.display==='none'||s.visibility!=='visible'||parseFloat(s.opacity)<0.6||s.position!=='fixed')return false;
 if(r.width<40||r.height<8)return false;
 if(r.right<=0||r.bottom<=0||r.left>=window.innerWidth||r.top>=window.innerHeight)return false;
 for(n=a.parentNode;n&&n.nodeType===1;n=n.parentNode){
  var p=window.getComputedStyle(n);
  if(p.display==='none'||parseFloat(p.opacity)<0.6||p.visibility==='hidden')return false}
 return true}

function enforce(){
 if(state.locked)return;
 if(creditOk())return;
 mountCredit();
 setTimeout(function(){if(!state.locked&&!creditOk())lock()},60)}

function watch(){
 var queue=function(){
  if(state.pending||state.locked)return;
  state.pending=true;
  setTimeout(function(){state.pending=false;enforce()},0)};
 if(window.MutationObserver)new MutationObserver(queue).observe(document.documentElement,{childList:true,subtree:true,attributes:true,characterData:true});
 setInterval(enforce,2500);
 setInterval(function(){
  if(state.locked){if(!document.getElementById('lic-lock'))lock();return}
  verify().then(function(ok){if(!ok)lock()})},90000)}

function start(){mountCredit();enforce();watch()}

var official=OFFICIAL.indexOf(location.hostname)>-1;
var ready=official?Promise.resolve(true):verify().then(function(ok){
 if(!ok){lock();return false}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
 return true});
try{Object.defineProperty(window,'LICENSE_READY',{value:ready,writable:false,configurable:false,enumerable:true})}catch(e){lock()}
})();
