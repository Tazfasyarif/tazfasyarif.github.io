(function(){
'use strict';
var root=document.getElementById('promo');if(!root)return;
var list=(window.SITE&&Array.isArray(window.SITE.promos)?window.SITE.promos:[]).filter(function(x){return x&&str(x.img)});
if(!list.length){root.hidden=true;return}
function str(v){return v==null?'':String(v).trim()}
function esc(s){return str(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function src(u){u=str(u);return /^(https?:|data:|blob:|\/)/i.test(u)?u:'/'+u}
function slide(x){
 var link=str(x.link),ok=/^(https?:\/\/|mailto:|tel:|#)/i.test(link),ext=/^https?:/i.test(link),btn=ok?str(x.btn)||'Lihat promo':'';
 var text=(str(x.badge)?'<span class="pm-badge">'+esc(x.badge)+'</span>':'')+(str(x.t)?'<h3>'+esc(x.t)+'</h3>':'')+(str(x.d)?'<p>'+esc(x.d)+'</p>':'');
 var tag=ok?'a':'div';
 return '<'+tag+' class="pm-slide"'+(ok?' href="'+esc(link)+'"'+(ext?' target="_blank" rel="noopener noreferrer"':''):'')+'><img src="'+esc(src(x.img))+'" alt="'+(esc(x.t)||'Banner promosi')+'" decoding="async">'+
  (text||str(x.btn)&&ok?'<div class="pm-info"><div class="pm-text">'+text+'</div>'+(btn?'<span class="pm-cta">'+esc(btn)+'</span>':'')+'</div>':'')+'</'+tag+'>'}
root.innerHTML='<div class="pm-track">'+list.map(slide).join('')+'</div>'+(list.length>1?'<div class="pm-dots">'+list.map(function(x,i){return '<button type="button" data-i="'+i+'" aria-label="Promo '+(i+1)+'"'+(i?'':' class="on"')+'></button>'}).join('')+'</div>':'');
root.hidden=false;
if(list.length<2)return;
var track=root.querySelector('.pm-track'),dots=root.querySelectorAll('.pm-dots button'),cur=0,held=false,seen=true;
function go(i){var s=track.children[i];track.scrollTo({left:s.offsetLeft-track.children[0].offsetLeft,behavior:'smooth'})}
track.addEventListener('scroll',function(){var w=track.children[1].offsetLeft-track.children[0].offsetLeft;if(!w)return;cur=Math.round(track.scrollLeft/w);for(var i=0;i<dots.length;i++)dots[i].classList.toggle('on',i===cur)},{passive:true});
root.querySelector('.pm-dots').addEventListener('click',function(e){var b=e.target.closest('button');if(b)go(+b.dataset.i)});
['pointerenter','pointerdown','focusin'].forEach(function(n){root.addEventListener(n,function(){held=true})});
['pointerleave','pointerup','pointercancel','focusout'].forEach(function(n){root.addEventListener(n,function(){held=false})});
if(window.IntersectionObserver)new IntersectionObserver(function(e){seen=e[0].isIntersecting}).observe(root);
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)setInterval(function(){if(!held&&seen&&!document.hidden)go((cur+1)%list.length)},5000);
})();
