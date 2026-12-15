const D={name:'',role:'',year:new Date().getFullYear(),bio:'',heroImg:'',contactImg:'',gallery:[],edu:[],exp:[],projects:[],certs:[],awards:[],links:[]};
(function(){const S=window.SITE;if(!S)return;const P=S.profile||{};Object.keys(P).forEach(k=>{D[k]=P[k]});
['links','gallery','certs','awards','edu','exp'].forEach(k=>{if(Array.isArray(S[k]))D[k]=S[k]});
if(Array.isArray(S.projects))D.projects=S.projects.map(p=>({id:p.id,t:p.t,d:p.d,tags:p.tags||[],img:p.img||undefined}))})();
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const PH='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="2"/><path d="M4 18l5-5 4 4 3-3 4 4"/></svg>';
const E=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
document.title=D.name+' | Portofolio';$('#hrole').textContent=D.role;$('#nm').textContent=D.name;$('#bio').textContent=D.bio;
(function(){const b=$('#cv');if(!b)return;const img=typeof D.cvImg==='string'?D.cvImg.trim():'',lk=typeof D.cv==='string'?D.cv.trim():'';
const v=document.createElement('div');v.className='cvv';v.hidden=true;v.setAttribute('role','dialog');v.setAttribute('aria-modal','true');v.setAttribute('aria-label','CV');
v.innerHTML='<div class="cvv-bk" data-x></div><div class="cvv-p"><div class="cvv-bar"><b>CV</b><a class="cvv-dl" target="_blank" rel="noopener">Buka ukuran penuh</a><button type="button" class="cvv-x" data-x aria-label="Tutup">✕</button></div><div class="cvv-sc"><img alt="CV '+E(D.name)+'" decoding="async"></div></div>';
document.body.appendChild(v);let from=null;
const open=()=>{const im=v.querySelector('img');im.src=img;v.querySelector('.cvv-dl').href=img;v.hidden=false;document.body.style.overflow='hidden';requestAnimationFrame(()=>v.classList.add('on'));v.querySelector('.cvv-x').focus({preventScroll:true})};
const close=()=>{v.classList.remove('on');document.body.style.overflow='';setTimeout(()=>{v.hidden=true},200);from&&from.focus&&from.focus({preventScroll:true})};
v.addEventListener('click',e=>{if(e.target.closest('[data-x]'))close()});
document.addEventListener('keydown',e=>{if(!v.hidden&&e.key==='Escape')close()});
window.openCV=()=>{from=document.activeElement;if(img)open();else if(lk&&lk!=='#')window.open(lk,'_blank','noopener,noreferrer')};
if(img){b.href=img;b.addEventListener('click',e=>{e.preventDefault();window.openCV()})}
else if(lk&&lk!=='#'){b.href=lk;b.target='_blank';b.rel='noopener noreferrer'}
else b.hidden=true})();
$('#ft').textContent='© '+D.year+' '+D.name+'. All Rights Reserved.';
if(D.heroImg){const hm=$('#home'),hb=document.createElement('i');hm.classList.add('himg');hb.className='hbg';hb.setAttribute('aria-hidden','true');hb.style.backgroundImage='linear-gradient(180deg,rgba(5,5,16,.5) 0%,rgba(5,5,16,.4) 50%,#050510 100%),url('+D.heroImg+')';hm.prepend(hb);$$('#home .m,#home .sun,#hnote').forEach(e=>e.remove())}
(function(){const hm=$('#home');if(!hm)return;const S=window.SITE||{},sk=(Array.isArray(S.skills)?S.skills:[]).map(x=>String(x&&x.n||'').trim()).filter(Boolean).slice(0,5),it=String(D.ticker||'').trim()?String(D.ticker).split('\n').map(x=>[x.trim(),'']).filter(x=>x[0]):[[D.role,'hl'],['Websites, Bots & Digital Experiences',''],['Information Systems Student · UT','']].concat(sk.map(n=>[n,'']),[['Open for Projects','op']]).filter(x=>String(x[0]||'').trim());
const tk=document.createElement('aside'),tr=document.createElement('div');tk.className='tk';tk.setAttribute('aria-label','Highlights');tk.setAttribute('data-i18n-skip','');tr.className='tkt';tk.appendChild(tr);hm.appendChild(tk);
const ul=(n,r)=>'<ul'+(r?' aria-hidden="true"':'')+'>'+Array(n).fill(it.map(x=>'<li'+(x[1]?' class="'+x[1]+'"':'')+'>'+E(x[0])+'</li>').join('')).join('')+'</ul>';
let lw=0;const fit=()=>{lw=innerWidth;tr.innerHTML=ul(1,0);const w=tr.firstChild.getBoundingClientRect().width;if(!w)return;const n=Math.max(1,Math.ceil(innerWidth/w));tr.innerHTML=ul(n,0)+ul(n,1);const h=tr.firstChild.getBoundingClientRect().width;tr.style.setProperty('--d',Math.round(h/(innerWidth<560?42:56))+'s')};
fit();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);let rt=0;addEventListener('resize',()=>{if(innerWidth===lw)return;clearTimeout(rt);rt=setTimeout(fit,160)})})();
$('#av').innerHTML=D.photo?'<img src="'+E(D.photo)+'" alt="'+E(D.name)+'" width="640" height="800" loading="lazy" decoding="async" fetchpriority="low">':'<div class="ph" style="width:100%;height:100%;aspect-ratio:auto">'+PH.replace('<svg','<svg style="width:54px;height:54px"')+'<span>Memuat foto…</span></div>';
const tl=a=>a.map((x,i)=>'<li><span class="n"></span><div><div class="hd">'+(x.l?'<img class="lg" src="'+E(x.l)+'" alt="" loading="lazy" decoding="async">':'<span class="lg lp">'+E(x.o.slice(-1))+'</span>')+'<b>'+E(x.o)+'</b><span class="chip">'+E(x.y)+'</span></div><div class="ti">'+E(x.t)+'</div><div class="x"><span class="s">'+E(x.s)+'</span><br><span class="chip">'+E(x.g)+'</span></div></div></li>').join('');
$('#edu').innerHTML=tl(D.edu);$('#exp').innerHTML=tl(D.exp);
const sc=id=>{const ul=$(id),w=ul.parentElement,li=[...ul.children];const up=()=>{const mx=w.scrollHeight-w.clientHeight,p=mx>0?w.scrollTop/mx:0,ref=w.scrollTop+p*w.clientHeight;let b=0,bd=1e9;li.forEach((e,k)=>{const d=Math.abs(e.offsetTop+e.offsetHeight/2-ref);if(d<bd){bd=d;b=k}});li.forEach((e,k)=>e.classList.toggle('a',k===b))};w.addEventListener('scroll',up,{passive:true});addEventListener('resize',up);up()};
sc('#edu');sc('#exp');
const card=(x,i,k)=>'<div class="pc" tabindex="0" role="button" data-k="'+k+'" data-i="'+i+'">'+(x.img?'<img class="pi" src="'+E(x.img)+'" alt="'+E(x.t)+'" loading="lazy" decoding="async">':'<div class="ph">'+PH+'<span>Memuat gambar…</span></div>')+'<div class="bd"><b>'+E(x.t)+'</b><p>'+E(x.d)+'</p>'+x.tags.map(t=>'<span class="chip">'+E(t)+'</span>').join('')+'</div></div>';
$('#panels').innerHTML=['projects','certs','awards'].map((k,i)=>'<div class="pn'+(i?'':' on')+'" id="p-'+k+'"><button class="ar l" aria-label="Sebelumnya">‹</button><div class="rail">'+D[k].map((x,i)=>card(x,i,k)).join('')+'</div><button class="ar r" aria-label="Berikutnya">›</button></div>').join('');
$$('.pn').forEach(p=>{const r=p.querySelector('.rail');p.querySelector('.l').onclick=()=>r.scrollBy({left:-340,behavior:'smooth'});p.querySelector('.r').onclick=()=>r.scrollBy({left:340,behavior:'smooth'})});
$$('#seg button').forEach(b=>b.onclick=()=>{$$('#seg button').forEach(x=>x.classList.toggle('on',x===b));$$('.pn').forEach(p=>p.classList.toggle('on',p.id==='p-'+b.dataset.t))});
const GP0=[[4,6,-7],[34,3,5],[64,9,-4],[22,46,6],[56,42,-7]],GN=Math.max(5,(D.gallery||[]).length),GX=[10,38,66],GR=[-5,4,-6,6,-4,5],GRW=Math.ceil(Math.max(0,GN-5)/3),GS=GRW?(88+40*(GRW-1)+46)/92:1;
const GP=Array.from({length:GN},(_,i)=>i<5?GP0[i]:[GX[(i-5)%3],88+40*Math.floor((i-5)/3),GR[i%6]]);
if(GS>1)$('#gal').style.height='calc(clamp(320px,62vw,520px)*'+GS.toFixed(3)+')';
$('#gal').innerHTML=GP.map((p,i)=>{const g=(D.gallery||[])[i];return '<div class="pol" style="--x:'+p[0]+'%;--y:'+(p[1]/GS).toFixed(2)+'%;--r:'+p[2]+'deg;--i:'+Math.min(i,12)+'">'+(g?'<img src="'+E(g.s)+'" alt="'+E(g.a||'')+'" style="object-position:'+E(g.p||'50% 50%')+'" loading="lazy" decoding="async">':'<div class="ph">'+PH+'</div>')+'</div>'}).join('');
const FM_IMG=String(D.contactImg||D.findMeImg||'').trim()||(()=>{const c=(window.OWNER_CFG||{}).supabase||{};return c.url?String(c.url).replace(/\/+$/,'')+'/storage/v1/object/public/'+(c.bucket||'media')+'/img/find-me-2.jpg':''})();
const fmB=l=>window.BRANDS?window.BRANDS.pick(l):null;
{const c=$('#cph');if(c&&FM_IMG)c.outerHTML='<img class="cimg" src="'+FM_IMG+'" alt="Foto '+E(D.name)+'" loading="lazy" decoding="async">'}
$('#links').innerHTML=D.links.filter(l=>l&&l.u&&l.u!=='#').map(l=>{const b=fmB(l),B=window.BRANDS;return '<a class="fm" href="'+E(l.u)+'" target="_blank" rel="noopener"><i class="'+(b?'fm-b fm-'+b.k:'fm-x')+'"'+(b?' style="background:'+B.bg(b.k)+';color:'+B.fg(b.k)+'"':'')+'>'+(b?B.svg(b.k):E(String(l.i&&l.i!=='LK'?l.i:l.n||'').slice(0,2).toUpperCase()))+'</i><div><b>'+E(l.n)+'</b><small>'+E(l.h)+'</small></div></a>'}).join('');
$('#cf').onsubmit=async e=>{e.preventDefault();const m=$('#cmsg'),v=[$('#n1').value,$('#e1').value,$('#m1').value];
if(D.formEndpoint){try{const r=await fetch(D.formEndpoint,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({nama:v[0],email:v[1],pesan:v[2]})});m.textContent=r.ok?'Pesan terkirim, terima kasih!':'Gagal mengirim, coba lagi.';if(r.ok)e.target.reset()}catch(x){m.textContent='Gagal mengirim, coba lagi.'}}
else if(D.email){location.href='mailto:'+D.email+'?subject='+encodeURIComponent('Pesan dari '+v[0])+'&body='+encodeURIComponent(v[2]+'\n\n'+v[1])}
else m.textContent='Form belum disambungkan: isi Email atau Form endpoint di Mode Owner (Profil).'};
const nav=$('#nav'),gh=$('#ghost'),ls=$$('nav a');
const mv=a=>{gh.style.transform='translateX('+(a.offsetLeft+a.offsetWidth/2-10)+'px)'};
const so=new IntersectionObserver(es=>es.forEach(x=>{if(!x.isIntersecting)return;const id=x.target.id;ls.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+id));nav.classList.toggle('lt',id==='portfolio'||id==='contact');mv($('nav a.on'))}),{rootMargin:'-45% 0px -50% 0px'});
$$('[data-nav]').forEach(e=>so.observe(e));
addEventListener('resize',()=>{const a=$('nav a.on');a&&mv(a)});setTimeout(()=>mv($('nav a.on')||ls[0]),60);

