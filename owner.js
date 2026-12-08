/* Mode Owner: dashboard kelola situs (layar penuh, routing hash #/owner/<bagian>).
   Tahap 1-3: login token GitHub, kerangka, ringkasan, mesin Publish (satu commit, draft, tolak konflik). Tahap 4: editor Profil.
   Token hanya dikirim ke api.github.com, disimpan di memori (dan sessionStorage kalau "ingat" dicentang), tidak pernah ke file/repo. */
(function(){
'use strict';
const CFG=Object.assign({repo:'',branch:'main',dataFile:'site-data.js',idleMinutes:30,firebase:null},window.OWNER_CFG||{});
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const SS={get(k){try{return sessionStorage.getItem(k)}catch(e){return null}},set(k,v){try{sessionStorage.setItem(k,v)}catch(e){}},del(k){try{sessionStorage.removeItem(k)}catch(e){}}};
const IC={home:'M3 11l9-8 9 8v9a2 2 0 0 1-2 2h-4v-7H9v7H5a2 2 0 0 1-2-2z',user:'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8',chart:'M4 20V10M10 20V4M16 20v-7M22 20H2',folder:'M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z',image:'M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 6M8.5 9.5h.01',music:'M9 18V5l11-2v13M6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6M17 19a3 3 0 1 0 0-6 3 3 0 0 0 0 6',award:'M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12M8.2 13.9L7 22l5-3 5 3-1.2-8.1',cert:'M7 3h10a2 2 0 0 1 2 2v14l-4-2-3 2-3-2-4 2V5a2 2 0 0 1 2-2zM9 8h6M9 12h4',cap:'M2 9l10-5 10 5-10 5zM6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5',brief:'M3 8h18v12H3zM8 8V5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v3M3 13h18',sliders:'M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6',lock:'M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4',out:'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9',ext:'M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5',menu:'M4 6h16M4 12h16M4 18h16',x:'M6 6l12 12M18 6L6 18',check:'M5 13l4 4L19 7',eye:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6',refresh:'M21 12a9 9 0 1 1-3-6.7L21 8M21 3v5h-5',search:'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16M21 21l-4.3-4.3',git:'M6 3v12M18 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6M6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6M18 9a9 9 0 0 1-9 9',shield:'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z',alert:'M12 9v4M12 17h.01M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z',key:'M15 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0zM11 11l-8 8v2h3v-2h2v-2h2l1-1',back:'M19 12H5M12 19l-7-7 7-7',upload:'M12 16V4M7 9l5-5 5 5M4 20h16',dot:'M12 12h.01'};
const ic=(n,s=18)=>'<svg class="ic" width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+IC[n]+'"/></svg>';
/* bagian dashboard. stage = tahap editor aktif */
const SEC=[
 {id:'ringkas',t:'Ringkasan',i:'home',g:'Umum'},
 {id:'profil',t:'Profil',i:'user',g:'Konten',stage:4},
 {id:'skill',t:'Hard Skill',i:'sliders',g:'Konten',stage:4,n:d=>(d.skills||[]).length},
 {id:'projects',t:'Projects & Produk',i:'folder',g:'Konten',stage:7,n:d=>(d.projects||[]).length},
 {id:'galeri',t:'Galeri',i:'image',g:'Konten',stage:5,n:d=>(d.gallery||[]).length},
 {id:'musik',t:'Musik',i:'music',g:'Konten',stage:6,n:d=>(d.music||[]).length},
 {id:'certs',t:'Sertifikat',i:'cert',g:'Konten',stage:4,n:d=>(d.certs||[]).length},
 {id:'awards',t:'Penghargaan',i:'award',g:'Konten',stage:4,n:d=>(d.awards||[]).length},
 {id:'edu',t:'Pendidikan',i:'cap',g:'Konten',stage:4,n:d=>(d.edu||[]).length},
 {id:'exp',t:'Pengalaman',i:'brief',g:'Konten',stage:4,n:d=>(d.exp||[]).length},
 {id:'setelan',t:'Pengaturan',i:'shield',g:'Sistem'}];
const ROAD=[['Data situs terpusat (site-data.js)',1],['Login token GitHub dan kerangka dashboard',2],['Mesin Publish (satu commit, draft, tolak konflik)',3],['Editor teks: profil, skill, sertifikat, riwayat',4],['Foto: galeri, hero, profil (kompres otomatis)',5],['Musik: upload lagu, sampul, urutan',6],['Projects dan produk di dalamnya',7],['Login Firebase dan penguatan keamanan',8]];
const DONE=3,PART={4:'Profil selesai'};

/* ---------- util ---------- */
const rel=iso=>{const s=(Date.now()-new Date(iso))/1000;if(!(s>=0))return '';if(s<60)return 'baru saja';const m=s/60;if(m<60)return Math.floor(m)+' menit lalu';const h=m/60;if(h<24)return Math.floor(h)+' jam lalu';const d=h/24;if(d<30)return Math.floor(d)+' hari lalu';return new Date(iso).toLocaleDateString('id-ID',{day:'numeric',month:'short',year:'numeric'})};
const th=(src,t)=>'<span class="o-th">'+(src?'<img src="'+esc(src)+'" alt="" loading="lazy" decoding="async">':'<b>'+esc((t||'?').trim().charAt(0).toUpperCase())+'</b>')+'</span>';
const fm=s=>{s=Math.max(0,Math.floor(s||0));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
const b64text=c=>new TextDecoder().decode(Uint8Array.from(atob(String(c).replace(/\s/g,'')),ch=>ch.charCodeAt(0)));
const b64enc=t=>{const b=new TextEncoder().encode(t);let r='';for(let i=0;i<b.length;i+=0x8000)r+=String.fromCharCode.apply(null,b.subarray(i,i+0x8000));return btoa(r)};
const parseData=txt=>JSON.parse(txt.slice(txt.indexOf('{'),txt.lastIndexOf('}')+1));
const tokKind=t=>/^github_pat_/.test(t)?'fine':/^gh[pousr]_/.test(t)?'classic':'?';

/* ---------- klien GitHub ---------- */
const gh={tok:'',async req(p,o){const r=await fetch('https://api.github.com'+p,Object.assign({cache:'no-store'},o||{},{headers:Object.assign({'Accept':'application/vnd.github+json','Authorization':'Bearer '+gh.tok,'X-GitHub-Api-Version':'2022-11-28'},o&&o.body?{'Content-Type':'application/json'}:{})}));
 if(!r.ok){let m='';try{m=(await r.json()).message||''}catch(e){}const e=new Error(m||('HTTP '+r.status));e.status=r.status;throw e}return r.status===204?null:r.json()}};

/* ---------- state ---------- */
const O={sha:'',head:'',busy:false,restored:false,tok:'',user:'',kind:'?',push:null,sec:'ringkas',data:null,orig:'',src:'',size:0,commits:[],last:Date.now(),warned:false,locked:false,view:'login',msg:''};
let root,idleT=0,isOpen=false,closeT=0,navOpen=false;
const dirty=()=>!!O.data&&JSON.stringify(O.data)!==O.orig;

/* ---------- overlay ---------- */
const build=()=>{root=document.createElement('div');root.id='own';root.hidden=true;root.setAttribute('role','region');root.setAttribute('aria-label','Mode Owner');document.body.appendChild(root)};
const open=()=>{clearTimeout(closeT);if(isOpen)return;isOpen=true;root.hidden=false;document.documentElement.classList.add('own-open');requestAnimationFrame(()=>requestAnimationFrame(()=>root.classList.add('on')));document.dispatchEvent(new CustomEvent('app-toggle',{detail:true}))};
const close=()=>{if(!isOpen)return;isOpen=false;root.classList.remove('on');document.documentElement.classList.remove('own-open');document.dispatchEvent(new CustomEvent('app-toggle',{detail:false}));closeT=setTimeout(()=>{if(!isOpen)root.hidden=true},380)};
const exit=()=>{if(/^#\/owner/.test(location.hash))history.pushState(null,'',location.pathname+location.search);close()};

/* ---------- toast & dialog ---------- */
const toast=(m,k)=>{let box=root.querySelector('.o-toasts');if(!box){box=document.createElement('div');box.className='o-toasts';box.setAttribute('role','status');root.appendChild(box)}
 const t=document.createElement('div');t.className='o-toast'+(k?' '+k:'');t.textContent=m;box.appendChild(t);requestAnimationFrame(()=>t.classList.add('in'));setTimeout(()=>{t.classList.remove('in');setTimeout(()=>t.remove(),400)},3800)};
const ask=(title,msg,okTxt,danger)=>new Promise(res=>{const d=document.createElement('div');d.className='o-modal';d.innerHTML='<div class="o-dlg" role="dialog" aria-modal="true"><h3>'+esc(title)+'</h3><p>'+esc(msg)+'</p><div class="o-dact"><button type="button" class="o-btn g" data-r="0">Batal</button><button type="button" class="o-btn'+(danger?' dng':'')+'" data-r="1">'+esc(okTxt||'Ya')+'</button></div></div>';
 const fin=v=>{d.classList.remove('in');setTimeout(()=>d.remove(),250);document.removeEventListener('keydown',kd,true);res(v)},kd=e=>{if(e.key==='Escape'){e.stopPropagation();fin(false)}};
 d.addEventListener('click',e=>{const b=e.target.closest('[data-r]');if(b)fin(b.dataset.r==='1');else if(e.target===d)fin(false)});document.addEventListener('keydown',kd,true);root.appendChild(d);requestAnimationFrame(()=>d.classList.add('in'));d.querySelector('[data-r="1"]').focus()});

/* ---------- data ---------- */
const loadData=async()=>{let txt=null;
 try{const f=await gh.req('/repos/'+CFG.repo+'/contents/'+CFG.dataFile+'?ref='+encodeURIComponent(CFG.branch));txt=b64text(f.content);O.sha=f.sha||'';O.src='github'}catch(e){if(e.status===401)throw e}
 if(txt){O.data=parseData(txt);O.size=txt.length;const k=txt.indexOf('window.SITE');O.head=k>0?txt.slice(0,k):''}else if(window.SITE){O.data=JSON.parse(JSON.stringify(window.SITE));O.src='lokal';O.size=0;O.sha='';O.head=''}else throw new Error('File data situs tidak ditemukan');
 O.orig=JSON.stringify(O.data);restoreDraft()};
const loadCommits=async()=>{try{O.commits=await gh.req('/repos/'+CFG.repo+'/commits?sha='+encodeURIComponent(CFG.branch)+'&per_page=6')}catch(e){O.commits=[]}};

/* ---------- login ---------- */
const lockNow=reason=>{O.tok='';gh.tok='';SS.del('own-tok');O.locked=true;O.msg=reason||'';O.view='login';render()};
const doLogin=async(tok,remember)=>{tok=(tok||'').trim();if(!tok)throw new Error('Tempel token GitHub dulu.');gh.tok=tok;
 let info;try{info=await gh.req('/repos/'+CFG.repo)}catch(e){gh.tok='';
  if(e.status===401)throw new Error('Token tidak valid atau sudah kedaluwarsa.');
  if(e.status===404)throw new Error('Repo '+CFG.repo+' tidak ditemukan, atau token ini tidak punya akses ke repo tersebut.');
  if(e.status===403)throw new Error('Akses ditolak GitHub: '+e.message);
  throw new Error('Tidak bisa menghubungi GitHub ('+e.message+'). Cek koneksi internet.')}
 const p=info&&info.permissions;if(p&&!p.push){gh.tok='';throw new Error('Token hanya bisa membaca repo. Beri izin Contents: Read and write.')}
 O.tok=tok;O.kind=tokKind(tok);O.push=p?!!p.push:null;O.user='owner';
 try{const u=await gh.req('/user');if(u&&u.login)O.user=u.login}catch(e){}
 if(remember)SS.set('own-tok',tok);else SS.del('own-tok');
 O.locked=false;O.msg='';O.last=Date.now();O.warned=false};
const enter=async()=>{O.view='loading';render();try{await Promise.all([O.data&&dirty()?0:loadData(),loadCommits()]);O.view='shell'}catch(e){if(e.status===401){lockNow('Sesi ditolak GitHub (token kedaluwarsa?). Masuk lagi.');return}O.view='shell';toast('Gagal memuat data: '+e.message,'err')}render();if(O.restored){O.restored=false;toast('Draft perubahan sebelumnya dipulihkan. Cek lalu Publish, atau Buang.','warn')}};

/* ---------- idle lock ---------- */
const startIdle=()=>{clearInterval(idleT);idleT=setInterval(()=>{if(!O.tok||!isOpen)return;const left=CFG.idleMinutes*60-(Date.now()-O.last)/1000;
 if(left<=0){lockNow('Terkunci otomatis karena '+CFG.idleMinutes+' menit tanpa aktivitas.');return}
 if(left<=60&&!O.warned){O.warned=true;toast('Terkunci otomatis dalam 1 menit. Geser atau klik apa saja untuk tetap masuk.','warn')}},1000);
 ['pointerdown','keydown','wheel','touchstart'].forEach(ev=>addEventListener(ev,()=>{if(O.tok){O.last=Date.now();O.warned=false}},{passive:true,capture:true}))};

/* ---------- tampilan: login ---------- */
const vLogin=()=>'<div class="o-login"><div class="o-lc"><button type="button" class="o-lx" data-act="exit" aria-label="Kembali ke website">'+ic('x',18)+'</button>'+
 '<div class="o-lg">'+ic('lock',26)+'</div><h1>Mode Owner</h1><p class="o-sub">Kelola isi situs tanpa menyentuh kode.</p>'+
 (O.msg?'<div class="o-banner">'+ic('alert',16)+'<span>'+esc(O.msg)+'</span></div>':'')+
 '<form id="oForm" autocomplete="off"><label class="o-f"><span>Token GitHub</span><div class="o-pw"><input id="oTok" type="password" spellcheck="false" autocapitalize="off" autocomplete="off" placeholder="github_pat_..." required><button type="button" class="o-eye" data-act="peek" aria-label="Tampilkan token">'+ic('eye',18)+'</button></div></label>'+
 '<label class="o-ck"><input type="checkbox" id="oRem" checked><span>Ingat selama tab ini terbuka</span></label>'+
 '<button class="o-btn o-wide" type="submit" id="oGo">Masuk</button><div class="o-err" id="oErr" role="alert"></div></form>'+
 '<details class="o-help"><summary>'+ic('key',16)+'Cara membuat token yang aman</summary><ol>'+
 '<li>Buka GitHub, <b>Settings, Developer settings, Personal access tokens, Fine-grained tokens</b>, lalu <b>Generate new token</b>.</li>'+
 '<li><b>Repository access:</b> Only select repositories, pilih <code>'+esc(CFG.repo.split('/')[1]||CFG.repo)+'</code> saja.</li>'+
 '<li><b>Permissions:</b> Contents, <b>Read and write</b>. Yang lain biarkan No access.</li>'+
 '<li><b>Expiration:</b> 30-90 hari, lalu buat baru kalau habis.</li>'+
 '<li>Salin token, tempel di atas. Jangan kirim ke chat atau simpan di file repo.</li></ol></details>'+
 '<div class="o-foot">'+ic('git',15)+'<span>'+esc(CFG.repo)+'</span><i>'+esc(CFG.branch)+'</i></div></div></div>';
const vLoading=()=>'<div class="o-login"><div class="o-lc o-ldg"><div class="o-spin"></div><b>Menghubungkan ke GitHub...</b><span>Memverifikasi akses dan memuat data situs</span></div></div>';

/* ---------- tampilan: kerangka ---------- */
const secOf=id=>SEC.find(s=>s.id===id)||SEC[0];
const vShell=()=>{const grp=[...new Set(SEC.map(s=>s.g))],cur=secOf(O.sec),d=O.data||{};
 return '<div class="o-shell'+(navOpen?' nav-open':'')+'"><aside class="o-nav" id="oNav" aria-label="Menu owner"><div class="o-brand"><span class="o-lg sm">'+ic('lock',18)+'</span><div><b>Mode Owner</b><small>'+esc((d.profile&&d.profile.name)||'Situs saya')+'</small></div></div>'+
  grp.map(g=>'<div class="o-grp">'+esc(g)+'</div>'+SEC.filter(s=>s.g===g).map(s=>'<a href="#/owner/'+s.id+'" class="o-it'+(s.id===O.sec?' on':'')+'" data-act="nav">'+ic(s.i,17)+'<span>'+esc(s.t)+'</span>'+(s.n?'<em>'+s.n(d)+'</em>':'')+'</a>').join('')).join('')+
  '<div class="o-user"><span class="o-av">'+esc(O.user.charAt(0).toUpperCase())+'</span><div><b>'+esc(O.user)+'</b><small>'+(O.kind==='fine'?'Token fine-grained':O.kind==='classic'?'Token classic':'Token GitHub')+'</small></div><button type="button" data-act="lock" aria-label="Kunci sekarang" title="Kunci sekarang">'+ic('lock',17)+'</button><button type="button" data-act="logout" aria-label="Keluar" title="Keluar">'+ic('out',17)+'</button></div></aside>'+
  '<div class="o-scrim" data-act="menu"></div><div class="o-col"><header class="o-bar"><button type="button" class="o-ib o-mb" data-act="menu" aria-label="Menu">'+ic('menu',20)+'</button>'+
  '<button type="button" class="o-ib o-xb" data-act="exit" aria-label="Kembali ke website">'+ic('back',18)+'<span>Website</span></button><div class="o-crumb"><span>Owner</span><i>/</i><b>'+esc(cur.t)+'</b></div><div class="o-sp"></div>'+
  '<button type="button" class="o-cmdb" data-act="cmd" aria-label="Cari perintah">'+ic('search',16)+'<span>Cari...</span><kbd>Ctrl K</kbd></button>'+
  '<span class="o-chip" id="oSave" title="Status perubahan"></span><button type="button" class="o-btn g sm" data-act="discard" disabled>Buang</button><button type="button" class="o-btn sm" data-act="publish" disabled title="Publish ke GitHub (Ctrl S)">'+ic('upload',15)+'Publish</button></header>'+
  '<main class="o-main" id="oMain" tabindex="-1"><div class="o-in" id="oView"></div></main></div></div>'};

const note=s=>'<div class="o-note">'+ic('eye',16)+'<span>Mode lihat. Editor bagian ini aktif di <b>Tahap '+s+'</b>. Data di bawah dibaca langsung dari repo.</span></div>';
const head=(t,sub)=>'<div class="o-ph"><h1>'+esc(t)+'</h1>'+(sub?'<p>'+esc(sub)+'</p>':'')+'</div>';
const card=(t,body,cls)=>'<section class="o-card'+(cls?' '+cls:'')+'">'+(t?'<h2>'+t+'</h2>':'')+body+'</section>';
const empty=m=>'<div class="o-empty">'+ic('folder',26)+'<b>'+esc(m)+'</b></div>';

const checks=d=>{const P=d.projects||[],pr=P.flatMap(p=>p.products||[]),pf=d.profile||{},L=[];
 const add=(t,n,hint)=>L.push({t,n,hint});
 add('Project tanpa foto cover',P.filter(p=>!p.img).length,'cover gradient otomatis dipakai');
 add('Produk tanpa foto',pr.filter(p=>!p.img).length,'');
 add('Project tanpa penjelasan panjang',P.filter(p=>!p.long).length,'');
 add('Foto galeri tanpa deskripsi (alt)',(d.gallery||[]).filter(g=>!g.a).length,'penting untuk aksesibilitas');
 add('Lagu tanpa file audio',(d.music||[]).filter(m=>!m.src).length,'');
 add('Sertifikat/penghargaan tanpa gambar',[...(d.certs||[]),...(d.awards||[])].filter(x=>!x.img).length,'');
 add('Link sosial masih placeholder',(d.links||[]).filter(l=>!l.u||l.u==='#').length,'');
 add('Bio masih teks bawaan',/Tulis perkenalan singkat/.test(pf.bio||'')?1:0,'');
 add('Form kontak belum tersambung',(pf.email||pf.formEndpoint)?0:1,'isi Email atau Form endpoint di Profil');
 add('Link CV belum diisi',(!pf.cv||pf.cv==='#')?1:0,'');
 return L};

const vRingkas=()=>{const d=O.data||{},P=d.projects||[],np=P.reduce((a,p)=>a+(p.products||[]).length,0),mu=(d.music||[]).length,pf=d.profile||{},ck=checks(d),open_=ck.filter(c=>c.n).length,lc=O.commits[0];
 const stats=[['folder','Project',P.length],['cert','Produk',np],['image','Foto galeri',(d.gallery||[]).length],['music','Lagu',mu+'<small>/15</small>',mu/15],['sliders','Skill',(d.skills||[]).length],['award','Sertifikat',(d.certs||[]).length+(d.awards||[]).length]];
 return head('Halo, '+(pf.name||O.user),'Ringkasan kondisi konten situs lo.')+
 '<div class="o-hero"><div class="o-hl"><span class="o-pill ok">'+ic('check',13)+' Terhubung</span><span class="o-pill">'+ic('git',13)+' '+esc(CFG.repo)+' / '+esc(CFG.branch)+'</span><span class="o-pill'+(O.src==='github'?'':' warn')+'">Data: '+(O.src==='github'?'GitHub (terbaru)':'salinan lokal')+'</span></div>'+
 '<p>'+(lc?'Publish terakhir <b>'+esc(rel(lc.commit.author.date))+'</b>: '+esc((lc.commit.message||'').split('\n')[0]):'Belum ada riwayat commit yang bisa dibaca.')+'</p></div>'+
 '<div class="o-grid">'+stats.map(s=>'<div class="o-stat">'+ic(s[0],18)+'<b>'+s[2]+'</b><span>'+s[1]+'</span>'+(s[3]!=null?'<i class="o-meter"><u style="width:'+Math.min(100,s[3]*100)+'%"></u></i>':'')+'</div>').join('')+'</div>'+
 '<div class="o-cols">'+card('Kelengkapan konten <em class="o-cnt'+(open_?' warn':' ok')+'">'+(open_?open_+' perlu dilengkapi':'Lengkap')+'</em>','<ul class="o-ckl">'+ck.map(c=>'<li class="'+(c.n?'w':'k')+'">'+ic(c.n?'alert':'check',15)+'<span>'+esc(c.t)+(c.n&&c.hint?'<small>'+esc(c.hint)+'</small>':'')+'</span><b>'+(c.n?c.n:'OK')+'</b></li>').join('')+'</ul>')+
 card('Aktivitas terakhir','<ul class="o-act">'+(O.commits.length?O.commits.map(c=>'<li>'+ic('git',15)+'<div><b>'+esc((c.commit.message||'').split('\n')[0])+'</b><small>'+esc((c.commit.author&&c.commit.author.name)||'')+' &middot; '+esc(rel(c.commit.author.date))+'</small></div></li>').join(''):'<li class="o-mut">Belum bisa memuat riwayat.</li>')+'</ul>')+'</div>'+
 card('Peta jalan dashboard','<ol class="o-road">'+ROAD.map(r=>'<li class="'+(r[1]<=DONE?'d':r[1]===DONE+1?'n':'')+'"><i>'+(r[1]<=DONE?ic('check',13):r[1])+'</i><span>'+esc(r[0])+'</span><em>'+(r[1]<=DONE?'Selesai':r[1]===DONE+1?(PART[r[1]]?'Berjalan: '+PART[r[1]]:'Berikutnya'):'')+'</em></li>').join('')+'</ol>')};

/* ---------- editor Profil (Tahap 4) ---------- */
const URLOK=u=>{u=(u||'').trim();if(!u)return true;if(/^(https?:|mailto:|tel:)\S+$/i.test(u))return true;return u==='#'||/^[\w.\/%-]+$/.test(u)};
const pChk=d=>{const p=d.profile||{},e={},s=v=>String(v==null?'':v).trim();
 if(!s(p.name))e.name='Nama wajib diisi.';else if(s(p.name).length>60)e.name='Maksimal 60 karakter.';
 if(s(p.role).length>80)e.role='Maksimal 80 karakter.';
 const y=+p.year;if(s(p.year)===''||!Number.isInteger(y)||y<2000||y>2100)e.year='Isi tahun 4 digit (2000-2100).';
 if(s(p.email)&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s(p.email)))e.email='Format email belum benar.';
 if(s(p.formEndpoint)&&!/^https:\/\/\S+$/i.test(s(p.formEndpoint)))e.formEndpoint='Harus diawali https://';
 if(s(p.cv)&&!URLOK(p.cv))e.cv='Isi link https://, nama file (mis. cv.pdf), atau # kalau belum ada.';
 ['heroImg','photo','contactImg'].forEach(k=>{if(s(p[k])&&!URLOK(p[k]))e[k]='Path atau link gambar tidak valid.'});
 if(s(p.bio).length>600)e.bio='Maksimal 600 karakter.';
 (d.links||[]).forEach((l,i)=>{if(!s(l.n))e['l'+i+'n']='Nama wajib.';else if(s(l.n).length>30)e['l'+i+'n']='Maksimal 30.';
  if(s(l.i).length>3)e['l'+i+'i']='Maks 3 huruf.';else if(!s(l.i))e['l'+i+'i']='Wajib.';
  if(s(l.h).length>40)e['l'+i+'h']='Maksimal 40.';
  if(!s(l.u)||!URLOK(l.u))e['l'+i+'u']='Isi https://... atau # kalau belum ada.'});
 return e};
const fld=(key,label,val,o)=>{o=o||{};return '<label class="o-fl"><span>'+label+(o.req?' <i>*</i>':'')+'</span><input class="o-in2" data-f="'+key+'" type="'+(o.type||'text')+'" value="'+esc(val)+'"'+(o.max?' maxlength="'+o.max+'"':'')+(o.ph?' placeholder="'+esc(o.ph)+'"':'')+(o.mode?' inputmode="'+o.mode+'"':'')+' spellcheck="false" autocomplete="off"><small class="o-h">'+(o.hint||'')+'</small><small class="o-er" data-e="'+key+'"></small></label>'};
const lkf=(i,k,val,ph,cls,max)=>'<label class="o-lkf '+cls+'"><input class="o-in2" data-l="'+i+'.'+k+'" value="'+esc(val)+'" placeholder="'+esc(ph)+'" aria-label="'+esc(ph)+' link '+(i+1)+'" maxlength="'+max+'" spellcheck="false" autocomplete="off"><small class="o-er" data-e="l'+i+k+'"></small></label>';
const vProfil=()=>{const d=O.data||{},p=d.profile||{},L=d.links||[];
 const pv=(k,t)=>'<figure data-pv="'+k+'" data-t="'+esc(t)+'">'+th(p[k],t)+'<figcaption>'+t+'</figcaption><em class="o-miss">File tidak ditemukan</em></figure>';
 return head('Profil','Identitas yang tampil di halaman depan. Perubahan baru tayang setelah Publish.')+
 '<div class="o-cols"><section class="o-card"><h2>Informasi</h2>'+
  fld('name','Nama',p.name,{req:1,max:60,hint:'Tampil di judul tab, bagian About, dan footer.'})+
  fld('role','Peran',p.role,{max:80,hint:'Teks kecil di bawah judul Home.'})+
  fld('year','Tahun footer',p.year,{type:'number',mode:'numeric',hint:'Dipakai di footer: © tahun nama.'})+
  fld('email','Email',p.email,{type:'email',hint:'Dipakai form kontak kalau Form endpoint kosong.'})+
  fld('formEndpoint','Form endpoint',p.formEndpoint,{ph:'https://formspree.io/f/...',hint:'Kalau diisi, pesan dikirim ke layanan ini (mis. Formspree).'})+
  '<div class="o-cst" id="oCst"></div>'+
  fld('cv','Link CV',p.cv,{ph:'cv.pdf atau https://...',hint:'Untuk tombol View CV. Isi # kalau belum ada.'})+
 '</section><div><section class="o-card"><h2>Foto</h2><div class="o-ph3 o-pv">'+pv('heroImg','Hero')+pv('photo','Profil')+pv('contactImg','Kontak')+'</div>'+
  fld('heroImg','Foto Hero',p.heroImg,{ph:'img/hero.jpg',hint:'Latar halaman Home.'})+
  fld('photo','Foto Profil',p.photo,{ph:'img/foto.png',hint:'Bagian About.'})+
  fld('contactImg','Foto Kontak',p.contactImg,{ph:'img/contact.jpg',hint:'Kartu Find Me di Contact.'})+
  '<p class="o-hint2">'+ic('upload',14)+'<span>Upload dan kompres foto otomatis aktif di <b>Tahap 5</b>. Sementara isi path file yang sudah ada di folder <code>img/</code>.</span></p></section></div></div>'+
 card('Bio','<label class="o-fl"><textarea class="o-in2 o-ta" data-f="bio" rows="5" maxlength="700" placeholder="Perkenalan singkat: fokus, minat, dan apa yang ingin dibangun.">'+esc(p.bio)+'</textarea><small class="o-h"><span data-c="bio">0</span>/600 karakter. Baris baru tidak tampil di situs.</small><small class="o-er" data-e="bio"></small></label>')+
 card('Link sosial <em class="o-cnt">'+L.length+' dari 8</em>','<ul class="o-lks">'+(L.map((l,i)=>'<li class="o-lk"><span class="o-th"><b data-lp="'+i+'">'+esc((l.i||'?').slice(0,3))+'</b></span><div class="o-lkg">'+lkf(i,'i',l.i,'Ikon','i',3)+lkf(i,'n',l.n,'Nama','n',30)+lkf(i,'h',l.h,'Username','h',40)+lkf(i,'u',l.u,'https://...','u',300)+'</div><div class="o-lka"><button type="button" class="o-ib" data-act="lk-up" data-i="'+i+'" aria-label="Naik"'+(i===0?' disabled':'')+'>'+ic('back',16).replace('<svg','<svg style="transform:rotate(90deg)"')+'</button><button type="button" class="o-ib" data-act="lk-dn" data-i="'+i+'" aria-label="Turun"'+(i===L.length-1?' disabled':'')+'>'+ic('back',16).replace('<svg','<svg style="transform:rotate(-90deg)"')+'</button><button type="button" class="o-ib dng" data-act="lk-del" data-i="'+i+'" aria-label="Hapus">'+ic('x',16)+'</button></div></li>').join('')||'<li class="o-mut">Belum ada link.</li>')+'</ul><div class="o-acts"><button type="button" class="o-btn g sm" data-act="lk-add"'+(L.length>=8?' disabled':'')+'>+ Tambah link</button></div>')+
 card('Pratinjau','<div class="o-prev"><small>Judul tab: <span data-pr="title"></span></small><b data-pr="name"></b><span data-pr="role"></span><p data-pr="bio"></p><small data-pr="foot"></small></div>')};
const pRefresh=()=>{const d=O.data||{},p=d.profile||{},er=pChk(d),R=root.querySelector('#oView');if(!R)return;
 R.querySelectorAll('[data-e]').forEach(x=>{const m=er[x.dataset.e]||'';x.textContent=m;const i=x.parentElement.querySelector('input,textarea');if(i)i.classList.toggle('bad',!!m)});
 const nm=String(p.name||'').trim(),set=(k,v)=>{const x=R.querySelector('[data-pr="'+k+'"]');if(x)x.textContent=v};
 set('title',(nm||'...')+' | Portofolio');set('name',nm||'(nama kosong)');set('role',String(p.role||'').trim());set('bio',String(p.bio||'').trim()||'(bio kosong)');set('foot','© '+(p.year||'')+' '+nm+'. All Rights Reserved.');
 const c=R.querySelector('[data-c="bio"]');if(c){c.textContent=String(p.bio||'').trim().length;c.parentElement.classList.toggle('over',String(p.bio||'').trim().length>600)}
 const cs=R.querySelector('#oCst');if(cs){const f=String(p.formEndpoint||'').trim(),m=String(p.email||'').trim(),st=f?['ok','Form kontak aktif lewat endpoint.']:m?['ok','Form kontak membuka aplikasi email ke '+m+'.']:['warn','Form kontak belum tersambung. Isi Email atau Form endpoint.'];cs.className='o-cst '+st[0];cs.innerHTML=ic(st[0]==='ok'?'check':'alert',15)+'<span>'+esc(st[1])+'</span>'}
 (d.links||[]).forEach((l,i)=>{const b=R.querySelector('[data-lp="'+i+'"]');if(b)b.textContent=String(l.i||'?').slice(0,3)});
 const brand=root.querySelector('.o-brand small');if(brand)brand.textContent=nm||'Situs saya';
 return er};
const pvSync=(k)=>{const f=root.querySelector('figure[data-pv="'+k+'"]');if(!f)return;const v=String(((O.data||{}).profile||{})[k]||'').trim();f.classList.remove('miss');f.firstElementChild.outerHTML=th(v,f.dataset.t)};
const pSet=el=>{const D=O.data,f=el.dataset.f,l=el.dataset.l;
 if(f){const P=D.profile||(D.profile={});P[f]=f==='year'?(el.value===''?'':+el.value):el.value;if(f==='heroImg'||f==='photo'||f==='contactImg')pvSync(f)}
 else if(l){const t=l.split('.');const o=(D.links||[])[+t[0]];if(o)o[t[1]]=el.value}
 pRefresh();touched()};

/* ---------- mesin Publish (Tahap 3) ---------- */
const DRAFT='own-draft',HEAD0='/* Data situs. Dikelola lewat Mode Owner (#/owner). Boleh diedit manual, tapi hati-hati dengan format JSON-nya. */\n';
let dT=0;
const saveDraft=()=>{if(!O.sha||!O.data)return;if(dirty())SS.set(DRAFT,JSON.stringify({sha:O.sha,data:O.data}));else SS.del(DRAFT)};
const clearDraft=()=>{clearTimeout(dT);SS.del(DRAFT)};
const touched=()=>{saveChip();clearTimeout(dT);dT=setTimeout(saveDraft,600)};
const restoreDraft=()=>{const x=SS.get(DRAFT);if(!x||!O.sha)return;try{const d=JSON.parse(x);if(d.sha===O.sha&&d.data&&typeof d.data==='object'&&JSON.stringify(d.data)!==O.orig){O.data=d.data;O.restored=true}else SS.del(DRAFT)}catch(e){SS.del(DRAFT)}};
const SECLBL={profile:'Profil',links:'Link sosial',skills:'Skill',gallery:'Galeri',music:'Musik',projects:'Projects',meta:'Projects',certs:'Sertifikat',awards:'Penghargaan',edu:'Pendidikan',exp:'Pengalaman',version:'Versi data'};
const changed=()=>{const a=JSON.parse(O.orig),b=O.data,L=[];Object.keys(Object.assign({},a,b)).forEach(k=>{if(JSON.stringify(a[k])!==JSON.stringify(b[k])){const t=SECLBL[k]||k;if(!L.includes(t))L.push(t)}});return L};
const norm=()=>{const p=O.data.profile||(O.data.profile={}),t=v=>String(v==null?'':v).trim();['name','role','bio','email','formEndpoint','cv','heroImg','photo','contactImg'].forEach(k=>{if(k in p||k==='cv')p[k]=t(p[k])});if(!p.cv)p.cv='#';p.year=+p.year;(O.data.links||[]).forEach(l=>['n','h','u','i'].forEach(k=>{l[k]=t(l[k])}))};
const publish=async()=>{if(O.busy||!dirty()||O.view!=='shell')return;
 if(O.push===false){toast('Token ini tidak punya izin tulis (Contents: Read and write).','err');return}
 norm();const er=pChk(O.data);if(Object.keys(er).length){toast('Ada isian yang belum benar. Cek tanda merah di Profil.','err');if(O.sec!=='profil')location.hash='#/owner/profil';else pRefresh();saveChip();return}
 const L=changed();if(!L.length){O.orig=JSON.stringify(O.data);saveChip();return}
 if(!await ask('Publish perubahan?','Bagian yang berubah: '+L.join(', ')+'. Perubahan di-commit langsung ke branch '+CFG.branch+'. Situs ter-update setelah GitHub Pages selesai build (sekitar 1-2 menit).','Publish'))return;
 O.busy=true;saveChip();
 try{let cur=null;try{cur=await gh.req('/repos/'+CFG.repo+'/contents/'+CFG.dataFile+'?ref='+encodeURIComponent(CFG.branch))}catch(e){if(e.status!==404)throw e}
  if((cur?cur.sha:'')!==(O.sha||'')){toast('Publish ditolak: '+CFG.dataFile+' di GitHub sudah berubah sejak dimuat (mungkin diedit dari tempat lain). Muat ulang data dulu supaya perubahan itu tidak tertimpa.','err');return}
  const head=O.head||HEAD0,text=head+'window.SITE='+JSON.stringify(O.data,null,1)+';\n';
  const body={message:'Owner: update '+L.join(', ').toLowerCase(),content:b64enc(text),branch:CFG.branch};if(cur)body.sha=cur.sha;
  const r=await gh.req('/repos/'+CFG.repo+'/contents/'+CFG.dataFile,{method:'PUT',body:JSON.stringify(body)});
  O.sha=(r&&r.content&&r.content.sha)||'';O.orig=JSON.stringify(O.data);O.size=text.length;O.src='github';O.head=head;clearDraft();
  await loadCommits();toast('Berhasil dipublish. Situs ter-update dalam 1-2 menit.','ok')}
 catch(e){if(e.status===401)lockNow('Token ditolak GitHub. Masuk lagi, perubahan kamu tersimpan sebagai draft.');
  else if(e.status===409||e.status===422)toast('Publish ditolak GitHub karena file berubah. Muat ulang data lalu coba lagi.','err');
  else if(e.status===403||e.status===404)toast('Tidak punya izin tulis ke repo: '+e.message,'err');
  else toast('Gagal publish: '+e.message,'err')}
 finally{O.busy=false;saveDraft();if(O.view==='shell')view(true)}};
const discard=async()=>{if(!dirty()||O.busy)return;if(!await ask('Buang perubahan?','Semua perubahan yang belum dipublish dikembalikan ke versi terakhir di GitHub.','Buang',true))return;O.data=JSON.parse(O.orig);clearDraft();view(true);toast('Perubahan dibuang')};

const vSkill=()=>{const S=(O.data||{}).skills||[];return head('Hard Skill','Grafik skill di halaman depan.')+note(4)+card('',S.length?'<ul class="o-list">'+S.map(s=>'<li><span class="o-th" style="background:'+esc(/^#[0-9a-f]{3,8}$/i.test(s.bg||'')?s.bg:'#222')+'">'+(s.i?'<img src="'+esc(s.i)+'" alt="">':'')+'</span><div><b>'+esc(s.n)+'</b><i class="o-meter w"><u style="width:'+Math.min(100,+s.p||0)+'%"></u></i></div><em>'+(+s.p||0)+'%</em></li>').join('')+'</ul>':empty('Belum ada skill'))};
const vProjects=()=>{const P=(O.data||{}).projects||[];return head('Projects & Produk','Project beserta produk di dalamnya.')+note(7)+(P.length?'<div class="o-tree">'+P.map(p=>'<section class="o-card"><div class="o-row">'+th(p.img,p.t)+'<div><b>'+esc(p.t)+'</b><small>'+esc(p.cat||'')+(p.year?' &middot; '+esc(p.year):'')+'</small></div><span class="o-pill st-'+esc(p.status==='Selesai'?'ok':p.status==='Berjalan'?'run':'idea')+'">'+esc(p.status||'Konsep')+'</span></div>'+
  ((p.products||[]).length?'<ul class="o-sub2">'+p.products.map(x=>'<li>'+ic('cert',14)+'<span>'+esc(x.t)+'</span>'+(x.badge?'<em>'+esc(x.badge)+'</em>':'')+'</li>').join('')+'</ul>':'<p class="o-mut o-pp">Belum ada produk</p>')+'</section>').join('')+'</div>':empty('Belum ada project'))};
const vGaleri=()=>{const G=(O.data||{}).gallery||[];return head('Galeri','Foto polaroid di halaman depan.')+note(5)+(G.length?'<div class="o-gal">'+G.map((g,i)=>'<figure><div class="o-ph1">'+(g.s?'<img src="'+esc(g.s)+'" alt="'+esc(g.a||'')+'" loading="lazy" decoding="async">':'')+'</div><figcaption><b>'+(i+1)+'</b>'+esc(g.a||'Tanpa deskripsi')+'</figcaption></figure>').join('')+'</div>':empty('Belum ada foto'))};
const vMusik=()=>{const M=(O.data||{}).music||[],tot=M.reduce((a,m)=>a+(+m.d||0),0);return head('Musik','Playlist player di halaman depan.')+note(6)+card('Playlist <em class="o-cnt">'+M.length+' dari 15 lagu &middot; '+fm(tot)+'</em>',M.length?'<ol class="o-list o-num">'+M.map(m=>'<li>'+th(m.cover,m.t)+'<div><b>'+esc(m.t)+'</b><small>'+esc(m.a||'')+'</small></div><span class="o-pill'+(m.src?' ok':' warn')+'">'+(m.src?'Audio ada':'Belum ada audio')+'</span><em>'+fm(m.d)+'</em></li>').join('')+'</ol>':empty('Belum ada lagu'))};
const vCards=(k,t,sub)=>()=>{const A=(O.data||{})[k]||[];return head(t,sub)+note(4)+(A.length?'<div class="o-gal c">'+A.map(x=>'<figure><div class="o-ph1">'+(x.img?'<img src="'+esc(x.img)+'" alt="" loading="lazy" decoding="async">':'')+'</div><figcaption><b>'+esc(x.t)+'</b><small>'+esc(x.d||'')+'</small>'+((x.tags||[]).length?'<span class="o-tags">'+x.tags.map(g=>'<u>'+esc(g)+'</u>').join('')+'</span>':'')+'</figcaption></figure>').join('')+'</div>':empty('Belum ada data'))};
const vTL=(k,t,sub)=>()=>{const A=(O.data||{})[k]||[];return head(t,sub)+note(4)+card('',A.length?'<ul class="o-list">'+A.map(x=>'<li>'+th(x.l,x.o)+'<div><b>'+esc(x.o)+'</b><small>'+esc(x.t||'')+(x.s?' &middot; '+esc(x.s):'')+'</small></div><em>'+esc(x.y||'')+'</em></li>').join('')+'</ul>':empty('Belum ada data'))};

const vSetelan=()=>{const ok=(b,t,s)=>'<li class="'+(b?'k':'w')+'">'+ic(b?'check':'alert',15)+'<span>'+t+(s?'<small>'+s+'</small>':'')+'</span></li>';
 return head('Pengaturan','Sesi, keamanan, dan data.')+'<div class="o-cols">'+
 card('Sesi','<dl class="o-kv"><dt>Akun GitHub</dt><dd>'+esc(O.user)+'</dd><dt>Repo</dt><dd>'+esc(CFG.repo)+'</dd><dt>Branch</dt><dd>'+esc(CFG.branch)+'</dd><dt>Jenis token</dt><dd>'+(O.kind==='fine'?'Fine-grained':O.kind==='classic'?'Classic':'Tidak dikenali')+'</dd><dt>Kunci otomatis</dt><dd>'+CFG.idleMinutes+' menit tanpa aktivitas</dd><dt>Disimpan di</dt><dd>'+(SS.get('own-tok')?'Memori + sessionStorage (hilang saat tab ditutup)':'Memori saja')+'</dd></dl><div class="o-acts"><button type="button" class="o-btn g" data-act="lock">'+ic('lock',16)+'Kunci sekarang</button><button type="button" class="o-btn dng" data-act="logout">'+ic('out',16)+'Keluar</button></div>')+
 card('Keamanan','<ul class="o-ckl">'+ok(O.kind==='fine','Token fine-grained',O.kind==='fine'?'Hanya untuk repo yang dipilih.':'Classic token punya akses lebih luas. Disarankan ganti ke fine-grained.')+ok(O.push!==false,'Izin tulis ke repo',O.push===null?'Tidak bisa diverifikasi, akan dicek saat Publish.':'Contents: Read and write terdeteksi.')+ok(location.protocol==='https:'||location.hostname==='localhost','Koneksi aman (HTTPS)')+ok(true,'Token tidak ada di kode atau repo','Hanya dikirim ke api.github.com.')+'</ul>')+'</div>'+
 card('Data','<dl class="o-kv"><dt>Sumber</dt><dd>'+(O.src==='github'?'GitHub: '+esc(CFG.dataFile):'Salinan lokal (situs yang sedang tampil)')+'</dd><dt>Ukuran</dt><dd>'+(O.size?(O.size/1024).toFixed(1)+' KB':'-')+'</dd><dt>Perubahan belum disimpan</dt><dd>'+(dirty()?'Ada':'Tidak ada')+'</dd></dl><div class="o-acts"><button type="button" class="o-btn g" data-act="reload">'+ic('refresh',16)+'Muat ulang dari GitHub</button><a class="o-btn g" href="https://github.com/'+esc(CFG.repo)+'" target="_blank" rel="noopener noreferrer">'+ic('ext',16)+'Buka repo</a></div>')+
 card('Pintasan','<dl class="o-kv"><dt><kbd>Ctrl</kbd> <kbd>K</kbd></dt><dd>Cari bagian atau perintah</dd><dt><kbd>Ctrl</kbd> <kbd>S</kbd></dt><dd>Publish perubahan</dd><dt><kbd>Esc</kbd></dt><dd>Tutup dialog atau menu</dd></dl>')};

const VIEWS={ringkas:vRingkas,profil:vProfil,skill:vSkill,projects:vProjects,galeri:vGaleri,musik:vMusik,certs:vCards('certs','Sertifikat','Sertifikat di tab Portofolio.'),awards:vCards('awards','Penghargaan','Penghargaan di tab Portofolio.'),edu:vTL('edu','Pendidikan','Riwayat pendidikan di halaman About.'),exp:vTL('exp','Pengalaman','Riwayat pengalaman di halaman About.'),setelan:vSetelan};

/* ---------- render ---------- */
const saveChip=()=>{const c=root.querySelector('#oSave');if(!c)return;const d=dirty();c.className='o-chip'+(O.busy?'':(d?' warn':' ok'));c.innerHTML='<i></i>'+(O.busy?'Menyimpan...':d?'Ada perubahan':'Tersimpan');
 root.querySelectorAll('[data-act=discard]').forEach(b=>{b.disabled=!d||O.busy});
 root.querySelectorAll('[data-act=publish]').forEach(b=>{b.disabled=!d||O.busy||O.push===false;b.title=O.push===false?'Token tidak punya izin tulis':'Publish ke GitHub (Ctrl S)'})};
const view=keep=>{const v=root.querySelector('#oView');if(!v)return;v.innerHTML=(VIEWS[O.sec]||vRingkas)();v.classList.remove('o-v');void v.offsetWidth;v.classList.add('o-v');const m=root.querySelector('#oMain');if(m&&!keep){m.scrollTop=0}if(O.sec==='profil')pRefresh();saveChip();
 document.title=secOf(O.sec).t+' · Owner | '+document.title.replace(/^.*?·\s*Owner\s*\|\s*/,'').replace(/^.*\|\s*/,'')};
const render=()=>{if(O.view==='login'){root.innerHTML=vLogin();const t=root.querySelector('#oTok');if(t&&isOpen)setTimeout(()=>t.focus(),60)}else if(O.view==='loading')root.innerHTML=vLoading();else{root.innerHTML=vShell();view()}};

/* ---------- palet perintah ---------- */
const palette=()=>{if(O.view!=='shell'||root.querySelector('.o-pal'))return;
 const items=SEC.map(s=>({t:s.t,k:'Buka',i:s.i,run:()=>{location.hash='#/owner/'+s.id}})).concat([{t:'Publish perubahan',k:'Perintah',i:'upload',run:publish},{t:'Muat ulang data dari GitHub',k:'Perintah',i:'refresh',run:reload},{t:'Kunci sekarang',k:'Perintah',i:'lock',run:()=>lockNow('')},{t:'Buka situs',k:'Perintah',i:'ext',run:exit},{t:'Keluar',k:'Perintah',i:'out',run:logout}]);
 const d=document.createElement('div');d.className='o-modal o-pal';d.innerHTML='<div class="o-pbox" role="dialog" aria-modal="true" aria-label="Cari perintah"><div class="o-pin">'+ic('search',18)+'<input type="text" placeholder="Cari bagian atau perintah..." aria-label="Cari" autocomplete="off" spellcheck="false"></div><ul class="o-pl"></ul></div>';
 const inp=d.querySelector('input'),ul=d.querySelector('ul');let sel=0,cur=items;
 const draw=()=>{ul.innerHTML=cur.length?cur.map((x,i)=>'<li data-i="'+i+'" class="'+(i===sel?'on':'')+'">'+ic(x.i,16)+'<span>'+esc(x.t)+'</span><em>'+x.k+'</em></li>').join(''):'<li class="o-mut">Tidak ada hasil</li>'};
 const fin=run=>{d.classList.remove('in');setTimeout(()=>d.remove(),200);document.removeEventListener('keydown',kd,true);if(run)run()};
 const kd=e=>{if(e.key==='Escape'){e.stopPropagation();fin()}else if(e.key==='ArrowDown'){e.preventDefault();sel=(sel+1)%Math.max(1,cur.length);draw()}else if(e.key==='ArrowUp'){e.preventDefault();sel=(sel-1+cur.length)%Math.max(1,cur.length);draw()}else if(e.key==='Enter'&&cur[sel]){e.preventDefault();fin(cur[sel].run)}};
 inp.addEventListener('input',()=>{const q=inp.value.trim().toLowerCase();cur=items.filter(x=>x.t.toLowerCase().includes(q));sel=0;draw()});
 ul.addEventListener('click',e=>{const li=e.target.closest('li[data-i]');if(li)fin(cur[+li.dataset.i].run)});d.addEventListener('click',e=>{if(e.target===d)fin()});
 document.addEventListener('keydown',kd,true);root.appendChild(d);draw();requestAnimationFrame(()=>{d.classList.add('in');inp.focus()})};

/* ---------- aksi ---------- */
const reload=async()=>{if(dirty()&&!await ask('Muat ulang data?','Perubahan yang belum disimpan akan dibuang.','Muat ulang',true))return;clearDraft();O.data=null;O.view='loading';render();try{await Promise.all([loadData(),loadCommits()]);O.view='shell';render();toast('Data dimuat ulang dari GitHub','ok')}catch(e){if(e.status===401){lockNow('Token ditolak GitHub. Masuk lagi.');return}O.view='shell';render();toast('Gagal memuat: '+e.message,'err')}};
const logout=async()=>{if(dirty()&&!await ask('Keluar sekarang?','Ada perubahan yang belum disimpan dan akan hilang.','Keluar',true))return;clearDraft();O.tok='';gh.tok='';O.data=null;O.orig='';SS.del('own-tok');O.msg='';O.view='login';render();toast('Anda sudah keluar')};
const parse=()=>{const m=location.hash.match(/^#\/owner(?:\/([a-z]+))?\/?$/);return m?{sec:SEC.some(s=>s.id===m[1])?m[1]:'ringkas'}:null};
const route=()=>{const r=parse();if(!r){close();return}open();O.sec=r.sec;navOpen=false;
 if(O.view==='shell'){const wrap=root.querySelector('.o-shell');wrap&&wrap.classList.remove('nav-open');root.querySelectorAll('.o-it').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#/owner/'+O.sec));const c=root.querySelector('.o-crumb b');if(c)c.textContent=secOf(O.sec).t;view()}
 else if(O.view==='login'&&!O.tok){const s=SS.get('own-tok');if(s&&!O.locked){O.view='loading';render();doLogin(s,true).then(enter).catch(e=>{SS.del('own-tok');O.view='login';O.msg=e.message;render()})}else render()}};

const bind=()=>{
 root.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act;
  if(a==='exit')exit();else if(a==='lock')lockNow('Terkunci. Masuk lagi untuk melanjutkan.');else if(a==='logout')logout();else if(a==='reload')reload();else if(a==='cmd')palette();else if(a==='publish')publish();else if(a==='discard')discard();
  else if(a==='lk-add'){const D=O.data,L=D.links||(D.links=[]);if(L.length>=8){toast('Maksimal 8 link.','warn');return}L.push({n:'Link baru',h:'@username',u:'#',i:'LK'});view(true);touched();const r=root.querySelectorAll('.o-lk');const f=r.length&&r[r.length-1].querySelector('[data-l$=".n"]');if(f){f.focus();f.select()}}
  else if(a==='lk-del'){O.data.links.splice(+b.dataset.i,1);view(true);touched()}
  else if(a==='lk-up'||a==='lk-dn'){const L=O.data.links,i=+b.dataset.i,j=a==='lk-up'?i-1:i+1;if(j<0||j>=L.length)return;const t=L[i];L[i]=L[j];L[j]=t;view(true);touched()}
  else if(a==='menu'){navOpen=!navOpen;const w=root.querySelector('.o-shell');w&&w.classList.toggle('nav-open',navOpen)}
  else if(a==='nav'){navOpen=false}
  else if(a==='peek'){const i=root.querySelector('#oTok');if(i){i.type=i.type==='password'?'text':'password'}}});
 root.addEventListener('submit',async e=>{if(e.target.id!=='oForm')return;e.preventDefault();const btn=root.querySelector('#oGo'),err=root.querySelector('#oErr');err.textContent='';btn.disabled=true;btn.textContent='Memeriksa...';
  try{await doLogin(root.querySelector('#oTok').value,root.querySelector('#oRem').checked);await enter()}catch(ex){err.textContent=ex.message;btn.disabled=false;btn.textContent='Masuk'}});
 root.addEventListener('input',e=>{const t=e.target;if(t&&t.dataset&&(t.dataset.f||t.dataset.l))pSet(t)});
 root.addEventListener('error',e=>{const t=e.target,f=t&&t.tagName==='IMG'&&t.closest('figure[data-pv]');if(f)f.classList.add('miss')},true);
 addEventListener('hashchange',route);
 document.addEventListener('keydown',e=>{if(!isOpen)return;if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();e.stopPropagation();palette()}else if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='s'){e.preventDefault();e.stopPropagation();publish()}else if(e.key==='Escape'&&navOpen&&!root.querySelector('.o-modal')){navOpen=false;const w=root.querySelector('.o-shell');w&&w.classList.remove('nav-open')}},true);
 addEventListener('beforeunload',e=>{if(dirty()){e.preventDefault();e.returnValue=''}})};

const init=()=>{build();bind();startIdle();window.OWNX={isOpen:()=>isOpen,exit,open:()=>{location.hash='#/owner'}};if(parse())route()};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
