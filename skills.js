/* Hard Skill: dashboard ala terminal/HUD.
   - Satu <canvas>: grafik garis neon (kurva monotone, tidak overshoot) yang "digambar" pelan kiri ke kanan,
     lalu scanner halus menyisir grafik. Tanpa shadowBlur, grid digambar sekali (offscreen) => ringan.
   - Daftar skill: bar segmented terisi bertahap (transform scaleX, GPU), angka naik mengikuti.
   - Animasi hanya jalan saat kartu terlihat di layar; berhenti total saat keluar layar / tab disembunyikan.
   Ubah daftar skill di SK: n = nama, p = persen, i = file icon, bg = warna tile. */
(function(){
const SK0=[
 {n:'HTML',p:66,i:'img/skills/html5.svg',bg:'#e44d26'},
 {n:'Photoshop',p:74,i:'img/skills/photoshop.svg',bg:'#001e36'},
 {n:'PHP',p:70,i:'img/skills/php.svg',bg:'#34365a'},
 {n:'TradingView',p:72,i:'img/skills/tradingview.svg',bg:'#131722'},
 {n:'VS Code',p:84,i:'img/skills/vscode.svg',bg:'#1c2236'},
 {n:'Linux',p:82,i:'img/skills/linux.svg',bg:'#eceefa'},
 {n:'Microsoft Office',p:95,i:'img/skills/microsoft.svg',bg:'#ffffff'},
 {n:'After Effects',p:68,i:'img/skills/aftereffects.svg',bg:'#00005b'}];
const SK=window.SITE&&Array.isArray(window.SITE.skills)&&window.SITE.skills.length?window.SITE.skills:SK0;
const root=document.getElementById('skills-chart'),sec=document.getElementById('skills');if(!root||!sec)return;
if(SK.length<2){const c=root.closest('.sk-card');if(c)c.style.display='none';return}
const N=SK.length,esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const trend=document.getElementById('skT'),avg=document.getElementById('skAvg');
const MONO='ui-monospace,SFMono-Regular,Menlo,Consolas,monospace';
/* warna mengikuti 4 mode tema sidebar (var --g1/--g2 di CSS <- --th1/--th2 yang diset sidebar.js) */
let C1=[106,166,255],C2=[76,130,255],TX=[200,220,255],K1='',K2='';
const q1=a=>'rgba('+C1+','+a+')',q2=a=>'rgba('+C2+','+a+')',qt=a=>'rgba('+TX+','+a+')';
const readTheme=()=>{const cs=getComputedStyle(sec),p=v=>cs.getPropertyValue(v).trim().split(/\s+/).map(Number),a=p('--g1r'),b=p('--g2r');
 if(a.length===3&&!a.some(isNaN))C1=a;if(b.length===3&&!b.some(isNaN))C2=b;
 TX=C1.map(v=>Math.round(v+(255-v)*.62));K1='rgb('+C1+')';K2='rgb('+C2+')'};
readTheme();
const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;

root.innerHTML='<div class="sk-scr"><canvas class="sk-cv" aria-hidden="true"></canvas><div class="sk-tip" aria-hidden="true"><div class="sk-tin"><span class="sk-ico"><img alt=""></span><div><b></b><em></em></div></div></div></div>'+
 '<div class="sk-st"><span class="sk-led"></span><span id="skSt">&gt; standby</span></div>'+
 '<ul class="sk-rows">'+SK.map((s,i)=>'<li class="sk-row" data-i="'+i+'" aria-label="'+esc(s.n)+' '+s.p+'%"><span class="sk-ico" style="--bg:'+s.bg+'"><img src="'+esc(s.i)+'" alt="" loading="lazy" decoding="async"></span>'+
  '<div class="sk-mid"><div class="sk-nm"><b>'+esc(s.n)+'</b><em>0%</em></div><div class="sk-tr"><i></i></div></div></li>').join('')+'</ul>';

const cv=root.querySelector('canvas'),cx=cv.getContext('2d'),rows=[...root.querySelectorAll('.sk-row')],
 fills=rows.map(r=>r.querySelector('.sk-tr i')),pcs=rows.map(r=>r.querySelector('em')),st=document.getElementById('skSt');

const clamp=v=>v<0?0:v>1?1:v,e3=u=>1-Math.pow(1-u,3),e2=u=>u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2;
let W=0,H=0,dpr=1,L=38,R=22,T=28,B=26,xs=[],ys=[],M=[],lp,ap,gridC,gLine,gArea;
const vals=SK.map(()=>0),last=SK.map(()=>-1);
let hi=-1,t=0,t0=0,raf=0,vis=false,paused=false,done=false,lastMsg='',lastAvg=-1,lastIdx=-1;

/* kurva monotone cubic: x(u) linear => titik di kurva mudah dihitung */
const slopes=()=>{const s=[],m=[];for(let i=0;i<N-1;i++)s[i]=(ys[i+1]-ys[i])/(xs[i+1]-xs[i]);
 m[0]=s[0];m[N-1]=s[N-2];for(let i=1;i<N-1;i++)m[i]=s[i-1]*s[i]<=0?0:(s[i-1]+s[i])/2;
 for(let i=0;i<N-1;i++){if(s[i]===0){m[i]=m[i+1]=0}else{const a=m[i]/s[i],b=m[i+1]/s[i],h=a*a+b*b;if(h>9){const k=3/Math.sqrt(h);m[i]=k*a*s[i];m[i+1]=k*b*s[i]}}}
 return m};
const yAt=x=>{x=Math.min(xs[N-1],Math.max(xs[0],x));let k=0;while(k<N-2&&x>xs[k+1])k++;
 const dx=xs[k+1]-xs[k],u=(x-xs[k])/dx,v=1-u,c1=ys[k]+M[k]*dx/3,c2=ys[k+1]-M[k+1]*dx/3;
 return v*v*v*ys[k]+3*v*v*u*c1+3*v*u*u*c2+u*u*u*ys[k+1]};

const resize=()=>{const w=Math.round(root.clientWidth);if(!w)return;
 W=w;H=w<520?215:Math.round(Math.min(310,w*.34));dpr=Math.min(2,devicePixelRatio||1);
 L=w<520?30:38;R=w<520?14:22;
 cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);cv.style.height=H+'px';
 const iw=W-L-R,ih=H-T-B;
 xs=SK.map((_,i)=>L+iw*(i+.5)/N);ys=SK.map(s=>T+ih*(1-s.p/100));M=slopes();
 lp=new Path2D();ap=new Path2D();lp.moveTo(xs[0],ys[0]);ap.moveTo(xs[0],T+ih);ap.lineTo(xs[0],ys[0]);
 for(let k=0;k<N-1;k++){const dx=xs[k+1]-xs[k],a=xs[k]+dx/3,b=ys[k]+M[k]*dx/3,c=xs[k+1]-dx/3,d=ys[k+1]-M[k+1]*dx/3;
  lp.bezierCurveTo(a,b,c,d,xs[k+1],ys[k+1]);ap.bezierCurveTo(a,b,c,d,xs[k+1],ys[k+1])}
 ap.lineTo(xs[N-1],T+ih);ap.closePath();
 gLine=cx.createLinearGradient(xs[0],0,xs[N-1],0);gLine.addColorStop(0,K1);gLine.addColorStop(1,K2);
 gArea=cx.createLinearGradient(0,T,0,T+ih);gArea.addColorStop(0,q1(.26));gArea.addColorStop(1,q2(0));
 /* layer statis (grid, label sumbu) digambar sekali */
 gridC=document.createElement('canvas');gridC.width=cv.width;gridC.height=cv.height;
 const g=gridC.getContext('2d');g.setTransform(dpr,0,0,dpr,0,0);g.font='10px '+MONO;g.textBaseline='middle';
 for(let k=0;k<=4;k++){const y=T+ih*(1-k/4);g.strokeStyle=k===0?q1(.3):q1(.09);g.lineWidth=1;
  g.beginPath();g.moveTo(L,y+.5);g.lineTo(W-R,y+.5);g.stroke();
  g.fillStyle=qt(.45);g.textAlign='right';g.fillText(String(k*25),L-8,y)}
 g.setLineDash([2,5]);g.strokeStyle=q2(.12);
 g.textAlign='center';
 for(let i=0;i<N;i++){g.beginPath();g.moveTo(xs[i]+.5,T);g.lineTo(xs[i]+.5,T+ih);g.stroke();
  g.fillStyle=qt(.4);g.fillText(String(i+1).padStart(2,'0'),xs[i],H-9)}
 draw();placeTip()};

const draw=()=>{if(!W)return;
 cx.setTransform(dpr,0,0,dpr,0,0);cx.clearRect(0,0,W,H);cx.drawImage(gridC,0,0,W,H);
 const x0=xs[0],x1=xs[N-1],iw=W-L-R,tr=e2(clamp(t/2.8)),rx=L+iw*tr;
 /* garis + area (di-clip sampai posisi trace) */
 cx.save();cx.beginPath();cx.rect(0,0,Math.min(W,rx+(tr>=1?30:0)),H);cx.clip();
 cx.fillStyle=gArea;cx.fill(ap);cx.lineJoin='round';cx.lineCap='round';
 cx.strokeStyle=q1(.15);cx.lineWidth=9;cx.stroke(lp);
 cx.strokeStyle=gLine;cx.lineWidth=2.2;cx.stroke(lp);cx.restore();
 /* scanner halus setelah trace selesai */
 const sa=reduced?0:clamp((t-3)/.8);let idx=-1;
 if(sa>0){const ph=((t-3)/7.5)%1,sx=x0+(x1-x0)*ph,al=Math.sin(Math.PI*ph)*sa;idx=Math.round(ph*(N-1));
  const bg=cx.createLinearGradient(sx-46,0,sx,0);bg.addColorStop(0,q2(0));bg.addColorStop(1,q2(.09*al));
  cx.fillStyle=bg;cx.fillRect(sx-46,T,46,H-T-B);
  const vg=cx.createLinearGradient(0,T,0,H-B);vg.addColorStop(0,q2(0));vg.addColorStop(.5,q2(.55*al));vg.addColorStop(1,q2(0));
  cx.fillStyle=vg;cx.fillRect(sx-.5,T,1,H-T-B);
  const sy=yAt(sx);cx.globalAlpha=al;cx.fillStyle='#fff';cx.beginPath();cx.arc(sx,sy,2.6,0,6.2832);cx.fill();
  cx.strokeStyle=K2;cx.lineWidth=1.2;cx.beginPath();cx.arc(sx,sy,6,0,6.2832);cx.stroke();cx.globalAlpha=1}
 /* titik skill + label persen */
 cx.font='600 11px '+MONO;cx.textAlign='center';cx.textBaseline='alphabetic';
 for(let i=0;i<N;i++){const a=clamp((rx-xs[i])/26);if(!a)continue;const act=i===hi;
  cx.globalAlpha=a;
  if(act){cx.strokeStyle=q1(.45);cx.lineWidth=1;cx.setLineDash([3,4]);cx.beginPath();cx.moveTo(xs[i]+.5,T);cx.lineTo(xs[i]+.5,H-B);cx.stroke();cx.setLineDash([]);
   cx.fillStyle=q1(.16);cx.beginPath();cx.arc(xs[i],ys[i],11+(reduced?0:2.5*Math.sin(t*5)),0,6.2832);cx.fill()}
  cx.fillStyle='#050810';cx.strokeStyle=act?'#fff':K1;cx.lineWidth=2;cx.beginPath();cx.arc(xs[i],ys[i],act?5.5:4,0,6.2832);cx.fill();cx.stroke();
  cx.fillStyle=act?'#fff':'rgba(236,244,255,.92)';cx.fillText(Math.round(vals[i])+'%',xs[i],ys[i]-(act?15:11));cx.globalAlpha=1}
 /* kepala trace */
 if(tr<1&&rx>x0){const hx=Math.min(rx,x1),hy=yAt(hx);cx.fillStyle=q1(.25);cx.beginPath();cx.arc(hx,hy,9,0,6.2832);cx.fill();
  cx.fillStyle='#eafff5';cx.beginPath();cx.arc(hx,hy,3,0,6.2832);cx.fill()}
 /* status baris perintah */
 let msg;
 if(hi>=0)msg='> inspect '+SK[hi].n.toLowerCase().replace(/ /g,'_')+' ... '+SK[hi].p+'%';
 else if(!done)msg='> loading modules ['+Math.min(N,Math.floor(tr*N+.2))+'/'+N+']';
 else if(idx>=0)msg='> probing '+SK[idx].n.toLowerCase().replace(/ /g,'_')+' ... '+SK[idx].p+'%';
 else msg='> '+N+' modules online';
 if(msg!==lastMsg){lastMsg=msg;st.textContent=msg}};

const bars=()=>{let sum=0;
 for(let i=0;i<N;i++){const v=SK[i].p*e3(clamp((t-.3-i*.2)/1.5)),r=Math.round(v);vals[i]=v;sum+=v;
  fills[i].style.transform='scaleX('+(v/100)+')';if(r!==last[i]){last[i]=r;pcs[i].textContent=r+'%'}}
 const a=Math.round(sum/N);if(avg&&a!==lastAvg){lastAvg=a;avg.textContent=a+'%'}
 if(t>3.3){done=true;if(trend)trend.classList.add('idle')}};

const frame=ts=>{raf=0;if(!vis||paused)return;if(!t0)t0=ts;t=reduced?9:(ts-t0)/1000;
 if(!done)bars();draw();if(!reduced)raf=requestAnimationFrame(frame)};
const start=()=>{if(raf)return;vis=true;done=false;t0=0;lastMsg='';if(trend)trend.classList.remove('idle');
 if(reduced){t=9;bars();done=true;draw();return}raf=requestAnimationFrame(frame)};
const stop=()=>{vis=false;if(raf){cancelAnimationFrame(raf);raf=0}t0=0;t=0;done=false;
 for(let i=0;i<N;i++){vals[i]=0;last[i]=-1;fills[i].style.transform='scaleX(0)';pcs[i].textContent='0%'}if(avg){avg.textContent='0%';lastAvg=-1}
 if(W)draw()};

/* hover (mouse) / klik & ketuk: titik grafik + baris skill "pop" ke depan, kartu info muncul di atas titik.
   Klik/ketuk = pin (tetap tampil), klik lagi atau klik di luar = lepas. */
const tip=root.querySelector('.sk-tip'),tIm=tip.querySelector('img'),tIc=tip.querySelector('.sk-ico'),tN=tip.querySelector('b'),tP=tip.querySelector('em');
let tipI=-1,hov=-1,pin=-1;
const placeTip=()=>{if(hi<0||!W){tip.classList.remove('on');return}
 if(tipI!==hi){tipI=hi;tIm.src=SK[hi].i;tIc.style.setProperty('--bg',SK[hi].bg);tN.textContent=SK[hi].n;tP.textContent=SK[hi].p+'%'}
 const w=tip.offsetWidth,h=tip.offsetHeight,x=Math.min(W-w-6,Math.max(6,xs[hi]-w/2));let y=ys[hi]-h-18;const dn=y<4;if(dn)y=ys[hi]+18;
 if(!tip.classList.contains('on')){tip.style.transition='none';tip.style.transform='translate3d('+x+'px,'+y+'px,0)';tip.offsetWidth;tip.style.transition=''}
 else tip.style.transform='translate3d('+x+'px,'+y+'px,0)';
 tip.classList.toggle('dn',dn);tip.classList.add('on')};
const setHi=i=>{if(i===hi)return;hi=i;rows.forEach((r,k)=>r.classList.toggle('hl',k===i));placeTip();if(!raf&&W)draw()};
const upd=()=>setHi(hov>=0?hov:pin);
const pick=e=>{const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)*(W/r.width),step=(W-L-R)/N;
 let b=-1,d=1e9;for(let i=0;i<N;i++){const k=Math.abs(xs[i]-x);if(k<d){d=k;b=i}}return d<step*.6?b:-1};
