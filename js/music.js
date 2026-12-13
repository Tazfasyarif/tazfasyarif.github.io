(function(){
const MUSIC={tracks:[
 {t:'Judul Lagu 1',a:'Nama Artis',src:'',cover:'',d:215},
 {t:'Judul Lagu 2',a:'Nama Artis',src:'',cover:'',d:198},
 {t:'Judul Lagu 3',a:'Nama Artis',src:'',cover:'',d:244},
 {t:'Judul Lagu 4',a:'Nama Artis',src:'',cover:'',d:187},
 {t:'Judul Lagu 5',a:'Nama Artis',src:'',cover:'',d:232}]};
const root=document.getElementById('music');if(!root)return;
const TR0=window.SITE&&Array.isArray(window.SITE.music)&&window.SITE.music.length?window.SITE.music:MUSIC.tracks,TR1=TR0.filter(t=>t&&String(t.src||'').trim()),TR=TR1.length?TR1:TR0,esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const IOS=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const S=(d,x)=>'<svg viewBox="0 0 24 24" '+(x||'fill="currentColor"')+' aria-hidden="true">'+d+'</svg>',ST='fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
const NOTE=S('<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',ST);
const I={play:S('<path d="M7 4.5v15a1 1 0 0 0 1.5.9l12-7.5a1 1 0 0 0 0-1.8l-12-7.5A1 1 0 0 0 7 4.5z"/>'),pause:S('<rect x="5.5" y="4" width="4.5" height="16" rx="1.4"/><rect x="14" y="4" width="4.5" height="16" rx="1.4"/>'),
prev:S('<path d="M19 5.2v13.6a.8.8 0 0 1-1.2.7L8 13.3a1.5 1.5 0 0 1 0-2.6l9.8-6.2a.8.8 0 0 1 1.2.7z"/><rect x="4" y="4.5" width="2.6" height="15" rx="1.2"/>'),
next:S('<path d="M5 5.2v13.6a.8.8 0 0 0 1.2.7L16 13.3a1.5 1.5 0 0 0 0-2.6L6.2 4.5A.8.8 0 0 0 5 5.2z"/><rect x="17.4" y="4.5" width="2.6" height="15" rx="1.2"/>'),
shuf:S('<path d="M16 3h5v5M4 20L21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>',ST),rep:S('<path d="M17 2l4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 0 1-3 3H3"/>',ST),
vol:S('<path d="M11 5L6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/>',ST),mute:S('<path d="M11 5L6 9H2v6h4l5 4z"/><path d="M22 9l-6 6M16 9l6 6"/>',ST)};
const cov=t=>t.cover?'<img src="'+esc(t.cover)+'" alt="" loading="lazy" decoding="async">':'';
const fm=s=>{s=Math.max(0,Math.floor(s||0));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
root.classList.add('mp');if(IOS)root.classList.add('mp-ios');
root.innerHTML='<div class="mp-head"><h3>Music</h3><span>Playlist pilihan</span></div><div class="mp-card"><div class="mp-now">'+
'<div class="mp-art" id="mpArt"></div><div class="mp-meta"><div class="mp-ti" id="mpT"></div><div class="mp-ar" id="mpA"></div></div>'+
'<input class="mp-seek" id="mpS" type="range" min="0" max="1000" value="0" aria-label="Posisi lagu"><div class="mp-times"><span id="mpC">0:00</span><span id="mpR">-0:00</span></div>'+
'<div class="mp-ctl"><button class="mp-b mp-sm" id="mpSh" aria-label="Acak" aria-pressed="false">'+I.shuf+'</button><button class="mp-b" id="mpPv" aria-label="Sebelumnya">'+I.prev+'</button>'+
'<button class="mp-b mp-pp" id="mpPp" aria-label="Putar"><span class="mp-i1">'+I.play+'</span><span class="mp-i2">'+I.pause+'</span></button>'+
'<button class="mp-b" id="mpNx" aria-label="Berikutnya">'+I.next+'</button><button class="mp-b mp-sm" id="mpRp" aria-label="Ulangi">'+I.rep+'<b></b></button></div>'+
'<div class="mp-vol"><button class="mp-b" id="mpMu" aria-label="Bisukan">'+I.vol+'</button><input class="mp-vr" id="mpV" type="range" min="0" max="100" value="80" aria-label="Volume"></div></div>'+
'<div class="mp-list"><div class="mp-lh">Playlist <em>'+TR.length+' lagu</em></div><ol class="mp-ol" id="mpL">'+TR.map((t,i)=>'<li><button class="mp-row" data-i="'+i+'"><span class="mp-n"><span class="mp-no">'+(i+1)+'</span><span class="mp-eq"><i></i><i></i><i></i></span></span><span class="mp-th">'+(t.cover?cov(t):NOTE)+'</span><span class="mp-rt"><b>'+esc(t.t)+'</b><small>'+esc(t.a)+'</small></span><span class="mp-du">'+fm(t.d)+'</span></button></li>').join('')+'</ol></div></div>';
const $=id=>document.getElementById(id),au=new Audio();au.preload='none';
const el={art:$('mpArt'),t:$('mpT'),a:$('mpA'),s:$('mpS'),c:$('mpC'),r:$('mpR'),pp:$('mpPp'),sh:$('mpSh'),rp:$('mpRp'),mu:$('mpMu'),v:$('mpV')};
const rows=[...root.querySelectorAll('.mp-row')],pp=(x,p)=>x.style.setProperty('--p',p+'%');
let i=0,playing=false,shuf=false,rep=0,pos=0,last=0,raf=0,vol=0.8,muted=false;
try{const v=localStorage.getItem('mp-vol');if(v!==null)vol=Math.min(1,Math.max(0,+v))}catch(e){}
const tr=()=>TR[i],real=()=>!!tr().src,dur=()=>real()&&isFinite(au.duration)?au.duration:(tr().d||0),now=()=>real()?au.currentTime:pos;
const ui=()=>{const d=dur(),c=now(),p=d?Math.min(1,c/d)*100:0;el.s.value=p*10;pp(el.s,p);el.c.textContent=fm(c);el.r.textContent='-'+fm(d-c)};
const tick=t=>{raf=0;if(!playing)return;if(!real()){pos+=(t-last)/1000;if(pos>=dur()){ended();return}}last=t;ui();raf=requestAnimationFrame(tick)};
const run=()=>{cancelAnimationFrame(raf);last=performance.now();raf=requestAnimationFrame(tick)};
const FB='/img/icons/icon-512.png',ABS=u=>{try{return new URL(u,location.href).href}catch(e){return u}};
const ART=u=>{u=ABS(u);const ty=/\.png(\?|#|$)/i.test(u)?'image/png':/\.webp(\?|#|$)/i.test(u)?'image/webp':'image/jpeg';return [96,128,192,256,384,512].map(n=>({src:u,sizes:n+'x'+n,type:ty}))};
const ps=()=>{const M=navigator.mediaSession;if(!M||!M.setPositionState)return;try{const d=au.duration;if(real()&&isFinite(d)&&d>0)M.setPositionState({duration:d,playbackRate:au.playbackRate||1,position:Math.min(d,Math.max(0,au.currentTime||0))});else M.setPositionState()}catch(e){}};
const meta=()=>{emit();const t=tr();if('mediaSession' in navigator&&window.MediaMetadata){try{const P=(window.SITE&&window.SITE.profile)||{};navigator.mediaSession.metadata=new MediaMetadata({title:t.t,artist:t.a,album:(P.name||'Portfolio')+' \u2022 Playlist',artwork:ART(t.cover||FB)})}catch(e){}ps()}};
const state=()=>{emit();root.classList.toggle('mp-play',playing);el.pp.setAttribute('aria-label',playing?'Jeda':'Putar');if('mediaSession' in navigator){navigator.mediaSession.playbackState=playing?'playing':'paused';ps()}};
const load=(n,go)=>{i=(n+TR.length)%TR.length;const t=tr();pos=0;
 el.art.innerHTML=(t.cover?cov(t):'<div class="mp-ph">'+NOTE+'</div>');el.t.textContent=t.t;el.a.textContent=t.a+(t.src?'':' \u2022 Audio belum tersedia');
 rows.forEach((r,k)=>r.classList.toggle('mp-on',k===i));
 if(t.src){au.src=t.src;au.load()}else{au.removeAttribute('src');au.load()}
 meta();ui();if(go)play();else{playing=false;state()}};
const play=()=>{playing=true;state();if(real()){const p=au.play();p&&p.catch(()=>{playing=false;state();el.a.textContent=tr().a+' \u2022 Gagal memutar audio'})}run()};
const pause=()=>{playing=false;if(real())au.pause();state();cancelAnimationFrame(raf);ui()};
const pick=d=>{if(shuf&&TR.length>1){let n;do{n=Math.floor(Math.random()*TR.length)}while(n===i);return n}return i+d};
const ended=()=>{if(rep===2){pos=0;au.currentTime=0;if(real())au.play();run();return}
 if(!shuf&&rep===0&&i===TR.length-1){pause();pos=0;if(real())au.currentTime=0;ui();return}load(pick(1),true)};
const prev=()=>{if(now()>3){if(real())au.currentTime=0;pos=0;ui()}else load(pick(-1),playing)};
el.pp.onclick=()=>playing?pause():play();$('mpNx').onclick=()=>load(pick(1),playing);$('mpPv').onclick=prev;
el.sh.onclick=()=>{shuf=!shuf;el.sh.classList.toggle('mp-on',shuf);el.sh.setAttribute('aria-pressed',shuf)};
el.rp.onclick=()=>{rep=(rep+1)%3;el.rp.classList.toggle('mp-on',rep>0);el.rp.querySelector('b').textContent=rep===2?'1':''};
el.s.oninput=()=>{const d=dur(),v=el.s.value/10;pp(el.s,v);const c=d*v/100;if(real())au.currentTime=c;else pos=c;el.c.textContent=fm(c);el.r.textContent='-'+fm(d-c)};
const setVol=()=>{au.volume=muted?0:vol;el.v.value=muted?0:vol*100;pp(el.v,muted?0:vol*100);el.mu.innerHTML=(muted||vol===0)?I.mute:I.vol};
el.v.oninput=()=>{vol=el.v.value/100;muted=false;setVol();try{localStorage.setItem('mp-vol',vol)}catch(e){}};
el.mu.onclick=()=>{muted=!muted;setVol()};
rows.forEach(r=>r.onclick=()=>{const n=+r.dataset.i;if(n===i)playing?pause():play();else load(n,true)});
au.addEventListener('ended',ended);au.addEventListener('seeked',ps);au.addEventListener('ratechange',ps);au.addEventListener('loadedmetadata',()=>{ps();if(isFinite(au.duration)){tr().d=au.duration;rows[i].querySelector('.mp-du').textContent=fm(au.duration);ui();emit()}});
au.addEventListener('error',()=>{if(tr().src){playing=false;state();el.a.textContent=tr().a+' \u2022 File audio tidak ditemukan'}});
if('mediaSession' in navigator){const h=(a,f)=>{try{navigator.mediaSession.setActionHandler(a,f)}catch(e){}};h('play',play);h('pause',pause);h('previoustrack',prev);h('nexttrack',()=>load(pick(1),playing));h('seekto',e=>{if(real())au.currentTime=e.seekTime;else pos=e.seekTime;ui();ps()});h('seekbackward',e=>{const o=e.seekOffset||10;if(real())au.currentTime=Math.max(0,au.currentTime-o);else pos=Math.max(0,pos-o);ui();ps()});h('seekforward',e=>{const o=e.seekOffset||10,d=dur();if(real())au.currentTime=Math.min(d||1e9,au.currentTime+o);else pos=Math.min(d||1e9,pos+o);ui();ps()});h('stop',pause)}
let SPX=null;const info=()=>SPX&&SPX.on()?SPX.info():({title:tr().t,artist:tr().a,cover:tr().cover||'',playing:playing,ready:TR1.length>0&&real(),progress:dur()?Math.min(1,now()/dur()):0,cur:now(),dur:dur()});
const emit=()=>{try{document.dispatchEvent(new CustomEvent('mp-change',{detail:info()}))}catch(e){}};
window.MPX={info:info,seek:f=>{if(SPX&&SPX.on())return SPX.seek(f);const d=dur();if(!d)return;const c=d*Math.min(1,Math.max(0,+f||0));if(real())au.currentTime=c;else pos=c;ui()},toggle:()=>SPX&&SPX.on()?SPX.toggle():(playing?pause():play()),next:()=>{if(!(SPX&&SPX.on()))load(pick(1),playing)},prev:()=>{if(!(SPX&&SPX.on()))prev()},get canAirplay(){return !(SPX&&SPX.on())&&typeof au.webkitShowPlaybackTargetPicker==='function'},airplay:()=>{try{au.webkitShowPlaybackTargetPicker()}catch(e){}}};
const SP0=String((window.SITE&&window.SITE.spotify)||'https://open.spotify.com/playlist/37i9dQZF1DXa2EiKmMLhFD'),SPM=SP0.match(/^https:\/\/open\.spotify\.com\/(?:intl-[a-z]{2}\/)?(playlist|album|track|artist|show|episode)\/([A-Za-z0-9]{10,30})/);
if(SPM){
const SPI='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/></svg>',SPL='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><rect width="24" height="24" fill="#121212"/><path transform="translate(3 3) scale(.75)" fill="#1DB954" d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/></svg>'),card=root.querySelector('.mp-card'),head=root.querySelector('.mp-head'),tabs=document.createElement('div'),sp=document.createElement('div'),H=SPM[1]==='track'?152:352;
tabs.className='mp-tabs';tabs.setAttribute('role','tablist');
tabs.innerHTML='<button type="button" role="tab" class="mp-tab" data-v="sp" aria-selected="false">'+SPI+'<span>Spotify</span></button><button type="button" role="tab" class="mp-tab" data-v="up" aria-selected="true">Playlist Upload</button>';
sp.className='mp-sp';
sp.innerHTML='<div class="mp-np" hidden><span class="mp-npc"></span><span class="mp-npt"><b></b><small></small></span></div><div class="mp-sf"></div>';
const np=sp.querySelector('.mp-np'),npc=sp.querySelector('.mp-npc'),npb=np.querySelector('b'),nps=np.querySelector('small'),host=sp.querySelector('.mp-sf');
head.after(tabs);card.before(sp);sp.hidden=true;
const ST={uri:'',title:'',cover:'',playing:false,pos:0,dur:0,ts:0},META={},FAIL={};
let ctl=null,fr=null,tm=0,ld=false,lo=false,msg='',pend='';
const cur=()=>ST.playing?Math.min(ST.dur||1e9,ST.pos+(Date.now()-ST.ts)):ST.pos;
SPX={on:()=>!sp.hidden&&!!ST.uri,
info:()=>{const c=cur()/1e3,d=ST.dur/1e3;return{title:ST.title||'Spotify',artist:'Spotify',cover:ST.cover||SPL,playing:ST.playing,ready:true,progress:d?Math.min(1,c/d):0,cur:c,dur:d}},
toggle:()=>{if(ctl)ctl.togglePlay()},
seek:f=>{if(ctl&&ST.dur)ctl.seek(Math.floor(ST.dur/1e3*Math.min(1,Math.max(0,+f||0))))}};
const draw=()=>{np.hidden=!ST.uri&&!msg;npb.textContent=ST.uri?(ST.title||'Spotify'):'Spotify';nps.textContent=ST.uri?(ST.playing?'Sedang diputar':'Dijeda')+(msg?' \u2022 '+msg:''):msg;npc.classList.toggle('sp-ph',!ST.cover);npc.innerHTML=ST.cover?'<img src="'+esc(ST.cover)+'" alt="">':SPI;emit()};
const getMeta=u=>{const m=/^spotify:(track|episode):([A-Za-z0-9]+)$/.exec(u);if(!m)return Promise.resolve({title:'Spotify',cover:''});if(META[u])return Promise.resolve(META[u]);const q=encodeURIComponent('https://open.spotify.com/'+m[1]+'/'+m[2]),go=h=>fetch(h+'/oembed?url='+q).then(r=>r.ok?r.json():Promise.reject());return go('https://open.spotify.com').catch(()=>go('https://embed.spotify.com')).then(j=>{if(msg==='judul tidak bisa dimuat')msg='';return(META[u]={title:j.title||'Spotify',cover:j.thumbnail_url||''})}).catch(()=>{FAIL[u]=Date.now();msg='judul tidak bisa dimuat';return{title:'Spotify',cover:''}})};
const onUp=e=>{if(/API|Memuat/.test(msg))msg='';const d=e&&e.data||{},u=d.playingURI||ST.uri,ch=u!==ST.uri;ST.uri=u;ST.playing=!d.isPaused;ST.pos=d.position||0;ST.dur=d.duration||0;ST.ts=Date.now();if(ch){const m=META[u];ST.title=m?m.title:'';ST.cover=m?m.cover:''}if(u&&!META[u]&&pend!==u&&(!FAIL[u]||Date.now()-FAIL[u]>15000)){pend=u;getMeta(u).then(m=>{pend='';if(ST.uri===u){ST.title=m.title;ST.cover=m.cover;draw()}})}draw()};
const useFrame=()=>{if(fr||ctl)return;fr=document.createElement('iframe');fr.src='https://open.spotify.com/embed/'+SPM[1]+'/'+SPM[2]+'?utm_source=generator&theme=0';fr.height=String(H);fr.title='Spotify player';fr.allow='autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture';fr.addEventListener('load',()=>clearTimeout(tm));host.append(fr)};
const mk=()=>{if(ld)return;ld=true;tm=setTimeout(()=>show('up'),12000);
window.onSpotifyIframeApiReady=A=>{if(ctl)return;if(fr){fr.remove();fr=null}host.textContent='';const el=document.createElement('div');host.append(el);try{A.createController(el,{uri:'spotify:'+SPM[1]+':'+SPM[2],width:Math.max(280,Math.round(host.clientWidth||sp.clientWidth||320)),height:H},c=>{ctl=c;const f=host.querySelector('iframe');if(f){f.removeAttribute('width');f.style.width='100%'}c.addListener('ready',()=>{clearTimeout(tm);if(/API|Memuat/.test(msg)){msg='';draw()}});c.addListener('playback_update',onUp)})}catch(err){msg='Spotify API error: '+(err&&err.message||err);draw();useFrame()}};
const sc=document.createElement('script');sc.src='https://open.spotify.com/embed/iframe-api/v1';sc.async=true;sc.onload=()=>{lo=true};sc.onerror=()=>{msg='Spotify API diblokir (adblock, DNS, atau mode privasi)';draw();useFrame()};document.head.append(sc);
setTimeout(()=>{if(!ctl&&!fr){msg=lo?'Spotify API dimuat tapi tidak aktif, info lagu di widget tidak tersedia':'Spotify API tidak termuat, info lagu di widget tidak tersedia';draw();useFrame()}},8000)};
const show=v=>{const u=v==='up';tabs.querySelectorAll('.mp-tab').forEach(b=>b.setAttribute('aria-selected',String(b.dataset.v===v)));card.hidden=!u;sp.hidden=u;if(u){if(ctl)ctl.pause();else if(fr){fr.remove();fr=null}ST.playing=false;ST.pos=cur();ST.ts=Date.now();emit()}else{pause();if(!ld)msg='Memuat Spotify\u2026';mk();draw()}};
tabs.addEventListener('click',e=>{const b=e.target.closest('.mp-tab');if(b)show(b.dataset.v)});
}
setVol();load(0,false);
})();
