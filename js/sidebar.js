(function(){
const {useState,useEffect,useRef}=React,h=(t,p,...c)=>React.createElement(t,p&&p.className?Object.assign({},p,{className:p.className.split(' ').filter(Boolean).map(x=>'gs-'+x).join(' ')}):p,...c);
const DD=typeof D!=='undefined'?D:{},cnt=k=>DD[k]?DD[k].length:0;
const TG={home:'#home',about:'#about',education:'#edu',experience:'#exp',catalog:'#catalog',skills:'#skills',portfolio:'#portfolio',gallery:'#gal',contact:'#contact'},CK=['projects','certs','awards'];
const SPY=[['home','home'],['about','about'],['catalog','catalog'],['skills','skills'],['portfolio','portfolio'],['gal','gallery'],['contact','contact'],['ft','contact']];
const P={coin:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM15 9.5h-4.25a1.75 1.75 0 0 0 0 3.5h2.5a1.75 1.75 0 0 1 0 3.5H9M12 7.5v2M12 16.5v2',layers:'M12 2L2 7l10 5 10-5zM2 17l10 5 10-5M2 12l10 5 10-5',home:'M3 11l9-8 9 8v9a2 2 0 0 1-2 2h-4v-7H9v7H5a2 2 0 0 1-2-2z',user:'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8',cap:'M22 10L12 5 2 10l10 5 10-5zM6 12v5c3 2 9 2 12 0v-5',chart:'M5 20V11M12 20V4M19 20v-6M3 20h18',brief:'M3 7h18v13H3zM8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18',grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',image:'M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM8.5 10a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3M21 15l-5-5L5 21',mail:'M3 5h18v14H3zM3 6l9 7 9-7',search:'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16M21 21l-4.3-4.3',menu:'M4 7h16M4 12h16M4 17h10',set:'M4 7h9M17 7h3M4 17h3M11 17h9M15 7m-2 0a2 2 0 1 0 4 0a2 2 0 1 0-4 0M9 17m-2 0a2 2 0 1 0 4 0a2 2 0 1 0-4 0',share:'M18 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6M6 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6M18 22a3 3 0 1 0 0-6 3 3 0 0 0 0 6M8.6 13.5l6.8 4M15.4 6.5l-6.8 4',upload:'M12 16V4M7 9l5-5 5 5M4 20h16',file:'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h6',lock:'M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4',check:'M5 13l4 4L19 7',x:'M6 6l12 12M18 6L6 18',globe:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3',chev:'M6 9l6 6 6-6'};
const Ic=({n,s=20,w=1.9})=>h('svg',{width:s,height:s,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:w,strokeLinecap:'round',strokeLinejoin:'round','aria-hidden':true},h('path',{d:P[n]}));
const T=[{id:'aurora',n:'Aurora Blue',c:['#6aa6ff','#2f66f5'],a:'#2f66f5',b:'#4c82ff'},{id:'emerald',n:'Emerald',c:['#4ee0b0','#0f9e76'],a:'#0f9e76',b:'#2dd4a3'},{id:'sunset',n:'Sunset',c:['#ff9a62','#e8583a'],a:'#e8583a',b:'#ff8a5c'},{id:'violet',n:'Violet',c:['#b7a0ff','#7650ee'],a:'#7650ee',b:'#9a7bff'}];
const catN=()=>{const S=window.SITE;return S&&Array.isArray(S.catalog)?S.catalog.filter(x=>x&&String(x.t||'').trim()).length:-1},cn=catN();
const NAV=[{id:'home',t:'Home',i:'home'},{id:'about',t:'About',i:'user'},{id:'education',t:'Education',i:'cap'},{id:'experience',t:'Experience',i:'brief'},...(cn===0?[]:[{id:'catalog',t:'Katalog',i:'layers',b:cn>0?cn:undefined}]),{id:'skills',t:'Hard Skill',i:'chart'},{id:'portfolio',t:'Portfolio',i:'grid',b:cnt('projects')},{id:'gallery',t:'Gallery',i:'image'},{id:'kurs',t:'Kurs IDR',i:'coin'},{id:'contact',t:'Contact',i:'mail'}];
const KOL=[{id:'projects',t:'Projects',b:cnt('projects'),c:'#ffb340'},{id:'certs',t:'Certificates',b:cnt('certs'),c:'#34d399'},{id:'awards',t:'Awards',b:cnt('awards'),c:'#f472b6'}];
const ls={get(k,d){try{const v=localStorage.getItem(k);return v===null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};

const I=window.I18N||{lang:'id',langs:[],t:x=>x,set(){},on(){return()=>{}},name:c=>c},tt=x=>I.t(x);

function Mini(){
const [m,setM]=useState(()=>window.MPX?window.MPX.info():null),[pr,setPr]=useState(0),dr=useRef(false);
useEffect(()=>{let n=0,t=0;const sync=()=>{if(!window.MPX)return false;const i=window.MPX.info();setM(i);if(!dr.current)setPr(i.progress||0);return true},f=e=>{if(e.detail){setM(e.detail);if(!dr.current)setPr(e.detail.progress||0)}};
 document.addEventListener('mp-change',f);
 if(!sync())t=setInterval(()=>{if(sync()||++n>60)clearInterval(t)},200);
 return()=>{document.removeEventListener('mp-change',f);clearInterval(t)}},[]);
const pl=!!(m&&m.playing);
useEffect(()=>{if(!pl)return;const t=setInterval(()=>{if(window.MPX&&!dr.current){const i=window.MPX.info();setM(i);setPr(i.progress||0)}},250);return()=>clearInterval(t)},[pl]);
const X=window.MPX,ok=!!(m&&m.ready&&X),has=!!(m&&m.title);
const fm=s=>{s=Math.max(0,Math.floor(s||0));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
const cu=m&&m.cur||0,du=m&&m.dur||0;
const sv=(ch,x)=>h('svg',Object.assign({viewBox:'0 0 24 24',fill:'currentColor',stroke:'currentColor',strokeWidth:1.6,strokeLinejoin:'round',strokeLinecap:'round','aria-hidden':true},x),ch);
const bt=(k,label,fn,icon)=>h('button',{key:k,type:'button',className:'mi-b mi-'+k,'aria-label':label,disabled:!ok,onClick:fn},icon);
const note=sv([h('path',{key:1,d:'M9 18V5l11-2v13'}),h('circle',{key:2,cx:6,cy:18,r:3}),h('circle',{key:3,cx:17,cy:16,r:3})],{fill:'none',strokeWidth:1.8});
const ico=pl?sv([h('rect',{key:1,x:5.5,y:4,width:4.5,height:16,rx:1.4}),h('rect',{key:2,x:14,y:4,width:4.5,height:16,rx:1.4})]):sv([h('path',{key:1,d:'M7 4.5v15a1 1 0 0 0 1.5.9l12-7.5a1 1 0 0 0 0-1.8l-12-7.5A1 1 0 0 0 7 4.5z'})],{strokeWidth:.6});
const seek=e=>{const v=(+e.target.value)/1000;setPr(v);X&&X.seek(v)},end=()=>{dr.current=false};
return h('div',{className:'mini'+(pl?' on':'')+(ok?'':' off'),role:'group','aria-label':tt('Pemutar musik')},
 h('div',{className:'mi-top'},
  h('button',{type:'button',className:'mi-art','aria-label':pl?tt('Jeda'):tt('Putar'),disabled:!ok,onClick:()=>X&&X.toggle()},m&&m.cover?h('img',{src:m.cover,alt:'',decoding:'async'}):note),
  h('div',{className:'mi-mt'},h('div',{className:'mi-ti'},has?m.title:tt('Tidak Diputar')),h('div',{className:'mi-ar'},has?(m.artist||'')+(ok?'':' • '+tt('Audio belum tersedia')):tt('Pilih lagu di pemutar'))),
  X&&X.canAirplay&&ok?h('button',{type:'button',className:'mi-ap','aria-label':'AirPlay',onClick:()=>X.airplay()},sv([h('path',{key:1,d:'M7.5 15.6a6.5 6.5 0 1 1 9 0'}),h('path',{key:2,d:'M4.7 18.2a10.4 10.4 0 1 1 14.6 0'}),h('path',{key:3,d:'M12 14.2l4.6 5.6H7.4z'})],{fill:'none',strokeWidth:1.9})):
   h('div',{className:'mi-eq'+(pl?' on':''),'aria-hidden':true},h('i'),h('i'),h('i'),h('i'))),
 h('div',{className:'mi-sw'},
  h('input',{className:'mi-sk',type:'range',min:0,max:1000,value:Math.round(pr*1000),disabled:!ok,style:{'--p':(pr*100)+'%'},'aria-label':tt('Posisi lagu'),onChange:seek,onPointerDown:()=>{dr.current=true},onPointerUp:end,onPointerCancel:end,onBlur:end}),
  h('div',{className:'mi-tm'},h('span',null,fm(cu)),h('span',null,'-'+fm(Math.max(0,du-cu))))),
 h('div',{className:'mi-ctl'},
  bt('rw',tt('Sebelumnya'),()=>X&&X.prev(),sv([h('path',{key:1,d:'M19 5.2v13.6a.8.8 0 0 1-1.2.7L8 13.3a1.5 1.5 0 0 1 0-2.6l9.8-6.2a.8.8 0 0 1 1.2.7z'}),h('rect',{key:2,x:4,y:4.5,width:2.6,height:15,rx:1.2})])),
  bt('pp',pl?tt('Jeda'):tt('Putar'),()=>X&&X.toggle(),ico),
  bt('fw',tt('Berikutnya'),()=>X&&X.next(),sv([h('path',{key:1,d:'M5 5.2v13.6a.8.8 0 0 0 1.2.7L16 13.3a1.5 1.5 0 0 0 0-2.6L6.2 4.5A.8.8 0 0 0 5 5.2z'}),h('rect',{key:2,x:17.4,y:4.5,width:2.6,height:15,rx:1.2})]))))}
function App(){
const [theme,setTheme]=useState(()=>{const t=ls.get('gs-theme','aurora');return T.some(x=>x.id===t)?t:'aurora'});
const [act,setAct]=useState('home'),[open,setOpen]=useState(false),[tab,setTab]=useState(null),[q,setQ]=useState('');
const [calm,setCalm]=useState(()=>!!ls.get('gs-calm',false)),[fx,setFx]=useState(()=>!!ls.get('gs-fx',false)),[toast,setToast]=useState('');
const sr=useRef(null),tm=useRef(0),lk=useRef(0),[,setLang]=useState(I.lang),[lgo,setLgo]=useState(false);
useEffect(()=>I.on(setLang),[]);
const [pho,setPho]=useState(()=>typeof DD.photo==='string'&&!!DD.photo.trim()),cvImg=typeof DD.cvImg==='string'?DD.cvImg.trim():'',cvLk=/^https?:\/\//i.test(DD.cv||'')?DD.cv:'',cv=cvImg||cvLk;
const face=pho?h('img',{src:DD.photo,alt:tt('Foto profil'),loading:'lazy',decoding:'async',fetchpriority:'low',onError:()=>setPho(false)}):null;
const nm=DD.name||'Tazfa Syarif',rl=DD.role||'Web Developer & Creative',ini=nm.split(' ').map(w=>w[0]).slice(0,2).join('').toUpperCase();
const tip=m=>{setToast(m);clearTimeout(tm.current);tm.current=setTimeout(()=>setToast(''),2200)};
useEffect(()=>{ls.set('gs-theme',theme);const t=T.find(x=>x.id===theme),st=document.documentElement.style,rgb=hx=>[1,3,5].map(i=>parseInt(hx.slice(i,i+2),16)).join(' ');
 st.setProperty('--blue',t.a);st.setProperty('--th1',t.c[0]);st.setProperty('--th2',t.b);st.setProperty('--th1r',rgb(t.c[0]));st.setProperty('--th2r',rgb(t.b))},[theme]);
useEffect(()=>{if(window.APPX&&window.APPX.isOpen())setAct('projects');const f=e=>{if(e.detail){setAct('projects');setOpen(false)}};document.addEventListener('app-toggle',f);return()=>document.removeEventListener('app-toggle',f)},[]);
const arf=useRef('home'),pvf=useRef('home');arf.current=act;
useEffect(()=>{if(window.KURSX&&window.KURSX.isOpen())setAct('kurs');const f=e=>{if(e.detail){if(arf.current!=='kurs')pvf.current=arf.current;setAct('kurs');setOpen(false)}else setAct(pvf.current)};document.addEventListener('kurs-toggle',f);return()=>document.removeEventListener('kurs-toggle',f)},[]);
useEffect(()=>{ls.set('gs-calm',calm)},[calm]);useEffect(()=>{ls.set('gs-fx',fx)},[fx]);
useEffect(()=>{const k=e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();setOpen(true);setTimeout(()=>sr.current&&sr.current.focus(),200)}else if(e.key==='Escape')setOpen(false)};addEventListener('keydown',k);return()=>removeEventListener('keydown',k)},[]);
useEffect(()=>{const vis=new Set(),io=new IntersectionObserver(es=>{es.forEach(x=>x.isIntersecting?vis.add(x.target.id):vis.delete(x.target.id));if(Date.now()<lk.current)return;
 let cur=null;SPY.forEach(s=>{if(vis.has(s[0]))cur=s[1]});
 if(cur)setAct(a=>a==='kurs'||(cur==='about'&&(a==='education'||a==='experience'))||(cur==='portfolio'&&CK.includes(a))?a:cur)},{rootMargin:'-40% 0px -59% 0px'});
 SPY.forEach(s=>{const e=document.getElementById(s[0]);e&&io.observe(e)});return()=>io.disconnect()},[]);
const go=id=>{setAct(id);lk.current=Date.now()+1200;setOpen(false);let el;
 if(id==='kurs'&&window.KURSX){RT.go('/kurs');return}
 if(id==='projects'&&window.APPX){RT.go('/projects');return}
 if(window.KURSX&&window.KURSX.isOpen())window.KURSX.exit();if(window.APPX&&window.APPX.isOpen())window.APPX.exit();if(window.OWNX&&window.OWNX.isOpen())window.OWNX.exit();
 if(CK.includes(id)){const b=document.querySelector('#seg [data-t="'+id+'"]');b&&b.click();el=document.querySelector('#portfolio')}
 else{el=document.querySelector(TG[id]);if(el&&(id==='education'||id==='experience'))el=el.closest('.cols>div')||el}
 if(el)setTimeout(()=>el.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'}),150)};
const qq=q.trim().toLowerCase(),f=x=>!qq||x.t.toLowerCase().includes(qq)||tt(x.t).toLowerCase().includes(qq),nv=NAV.filter(f),kl=KOL.filter(f),cur=[...NAV,...KOL].find(x=>x.id===act)||NAV[0];
const It=(x,i,k)=>h('button',{key:x.id,className:'it'+(act===x.id?' on':''),style:{'--i':i},'aria-current':act===x.id?'page':undefined,onClick:()=>go(x.id)},
 k?h('i',{className:'dot',style:{background:x.c,color:x.c}}):h('span',{className:'ic'},h(Ic,{n:x.i})),h('span',{className:'tx'},tt(x.t)),x.b?h('em',{className:'bd'},x.b):null);
const Q=(k,label,icon,fn)=>h('button',{key:k,className:'q'+(tab===k?' on':''),'aria-label':tt(label),onClick:fn},icon,tt(label));
const Sw=(v,l,fn)=>h('div',{className:'row'},h('span',null,tt(l)),h('button',{className:'sw'+(v?' on':''),role:'switch','aria-checked':v,'aria-label':tt(l),onClick:fn}));
const pick=c=>{I.set(c);tip(tt('Bahasa')+': '+I.name(c))};
const LG=[h('button',{key:'r',type:'button',className:'lg-row'+(lgo?' on':''),'aria-expanded':lgo,'aria-controls':'gs-lang-list',onClick:()=>setLgo(!lgo)},h(Ic,{n:'globe',s:18}),h('span',{className:'lg-t'},tt('Bahasa')),I.flag?h('i',{className:'flg','aria-hidden':true,dangerouslySetInnerHTML:{__html:I.flag(I.lang)}}):null,h('span',{className:'lg-cur'},I.name(I.lang)),h('span',{className:'lg-ch'},h(Ic,{n:'chev',s:16}))),
 h('div',{key:'b',className:'lg-box'+(lgo?' on':''),'aria-hidden':!lgo},h('div',{className:'lg-in',id:'gs-lang-list',role:'listbox','aria-label':tt('Pilih bahasa')},I.langs.map(l=>h('button',{key:l.c,type:'button',tabIndex:lgo?0:-1,className:'lg'+(I.lang===l.c?' on':''),role:'option','aria-selected':I.lang===l.c,lang:l.h,onClick:()=>pick(l.c)},I.flag?h('i',{className:'flg','aria-hidden':true,dangerouslySetInnerHTML:{__html:I.flag(l.c)}}):h('b',null,l.s),h('span',null,l.n),I.lang===l.c?h(Ic,{n:'check',s:14,w:3}):null))))];
const share=()=>{try{navigator.clipboard.writeText(location.href).then(()=>tip(tt('Link disalin')),()=>tip(tt('Tidak bisa menyalin link')))}catch(e){tip(tt('Tidak bisa menyalin link'))}};
return h('div',{className:'root'+(calm?' calm':'')+(fx?' blur':''),'data-gs':theme},
 h('button',{className:'fab'+(open?' hide':''),'aria-label':tt('Buka menu'),'aria-expanded':open,onClick:()=>setOpen(true)},h(Ic,{n:'menu'}),h('span',{className:'fl'},tt(cur.t))),
 h('div',{className:'ov'+(open?' on':''),onClick:()=>setOpen(false)}),
 h('div',{className:'sb'+(open?' open':''),role:'dialog','aria-label':tt('Menu navigasi'),'aria-hidden':!open},
  h('div',{className:'hd'},h('div',{className:'av'+(pho?' ph':'')},pho?face:ini),h('div',{className:'nm'},h('b',null,nm),h('small',null,rl)),h('button',{className:'x','aria-label':tt('Tutup menu'),onClick:()=>setOpen(false)},h(Ic,{n:'x'}))),
  h('label',{className:'se'},h(Ic,{n:'search',s:18}),h('input',{ref:sr,value:q,placeholder:tt('Cari menu'),onChange:e=>setQ(e.target.value),'aria-label':tt('Cari menu')}),h('kbd',null,'\u2318K')),
  h('div',{className:'sc'},nv.map((x,i)=>It(x,i,false)),kl.length?h('div',{className:'lb'},tt('Koleksi')):null,kl.map((x,i)=>It(x,i+nv.length,true)),!nv.length&&!kl.length?h('div',{className:'emp'},tt('Menu tidak ditemukan. Coba kata kunci lain.')):null),
  h('div',{className:'qa'},
   Q('warna','Warna',h('span',{className:'tri'},['#ffb340','#34d399','#f472b6'].map(c=>h('i',{key:c,style:{background:c}}))),()=>setTab(tab==='warna'?null:'warna')),
   cv?Q('cv','Lihat CV',h(Ic,{n:'file'}),()=>{if(window.openCV)window.openCV();else window.open(cv,'_blank','noopener,noreferrer')}):null,
   Q('share','Bagikan',h(Ic,{n:'share'}),share),
   Q('set','Atur',h(Ic,{n:'set'}),()=>setTab(tab==='set'?null:'set'))),
  tab==='warna'?h('div',{className:'pp'},h('div',{className:'sws'},T.map(x=>h('button',{key:x.id,className:'swc'+(theme===x.id?' on':''),'aria-label':x.n,title:x.n,style:{background:'linear-gradient(135deg,'+x.c[0]+','+x.c[1]+')'},onClick:()=>setTheme(x.id)},theme===x.id?h(Ic,{n:'check',s:16,w:3}):null))),h('small',{className:'pn'},T.find(x=>x.id===theme).n)):null,
  tab==='set'?h('div',{className:'pp'},Sw(!calm,'Animasi halus',()=>setCalm(!calm)),Sw(fx,'Efek blur kaca',()=>setFx(!fx)),LG):null,
  h(Mini),
  h('div',{className:'ow'},pho?h('span',{className:'av ph sm'},face):h(Ic,{n:'lock',s:20}),h('div',null,h('b',null,tt('Login Admin')),h('small',null,tt('Login Untuk Manage'))),h('button',{className:'go',onClick:()=>{RT.go('/owner')}},tt('Masuk')))),
 toast?h('div',{className:'toast',role:'status'},toast):null)}
const mt=document.createElement('div');document.body.appendChild(mt);ReactDOM.createRoot(mt).render(h(App));
})();
