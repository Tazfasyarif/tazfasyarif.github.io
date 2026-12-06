/* Hard Skill: grafik batang. Tinggi bar & angka persen mengikuti posisi scroll:
   scroll ke bawah = naik, scroll ke atas = turun (dihaluskan, jadi tidak kaku).
   Ubah daftar skill di SK: n = nama, p = persen, i = file icon, bg = warna tile. */
(function(){
const SK=[
 {n:'HTML',p:49,i:'img/skills/html5.svg',bg:'#e44d26'},
 {n:'Photoshop',p:64,i:'img/skills/photoshop.svg',bg:'#001e36'},
 {n:'PHP',p:56,i:'img/skills/php.svg',bg:'#34365a'},
 {n:'TradingView',p:72,i:'img/skills/tradingview.svg',bg:'#131722'},
 {n:'VS Code',p:53,i:'img/skills/vscode.svg',bg:'#1c2236'},
 {n:'Linux',p:82,i:'img/skills/linux.svg',bg:'#eceefa'},
 {n:'Microsoft Office',p:95,i:'img/skills/microsoft.svg',bg:'#ffffff'},
 {n:'After Effects',p:53,i:'img/skills/aftereffects.svg',bg:'#00005b'}];
const root=document.getElementById('skills-chart'),sec=document.getElementById('skills');if(!root||!sec)return;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),N=SK.length;
root.setAttribute('aria-label','Grafik hard skill: '+SK.map(s=>s.n+' '+s.p+'%').join(', '));
root.innerHTML='<div class="sk-grid"><div class="sk-gl"></div>'+
 SK.map((s,i)=>'<div class="sk-bw" data-i="'+i+'" style="grid-column:'+(i+1)+'"><div class="sk-bar"><span class="sk-pc">0%</span></div></div>').join('')+
 '<div class="sk-dock"></div>'+
 SK.map((s,i)=>'<button type="button" class="sk-ic'+(i===0?' f':i===N-1?' l':'')+'" data-i="'+i+'" data-n="'+esc(s.n)+'" aria-label="'+esc(s.n)+' '+s.p+'%" style="grid-column:'+(i+1)+';--bg:'+s.bg+'"><img src="'+esc(s.i)+'" alt="" loading="lazy" decoding="async"></button>').join('')+'</div>';
const bw=[...root.querySelectorAll('.sk-bw')],ic=[...root.querySelectorAll('.sk-ic')],bars=bw.map(e=>e.firstChild),pcs=bw.map(e=>e.querySelector('.sk-pc'));
const trend=document.getElementById('skT'),avg=document.getElementById('skAvg');
const ez=t=>1-Math.pow(1-t,3),ST=.06;
let tgt=0,cur=0,raf=0;
const draw=()=>{let sum=0;
 for(let i=0;i<N;i++){const pi=Math.min(1,Math.max(0,cur*(1+(N-1)*ST)-i*ST)),v=SK[i].p*ez(pi);
  bars[i].style.height=v+'%';pcs[i].textContent=Math.round(v)+'%';pcs[i].style.opacity=v>13?1:0;sum+=v}
 if(avg)avg.textContent=Math.round(sum/N)+'%'};
/* 0 saat section baru muncul di bawah layar, 1 saat section tepat di tengah layar */
const calc=()=>{const r=sec.getBoundingClientRect(),vh=innerHeight,c=r.top+r.height/2;tgt=Math.min(1,Math.max(0,(vh+r.height/2-c)/((vh+r.height)/2)))};
const loop=()=>{raf=0;const d=tgt-cur;
 if(trend&&Math.abs(d)>.0006){trend.classList.toggle('dn',d<0);trend.classList.remove('idle')}
 cur=Math.abs(d)<.0005?tgt:cur+d*.12;draw();
 if(cur!==tgt)raf=requestAnimationFrame(loop);else if(trend)trend.classList.add('idle')};
if(matchMedia('(prefers-reduced-motion:reduce)').matches){cur=tgt=1;draw();if(trend)trend.classList.add('idle')}
else{const go=()=>{calc();if(!raf)raf=requestAnimationFrame(loop)};addEventListener('scroll',go,{passive:true});addEventListener('resize',go);go()}
/* hover (mouse) / ketuk (HP): sorot bar + nama skill */
const hl=i=>{bw.forEach((e,k)=>e.classList.toggle('hl',k===i));ic.forEach((e,k)=>e.classList.toggle('hl',k===i))};
let on=-1;
root.addEventListener('pointerover',e=>{if(e.pointerType!=='mouse')return;const t=e.target.closest('[data-i]');if(t){on=+t.dataset.i;hl(on)}});
root.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'){on=-1;hl(-1)}});
root.addEventListener('click',e=>{if(e.pointerType==='mouse')return;const t=e.target.closest('[data-i]');if(!t)return;const i=+t.dataset.i;on=on===i?-1:i;hl(on)});
document.addEventListener('click',e=>{if(!root.contains(e.target)&&on>-1){on=-1;hl(-1)}});
})();
