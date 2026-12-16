(function(){
'use strict';
const CFG=Object.assign({idleMinutes:30,supabase:null},window.OWNER_CFG||{});
document.addEventListener('load',function(e){var t=e.target;if(t&&t.tagName==='IMG'&&t.hasAttribute('data-ph')&&t.parentNode)t.parentNode.classList.add('ok')},true);document.addEventListener('error',function(e){var t=e.target;if(t&&t.tagName==='IMG'&&t.hasAttribute('data-ph'))t.remove()},true);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const SS={get(k){try{return sessionStorage.getItem(k)}catch(e){return null}},set(k,v){try{sessionStorage.setItem(k,v)}catch(e){}},del(k){try{sessionStorage.removeItem(k)}catch(e){}}};
const IC={grid:'M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z',home:'M3 11l9-8 9 8v9a2 2 0 0 1-2 2h-4v-7H9v7H5a2 2 0 0 1-2-2z',user:'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8',chart:'M4 20V10M10 20V4M16 20v-7M22 20H2',folder:'M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z',image:'M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 6M8.5 9.5h.01',music:'M9 18V5l11-2v13M6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6M17 19a3 3 0 1 0 0-6 3 3 0 0 0 0 6',award:'M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12M8.2 13.9L7 22l5-3 5 3-1.2-8.1',cert:'M7 3h10a2 2 0 0 1 2 2v14l-4-2-3 2-3-2-4 2V5a2 2 0 0 1 2-2zM9 8h6M9 12h4',cap:'M2 9l10-5 10 5-10 5zM6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5',brief:'M3 8h18v12H3zM8 8V5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v3M3 13h18',sliders:'M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6',lock:'M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4',out:'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9',ext:'M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5',menu:'M4 6h16M4 12h16M4 18h16',x:'M6 6l12 12M18 6L6 18',check:'M5 13l4 4L19 7',eye:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6',refresh:'M21 12a9 9 0 1 1-3-6.7L21 8M21 3v5h-5',search:'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16M21 21l-4.3-4.3',git:'M6 3v12M18 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6M6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6M18 9a9 9 0 0 1-9 9',shield:'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z',alert:'M12 9v4M12 17h.01M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z',key:'M15 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0zM11 11l-8 8v2h3v-2h2v-2h2l1-1',back:'M19 12H5M12 19l-7-7 7-7',upload:'M12 16V4M7 9l5-5 5 5M4 20h16',dot:'M12 12h.01'};
Object.assign(IC,{globe:'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20',phone:'M7 2h10a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zM11 18h2',tablet:'M5 2h14a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zM11 18h2',laptop:'M4 5h16v11H4zM2 20h20',trash:'M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14',copy:'M9 9h11v11H9zM5 15V4h11',down:'M12 4v12M6 12l6 6 6-6M4 21h16',gear:'M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z'});
const ic=(n,s=18)=>'<svg class="ic" width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+IC[n]+'"/></svg>';
const SEC=[
 {id:'ringkas',t:'Ringkasan',i:'home',g:'Umum'},
 {id:'profil',t:'Profil',i:'user',g:'Konten',stage:4},
 {id:'skill',t:'Hard Skill',i:'sliders',g:'Konten',stage:4,n:d=>(d.skills||[]).length},
 {id:'projects',t:'Projects & Produk',i:'folder',g:'Konten',stage:7,n:d=>(d.projects||[]).length},
 {id:'katalog',t:'Katalog',i:'grid',g:'Konten',stage:9,n:d=>(d.catalog||[]).length},
 {id:'market',t:'Market',i:'chart',g:'Konten',stage:10,n:d=>mkEff(d).length},
 {id:'galeri',t:'Galeri',i:'image',g:'Konten',stage:5,n:d=>(d.gallery||[]).length},
 {id:'musik',t:'Musik',i:'music',g:'Konten',stage:6,n:d=>(d.music||[]).length},
 {id:'certs',t:'Sertifikat',i:'cert',g:'Konten',stage:4,n:d=>(d.certs||[]).length},
 {id:'awards',t:'Penghargaan',i:'award',g:'Konten',stage:4,n:d=>(d.awards||[]).length},
 {id:'edu',t:'Pendidikan',i:'cap',g:'Konten',stage:4,n:d=>(d.edu||[]).length},
 {id:'exp',t:'Pengalaman',i:'brief',g:'Konten',stage:4,n:d=>(d.exp||[]).length},
 {id:'setelan',t:'Pengaturan',i:'gear',g:'Sistem'},
 {id:'bahasa',t:'Bahasa',i:'globe',g:'Sistem'}];
const ROAD=[['Data situs terpusat di database Supabase',1],['Login Supabase dan penguatan keamanan',2],['Mesin Publish (draft, tolak konflik)',3],['Editor teks: profil, skill, sertifikat, riwayat',4],['Foto: galeri, hero, profil, kontak (kompres otomatis)',5],['Musik: upload lagu, sampul, urutan',6],['Projects dan produk di dalamnya',7],['Katalog layanan dan pasar harga live',8],['Riwayat login dan terjemahan otomatis',9]];
const DONE=9,PART={};

const rel=iso=>{const s=(Date.now()-new Date(iso))/1000;if(!(s>=0))return '';if(s<60)return 'baru saja';const m=s/60;if(m<60)return Math.floor(m)+' menit lalu';const h=m/60;if(h<24)return Math.floor(h)+' jam lalu';const d=h/24;if(d<30)return Math.floor(d)+' hari lalu';return new Date(iso).toLocaleDateString('id-ID',{day:'numeric',month:'short',year:'numeric'})};
const lu=s=>(O&&O.local&&O.local[s])||s;
const th=(src,t)=>'<span class="o-th">'+(src?'<img src="'+esc(lu(src))+'" alt="" loading="lazy" decoding="async">':'<b>'+esc((t||'?').trim().charAt(0).toUpperCase())+'</b>')+'</span>';
const fm=s=>{s=Math.max(0,Math.floor(s||0));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};

const O={local:{},open:{},ups:[],upBusy:false,busy:false,restored:false,tok:'',user:'',sec:'ringkas',data:null,orig:'',src:'',size:0,last:Date.now(),warned:false,locked:false,view:'sblogin',msg:'',sb:null};
let root,idleT=0,isOpen=false,closeT=0,navOpen=false;
const dirty=()=>!!O.data&&JSON.stringify(O.data)!==O.orig;

const build=()=>{root=document.createElement('div');root.id='own';root.hidden=true;root.setAttribute('role','region');root.setAttribute('aria-label','Mode Owner');document.body.appendChild(root)};
const open=()=>{clearTimeout(closeT);if(isOpen)return;isOpen=true;root.hidden=false;document.documentElement.classList.add('own-open');requestAnimationFrame(()=>requestAnimationFrame(()=>root.classList.add('on')));document.dispatchEvent(new CustomEvent('app-toggle',{detail:true}))};
const close=()=>{if(!isOpen)return;isOpen=false;root.classList.remove('on');document.documentElement.classList.remove('own-open');document.dispatchEvent(new CustomEvent('app-toggle',{detail:false}));closeT=setTimeout(()=>{if(!isOpen)root.hidden=true},380)};
const exit=()=>{if(/^\/owner(\/|$)/.test(location.pathname))RT.go('/',true);close()};

const toast=(m,k)=>{let box=root.querySelector('.o-toasts');if(!box){box=document.createElement('div');box.className='o-toasts';box.setAttribute('role','status');root.appendChild(box)}
 const t=document.createElement('div');t.className='o-toast'+(k?' '+k:'');t.textContent=m;box.appendChild(t);requestAnimationFrame(()=>t.classList.add('in'));setTimeout(()=>{t.classList.remove('in');setTimeout(()=>t.remove(),400)},3800)};
const ask=(title,msg,okTxt,danger)=>new Promise(res=>{const d=document.createElement('div');d.className='o-modal';d.innerHTML='<div class="o-dlg" role="dialog" aria-modal="true"><h3>'+esc(title)+'</h3><p>'+esc(msg)+'</p><div class="o-dact"><button type="button" class="o-btn g" data-r="0">Batal</button><button type="button" class="o-btn'+(danger?' dng':'')+'" data-r="1">'+esc(okTxt||'Ya')+'</button></div></div>';
 const fin=v=>{d.classList.remove('in');setTimeout(()=>d.remove(),250);document.removeEventListener('keydown',kd,true);res(v)},kd=e=>{if(e.key==='Escape'){e.stopPropagation();fin(false)}};
 d.addEventListener('click',e=>{const b=e.target.closest('[data-r]');if(b)fin(b.dataset.r==='1');else if(e.target===d)fin(false)});document.addEventListener('keydown',kd,true);root.appendChild(d);requestAnimationFrame(()=>d.classList.add('in'));d.querySelector('[data-r="1"]').focus()});

const loadData=async()=>{
 if(window.SITE){O.data=RT.fix(JSON.parse(JSON.stringify(window.SITE)));O.src='lokal';O.size=0}
 if(dbOn()&&O.sb){try{let D=await dbLoad();
  if(D.mode==='empty'){if(!O.data)throw new Error('Database masih kosong dan belum ada data untuk dijadikan isi awal.');D=await dbSeed(O.data);O.seeded=true}
  O.db=D;O.data=RT.fix(JSON.parse(JSON.stringify(D.data)));O.src='supabase';O.size=JSON.stringify(D.data).length;O.dbErr=''}
  catch(e){if(e.status===401)throw e;O.db={mode:'err'};O.dbErr=e.message||'error'}}
 if(!O.data)throw new Error('Data situs tidak ditemukan. Database tidak terbaca dan situs belum memuat data.');
 O.orig=JSON.stringify(O.data);restoreDraft()};

const SBK='own-sb';
const LS={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v);return true}catch(e){return false}},del(k){try{localStorage.removeItem(k)}catch(e){}}};
const SB_DAYS=30;
const rtRead=()=>{const v=LS.get(SBK);if(v){try{const o=JSON.parse(v);if(o&&typeof o.rt==='string'&&o.rt&&+o.exp>Date.now())return{rt:o.rt,exp:+o.exp}}catch(e){}LS.del(SBK)}const s=SS.get(SBK);return s?{rt:s,exp:0}:null};
const rtWrite=(rt,exp)=>{const e=exp&&exp>Date.now()?exp:Date.now()+SB_DAYS*864e5;if(LS.set(SBK,JSON.stringify({rt,exp:e})))SS.del(SBK);else SS.set(SBK,rt)};
const rtClear=()=>{SS.del(SBK);LS.del(SBK)};
const snapSave=d=>{try{localStorage.setItem('sl:last:v1',JSON.stringify(d))}catch(e){}};
const sbOn=()=>!!(CFG.supabase&&CFG.supabase.url&&CFG.supabase.anonKey);
const sbU=p=>String(CFG.supabase.url).replace(/\/+$/,'')+'/auth/v1/'+p;
const sbH=x=>Object.assign({'apikey':CFG.supabase.anonKey,'Content-Type':'application/json'},x||{});
const sbSet=(j,remember,exp)=>{O.sb={at:j.access_token,rt:j.refresh_token||'',email:(j.user&&j.user.email)||(O.sb&&O.sb.email)||''};O.persist=!!(remember&&j.refresh_token);if(O.persist)rtWrite(j.refresh_token,exp)};
const sbCall=async(path,body)=>{let r,j=null;
 try{r=await fetch(sbU(path),{method:'POST',headers:sbH(),body:JSON.stringify(body)})}catch(e){throw new Error('Tidak bisa menghubungi server. Cek koneksi internet.')}
 try{j=await r.json()}catch(e){}
 if(!r.ok||!j||!j.access_token){const c=(j&&(j.error_code||j.code))||'';
  if(c==='invalid_credentials')throw new Error('Email atau sandi salah.');
  if(c==='email_not_confirmed')throw new Error('Email belum dikonfirmasi. Di Supabase, buat ulang user dengan Auto Confirm User, atau matikan Confirm Email.');
  if(r.status===429||c==='over_request_rate_limit')throw new Error('Terlalu banyak percobaan. Tunggu beberapa menit lalu coba lagi.');
  if(r.status===401||r.status===403)throw new Error('Konfigurasi login ditolak. Cek anonKey di owner-config.js.');
  throw new Error('Login gagal'+(j&&(j.msg||j.message)?': '+(j.msg||j.message):' (kode '+r.status+').'))}
 return j};
const sbLogin=async(email,pw,remember)=>{if(!sbOn())throw new Error('Supabase belum dikonfigurasi di owner-config.js.');email=(email||'').trim();if(!email||!pw)throw new Error('Isi email dan sandi dulu.');const j=await sbCall('token?grant_type=password',{email,password:pw});if(!remember)rtClear();sbSet(j,remember)};
const sbRefresh=async rt=>{
 const run=async()=>{const cur=O.persist?rtRead():null;sbSet(await sbCall('token?grant_type=refresh_token',{refresh_token:cur?cur.rt:rt}),O.persist,cur?cur.exp:0)};
 if(navigator.locks&&navigator.locks.request)return navigator.locks.request('own-sb-rt',run);
 return run()};
const sbOut=()=>{const at=O.sb&&O.sb.at;O.sb=null;if(O.persist)rtClear();O.persist=false;if(at)fetch(sbU('logout?scope=local'),{method:'POST',headers:sbH({'Authorization':'Bearer '+at})}).catch(()=>{})};
const DBT=()=>(CFG.supabase&&CFG.supabase.table)||'site_content';
const dbOn=()=>sbOn()&&!!window.SITEDB;
const dbU=q=>String(CFG.supabase.url).replace(/\/+$/,'')+'/rest/v1/'+encodeURIComponent(DBT())+(q||'');
const canon=v=>JSON.stringify(v,(k,x)=>x&&typeof x==='object'&&!Array.isArray(x)?Object.keys(x).sort().reduce((o,kk)=>{o[kk]=x[kk];return o},{}):x);
const dbReq=async(method,q,body,retry)=>{let r,j=null;
 const h=sbH({'Accept':'application/json'});if(O.sb&&O.sb.at)h.Authorization='Bearer '+O.sb.at;if(method!=='GET')h.Prefer='return=representation';
 try{r=await fetch(dbU(q),{method,cache:'no-store',headers:h,body:body?JSON.stringify(body):undefined})}catch(e){throw new Error('Tidak bisa menghubungi server. Cek koneksi internet.')}
 try{j=await r.json()}catch(e){}
 if(r.status===401&&!retry&&O.sb&&O.sb.rt){await sbRefresh(O.sb.rt);return dbReq(method,q,body,true)}
 if(!r.ok){const e=new Error((j&&(j.message||j.hint))||('HTTP '+r.status));e.status=r.status;e.code=j&&j.code;throw e}
 return j};
const dbFrom=(rows)=>{const p=window.SITEDB.pick(rows);return p?{mode:'row',idCol:p.idCol,idVal:p.idVal,col:p.col,keys:Object.keys(p.row),canon:canon(p.data),data:p.data}:null};
const dbSeed=async data=>{const cols=['data','content','value'],ids=[{id:'main'},{}];let last=null;
 for(const c of cols)for(const idv of ids){try{const body=Object.assign({},idv);body[c]=data;const res=await dbReq('POST','',body);const D=Array.isArray(res)&&res[0]?dbFrom(res):null;if(D)return D;last=new Error('Database tidak mengembalikan baris yang baru dibuat.')}
  catch(e){last=e;if(e.status===401||e.status===403||e.status>=500||!e.status)throw e}}
 throw last||new Error('Gagal membuat baris awal')};
const dbLoad=async()=>{const rows=await dbReq('GET','?select=*&limit=20');const D=Array.isArray(rows)?dbFrom(rows):null;return D||{mode:'empty'}};
const dbSave=async data=>{const D=O.db;if(!D||D.mode!=='row'||!D.idCol)throw Object.assign(new Error('Baris data di database tidak dikenali.'),{status:0});
 const q='?'+D.idCol+'=eq.'+encodeURIComponent(D.idVal),cur=await dbReq('GET',q+'&select=*'),p=Array.isArray(cur)&&cur[0]?window.SITEDB.pick(cur):null;
 if(!p||canon(p.data)!==D.canon)throw Object.assign(new Error('conflict'),{status:409});
 const body={};body[D.col]=data;if(D.keys.includes('updated_at'))body.updated_at=new Date().toISOString();
 const res=await dbReq('PATCH',q,body);
 if(!Array.isArray(res)||!res.length)throw Object.assign(new Error('Database menolak penulisan (tidak ada baris yang berubah).'),{status:403,rls:true});
 D.canon=canon(data)};
const idleTxt=()=>CFG.idleMinutes>=120?Math.round(CFG.idleMinutes/60)+' jam':CFG.idleMinutes+' menit';
const startSb=()=>{O.tok='sb';O.user=(O.sb&&O.sb.email)||'owner';O.locked=false;O.msg='';O.last=Date.now();LS.set('own-act',String(O.last));O.warned=false;return enter()};
const lockNow=reason=>{llEnd(llWhy(reason));O.tok='';sbOut();O.locked=true;O.msg=reason||'';O.view='sblogin';render()};
const enter=async()=>{O.view='loading';render();try{if(!(O.data&&dirty()))await loadData();if(SS.get('own-json-pending')&&O.data&&!dirty())pubJson();O.view='shell'}catch(e){if(e.status===401){lockNow('Sesi ditolak server. Masuk lagi.');return}O.view='shell';toast('Gagal memuat data: '+e.message,'err')}render();if(O.restored){O.restored=false;toast('Draft perubahan sebelumnya dipulihkan. Cek lalu Publish, atau Buang.','warn')}
 if(O.seeded){O.seeded=false;toast('Data situs disalin ke database Supabase sebagai isi awal.','ok')}
 if(O.dbErr){toast('Database Supabase tidak terbaca: '+O.dbErr+'. Publish dimatikan sampai ini beres.','err')}};

let actT=0;
const startIdle=()=>{clearInterval(idleT);idleT=setInterval(()=>{if(!O.tok||!isOpen)return;const last=Math.max(O.last,+LS.get('own-act')||0),left=CFG.idleMinutes*60-(Date.now()-last)/1000;
 if(left<=0){lockNow('Terkunci otomatis karena '+idleTxt()+' tanpa aktivitas.');return}
 if(left<=60&&!O.warned){O.warned=true;toast('Terkunci otomatis dalam 1 menit. Geser atau klik apa saja untuk tetap masuk.','warn')}},1000);
 ['pointerdown','keydown','wheel','touchstart'].forEach(ev=>addEventListener(ev,()=>{if(O.tok){const n=Date.now();O.last=n;O.warned=false;if(n-actT>15000){actT=n;LS.set('own-act',String(n))}}},{passive:true,capture:true}))};

const phUrl=()=>{const dp=O&&O.data&&O.data.profile,sp=window.SITE&&window.SITE.profile,u=(dp&&typeof dp.photo==='string'&&dp.photo.trim())?lu(dp.photo.trim()):(sp&&typeof sp.photo==='string'?sp.photo.trim():'');return u||''};
const lgIcon=(cls,sz)=>{const u=phUrl();
 return '<div class="o-lg'+(cls?' '+cls:'')+(u?' o-ph':'')+'">'+ic('lock',sz||26)+(u?'<img src="'+esc(u)+'" alt="Foto profil" decoding="async" data-ph="1">':'')+'</div>'};
const avIcon=ch=>{const u=phUrl();return '<span class="o-av'+(u?' o-ph':'')+'">'+esc(ch)+(u?'<img src="'+esc(u)+'" alt="Foto profil" decoding="async" data-ph="1">':'')+'</span>'};
const vSbLogin=()=>'<div class="o-login"><div class="o-lc"><button type="button" class="o-lx" data-act="exit" aria-label="Kembali ke website">'+ic('x',18)+'</button>'+
 lgIcon()+'<h1>Portofolio Login</h1><p class="o-sub">Masuk dengan Email &amp; Password</p>'+
 (O.msg?'<div class="o-banner">'+ic('alert',16)+'<span>'+esc(O.msg)+'</span></div>':'')+
 '<form id="sbForm" autocomplete="on"><label class="o-f"><span>Email</span><div class="o-pw"><input id="sbEm" type="email" spellcheck="false" autocapitalize="off" autocomplete="username" placeholder="Email@gmail.com" required></div></label>'+
 '<label class="o-f"><span>Password</span><div class="o-pw"><input id="sbPw" type="password" autocomplete="current-password" placeholder="Password" required><button type="button" class="o-eye" data-act="peek-sb" aria-label="Tampilkan password">'+ic('eye',18)+'</button></div></label>'+
 '<label class="o-ck"><input type="checkbox" id="sbRem" checked><span>Ingat saya selama 30 hari</span></label>'+
 '<button class="o-btn o-wide" type="submit" id="sbGo">Masuk</button><div class="o-err" id="sbErr" role="alert"></div></form>'+
 '<div class="o-foot">'+ic('shield',15)+'<span>Area khusus admin</span><i>terenkripsi</i></div></div></div>';
const vLoading=()=>'<div class="o-login"><div class="o-lc o-ldg"><div class="o-spin"></div><b>Menghubungkan...</b><span>Memuat data situs</span></div></div>';

const secOf=id=>SEC.find(s=>s.id===id)||SEC[0];
const vShell=()=>{const grp=[...new Set(SEC.map(s=>s.g))],cur=secOf(O.sec),d=O.data||{};
 return '<div class="o-shell'+(navOpen?' nav-open':'')+'"><aside class="o-nav" id="oNav" aria-label="Menu owner"><div class="o-brand">'+lgIcon('sm',18)+'<div><b>Mode Owner</b><small>'+esc((d.profile&&d.profile.name)||'Situs saya')+'</small></div></div>'+
  grp.map(g=>'<div class="o-grp">'+esc(g)+'</div>'+SEC.filter(s=>s.g===g).map(s=>'<a href="/owner/'+s.id+'" class="o-it'+(s.id===O.sec?' on':'')+'" data-act="nav">'+ic(s.i,17)+'<span>'+esc(s.t)+'</span>'+(s.n?'<em>'+s.n(d)+'</em>':'')+'</a>').join('')).join('')+
  '<div class="o-user">'+avIcon(O.user.charAt(0).toUpperCase())+'<div><b>'+esc(O.user)+'</b><small>'+'Login Supabase'+'</small></div><button type="button" data-act="lock" aria-label="Kunci sekarang" title="Kunci sekarang">'+ic('lock',17)+'</button><button type="button" data-act="logout" aria-label="Keluar" title="Keluar">'+ic('out',17)+'</button></div></aside>'+
  '<div class="o-scrim" data-act="menu"></div><div class="o-col"><header class="o-bar"><button type="button" class="o-ib o-mb" data-act="menu" aria-label="Menu">'+ic('menu',20)+'</button>'+
  '<button type="button" class="o-ib o-xb" data-act="exit" aria-label="Kembali ke website">'+ic('back',18)+'<span>Website</span></button><div class="o-crumb"><span>Owner</span><i>/</i><b>'+esc(cur.t)+'</b></div><div class="o-sp"></div>'+
  '<button type="button" class="o-cmdb" data-act="cmd" aria-label="Cari perintah">'+ic('search',16)+'<span>Cari...</span><kbd>Ctrl K</kbd></button>'+
  '<span class="o-chip" id="oSave" title="Status perubahan"></span><button type="button" class="o-btn g sm" data-act="discard" disabled>Buang</button><button type="button" class="o-btn sm" data-act="publish" disabled title="Publish (Ctrl S)">'+ic('upload',15)+'Publish</button></header>'+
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
 add('CV belum diisi',((!pf.cv||pf.cv==='#')&&!pf.cvImg)?1:0,'isi Foto CV atau Link CV di Profil');
 add('Pengalaman masih data contoh',(d.exp||[]).filter(x=>/^Nama Perusahaan/.test(x.o||'')).length,'ganti atau hapus di bagian Pengalaman');
 add('Skill di bawah 66%',(d.skills||[]).filter(x=>(+x.p||0)<66).length,'');
 return L};

