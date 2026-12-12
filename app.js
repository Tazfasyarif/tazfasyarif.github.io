/* App Projects: tampilan ala aplikasi (layar penuh) dengan routing hash.
     #/projects                  -> daftar semua project
     #/projects/<project>        -> detail project + produk di dalamnya
     #/projects/<project>/<prod> -> detail produk
   Data dari site-data.js (SITE) kalau ada, kalau tidak dari projects-data.js (APPDATA). Semua data lewat objek `api` di bawah, jadi nanti tinggal
   diganti ke fetch() kalau sudah pakai backend, tampilan tidak perlu diubah. */
(function(){
'use strict';
const DB=()=>window.SITE&&Array.isArray(window.SITE.projects)?{projects:window.SITE.projects,meta:window.SITE.meta||{}}:(window.APPDATA||{projects:[],meta:{}});
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ls={get(k,d){try{const v=localStorage.getItem(k);return v===null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const IC={back:'M19 12H5M12 19l-7-7 7-7',grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',list:'M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01',search:'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16M21 21l-4.3-4.3',box:'M21 8l-9-5-9 5v8l9 5 9-5zM3 8l9 5 9-5M12 13v8',folder:'M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z',ext:'M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5',code:'M8 8l-5 4 5 4M16 8l5 4-5 4M14 4l-4 16',check:'M5 13l4 4L19 7',chev:'M9 6l6 6-6 6',doc:'M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6',mail:'M3 5h18v14H3zM3 6l9 7 9-7',dl:'M12 4v12M7 11l5 5 5-5M4 20h16',cart:'M3 4h2l2.4 10.2a1 1 0 0 0 1 .8h8.7a1 1 0 0 0 1-.8L20 8H6M9 20a1 1 0 1 0 0-.01M17 20a1 1 0 1 0 0-.01',home:'M3 11l9-8 9 8v9a2 2 0 0 1-2 2h-4v-7H9v7H5a2 2 0 0 1-2-2z'};
const ic=(n,s=18)=>'<svg class="ic" width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+IC[n]+'"/></svg>';
const ST={'Selesai':'ok','Berjalan':'run','Konsep':'idea'};
const LINKS=[['demo','Live Demo','ext'],['repo','Repository','code'],['docs','Dokumentasi','doc'],['contact','Hubungi','mail'],['buy','Order','cart'],['download','Unduh','dl']];
const hex=c=>/^#[0-9a-f]{3,8}$/i.test(c||'')?c:null,safeUrl=u=>/^(https?:\/\/|mailto:)/i.test(u||'')?u:'';
const ORIG_TITLE=document.title;

/* ---------- data ---------- */
const api={
 /* GANTI di sini kalau nanti pakai backend, mis.  all:()=>fetch('/api/projects').then(r=>r.json()) */
 all:()=>Promise.resolve(norm(DB().projects||[]))
};
const norm=list=>list.map(p=>{const c=[hex(p.c&&p.c[0])||'#4c82ff',hex(p.c&&p.c[1])||'#7650ee'];
 return Object.assign({},p,{c,tags:p.tags||[],features:p.features||[],links:p.links||{},cat:p.cat||'Lainnya',status:p.status||'Konsep',
  products:(p.products||[]).map(x=>Object.assign({},x,{c:[hex(x.c&&x.c[0])||c[0],hex(x.c&&x.c[1])||c[1]],features:x.features||[],specs:x.specs||[],gallery:(x.gallery||[]).filter(Boolean),links:x.links||{}}))})});

/* ---------- state & shell ---------- */
const S={q:'',cat:'Semua',pq:'',layout:ls.get('ap-layout','grid')==='list'?'list':'grid'};
let app,main,bc,side,prog,isOpen=false,tok=0,first=true,DATA=[],closeT=0;
const build=()=>{app=document.createElement('div');app.id='app';app.hidden=true;app.setAttribute('role','region');app.setAttribute('aria-label','Aplikasi Projects');
 app.innerHTML='<div class="ap-bar"><button type="button" class="ap-x" data-act="exit" aria-label="Kembali ke website">'+ic('back')+'<span>Website</span></button><div class="ap-bc" role="navigation" aria-label="Breadcrumb"></div><div class="ap-prog" aria-hidden="true"><i></i></div></div>'+
  '<div class="ap-body"><aside class="ap-side" aria-label="Explorer project"></aside><main class="ap-main" tabindex="-1"></main></div>';
 document.body.appendChild(app);main=app.querySelector('.ap-main');bc=app.querySelector('.ap-bc');side=app.querySelector('.ap-side');prog=app.querySelector('.ap-prog i')};

const open=()=>{clearTimeout(closeT);if(isOpen)return;isOpen=true;app.hidden=false;document.documentElement.classList.add('app-open');requestAnimationFrame(()=>requestAnimationFrame(()=>app.classList.add('on')));document.dispatchEvent(new CustomEvent('app-toggle',{detail:true}))};
const close=()=>{if(!isOpen)return;isOpen=false;tok++;app.classList.remove('on');document.documentElement.classList.remove('app-open');document.title=ORIG_TITLE;document.dispatchEvent(new CustomEvent('app-toggle',{detail:false}));closeT=setTimeout(()=>{if(!isOpen)app.hidden=true},380)};
const exit=()=>{if(/^#\/projects/.test(location.hash))history.pushState(null,'',location.pathname+location.search);close()};

/* ---------- loading ---------- */
const pStart=()=>{prog.style.transition='none';prog.style.opacity='1';prog.style.transform='scaleX(0)';prog.offsetWidth;prog.style.transition='transform 1s cubic-bezier(.1,.7,.2,1)';prog.style.transform='scaleX(.84)'};
const pEnd=()=>{prog.style.transition='transform .25s ease-out,opacity .4s .25s';prog.style.transform='scaleX(1)';prog.style.opacity='0'};
const sk=(w,h,x)=>'<i class="ask" style="width:'+w+';height:'+h+(x||'')+'"></i>';
const SKEL={
 home:()=>'<div class="ap-in v-load">'+sk('220px','34px')+sk('min(420px,80%)','14px',';margin-top:12px')+'<div class="ap-grid" style="margin-top:28px">'+Array(6).fill('<div class="pcard ask-card">'+sk('100%','0',';aspect-ratio:16/9;border-radius:0')+'<div class="abd">'+sk('40%','10px')+sk('75%','18px',';margin-top:12px')+sk('95%','12px',';margin-top:12px')+sk('60%','12px',';margin-top:8px')+'</div></div>').join('')+'</div></div>',
 project:()=>'<div class="ap-in v-load">'+sk('100%','230px',';border-radius:22px')+'<div style="display:grid;grid-template-columns:2fr 1fr;gap:20px;margin-top:22px" class="ask-cols"><div>'+sk('40%','22px')+sk('100%','14px',';margin-top:14px')+sk('90%','14px',';margin-top:8px')+'<div class="ap-grid" style="margin-top:26px">'+Array(2).fill('<div class="pcard ask-card">'+sk('100%','0',';aspect-ratio:16/9;border-radius:0')+'<div class="abd">'+sk('70%','16px')+sk('90%','12px',';margin-top:10px')+'</div></div>').join('')+'</div></div><div>'+sk('100%','160px',';border-radius:18px')+'</div></div></div>',
 product:()=>'<div class="ap-in v-load"><div style="display:grid;grid-template-columns:1.1fr 1fr;gap:26px" class="ask-cols">'+sk('100%','0',';aspect-ratio:4/3;border-radius:20px')+'<div>'+sk('35%','12px')+sk('80%','30px',';margin-top:14px')+sk('100%','14px',';margin-top:18px')+sk('92%','14px',';margin-top:8px')+sk('60%','44px',';margin-top:24px;border-radius:12px')+'</div></div></div>'};

/* ---------- potongan tampilan ---------- */
const cover=(o,big)=>{const c=o.c;return '<div class="cv" style="--c1:'+c[0]+';--c2:'+c[1]+'">'+(o.img?'<img src="'+esc(o.img)+'" alt="" loading="lazy" decoding="async">':'<b>'+esc((o.t||'?').trim().charAt(0).toUpperCase())+'</b>')+'</div>'};
const stat=s=>s?'<span class="st st-'+(ST[s]||'idea')+'"><i></i>'+esc(s)+'</span>':'';
const tags=(a,n)=>a&&a.length?'<div class="tg">'+a.slice(0,n||99).map(t=>'<span>'+esc(t)+'</span>').join('')+(n&&a.length>n?'<span class="more">+'+(a.length-n)+'</span>':'')+'</div>':'';
const btns=l=>{const r=LINKS.filter(k=>safeUrl(l&&l[k[0]])).map((k,i)=>'<a class="abtn'+(i?' g':'')+'" href="'+esc(safeUrl(l[k[0]]))+'" target="_blank" rel="noopener noreferrer">'+ic(k[2],16)+k[1]+'</a>');return r.length?'<div class="abtns">'+r.join('')+'</div>':''};
const pCard=(p,i)=>'<a class="pcard" href="#/projects/'+encodeURIComponent(p.id)+'" style="--i:'+Math.min(i,10)+';--c1:'+p.c[0]+';--c2:'+p.c[1]+'">'+cover(p)+stat(p.status)+
 '<div class="abd"><small class="cat">'+esc(p.cat)+(p.year?' · '+esc(p.year):'')+'</small><h3>'+esc(p.t)+'</h3><p>'+esc(p.d||'')+'</p>'+tags(p.tags,3)+'</div>'+
 '<div class="ft"><span>'+ic('box',15)+p.products.length+' produk</span><i class="go">'+ic('chev',16)+'</i></div></a>';
const prCard=(p,x,i)=>'<a class="pcard prc" href="#/projects/'+encodeURIComponent(p.id)+'/'+encodeURIComponent(x.id)+'" style="--i:'+Math.min(i,10)+';--c1:'+x.c[0]+';--c2:'+x.c[1]+'">'+cover(x)+(x.badge?'<span class="bg">'+esc(x.badge)+'</span>':'')+
 '<div class="abd"><h3>'+esc(x.t)+'</h3><p>'+esc(x.d||'')+'</p></div><div class="ft"><span>'+(x.price?esc(x.price):stat(x.status)||'Lihat detail')+'</span><i class="go">'+ic('chev',16)+'</i></div></a>';
const match=(p,q)=>{if(!q)return true;const h=(p.t+' '+p.d+' '+p.cat+' '+p.tags.join(' ')+' '+p.products.map(x=>x.t).join(' ')).toLowerCase();return q.toLowerCase().split(/\s+/).every(w=>h.includes(w))};
const empty=m=>'<div class="empty">'+ic('search',28)+'<b>'+m+'</b><span>Coba kata kunci atau filter lain.</span></div>';

/* ---------- tampilan ---------- */
const vHome=()=>{const cats=['Semua'].concat([...new Set(DATA.map(p=>p.cat))]),np=DATA.reduce((a,p)=>a+p.products.length,0),m=DB().meta||{};
 return '<div class="ap-in v"><header class="ahd"><div><h1>'+esc(m.title||'Projects')+'</h1><p>'+esc(m.subtitle||'')+'</p></div><div class="stats"><span><b>'+DATA.length+'</b>Project</span><span><b>'+np+'</b>Produk</span></div></header>'+
 '<div class="tools"><label class="srch">'+ic('search',17)+'<input id="apQ" type="search" placeholder="Cari project atau produk" autocomplete="off" value="'+esc(S.q)+'" aria-label="Cari project atau produk"></label>'+
 '<div class="seg2" role="group" aria-label="Tampilan"><button type="button" data-act="layout" data-l="grid" class="'+(S.layout==='grid'?'on':'')+'" aria-label="Tampilan grid">'+ic('grid',17)+'</button><button type="button" data-act="layout" data-l="list" class="'+(S.layout==='list'?'on':'')+'" aria-label="Tampilan daftar">'+ic('list',17)+'</button></div></div>'+
 '<div class="achips" id="apCats">'+cats.map(c=>'<button type="button" data-act="cat" data-cat="'+esc(c)+'" class="achip'+(S.cat===c?' on':'')+'">'+esc(c)+'</button>').join('')+'</div>'+
 '<div class="ap-grid'+(S.layout==='list'?' list':'')+'" id="apGrid">'+gridHome()+'</div></div>'};
const gridHome=()=>{const r=DATA.filter(p=>(S.cat==='Semua'||p.cat===S.cat)&&match(p,S.q));return r.length?r.map(pCard).join(''):empty('Project tidak ditemukan')};

const dlr=(k,v,raw)=>v?'<dt>'+k+'</dt><dd>'+(raw?v:esc(v))+'</dd>':'';
const vProject=p=>{const n=DATA.indexOf(p);
 return '<div class="ap-in v"><section class="hero" style="--c1:'+p.c[0]+';--c2:'+p.c[1]+'">'+(p.img?'<img src="'+esc(p.img)+'" alt="" decoding="async">':'')+'<div class="ahi"><div class="bds"><span class="pill">'+esc(p.cat)+'</span>'+stat(p.status)+'</div><h1>'+esc(p.t)+'</h1><p>'+esc(p.d||'')+'</p>'+btns(p.links)+'</div></section>'+
 '<div class="acols"><div class="mc">'+(p.long?'<div class="acard"><h2>Tentang project</h2><p class="alg">'+esc(p.long)+'</p></div>':'')+
 '<div class="sec"><h2>Produk <em>'+p.products.length+'</em></h2>'+(p.products.length>3?'<label class="srch sm">'+ic('search',16)+'<input id="apPq" type="search" placeholder="Cari produk" autocomplete="off" value="'+esc(S.pq)+'" aria-label="Cari produk"></label>':'')+'</div>'+
 '<div class="ap-grid" id="apProds">'+gridProds(p)+'</div></div>'+
 '<aside class="rc"><div class="acard"><h2>Detail</h2><dl class="dl">'+dlr('Status',stat(p.status),1)+dlr('Kategori',p.cat)+dlr('Tahun',p.year)+dlr('Peran',p.role)+dlr('Produk',p.products.length?String(p.products.length):'')+'</dl></div>'+
 (p.tags.length?'<div class="acard"><h2>Tech stack</h2>'+tags(p.tags)+'</div>':'')+
 (p.features.length?'<div class="acard"><h2>Fitur utama</h2><ul class="ck">'+p.features.map(f=>'<li>'+ic('check',15)+esc(f)+'</li>').join('')+'</ul></div>':'')+'</aside></div></div>'};
const gridProds=p=>{const q=S.pq.trim().toLowerCase(),r=p.products.filter(x=>!q||(x.t+' '+x.d+' '+(x.badge||'')).toLowerCase().includes(q));return r.length?r.map((x,i)=>prCard(p,x,i)).join(''):empty(p.products.length?'Produk tidak ditemukan':'Belum ada produk')};

const vProduct=(p,x)=>{const k=p.products.indexOf(x),pv=p.products[k-1],nx=p.products[k+1],imgs=[x.img].concat(x.gallery).filter(Boolean),u=o=>'#/projects/'+encodeURIComponent(p.id)+'/'+encodeURIComponent(o.id);
 return '<div class="ap-in v"><div class="pgrid"><div class="media"><div class="main" id="apMedia" style="--c1:'+x.c[0]+';--c2:'+x.c[1]+'">'+(imgs.length?'<img src="'+esc(imgs[0])+'" alt="'+esc(x.t)+'" decoding="async">':'<b>'+esc(x.t.trim().charAt(0).toUpperCase())+'</b><small class="ld">Memuat foto…</small>')+'</div>'+
 (imgs.length>1?'<div class="thumbs">'+imgs.map((s,i)=>'<button type="button" data-act="thumb" data-src="'+esc(s)+'" class="'+(i?'':'on')+'" aria-label="Foto '+(i+1)+'"><img src="'+esc(s)+'" alt="" loading="lazy" decoding="async"></button>').join('')+'</div>':'')+'</div>'+
 '<div class="info"><a class="back" href="#/projects/'+encodeURIComponent(p.id)+'">'+ic('folder',15)+esc(p.t)+'</a><h1>'+esc(x.t)+'</h1><div class="bds">'+(x.badge?'<span class="pill">'+esc(x.badge)+'</span>':'')+stat(x.status)+(x.price?'<span class="price">'+esc(x.price)+'</span>':'')+'</div>'+
 '<p class="alg">'+(x.long||x.d?esc(x.long||x.d):'<i class="skl"></i><i class="skl s"></i>')+'</p>'+btns(x.links)+'</div></div>'+
 (x.features.length||x.specs.length?'<div class="cols2">'+(x.features.length?'<div class="acard"><h2>Fitur</h2><ul class="ck">'+x.features.map(f=>'<li>'+ic('check',15)+esc(f)+'</li>').join('')+'</ul></div>':'')+
 (x.specs.length?'<div class="acard"><h2>Spesifikasi</h2><dl class="dl">'+x.specs.map(s=>'<dt>'+esc(s[0])+'</dt><dd>'+esc(s[1])+'</dd>').join('')+'</dl></div>':'')+'</div>':'')+
 '<div class="apn" role="navigation" aria-label="Produk lain">'+(pv?'<a href="'+u(pv)+'" class="pv">'+ic('back',16)+'<span><small>Sebelumnya</small>'+esc(pv.t)+'</span></a>':'<i></i>')+(nx?'<a href="'+u(nx)+'" class="nx"><span><small>Berikutnya</small>'+esc(nx.t)+'</span>'+ic('chev',16)+'</a>':'<i></i>')+'</div></div>'};

/* ---------- explorer & breadcrumb ---------- */
const explorer=(pid,prid)=>'<div class="albl">Explorer</div><a class="tr tr-h'+(!pid?' on':'')+'" href="#/projects">'+ic('home',16)+'<span>Semua project</span><em>'+DATA.length+'</em></a>'+
 DATA.map(p=>'<div class="tg2"><a class="tr'+(p.id===pid?' on':'')+'" href="#/projects/'+encodeURIComponent(p.id)+'"><i class="dot" style="background:linear-gradient(135deg,'+p.c[0]+','+p.c[1]+')"></i><span>'+esc(p.t)+'</span><em>'+p.products.length+'</em></a>'+
  (p.id===pid&&p.products.length?'<div class="tc">'+p.products.map(x=>'<a class="tr sm'+(x.id===prid?' on':'')+'" href="#/projects/'+encodeURIComponent(p.id)+'/'+encodeURIComponent(x.id)+'">'+ic('box',14)+'<span>'+esc(x.t)+'</span></a>').join('')+'</div>':'')+'</div>').join('');
const crumbs=(p,x)=>{const a=[['#/projects','Projects']];if(p)a.push(['#/projects/'+encodeURIComponent(p.id),p.t]);if(x)a.push(['',x.t]);
 return a.map((c,i)=>i===a.length-1?'<span aria-current="page">'+esc(c[1])+'</span>':'<a href="'+c[0]+'">'+esc(c[1])+'</a>').join('<i>/</i>')};

/* ---------- router ---------- */
const parse=()=>{const m=location.hash.match(/^#\/projects(?:\/([^/]+))?(?:\/([^/]+))?\/?$/);if(!m)return null;const d=s=>{try{return s?decodeURIComponent(s):null}catch(e){return s}};return {pid:d(m[1]),prid:d(m[2])}};
const route=()=>{const r=parse();if(!r){close();return}
 open();const t=++tok,view=r.prid?'product':r.pid?'project':'home',wait=first?700:430;first=false;
 main.innerHTML=SKEL[view]();pStart();
 Promise.all([api.all(),new Promise(res=>setTimeout(res,wait))]).then(([all])=>{if(t!==tok)return;DATA=all;
  const p=r.pid&&DATA.find(z=>z.id===r.pid),x=p&&r.prid&&p.products.find(z=>z.id===r.prid);let html,title='Projects';
  if(r.pid&&!p||r.prid&&!x){html='<div class="ap-in v"><div class="empty big">'+ic('folder',34)+'<b>'+(r.pid&&!p?'Project':'Produk')+' tidak ditemukan</b><span>Link-nya mungkin salah atau datanya sudah dipindah.</span><a class="abtn" href="#/projects">Ke daftar project</a></div></div>'}
  else if(x){html=vProduct(p,x);title=x.t+' · '+p.t}else if(p){html=vProject(p);title=p.t}else html=vHome();
  S.pq='';main.innerHTML=html;side.innerHTML=explorer(p&&p.id,x&&x.id);bc.innerHTML=crumbs(p,x);document.title=title+' | '+ORIG_TITLE.split('|')[0].trim();
  main.scrollTop=0;main.focus({preventScroll:true});pEnd()})};

/* ---------- interaksi ---------- */
const bind=()=>{
 app.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act;
  if(a==='exit')exit();
  else if(a==='layout'){S.layout=b.dataset.l;ls.set('ap-layout',S.layout);app.querySelectorAll('[data-act=layout]').forEach(x=>x.classList.toggle('on',x===b));const g=app.querySelector('#apGrid');g&&g.classList.toggle('list',S.layout==='list')}
  else if(a==='cat'){S.cat=b.dataset.cat;app.querySelectorAll('[data-act=cat]').forEach(x=>x.classList.toggle('on',x===b));const g=app.querySelector('#apGrid');if(g)g.innerHTML=gridHome()}
  else if(a==='thumb'){const m=app.querySelector('#apMedia'),im=m&&m.querySelector('img');if(im){im.src=b.dataset.src}app.querySelectorAll('[data-act=thumb]').forEach(x=>x.classList.toggle('on',x===b))}});
 app.addEventListener('error',e=>{const im=e.target;if(!im||im.tagName!=='IMG')return;const th=im.closest('.thumbs button');if(th){th.remove();return}
  const box=im.closest('.cv,.main,.hero');if(!box)return;im.remove();if(box.classList.contains('hero')||box.querySelector('b'))return;
  const t=box.classList.contains('main')?app.querySelector('.info h1'):(box.closest('a')&&box.closest('a').querySelector('h3')),l=esc(((t&&t.textContent)||'?').trim().charAt(0).toUpperCase());
  box.insertAdjacentHTML('afterbegin','<b>'+l+'</b>'+(box.classList.contains('main')?'<small>Foto tidak dapat dimuat</small>':''))},true);
 app.addEventListener('input',e=>{
  if(e.target.id==='apQ'){S.q=e.target.value;const g=app.querySelector('#apGrid');if(g)g.innerHTML=gridHome()}
  else if(e.target.id==='apPq'){S.pq=e.target.value;const r=parse(),p=r&&DATA.find(z=>z.id===r.pid),g=app.querySelector('#apProds');if(p&&g)g.innerHTML=gridProds(p)}});
 document.addEventListener('keydown',e=>{if(!isOpen||e.key!=='Escape'||document.querySelector('.gs-sb.gs-open')||document.querySelector('.lb.on'))return;
  const r=parse();if(!r)return;e.preventDefault();if(r.prid)location.hash='#/projects/'+encodeURIComponent(r.pid);else if(r.pid)location.hash='#/projects';else exit()});
 addEventListener('hashchange',route)};

const init=()=>{build();bind();window.APPX={open:()=>{location.hash='#/projects'},exit,isOpen:()=>isOpen,url:(p,x)=>'#/projects/'+encodeURIComponent(p)+(x?'/'+encodeURIComponent(x):'')};if(parse())route()};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