cv.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){hov=pick(e);cv.style.cursor=hov>=0?'pointer':'';upd()}});
cv.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'){hov=-1;upd()}});
cv.addEventListener('click',e=>{const i=pick(e);pin=i===pin?-1:i;if(e.pointerType!=='mouse'||e.detail===0)hov=-1;upd()});
root.addEventListener('pointerover',e=>{if(e.pointerType!=='mouse')return;const r=e.target.closest('.sk-row');if(r){hov=+r.dataset.i;upd()}});
root.addEventListener('pointerout',e=>{if(e.pointerType!=='mouse')return;if(e.target.closest('.sk-row')&&!(e.relatedTarget&&e.relatedTarget.closest&&e.relatedTarget.closest('.sk-row'))){hov=-1;upd()}});
rows.forEach(r=>r.addEventListener('click',e=>{const i=+r.dataset.i;pin=i===pin?-1:i;if(e.pointerType!=='mouse')hov=-1;upd()}));
document.addEventListener('pointerdown',e=>{if(!root.contains(e.target)&&(pin>-1||hov>-1)){pin=hov=-1;upd()}});
if('ResizeObserver' in window)new ResizeObserver(()=>{const w=Math.round(root.clientWidth);if(w&&w!==W)resize()}).observe(root);else addEventListener('resize',resize);
resize();
new MutationObserver(()=>{const o=C1+'|'+C2;readTheme();if(C1+'|'+C2!==o)resize()}).observe(document.documentElement,{attributes:true,attributeFilter:['style']});
const card=root.closest('.sk-card')||root;
if('IntersectionObserver' in window)new IntersectionObserver(es=>{const e=es[es.length-1];
 if(e.isIntersecting&&e.intersectionRatio>=.22){if(!vis)start()}else if(!e.isIntersecting&&vis)stop()},{threshold:[0,.22]}).observe(card);
else start();
document.addEventListener('app-toggle',e=>{paused=!!e.detail;if(paused){if(raf){cancelAnimationFrame(raf);raf=0}}else if(vis&&!reduced&&!raf){t0=performance.now()-t*1000;raf=requestAnimationFrame(frame)}});
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(raf){cancelAnimationFrame(raf);raf=0}}else if(vis&&!reduced&&!raf){t0=performance.now()-t*1000;raf=requestAnimationFrame(frame)}});
})();