const vRingkas=()=>{const d=O.data||{},P=d.projects||[],np=P.reduce((a,p)=>a+(p.products||[]).length,0),mu=(d.music||[]).length,pf=d.profile||{},ck=checks(d),open_=ck.filter(c=>c.n).length;
 const stats=[['folder','Project',P.length],['cert','Produk',np],['image','Foto galeri',(d.gallery||[]).length],['music','Lagu',mu+'<small>/15</small>',mu/15],['sliders','Skill',(d.skills||[]).length],['grid','Katalog',(d.catalog||[]).length],['award','Sertifikat',(d.certs||[]).length+(d.awards||[]).length]];
 return head('Halo, '+(pf.name||O.user),'Ringkasan kondisi konten situs kamu.')+
 '<div class="o-hero"><div class="o-hl"><span class="o-pill ok">'+ic('check',13)+' Terhubung</span><span class="o-pill">'+ic('shield',13)+' Supabase / '+esc(DBT())+'</span><span class="o-pill'+(O.src==='supabase'?'':' warn')+'">Data: '+(O.src==='supabase'?'database (terbaru)':'salinan lokal')+'</span></div>'+
 '<p>'+(O.src==='supabase'?'Isi situs dibaca dan disimpan langsung ke database Supabase.':'Database belum terbaca, jadi yang tampil adalah salinan lokal dan Publish dimatikan.')+'</p></div>'+
 '<div class="o-grid">'+stats.map(s=>'<div class="o-stat">'+ic(s[0],18)+'<b>'+s[2]+'</b><span>'+s[1]+'</span>'+(s[3]!=null?'<i class="o-meter"><u style="width:'+Math.min(100,s[3]*100)+'%"></u></i>':'')+'</div>').join('')+'</div>'+
 card('Riwayat perubahan','<div id="chBox">'+chInner()+'</div>')+
 '<div class="o-cols">'+card('Kelengkapan konten <em class="o-cnt'+(open_?' warn':' ok')+'">'+(open_?open_+' perlu dilengkapi':'Lengkap')+'</em>','<ul class="o-ckl">'+ck.map(c=>'<li class="'+(c.n?'w':'k')+'">'+ic(c.n?'alert':'check',15)+'<span>'+esc(c.t)+(c.n&&c.hint?'<small>'+esc(c.hint)+'</small>':'')+'</span><b>'+(c.n?c.n:'OK')+'</b></li>').join('')+'</ul>')+
 card('Fitur dashboard <em class="o-cnt ok">Siap rilis</em>','<ol class="o-road">'+ROAD.map(r=>'<li class="'+(r[1]<=DONE?'d':r[1]===DONE+1?'n':'')+'"><i>'+(r[1]<=DONE?ic('check',13):r[1])+'</i><span>'+esc(r[0])+'</span><em>'+(r[1]<=DONE?'Selesai':r[1]===DONE+1?(PART[r[1]]?'Berjalan: '+PART[r[1]]:'Berikutnya'):'')+'</em></li>').join('')+'</ol>')+'</div>'};

const URLOK=u=>{u=(u||'').trim();if(!u)return true;if(/^(https?:|mailto:|tel:)\S+$/i.test(u))return true;return u==='#'||/^[\w.\/%-]+$/.test(u)};
const pChk=d=>{const p=d.profile||{},e={},s=v=>String(v==null?'':v).trim();
 if(!s(p.name))e.name='Nama wajib diisi.';else if(s(p.name).length>60)e.name='Maksimal 60 karakter.';
 if(s(p.role).length>80)e.role='Maksimal 80 karakter.';
 const y=+p.year;if(s(p.year)===''||!Number.isInteger(y)||y<2000||y>2100)e.year='Isi tahun 4 digit (2000-2100).';
 if(s(p.email)&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s(p.email)))e.email='Format email belum benar.';
 if(s(p.formEndpoint)&&!/^https:\/\/\S+$/i.test(s(p.formEndpoint)))e.formEndpoint='Harus diawali https://';
 if(s(p.cv)&&!URLOK(p.cv))e.cv='Isi link https://, nama file (mis. cv.pdf), atau # kalau belum ada.';
 ['heroImg','photo','contactImg','cvImg'].forEach(k=>{if(s(p[k])&&!URLOK(p[k]))e[k]='Path atau link gambar tidak valid.'});
 if(s(p.bio).length>600)e.bio='Maksimal 600 karakter.';
 const tk=s(p.ticker).split('\n').map(x=>x.trim()).filter(Boolean);
 if(tk.length>12)e.ticker='Maksimal 12 baris.';else if(tk.some(x=>x.length>60))e.ticker='Satu baris maksimal 60 karakter.';
 (d.links||[]).forEach((l,i)=>{if(!s(l.n))e['l'+i+'n']='Nama wajib.';else if(s(l.n).length>30)e['l'+i+'n']='Maksimal 30.';
  if(s(l.i).length>24)e['l'+i+'i']='Kode ikon tidak valid.';
  if(s(l.h).length>40)e['l'+i+'h']='Maksimal 40.';
  if(!s(l.u)||!URLOK(l.u))e['l'+i+'u']='Isi https://... atau # kalau belum ada.'});
 return e};
const upBtn=()=>'<button type="button" class="o-btn g sm" data-act="up">'+ic('upload',15)+'<span>Upload</span></button>';
const fld=(key,label,val,o)=>{o=o||{};const inp='<input class="o-in2" data-f="'+key+'" type="'+(o.type||'text')+'" value="'+esc(val)+'"'+(o.max?' maxlength="'+o.max+'"':'')+(o.ph?' placeholder="'+esc(o.ph)+'"':'')+(o.mode?' inputmode="'+o.mode+'"':'')+' spellcheck="false" autocomplete="off">';
 return '<label class="o-fl"><span>'+label+(o.req?' <i>*</i>':'')+'</span>'+(o.up?'<div class="o-upw">'+inp+upBtn()+'</div>':inp)+'<small class="o-h">'+(o.hint||'')+'</small><small class="o-er" data-e="'+key+'"></small></label>'};
const lkf=(i,k,val,ph,cls,max)=>'<label class="o-lkf '+cls+'"><input class="o-in2" data-l="'+i+'.'+k+'" value="'+esc(val)+'" placeholder="'+esc(ph)+'" aria-label="'+esc(ph)+' link '+(i+1)+'" maxlength="'+max+'" spellcheck="false" autocomplete="off"><small class="o-er" data-e="l'+i+k+'"></small></label>';
const LKMAX=30;
const lkTile=l=>{const B=window.BRANDS;if(!B)return '<span class="o-bt o-bt0">'+esc(String(l.n||'?').slice(0,2).toUpperCase())+'</span>';const b=B.pick(l);return b?'<span class="o-bt" style="background:'+B.bg(b.k)+';color:'+B.fg(b.k)+'">'+B.svg(b.k)+'</span>':'<span class="o-bt o-bt0">'+B.svg('link')+'</span>'};
const LKP={el:null,btn:null,i:-1,sec:'links',off:null};
const lkItems=(q,cur,sec)=>{const B=window.BRANDS;if(!B)return '';const r=B.find(q,0,sec==='skills'?'k':'');return r.length?r.map(b=>'<button type="button" class="o-bk'+(b.k===cur?' on':'')+'" role="option" aria-selected="'+(b.k===cur)+'" data-act="lk-pk" data-k="'+b.k+'" title="'+esc(b.n)+'"><span class="o-bt" style="background:'+B.bg(b.k)+';color:'+B.fg(b.k)+'">'+B.svg(b.k)+'</span><em>'+esc(b.n)+'</em></button>').join(''):'<p class="o-icpe">Tidak ada yang cocok. '+(sec==='skills'?'Pakai ikon kustom (path) di bawah, atau isi nama saja.':'Pakai ikon Link lain, atau isi nama saja.')+'</p>'};
const lkClose=()=>{if(LKP.el){LKP.el.remove();if(LKP.off)LKP.off();LKP.el=null;LKP.off=null}};
const lkOpen=btn=>{const sec=btn.dataset.sec==='skills'?'skills':'links',i=+btn.dataset.i,l=(O.data[sec]||[])[i],B=window.BRANDS;if(!l||!B)return;const same=LKP.el&&LKP.i===i&&LKP.sec===sec;lkClose();if(same)return;lkSgClose();
 const cur=((sec==='skills'?skB(l):B.pick(l))||{}).k||'',d=document.createElement('div');d.className='o-icpop';d.setAttribute('role','dialog');d.setAttribute('aria-label','Pilih ikon platform');
 d.innerHTML='<div class="o-icps"><input type="search" class="o-in2" data-lsq="1" placeholder="'+(sec==='skills'?'Cari ikon: php, html, laravel, photoshop...':'Cari platform: instagram, wa, github...')+'" aria-label="Cari ikon" autocomplete="off" spellcheck="false"></div><div class="o-icpg" role="listbox" aria-label="Daftar ikon">'+lkItems('',cur,sec)+'</div><div class="o-icpf"><span>'+B.list(sec==='skills'?'k':'').length+' ikon tersedia</span><button type="button" class="o-btn g sm" data-act="lk-auto">'+(sec==='skills'?'Otomatis dari nama':'Otomatis dari nama atau link')+'</button></div>';
 root.appendChild(d);LKP.el=d;LKP.btn=btn;LKP.i=i;LKP.sec=sec;
 const place=()=>{const r=btn.getBoundingClientRect();if(!btn.isConnected||r.bottom<0||r.top>innerHeight){lkClose();return}const w=d.offsetWidth,h=d.offsetHeight,vw=innerWidth,vh=innerHeight;let x=Math.max(12,Math.min(r.left,vw-w-12)),y=r.bottom+8;if(y+h>vh-12)y=Math.max(12,r.top-h-8);d.style.left=x+'px';d.style.top=y+'px'};
 place();
 const out=e=>{if(!d.contains(e.target)&&!btn.contains(e.target))lkClose()},esc2=e=>{if(e.key==='Escape'){e.stopPropagation();lkClose();btn.focus()}},sc=e=>{if(!d.contains(e.target))place()};
 setTimeout(()=>{document.addEventListener('mousedown',out,true);document.addEventListener('touchstart',out,true)},0);document.addEventListener('keydown',esc2,true);addEventListener('scroll',sc,true);addEventListener('resize',place);
 LKP.off=()=>{document.removeEventListener('mousedown',out,true);document.removeEventListener('touchstart',out,true);document.removeEventListener('keydown',esc2,true);removeEventListener('scroll',sc,true);removeEventListener('resize',place)};
 const s=d.querySelector('input');if(s)s.focus({preventScroll:true})};
const lkFilter=t=>{const d=LKP.el;if(!d)return;const sec=LKP.sec,l=(O.data[sec]||[])[LKP.i],B=window.BRANDS,cur=l&&B&&((sec==='skills'?skB(l):B.pick(l))||{}).k||'';d.querySelector('.o-icpg').innerHTML=lkItems(t.value,cur,sec)};
const lkSetBrand=(i,k,sec)=>{sec=sec==='skills'?'skills':'links';const l=(O.data[sec]||[])[i],B=window.BRANDS;if(!l||!B)return;const sk=sec==='skills';
 if(!k){if(sk)l.b='';else l.i=''}else{const b=B.get(k);if(!b)return;if(sk){l.b=k;l.bg='#'+b.c}else l.i=k;const nm=String(l.n||'').trim();if(!nm||nm===(sk?'Skill baru':'Link baru')||B.pick({n:nm}))l.n=b.n}
 const ni=root.querySelector(sk?'[data-s="skills.'+i+'.n"]':'[data-l="'+i+'.n"]');if(ni)ni.value=l.n||'';
 if(sk){const ci=root.querySelector('[data-s="skills.'+i+'.bg"]');if(ci)ci.value=hex6(l.bg);rowSync('skills',i)}
 pRefresh();touched()};
const lkPick=b=>{const sg=b.dataset.act==='lk-sg',i=sg?+b.dataset.i:LKP.i,sec=sg?(b.dataset.sec||'links'):LKP.sec,k=b.dataset.act==='lk-auto'?'':b.dataset.k,btn=LKP.btn;lkSetBrand(i,k,sec);if(sg){lkSgClose();const ni=root.querySelector(sec==='skills'?'[data-s="skills.'+i+'.n"]':'[data-l="'+i+'.n"]');if(ni){ni.focus();const n=ni.value.length;ni.setSelectionRange(n,n)}}else{lkClose();if(btn&&btn.isConnected)btn.focus()}};
const lkSgClose=()=>{root.querySelectorAll('.o-sug').forEach(x=>x.remove())};
const isNm=t=>!!(t&&t.dataset&&((t.dataset.l&&/\.n$/.test(t.dataset.l))||(t.dataset.s&&/^skills\.\d+\.n$/.test(t.dataset.s))));
const lkSg=(el,i,sec)=>{lkSgClose();sec=sec==='skills'?'skills':'links';const B=window.BRANDS,v=String(el.value||'').trim();if(!B||!v)return;const l=(O.data[sec]||[])[i],cur=l&&String(sec==='skills'?l.b||'':l.i||'');
 const r=B.find(v,6,sec==='skills'?'k':'').filter(b=>!(b.k===cur&&b.n.toLowerCase()===v.toLowerCase()));if(!r.length)return;
 const d=document.createElement('div');d.className='o-sug';d.setAttribute('role','listbox');d.style.top=(el.offsetTop+el.offsetHeight+4)+'px';
 d.innerHTML=r.map((b,j)=>'<button type="button" class="o-sg'+(j?'':' on')+'" role="option" data-act="lk-sg" data-sec="'+sec+'" data-i="'+i+'" data-k="'+b.k+'"><span class="o-bt" style="background:'+B.bg(b.k)+';color:'+B.fg(b.k)+'">'+B.svg(b.k)+'</span><b>'+esc(b.n)+'</b></button>').join('');
 el.parentElement.appendChild(d)};
const lkBind=()=>{
 root.addEventListener('mousedown',e=>{if(e.target.closest('.o-sug'))e.preventDefault()});
 root.addEventListener('focusout',e=>{const t=e.target;if(isNm(t))setTimeout(lkSgClose,0)});
 root.addEventListener('keydown',e=>{const t=e.target;
  if(isNm(t)){const d=t.parentElement.querySelector('.o-sug');if(!d)return;const it=[].slice.call(d.querySelectorAll('.o-sg')),n=it.findIndex(x=>x.classList.contains('on'));
   if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();const m=(n+(e.key==='ArrowDown'?1:-1)+it.length)%it.length;it.forEach((x,j)=>x.classList.toggle('on',j===m))}
   else if(e.key==='Enter'){e.preventDefault();if(it[n])lkPick(it[n])}
   else if(e.key==='Escape'){e.stopPropagation();lkSgClose()}
   return}
  const d=LKP.el;if(!d||!d.contains(t))return;
  if(t.dataset&&t.dataset.lsq!=null){if(e.key==='Enter'){e.preventDefault();const f=d.querySelector('.o-bk');if(f)lkPick(f)}else if(e.key==='ArrowDown'){e.preventDefault();const f=d.querySelector('.o-bk');if(f)f.focus()}return}
  if(t.classList.contains('o-bk')){const g=d.querySelector('.o-icpg'),it=[].slice.call(g.querySelectorAll('.o-bk')),n=it.indexOf(t),cols=getComputedStyle(g).gridTemplateColumns.split(' ').length;let m=-1;
   if(e.key==='ArrowRight')m=n+1;else if(e.key==='ArrowLeft')m=n-1;else if(e.key==='ArrowDown')m=n+cols;else if(e.key==='ArrowUp')m=n-cols;else return;
   e.preventDefault();if(m<0){d.querySelector('input').focus()}else if(m<it.length)it[m].focus()}})};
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
  '<p class="o-hint2">'+ic('upload',14)+'<span>Tombol View CV: kalau Foto CV diisi, yang tampil di situs adalah foto itu (pop-up). Kalau hanya Link CV yang diisi, tombol langsung membuka link. Kalau dua-duanya diisi, Foto CV yang dipakai.</span></p>'+
  fld('cvImg','Foto CV',p.cvImg,{ph:'img/cv.jpg',up:1,hint:'Opsional. Klik Upload untuk pasang foto atau scan CV (dikompres otomatis).'})+
  fld('cv','Link CV',p.cv,{ph:'https://...',hint:'Dipakai kalau Foto CV kosong. Isi # kalau belum ada.'})+
 '</section><div><section class="o-card"><h2>Foto</h2><div class="o-ph3 o-pv">'+pv('heroImg','Hero')+pv('photo','Profil')+pv('contactImg','Kontak')+'</div>'+
  fld('heroImg','Foto Hero',p.heroImg,{ph:'img/hero.jpg',up:1,hint:'Latar halaman Home. Klik Upload untuk ganti (dikompres otomatis).'})+
  fld('photo','Foto Profil',p.photo,{ph:'img/foto.png',up:1,hint:'Bagian About.'})+
  fld('contactImg','Foto Kontak',p.contactImg,{ph:'img/contact.jpg',up:1,hint:'Kartu Find Me di Contact.'})+
  '<p class="o-hint2">'+ic('upload',14)+'<span>Foto dikompres otomatis lalu diunggah ke penyimpanan Supabase. Foto baru tayang di situs setelah kamu klik <b>Publish</b>.</span></p></section></div></div>'+
 card('Bio','<label class="o-fl"><textarea class="o-in2 o-ta" data-f="bio" rows="5" maxlength="700" placeholder="Perkenalan singkat: fokus, minat, dan apa yang ingin dibangun.">'+esc(p.bio)+'</textarea><small class="o-h"><span data-c="bio">0</span>/600 karakter. Baris baru tidak tampil di situs.</small><small class="o-er" data-e="bio"></small></label>')+
 card('Teks ticker hero','<label class="o-fl"><textarea class="o-in2 o-ta" data-f="ticker" rows="4" maxlength="500" placeholder="Satu baris = satu item, mis. Frontend Developer">'+esc(p.ticker)+'</textarea><small class="o-h">Satu baris satu item, maksimal 12 baris dan 60 karakter per baris. Kosongkan untuk memakai teks bawaan.</small><small class="o-er" data-e="ticker"></small></label>')+
 card('Link sosial <em class="o-cnt">'+L.length+' link</em>','<ul class="o-lks">'+(L.map((l,i)=>'<li class="o-lk"><button type="button" class="o-lkb" data-act="lk-ic" data-i="'+i+'" data-lp="'+i+'" aria-label="Pilih ikon link '+(i+1)+'" aria-haspopup="dialog" title="Pilih ikon">'+lkTile(l)+'</button><div class="o-lkg">'+lkf(i,'n',l.n,'Nama platform','n',30)+lkf(i,'h',l.h,'Username','h',40)+lkf(i,'u',l.u,'https://...','u',300)+'</div><div class="o-lka"><button type="button" class="o-ib" data-act="lk-up" data-i="'+i+'" aria-label="Naik"'+(i===0?' disabled':'')+'>'+ic('back',16).replace('<svg','<svg style="transform:rotate(90deg)"')+'</button><button type="button" class="o-ib" data-act="lk-dn" data-i="'+i+'" aria-label="Turun"'+(i===L.length-1?' disabled':'')+'>'+ic('back',16).replace('<svg','<svg style="transform:rotate(-90deg)"')+'</button><button type="button" class="o-ib dng" data-act="lk-del" data-i="'+i+'" aria-label="Hapus">'+ic('x',16)+'</button></div></li>').join('')||'<li class="o-mut">Belum ada link.</li>')+'</ul><div class="o-acts"><button type="button" class="o-btn g sm" data-act="lk-add"'+(L.length>=LKMAX?' disabled':'')+'>+ Tambah link</button></div><p class="o-hint2">'+ic('check',14)+'<span>Klik kotak ikon untuk memilih ikon asli platform, atau ketik nama platform di kolom Nama lalu pilih sarannya. Ikon juga terdeteksi otomatis dari link. Link yang masih # tidak tampil di situs.</span></p>')+
 card('Pratinjau','<div class="o-prev"><small>Judul tab: <span data-pr="title"></span></small><b data-pr="name"></b><span data-pr="role"></span><p data-pr="bio"></p><small data-pr="foot"></small></div>')};
const pRefresh=()=>{const d=O.data||{},p=d.profile||{},er=allChk(d),R=root.querySelector('#oView');if(!R)return;
 R.querySelectorAll('[data-e]').forEach(x=>{const m=er[x.dataset.e]||'';x.textContent=m;const i=x.parentElement.querySelector('input,textarea,select');if(i&&!/\.count$/.test(x.dataset.e))i.classList.toggle('bad',!!m)});
  R.querySelectorAll('.o-cr,.o-fold').forEach(r=>r.classList.toggle('err',!!r.querySelector('.o-er:not(:empty)')));
 const nm=String(p.name||'').trim(),set=(k,v)=>{const x=R.querySelector('[data-pr="'+k+'"]');if(x)x.textContent=v};
 set('title',(nm||'...')+' | Portofolio');set('name',nm||'(nama kosong)');set('role',String(p.role||'').trim());set('bio',String(p.bio||'').trim()||'(bio kosong)');set('foot','© '+(p.year||'')+' '+nm+'. All Rights Reserved.');
 const c=R.querySelector('[data-c="bio"]');if(c){c.textContent=String(p.bio||'').trim().length;c.parentElement.classList.toggle('over',String(p.bio||'').trim().length>600)}
 const cs=R.querySelector('#oCst');if(cs){const f=String(p.formEndpoint||'').trim(),m=String(p.email||'').trim(),st=f?['ok','Form kontak aktif lewat endpoint.']:m?['ok','Form kontak membuka aplikasi email ke '+m+'.']:['warn','Form kontak belum tersambung. Isi Email atau Form endpoint.'];cs.className='o-cst '+st[0];cs.innerHTML=ic(st[0]==='ok'?'check':'alert',15)+'<span>'+esc(st[1])+'</span>'}
 (d.links||[]).forEach((l,i)=>{const b=R.querySelector('[data-lp="'+i+'"]');if(b)b.innerHTML=lkTile(l)});
 const brand=root.querySelector('.o-brand small');if(brand)brand.textContent=nm||'Situs saya';
 return er};
const pvSync=(k)=>{const f=root.querySelector('figure[data-pv="'+k+'"]');if(!f)return;const v=String(((O.data||{}).profile||{})[k]||'').trim();f.classList.remove('miss');f.firstElementChild.outerHTML=th(v,f.dataset.t)};
const pSet=el=>{const D=O.data,f=el.dataset.f,l=el.dataset.l;
 if(f){const P=D.profile||(D.profile={});P[f]=f==='year'?(el.value===''?'':+el.value):el.value;if(f==='heroImg'||f==='photo'||f==='contactImg')pvSync(f)}
 else if(l){const t=l.split('.');const o=(D.links||[])[+t[0]];if(o){o[t[1]]=el.value;if(t[1]==='n')lkSg(el,+t[0],'links')}}
 else if(el.dataset.s){const t=el.dataset.s.split('.'),sc=SCH[t[0]],f=sc&&sc.fields.find(x=>x.k===t[2]),o=((D[t[0]])||[])[+t[1]];if(o&&f){let v=el.value;if(f.kind==='tags')v=v.split(',').map(x=>x.trim()).filter(Boolean);else if(f.type==='number')v=v===''?'':+v;o[t[2]]=v;rowSync(t[0],+t[1]);if(t[0]==='skills'&&t[2]==='n')lkSg(el,+t[1],'skills')}}
 pRefresh();touched()};