const RM=matchMedia('(prefers-reduced-motion:reduce)').matches,TOUCH=matchMedia('(pointer:coarse)').matches;
const splitEl=(el,base)=>{const t=el.textContent;el.setAttribute('aria-label',t);el.textContent='';let k=0;
t.split(' ').forEach((w,wi,a)=>{const s=document.createElement('span');s.className='w';s.setAttribute('aria-hidden','true');
[...w].forEach(ch=>{const c=document.createElement('span');c.className='c';c.style.setProperty('--k',k++);c.textContent=ch;s.appendChild(c)});
el.appendChild(s);if(wi<a.length-1){el.appendChild(document.createTextNode(' '));k++}});
el.classList.add('sp');if(base)el.style.setProperty('--b',base+'ms')};
const hh=$('#hh'),ht=document.createElement('span');ht.textContent=hh.firstChild.textContent;hh.replaceChild(ht,hh.firstChild);splitEl(ht,250);
$$('h2.t').forEach(h=>{h.classList.remove('rv');h.classList.add('rvx');splitEl(h)});
const bio=$('#bio');bio.innerHTML=bio.textContent.split(' ').map((w,i)=>'<span class="wd" style="--k:'+i+'">'+E(w)+'</span>').join(' ');
$$('#links>*').forEach((e,i)=>{e.classList.add('rv');e.style.setProperty('--k',i)});
if(!D.heroImg){const st=document.createElement('div');st.className='stars';for(let i=0;i<46;i++){const z=Math.random()*2+1,s=document.createElement('i');s.style.cssText='left:'+Math.random()*100+'%;top:'+Math.random()*52+'%;width:'+z+'px;height:'+z+'px;--t:'+(2+Math.random()*4)+'s;--dl:'+(-Math.random()*5)+'s';st.appendChild(s)}$('#home').prepend(st)}
const hr=$('#hrole'),full=D.role;let typed=0;if(!RM)hr.textContent='';
const typeRole=()=>{if(typed)return;typed=1;if(RM){hr.textContent=full;return}hr.textContent='';hr.classList.add('ty');let n=0;setTimeout(()=>{const t=setInterval(()=>{hr.textContent=full.slice(0,++n);if(n>=full.length)clearInterval(t)},62)},1300)};
new IntersectionObserver(es=>es.forEach(x=>{$('#home').classList.toggle('go',x.isIntersecting);if(x.isIntersecting)typeRole()}),{threshold:.3}).observe($('#home'));
const FK=[['projects','Projects'],['certs','Certificates'],['awards','Awards']];
const BK='M0 70Q0 48 22 48H218C244 48 240 0 266 0H458Q480 0 480 22V363Q480 385 458 385H22Q0 385 0 363Z',FRP='M0 127Q0 105 22 105H178C206 105 204 153 232 153H458Q480 153 480 175V363Q480 385 458 385H22Q0 385 0 363Z';
const DEFS='<svg class="fd-defs" aria-hidden="true"><defs><linearGradient id="gbk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3d404b"/><stop offset="1" stop-color="#1a1c25"/></linearGradient><clipPath id="cfr" clipPathUnits="objectBoundingBox"><path transform="scale(.0020833 .0025974)" d="'+FRP+'"/></clipPath></defs></svg>';
const MO='<svg viewBox="0 0 30 12" aria-hidden="true"><circle cx="6" cy="6" r="4"/><circle cx="15" cy="6" r="4"/><circle cx="24" cy="6" r="4"/></svg>';
$('#folders').innerHTML=DEFS+FK.map(([k,nm],fi)=>{const Ls=D[k],n=Math.min(4,Ls.length);
return '<div class="fd rv" data-k="'+k+'" tabindex="0" role="button" aria-expanded="false" aria-label="Buka folder '+nm+'" style="--k:'+fi+'">'+
'<svg class="sh bk" viewBox="0 0 480 385" preserveAspectRatio="none" aria-hidden="true"><path d="'+BK+'" fill="url(#gbk)" stroke="rgba(255,255,255,.14)" vector-effect="non-scaling-stroke"/></svg>'+
'<div class="pks">'+Ls.slice(0,n).map((x,i)=>'<div class="pk" data-i="'+i+'" style="--j:'+i+'">'+(x.img?'<img src="'+E(x.img)+'" alt="'+E(x.t)+'" loading="lazy" decoding="async">':'<div class="ph">'+PH+'</div>')+'<span class="cp">'+E(x.t)+'</span></div>').join('')+'</div>'+
'<div class="fr"><div class="gl"></div><svg class="sh" viewBox="0 0 480 385" preserveAspectRatio="none" aria-hidden="true"><path d="'+FRP+'" vector-effect="non-scaling-stroke"/></svg><div class="lbl"><b>'+Ls.length+'</b><span>'+nm+'</span></div><span class="mo" title="Lihat semua '+nm+'">'+MO+'</span></div></div>'}).join('');
const fw=$('#folders'),fds=$$('.fd');
const setOpen=(f,o)=>{f.classList.toggle('open',o);f.setAttribute('aria-expanded',o)};
const closeAll=()=>fds.forEach(f=>setOpen(f,false));
fw.addEventListener('click',e=>{const f=e.target.closest('.fd');if(!f)return;const pk=e.target.closest('.pk'),isOpen=f.classList.contains('open');
if(pk&&isOpen){openLB(f.dataset.k,+pk.dataset.i,f);return}
if(isOpen&&e.target.closest('.mo')){const b=$('#seg [data-t="'+f.dataset.k+'"]');b&&b.click();closeAll();$('#portfolio').scrollIntoView({behavior:'smooth'});return}
closeAll();if(!isOpen){setOpen(f,true);setTimeout(()=>{const r=f.getBoundingClientRect(),up=r.width*.34;if(r.top-up<90||r.bottom>innerHeight-24)scrollTo({top:scrollY+r.top-up-(innerHeight-(r.height+up))/2,behavior:'smooth'})},80)}});
document.addEventListener('click',e=>{if(!e.target.closest('.fd')&&!e.target.closest('.lb'))closeAll()});
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&(e.target.classList.contains('fd')||e.target.classList.contains('pc'))){e.preventDefault();e.target.click()}});
$('#panels').addEventListener('click',e=>{const c=e.target.closest('.pc');if(!c)return;const pj=c.dataset.k==='projects'&&D.projects[+c.dataset.i];if(pj&&pj.id&&window.APPX){RT.go(window.APPX.url(pj.id));return}openLB(c.dataset.k,+c.dataset.i,c)});
const lb=document.createElement('div');lb.className='lb';lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');
lb.innerHTML='<button class="lx" aria-label="Tutup">✕</button><button class="lprev" aria-label="Sebelumnya">‹</button><button class="lnext" aria-label="Berikutnya">›</button><figure><div class="im"></div><figcaption><span class="lc"></span><b></b><p></p><div class="lt"></div></figcaption></figure>';
document.body.appendChild(lb);
const q=s=>lb.querySelector(s);let LK='',LI=0,LF=null;
const showLB=()=>{const Ls=D[LK],x=Ls[LI],im=q('.im');
im.innerHTML=x.img?'<img src="'+E(x.img)+'" alt="'+E(x.t)+'">':'<div class="lph">'+PH+'<span>Memuat gambar…</span></div>';
im.style.animation='none';im.offsetWidth;im.style.animation='';
q('b').textContent=x.t;q('p').textContent=x.d;q('.lc').textContent=(LI+1)+' / '+Ls.length;q('.lt').innerHTML=x.tags.map(t=>'<span class="chip">'+E(t)+'</span>').join('')};
const openLB=(k,i,from)=>{LK=k;LI=i;LF=from;showLB();lb.classList.add('on');document.body.style.overflow='hidden';q('.lx').focus({preventScroll:true})};
const closeLB=()=>{lb.classList.remove('on');document.body.style.overflow='';LF&&LF.focus({preventScroll:true})};
const stepLB=d=>{const n=D[LK].length;LI=(LI+d+n)%n;showLB()};
q('.lx').onclick=closeLB;q('.lprev').onclick=()=>stepLB(-1);q('.lnext').onclick=()=>stepLB(1);
lb.addEventListener('click',e=>{if(e.target===lb||e.target.tagName==='FIGURE')closeLB()});
addEventListener('keydown',e=>{if(!lb.classList.contains('on'))return;if(e.key==='Escape')closeLB();if(e.key==='ArrowLeft')stepLB(-1);if(e.key==='ArrowRight')stepLB(1)});
let sx=0;lb.addEventListener('pointerdown',e=>sx=e.clientX);lb.addEventListener('pointerup',e=>{const d=e.clientX-sx;if(Math.abs(d)>60&&e.target.closest('figure'))stepLB(d<0?1:-1)});
const io=new IntersectionObserver(es=>es.forEach(x=>{const e=x.target;
if(x.isIntersecting)e.classList.add('in');
else{e.style.setProperty('--dy',(x.boundingClientRect.top<0?-34:34)+'px');e.classList.remove('in')}}),{threshold:.14,rootMargin:'0px 0px -6% 0px'});
$$('.rv,.rvx,.inter,#gal').forEach(e=>RM?e.classList.add('in'):io.observe(e));
const pgb=document.createElement('div');pgb.id='pg';document.body.appendChild(pgb);
const sunEl=$('#home .sun'),m1=$('#home .m'),m2=$('#home .m2'),itx=$('#inter'),its=$('#inter span');
let ty=scrollY,sy=ty,raf=0;
const tick=()=>{raf=0;sy+=(ty-sy)*.12;if(Math.abs(ty-sy)<.1)sy=ty;const h=innerHeight,p=Math.min(1,sy/(h*.7));
hh.style.opacity=1-p;hh.style.transform='translate3d(0,'+sy*.28+'px,0) scale('+(1-p*.1)+')';
if(sunEl)sunEl.style.translate='0 '+sy*.4+'px';if(m1)m1.style.transform='translate3d(0,'+sy*.1+'px,0)';if(m2)m2.style.transform='translate3d(0,'+sy*.18+'px,0)';
pgb.style.transform='scaleX('+Math.min(1,sy/Math.max(1,document.documentElement.scrollHeight-h))+')';
const r=itx.getBoundingClientRect();if(r.bottom>-h&&r.top<h*2){const dx=(h/2-(r.top+r.height/2))*.2,mx=innerWidth*.6;its.style.transform='translate3d('+Math.max(-mx,Math.min(mx,dx))+'px,0,0)'}
if(sy!==ty)raf=requestAnimationFrame(tick)};
if(!RM){addEventListener('scroll',()=>{ty=scrollY;if(!raf)raf=requestAnimationFrame(tick)},{passive:true});tick()}
if(!TOUCH&&!RM){const g=document.createElement('div');g.id='glow';document.body.appendChild(g);
addEventListener('pointermove',e=>{g.style.opacity=1;g.style.transform='translate3d('+e.clientX+'px,'+e.clientY+'px,0)'},{passive:true});
document.documentElement.addEventListener('mouseleave',()=>g.style.opacity=0);
$$('.btn').forEach(b=>{b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.setProperty('--mx',(e.clientX-r.left-r.width/2)*.16+'px');b.style.setProperty('--my',(e.clientY-r.top-r.height/2)*.22+'px')});b.addEventListener('pointerleave',()=>{b.style.setProperty('--mx','0px');b.style.setProperty('--my','0px')})});
const pn=$('#panels');pn.addEventListener('pointermove',e=>{const c=e.target.closest('.pc');if(!c)return;const r=c.getBoundingClientRect(),px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;c.style.transform='perspective(800px) rotateY('+px*9+'deg) rotateX('+-py*9+'deg) translateY(-6px)'});
pn.addEventListener('mouseout',e=>{const c=e.target.closest('.pc');if(c&&!c.contains(e.relatedTarget))c.style.transform=''})}
