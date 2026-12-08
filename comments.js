/* Komentar live (Firebase Realtime Database lewat REST + Server-Sent Events, tanpa SDK).
   Data: /comments/<pushId> = {n: nama, t: isi, d: waktu server (ms)}.
   Aturan keamanan database diatur di Firebase Console (Realtime Database, Rules): komentar hanya bisa dibuat, tidak bisa diedit atau dihapus publik.
   Alamat database bisa diganti lewat window.CMT_DB sebelum file ini dimuat. */
(function(){
'use strict';
const DB=String(window.CMT_DB||'https://portofolio-6e1e6-default-rtdb.asia-southeast1.firebasedatabase.app').replace(/\/+$/,'');
const LIMIT=50,COOL=15000,MAXN=40,MAXT=400;
const $=s=>document.querySelector(s),form=$('#kf'),list=$('#cl'),cnt=$('#kc'),dot=$('#kl'),msg=$('#kmsg');
if(!form||!list)return;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LS={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}},del(k){try{localStorage.removeItem(k)}catch(e){}}};
LS.del('cmt'); /* komentar demo lama di browser dihapus, sekarang semuanya dari database */
const ago=t=>{t=+t;if(!t)return '';const m=Math.max(0,(Date.now()-t)/6e4);return m<1?'baru saja':m<60?Math.floor(m)+'m ago':m<1440?Math.floor(m/60)+'h ago':Math.floor(m/1440)+'d ago'};
const ST={on:['','LIVE','Terhubung. Komentar baru muncul langsung.'],wait:[' wait','Menghubungkan','Sedang menghubungkan ke database...'],off:[' off','Offline','Tidak terhubung. Mencoba lagi otomatis.']};
const setSt=k=>{if(!dot)return;const s=ST[k];dot.className='lv'+s[0];dot.title=s[2];const b=dot.querySelector('b');if(b)b.textContent=s[1]};
let M={},known=new Set(),fresh=new Set(),loaded=false,err='';
const valid=c=>c&&typeof c==='object'&&typeof c.n==='string'&&typeof c.t==='string';
const add=(k,c)=>{if(loaded&&!known.has(k))fresh.add(k);known.add(k);M[k]={n:c.n,t:c.t,d:c.d}};
const trim=()=>{const ks=Object.keys(M).sort();ks.slice(0,Math.max(0,ks.length-LIMIT)).forEach(k=>delete M[k])};
const render=()=>{const top=list.scrollTop,ks=Object.keys(M).sort().reverse();cnt.textContent='('+ks.length+')';
 list.innerHTML=ks.length?ks.map(k=>{const c=M[k],nm=c.n.trim()||'Anonim';return '<div class="cm'+(fresh.has(k)?' new':'')+'"><i>'+esc(nm.charAt(0).toUpperCase())+'</i><div style="flex:1;min-width:0"><b>'+esc(nm)+'</b><small data-d="'+(+c.d||0)+'">'+ago(c.d)+'</small><div style="font-size:.88rem;overflow-wrap:anywhere;white-space:pre-wrap">'+esc(c.t)+'</div></div></div>'}).join(''):
  '<div class="cm0">'+(err?esc(err):loaded?'Belum ada komentar. Jadilah yang pertama!':'Memuat komentar...')+'</div>';
 fresh.clear();list.scrollTop=top};
const setAt=(path,data)=>{const p=String(path||'/').split('/').filter(Boolean);
 if(!p.length){M={};if(data&&typeof data==='object')Object.keys(data).forEach(k=>{if(valid(data[k]))add(k,data[k])});loaded=true;err=''}
 else if(p.length===1){if(data==null)delete M[p[0]];else if(valid(data))add(p[0],data)}
 else{const c=M[p[0]];if(c){if(data==null)delete c[p[1]];else c[p[1]]=data;if(!valid(c))delete M[p[0]]}}};
const onEv=patch=>e=>{try{const m=JSON.parse(e.data);if(patch&&m.data&&typeof m.data==='object'){const base=m.path==='/'?'':String(m.path||'');Object.keys(m.data).forEach(k=>setAt(base+'/'+k,m.data[k]))}else setAt(m.path,m.data);trim();render()}catch(x){}};
let es=null,retryT=0,tries=0;
const url=DB+'/comments.json?orderBy='+encodeURIComponent('"$key"')+'&limitToLast='+LIMIT;
const connect=()=>{clearTimeout(retryT);if(es){es.close();es=null}
 if(!window.EventSource){setSt('off');err='Browser ini belum mendukung komentar live.';render();return}
 setSt('wait');es=new EventSource(url);
 es.addEventListener('open',()=>{tries=0;setSt('on')});
 es.addEventListener('put',onEv(false));es.addEventListener('patch',onEv(true));
 es.addEventListener('cancel',()=>{es.close();es=null;setSt('off');err='Komentar tidak bisa dimuat. Cek aturan (rules) database.';M={};render()});
 es.addEventListener('error',()=>{if(!es)return;if(es.readyState===2){es.close();es=null;setSt('off');tries++;retryT=setTimeout(connect,Math.min(30000,2000*Math.pow(2,tries)))}else setSt(navigator.onLine===false?'off':'wait')})};
addEventListener('online',()=>{if(!es)connect()});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!es)connect()});
setInterval(()=>{list.querySelectorAll('small[data-d]').forEach(s=>{s.textContent=ago(s.dataset.d)})},30000);
const nm=$('#n2'),tx=$('#k2');if(nm){const s=LS.get('cmt-name');if(s&&!nm.value)nm.value=s.slice(0,MAXN)}
form.addEventListener('submit',async e=>{e.preventDefault();e.stopImmediatePropagation();
 const say=t=>{if(msg)msg.textContent=t},btn=form.querySelector('button[type=submit]'),hp=$('#kweb');
 if(hp&&hp.value){form.reset();return}
 const n=nm.value.trim().replace(/\s+/g,' ').slice(0,MAXN),t=tx.value.trim().slice(0,MAXT);
 if(!n||!t){say('Isi nama dan komentar dulu ya.');return}
 const wait=COOL-(Date.now()-(+LS.get('cmt-last')||0));if(wait>0){say('Tunggu '+Math.ceil(wait/1000)+' detik sebelum kirim komentar lagi.');return}
 btn.disabled=true;say('Mengirim...');
 try{const r=await fetch(DB+'/comments.json',{method:'POST',body:JSON.stringify({n,t,d:{'.sv':'timestamp'}})});
  if(!r.ok){say(r.status===401||r.status===403?'Komentar ditolak server. Cek aturan (rules) database.':'Gagal mengirim (kode '+r.status+'). Coba lagi.');return}
  const j=await r.json().catch(()=>null);LS.set('cmt-last',String(Date.now()));LS.set('cmt-name',n);tx.value='';say('Komentar terkirim.');
  if(j&&j.name&&!M[j.name]){loaded=true;add(j.name,{n,t,d:Date.now()});trim();render()}}
 catch(x){say('Gagal mengirim. Cek koneksi internet lalu coba lagi.')}
 finally{btn.disabled=false}},true);
render();connect();
})();
