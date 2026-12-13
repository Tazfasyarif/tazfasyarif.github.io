(function(){
'use strict';
var W=window,L=location,H=history,D=document;
var KNOWN=/^\/(?:projects(?:\/[^\/]+){0,2}|kurs(?:\/[^\/]+)?|owner(?:\/[^\/]+)?)\/?$/;
var LINK=/^\/(?:projects|kurs|owner)(?:[\/?]|$)/;
var REL=/^(?:img|vendor)\//;

function restore(){
 var s=L.search;
 if(s.charAt(1)==='/'){
  var p=s.slice(2).split('&').map(function(x){return x.replace(/~and~/g,'&')}),path='/'+p[0];
  H.replaceState(null,'',KNOWN.test(path)?path+(p.length>1?'?'+p.slice(1).join('&'):''):'/')}
 var m=L.hash.match(/^#(\/(?:projects|kurs|owner)(?:\/[^?#]*)?)$/);
 if(m&&L.pathname==='/'&&KNOWN.test(m[1]))H.replaceState(null,'',m[1])}
restore();

function fire(){
 try{W.dispatchEvent(new Event('routechange'))}
 catch(e){var v=D.createEvent('Event');v.initEvent('routechange',false,false);W.dispatchEvent(v)}}

W.RT={
 path:function(){return L.pathname},
 go:function(u,silent){
  u=String(u||'/');if(u.charAt(0)!=='/')u='/'+u;
  if(u===L.pathname+L.search&&!L.hash)return;
  H.pushState(null,'',u);if(!silent)fire()},
 fix:function(v){
  (function w(o){
   if(!o||typeof o!=='object')return;
   for(var k in o){
    if(!Object.prototype.hasOwnProperty.call(o,k))continue;
    var x=o[k];
    if(typeof x==='string'){if(REL.test(x))o[k]='/'+x}
    else w(x)}})(v);
  return v}};

W.addEventListener('popstate',fire);

D.addEventListener('click',function(e){
 if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
 var a=e.target&&e.target.closest?e.target.closest('a[href]'):null;
 if(!a||(a.target&&a.target!=='_self')||a.hasAttribute('download'))return;
 var h=a.getAttribute('href');
 if(h.charAt(0)==='#'){
  e.preventDefault();
  if(h.length>1){var t=null;try{t=D.getElementById(decodeURIComponent(h.slice(1)))}catch(x){}if(t){if(W.LENIS)W.LENIS.scrollTo(t,{offset:0,duration:1.3});else t.scrollIntoView()}}
  return}
 if(LINK.test(h)){e.preventDefault();W.RT.go(h)}},true);
})();
