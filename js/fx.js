(function(){
'use strict';
var RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(RM||!window.gsap||!window.ScrollTrigger||!window.Lenis||!window.Motion)return;
var html=document.documentElement,body=document.body,M=window.Motion;
gsap.registerPlugin(ScrollTrigger);

var PREVENT='[data-lenis-prevent],.gs-sc,.gs-pp,.cat-p,.mp-ol,.cvv,.cw,.rail,.lb,#app,#kurs';
var lenis=null,tick=null,triggers=[];

function locked(){
 return body.style.overflow==='hidden'||html.classList.contains('app-open')||html.classList.contains('kurs-open')||html.classList.contains('cat-lock');
}
function homeRoute(){return !/^\/owner(\/|$)/.test(location.pathname)}

function mount(){
 if(lenis)return;
 lenis=new Lenis({duration:1.1,easing:function(t){return Math.min(1,1.001-Math.pow(2,-10*t))},smoothWheel:true,syncTouch:false,anchors:false,autoResize:true,prevent:function(n){return !!(n&&n.closest&&n.closest(PREVENT))}});
 window.LENIS=lenis;
 lenis.on('scroll',ScrollTrigger.update);
 tick=function(t){lenis.raf(t*1000)};
 gsap.ticker.add(tick);
 gsap.ticker.lagSmoothing(0);
 sync();
}
function unmount(){
 if(!lenis)return;
 gsap.ticker.remove(tick);
 lenis.destroy();
 lenis=null;window.LENIS=null;
}
function sync(){
 if(!homeRoute()){unmount();return}
 if(!lenis)mount();
 if(locked())lenis.stop();else lenis.start();
}

new MutationObserver(sync).observe(html,{attributes:true,attributeFilter:['class']});
new MutationObserver(sync).observe(body,{attributes:true,attributeFilter:['style']});
addEventListener('routechange',function(){sync();setTimeout(function(){ScrollTrigger.refresh()},300)});
addEventListener('popstate',sync);

function titles(){
 gsap.utils.toArray('h2.t').forEach(function(h){
  gsap.fromTo(h,{'--u':0},{'--u':1,duration:1,ease:'power3.out',scrollTrigger:{trigger:h,start:'top 88%',toggleActions:'play none none reverse'}});
 });
}
function heroParallax(){
 var bg=document.querySelector('#home .hbg');
 if(!bg)return;
 gsap.to(bg,{yPercent:14,scale:1.1,ease:'none',force3D:true,scrollTrigger:{trigger:'#home',start:'top top',end:'bottom top',scrub:true}});
}
function columns(){
 gsap.utils.toArray('.cols>div').forEach(function(el){
  gsap.from(el,{y:48,autoAlpha:0,duration:1,ease:'power3.out',clearProps:'transform,opacity,visibility',scrollTrigger:{trigger:el,start:'top 88%',toggleActions:'play none none none'}});
 });
}
function cards(){
 var list=gsap.utils.toArray('#contact .card');
 if(!list.length)return;
 gsap.set(list,{autoAlpha:0,y:40});
 ScrollTrigger.batch(list,{start:'top 92%',once:true,onEnter:function(b){gsap.to(b,{autoAlpha:1,y:0,stagger:.14,duration:.9,ease:'power3.out',overwrite:true,clearProps:'transform,opacity,visibility'})}});
}
function footer(){
 var f=document.getElementById('ft');
 if(!f)return;
 gsap.from(f,{autoAlpha:0,y:24,duration:.9,ease:'power3.out',clearProps:'transform,opacity,visibility',scrollTrigger:{trigger:f,start:'top 98%',once:true}});
}

function intro(){
 var fab=document.querySelector('.gs-fab'),cue=document.querySelector('#home .cue');
 if(fab)M.animate(fab,{translate:['0 -18px','0 0']},{duration:.9,delay:.15,ease:[.2,1,.3,1]});
 if(cue)M.animate(cue,{opacity:[0,.7]},{duration:.9,delay:1.2});
}
function micro(){
 M.press('.gs-it, .seg button',function(el){
  M.animate(el,{scale:.94},{type:'spring',stiffness:600,damping:28});
  return function(){var a=M.animate(el,{scale:1},{type:'spring',stiffness:420,damping:16});a.then(function(){el.style.removeProperty('transform')})};
 });
 M.hover('#contact .card',function(el){
  M.animate(el,{translate:'0 -5px'},{type:'spring',stiffness:320,damping:22});
  return function(){M.animate(el,{translate:'0 0'},{type:'spring',stiffness:320,damping:26})};
 });
}

mount();
titles();heroParallax();columns();cards();footer();intro();micro();
addEventListener('load',function(){ScrollTrigger.refresh()});
setTimeout(function(){ScrollTrigger.refresh()},1600);
var rt;
new ResizeObserver(function(){clearTimeout(rt);rt=setTimeout(function(){ScrollTrigger.refresh()},250)}).observe(body);
})();