const hex6=c=>{c=String(c||'');return /^#[0-9a-f]{6}$/i.test(c)?c.toLowerCase():/^#[0-9a-f]{3}$/i.test(c)?'#'+c.slice(1).split('').map(x=>x+x).join('').toLowerCase():'#000000'};
const CARDF=(one)=>[{k:'t',l:'Judul',req:1,max:120,w:1},{k:'d',l:'Deskripsi',max:200,w:1,h:'Penyelenggara dan tanggal.'},{k:'tags',l:'Tag',kind:'tags',ph:'Pemateri, Komunitas',h:'Pisahkan dengan koma, maksimal 6.'},{k:'img',l:'Gambar (path)',kind:'path',up:'cert',ph:'img/'+one+'-nama.jpg',w:1}];
const HISTF=(lbl)=>[{k:'o',l:lbl,req:1,max:80,w:1},{k:'t',l:'Jenjang / jabatan',max:80},{k:'s',l:'Keterangan',max:80},{k:'y',l:'Tahun',max:30,ph:'2019 – 2022'},{k:'g',l:'Label status',max:30,ph:'Lulusan'},{k:'l',l:'Logo (path)',kind:'path',up:'logo',ph:'img/logo.png',w:1}];
const SCH={
 gallery:{title:'Galeri',one:'foto',sub:'Foto polaroid di halaman depan. Urutan = urutan tampil.',note:'Foto dikompres otomatis sebelum diunggah. Geser slider Fokus supaya bagian terpenting foto tidak terpotong.',max:15,tt:'a',ttl:'deskripsi',th:'s',blank:()=>({s:'',p:'50% 50%',a:''}),
  fields:[{k:'s',l:'Foto (path)',kind:'path',req:1,up:'gal',w:1,ph:'img/g-nama.jpg'},{k:'a',l:'Deskripsi foto',req:1,max:120,w:1,h:'Dibaca pembaca layar dan tampil kalau foto gagal dimuat.'},{k:'p',l:'Fokus foto',kind:'pos',w:1,h:'Titik tengah foto saat dipotong jadi bingkai polaroid.'}]},
 skills:{title:'Hard Skill',one:'skill',sub:'Grafik skill di halaman depan. Urutan = urutan kiri ke kanan di grafik.',note:'Minimal 2 skill supaya grafik tampil. Persen tidak boleh di bawah 66.',max:12,min:2,tt:'n',ttl:'nama',th:'i',blank:()=>({n:'Skill baru',p:70,b:'',i:'',bg:'#1c2236'}),
  fields:[{k:'n',l:'Nama',req:1,max:30},{k:'p',l:'Persen',type:'number',min:66,max:100,h:'66 sampai 100.'},{k:'b',l:'Ikon platform',kind:'brand',w:1,h:'Klik kotak ikon untuk memilih ikon asli. Atau ketik nama skill di kolom Nama lalu pilih sarannya. Ikon juga terdeteksi otomatis dari nama.'},{k:'i',l:'Ikon kustom (path)',kind:'path',up:'icon',ph:'img/skills/html5.svg',w:1,h:'Opsional. SVG (maks 100 KB) atau PNG kecil, dipakai kalau tidak ada ikon platform.'},{k:'bg',l:'Warna tile',kind:'color'}]},
 certs:{title:'Sertifikat',one:'sertifikat',sub:'Sertifikat di tab Portofolio.',note:'Folder di About menampilkan 5 item pertama, jadi taruh yang terpenting di atas.',max:30,tt:'t',ttl:'judul',th:'img',blank:()=>({t:'Sertifikat baru',d:'',tags:[],img:''}),fields:CARDF('sert')},
 awards:{title:'Penghargaan',one:'penghargaan',sub:'Penghargaan di tab Portofolio.',note:'Folder di About menampilkan 5 item pertama, jadi taruh yang terpenting di atas.',max:30,tt:'t',ttl:'judul',th:'img',blank:()=>({t:'Penghargaan baru',d:'',tags:[],img:''}),fields:CARDF('award')},
 edu:{title:'Pendidikan',one:'pendidikan',sub:'Riwayat pendidikan di halaman About. Urutan = urutan dari atas.',max:8,tt:'o',ttl:'institusi',th:'l',blank:()=>({o:'Institusi baru',t:'',s:'',y:'',g:'',l:''}),fields:HISTF('Institusi')},
 exp:{title:'Pengalaman',one:'pengalaman',sub:'Riwayat pengalaman di halaman About. Urutan = urutan dari atas.',max:20,tt:'o',ttl:'tempat',th:'l',blank:()=>({o:'Tempat baru',t:'',s:'',y:'',g:'',l:''}),fields:HISTF('Perusahaan / tempat')},
 music:{title:'Musik',one:'lagu',sub:'Playlist player di halaman depan. Urutan = urutan putar.',note:'Upload file MP3 (maks 15 MB per lagu). Durasi terisi otomatis dari file. Lagu tanpa audio tampil sebagai "Audio belum tersedia".',max:15,tt:'t',ttl:'judul',th:'cover',blank:()=>({t:'Lagu baru',a:'',src:'',cover:'',d:0}),
  fields:[{k:'t',l:'Judul',req:1,max:80,w:1},{k:'a',l:'Artis',max:60},{k:'d',l:'Durasi (detik)',type:'number',min:0,max:3600,h:'Terisi otomatis saat upload audio.'},{k:'src',l:'File audio (path)',kind:'path',up:'audio',ph:'music/nama.mp3',w:1},{k:'cover',l:'Sampul (path)',kind:'path',up:'cover',ph:'img/cover-nama.jpg',w:1,h:'Boleh kosong. Gambar dikompres otomatis.'}]}};
SCH.catalog={title:'Katalog',one:'item',sub:'Kartu layanan, panel, bot, dan paket yang tampil tepat di atas Musik. Pengunjung bisa mencari, lalu klik untuk membuka detailnya.',note:'Ikon dipilih dari daftar, tanpa upload. Link tombol boleh kosong: tombol di popup otomatis mengarah ke bagian Contact.',max:60,tt:'t',ttl:'nama',th:'icon',pre:()=>catPre(),
 blank:()=>({t:'Item baru',cat:'Layanan',icon:'sparkles',d:'',long:'',price:'',badge:'',link:'',btn:''}),
 fields:[{k:'t',l:'Nama',req:1,max:50,w:1},{k:'cat',l:'Kategori',kind:'cat',req:1,max:24,h:'Jadi tombol filter. Ketik baru atau pilih yang sudah ada. Kategori Populer dan Free otomatis tampil paling atas.'},{k:'badge',l:'Badge',max:20,ph:'Populer',h:'Opsional, label kecil di kartu. Item berbadge otomatis tampil paling atas di bagian Unggulan.'},
   {k:'price',l:'Harga',max:30,ph:'Rp 50.000 / bulan',h:'Opsional.'},{k:'btn',l:'Teks tombol',max:24,ph:'Pesan sekarang'},
   {k:'icon',l:'Ikon',kind:'icon',req:1,w:1},{k:'d',l:'Deskripsi singkat',max:120,w:1,h:'Tampil di popup dan ikut dicari.'},{k:'long',l:'Detail',kind:'area',max:600,w:1,h:'Opsional. Pisahkan paragraf dengan baris kosong.'},
   {k:'link',l:'Link tombol',kind:'path',ph:'https://wa.me/62...',w:1,h:'Kosong = tombol mengarah ke Contact.'}]};
SCH.promos={title:'Banner Promosi',one:'banner',max:8,tt:'t',ttl:'judul',th:'img',blank:()=>({img:'',badge:'Promo',t:'',d:'',btn:'',link:''}),
 fields:[{k:'img',l:'Foto banner',kind:'path',up:'promo',req:1,w:1,ph:'Klik Upload',h:'Ukuran ideal 2400 x 1256 px. Foto tampil utuh, tidak dipotong.'},{k:'t',l:'Judul',max:60,w:1},{k:'d',l:'Deskripsi',kind:'area',max:200,w:1},{k:'badge',l:'Badge',max:20,ph:'Promo'},{k:'btn',l:'Teks tombol',max:24,ph:'Coba sekarang'},{k:'link',l:'Link tujuan',kind:'path',ph:'https://...',w:1,h:'Diawali https://. Kosong = banner tidak bisa diklik.'}]};
const SECMAP={promos:'katalog',catalog:'katalog',gallery:'galeri',skills:'skill',certs:'certs',awards:'awards',edu:'edu',exp:'exp',music:'musik'};
const listChk=d=>{const e={};Object.keys(SCH).forEach(sk=>{const sc=SCH[sk],A=d[sk]||[];
 if(sc.min&&A.length<sc.min)e['s.'+sk+'.count']='Minimal '+sc.min+' item supaya tampil di situs.';
 A.forEach((x,i)=>sc.fields.forEach(f=>{const v=x[f.k],T=Array.isArray(v),sv=T?v.join(','):String(v==null?'':v).trim(),key='s.'+sk+'.'+i+'.'+f.k;
  if(f.type==='number'){const n=+v;if(sv===''||!Number.isInteger(n)||n<f.min||n>f.max)e[key]='Isi angka '+f.min+' sampai '+f.max+'.';return}
  if(f.kind==='brand')return;
  if(f.kind==='icon'){if(!(window.CATALOG_ICONS||{})[sv])e[key]='Pilih salah satu ikon.';return}
  if(f.kind==='pos'){const m=/^(\d{1,3})% (\d{1,3})%$/.exec(sv);if(!m||+m[1]>100||+m[2]>100)e[key]='Format fokus tidak valid.';return}
  if(f.req&&!sv){e[key]='Wajib diisi.';return}
  if(f.kind==='tags'){if(T&&v.length>6)e[key]='Maksimal 6 tag.';else if(T&&v.some(t=>String(t).length>24))e[key]='Tiap tag maksimal 24 karakter.';return}
  if(f.kind==='color'){if(!/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(sv))e[key]='Warna hex tidak valid.';return}
  if(f.max&&sv.length>f.max)e[key]='Maksimal '+f.max+' karakter.';
  else if(f.kind==='path'&&sv&&!URLOK(sv))e[key]='Path atau link tidak valid.'}))});return e};
const allChk=d=>Object.assign(pChk(d),listChk(d),pjChk(d),catChk(d),mkChk(d));
const errSec=k=>{if(/^mk\./.test(k))return 'market';if(/^pj\./.test(k))return 'projects';if(/^cm\./.test(k))return 'katalog';const m=/^s\.(\w+)\./.exec(k);return m&&SECMAP[m[1]]||'profil'};
const rowTitle=(sk,x)=>String(x[SCH[sk].tt]||'').trim()||'(tanpa '+SCH[sk].ttl+')';
const rowTh0=(sk,x)=>{const sc=SCH[sk],src=String(x[sc.th]||'').trim(),t=rowTitle(sk,x),bg=sk==='skills'&&/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(x.bg||'')?x.bg:'',g=sk==='gallery',pos=g&&/^\d{1,3}% \d{1,3}%$/.test(x.p||'')?x.p:'50% 50%';
 return '<span class="o-th'+(g?' big':'')+'"'+(bg?' style="background:'+bg+'"':'')+'>'+(src?'<img src="'+esc(lu(src))+'" alt="" loading="lazy" decoding="async"'+(g?' style="object-position:'+pos+'"':'')+'>':'<b>'+esc(t.charAt(0).toUpperCase())+'</b>')+'</span>'};
const catIc=()=>window.CATALOG_ICONS||{};
const icSvg=(k,sz)=>{const I=catIc()[k];return I?'<svg class="ic" width="'+sz+'" height="'+sz+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+I[1]+'"/></svg>':''};
const skB=x=>{const B=window.BRANDS;if(!B||!x)return null;const k=String(x.b||'');if(k&&B.get(k))return B.get(k);if(String(x.i||'').trim())return null;return B.pick({n:x.n})};
const skBg=(x,b)=>/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(x.bg||'')?x.bg:(b?'#'+b.c:'#1c2236');
const skTile=x=>{const B=window.BRANDS;if(!B)return '<span class="o-bt o-bt0">?</span>';const b=skB(x),bg=skBg(x,b);if(b)return '<span class="o-bt" style="background:'+bg+';color:'+B.fgHex(bg)+'">'+B.svg(b.k)+'</span>';const s=String(x.i||'').trim();if(s)return '<span class="o-bt o-bt0" style="background:'+bg+'"><img src="'+esc(lu(s))+'" alt=""></span>';return '<span class="o-bt o-bt0">'+B.svg('link')+'</span>'};
const skTh=x=>{const B=window.BRANDS,b=skB(x);if(!b)return rowTh0('skills',x);const bg=skBg(x,b);return '<span class="o-th" style="background:'+bg+';color:'+B.fgHex(bg)+'">'+B.svg(b.k)+'</span>'};
const rowTh=(sk,x)=>sk==='skills'?skTh(x):sk==='catalog'?'<span class="o-th ico">'+(icSvg(x.icon,22)||'<b>'+esc(rowTitle(sk,x).charAt(0).toUpperCase())+'</b>')+'</span>':rowTh0(sk,x);
const icPicker=(sk,i,f,x,id)=>{const cur=x[f.k],I=catIc(),ks=Object.keys(I),has=!!I[cur];
  return '<div class="o-fl w o-icp"><details class="o-icd"'+(has?'':' open')+'><summary><span class="o-icl">'+f.l+(f.req?' <i>*</i>':'')+'</span><span class="o-icv" data-icv="'+sk+'.'+i+'">'+icSvg(cur,20)+'</span><em class="o-icn" data-icn="'+sk+'.'+i+'">'+esc(has?I[cur][0]:'belum dipilih')+'</em><u>Ganti ikon</u></summary><div class="o-icg" role="listbox" aria-label="Pilih ikon">'+
   ks.map(k=>'<button type="button" class="o-icb'+(k===cur?' on':'')+'" role="option" aria-selected="'+(k===cur)+'" data-act="ic-pick" data-sec="'+sk+'" data-i="'+i+'" data-fk="'+f.k+'" data-v="'+k+'" title="'+esc(I[k][0])+'">'+icSvg(k,20)+'</button>').join('')+'</div></details>'+
   (ks.length?'':'<small class="o-h">Daftar ikon belum termuat. Muat ulang halaman.</small>')+'<small class="o-er" data-e="'+id+'"></small></div>'};
 const icPick=b=>{const sk=b.dataset.sec,i=+b.dataset.i,o=(O.data[sk]||[])[i];if(!o)return;o[b.dataset.fk]=b.dataset.v;
 b.parentElement.querySelectorAll('.o-icb').forEach(x=>{const on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-selected',on)});
 const I=catIc(),n=root.querySelector('[data-icn="'+sk+'.'+i+'"]');if(n)n.textContent=I[b.dataset.v]?I[b.dataset.v][0]:'';const pv=root.querySelector('[data-icv="'+sk+'.'+i+'"]');if(pv)pv.innerHTML=icSvg(b.dataset.v,20);const dt=b.closest('details');if(dt)dt.open=false;rowSync(sk,i);pRefresh();touched()};
const CATDEF=()=>window.CATALOG_META_DEFAULT||{eyebrow:'',title:'',sub:''};
const catPre=()=>{const M=(O.data||{}).catalogMeta||{},D=CATDEF(),v=k=>M[k]!=null?M[k]:(D[k]||'');
 const fl=(k,l,max,h)=>'<label class="o-fl w"><span>'+l+'</span><input class="o-in2" data-cm="'+k+'" maxlength="'+max+'" value="'+esc(v(k))+'" spellcheck="false" autocomplete="off"><small class="o-h">'+h+'</small><small class="o-er" data-e="cm.'+k+'"></small></label>';
 const cs=[...new Set(['Layanan','Paket'].concat(((O.data||{}).catalog||[]).map(x=>String(x.cat||'').trim()).filter(Boolean)))];
 return '<details class="o-card o-fold" data-ok="cmeta"'+(O.open.cmeta?' open':'')+'><summary><b>Judul bagian</b><span class="o-mut">'+esc([v('eyebrow'),v('title')].filter(Boolean).join(' · ')||'Atur teks di atas daftar')+'</span></summary><div class="o-rg">'+fl('eyebrow','Label kecil',30,'Teks kecil di atas judul.')+fl('title','Judul',60,'Judul besar bagian Katalog.')+fl('sub','Keterangan',160,'Kalimat di bawah judul.')+'</div></details><datalist id="o-catl">'+cs.map(c=>'<option value="'+esc(c)+'">').join('')+'</datalist>'};
 const cmSet=el=>{const M=O.data.catalogMeta||(O.data.catalogMeta={});M[el.dataset.cm]=el.value;pRefresh();touched()};
const CML={eyebrow:30,title:60,sub:160};
const catChk=d=>{const e={},M=d.catalogMeta||{};Object.keys(CML).forEach(k=>{if(String(M[k]==null?'':M[k]).trim().length>CML[k])e['cm.'+k]='Maksimal '+CML[k]+' karakter.'});return e};
const catNorm=()=>{const M=O.data.catalogMeta;if(M&&typeof M==='object')Object.keys(M).forEach(k=>{M[k]=String(M[k]==null?'':M[k]).trim()})};
const sfld=(sk,i,f,x)=>{const id='s.'+sk+'.'+i+'.'+f.k;
 if(f.kind==='pos'){const m=/^(\d{1,3})% (\d{1,3})%$/.exec(x.p||'')||[0,50,50];
  return '<div class="o-fl w o-pos"><span>'+f.l+'</span><div class="o-pg"><label>Horizontal<input type="range" min="0" max="100" value="'+m[1]+'" data-gp="'+i+'.x"><b>'+m[1]+'%</b></label><label>Vertikal<input type="range" min="0" max="100" value="'+m[2]+'" data-gp="'+i+'.y"><b>'+m[2]+'%</b></label></div>'+(f.h?'<small class="o-h">'+f.h+'</small>':'')+'<small class="o-er" data-e="'+id+'"></small></div>'}
 if(f.kind==='icon')return icPicker(sk,i,f,x,id);
 if(f.kind==='brand'){const b=skB(x);return '<div class="o-fl w o-bpr"><span>'+f.l+'</span><div class="o-bpw"><button type="button" class="o-lkb" data-act="lk-ic" data-sec="skills" data-i="'+i+'" data-bp="'+i+'" aria-label="Pilih ikon skill '+(i+1)+'" aria-haspopup="dialog" title="Pilih ikon">'+skTile(x)+'</button><b data-bpn="'+i+'">'+esc(b?b.n:'Belum ada ikon platform')+'</b></div><small class="o-h">'+f.h+'</small></div>'}
 const v=f.kind==='tags'?(Array.isArray(x.tags)?x.tags:[]).join(', '):f.kind==='color'?hex6(x[f.k]):x[f.k];
 const inp0='<input class="o-in2" data-s="'+sk+'.'+i+'.'+f.k+'" type="'+(f.type||(f.kind==='color'?'color':'text'))+'" value="'+esc(v==null?'':v)+'"'+(f.max&&!f.type?' maxlength="'+f.max+'"':'')+(f.type==='number'?' min="'+f.min+'" max="'+f.max+'" inputmode="numeric"':'')+(f.ph?' placeholder="'+esc(f.ph)+'"':'')+' spellcheck="false" autocomplete="off">';
 const inp=f.kind==='area'?'<textarea class="o-in2 o-ta" data-s="'+sk+'.'+i+'.'+f.k+'" rows="'+(sk==='catalog'?3:4)+'"'+(f.max?' maxlength="'+f.max+'"':'')+' spellcheck="false">'+esc(v==null?'':v)+'</textarea>':f.kind==='cat'?inp0.replace('<input ','<input list="o-catl" '):inp0;
 return '<label class="o-fl'+(f.w?' w':'')+(sk==='skills'&&f.k==='n'?' o-sgp':'')+'"><span>'+f.l+(f.req?' <i>*</i>':'')+'</span>'+(f.up?'<div class="o-upw">'+inp+upBtn()+'</div>':inp)+(f.h?'<small class="o-h">'+f.h+'</small>':'')+'<small class="o-er" data-e="'+id+'"></small></label>'};
const srow=(sk,x,i,n)=>'<li class="o-rw"><div class="o-rh"><span class="o-rth" data-rth="'+sk+'.'+i+'">'+rowTh(sk,x)+'</span><b data-rt="'+sk+'.'+i+'">'+esc(rowTitle(sk,x))+'</b><em>#'+(i+1)+'</em><div class="o-lka">'+
 '<button type="button" class="o-ib" data-act="it-up" data-sec="'+sk+'" data-i="'+i+'" aria-label="Naik"'+(i===0?' disabled':'')+'>'+ic('back',16).replace('<svg','<svg style="transform:rotate(90deg)"')+'</button>'+
 '<button type="button" class="o-ib" data-act="it-dn" data-sec="'+sk+'" data-i="'+i+'" aria-label="Turun"'+(i===n-1?' disabled':'')+'>'+ic('back',16).replace('<svg','<svg style="transform:rotate(-90deg)"')+'</button>'+
 '<button type="button" class="o-ib dng" data-act="it-del" data-sec="'+sk+'" data-i="'+i+'" aria-label="Hapus">'+ic('x',16)+'</button></div></div><div class="o-rg">'+SCH[sk].fields.map(f=>sfld(sk,i,f,x)).join('')+'</div></li>';
const CATUI={q:'',cat:''};
const cs0=v=>String(v==null?'':v).trim();
const catMeta=x=>{const c=cs0(x.cat),b=cs0(x.badge),p=cs0(x.price);return (c?'<em class="o-cc">'+esc(c)+'</em>':'')+(b?'<em class="o-cc b">'+esc(b)+'</em>':'')+(p?'<span class="o-cp">'+esc(p)+'</span>':'')};
const catHit=x=>{const q=CATUI.q.trim().toLowerCase();if(CATUI.cat&&cs0(x.cat)!==CATUI.cat)return false;return !q||[x.t,x.cat,x.badge,x.price,x.d].some(v=>String(v==null?'':v).toLowerCase().includes(q))};
const catN=n=>{const A=(O.data||{}).catalog||[];return (CATUI.q||CATUI.cat)?'Menampilkan '+(n==null?A.filter(catHit).length:n)+' dari '+A.length+' item.':A.length+' item. Klik baris untuk membuka dan mengedit.'};
const catBarHtml=()=>{const A=(O.data||{}).catalog||[],m=new Map();A.forEach(x=>{const c=cs0(x.cat);if(c)m.set(c,(m.get(c)||0)+1)});
 return '<button type="button" class="o-chip'+(CATUI.cat?'':' on')+'" data-act="cat-f" data-v="">Semua <b>'+A.length+'</b></button>'+[...m].map(([c,n])=>'<button type="button" class="o-chip'+(CATUI.cat===c?' on':'')+'" data-act="cat-f" data-v="'+esc(c)+'">'+esc(c)+' <b>'+n+'</b></button>').join('')};
const catBar=()=>{const b=root.querySelector('#oCatBar');if(!b)return;const A=(O.data||{}).catalog||[];
 if(CATUI.cat&&!A.some(x=>cs0(x.cat)===CATUI.cat)){CATUI.cat='';catApply();return}b.innerHTML=catBarHtml()};
const catApply=()=>{const A=(O.data||{}).catalog||[],L=root.querySelector('#oCatL');if(!L)return;let n=0;const f=!!(CATUI.q||CATUI.cat);
 L.querySelectorAll('.o-cr').forEach(d=>{const i=+d.dataset.ci,x=A[i],h=!!x&&catHit(x),li=d.parentElement;li.hidden=!h;if(h)n++;
  const up=d.querySelector('[data-act="it-up"]'),dn=d.querySelector('[data-act="it-dn"]');if(up)up.disabled=f||i===0;if(dn)dn.disabled=f||i===A.length-1});
 const e=root.querySelector('#oCatE');if(e)e.hidden=!(A.length&&!n);const s=root.querySelector('#oCatN');if(s)s.textContent=catN(n);
 const b=root.querySelector('#oCatBar');if(b)b.innerHTML=catBarHtml()};
const cOpenMap=f=>{const o={};Object.keys(O.open).forEach(k=>{if(/^c\d+$/.test(k)){const j=f(+k.slice(1));if(j!=null&&j>=0)o['c'+j]=O.open[k]}else o[k]=O.open[k]});O.open=o};
const catArr=(i,n)=>'<div class="o-lka"><button type="button" class="o-ib" data-act="it-up" data-sec="catalog" data-i="'+i+'" aria-label="Naik"'+(i===0?' disabled':'')+'>'+ic('back',16).replace('<svg','<svg style="transform:rotate(90deg)"')+'</button><button type="button" class="o-ib" data-act="it-dn" data-sec="catalog" data-i="'+i+'" aria-label="Turun"'+(i===n-1?' disabled':'')+'>'+ic('back',16).replace('<svg','<svg style="transform:rotate(-90deg)"')+'</button><button type="button" class="o-ib dng" data-act="it-del" data-sec="catalog" data-i="'+i+'" aria-label="Hapus">'+ic('x',16)+'</button></div>';
const crow=(x,i,n)=>{const k='c'+i;return '<li'+(catHit(x)?'':' hidden')+'><details class="o-pj o-cr" data-ok="'+k+'" data-ci="'+i+'"'+(O.open[k]?' open':'')+'><summary><span class="o-rth" data-rth="catalog.'+i+'">'+rowTh('catalog',x)+'</span><b data-rt="catalog.'+i+'">'+esc(rowTitle('catalog',x))+'</b><span class="o-cm" data-rm="catalog.'+i+'">'+catMeta(x)+'</span><em class="o-cerr">Perlu dicek</em>'+catArr(i,n)+'</summary><div class="o-pjb"><div class="o-rg">'+SCH.catalog.fields.map(f=>sfld('catalog',i,f,x)).join('')+'</div></div></details></li>'};
const vCat=()=>{const sc=SCH.catalog,A=(O.data||{}).catalog||[],full=A.length>=sc.max;
 return head(sc.title,sc.sub)+'<div class="o-note">'+ic('eye',16)+'<span>'+esc(sc.note)+'</span></div>'+promoCard()+catPre()+
 '<section class="o-card"><h2>Daftar item <em class="o-cnt">'+A.length+' dari '+sc.max+'</em></h2><small class="o-er o-ec" data-e="s.catalog.count"></small>'+
 '<div class="o-ct"><label class="o-cq">'+ic('search',16)+'<input class="o-in2" type="search" data-cq="1" value="'+esc(CATUI.q)+'" placeholder="Cari nama, kategori, atau harga" aria-label="Cari item katalog" spellcheck="false" autocomplete="off"></label>'+
  '<button type="button" class="o-btn g sm" data-act="cat-all" data-v="1">Buka semua</button><button type="button" class="o-btn g sm" data-act="cat-all" data-v="0">Tutup semua</button>'+
  '<button type="button" class="o-btn sm" data-act="it-add" data-sec="catalog"'+(full?' disabled':'')+'>+ Tambah item</button></div>'+
 '<div class="o-chips" id="oCatBar" role="group" aria-label="Filter kategori">'+catBarHtml()+'</div><small class="o-mut o-cfn" id="oCatN">'+esc(catN())+'</small>'+
 '<ul class="o-cls" id="oCatL">'+(A.map((x,i)=>crow(x,i,A.length)).join('')||'<li class="o-mut o-rempty">Belum ada item.</li>')+'</ul>'+
 '<p class="o-mut o-cnone" id="oCatE"'+(A.length&&!A.some(catHit)?'':' hidden')+'>Tidak ada item yang cocok dengan pencarian.</p></section>'};
const promoCard=()=>{const sc=SCH.promos,A=(O.data||{}).promos||[];
 return '<section class="o-card"><h2>'+sc.title+' <em class="o-cnt">'+A.length+' dari '+sc.max+'</em></h2><p class="o-mut">Tampil di atas Katalog. Lebih dari satu banner akan bergeser otomatis. Tayang setelah Publish.</p><ul class="o-rws">'+(A.map((x,i)=>srow('promos',x,i,A.length)).join('')||'<li class="o-mut o-rempty">Belum ada banner.</li>')+'</ul><div class="o-acts"><button type="button" class="o-btn sm" data-act="it-add" data-sec="promos"'+(A.length>=sc.max?' disabled':'')+'>+ Tambah banner</button></div></section>'};
const vList=sk=>()=>{const sc=SCH[sk],A=(O.data||{})[sk]||[];
 return head(sc.title,sc.sub)+'<div class="o-note">'+ic('eye',16)+'<span>'+esc(sc.note||'Perubahan baru tayang setelah Publish.')+'</span></div>'+
 (sc.pre?sc.pre():'')+'<section class="o-card"><h2>'+sc.title+' <em class="o-cnt">'+A.length+' dari '+sc.max+'</em></h2><small class="o-er o-ec" data-e="s.'+sk+'.count"></small><ul class="o-rws">'+(A.map((x,i)=>srow(sk,x,i,A.length)).join('')||'<li class="o-mut o-rempty">Belum ada item.</li>')+'</ul>'+
 '<div class="o-acts"><button type="button" class="o-btn g sm" data-act="it-add" data-sec="'+sk+'"'+(A.length>=sc.max?' disabled':'')+'>+ Tambah '+sc.one+'</button>'+(sk==='gallery'?'<button type="button" class="o-btn sm" data-act="gal-multi"'+(A.length>=sc.max?' disabled':'')+'>'+ic('upload',15)+'<span>Upload beberapa foto</span></button>':'')+(sk==='music'?'<button type="button" class="o-btn sm" data-act="mus-multi"'+(A.length>=sc.max?' disabled':'')+'>'+ic('upload',15)+'<span>Upload beberapa lagu</span></button>':'')+'</div></section>'};
const rowSync=(sk,i)=>{const x=((O.data||{})[sk]||[])[i];if(!x)return;const t=root.querySelector('[data-rt="'+sk+'.'+i+'"]'),h=root.querySelector('[data-rth="'+sk+'.'+i+'"]');if(t)t.textContent=rowTitle(sk,x);if(h)h.innerHTML=rowTh(sk,x);if(sk==='skills'){const bt=root.querySelector('[data-bp="'+i+'"]');if(bt)bt.innerHTML=skTile(x);const bn=root.querySelector('[data-bpn="'+i+'"]');if(bn){const b=skB(x);bn.textContent=b?b.n:'Belum ada ikon platform'}}if(sk==='catalog'){const m=root.querySelector('[data-rm="catalog.'+i+'"]');if(m)m.innerHTML=catMeta(x);catBar()}};

const UP={hero:{max:1920,q:.8,pre:'hero'},photo:{max:1000,q:.85,pre:'foto'},contact:{max:1200,q:.82,pre:'contact'},cvimg:{max:2200,q:.88,pre:'cv'},gal:{max:1400,q:.82,pre:'g'},cert:{max:1600,q:.82,pre:'sert'},logo:{max:256,png:1,pre:'logo'},icon:{max:128,png:1,svg:1,pre:'skill',dir:'img/skills/'},cover:{max:600,q:.82,pre:'cover'},promo:{max:2000,q:.85,pre:'promo'},audio:{audio:1,pre:'lagu',dir:'music/'},pcover:{max:1400,q:.82,pre:'project',dir:'img/projects/'},pimg:{max:1400,q:.82,pre:'produk',dir:'img/projects/'},pgal:{max:1400,q:.82,pre:'galeri',dir:'img/projects/'}};
const kb=n=>n>=1048576?(n/1048576).toFixed(1)+' MB':Math.max(1,Math.round(n/1024))+' KB';
const accept=sp=>sp.audio?'audio/mpeg,audio/mp4,audio/x-m4a,audio/ogg,audio/wav,.mp3,.m4a,.ogg,.wav':'image/jpeg,image/png,image/webp,image/gif'+(sp.svg?',image/svg+xml':'');
const audioPrep=async f=>{const m=/\.(mp3|m4a|ogg|wav)$/i.exec(f.name||'');if(!m||!/^audio\//.test(f.type||'audio/'))throw new Error('Format audio belum didukung. Pakai MP3, M4A, OGG, atau WAV.');
 if(f.size>15*1024*1024)throw new Error('File audio terlalu besar (maks 15 MB). Kecilkan dulu, mis. MP3 128 kbps.');
 const dur=await new Promise(res=>{const a=new Audio(),u=URL.createObjectURL(f);let done=false;const fin=v=>{if(done)return;done=true;URL.revokeObjectURL(u);res(v)};a.preload='metadata';a.onloadedmetadata=()=>fin(isFinite(a.duration)?a.duration:0);a.onerror=()=>fin(0);setTimeout(()=>fin(0),6000);a.src=u});
 return {blob:f,ext:'.'+m[1].toLowerCase(),from:f.size,dur}};
const pick=(multiple,acc)=>new Promise(res=>{const i=document.createElement('input');i.type='file';i.accept=acc;i.multiple=!!multiple;i.style.display='none';document.body.appendChild(i);
 const done=f=>{i.remove();res(f)};i.addEventListener('change',()=>done([...i.files]));i.addEventListener('cancel',()=>done([]));i.click()});
const loadBmp=async f=>{if(window.createImageBitmap){try{return await createImageBitmap(f,{imageOrientation:'from-image'})}catch(e){try{return await createImageBitmap(f)}catch(_){}}}
 return new Promise((res,rej)=>{const u=URL.createObjectURL(f),im=new Image();im.onload=()=>{URL.revokeObjectURL(u);res(im)};im.onerror=()=>{URL.revokeObjectURL(u);rej(new Error('File gambar tidak bisa dibaca.'))};im.src=u})};
const toBlob=(cv,type,q)=>new Promise(res=>cv.toBlob(res,type,q));
const compress=async(file,sp)=>{
 if(file.type==='image/svg+xml'){if(!sp.svg)throw new Error('SVG hanya boleh untuk ikon skill.');if(file.size>100*1024)throw new Error('SVG terlalu besar (maks 100 KB).');return {blob:file,ext:'.svg',from:file.size}}
 if(!/^image\/(jpeg|png|webp|gif)$/.test(file.type))throw new Error('Format belum didukung. Pakai JPG, PNG, WebP, atau GIF.');
 if(file.size>25*1024*1024)throw new Error('File terlalu besar (maks 25 MB).');
 const im=await loadBmp(file),W=im.width||im.naturalWidth,H=im.height||im.naturalHeight;if(!W||!H)throw new Error('File gambar tidak bisa dibaca.');
 const png=!!sp.png,type=png?'image/png':'image/jpeg',cv=document.createElement('canvas');let sc=Math.min(1,sp.max/Math.max(W,H)),q=sp.q||.82;
 const draw=()=>{cv.width=Math.max(1,Math.round(W*sc));cv.height=Math.max(1,Math.round(H*sc));const cx=cv.getContext('2d');if(!png){cx.fillStyle='#fff';cx.fillRect(0,0,cv.width,cv.height)}cx.imageSmoothingQuality='high';cx.drawImage(im,0,0,cv.width,cv.height)};
 draw();let blob=await toBlob(cv,type,q);const LIM=png?300*1024:1.2*1024*1024;
 for(let n=0;blob&&blob.size>LIM&&n<6;n++){if(!png&&q>.62)q-=.1;else sc*=.85;draw();blob=await toBlob(cv,type,q)}
 if(im.close)im.close();
 if(!blob)throw new Error('Gagal memproses gambar.');
 if(blob.size>2*1024*1024)throw new Error('Gambar masih terlalu besar setelah dikompres. Coba foto lain atau kecilkan dulu.');
 return {blob,ext:png?'.png':'.jpg',from:file.size}};
const stOn=()=>dbOn()&&!!O.sb;
const STB=()=>(CFG.supabase&&CFG.supabase.bucket)||'media';
const stBase=()=>String(CFG.supabase.url).replace(/\/+$/,'')+'/storage/v1/';
const stPub=k=>stBase()+'object/public/'+STB()+'/'+k;
const stKey=u=>{const p=stBase()+'object/public/'+STB()+'/';if(!CFG.supabase||typeof u!=='string'||u.indexOf(p)!==0||/\.\./.test(u))return null;try{return decodeURIComponent(u.slice(p.length))}catch(e){return null}};
const MIME={'.jpg':'image/jpeg','.png':'image/png','.mp3':'audio/mpeg','.m4a':'audio/mp4','.ogg':'audio/ogg','.wav':'audio/wav'};
const stCall=async(method,url,hd,body,retry)=>{let r,j=null;
 const h=Object.assign({'apikey':CFG.supabase.anonKey,'Authorization':'Bearer '+(O.sb&&O.sb.at||'')},hd||{});
 try{r=await fetch(url,{method,headers:h,body})}catch(e){throw new Error('Tidak bisa menghubungi server. Cek koneksi internet.')}
 try{j=await r.json()}catch(e){}
 const msg=(j&&(j.message||j.error))||('HTTP '+r.status);
 if(!r.ok&&!retry&&O.sb&&O.sb.rt&&(r.status===401||/jwt|"exp"|exp claim|expired/i.test(msg))){await sbRefresh(O.sb.rt);return stCall(method,url,hd,body,true)}
 if(!r.ok){const e=new Error(/bucket not found/i.test(msg)?'Bucket "'+STB()+'" belum dibuat di Supabase. Buat bucket publik dengan nama itu dan pasang policy upload khusus owner.':/row-level security|unauthorized/i.test(msg)?'Supabase menolak upload. Pastikan login dengan email owner dan policy bucket sudah dipasang di Supabase.':/exceeded|too large|size/i.test(msg)?'File terlalu besar untuk bucket (maks 20 MB).':msg);e.status=r.status;throw e}
 return j};
const stPut=(key,blob,ext)=>stCall('POST',stBase()+'object/'+STB()+'/'+key,{'Content-Type':MIME[ext]||blob.type||'application/octet-stream','x-upsert':'false','cache-control':'max-age=31536000'},blob);
const stDel=keys=>stCall('DELETE',stBase()+'object/'+STB(),{'Content-Type':'application/json'},JSON.stringify({prefixes:keys}));
const stRefs=d=>{const set=new Set(),w=v=>{if(typeof v==='string'){const t=v.trim();if(stKey(t))set.add(t)}else if(Array.isArray(v))v.forEach(w);else if(v&&typeof v==='object')Object.values(v).forEach(w)};w(d);return set};
const stPutJson=data=>stCall('POST',stBase()+'object/'+STB()+'/site.json',{'Content-Type':'application/json','x-upsert':'true','cache-control':'max-age=60'},new Blob([JSON.stringify(data)],{type:'application/json'}));
const pubJson=async()=>{for(let i=0;i<2;i++){try{await stPutJson(O.data);SS.del('own-json-pending');return true}catch(e){}}SS.set('own-json-pending','1');return false};
const planStCleanup=()=>{let old;try{old=JSON.parse(O.orig)}catch(e){return []}
 const now=stRefs(O.data),c=new Set();stRefs(old).forEach(u=>{if(!now.has(u))c.add(u)});O.ups.forEach(u=>{if(stKey(u)&&!now.has(u))c.add(u)});return [...c]};
const processUpload=async(file,key,sk)=>{
 if(O.upBusy)throw new Error('Masih ada upload berjalan. Tunggu sebentar.');
 if(!stOn())throw new Error('Penyimpanan Supabase belum terhubung. Masuk dulu lalu coba lagi.');
 const sp=Object.assign({},UP[key]);if(key==='cert')sp.pre=sk==='awards'?'award':'sert';
 O.upBusy=true;
 try{const c=sp.audio?await audioPrep(file):await compress(file,sp),base=String(file.name||'foto').replace(/\.[^.]+$/,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,24)||'foto',
   path=(sp.dir||'img/')+sp.pre+'-'+base+'-'+Date.now().toString(36)+c.ext;await stPut(path,c.blob,c.ext);const ref=stPub(path);
  O.ups.push(ref);SS.set('own-ups',JSON.stringify(O.ups));O.local[ref]=URL.createObjectURL(c.blob);return {path:ref,size:c.blob.size,from:c.from,dur:c.dur}}
 finally{O.upBusy=false}};
const upFail=e=>{if(e&&e.status===401)lockNow('Sesi login berakhir. Masuk lagi. Perubahan kamu tersimpan sebagai draft.');
 else toast('Upload gagal: '+(e&&(e.status===403||e.status===404)?'tidak punya izin menulis ke penyimpanan ('+e.message+')':e&&e.status===409?'file dengan nama itu sudah ada, coba lagi':(e&&e.message)||'error tidak dikenal'),'err')};
const doUp=async b=>{const inp=b.closest('.o-upw').querySelector('input'),d=inp.dataset;let key,sk='';
 if(d.f)key={heroImg:'hero',photo:'photo',contactImg:'contact',cvImg:'cvimg'}[d.f];else if(d.pp!=null)key=d.up;else if(d.s){const t=d.s.split('.');sk=t[0];const f=SCH[sk].fields.find(x=>x.k===t[2]);key=f&&f.up}
 const sp=UP[key];if(!sp)return;const files=await pick(false,accept(sp));if(!files.length)return;
 const lab=b.querySelector('span'),old=lab.textContent;b.disabled=true;lab.textContent='Mengunggah...';
 try{const r=await processUpload(files[0],key,sk);inp.value=r.path;inp.dispatchEvent(new Event('input',{bubbles:true}));
  if(r.dur&&sk==='music'){const di=root.querySelector('[data-s="music.'+d.s.split('.')[1]+'.d"]');if(di){di.value=Math.round(r.dur);di.dispatchEvent(new Event('input',{bubbles:true}))}}
  toast((key==='audio'?'Lagu':'Foto')+' terupload ('+kb(r.size)+(r.from?', dari '+kb(r.from):'')+'). Klik Publish supaya tampil di situs.','ok')}
 catch(e){upFail(e)}finally{if(b.isConnected){b.disabled=false;lab.textContent=old}}};
const galMulti=async b=>{const G=O.data.gallery||(O.data.gallery=[]),room=SCH.gallery.max-G.length;if(room<=0){toast('Galeri sudah penuh (maks '+SCH.gallery.max+').','warn');return}
 let files=await pick(true,accept(UP.gal));if(!files.length)return;if(files.length>room){toast('Hanya '+room+' foto pertama yang diproses (slot tersisa).','warn');files=files.slice(0,room)}
 const lab=b.querySelector('span'),old=lab.textContent;b.disabled=true;let ok=0;
 try{for(let i=0;i<files.length;i++){lab.textContent='Mengunggah '+(i+1)+'/'+files.length+'...';try{const r=await processUpload(files[i],'gal','gallery');G.push({s:r.path,p:'50% 50%',a:''});ok++}catch(e){upFail(e);if(e&&e.status===401)return}}}
 finally{if(ok){view(true);touched();toast(ok+' foto terupload. Isi deskripsi tiap foto, lalu Publish.','ok')}if(b.isConnected){b.disabled=false;lab.textContent=old}}};
const musMulti=async b=>{const G=O.data.music||(O.data.music=[]),room=SCH.music.max-G.length;if(room<=0){toast('Playlist sudah penuh (maks '+SCH.music.max+').','warn');return}
 let files=await pick(true,accept(UP.audio));if(!files.length)return;if(files.length>room){toast('Hanya '+room+' lagu pertama yang diproses (slot tersisa).','warn');files=files.slice(0,room)}
 const lab=b.querySelector('span'),old=lab.textContent;b.disabled=true;let ok=0;
 try{for(let i=0;i<files.length;i++){lab.textContent='Mengunggah '+(i+1)+'/'+files.length+'...';try{const r=await processUpload(files[i],'audio','music'),nm=String(files[i].name||'').replace(/\.[^.]+$/,'').replace(/_+/g,' ').trim().slice(0,80)||'Lagu baru';G.push({t:nm,a:'',src:r.path,cover:'',d:Math.round(r.dur||0)});ok++}catch(e){upFail(e);if(e&&e.status===401)return}}}
 finally{if(ok){view(true);touched();toast(ok+' lagu terupload. Cek judul dan artis, lalu Publish.','ok')}if(b.isConnected){b.disabled=false;lab.textContent=old}}};
const gpSet=el=>{const t=el.dataset.gp.split('.'),i=+t[0],o=(O.data.gallery||[])[i];if(!o)return;const m=/^(\d{1,3})% (\d{1,3})%$/.exec(o.p||'')||[0,50,50];let x=+m[1],y=+m[2];if(t[1]==='x')x=+el.value;else y=+el.value;o.p=x+'% '+y+'%';const lb=el.nextElementSibling;if(lb)lb.textContent=el.value+'%';rowSync('gallery',i);pRefresh();touched()};

const DRAFT='own-draft';
let dT=0;
const saveDraft=()=>{if(!O.data)return;if(dirty())SS.set(DRAFT,JSON.stringify({data:O.data}));else SS.del(DRAFT)};
const clearDraft=()=>{clearTimeout(dT);SS.del(DRAFT)};
const touched=()=>{saveChip();clearTimeout(dT);dT=setTimeout(saveDraft,600)};
const restoreDraft=()=>{const x=SS.get(DRAFT);if(!x)return;try{const d=JSON.parse(x);if(d.data&&typeof d.data==='object'&&JSON.stringify(d.data)!==O.orig){O.data=d.data;O.restored=true}else SS.del(DRAFT)}catch(e){SS.del(DRAFT)}};
const SECLBL={promos:'Promosi',catalog:'Katalog',catalogMeta:'Katalog',market:'Market',profile:'Profil',links:'Link sosial',skills:'Skill',gallery:'Galeri',music:'Musik',projects:'Projects',meta:'Projects',certs:'Sertifikat',awards:'Penghargaan',edu:'Pendidikan',exp:'Pengalaman',version:'Versi data',i18n:'Terjemahan'};
const changed=()=>{const a=JSON.parse(O.orig),b=O.data,L=[];Object.keys(Object.assign({},a,b)).forEach(k=>{if(JSON.stringify(a[k])!==JSON.stringify(b[k])){const t=SECLBL[k]||k;if(!L.includes(t))L.push(t)}});return L};
const norm=()=>{const p=O.data.profile||(O.data.profile={}),t=v=>String(v==null?'':v).trim();['name','role','bio','ticker','email','formEndpoint','cv','cvImg','heroImg','photo','contactImg'].forEach(k=>{if(k in p||k==='cv')p[k]=t(p[k])});if(!p.cv)p.cv='#';p.year=+p.year;(O.data.links||[]).forEach(l=>{['n','h','u','i'].forEach(k=>{l[k]=t(l[k])});const B=window.BRANDS,b=B&&B.pick(l);if(b)l.i=b.k;else if(l.i==='LK')l.i=''});(O.data.skills||[]).forEach(x=>{const b=skB(x),k=b?b.k:'';if(k!==String(x.b||'')){const auto=!x.b;x.b=k;if(k&&auto&&String(x.bg||'').toLowerCase()==='#1c2236')x.bg='#'+b.c}});
 Object.keys(SCH).forEach(sk=>(O.data[sk]||[]).forEach(x=>SCH[sk].fields.forEach(f=>{if(f.kind==='tags')x.tags=(Array.isArray(x.tags)?x.tags:[]).map(g=>t(g)).filter(Boolean);else if(f.type==='number')x[f.k]=+x[f.k];else x[f.k]=t(x[f.k])})));pjNorm();catNorm();mkNorm()};
const i18nSrc=d=>{const I=window.I18N,set=new Set(),w=(v,k)=>{if(k==='i18n')return;if(typeof v==='string'){const t=v.trim();if(t&&I.worth(t)&&!I.known(t)){set.add(t);const c=t.replace(/\s+/g,' ');if(c!==t&&I.worth(c))set.add(c)}}else if(Array.isArray(v))v.forEach(x=>w(x));else if(v&&typeof v==='object')Object.keys(v).forEach(x=>w(v[x],x))};w(d);return Array.from(set).slice(0,500)};
const hasO=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
const trBuild=async(data,quiet)=>{const I=window.I18N;if(!I||!I.translate||!I.codes)return{jobs:0,fail:0,changed:false,next:null};
 const src=i18nSrc(data),cur=data.i18n&&typeof data.i18n==='object'&&!Array.isArray(data.i18n)?data.i18n:{},next={};
 I.codes.forEach(c=>{const o={},old=cur[c]&&typeof cur[c]==='object'?cur[c]:{};src.forEach(s=>{if(hasO(old,s)&&typeof old[s]==='string'&&old[s])o[s]=old[s]});next[c]=o});
 const jobs=[];src.forEach(s=>I.codes.forEach(c=>{if(!hasO(next[c],s))jobs.push([s,c])}));
 let n=0,fail=0,run=0,stop=false;const chip=quiet?null:root.querySelector('#oSave');
 const go=async()=>{while(!stop&&n<jobs.length){const j=jobs[n++];let r=null;try{r=await I.translate(j[0],j[1])}catch(e){}
  if(r){next[j[1]][j[0]]=r;run=0}else{fail++;if(++run>=8)stop=true}
  if(chip)chip.innerHTML='<i></i>Menerjemahkan '+Math.min(n,jobs.length)+'/'+jobs.length}};
 if(jobs.length)await Promise.all(Array.from({length:24},()=>go()));
 const left=stop?jobs.length-n+1:0;
 const out=src.length?next:null,changed=out?JSON.stringify(out)!==JSON.stringify(cur):('i18n' in data);
 return{jobs:jobs.length,fail:fail+left,changed,next:out}};
const trSave=async()=>{const r=await trBuild(O.data);if(r.changed){if(r.next)O.data.i18n=r.next;else delete O.data.i18n}return r};
const trBg=async()=>{if(!O.data||!O.orig)return;if(O.trBusy){O.trAgain=true;return}
 O.trBusy=true;const o0=O.orig;
 try{const base=JSON.parse(o0);
  const r=await trBuild(base,true);
  if(r.changed){if(O.busy||O.orig!==o0){O.trAgain=true}else{
   if(r.next)base.i18n=r.next;else delete base.i18n;
   await dbSave(base);snapSave(base);O.orig=JSON.stringify(base);if(O.data){if(r.next)O.data.i18n=r.next;else delete O.data.i18n}saveChip()}}
  if(!O.trAgain)toast(r.jobs?(r.fail?'Terjemahan selesai sebagian. '+r.fail+' teks akan diterjemahkan otomatis di browser pengunjung.':'Terjemahan selesai dan sudah tersimpan.'):'Semua teks sudah punya terjemahan tersimpan.',r.fail?'warn':'ok')}
 catch(e){toast(e&&e.status===409?'Terjemahan tidak disimpan karena data di database berubah. Coba klik Terjemahkan konten lagi.':'Terjemahan gagal disimpan: '+((e&&e.message)||'error'),'warn')}
 finally{O.trBusy=false;if(O.trAgain){O.trAgain=false;setTimeout(trBg,300)}}};
const transNow=async()=>{if(O.busy||!O.data)return;
 if(dbOn()&&O.sb&&O.db&&O.db.mode==='row'){toast('Menerjemahkan di latar belakang. Kamu bisa lanjut bekerja.','ok');trBg();return}
 O.busy=true;saveChip();try{const r=await trSave();toast(r.jobs?(r.fail?'Terjemahan sebagian selesai ('+r.fail+' gagal). Klik Publish untuk menyimpan.':'Terjemahan selesai. Klik Publish untuk menyimpan.'):'Semua teks sudah punya terjemahan tersimpan.',r.fail?'warn':'ok')}catch(e){toast('Gagal menerjemahkan: '+((e&&e.message)||'error'),'err')}finally{O.busy=false;saveChip();if(O.view==='shell')view(true)}};
const publish=async()=>{if(O.busy||!dirty()||O.view!=='shell')return;
 if(!dbOn()||!O.sb||!O.db||O.db.mode!=='row'){toast('Database Supabase belum terhubung'+(O.dbErr?' ('+O.dbErr+')':'')+'. Keluar lalu masuk lagi, atau cek tabel dan policy-nya.','err');return}
 norm();const er=allChk(O.data),ek=Object.keys(er);if(ek.length){const to=errSec(ek[0]);toast('Ada isian yang belum benar. Cek tanda merah'+(to!==O.sec?' di bagian '+secOf(to).t:'')+'.','err');let mc=false;ek.forEach(k=>{const m2=/^s\.catalog\.(\d+)\./.exec(k);if(m2){O.open['c'+m2[1]]=true;mc=true}else if(/^cm\./.test(k)){O.open.cmeta=true;mc=true}});const mm=/^pj\.(\d+)(?:\.products\.(\d+))?\./.exec(ek[0]);if(mm){O.open['p'+mm[1]]=true;if(mm[2]!=null)O.open['p'+mm[1]+'.'+mm[2]]=true}if(to!==O.sec)RT.go('/owner/'+to);else if(mm||mc)view(true);else pRefresh();saveChip();return}
 const L=changed();if(!L.length){O.orig=JSON.stringify(O.data);saveChip();return}
 const sdel=stOn()?planStCleanup():[];
 if(!await ask('Publish perubahan?','Bagian yang berubah: '+L.join(', ')+'. Disimpan ke database Supabase dan langsung tampil di situs, tanpa menunggu build.'+(sdel.length?' File lama di penyimpanan Supabase yang tidak dipakai lagi ikut dihapus ('+sdel.length+').':''),'Publish'))return;
 O.busy=true;saveChip();let dbDone=false;
 try{try{await dbSave(O.data);dbDone=true;snapSave(O.data);O.orig=JSON.stringify(O.data);clearDraft()}catch(e){
   if(e.status===409)toast('Publish ditolak: data di database sudah berubah sejak dimuat (mungkin diedit dari tempat lain). Muat ulang halaman lalu masuk lagi supaya perubahan itu tidak tertimpa.','err');
   else if(e.status===401)lockNow('Sesi login berakhir. Masuk lagi, perubahan kamu tersimpan sebagai draft.');
   else if(e.rls||e.status===403)toast('Database menolak penyimpanan. Pastikan login dengan email owner dan policy "owner ubah" aktif.','err');
   else toast('Gagal menyimpan ke database: '+e.message,'err');
   return}
  if(sdel.length){try{await stDel(sdel.map(stKey))}catch(e){toast('Sebagian file lama di penyimpanan tidak terhapus: '+((e&&e.message)||'error'),'warn')}}
  chLog(L);O.ups=[];SS.del('own-ups');O.size=JSON.stringify(O.data).length;const jok=await pubJson();toast(jok?'Berhasil dipublish. Situs sudah ter-update.':'Data tersimpan, tapi salinan publik gagal diperbarui. Akan dicoba lagi otomatis saat dashboard dibuka.',jok?'ok':'warn')}
 catch(e){toast('Gagal publish: '+((e&&e.message)||'error'),'err')}
 finally{O.busy=false;saveDraft();if(O.view==='shell')view(true);if(dbDone)setTimeout(trBg,0)}};
const discard=async()=>{if(!dirty()||O.busy)return;if(!await ask('Buang perubahan?','Semua perubahan yang belum dipublish dikembalikan ke versi terakhir di database.','Buang',true))return;O.data=JSON.parse(O.orig);clearDraft();view(true);toast('Perubahan dibuang')};

const PSTAT=['Selesai','Berjalan','Konsep'],SLUG=/^[a-z0-9][a-z0-9-]{0,39}$/,LNK=/^(https?:|mailto:|tel:)\S+$/i,HEXC=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i,PJMAX=12,PRMAX=12,GALMAX=8;
const PJLK=[['demo','Demo'],['repo','Repo'],['docs','Docs'],['contact','Kontak']],PRLK=PJLK.concat([['buy','Beli'],['download','Download']]);
const stc=s=>s==='Selesai'?' st-ok':s==='Berjalan'?' st-run':'';
const lns=a=>(Array.isArray(a)?a:[]).join('\n');
const spl=a=>(Array.isArray(a)?a:[]).map(r=>Array.isArray(r)?r[0]+' | '+(r[1]==null?'':r[1]):String(r)).join('\n');
const parseSpecs=v=>v.split('\n').map(x=>x.trim()).filter(Boolean).map(x=>{const k=x.indexOf('|');return k<0?[x,'']:[x.slice(0,k).trim(),x.slice(k+1).trim()]});
const pSetPath=(path,v)=>{const t=path.split('.');let o=O.data.projects;for(let i=0;i<t.length-1;i++){if(o[t[i]]==null||typeof o[t[i]]!=='object')o[t[i]]=/^\d+$/.test(t[i+1])?[]:{};o=o[t[i]]}o[t[t.length-1]]=v};
const pGetPath=path=>path.split('.').reduce((a,k)=>a==null?a:a[k],O.data.projects);
const pth=x=>{const c=Array.isArray(x.c)?x.c:[],g=/^#[0-9a-f]{6}$/i.test(c[0]||'')&&/^#[0-9a-f]{6}$/i.test(c[1]||''),src=String(x.img||'').trim(),t=String(x.t||'?').trim();
 return '<span class="o-th"'+(g&&!src?' style="background:linear-gradient(135deg,'+c[0]+','+c[1]+')"':'')+'>'+(src?'<img src="'+esc(lu(src))+'" alt="" loading="lazy" decoding="async">':'<b>'+esc(t.charAt(0).toUpperCase()||'?')+'</b>')+'</span>'};
const pf=(path,label,val,o)=>{o=o||{};const ph=o.ph?' placeholder="'+esc(o.ph)+'"':'';let inp;
 if(o.sel)inp='<select class="o-in2" data-pp="'+path+'">'+(o.blank?'<option value=""'+(val?'':' selected')+'>(tidak diisi)</option>':'')+o.sel.map(x=>'<option value="'+esc(x)+'"'+(x===val?' selected':'')+'>'+esc(x)+'</option>').join('')+'</select>';
 else if(o.area)inp='<textarea class="o-in2 o-ta o-ta2" data-pp="'+path+'" data-kind="'+(o.kind||'')+'" rows="'+(o.rows||3)+'"'+(o.max?' maxlength="'+o.max+'"':'')+ph+' spellcheck="false">'+esc(val)+'</textarea>';
 else inp='<input class="o-in2" data-pp="'+path+'" data-kind="'+(o.kind||'')+'"'+(o.up?' data-up="'+o.up+'"':'')+' type="'+(o.type||'text')+'" value="'+esc(val)+'"'+(o.max?' maxlength="'+o.max+'"':'')+ph+' spellcheck="false" autocomplete="off">';
 return '<label class="o-fl'+(o.w?' w':'')+'"><span>'+label+(o.req?' <i>*</i>':'')+'</span>'+(o.up?'<div class="o-upw">'+inp+upBtn()+'</div>':inp)+(o.h?'<small class="o-h">'+o.h+'</small>':'')+'<small class="o-er" data-e="pj.'+path+'"></small></label>'};
const arr=(dir,i,j,n,x)=>'<div class="o-lka"><button type="button" class="o-ib" data-act="'+dir+'-up" data-i="'+i+'"'+(j==null?'':' data-j="'+j+'"')+' aria-label="Naik"'+((j==null?i:j)===0?' disabled':'')+'>'+ic('back',16).replace('<svg','<svg style="transform:rotate(90deg)"')+'</button><button type="button" class="o-ib" data-act="'+dir+'-dn" data-i="'+i+'"'+(j==null?'':' data-j="'+j+'"')+' aria-label="Turun"'+((j==null?i:j)===n-1?' disabled':'')+'>'+ic('back',16).replace('<svg','<svg style="transform:rotate(-90deg)"')+'</button><button type="button" class="o-ib dng" data-act="'+dir+'-del" data-i="'+i+'"'+(j==null?'':' data-j="'+j+'"')+' aria-label="Hapus">'+ic('x',16)+'</button></div>';
const sumr=(x,pk,extra,ctl)=>'<summary><span class="o-rth" data-ppth="'+pk+'">'+pth(x)+'</span><b data-ppt="'+pk+'">'+esc(String(x.t||'').trim()||'(tanpa judul)')+'</b>'+extra+'<span class="o-pill'+stc(x.status)+'" data-pps="'+pk+'">'+esc(x.status||'Konsep')+'</span>'+ctl+'</summary>';
const prCard=(p,x,i,j,n)=>{const b=i+'.products.'+j+'.',k='p'+i+'.'+j,L=x.links||{};
 return '<details class="o-pj o-pr" data-ok="'+k+'"'+(O.open[k]?' open':'')+'>'+sumr(x,i+'.products.'+j,(x.badge?'<em class="o-bdg" data-ppb="'+i+'.products.'+j+'">'+esc(x.badge)+'</em>':''),arr('pr',i,j,n))+'<div class="o-pjb"><div class="o-rg">'+
  pf(b+'t','Nama produk',x.t,{req:1,max:80,w:1})+pf(b+'id','ID (slug URL)',x.id,{req:1,max:40,ph:'nama-produk',h:'Unik di dalam project ini.'})+pf(b+'badge','Badge',x.badge,{max:20,ph:'v1.0 / Baru / Beta'})+
  pf(b+'price','Harga',x.price,{max:30,ph:'Gratis / Rp 50.000',h:'Kosong = tidak tampil.'})+pf(b+'status','Status',x.status,{sel:PSTAT,blank:1})+
  pf(b+'d','Deskripsi singkat',x.d,{max:200,w:1,h:'Tampil di kartu.'})+pf(b+'long','Penjelasan panjang',x.long,{area:1,rows:5,max:1500,w:1,h:'Tampil di halaman detail produk.'})+
  pf(b+'img','Foto utama',x.img,{up:'pimg',ph:'img/projects/nama.jpg',w:1})+
  pf(b+'gallery','Foto tambahan',lns(x.gallery),{area:1,kind:'lines',rows:3,w:1,h:'Satu path per baris, maksimal '+GALMAX+'.'})+
  '<div class="o-fl w o-galb"><button type="button" class="o-btn g sm" data-act="pp-gal" data-path="'+b+'gallery">'+ic('upload',15)+'<span>Upload foto tambahan</span></button></div>'+
  pf(b+'features','Fitur',lns(x.features),{area:1,kind:'lines',rows:4,w:1,h:'Satu fitur per baris, maksimal 10.'})+
  pf(b+'specs','Spesifikasi',spl(x.specs),{area:1,kind:'specs',rows:4,w:1,ph:'Platform | Telegram',h:'Satu per baris dengan format Label | Isi, maksimal 10.'})+
  PRLK.map(l=>pf(b+'links.'+l[0],'Link '+l[1],L[l[0]],{ph:'https://...'})).join('')+'</div></div></details>'};
const pjCard=(p,i,n)=>{const b=i+'.',k='p'+i,L=p.links||{},C=Array.isArray(p.c)?p.c:[],PR=p.products||[];
 return '<details class="o-pj" data-ok="'+k+'"'+(O.open[k]?' open':'')+'>'+sumr(p,String(i),'<em class="o-bdg o-cn">'+PR.length+' produk</em>',arr('pj',i,null,n))+'<div class="o-pjb"><div class="o-rg">'+
  pf(b+'t','Judul',p.t,{req:1,max:80,w:1})+pf(b+'id','ID (slug URL)',p.id,{req:1,max:40,ph:'nama-project',h:'Huruf kecil, angka, strip. Dipakai di link /projects/id.'})+pf(b+'cat','Kategori',p.cat,{req:1,max:30,h:'Jadi tombol filter otomatis.'})+
  pf(b+'status','Status',p.status,{sel:PSTAT})+pf(b+'year','Tahun',p.year,{max:4,ph:'2026'})+pf(b+'role','Peran',p.role,{max:60,w:1})+
  pf(b+'d','Deskripsi singkat',p.d,{max:200,w:1,h:'Tampil di kartu project.'})+pf(b+'long','Penjelasan panjang',p.long,{area:1,rows:5,max:1500,w:1,h:'Tampil di halaman detail. Kosong = pakai deskripsi singkat.'})+
  pf(b+'img','Foto cover',p.img,{up:'pcover',ph:'img/projects/nama.jpg',w:1,h:'Kosong = cover gradient dari dua warna di bawah.'})+
  pf(b+'c.0','Warna cover 1',hex6(C[0]),{type:'color'})+pf(b+'c.1','Warna cover 2',hex6(C[1]),{type:'color'})+
  pf(b+'tags','Teknologi (tag)',(p.tags||[]).join(', '),{kind:'tags',w:1,ph:'HTML, CSS, JavaScript',h:'Pisahkan dengan koma, maksimal 8.'})+
  pf(b+'features','Fitur utama',lns(p.features),{area:1,kind:'lines',rows:4,w:1,h:'Satu fitur per baris, maksimal 10.'})+
  PJLK.map(l=>pf(b+'links.'+l[0],'Link '+l[1],L[l[0]],{ph:'https://...'})).join('')+'</div>'+
  '<div class="o-prh"><b>Produk di project ini</b><em class="o-cnt">'+PR.length+' dari '+PRMAX+'</em></div><div class="o-prs">'+(PR.map((x,j)=>prCard(p,x,i,j,PR.length)).join('')||'<p class="o-mut o-pp0">Belum ada produk.</p>')+'</div>'+
  '<div class="o-acts"><button type="button" class="o-btn g sm" data-act="pr-add" data-i="'+i+'"'+(PR.length>=PRMAX?' disabled':'')+'>+ Tambah produk</button></div></div></details>'};
const vProjects=()=>{const P=(O.data||{}).projects||[];
 return head('Projects & Produk','Project beserta produk di dalamnya. Urutan = urutan tampil di situs.')+'<div class="o-note">'+ic('eye',16)+'<span>Klik project untuk membuka dan mengedit. Perubahan baru tayang setelah Publish.</span></div>'+
  '<section class="o-card"><h2>Projects <em class="o-cnt">'+P.length+' dari '+PJMAX+'</em></h2><div class="o-pjs">'+(P.map((p,i)=>pjCard(p,i,P.length)).join('')||'<p class="o-mut">Belum ada project.</p>')+'</div>'+
  '<div class="o-acts"><button type="button" class="o-btn g sm" data-act="pj-add"'+(P.length>=PJMAX?' disabled':'')+'>+ Tambah project</button></div></section>'};
const ppSync=path=>{const m=/^(\d+)(?:\.products\.(\d+))?\.(.+)$/.exec(path);if(!m)return;const key=m[2]!=null?m[1]+'.products.'+m[2]:m[1],x=pGetPath(key),f=m[3];if(!x)return;
 const q=a=>root.querySelector('['+a+'="'+key+'"]');
 if(f==='t'){const e=q('data-ppt');if(e)e.textContent=String(x.t||'').trim()||'(tanpa judul)'}
 if(f==='t'||f==='img'||/^c\./.test(f)){const e=q('data-ppth');if(e)e.innerHTML=pth(x)}
 if(f==='status'){const e=q('data-pps');if(e){e.textContent=x.status||'Konsep';e.className='o-pill'+stc(x.status)}}
 if(f==='badge'){const e=q('data-ppb');if(e)e.textContent=x.badge||''}};
const ppSet=el=>{const path=el.dataset.pp,kind=el.dataset.kind||'';let v=el.value;
 if(kind==='tags')v=v.split(',').map(x=>x.trim()).filter(Boolean);else if(kind==='lines')v=v.split('\n').map(x=>x.trim()).filter(Boolean);else if(kind==='specs')v=parseSpecs(v);
 pSetPath(path,v);ppSync(path);pRefresh();touched()};
const pjChk=d=>{const e={},P=d.projects||[],s=v=>String(v==null?'':v).trim(),ids={};
 const lk=(o,keys,pre)=>keys.forEach(k=>{const v=s((o.links||{})[k[0]]);if(v&&!LNK.test(v))e[pre+'links.'+k[0]]='Isi link lengkap, diawali https://'});
 const lst=(a,pre,max,len,lbl)=>{a=Array.isArray(a)?a:[];if(a.length>max)e[pre]='Maksimal '+max+' '+lbl+'.';else if(a.some(x=>String(x).length>len))e[pre]='Tiap '+lbl+' maksimal '+len+' karakter.'};
 const txt=(o,k,pre,max,req,lb)=>{const v=s(o[k]);if(req&&!v)e[pre+k]='Wajib diisi.';else if(v.length>max)e[pre+k]='Maksimal '+max+' karakter.'};
 P.forEach((p,i)=>{const b='pj.'+i+'.';
  txt(p,'t',b,80,1);txt(p,'cat',b,30,1);txt(p,'role',b,60);txt(p,'d',b,200);txt(p,'long',b,1500);
  const id=s(p.id);if(!id)e[b+'id']='Wajib diisi.';else if(!SLUG.test(id))e[b+'id']='Pakai huruf kecil, angka, dan strip (maks 40).';else if(ids[id])e[b+'id']='ID ini sudah dipakai project lain.';else ids[id]=1;
  if(s(p.status)&&!PSTAT.includes(s(p.status)))e[b+'status']='Pilih status.';
  if(s(p.year)&&!/^\d{4}$/.test(s(p.year)))e[b+'year']='Isi 4 digit, mis. 2026.';
  if(s(p.img)&&!URLOK(p.img))e[b+'img']='Path atau link gambar tidak valid.';
  if(Array.isArray(p.c))p.c.forEach((c,k)=>{if(!HEXC.test(s(c)))e[b+'c.'+k]='Warna hex tidak valid.'});
  lst(p.tags,b+'tags',8,24,'tag');lst(p.features,b+'features',10,120,'fitur');lk(p,PJLK,b);
  const pid={};
  (p.products||[]).forEach((x,j)=>{const q=b+'products.'+j+'.',qb='pj.'+i+'.products.'+j+'.';
   txt(x,'t',qb,80,1);txt(x,'badge',qb,20);txt(x,'price',qb,30);txt(x,'d',qb,200);txt(x,'long',qb,1500);
   const xi=s(x.id);if(!xi)e[qb+'id']='Wajib diisi.';else if(!SLUG.test(xi))e[qb+'id']='Pakai huruf kecil, angka, dan strip (maks 40).';else if(pid[xi])e[qb+'id']='ID ini sudah dipakai produk lain di project ini.';else pid[xi]=1;
   if(s(x.status)&&!PSTAT.includes(s(x.status)))e[qb+'status']='Pilih status.';
   if(s(x.img)&&!URLOK(x.img))e[qb+'img']='Path atau link gambar tidak valid.';
   const g=Array.isArray(x.gallery)?x.gallery:[];if(g.length>GALMAX)e[qb+'gallery']='Maksimal '+GALMAX+' foto.';else if(g.some(v=>s(v)&&!URLOK(v)))e[qb+'gallery']='Ada path atau link gambar yang tidak valid.';
   lst(x.features,qb+'features',10,120,'fitur');
   const sp=Array.isArray(x.specs)?x.specs:[];if(sp.length>10)e[qb+'specs']='Maksimal 10 baris.';else if(sp.some(r=>!s(r[0])||!s(r[1])))e[qb+'specs']='Tiap baris harus berformat Label | Isi.';else if(sp.some(r=>s(r[0]).length>30||s(r[1]).length>80))e[qb+'specs']='Label maks 30 dan isi maks 80 karakter.';
   lk(x,PRLK,qb)})});
 return e};
const pjNorm=()=>{const t=v=>String(v==null?'':v).trim(),tr=(o,keys)=>keys.forEach(k=>{if(k in o)o[k]=t(o[k])}),ls=(o,k)=>{if(Array.isArray(o[k]))o[k]=o[k].map(t).filter(Boolean)},lk=o=>{if(o.links&&typeof o.links==='object')Object.keys(o.links).forEach(k=>{o.links[k]=t(o.links[k])})};
 (O.data.projects||[]).forEach(p=>{tr(p,['id','t','cat','role','d','long','img','year','status']);if(p.status&&!PSTAT.includes(p.status))p.status='Konsep';ls(p,'tags');ls(p,'features');lk(p);
  (p.products||[]).forEach(x=>{tr(x,['id','t','badge','price','d','long','img','status']);if(x.status&&!PSTAT.includes(x.status))x.status='Konsep';ls(x,'gallery');ls(x,'features');lk(x);if(Array.isArray(x.specs))x.specs=x.specs.map(r=>[t(r[0]),t(r[1])]).filter(r=>r[0]||r[1])})})};
const ppAct=async(a,b,ev)=>{if(ev)ev.preventDefault();const P=O.data.projects||(O.data.projects=[]),i=+b.dataset.i,j=+b.dataset.j,again=()=>{view(true);touched()};
 const swap=(L,x,y)=>{if(y<0||y>=L.length)return false;const t=L[x];L[x]=L[y];L[y]=t;return true};
 const focusNew=()=>{requestAnimationFrame(()=>{const d=root.querySelector('details[data-ok="'+lastKey+'"]');if(d){d.scrollIntoView({block:'center',behavior:'smooth'});const f=d.querySelector('input[data-pp$=".t"]');if(f){f.focus();f.select()}}})};let lastKey='';
 if(a==='pj-add'){if(P.length>=PJMAX){toast('Maksimal '+PJMAX+' project.','warn');return}let n=P.length+1;while(P.some(p=>p.id==='project-'+n))n++;
  P.push({id:'project-'+n,t:'Project baru',cat:'Website',status:'Konsep',year:String(new Date().getFullYear()),role:'',d:'',long:'',img:'',c:['#4c82ff','#7650ee'],tags:[],features:[],links:{demo:'',repo:'',docs:'',contact:''},products:[]});
  lastKey='p'+(P.length-1);O.open[lastKey]=true;again();focusNew()}
 else if(a==='pj-del'){const p=P[i];if(!p)return;const n=(p.products||[]).length;if(!await ask('Hapus project?','"'+(String(p.t||'').trim()||'Tanpa judul')+'"'+(n?' beserta '+n+' produk di dalamnya':'')+' dihapus dari draft. Baru hilang dari situs setelah Publish.','Hapus',true))return;P.splice(i,1);O.open={};again()}
 else if(a==='pj-up'||a==='pj-dn'){if(swap(P,i,a==='pj-up'?i-1:i+1)){O.open={};again()}}
 else if(a==='pr-add'){const p=P[i];if(!p)return;const R=p.products||(p.products=[]);if(R.length>=PRMAX){toast('Maksimal '+PRMAX+' produk per project.','warn');return}let n=R.length+1;while(R.some(x=>x.id==='produk-'+n))n++;
  R.push({id:'produk-'+n,t:'Produk baru',badge:'',price:'',status:'Konsep',d:'',long:'',img:'',gallery:[],features:[],specs:[],links:{}});
  O.open['p'+i]=true;lastKey='p'+i+'.'+(R.length-1);O.open[lastKey]=true;again();focusNew()}
 else if(a==='pr-del'){const p=P[i],x=p&&(p.products||[])[j];if(!x)return;if(!await ask('Hapus produk?','"'+(String(x.t||'').trim()||'Tanpa nama')+'" dihapus dari draft. Baru hilang dari situs setelah Publish.','Hapus',true))return;p.products.splice(j,1);O.open={};O.open['p'+i]=true;again()}
 else if(a==='pr-up'||a==='pr-dn'){const R=(P[i]||{}).products||[];if(swap(R,j,a==='pr-up'?j-1:j+1)){O.open={};O.open['p'+i]=true;again()}}
 else if(a==='pp-gal'){const path=b.dataset.path,ta=root.querySelector('[data-pp="'+path+'"]');if(!ta)return;const cur=ta.value.split('\n').map(x=>x.trim()).filter(Boolean),room=GALMAX-cur.length;if(room<=0){toast('Maksimal '+GALMAX+' foto tambahan.','warn');return}
  let files=await pick(true,accept(UP.pgal));if(!files.length)return;if(files.length>room){toast('Hanya '+room+' foto pertama yang diproses (slot tersisa).','warn');files=files.slice(0,room)}
  const lab=b.querySelector('span'),old=lab.textContent;b.disabled=true;let ok=0;
  try{for(let k=0;k<files.length;k++){lab.textContent='Mengunggah '+(k+1)+'/'+files.length+'...';try{const r=await processUpload(files[k],'pgal','');cur.push(r.path);ta.value=cur.join('\n');ta.dispatchEvent(new Event('input',{bubbles:true}));ok++}catch(e){upFail(e);if(e&&e.status===401)return}}}
  finally{if(ok)toast(ok+' foto terupload. Klik Publish supaya tampil di situs.','ok');if(b.isConnected){b.disabled=false;lab.textContent=old}}}};

const i18nLoad=()=>{if(window.I18N||O.i18nTry)return;O.i18nTry=true;const sc=document.createElement('script');sc.src='/js/i18n.js';sc.onload=()=>{if(O.sec==='bahasa'&&root.isConnected)view(true)};document.body.appendChild(sc)};
const langPick=()=>{const I=window.I18N;if(!I||!Array.isArray(I.langs)||!I.langs.length)return card('Bahasa dashboard','<p class="o-mut">Modul bahasa belum termuat. Muat ulang halaman.</p>');
 const fl=l=>I.flag&&I.flag(l.c)||esc(l.s);
 const items=I.langs.map(l=>{const on=I.lang===l.c;return '<li><button type="button" class="o-lp'+(on?' on':'')+'" data-act="lang" data-c="'+l.c+'" lang="'+esc(l.h)+'" aria-pressed="'+on+'" data-i18n-skip><span class="o-lnc">'+fl(l)+'</span><span class="o-lnn"><b>'+esc(l.n)+'</b></span>'+(on?'<span class="o-lpk">'+ic('check',16)+'</span>':'')+'</button></li>'}).join('');
 return card('Bahasa dashboard <em class="o-cnt">'+I.langs.length+' bahasa</em>','<ul class="o-lns">'+items+'</ul><p class="o-hint2">'+ic('check',14)+'<span>Pilihan bahasa mengubah dashboard ini dan situs publik sekaligus, lalu diingat di browser ini.</span></p>')};
const setLang=c=>{const I=window.I18N;if(!I||typeof I.set!=='function'||c===I.lang)return;I.set(c);view(true)};
const vBahasa=()=>{if(!window.I18N)i18nLoad();return head('Bahasa','Pilih bahasa dashboard dan situs.')+langPick()};
const vSetelan=()=>{const ok=(b,t,s)=>'<li class="'+(b?'k':'w')+'">'+ic(b?'check':'alert',15)+'<span>'+t+(s?'<small>'+s+'</small>':'')+'</span></li>';
 return head('Pengaturan','Sesi, riwayat login, keamanan, dan data.')+'<div class="o-cols">'+
 card('Sesi','<dl class="o-kv">'+(O.sb?'<dt>Login owner</dt><dd>'+esc(O.sb.email)+'</dd>':'')+'<dt>Data</dt><dd>Database Supabase (tabel '+esc(DBT())+')</dd><dt>File</dt><dd>Supabase Storage (bucket '+esc(STB())+')</dd><dt>Kunci otomatis</dt><dd>'+idleTxt()+' tanpa aktivitas</dd><dt>Sesi login</dt><dd>'+(O.persist?'Tersimpan di browser ini sampai 30 hari, dipakai bersama semua tab':'Memori saja (hilang saat tab ditutup)')+'</dd></dl><div class="o-acts"><button type="button" class="o-btn g" data-act="lock">'+ic('lock',16)+'Kunci sekarang</button><button type="button" class="o-btn dng" data-act="logout">'+ic('out',16)+'Keluar</button></div>')+
 card('Keamanan','<ul class="o-ckl">'+ok(true,'Tidak memakai token GitHub','Penulisan lewat login Supabase; RLS database hanya mengizinkan email owner.')+ok(location.protocol==='https:'||location.hostname==='localhost','Koneksi aman (HTTPS)')+ok(true,'Hanya kunci publik di situs','Kunci anon memang publik; tulis data dan file hanya untuk akun owner.')+'</ul>')+'</div>'+llBox()+
 card('Data','<dl class="o-kv"><dt>Sumber</dt><dd>'+(O.src==='supabase'?'Database Supabase: tabel '+esc(DBT()):'Salinan lokal (situs yang sedang tampil)')+'</dd><dt>Ukuran</dt><dd>'+(O.size?(O.size/1024).toFixed(1)+' KB':'-')+'</dd><dt>Perubahan belum disimpan</dt><dd>'+(dirty()?'Ada':'Tidak ada')+'</dd></dl><div class="o-acts"><button type="button" class="o-btn g" data-act="reload">'+ic('refresh',16)+'Muat ulang dari database</button><button type="button" class="o-btn g" data-act="trans">'+ic('refresh',16)+'Terjemahkan konten</button></div>')+
 sqCards()+
 card('Pintasan','<dl class="o-kv"><dt><kbd>Ctrl</kbd> <kbd>K</kbd></dt><dd>Cari bagian atau perintah</dd><dt><kbd>Ctrl</kbd> <kbd>S</kbd></dt><dd>Publish perubahan</dd><dt><kbd>Esc</kbd></dt><dd>Tutup dialog atau menu</dd></dl>')};


const MKDEF=[{s:'BTCUSDT',n:'Bitcoin'},{s:'ETHUSDT',n:'Ethereum'},{s:'BNBUSDT',n:'BNB'},{s:'SOLUSDT',n:'Solana'},{s:'XRPUSDT',n:'XRP'},{s:'DOGEUSDT',n:'Dogecoin'},{s:'PAXGUSDT',n:'Emas (PAXG)'}];
const MKPOP=[['BTC','Bitcoin'],['ETH','Ethereum'],['BNB','BNB'],['SOL','Solana'],['XRP','XRP'],['DOGE','Dogecoin'],['ADA','Cardano'],['AVAX','Avalanche'],['LINK','Chainlink'],['DOT','Polkadot'],['TRX','TRON'],['TON','Toncoin'],['SHIB','Shiba Inu'],['PEPE','Pepe'],['SUI','Sui'],['LTC','Litecoin'],['NEAR','NEAR Protocol'],['APT','Aptos'],['ARB','Arbitrum'],['OP','Optimism'],['ATOM','Cosmos'],['UNI','Uniswap'],['AAVE','Aave'],['FIL','Filecoin'],['PAXG','Emas (PAXG)']];
const MKIV=[['1m','1m'],['5m','5m'],['15m','15m'],['1h','1 jam'],['4h','4 jam'],['1d','1 hari']],MKQ=/^[A-Z0-9]{2,15}(USDT|USDC|FDUSD)$/,MKMAX=12;
const mkEff=d=>{const m=d&&d.market;return Array.isArray(m&&m.symbols)&&m.symbols.length?m.symbols:MKDEF};
const mkEnsure=()=>{const D=O.data;if(!D.market||typeof D.market!=='object'||Array.isArray(D.market))D.market={};const m=D.market;if(!Array.isArray(m.symbols)||!m.symbols.length)m.symbols=MKDEF.map(x=>({s:x.s,n:x.n}));return m};
const mkCoin=s=>String(s||'').replace(/(USDT|USDC|FDUSD)$/,''),mkPair=s=>String(s||'').replace(/(USDT|USDC|FDUSD)$/,'/$1');
const mkTh=s=>{const k=mkCoin(s).toLowerCase(),has=window.MK_COINS&&window.MK_COINS.has&&window.MK_COINS.has(k);return '<span class="o-th coin">'+(has?'<img src="/vendor/coins/'+esc(k)+'.svg" alt="" loading="lazy" decoding="async">':'<b>'+esc(mkCoin(s).slice(0,3))+'</b>')+'</span>'};
const mkChk=d=>{const e={},m=d.market;if(!m||typeof m!=='object')return e;
 if(Array.isArray(m.symbols)){const A=m.symbols,seen=new Set();if(A.length<1)e['mk.count']='Minimal 1 pasar.';if(A.length>MKMAX)e['mk.count']='Maksimal '+MKMAX+' pasar.';
  A.forEach((x,i)=>{const s=String(x&&x.s||''),n=String(x&&x.n==null?'':x.n).trim();if(!MKQ.test(s))e['mk.'+i+'.s']='Simbol tidak valid.';else if(seen.has(s))e['mk.'+i+'.s']='Simbol dobel.';seen.add(s);if(!n)e['mk.'+i+'.n']='Wajib diisi.';else if(n.length>24)e['mk.'+i+'.n']='Maksimal 24 karakter.'})}
 if(m.interval!=null&&m.interval!==''&&!MKIV.some(t=>t[0]===m.interval))e['mk.iv']='Pilih salah satu timeframe.';return e};
const mkNorm=()=>{const m=O.data.market;if(!m||typeof m!=='object')return;if(Array.isArray(m.symbols))m.symbols.forEach(x=>{x.s=String(x.s||'').trim().toUpperCase();x.n=String(x.n==null?'':x.n).trim()})};
const vMarket=()=>{const D=O.data||{},A=mkEff(D),m=D.market||{},custom=Array.isArray(m.symbols)&&m.symbols.length,iv=MKIV.some(t=>t[0]===m.interval)?m.interval:'15m',have=new Set(A.map(x=>x.s));
 const rows=A.map((x,i)=>'<li class="o-rw"><div class="o-rh"><span class="o-rth">'+mkTh(x.s)+'</span><b>'+esc(mkCoin(x.s))+'</b><em>'+esc(mkPair(x.s))+'</em><div class="o-lka">'+
  '<button type="button" class="o-ib" data-act="mk-up" data-i="'+i+'" aria-label="Naik"'+(i===0?' disabled':'')+'>'+ic('back',16).replace('<svg','<svg style="transform:rotate(90deg)"')+'</button>'+
  '<button type="button" class="o-ib" data-act="mk-dn" data-i="'+i+'" aria-label="Turun"'+(i===A.length-1?' disabled':'')+'>'+ic('back',16).replace('<svg','<svg style="transform:rotate(-90deg)"')+'</button>'+
  '<button type="button" class="o-ib dng" data-act="mk-del" data-i="'+i+'" aria-label="Hapus">'+ic('x',16)+'</button></div></div>'+
  '<div class="o-rg"><label class="o-fl w"><span>Nama tampil <i>*</i></span><input class="o-in2" data-mk="'+i+'" type="text" value="'+esc(x.n)+'" maxlength="24" spellcheck="false" autocomplete="off"><small class="o-er" data-e="mk.'+i+'.n"></small><small class="o-er" data-e="mk.'+i+'.s"></small></label></div></li>').join('');
 const chips=MKPOP.filter(p=>!have.has(p[0]+'USDT')).slice(0,14).map(p=>'<button type="button" class="o-btn g sm mk-chip" data-act="mk-q" data-c="'+esc(p[0])+'" data-n="'+esc(p[1])+'">'+mkTh(p[0]+'USDT')+'<span>'+esc(p[0])+'</span></button>').join('');
 return head('Market','Daftar pasar crypto di Market Monitor (bawah grafik Hard Skill). Harga real-time dari Binance, gratis.')+
  '<div class="o-note">'+ic('eye',16)+'<span>'+(custom?'Daftar ini dipakai di situs setelah Publish.':'Belum diubah: situs memakai daftar bawaan di bawah. Ubah apa saja untuk mulai mengatur sendiri.')+' Setiap simbol dicek ke Binance sebelum ditambahkan.</span></div>'+
  '<section class="o-card"><h2>Pasar di watchlist <em class="o-cnt">'+A.length+' dari '+MKMAX+'</em></h2><small class="o-er o-ec" data-e="mk.count"></small><ul class="o-rws">'+rows+'</ul>'+
  '<div class="o-acts"><div class="o-upw mk-new"><input id="mkNew" class="o-in2" type="text" placeholder="Ketik koin, mis. SOL atau SOLUSDT" maxlength="20" spellcheck="false" autocapitalize="characters" autocomplete="off"><button type="button" class="o-btn g sm" data-act="mk-add"'+(A.length>=MKMAX?' disabled':'')+'>+ Cek dan tambah</button></div></div>'+
  (chips&&A.length<MKMAX?'<div class="mk-qh">Tambah cepat</div><div class="mk-chips">'+chips+'</div>':'')+
  (custom?'<div class="o-acts"><button type="button" class="o-btn g sm" data-act="mk-reset">Kembalikan daftar bawaan</button></div>':'')+'</section>'+
  '<section class="o-card"><h2>Timeframe awal</h2><label class="o-fl"><span>Chart pertama kali dibuka</span><select class="o-in2" data-mkiv="1">'+MKIV.map(t=>'<option value="'+t[0]+'"'+(t[0]===iv?' selected':'')+'>'+t[1]+'</option>').join('')+'</select><small class="o-h">Pengunjung tetap bisa menggantinya sendiri.</small><small class="o-er" data-e="mk.iv"></small></label></section>'};
const mkSet=t=>{const m=mkEnsure();if(t.dataset.mkiv!=null)m.interval=t.value;else{const x=m.symbols[+t.dataset.mk];if(x)x.n=t.value}pRefresh();touched()};
const mkAct=async(a,b)=>{
 if(a==='mk-add'||a==='mk-q'){
  const inp=root.querySelector('#mkNew');let s=a==='mk-q'?String(b.dataset.c||'')+'USDT':String((inp&&inp.value)||'').toUpperCase().replace(/[^A-Z0-9]/g,'');
  if(!s){toast('Ketik simbolnya dulu, mis. SOL atau SOLUSDT.','warn');return}
  if(!/(USDT|USDC|FDUSD)$/.test(s))s+='USDT';
  if(!MKQ.test(s)){toast('Simbol tidak valid. Pakai huruf dan angka saja, pasangan USDT, USDC, atau FDUSD.','err');return}
  const cur=mkEff(O.data||{});if(cur.length>=MKMAX){toast('Maksimal '+MKMAX+' pasar.','warn');return}
  if(cur.some(x=>x.s===s)){toast(mkPair(s)+' sudah ada di daftar.','warn');return}
  if(b)b.disabled=true;
  try{const r=await fetch('https://data-api.binance.vision/api/v3/ticker/24hr?symbol='+encodeURIComponent(s),{cache:'no-store'});
   if(r.status===400){toast('Binance tidak punya pasar '+mkPair(s)+'. Cek ejaannya, atau coba pasangan lain (USDC).','err');return}
   if(!r.ok)throw new Error('HTTP '+r.status);const j=await r.json();if(!j||j.symbol!==s)throw new Error('respons tidak sesuai')}
  catch(e){toast('Tidak bisa memeriksa ke Binance ('+((e&&e.message)||'koneksi')+'). Coba lagi sebentar.','err');return}
  finally{if(b)b.disabled=false}
  const coin=mkCoin(s),pop=MKPOP.find(p=>p[0]===coin),m=mkEnsure();if(m.symbols.some(x=>x.s===s))return;
  m.symbols.push({s,n:(a==='mk-q'&&b.dataset.n)||(pop&&pop[1])||coin});view(true);touched();toast(mkPair(s)+' ditambahkan. Tayang setelah Publish.','ok');
  const ni=root.querySelector('#mkNew');if(ni&&a==='mk-add')ni.focus();return}
 if(a==='mk-reset'){if(!await ask('Kembalikan daftar bawaan?','Daftar pasar buatan kamu dihapus dan situs memakai 7 pasar bawaan lagi.','Kembalikan',true))return;const m=O.data.market;if(m){delete m.symbols;if(!Object.keys(m).length)delete O.data.market}view(true);touched();return}
 const m=mkEnsure(),L=m.symbols,i=+b.dataset.i;
 if(a==='mk-del'){if(L.length<=1){toast('Minimal 1 pasar.','warn');return}L.splice(i,1)}
 else if(a==='mk-up'||a==='mk-dn'){const j=a==='mk-up'?i-1:i+1;if(j<0||j>=L.length)return;const t=L[i];L[i]=L[j];L[j]=t}
 view(true);touched()};const LL={ipd:{},rows:[],busy:false,err:'',miss:false,flt:'all',lim:100,more:false,t:0,sid:'',on:false,dev:null,geo:null,devP:null,geoP:null};
const LLT=()=>(CFG.supabase&&CFG.supabase.logTable)||'login_log';
const rid=()=>(self.crypto&&crypto.randomUUID)?crypto.randomUUID():Date.now().toString(36)+Math.random().toString(36).slice(2,12);
const llSid=()=>{if(LL.sid)return LL.sid;let s=LS.get('own-sid');if(!s){s=rid();LS.set('own-sid',s)}return LL.sid=s};
const llMiss=e=>{if(e&&(e.status===404||e.code==='42P01'||e.code==='PGRST205'||/login_log|schema cache|does not exist/i.test(e.message||''))){LL.miss=true;LL.err=''}else LL.err=(e&&e.message)||'Gagal memuat riwayat'};
const llReq=async(method,q,body,o,retry)=>{o=o||{};const sb=CFG.supabase,h={'apikey':sb.anonKey,'Content-Type':'application/json'};
 if(!o.anon){if(!O.sb||!O.sb.at)throw Object.assign(new Error('Belum masuk'),{status:401});h.Authorization='Bearer '+O.sb.at}
 if(o.prefer)h.Prefer=o.prefer;
 let r,j=null;
 try{r=await fetch(String(sb.url).replace(/\/+$/,'')+'/rest/v1/'+encodeURIComponent(o.table||LLT())+(q||''),{method,cache:'no-store',headers:h,body:body?JSON.stringify(body):undefined,keepalive:!!o.keep})}catch(e){throw new Error('Tidak bisa menghubungi server.')}
 try{j=await r.json()}catch(e){}
 if(r.status===401&&!o.anon&&!retry&&O.sb&&O.sb.rt){await sbRefresh(O.sb.rt);return llReq(method,q,body,o,true)}
 if(!r.ok){const e=new Error((j&&(j.message||j.hint))||('HTTP '+r.status));e.status=r.status;e.code=j&&j.code;throw e}
 return j};

const llUA=(ua,h)=>{const m=re=>{const x=ua.match(re);return x?x[1]:''};let b='Browser',v='',os='Tidak diketahui',ov='',type='Desktop/Laptop',model='';
 if(/Edg(?:e|A|iOS)?\//.test(ua)){b='Edge';v=m(/Edg(?:e|A|iOS)?\/([\d.]+)/)}
 else if(/OPR\/|Opera/.test(ua)){b='Opera';v=m(/(?:OPR|Opera)\/([\d.]+)/)}
 else if(/SamsungBrowser\//.test(ua)){b='Samsung Internet';v=m(/SamsungBrowser\/([\d.]+)/)}
 else if(/Firefox\/|FxiOS\//.test(ua)){b='Firefox';v=m(/(?:Firefox|FxiOS)\/([\d.]+)/)}
 else if(/CriOS\//.test(ua)){b='Chrome (iOS)';v=m(/CriOS\/([\d.]+)/)}
 else if(/Chrome\//.test(ua)){b=navigator.brave?'Brave':'Chrome';v=m(/Chrome\/([\d.]+)/)}
 else if(/Safari\//.test(ua)){b='Safari';v=m(/Version\/([\d.]+)/)}
 if(/; wv\)/.test(ua))b+=' (WebView)';
 if(/Windows NT/.test(ua)){os='Windows';const n=m(/Windows NT ([\d.]+)/);ov=({'10.0':'10/11','6.3':'8.1','6.2':'8','6.1':'7'})[n]||n;const pv=parseInt(h&&h.platformVersion,10);if(pv>=13)ov='11';else if(pv>0)ov='10'}
 else if(/Android/.test(ua)){os='Android';ov=m(/Android ([\d.]+)/);type=/Mobile/.test(ua)?'Ponsel':'Tablet';model=m(/Android [\d.]+; ([^;)]+?)(?: Build|\)|;)/);if(model==='K')model=''}
 else if(/iPhone|iPod/.test(ua)){os='iOS';ov=m(/OS ([\d_]+)/).replace(/_/g,'.');type='Ponsel';model='iPhone'}
 else if(/iPad/.test(ua)){os='iPadOS';ov=m(/OS ([\d_]+)/).replace(/_/g,'.');type='Tablet';model='iPad'}
 else if(/Mac OS X/.test(ua)){os='macOS';ov=m(/Mac OS X ([\d_.]+)/).replace(/_/g,'.');if((navigator.maxTouchPoints||0)>1){os='iPadOS';type='Tablet';model='iPad'}else if(h&&h.platformVersion)ov=h.platformVersion}
 else if(/CrOS/.test(ua))os='ChromeOS';
 else if(/Linux/.test(ua))os='Linux';
 if(h&&h.model)model=h.model;
 return {b,v,os,ov,type,model}};
const llDev=()=>LL.devP||(LL.devP=(async()=>{const n=navigator,ua=n.userAgent||'';let h={};
 try{if(n.userAgentData&&n.userAgentData.getHighEntropyValues)h=await n.userAgentData.getHighEntropyValues(['platformVersion','model','architecture','bitness'])||{}}catch(e){}
 const p=llUA(ua,h),c=n.connection||{},sc=screen||{};let did='';
 try{did=localStorage.getItem('own-did')||'';if(!did){did=rid();localStorage.setItem('own-did',did)}}catch(e){}
 let tz='';try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch(e){}
 const off=-new Date().getTimezoneOffset(),sg=off<0?'-':'+';
 return LL.dev={did,ua,browser:p.b,bv:p.v,os:p.os,ov:p.ov,type:p.type,model:p.model,
  arch:[h.architecture,h.bitness&&h.bitness+'-bit'].filter(Boolean).join(' '),plat:(n.userAgentData&&n.userAgentData.platform)||n.platform||'',
  lang:n.language||'',langs:(n.languages||[]).slice(0,6).join(', '),tz,tzo:'UTC'+sg+String(Math.floor(Math.abs(off)/60)).padStart(2,'0')+':'+String(Math.abs(off)%60).padStart(2,'0'),
  screen:(sc.width||0)+'x'+(sc.height||0),view:innerWidth+'x'+innerHeight,dpr:window.devicePixelRatio||1,depth:sc.colorDepth||0,
  cores:n.hardwareConcurrency||0,mem:n.deviceMemory||0,touch:n.maxTouchPoints||0,
  net:c.effectiveType?(c.effectiveType+(c.downlink?' / '+c.downlink+' Mbps':'')+(c.rtt?' / '+c.rtt+' ms':'')+(c.saveData?' / hemat data':'')):'',
  cookies:n.cookieEnabled?'aktif':'mati',dnt:n.doNotTrack||'',pdf:n.pdfViewerEnabled===false?'tidak':'',ref:document.referrer?new URL(document.referrer).origin:'',page:location.origin+location.pathname,
  dark:matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches?'gelap':'terang'}})());
const IPC=(()=>{try{return JSON.parse(localStorage.getItem('own-ipc')||'{}')}catch(e){return {}}})();
const ipSave=()=>{try{localStorage.setItem('own-ipc',JSON.stringify(IPC))}catch(e){}};
const ipj=async u=>{const ac=new AbortController(),t=setTimeout(()=>ac.abort(),5000);try{const r=await fetch(u,{signal:ac.signal,cache:'no-store'});return await r.json()}catch(e){return null}finally{clearTimeout(t)}};
const ipLook=async ip=>{const c=ip&&IPC[ip];if(c&&Date.now()-c.t<6048e5)return c.d;
 const [a,b]=await Promise.all([ipj('https://ipwho.is/'+(ip?encodeURIComponent(ip):'')),ipj('https://api.ipapi.is/'+(ip?'?q='+encodeURIComponent(ip):''))]),d={};
 if(a&&a.success!==false&&a.ip){const cn=a.connection||{};Object.assign(d,{ip:a.ip,country:a.country,cc:a.country_code,region:a.region,city:a.city,isp:cn.isp||cn.org,asn:cn.asn,tz:a.timezone&&a.timezone.id,lat:a.latitude,lon:a.longitude,type:a.type})}
 if(b&&b.ip&&!b.error){const l=b.location||{},co=b.company||{},as=b.asn||{};d.ip=d.ip||b.ip;d.country=d.country||l.country;d.cc=d.cc||l.country_code;d.region=d.region||l.state;d.city=d.city||l.city;d.tz=d.tz||l.timezone;if(d.lat==null&&l.latitude!=null){d.lat=l.latitude;d.lon=l.longitude}d.isp=d.isp||co.name||as.org;d.asn=d.asn||as.asn;d.vpn=!!b.is_vpn;d.proxy=!!b.is_proxy;d.tor=!!b.is_tor;d.dc=!!b.is_datacenter;d.net=co.type||'';d.vsvc=(b.vpn&&b.vpn.service)||''}
 if(d.ip&&(d.country||d.vpn!=null)){IPC[d.ip]={t:Date.now(),d};ipSave()}
 return d};
const llGeo=()=>LL.geoP||(LL.geoP=CFG.loginGeo===false?Promise.resolve(LL.geo={}):ipLook('').then(d=>LL.geo=d,()=>LL.geo={}));
const llMerge=r=>{const g=LL.ipd[r.ip];if(!g)return r;const o=Object.assign({},r);if(!(o.country&&o.country.length>2)&&g.country)o.country=g.country;o.city=o.city||g.city;o.region=o.region||g.region;o.isp=o.isp||g.isp;
 o.info=Object.assign({},g.asn?{geo_asn:g.asn}:{},g.tz?{geo_tz:g.tz}:{},g.lat!=null?{geo_lat:g.lat,geo_lon:g.lon}:{},g.type?{geo_type:g.type}:{},g.vpn!=null?{geo_vpn:g.vpn,geo_proxy:g.proxy,geo_tor:g.tor,geo_dc:g.dc,geo_net:g.net,geo_vsvc:g.vsvc}:{},r.info||{});return o};
const llEnrich=async()=>{const ips=[...new Set(LL.rows.map(r=>r.ip).filter(Boolean))].filter(ip=>!LL.ipd[ip]).slice(0,15);if(!ips.length)return;await Promise.all(ips.map(async ip=>{try{LL.ipd[ip]=await ipLook(ip)}catch(e){}}));llPaint()};
const llBody=async(status,method,reason)=>{const [d,g]=await Promise.all([llDev(),llGeo()]),info=Object.assign({},d);delete info.ua;delete info.did;
 Object.assign(info,{geo_ip:g.ip,geo_cc:g.cc,geo_asn:g.asn,geo_tz:g.tz,geo_lat:g.lat,geo_lon:g.lon,geo_type:g.type,geo_vpn:g.vpn,geo_proxy:g.proxy,geo_tor:g.tor,geo_dc:g.dc,geo_net:g.net,geo_vsvc:g.vsvc});if(reason)info.reason=reason;
 Object.keys(info).forEach(k=>{if(info[k]===undefined||info[k]===''||info[k]===0&&k!=='touch')delete info[k]});
 return {session_id:llSid(),status,event:status==='ok'?'login':'failed',method,browser:d.browser+(d.bv?' '+d.bv.split('.')[0]:''),os:d.os+(d.ov?' '+d.ov:''),device_type:d.type,device_model:d.model||null,device_id:d.did,ua:d.ua,
  country:g.country||null,region:g.region||null,city:g.city||null,isp:g.isp||null,info}};
const llStart=async method=>{if(!O.sb)return;LL.geoP=null;LL.sid='';LS.del('own-sid');
 try{const b=await llBody('ok',method);b.email=O.sb.email;await llReq('POST','',b,{prefer:'return=minimal'});LL.on=true;LL.t=0;LL.miss=false}catch(e){llMiss(e)}};
const llFail=async(email,why)=>{if(!sbOn())return;try{LL.geoP=null;const sid=rid(),b=await llBody('failed','Email + sandi',why);b.session_id=sid;b.email=String(email||'').trim().slice(0,120);await llReq('POST','',b,{anon:true,prefer:'return=minimal'})}catch(e){llMiss(e)}};
const llResume=async()=>{if(!O.sb)return;const sid=llSid();
 try{const r=await llReq('PATCH','?session_id=eq.'+encodeURIComponent(sid)+'&status=eq.ok&ended_at=is.null&select=id,revoked_at',{last_seen:new Date().toISOString()},{prefer:'return=representation'});
  if(Array.isArray(r)&&r.length){LL.on=true;LL.miss=false;if(r[0].revoked_at)lockNow('Sesi ini diakhiri dari perangkat lain.');return}
  await llStart('Sesi tersimpan (muat ulang)')}catch(e){llMiss(e)}};
const llWhy=t=>/diakhiri/i.test(t||'')?'revoked':/otomatis/i.test(t||'')?'idle':/ditolak|berakhir|kedaluwarsa/i.test(t||'')?'expired':'lock';
const llEnd=reason=>{if(!LL.on||!O.sb)return;LL.on=false;const sid=LL.sid;LL.sid='';LS.del('own-sid');
 llReq('PATCH','?session_id=eq.'+encodeURIComponent(sid)+'&ended_at=is.null',{ended_at:new Date().toISOString(),end_reason:reason},{prefer:'return=minimal',keep:true}).catch(()=>{})};
const llBeat=async()=>{if(!LL.on||!O.sb||O.view!=='shell')return;
 try{const r=await llReq('PATCH','?session_id=eq.'+encodeURIComponent(LL.sid)+'&status=eq.ok&select=revoked_at',{last_seen:new Date().toISOString()},{prefer:'return=representation'});
  if(Array.isArray(r)&&r[0]&&r[0].revoked_at){lockNow('Sesi ini diakhiri dari perangkat lain.');return}
  if(O.sec==='setelan'&&!root.querySelector('.o-modal'))llLoad(true)}catch(e){}};
const llLoad=async force=>{if(LL.busy||!O.sb)return;if(!force&&LL.t&&Date.now()-LL.t<15000)return;LL.busy=true;llPaint();
 try{const r=await llReq('GET','?select=*&order=created_at.desc&limit='+(LL.lim+1));LL.more=r.length>LL.lim;LL.rows=r.slice(0,LL.lim);LL.err='';LL.miss=false;LL.t=Date.now()}catch(e){llMiss(e)}
 if(!LL.err&&!LL.miss&&!LL.on&&O.sb&&!LL.boot){LL.boot=true;await llStart('Sesi berjalan (riwayat baru aktif)');if(LL.on){try{const r=await llReq('GET','?select=*&order=created_at.desc&limit='+(LL.lim+1));LL.more=r.length>LL.lim;LL.rows=r.slice(0,LL.lim)}catch(e){}}}
 LL.busy=false;llPaint();llEnrich()};
const llPaint=()=>{const b=root.querySelector('#llBox');if(b)b.innerHTML=llInner()};

const fdt=i=>i?new Date(i).toLocaleString('id-ID',{weekday:'short',day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit',second:'2-digit',timeZoneName:'short'}):'';
const fdur=ms=>{let s=Math.max(0,ms/1000);if(s<60)return Math.round(s)+' dtk';const m=s/60;if(m<60)return Math.round(m)+' mnt';const h=m/60;if(h<24)return Math.floor(h)+' j '+Math.round(m%60)+' mnt';return Math.floor(h/24)+' hr '+Math.round(h%24)+' j'};
const LLWHY={logout:'Keluar manual',lock:'Dikunci manual',idle:'Terkunci otomatis (tanpa aktivitas)',revoked:'Diakhiri dari perangkat lain',expired:'Sesi kedaluwarsa atau ditolak',global:'Keluar dari semua perangkat'};
const llAct_=r=>r.status==='ok'&&!r.ended_at&&!r.revoked_at&&Date.now()-new Date(r.last_seen||r.created_at)<240000;
const llIco=r=>r.status==='failed'?'alert':r.device_type==='Ponsel'?'phone':r.device_type==='Tablet'?'tablet':'laptop';
const llPlace=r=>[r.city,r.region,r.country].filter((x,i,a)=>x&&a.indexOf(x)===i).join(', ');
const llTitle=r=>(r.browser||'Browser tidak dikenal')+' · '+(r.os||'OS tidak dikenal');
const llKv=(rows)=>{const o=rows.filter(x=>x[1]!==undefined&&x[1]!==null&&x[1]!=='').map(x=>'<dt>'+esc(x[0])+'</dt><dd>'+esc(x[1])+'</dd>');return o.length?'<dl class="o-kv ll-kv">'+o.join('')+'</dl>':''};
const llSec=(t,body)=>body?'<div class="ll-sec"><h4>'+esc(t)+'</h4>'+body+'</div>':'';
const llDetail=(r,i)=>{const f=r.info||{},ls=r.last_seen||r.created_at,end=r.ended_at?new Date(r.ended_at):null,dMs=(end||new Date(ls))-new Date(r.created_at);
 const ipDiff=f.geo_ip&&r.ip&&f.geo_ip!==r.ip;
 return llSec('Waktu',llKv([['Login',fdt(r.created_at)],['Aktif terakhir',r.status==='ok'?fdt(ls):''],['Berakhir',end?fdt(r.ended_at):(r.status==='ok'?(llAct_(r)?'Masih aktif':'Tidak ada sinyal sejak aktif terakhir'):'')],['Alasan berakhir',end||r.revoked_at?(LLWHY[r.end_reason]||r.end_reason||LLWHY.revoked):''],['Diakhiri paksa',r.revoked_at?fdt(r.revoked_at):''],['Lama sesi',r.status==='ok'?fdur(dMs):'']]))+
 llSec('Jaringan dan lokasi',llKv([['Alamat IP (server)',r.ip],['Alamat IP (lookup)',ipDiff?f.geo_ip:''],['Rantai proxy',r.ip_chain&&r.ip_chain!==r.ip?r.ip_chain:''],['Lokasi',llPlace(r)],['Penyedia (ISP)',r.isp],['ASN',f.geo_asn?'AS'+f.geo_asn:''],['Jenis IP',f.geo_type],['Koordinat perkiraan',f.geo_lat!=null&&f.geo_lon!=null?(+f.geo_lat).toFixed(2)+', '+(+f.geo_lon).toFixed(2):''],['VPN / proxy',f.geo_vpn||f.geo_proxy||f.geo_tor?'Terdeteksi'+(f.geo_vsvc?' ('+f.geo_vsvc+')':'')+(f.geo_tor?' · Tor':''):(f.geo_vpn===false?'Tidak terdeteksi':'')],['Jenis jaringan',f.geo_dc?'Datacenter / hosting':f.geo_net],['Zona waktu IP',f.geo_tz],['Zona waktu perangkat',f.tz?f.tz+(f.tzo?' ('+f.tzo+')':''):''],['Koneksi',f.net]]))+
 llSec('Perangkat',llKv([['Jenis',r.device_type],['Model',r.device_model],['Sistem operasi',r.os],['Platform',f.plat],['Arsitektur',f.arch],['CPU (thread)',f.cores],['RAM perkiraan',f.mem?f.mem+' GB':''],['Layar',f.screen?f.screen+(f.dpr?' @'+f.dpr+'x':'')+(f.depth?' · '+f.depth+' bit':''):''],['Sentuh',f.touch!=null?(f.touch>0?'Ya ('+f.touch+' titik)':'Tidak'):''],['ID perangkat',r.device_id?r.device_id.slice(0,8)+'…':'']]))+
 llSec('Browser',llKv([['Browser',r.browser],['Bahasa',f.lang],['Daftar bahasa',f.langs],['Tema',f.dark],['Jendela',f.view],['Cookie',f.cookies],['Do Not Track',f.dnt],['Halaman',f.page],['Asal tautan',f.ref]]))+
 llSec('Sesi dan keamanan',llKv([['Metode',r.method],['Email',r.email],['Hasil',r.status==='ok'?'Berhasil':'Gagal'],['Alasan gagal',f.reason],['ID sesi',r.session_id?r.session_id.slice(0,8)+'…':''],['User-Agent browser',r.ua],['User-Agent server',f.server_ua&&f.server_ua!==r.ua?f.server_ua:'']]))};
const llBadges=(r,i,all)=>{const L=[];const cur=r.session_id===LL.sid&&r.status==='ok'&&!r.ended_at;
 if(cur)L.push('<em class="ll-b in">Perangkat ini</em>');else if(llAct_(r))L.push('<em class="ll-b ok">Aktif</em>');
 if(r.status==='failed')L.push('<em class="ll-b er">Gagal</em>');
 else{const e=all.slice(i+1).filter(x=>x.status==='ok');if(e.length){if(r.device_id&&!e.some(x=>x.device_id===r.device_id))L.push('<em class="ll-b wr">Perangkat baru</em>');if(r.ip&&!e.some(x=>x.ip===r.ip))L.push('<em class="ll-b wr">IP baru</em>')}}
 if(r.status==='ok'){const f=r.info||{};if(f.geo_vpn||f.geo_proxy||f.geo_tor)L.push('<em class="ll-b wr">VPN/Proxy</em>');else if(f.geo_dc)L.push('<em class="ll-b wr">Datacenter</em>')}
 if(r.revoked_at)L.push('<em class="ll-b er">Diakhiri paksa</em>');
 return L.join('')};
const llItem=(r,i,all)=>{const id=String(r.id),when=r.status==='failed'?'Percobaan gagal':(llAct_(r)?'Aktif sekarang':r.ended_at?'Selesai '+rel(r.ended_at):'Terakhir aktif '+rel(r.last_seen||r.created_at));
 return '<details class="ll-i'+(r.status==='failed'?' f':'')+'" data-ok="l'+esc(id)+'"'+(O.open['l'+id]?' open':'')+'><summary><span class="ll-ic">'+ic(llIco(r),18)+'</span><span class="ll-m"><b>'+esc(r.status==='failed'?(r.email||'Email tidak diisi'):llTitle(r))+'</b><small>'+esc([r.ip||'IP tidak terbaca',llPlace(r)].filter(Boolean).join(' · '))+'</small></span><span class="ll-r"><span class="ll-bs">'+llBadges(r,i,all)+'</span><small>'+esc(rel(r.created_at)||fdt(r.created_at))+' · '+esc(when)+'</small></span></summary><div class="ll-d">'+llDetail(r,i)+'</div></details>'};
const llCurrent=()=>{const d=LL.dev,g=LL.geo||{};if(!d)return '<p class="o-mut ll-load">Membaca info perangkat…</p>';
 return '<div class="ll-cur"><span class="ll-ic big">'+ic(d.type==='Ponsel'?'phone':d.type==='Tablet'?'tablet':'laptop',22)+'</span><div><b>'+esc(d.browser+(d.bv?' '+d.bv.split('.')[0]:'')+' · '+d.os+(d.ov?' '+d.ov:''))+'</b><small>'+esc([d.model,d.type,d.screen+' px',g.ip,[g.city,g.country].filter(Boolean).join(', '),g.isp,g.vpn||g.proxy||g.tor?'VPN/proxy terdeteksi':''].filter(Boolean).join(' · '))+'</small></div><em class="ll-b in">Perangkat ini</em></div>'};
const llSetup=()=>'<div class="ll-setup">'+ic('shield',22)+'<div><h3>Aktifkan riwayat login</h3><p>Tabel <code>login_log</code> belum ada di Supabase. Cukup sekali: buka <b>Supabase, SQL Editor, New query</b>, klik <b>Salin SQL</b>, tempel, lalu <b>Run</b>. Setelah itu klik Segarkan, dan setiap login berikutnya langsung tercatat lengkap dengan IP dan perangkat.</p><div class="o-acts"><button type="button" class="o-btn" data-act="ll-sql">'+ic('copy',16)+'Salin SQL</button><button type="button" class="o-btn g" data-act="ll-r">'+ic('refresh',16)+'Segarkan</button></div></div></div>';
const llInner=()=>{
 if(!O.sb)return '<div class="o-note">'+ic('shield',16)+'<span>Riwayat login hanya tercatat untuk sesi yang masuk lewat Supabase (email dan sandi).</span></div>';
 const R=LL.rows.map(llMerge),N=Date.now(),d30=N-30*864e5,ok=R.filter(r=>r.status==='ok'),fl=R.filter(r=>r.status==='failed'),act=R.filter(llAct_);
 const uniq=(A,k)=>new Set(A.map(x=>x[k]).filter(Boolean)).size;
 const st=(n,l,c)=>'<div class="ll-st'+(c?' '+c:'')+'"><b>'+n+'</b><span>'+l+'</span></div>';
 const F=LL.flt,list=R.map((r,i)=>({r,i})).filter(x=>F==='all'?true:F==='ok'?x.r.status==='ok':F==='failed'?x.r.status==='failed':llAct_(x.r));
 const chip=(v,t,n)=>'<button type="button" class="o-chip'+(F===v?' on':'')+'" data-act="ll-f" data-v="'+v+'">'+t+' <b>'+n+'</b></button>';
 let h='<div class="ll-cw"><h3 class="ll-h">Perangkat ini</h3>'+llCurrent()+'</div>';
 if(LL.miss)return h+llSetup();
 if(LL.err)h+='<div class="o-note er">'+ic('alert',16)+'<span>'+esc(LL.err)+'</span></div>';
 h+='<div class="ll-sts">'+st(act.length,'Sesi aktif',act.length>1?'wr':'ok')+st(ok.filter(r=>new Date(r.created_at)>d30).length,'Login 30 hari')+st(fl.filter(r=>new Date(r.created_at)>d30).length,'Gagal 30 hari',fl.some(r=>new Date(r.created_at)>d30)?'er':'')+st(uniq(ok,'device_id'),'Perangkat')+st(uniq(ok,'ip'),'Alamat IP')+'</div>';
 if(act.length){h+='<h3 class="ll-h">Sesi aktif ('+act.length+')</h3><div class="ll-act">'+act.map(r=>{const cur=r.session_id===LL.sid;return '<div class="ll-s"><span class="ll-ic big">'+ic(llIco(r),22)+'</span><div class="ll-sm"><b>'+esc(llTitle(r))+(cur?' <em class="ll-b in">Perangkat ini</em>':'')+'</b><small>'+esc([r.device_model,r.ip,llPlace(r),r.isp].filter(Boolean).join(' · '))+'</small><small>Login '+esc(fdt(r.created_at))+' · aktif '+esc(rel(r.last_seen))+' · '+esc(fdur(new Date(r.last_seen)-new Date(r.created_at)))+'</small></div>'+(cur?'':'<button type="button" class="o-btn dng sm" data-act="ll-kill" data-id="'+esc(r.id)+'">Akhiri sesi</button>')+'</div>'}).join('')+'</div>'}
 h+='<div class="ll-bar"><h3 class="ll-h">Riwayat login</h3><div class="ll-ch">'+chip('all','Semua',R.length)+chip('act','Aktif',act.length)+chip('ok','Berhasil',ok.length)+chip('failed','Gagal',fl.length)+'</div></div>';
 h+=LL.busy&&!R.length?'<p class="o-mut ll-load">Memuat riwayat…</p>':list.length?'<div class="ll-list">'+list.map(x=>llItem(x.r,x.i,R)).join('')+'</div>':'<div class="o-empty">'+ic('shield',26)+'<b>'+(R.length?'Tidak ada data untuk filter ini.':'Belum ada riwayat. Login berikutnya akan muncul di sini.')+'</b></div>';
 if(LL.more)h+='<div class="o-acts ll-mo"><button type="button" class="o-btn g" data-act="ll-more">Muat 100 lagi</button></div>';
 h+='<div class="o-acts ll-ft"><button type="button" class="o-btn g sm" data-act="ll-r"'+(LL.busy?' disabled':'')+'>'+ic('refresh',15)+(LL.busy?'Memuat…':'Segarkan')+'</button><button type="button" class="o-btn g sm" data-act="ll-json">'+ic('down',15)+'Unduh JSON</button><button type="button" class="o-btn g sm" data-act="ll-dlf">'+ic('trash',15)+'Hapus yang gagal</button><button type="button" class="o-btn g sm" data-act="ll-dlo">'+ic('trash',15)+'Bersihkan log login</button><button type="button" class="o-btn dng sm" data-act="ll-all">'+ic('out',15)+'Keluar dari semua perangkat</button></div>';
 h+='<p class="ll-fn">IP dicatat oleh server saat login, jadi tidak bisa dipalsukan dari browser. Lokasi dan ISP adalah perkiraan dari alamat IP. Sesi dianggap aktif kalau ada sinyal dalam 4 menit terakhir. Tombol Akhiri sesi bekerja saat perangkat itu memeriksa status (sekitar 1 menit sekali).</p>';
 return h};
const llBox=()=>card('Riwayat login','<div id="llBox" class="ll-box">'+llInner()+'</div>','ll-card');
const LLSQL=`create table if not exists public.login_log (
  id uuid primary key default gen_random_uuid(),
  session_id text not null,
  status text not null default 'ok' check (status in ('ok','failed')),
  event text not null default 'login',
  email text,
  method text,
  created_at timestamptz not null default now(),
  last_seen timestamptz not null default now(),
  ended_at timestamptz,
  end_reason text,
  revoked_at timestamptz,
  ip text,
  ip_chain text,
  country text,
  region text,
  city text,
  isp text,
  browser text,
  os text,
  device_type text,
  device_model text,
  device_id text,
  ua text,
  info jsonb not null default '{}'::jsonb
);

create index if not exists login_log_created_idx on public.login_log (created_at desc);
create index if not exists login_log_session_idx on public.login_log (session_id);

create or replace function public.login_log_is_owner() returns boolean
language sql stable set search_path = '' as $$
  select lower(coalesce(auth.jwt() ->> 'email', '')) = '__OWNER_EMAIL__'
$$;

create or replace function public.login_log_before_insert() returns trigger
language plpgsql security definer set search_path = public as $$
declare
  h jsonb;
  fwd text;
begin
  if new.status = 'failed' then
    if (select count(*) from public.login_log
        where status = 'failed' and created_at > now() - interval '1 minute') >= 10 then
      return null;
    end if;
  end if;

  begin
    h := nullif(current_setting('request.headers', true), '')::jsonb;
  exception when others then
    h := null;
  end;

  new.id := gen_random_uuid();
  new.created_at := now();
  new.last_seen := now();
  new.ended_at := null;
  new.revoked_at := null;
  new.end_reason := null;
  new.ip := null;
  new.ip_chain := null;
  new.info := coalesce(new.info, '{}'::jsonb);

  if h is not null then
    fwd := h ->> 'x-forwarded-for';
    new.ip := nullif(trim(coalesce(h ->> 'cf-connecting-ip', split_part(coalesce(fwd, ''), ',', 1))), '');
    new.ip_chain := left(fwd, 300);
    if new.country is null then
      new.country := h ->> 'cf-ipcountry';
    end if;
    new.info := new.info || jsonb_build_object('server_ua', left(h ->> 'user-agent', 400));
  end if;

  new.session_id := left(new.session_id, 80);
  new.email := left(new.email, 120);
  new.method := left(new.method, 80);
  new.ua := left(new.ua, 500);
  new.browser := left(new.browser, 60);
  new.os := left(new.os, 60);
  new.device_model := left(new.device_model, 80);
  new.device_id := left(new.device_id, 80);
  new.country := left(new.country, 80);
  new.region := left(new.region, 80);
  new.city := left(new.city, 80);
  new.isp := left(new.isp, 120);

  if pg_column_size(new.info) > 4000 then
    new.info := jsonb_build_object('truncated', true);
  end if;

  return new;
end $$;

drop trigger if exists login_log_bi on public.login_log;
create trigger login_log_bi before insert on public.login_log
  for each row execute function public.login_log_before_insert();

create or replace function public.login_log_after_insert() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if new.status = 'failed' then
    delete from public.login_log
    where status = 'failed'
      and id in (
        select id from public.login_log
        where status = 'failed'
        order by created_at desc
        offset 200
      );
  end if;
  return null;
end $$;

drop trigger if exists login_log_ai on public.login_log;
create trigger login_log_ai after insert on public.login_log
  for each row execute function public.login_log_after_insert();

revoke execute on function public.login_log_before_insert() from public, anon, authenticated;
revoke execute on function public.login_log_after_insert() from public, anon, authenticated;

alter table public.login_log enable row level security;

drop policy if exists login_log_insert_failed on public.login_log;
create policy login_log_insert_failed on public.login_log
  for insert to anon, authenticated
  with check (status = 'failed');

drop policy if exists login_log_insert_owner on public.login_log;
create policy login_log_insert_owner on public.login_log
  for insert to authenticated
  with check (public.login_log_is_owner());

drop policy if exists login_log_select_owner on public.login_log;
create policy login_log_select_owner on public.login_log
  for select to authenticated
  using (public.login_log_is_owner());

drop policy if exists login_log_update_owner on public.login_log;
create policy login_log_update_owner on public.login_log
  for update to authenticated
  using (public.login_log_is_owner())
  with check (public.login_log_is_owner());

drop policy if exists login_log_delete_owner on public.login_log;
create policy login_log_delete_owner on public.login_log
  for delete to authenticated
  using (public.login_log_is_owner());

revoke all on public.login_log from anon, authenticated;
grant insert on public.login_log to anon;
grant select, insert, update, delete on public.login_log to authenticated;
`;
const CHSQL=`create table if not exists public.change_log (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  email text,
  sections text[] not null default '{}',
  summary text
);

create index if not exists change_log_created_idx on public.change_log (created_at desc);

alter table public.change_log enable row level security;

drop policy if exists change_log_select_owner on public.change_log;
create policy change_log_select_owner on public.change_log
  for select to authenticated
  using (lower(coalesce(auth.jwt() ->> 'email', '')) = '__OWNER_EMAIL__');

drop policy if exists change_log_insert_owner on public.change_log;
create policy change_log_insert_owner on public.change_log
  for insert to authenticated
  with check (lower(coalesce(auth.jwt() ->> 'email', '')) = '__OWNER_EMAIL__');

drop policy if exists change_log_delete_owner on public.change_log;
create policy change_log_delete_owner on public.change_log
  for delete to authenticated
  using (lower(coalesce(auth.jwt() ->> 'email', '')) = '__OWNER_EMAIL__');

revoke all on public.change_log from anon, authenticated;
grant select, insert, delete on public.change_log to authenticated;

create or replace function public.change_log_trim() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  delete from public.change_log
  where id in (
    select id from public.change_log
    order by created_at desc
    offset 50
  );
  return null;
end $$;

revoke execute on function public.change_log_trim() from public, anon, authenticated;

drop trigger if exists change_log_trim_ai on public.change_log;
create trigger change_log_trim_ai after insert on public.change_log
  for each row execute function public.change_log_trim();
`;
const SECSQL=`create table if not exists public.__TABLE__ (
  id text primary key,
  data jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.__TABLE__ enable row level security;

drop policy if exists "baca publik" on public.__TABLE__;
create policy "baca publik" on public.__TABLE__
  for select to anon, authenticated
  using (true);

drop policy if exists "owner tulis" on public.__TABLE__;
create policy "owner tulis" on public.__TABLE__
  for insert to authenticated
  with check (lower(coalesce(auth.jwt() ->> 'email', '')) = '__OWNER_EMAIL__');

drop policy if exists "owner ubah" on public.__TABLE__;
create policy "owner ubah" on public.__TABLE__
  for update to authenticated
  using (lower(coalesce(auth.jwt() ->> 'email', '')) = '__OWNER_EMAIL__')
  with check (lower(coalesce(auth.jwt() ->> 'email', '')) = '__OWNER_EMAIL__');

revoke all on public.__TABLE__ from anon, authenticated;
grant select on public.__TABLE__ to anon;
grant select, insert, update on public.__TABLE__ to authenticated;

insert into storage.buckets (id, name, public, file_size_limit)
values ('__BUCKET__', '__BUCKET__', true, 20971520)
on conflict (id) do update set public = true, file_size_limit = 20971520;

drop policy if exists "__BUCKET__ owner baca" on storage.objects;
create policy "__BUCKET__ owner baca" on storage.objects
  for select to authenticated
  using (bucket_id = '__BUCKET__' and lower(coalesce(auth.jwt() ->> 'email', '')) = '__OWNER_EMAIL__');

drop policy if exists "__BUCKET__ owner tulis" on storage.objects;
create policy "__BUCKET__ owner tulis" on storage.objects
  for insert to authenticated
  with check (bucket_id = '__BUCKET__' and lower(coalesce(auth.jwt() ->> 'email', '')) = '__OWNER_EMAIL__');

drop policy if exists "__BUCKET__ owner ubah" on storage.objects;
create policy "__BUCKET__ owner ubah" on storage.objects
  for update to authenticated
  using (bucket_id = '__BUCKET__' and lower(coalesce(auth.jwt() ->> 'email', '')) = '__OWNER_EMAIL__')
  with check (bucket_id = '__BUCKET__' and lower(coalesce(auth.jwt() ->> 'email', '')) = '__OWNER_EMAIL__');

drop policy if exists "__BUCKET__ owner hapus" on storage.objects;
create policy "__BUCKET__ owner hapus" on storage.objects
  for delete to authenticated
  using (bucket_id = '__BUCKET__' and lower(coalesce(auth.jwt() ->> 'email', '')) = '__OWNER_EMAIL__');
`;
const CHT='change_log';
const CH={rows:null,miss:false,err:'',done:false};
const chInner=()=>{
 if(!sbOn()||!O.sb)return '<p class="o-mut">Riwayat tersedia setelah login Supabase.</p>';
 if(CH.miss)return '<div class="o-note">'+ic('alert',16)+'<span>Tabel <code>change_log</code> belum ada di Supabase. Klik <b>Salin SQL</b>, tempel di SQL Editor, lalu <b>Run</b>. Setelah itu setiap Publish tercatat di sini.</span></div><div class="o-acts"><button type="button" class="o-btn g sm" data-act="sq-copy" data-k="hist">'+ic('copy',15)+'Salin SQL</button><button type="button" class="o-btn g sm" data-act="ch-r">'+ic('refresh',15)+'Segarkan</button></div>';
 if(CH.err)return '<p class="o-mut">Riwayat gagal dimuat: '+esc(CH.err)+'</p><div class="o-acts"><button type="button" class="o-btn g sm" data-act="ch-r">'+ic('refresh',15)+'Coba lagi</button></div>';
 if(!CH.done)return '<p class="o-mut">Memuat riwayat...</p>';
 if(!CH.rows||!CH.rows.length)return '<p class="o-mut">Belum ada perubahan yang dipublish. Setiap kali kamu klik Publish, bagian yang diubah dicatat di sini.</p>';
 return '<ul class="o-hist">'+CH.rows.map(r=>{const S=Array.isArray(r.sections)?r.sections:[],n=S.length,d=new Date(r.created_at),full=isNaN(d)?'':d.toLocaleString('id-ID',{day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'});
  return '<li><span class="o-hd">'+ic('upload',15)+'</span><div class="o-hb"><b>'+(n===1?'Mengubah '+esc(S[0]):n?'Mengubah '+n+' bagian':'Publish perubahan')+'</b>'+(n>1?'<div>'+S.map(x=>'<span class="o-hc">'+esc(x)+'</span>').join('')+'</div>':'')+'<small>'+esc(full)+'</small></div><span class="o-ht">'+esc(rel(r.created_at))+'</span></li>'}).join('')+'</ul>'};
const chPaint=()=>{const b=root.querySelector('#chBox');if(b)b.innerHTML=chInner()};
const chLoad=async()=>{if(!sbOn()||!O.sb){chPaint();return}
 try{CH.rows=await llReq('GET','?select=id,created_at,sections&order=created_at.desc&limit=8',null,{table:CHT});CH.miss=false;CH.err=''}
 catch(e){CH.rows=null;CH.miss=e.status===404||e.code==='PGRST205'||e.code==='42P01'||/schema cache|does not exist/i.test((e&&e.message)||'');CH.err=CH.miss?'':((e&&e.message)||'error')}
 CH.done=true;chPaint()};
const chLog=L=>{if(!sbOn()||!O.sb)return;llReq('POST','',{email:O.sb.email,sections:L,summary:L.join(', ').slice(0,300)},{table:CHT,prefer:'return=minimal'}).then(()=>{if(O.sec==='ringkas')chLoad()}).catch(()=>{})};
const sqEm=()=>{const i=root.querySelector('#sqEm');return String(i?i.value:((O.sb&&O.sb.email)||'')).trim().toLowerCase()};
const sqOk=v=>/^[^\s'"@;\\]+@[^\s'"@;\\]+\.[^\s'"@;\\]+$/.test(v);
const sqFor=(k,em)=>{const e=sqOk(em)?em:'EMAIL_OWNER_DI_SINI';const t=k==='sec'?SECSQL:k==='log'?LLSQL:k==='hist'?CHSQL:SECSQL+'\n'+LLSQL+'\n'+CHSQL;return t.split('__OWNER_EMAIL__').join(e).split('__TABLE__').join(DBT()).split('__BUCKET__').join(STB())};
const sqCards=()=>{const em=String((O.sb&&O.sb.email)||'').trim().toLowerCase();
 const fold=(k,t,s)=>'<details class="o-card o-fold sq-f" data-ok="sq'+k+'"'+(O.open['sq'+k]?' open':'')+'><summary><b>'+t+'</b><span class="o-mut">'+s+'</span></summary><div class="o-rg"><pre class="sq-pre" data-sqp="'+k+'">'+esc(sqFor(k,em))+'</pre><div class="o-acts"><button type="button" class="o-btn" data-act="sq-copy" data-k="'+k+'">'+ic('copy',16)+'Salin SQL</button></div></div></details>';
 return card('SQL Supabase','<p class="o-mut sq-p">Pindah ke akun atau project Supabase baru? Isi email owner, buka salah satu bagian di bawah, salin, lalu tempel di Supabase SQL Editor (New query) dan klik Run.</p><label class="o-fl"><span>Email owner</span><input class="o-in2" id="sqEm" type="email" data-sq="1" value="'+esc(em)+'" autocomplete="off" spellcheck="false" placeholder="email-login-owner@gmail.com"></label><small class="o-er" id="sqErr"></small><div class="o-acts"><button type="button" class="o-btn g" data-act="sq-copy" data-k="all">'+ic('copy',16)+'Salin semua</button></div>')+fold('sec','SQL Keamanan','Tabel data, RLS, storage')+fold('log','SQL Login','Riwayat login, trigger, batas spam')+fold('hist','SQL Riwayat perubahan','Tabel catatan publish, maks 50')};
const sqPaint=()=>{const em=sqEm(),er=root.querySelector('#sqErr');if(er)er.textContent=!em||sqOk(em)?'':'Format email belum benar.';root.querySelectorAll('[data-sqp]').forEach(p=>{p.textContent=sqFor(p.dataset.sqp,em)})};
const sqAct=async(a,b)=>{if(a!=='sq-copy')return;const em=sqEm();if(!sqOk(em)){toast('Isi email owner yang benar dulu.','warn');const i=root.querySelector('#sqEm');if(i)i.focus();return}
 try{await navigator.clipboard.writeText(sqFor(b.dataset.k,em));toast('SQL disalin. Tempel di Supabase SQL Editor lalu Run.','ok')}catch(e){toast('Gagal menyalin ke clipboard. Izinkan akses clipboard di browser lalu coba lagi.','err')}};
const llAct=async(a,b)=>{
 if(a==='ll-f'){LL.flt=b.dataset.v;llPaint();return}
 if(a==='ll-r'){await llLoad(true);if(!LL.err&&!LL.miss)toast('Riwayat diperbarui','ok');return}
 if(a==='ll-more'){LL.lim+=100;await llLoad(true);return}
 if(a==='ll-sql'){const em=String((O.sb&&O.sb.email)||'').trim().toLowerCase().replace(/'/g,"''");try{await navigator.clipboard.writeText(LLSQL.split('__OWNER_EMAIL__').join(em));toast('SQL disalin. Tempel di Supabase SQL Editor lalu Run.','ok')}catch(e){toast('Gagal menyalin ke clipboard. Izinkan akses clipboard di browser lalu coba lagi.','err')}return}
 if(a==='ll-json'){const x=new Blob([JSON.stringify(LL.rows,null,2)],{type:'application/json'}),u=URL.createObjectURL(x),l=document.createElement('a');l.href=u;l.download='riwayat-login-'+new Date().toISOString().slice(0,10)+'.json';document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),2000);return}
 if(a==='ll-kill'){if(!await ask('Akhiri sesi ini?','Perangkat itu terkunci paling lambat sekitar 1 menit, saat dia memeriksa status. Kalau tabnya sudah ditutup, sesi hanya ditandai berakhir.','Akhiri',true))return;
  try{await llReq('PATCH','?id=eq.'+encodeURIComponent(b.dataset.id),{revoked_at:new Date().toISOString()},{prefer:'return=minimal'});toast('Sesi ditandai berakhir','ok');llLoad(true)}catch(e){toast('Gagal: '+e.message,'err')}return}
 if(a==='ll-dlf'){if(!await ask('Hapus riwayat gagal?','Semua catatan percobaan login yang gagal dihapus permanen.','Hapus',true))return;
  try{await llReq('DELETE','?status=eq.failed',null,{prefer:'return=minimal'});toast('Riwayat gagal dihapus','ok');llLoad(true)}catch(e){toast('Gagal: '+e.message,'err')}return}
 if(a==='ll-dlo'){if(!await ask('Bersihkan log login?','Semua riwayat login dan sesi dihapus permanen dari database, termasuk yang gagal. Hanya sesi yang sedang kamu pakai sekarang yang dibiarkan supaya tetap terlacak.','Bersihkan',true))return;
  try{await llReq('DELETE','?session_id=neq.'+encodeURIComponent(LL.sid),null,{prefer:'return=minimal'});toast('Log login dibersihkan','ok');llLoad(true)}catch(e){toast('Gagal: '+e.message,'err')}return}
 if(a==='ll-all'){if(!await ask('Keluar dari semua perangkat?','Semua sesi (termasuk ini) diakhiri dan token login di semua perangkat dicabut. Kamu perlu login lagi di sini.','Keluar semua',true))return;
  try{await llReq('PATCH','?status=eq.ok&revoked_at=is.null',{revoked_at:new Date().toISOString()},{prefer:'return=minimal'})}catch(e){}
  llEnd('global');try{await fetch(sbU('logout?scope=global'),{method:'POST',headers:sbH({'Authorization':'Bearer '+O.sb.at})})}catch(e){}
  lockNow('Keluar dari semua perangkat. Masuk lagi untuk melanjutkan.')}};

const VIEWS={ringkas:vRingkas,profil:vProfil,skill:vList('skills'),projects:vProjects,katalog:vCat,market:vMarket,galeri:vList('gallery'),musik:vList('music'),certs:vList('certs'),awards:vList('awards'),edu:vList('edu'),exp:vList('exp'),setelan:vSetelan,bahasa:vBahasa};

const saveChip=()=>{const c=root.querySelector('#oSave');if(!c)return;const d=dirty();c.className='o-chip'+(O.busy?'':(d?' warn':' ok'));c.innerHTML='<i></i>'+(O.busy?'Menyimpan...':d?'Ada perubahan':'Tersimpan');
 root.querySelectorAll('[data-act=discard]').forEach(b=>{b.disabled=!d||O.busy});
 root.querySelectorAll('[data-act=publish]').forEach(b=>{b.disabled=!d||O.busy;b.title='Publish (Ctrl S)'})};
const view=keep=>{const v=root.querySelector('#oView');if(!v)return;v.innerHTML=(VIEWS[O.sec]||vRingkas)();v.classList.remove('o-v');void v.offsetWidth;v.classList.add('o-v');const m=root.querySelector('#oMain');if(m&&!keep){m.scrollTop=0}pRefresh();saveChip();if(O.sec==='setelan'){llDev().then(()=>llGeo()).then(llPaint);llLoad()}if(O.sec==='ringkas')chLoad();
 document.title=secOf(O.sec).t+' · Owner | '+document.title.replace(/^.*?·\s*Owner\s*\|\s*/,'').replace(/^.*\|\s*/,'')};
const render=()=>{if(O.view==='sblogin'){root.innerHTML=vSbLogin();const t=root.querySelector('#sbEm');if(t&&isOpen)setTimeout(()=>t.focus(),60)}else if(O.view==='loading')root.innerHTML=vLoading();else{root.innerHTML=vShell();view()}};

const palette=()=>{if(O.view!=='shell'||root.querySelector('.o-pal'))return;
 const items=SEC.map(s=>({t:s.t,k:'Buka',i:s.i,run:()=>{RT.go('/owner/'+s.id)}})).concat([{t:'Publish perubahan',k:'Perintah',i:'upload',run:publish},{t:'Muat ulang data dari database',k:'Perintah',i:'refresh',run:reload},{t:'Kunci sekarang',k:'Perintah',i:'lock',run:()=>lockNow('')},{t:'Buka situs',k:'Perintah',i:'ext',run:exit},{t:'Keluar',k:'Perintah',i:'out',run:logout}]);
 const d=document.createElement('div');d.className='o-modal o-pal';d.innerHTML='<div class="o-pbox" role="dialog" aria-modal="true" aria-label="Cari perintah"><div class="o-pin">'+ic('search',18)+'<input type="text" placeholder="Cari bagian atau perintah..." aria-label="Cari" autocomplete="off" spellcheck="false"></div><ul class="o-pl"></ul></div>';
 const inp=d.querySelector('input'),ul=d.querySelector('ul');let sel=0,cur=items;
 const draw=()=>{ul.innerHTML=cur.length?cur.map((x,i)=>'<li data-i="'+i+'" class="'+(i===sel?'on':'')+'">'+ic(x.i,16)+'<span>'+esc(x.t)+'</span><em>'+x.k+'</em></li>').join(''):'<li class="o-mut">Tidak ada hasil</li>'};
 const fin=run=>{d.classList.remove('in');setTimeout(()=>d.remove(),200);document.removeEventListener('keydown',kd,true);if(run)run()};
 const kd=e=>{if(e.key==='Escape'){e.stopPropagation();fin()}else if(e.key==='ArrowDown'){e.preventDefault();sel=(sel+1)%Math.max(1,cur.length);draw()}else if(e.key==='ArrowUp'){e.preventDefault();sel=(sel-1+cur.length)%Math.max(1,cur.length);draw()}else if(e.key==='Enter'&&cur[sel]){e.preventDefault();fin(cur[sel].run)}};
 inp.addEventListener('input',()=>{const q=inp.value.trim().toLowerCase();cur=items.filter(x=>x.t.toLowerCase().includes(q));sel=0;draw()});
 ul.addEventListener('click',e=>{const li=e.target.closest('li[data-i]');if(li)fin(cur[+li.dataset.i].run)});d.addEventListener('click',e=>{if(e.target===d)fin()});
 document.addEventListener('keydown',kd,true);root.appendChild(d);draw();requestAnimationFrame(()=>{d.classList.add('in');inp.focus()})};

const reload=async()=>{if(dirty()&&!await ask('Muat ulang data?','Perubahan yang belum disimpan akan dibuang.','Muat ulang',true))return;clearDraft();O.data=null;O.view='loading';render();try{await loadData();O.view='shell';render();toast('Data dimuat ulang dari database','ok')}catch(e){if(e.status===401){lockNow('Sesi ditolak server. Masuk lagi.');return}O.view='shell';render();toast('Gagal memuat: '+e.message,'err')}};
const logout=async()=>{if(dirty()&&!await ask('Keluar sekarang?','Ada perubahan yang belum disimpan dan akan hilang.','Keluar',true))return;clearDraft();llEnd('logout');O.tok='';O.data=null;O.orig='';sbOut();O.msg='';O.view='sblogin';render();toast('Kamu sudah keluar')};
const parse=()=>{const m=location.pathname.match(/^\/owner(?:\/([a-z]+))?\/?$/);return m?{sec:SEC.some(s=>s.id===m[1])?m[1]:'ringkas'}:null};
const route=()=>{const r=parse();if(!r){close();return}open();O.sec=r.sec;navOpen=false;
 if(O.view==='shell'){const wrap=root.querySelector('.o-shell');wrap&&wrap.classList.remove('nav-open');root.querySelectorAll('.o-it').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='/owner/'+O.sec));const c=root.querySelector('.o-crumb b');if(c)c.textContent=secOf(O.sec).t;view()}
 else if(O.view==='sblogin'||O.view==='login'){
  if(!sbOn()){O.view='sblogin';O.msg='Supabase belum dikonfigurasi di owner-config.js.';render()}
  else if(O.sb){if(!O.tok)startSb()}
  else{const r0=rtRead();
   if(r0&&!O.locked){O.persist=true;O.view='loading';render();sbRefresh(r0.rt).then(()=>{llResume();startSb()}).catch(ex=>{const off=/menghubungi server/i.test((ex&&ex.message)||'');if(!off)rtClear();O.persist=false;O.view='sblogin';O.msg=off?'Tidak bisa menghubungi server. Coba lagi saat online.':'Sesi berakhir. Masuk lagi.';render()})}
   else{O.view='sblogin';render()}}}};

const sbSync=()=>{addEventListener('storage',e=>{
 if(e.storageArea!==localStorage||e.key!==SBK)return;
 if(!e.newValue){if(O.tok&&O.persist){O.tok='';O.sb=null;O.persist=false;O.locked=true;O.msg='Kamu keluar dari tab atau perangkat lain.';O.view='sblogin';render()}return}
 if(isOpen&&!O.tok&&O.view!=='loading'&&!O.sb){O.locked=false;route()}})};

const bind=()=>{
 root.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act;
  if(a==='exit')exit();else if(a==='lock')lockNow('Terkunci. Masuk lagi untuk melanjutkan.');else if(a==='logout')logout();else if(a==='reload')reload();else if(a==='trans')transNow();else if(a==='lang')setLang(b.dataset.c);else if(a==='cmd')palette();else if(a==='publish')publish();else if(a==='discard')discard();
  else if(a==='up')doUp(b);else if(a==='gal-multi')galMulti(b);else if(a==='mus-multi')musMulti(b);
  else if(a.indexOf('mk-')===0)mkAct(a,b);
   else if(a==='it-add'){const sk=b.dataset.sec,sc=SCH[sk],A=O.data[sk]||(O.data[sk]=[]);if(A.length>=sc.max){toast('Maksimal '+sc.max+' item.','warn');return}A.push(sc.blank());if(sk==='catalog'){CATUI.q='';CATUI.cat='';O.open['c'+(A.length-1)]=true}view(true);touched();if(sk==='catalog'){const d=root.querySelector('details[data-ok="c'+(A.length-1)+'"]');if(d){d.scrollIntoView({block:'center',behavior:'smooth'});const i=d.querySelector('input[data-s]');if(i){i.focus();i.select()}}return}const r=root.querySelectorAll('.o-rw');const f=r.length&&r[r.length-1];if(f){f.scrollIntoView({block:'center',behavior:'smooth'});const i=f.querySelector('input');if(i&&i.type!=='color'){i.focus();i.select()}}}
  else if(a==='it-del'){lkClose();lkSgClose();const sk=b.dataset.sec,i=+b.dataset.i;if(sk==='catalog'){const x=O.data.catalog[i];if(!x)return;ask('Hapus item?','"'+rowTitle('catalog',x)+'" dihapus dari draft. Baru hilang dari situs setelah Publish.','Hapus',true).then(ok=>{if(!ok)return;O.data.catalog.splice(i,1);cOpenMap(j=>j===i?null:(j>i?j-1:j));view(true);touched()})}else{O.data[sk].splice(i,1);view(true);touched()}}
   else if(a==='cat-f'){CATUI.cat=b.dataset.v||'';catApply()}
   else if(a==='cat-all'){const op=b.dataset.v==='1';root.querySelectorAll('#oCatL .o-cr').forEach(d=>{if(!d.parentElement.hidden)d.open=op})}
  else if(a==='it-up'||a==='it-dn'){lkClose();lkSgClose();const L=O.data[b.dataset.sec],i=+b.dataset.i,j=a==='it-up'?i-1:i+1;if(j<0||j>=L.length)return;const t=L[i];L[i]=L[j];L[j]=t;if(b.dataset.sec==='catalog')cOpenMap(k=>k===i?j:(k===j?i:k));view(true);touched()}
  else if(a==='lk-add'){const D=O.data,L=D.links||(D.links=[]);if(L.length>=LKMAX){toast('Maksimal '+LKMAX+' link.','warn');return}L.push({n:'Link baru',h:'@username',u:'#',i:''});view(true);touched();const r=root.querySelectorAll('.o-lkb');const f=r.length&&r[r.length-1];if(f){f.scrollIntoView({block:'center',behavior:'smooth'});lkOpen(f)}}
  else if(a==='lk-del'){lkClose();O.data.links.splice(+b.dataset.i,1);view(true);touched()}
  else if(a==='lk-ic')lkOpen(b);
  else if(a==='lk-pk'||a==='lk-auto'||a==='lk-sg')lkPick(b);
  else if(a==='lk-up'||a==='lk-dn'){lkClose();const L=O.data.links,i=+b.dataset.i,j=a==='lk-up'?i-1:i+1;if(j<0||j>=L.length)return;const t=L[i];L[i]=L[j];L[j]=t;view(true);touched()}
  else if(/^(pj|pr)-/.test(a)||a==='pp-gal')ppAct(a,b,e);
  else if(a==='ic-pick')icPick(b);
  else if(a.indexOf('sq-')===0)sqAct(a,b);
  else if(a==='ch-r')chLoad();
  else if(a.indexOf('ll-')===0)llAct(a,b);
  else if(a==='menu'){navOpen=!navOpen;const w=root.querySelector('.o-shell');w&&w.classList.toggle('nav-open',navOpen)}
  else if(a==='nav'){navOpen=false}
  else if(a==='peek-sb'){const i=root.querySelector('#sbPw');if(i){i.type=i.type==='password'?'text':'password'}}
  });
 root.addEventListener('submit',async e=>{if(e.target.id!=='sbForm')return;e.preventDefault();const btn=root.querySelector('#sbGo'),err=root.querySelector('#sbErr');err.textContent='';btn.disabled=true;btn.textContent='Memeriksa...';
  try{const em=root.querySelector('#sbEm').value;await sbLogin(em,root.querySelector('#sbPw').value,root.querySelector('#sbRem').checked);LL.p=llStart('Email + sandi');await startSb()}catch(ex){llFail(root.querySelector('#sbEm')&&root.querySelector('#sbEm').value,ex.message);err.textContent=ex.message;btn.disabled=false;btn.textContent='Masuk'}});
 root.addEventListener('input',e=>{const t=e.target;if(t&&t.dataset){if(t.dataset.sq!=null)sqPaint();else if(t.dataset.lsq!=null)lkFilter(t);else if(t.dataset.gp)gpSet(t);else if(t.dataset.f||t.dataset.l||t.dataset.s)pSet(t);else if(t.dataset.pp!=null)ppSet(t);else if(t.dataset.cm!=null)cmSet(t);else if(t.dataset.cq!=null){CATUI.q=t.value;catApply()}else if(t.dataset.mk!=null||t.dataset.mkiv!=null)mkSet(t)}});
 root.addEventListener('error',e=>{const t=e.target,f=t&&t.tagName==='IMG'&&t.closest('figure[data-pv]');if(f)f.classList.add('miss');const r=t&&t.tagName==='IMG'&&t.closest('.o-rth');if(r){const h=t.parentElement;h.classList.add('miss');h.innerHTML='<b>!</b>';h.title='File gambar tidak ditemukan'}},true);
 root.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target&&e.target.id==='mkNew'){e.preventDefault();const b=root.querySelector('[data-act="mk-add"]');if(b&&!b.disabled)mkAct('mk-add',b)}});
  addEventListener('routechange',route);
 root.addEventListener('toggle',e=>{const d=e.target;if(d&&d.dataset&&d.dataset.ok)O.open[d.dataset.ok]=d.open},true);
 document.addEventListener('keydown',e=>{if(!isOpen)return;if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();e.stopPropagation();palette()}else if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='s'){e.preventDefault();e.stopPropagation();publish()}else if(e.key==='Escape'&&navOpen&&!root.querySelector('.o-modal')){navOpen=false;const w=root.querySelector('.o-shell');w&&w.classList.remove('nav-open')}},true);
 addEventListener('beforeunload',e=>{if(dirty()){e.preventDefault();e.returnValue=''}})};

const init=()=>{SS.del('own-tok');try{const u=JSON.parse(SS.get('own-ups')||'[]');if(Array.isArray(u))O.ups=u.filter(p=>typeof p==='string')}catch(e){}build();bind();lkBind();startIdle();sbSync();setInterval(llBeat,60000);window.OWNX={isOpen:()=>isOpen,exit,open:()=>{RT.go('/owner')}};if(parse())route()};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
