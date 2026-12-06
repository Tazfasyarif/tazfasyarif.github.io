/* Glassy Sidebar V10 (React) */
(function(){
const {useState,useEffect,useRef}=React,h=(t,p,...c)=>React.createElement(t,p&&p.className?Object.assign({},p,{className:p.className.split(' ').filter(Boolean).map(x=>'gs-'+x).join(' ')}):p,...c);
const DD=typeof D!=='undefined'?D:{},cnt=k=>DD[k]?DD[k].length:0;
const TG={home:'#home',about:'#about',education:'#edu',experience:'#exp',portfolio:'#portfolio',gallery:'#gal',contact:'#contact'},CK=['projects','certs','awards'];
const ACC={aurora:'#2f66f5',emerald:'#0f9e76',sunset:'#e8583a',violet:'#7650ee'};
const P={home:'M3 11l9-8 9 8v9a2 2 0 0 1-2 2h-4v-7H9v7H5a2 2 0 0 1-2-2z',user:'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8',cap:'M22 10L12 5 2 10l10 5 10-5zM6 12v5c3 2 9 2 12 0v-5',brief:'M3 7h18v13H3zM8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18',grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',image:'M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM8.5 10a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3M21 15l-5-5L5 21',mail:'M3 5h18v14H3zM3 6l9 7 9-7',search:'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16M21 21l-4.3-4.3',chev:'M15 18l-6-6 6-6',plus:'M12 5v14M5 12h14',menu:'M4 7h16M4 12h16M4 17h10',set:'M4 7h9M17 7h3M4 17h3M11 17h9M15 7m-2 0a2 2 0 1 0 4 0a2 2 0 1 0-4 0M9 17m-2 0a2 2 0 1 0 4 0a2 2 0 1 0-4 0',share:'M18 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6M6 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6M18 22a3 3 0 1 0 0-6 3 3 0 0 0 0 6M8.6 13.5l6.8 4M15.4 6.5l-6.8 4',upload:'M12 16V4M7 9l5-5 5 5M4 20h16',lock:'M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4',leaf:'M5 19c0-8 5-14 15-14 0 10-6 15-14 15M5 19c3-5 6-8 10-10',dots:'M5 12h.01M12 12h.01M19 12h.01',check:'M5 13l4 4L19 7',close:'M6 6l12 12M18 6L6 18'};
const Ic=({n,s=20,w=1.9})=>h('svg',{width:s,height:s,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:w,strokeLinecap:'round',strokeLinejoin:'round','aria-hidden':true},h('path',{d:P[n]}));
const T=[{id:'aurora',n:'Aurora Blue',c:['#6aa6ff','#1e4fd8']},{id:'emerald',n:'Emerald',c:['#4ee0b0','#0a7a5e']},{id:'sunset',n:'Sunset',c:['#ff9a62','#c22a5c']},{id:'violet',n:'Violet',c:['#b7a0ff','#5b32d6']}];
const NAV=[{id:'home',t:'Home',i:'home'},{id:'about',t:'About',i:'user'},{id:'education',t:'Education',i:'cap'},{id:'experience',t:'Experience',i:'brief'},{id:'portfolio',t:'Portfolio',i:'grid',b:cnt('projects')},{id:'gallery',t:'Gallery',i:'image'},{id:'contact',t:'Contact',i:'mail'}];
const KOL=[{id:'projects',t:'Projects',n:cnt('projects'),c:'#ffb340'},{id:'certs',t:'Certificates',n:cnt('certs'),c:'#34d399'},{id:'awards',t:'Awards',n:cnt('awards'),c:'#f472b6'}];
const ls={get(k,d){try{const v=localStorage.getItem(k);return v===null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const useMob=()=>{const m=()=>matchMedia('(max-width:1000px)').matches,[v,s]=useState(m);useEffect(()=>{const f=()=>s(m());addEventListener('resize',f);return()=>removeEventListener('resize',f)},[]);return v};
function App(){
const [theme,setTheme]=useState(()=>{const t=ls.get('gs-theme','aurora');return T.some(x=>x.id===t)?t:'aurora'});
const [act,setAct]=useState('home'),[col,setCol]=useState(()=>!!ls.get('gs-col',true)),[open,setOpen]=useState(false),[pop,setPop]=useState(null),[q,setQ]=useState('');
const [blur,setBlur]=useState(()=>+ls.get('gs-blur',24)||24),[calm,setCalm]=useState(()=>!!ls.get('gs-calm',false)),[toast,setToast]=useState('');
const mob=useMob(),sr=useRef(null),tm=useRef(0),lk=useRef(0),c=col&&!mob;
const nm=DD.name||'Tazfa Syarif',rl=DD.role||'Web Developer & Creative',ini=nm.split(' ').map(w=>w[0]).slice(0,2).join('').toUpperCase();
const tip=m=>{setToast(m);clearTimeout(tm.current);tm.current=setTimeout(()=>setToast(''),2200)};
useEffect(()=>{ls.set('gs-theme',theme)},[theme]);useEffect(()=>{ls.set('gs-col',col)},[col]);useEffect(()=>{ls.set('gs-blur',blur)},[blur]);useEffect(()=>{ls.set('gs-calm',calm)},[calm]);
useEffect(()=>{const k=e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();setOpen(true);setCol(false);setTimeout(()=>sr.current&&sr.current.focus(),120)}else if(e.key==='Escape'){setPop(null);setOpen(false)}};
const d=e=>{if(!e.target.closest('.gs-rb'))setPop(null);if(!matchMedia('(max-width:1000px)').matches&&!e.target.closest('.gs-sb'))setCol(true)};addEventListener('keydown',k);addEventListener('pointerdown',d);return()=>{removeEventListener('keydown',k);removeEventListener('pointerdown',d)}},[]);
const go=id=>{setAct(id);lk.current=Date.now()+1100;let el;
 if(CK.includes(id)){const b=document.querySelector('#seg [data-t="'+id+'"]');b&&b.click();el=document.querySelector('#portfolio')}
 else{el=document.querySelector(TG[id]);if(el&&(id==='education'||id==='experience'))el=el.closest('.cols>div')||el}
 if(mob)setOpen(false);
 if(el)setTimeout(()=>el.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'}),mob?120:0)};
useEffect(()=>{document.documentElement.style.setProperty('--blue',ACC[theme])},[theme]);
useEffect(()=>{let raf=0;const ids=['home','about','portfolio','gallery','contact'];
 const run=()=>{raf=0;if(Date.now()<lk.current)return;const L=innerHeight*.4;let cur='home';
  ids.forEach(id=>{const e=document.querySelector(TG[id]);if(e&&e.getBoundingClientRect().top<=L)cur=id});
  if(innerHeight+scrollY>=document.documentElement.scrollHeight-4)cur='contact';
  setAct(a=>{if(cur==='about'&&(a==='education'||a==='experience')){const x=document.querySelector('.cols');if(x){const r=x.getBoundingClientRect();if(r.top<=L&&r.bottom>=L)return a}}
   if(CK.includes(a)&&cur==='portfolio')return a;return cur})};
 const on=()=>{if(!raf)raf=requestAnimationFrame(run)};addEventListener('scroll',on,{passive:true});run();return()=>removeEventListener('scroll',on)},[]);
const f=x=>x.t.toLowerCase().includes(q.trim().toLowerCase()),nv=NAV.filter(f),kl=KOL.filter(f);
const all=[...NAV,...KOL],cur=all.find(x=>x.id===act)||NAV[0];
const It=(x,i,k)=>h('button',{key:x.id,className:'it'+(k?' kl':'')+(act===x.id?' on':''),style:{'--i':i},'aria-current':act===x.id?'page':undefined,onClick:()=>go(x.id)},
 k?h('i',{className:'dot',style:{background:x.c,color:x.c}}):h('span',{className:'ic'},h(Ic,{n:x.i})),
 h('span',{className:'tx'},x.t),
 x.b!=null?h('em',{className:'bd'},x.b):null,x.n!=null?h('em',{className:'cn'},x.n):null);
const rb=(key,label,icon,fn,extra)=>h('button',{className:'rbt'+(extra||''),'aria-label':label,title:label,onClick:fn},icon);
const tgl=()=>{if(mob)setOpen(false);else setCol(!col)};
return h('div',{className:'root'+(calm?' calm':''),'data-gs':theme,style:{'--blur':blur+'px'}},
 h('button',{className:'bg','aria-label':'Buka menu',onClick:()=>setOpen(true)},h(Ic,{n:'menu',s:22})),
 h('div',{className:'ov'+(open?' on':''),onClick:()=>setOpen(false)}),
 h('div',{className:'sb'+(c?' col':'')+(open?' open':''),role:'navigation','aria-label':'Navigasi utama'},
  h('div',{className:'pn'},
   h('div',{className:'hd'},h('div',{className:'logo'},h(Ic,{n:'leaf',s:24})),h('div',{className:'nm'},h('b',null,nm),h('small',null,'Portfolio workspace')),h('button',{className:'cv','aria-label':'Ciutkan sidebar',onClick:tgl},h(Ic,{n:'chev',s:18}))),
   h('label',{className:'se'},h(Ic,{n:'search',s:19}),h('input',{ref:sr,value:q,placeholder:'Cari menu',onChange:e=>setQ(e.target.value),'aria-label':'Cari menu'}),h('kbd',null,'\u2318K')),
   h('div',{className:'sc'},
    nv.map((x,i)=>It(x,i,false)),
    kl.length?h('div',{className:'sh'},h('span',null,'KOLEKSI'),h('button',{'aria-label':'Tambah koleksi',onClick:()=>tip('Tambah koleksi: segera hadir')},h(Ic,{n:'plus',s:18}))):null,
    kl.map((x,i)=>It(x,i+nv.length,true)),
    !nv.length&&!kl.length?h('div',{className:'emp'},'Menu tidak ditemukan. Coba kata kunci lain.'):null),
   h('div',{className:'ft'},
    h('div',{className:'pro'},h('span',{className:'ring'},h(Ic,{n:'lock',s:18})),h('div',null,h('b',null,'Mode Owner'),h('small',null,'Login untuk kelola foto')),h('button',{className:'up',onClick:()=>tip('Login owner: segera hadir')},'Masuk')),
    h('div',{className:'us'},h('div',{className:'av'},ini,h('i')),h('div',{className:'n'},h('b',null,nm),h('small',null,rl)),h('button',{className:'cv','aria-label':'Opsi akun',onClick:()=>tip('Opsi akun: segera hadir')},h(Ic,{n:'dots',s:18,w:3.2}))))),
  h('aside',{className:'rail'},
   rb('t','Ciutkan atau buka sidebar',h(Ic,{n:'menu'}),tgl,' pri'),
   h('div',{className:'rb'},rb('c','Mode warna',h('span',{className:'tri'},['#ffb340','#34d399','#f472b6'].map(x=>h('i',{key:x,style:{background:x}}))),()=>setPop(pop==='t'?null:'t'),pop==='t'?' on':''),
    pop==='t'&&h('div',{className:'po',role:'menu'},h('h4',null,'MODE WARNA'),T.map(x=>h('button',{key:x.id,className:'th',onClick:()=>{setTheme(x.id);setPop(null)}},h('span',{style:{background:'linear-gradient(135deg,'+x.c[0]+','+x.c[1]+')'}}),x.n,theme===x.id?h('em',null,h(Ic,{n:'check',s:18})):null)))),
   rb('u','Generator upload foto',h(Ic,{n:'upload'}),()=>tip('Generator upload foto: segera hadir')),
   rb('s','Bagikan',h(Ic,{n:'share'}),()=>{try{navigator.clipboard.writeText(location.href).then(()=>tip('Link disalin'),()=>tip('Tidak bisa menyalin link'))}catch(e){tip('Tidak bisa menyalin link')}}),
   h('div',{className:'rb'},rb('p','Pengaturan',h(Ic,{n:'set'}),()=>setPop(pop==='p'?null:'p'),pop==='p'?' on':''),
    pop==='p'&&h('div',{className:'po'},h('h4',null,'PENGATURAN'),
     h('div',{className:'row'},h('span',null,'Intensitas kaca'),h('span',null,blur)),
     h('div',{className:'row'},h('input',{type:'range',min:8,max:40,value:blur,'aria-label':'Intensitas kaca',onChange:e=>setBlur(+e.target.value)})),
     h('div',{className:'row'},h('span',null,'Kurangi animasi'),h('button',{className:'sw'+(calm?' on':''),role:'switch','aria-checked':calm,'aria-label':'Kurangi animasi',onClick:()=>setCalm(!calm)})))),
   h('span',{className:'vl'},cur.t))),
 toast?h('div',{className:'toast',role:'status'},toast):null);}
const mt=document.createElement('div');document.body.appendChild(mt);ReactDOM.createRoot(mt).render(h(App));
})();
