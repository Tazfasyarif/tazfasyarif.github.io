/* Water: background hidup ala permukaan air.
   Ketuk/klik = riak, geser jari/kursor = jejak, scroll = gelombang.
   Simulasi gelombang resolusi rendah di kanvas fixed; berhenti sendiri saat air sudah tenang.
   Nonaktif otomatis kalau perangkat minta animasi dikurangi. */
(function(){
if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
const cv=document.createElement('canvas');cv.id='water';cv.setAttribute('aria-hidden','true');
const ctx=cv.getContext('2d');if(!ctx)return;
document.body.appendChild(cv);
const DAMP=.985,K=1.7,HI=170|205<<8|255<<16,SH=6|10<<8|40<<16,CL=1200,FS=1000/60;
let vw,vh,gw,gh,cell,a,b,img,d32,raf=0,last=0,acc=0,quiet=0;
const init=()=>{vw=innerWidth;vh=innerHeight;cell=Math.max(4,Math.round(Math.max(vw,vh)/260));gw=Math.ceil(vw/cell);gh=Math.ceil(vh/cell);
cv.width=gw;cv.height=gh;a=new Float32Array(gw*gh);b=new Float32Array(gw*gh);img=ctx.createImageData(gw,gh);d32=new Uint32Array(img.data.buffer);quiet=0};
init();
/* satu langkah simulasi gelombang; return amplitudo terbesar */
const step=()=>{const w=gw,h=gh;let mx=0;
for(let y=1;y<h-1;y++){let i=y*w+1;for(let x=1;x<w-1;x++,i++){const v=((a[i-1]+a[i+1]+a[i-w]+a[i+w])*.5-b[i])*DAMP;b[i]=v;const m=v<0?-v:v;if(m>mx)mx=m}}
const t=a;a=b;b=t;return mx};
/* gambar kemiringan permukaan: sisi terang = kilau biru muda, sisi gelap = bayangan (terlihat di section gelap maupun terang) */
const paint=()=>{const w=gw,h=gh;
for(let y=1;y<h-1;y++){let i=y*w+1;for(let x=1;x<w-1;x++,i++){const s=(a[i+1]-a[i-1])*.6+(a[i+w]-a[i-w])*.8;let al,c;
if(s>0){al=s*K;if(al>150)al=150;c=HI}else{al=-s*K*.65;if(al>110)al=110;c=SH}
d32[i]=al<1?0:(((al|0)<<24)|c)}}
ctx.putImageData(img,0,0)};
const loop=t=>{raf=0;acc+=Math.min(64,t-last);last=t;let n=0;
while(acc>=FS&&n<3){quiet=step()<.8?quiet+1:0;acc-=FS;n++}
if(n)paint();
if(quiet>24){a.fill(0);b.fill(0);ctx.clearRect(0,0,gw,gh);return}
raf=requestAnimationFrame(loop)};
const wake=()=>{quiet=0;if(!raf){last=performance.now();acc=0;raf=requestAnimationFrame(loop)}};
/* jatuhkan "tetesan" di titik layar (x,y) px, kekuatan s, jari-jari r px */
const drop=(x,y,s,r)=>{const cx=x/vw*gw,cy=y/vh*gh,rad=Math.max(2,r/cell);
const x0=Math.max(1,Math.floor(cx-rad)),x1=Math.min(gw-2,Math.ceil(cx+rad)),y0=Math.max(1,Math.floor(cy-rad)),y1=Math.min(gh-2,Math.ceil(cy+rad));
for(let j=y0;j<=y1;j++)for(let i=x0;i<=x1;i++){const dd=Math.hypot(i-cx,j-cy);if(dd>=rad)continue;const k=j*gw+i,v=a[k]-s*.5*(1+Math.cos(Math.PI*dd/rad));a[k]=v>CL?CL:v<-CL?-CL:v}
wake()};
/* ketuk / klik: riak utama + riak susulan */
let lx=-1e3,ly=-1e3,down=false;
addEventListener('pointerdown',e=>{if(!e.isPrimary)return;down=true;const x=lx=e.clientX,y=ly=e.clientY;drop(x,y,650,22);setTimeout(()=>drop(x,y,380,30),130)},{passive:true,capture:true});
const up=()=>{down=false};addEventListener('pointerup',up,{passive:true});addEventListener('pointercancel',up,{passive:true});
/* geser: jejak (lebih kuat saat ditekan, tipis saat kursor cuma lewat) */
addEventListener('pointermove',e=>{if(!e.isPrimary)return;if(e.pointerType!=='mouse'&&!down)return;
const dx=e.clientX-lx,dy=e.clientY-ly,gap=down?16:26;if(dx*dx+dy*dy<gap*gap)return;
lx=e.clientX;ly=e.clientY;drop(lx,ly,down?160:55,down?16:14)},{passive:true});
/* scroll: gelombang muncul di sisi depan arah gulir, makin kencang makin kuat */
let sy=scrollY,st=0;
addEventListener('scroll',()=>{const y=scrollY,d=y-sy;sy=y;const ad=Math.abs(d),now=performance.now();if(ad<3||now-st<50)return;st=now;
const n=Math.min(3,1+(ad/30|0)),s=Math.min(420,90+ad*4);
for(let k=0;k<n;k++)drop(Math.random()*vw,d>0?vh*(.72+Math.random()*.28):vh*Math.random()*.28,s,18+Math.random()*16)},{passive:true});
/* resize: hitung ulang grid hanya kalau ukuran berubah nyata (toolbar HP naik-turun diabaikan) */
let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{if(innerWidth!==vw||Math.abs(innerHeight-vh)>150)init()},200)});
})();
