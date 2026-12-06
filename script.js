const D={name:'Nama Kamu',role:'Web Developer & Creative',year:2026,
bio:'Tulis perkenalan singkat tentang dirimu di sini: fokus, minat, dan apa yang ingin kamu bangun. Ganti teks ini lewat objek D di bagian atas script.',
heroImg:'',photo:'',cv:'#',email:'',formEndpoint:'',
edu:[{o:'Universitas Terbuka',t:'Sistem Informasi (SKOM)',s:'Perguruan Tinggi',y:'2026 – Sekarang',g:'Mahasiswa',l:'img/edu-ut.png'},{o:'SMK Miftahul Bariyyah',t:'Teknik Kendaraan Ringan (TKR)',s:'Sekolah Menengah Kejuruan',y:'2022 – 2025',g:'Lulusan',l:'img/edu-smk.png'},{o:'SMP Alfiah Nahdlatul Ulama',t:'Sekolah Menengah Pertama',s:'Pendidikan Menengah',y:'2019 – 2022',g:'Lulusan',l:'img/edu-smp.png'},{o:'SDN 2 Cirangkong',t:'Sekolah Dasar',s:'Pendidikan Dasar',y:'2013 – 2019',g:'Lulusan',l:'img/edu-sd.png'}],
exp:Array.from({length:9},(_,i)=>({o:'Nama Perusahaan '+(i+1),t:['UI/UX Designer','Web Developer','Teknisi Otomotif','Asisten Praktikum','Admin Jaringan'][i%5],s:'Kota · Bidang Kerja',y:String(2026-Math.floor(i/2)),g:['Internship','Freelance','Community','Speaker','Member'][i%5],l:''})),
projects:[1,2,3,4,5,6].map(i=>({t:'Judul Proyek '+i,d:'Deskripsi singkat proyek: apa masalahnya dan apa hasilnya.',tags:['HTML','CSS','JS']})),
certs:[1,2,3,4,5,6].map(i=>({t:'Nama Sertifikat '+i,d:'Penerbit · Bulan Tahun',tags:[]})),
awards:[1,2,3,4,5].map(i=>({t:'Nama Penghargaan '+i,d:'Penyelenggara · Tahun',tags:[]})),
links:[{n:'LinkedIn',h:'@username',u:'#',i:'in'},{n:'Instagram',h:'@username',u:'#',i:'IG'},{n:'GitHub',h:'@username',u:'#',i:'GH'},{n:'TikTok',h:'@username',u:'#',i:'TT'}]};
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const PH='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="2"/><path d="M4 18l5-5 4 4 3-3 4 4"/></svg>';
const E=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
document.title=D.name+' | Portofolio';$('#hrole').textContent=D.role;$('#nm').textContent=D.name;$('#bio').textContent=D.bio;$('#cv').href=D.cv;
$('#ft').textContent='© '+D.year+' '+D.name+'. All Rights Reserved.';
if(D.heroImg){$('#home').style.backgroundImage='linear-gradient(#0006,#0009),url('+D.heroImg+')';$$('#home .m,#home .sun,#hnote').forEach(e=>e.remove())}
$('#av').innerHTML=D.photo?'<img src="'+E(D.photo)+'" alt="'+E(D.name)+'">':'<div style="text-align:center;color:#6b78b8;font-size:.8rem">'+PH.replace('<svg','<svg style="width:54px;height:54px"')+'<div>Foto kamu menyusul</div></div>';
const tl=a=>a.map((x,i)=>'<li><span class="n">'+(i+1)+'</span><div><div class="hd">'+(x.l?'<img class="lg" src="'+E(x.l)+'" alt="">':'<span class="lg lp">'+E(x.o.slice(-1))+'</span>')+'<b>'+E(x.o)+'</b><span class="chip">'+E(x.y)+'</span></div><div class="ti">'+E(x.t)+'</div><div class="x"><span class="s">'+E(x.s)+'</span><br><span class="chip">'+E(x.g)+'</span></div></div></li>').join('');
$('#edu').innerHTML=tl(D.edu);$('#exp').innerHTML=tl(D.exp);
const cyc=(id,ms,d)=>{const ul=$(id),li=[...ul.children],w=ul.parentElement;let i=d||0,vis=0,hov=0;const st=()=>{li.forEach((e,k)=>e.classList.toggle('a',k===i));const mx=Math.max(0,ul.scrollHeight-w.clientHeight);ul.style.transform='translateY('+(-Math.min(mx,Math.max(0,li[i].offsetTop-26)))+'px)'};st();
if(!matchMedia('(prefers-reduced-motion:reduce)').matches)setInterval(()=>{if(vis&&!hov){i=(i+1)%li.length;st()}},ms);
new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(w);w.onpointerenter=()=>hov=1;w.onpointerleave=()=>hov=0;addEventListener('resize',st)};
cyc('#edu',2600);cyc('#exp',2000,1);
$('#folders').innerHTML=[['Projects',D.projects],['Certificates',D.certs],['Awards',D.awards]].map(f=>'<div class="fd rv"><div class="bk"></div>'+[0,1,2].map(i=>'<div class="pk" style="--i:'+i+';--r:'+[-7,3,9][i]+'deg"></div>').join('')+'<div class="fr"><div><b>'+f[1].length+'</b>'+f[0]+'</div><span>∞</span></div></div>').join('');
const card=x=>'<div class="pc"><div class="ph">'+PH+'<span>Gambar menyusul</span></div><div class="bd"><b>'+E(x.t)+'</b><p>'+E(x.d)+'</p>'+x.tags.map(t=>'<span class="chip">'+E(t)+'</span>').join('')+'</div></div>';
$('#panels').innerHTML=['projects','certs','awards'].map((k,i)=>'<div class="pn'+(i?'':' on')+'" id="p-'+k+'"><button class="ar l" aria-label="Sebelumnya">‹</button><div class="rail">'+D[k].map(card).join('')+'</div><button class="ar r" aria-label="Berikutnya">›</button></div>').join('');
$$('.pn').forEach(p=>{const r=p.querySelector('.rail');p.querySelector('.l').onclick=()=>r.scrollBy({left:-340,behavior:'smooth'});p.querySelector('.r').onclick=()=>r.scrollBy({left:340,behavior:'smooth'})});
$$('#seg button').forEach(b=>b.onclick=()=>{$$('#seg button').forEach(x=>x.classList.toggle('on',x===b));$$('.pn').forEach(p=>p.classList.toggle('on',p.id==='p-'+b.dataset.t))});
$('#gal').innerHTML=[[4,6,-8],[30,2,5],[58,8,-4],[10,44,7],[40,40,-6],[70,38,9]].map((p,i)=>'<div class="pol" style="--x:'+p[0]+'%;--y:'+p[1]+'%;--r:'+p[2]+'deg;--i:'+i+'"><div class="ph">'+PH+'</div></div>').join('');
$('#links').innerHTML=D.links.map(l=>'<a class="fm" href="'+E(l.u)+'" target="_blank" rel="noopener"><i>'+E(l.i)+'</i><div><b>'+E(l.n)+'</b><small>'+E(l.h)+'</small></div></a>').join('');
/* kontak */
$('#cf').onsubmit=async e=>{e.preventDefault();const m=$('#cmsg'),v=[$('#n1').value,$('#e1').value,$('#m1').value];
if(D.formEndpoint){try{const r=await fetch(D.formEndpoint,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({nama:v[0],email:v[1],pesan:v[2]})});m.textContent=r.ok?'Pesan terkirim, terima kasih!':'Gagal mengirim, coba lagi.';if(r.ok)e.target.reset()}catch(x){m.textContent='Gagal mengirim, coba lagi.'}}
else if(D.email){location.href='mailto:'+D.email+'?subject='+encodeURIComponent('Pesan dari '+v[0])+'&body='+encodeURIComponent(v[2]+'\n\n'+v[1])}
else m.textContent='Form belum disambungkan: isi formEndpoint atau email di objek D.'};
/* komentar (demo di browser, belum pakai database) */
let C=[{n:'dzaki',t:'keren bang, izin jadi referensi',d:Date.now()-864e5},{n:'daus',t:'keren dan mantap',d:Date.now()-2*864e5}];
try{const s=JSON.parse(localStorage.getItem('cmt')||'null');if(Array.isArray(s))C=s}catch(x){}
const ago=t=>{const m=(Date.now()-t)/6e4;return m<1?'baru saja':m<60?Math.floor(m)+'m ago':m<1440?Math.floor(m/60)+'h ago':Math.floor(m/1440)+'d ago'};
const rc=()=>{$('#kc').textContent='('+C.length+')';$('#cl').innerHTML=C.map(c=>'<div class="cm"><i>'+E(c.n[0]||'?').toUpperCase()+'</i><div style="flex:1"><b>'+E(c.n)+'</b><small>'+ago(c.d)+'</small><div style="font-size:.88rem">'+E(c.t)+'</div></div></div>').join('')};rc();
$('#kf').onsubmit=e=>{e.preventDefault();C.unshift({n:$('#n2').value.trim(),t:$('#k2').value.trim(),d:Date.now()});C=C.slice(0,50);try{localStorage.setItem('cmt',JSON.stringify(C))}catch(x){}e.target.reset();rc()};
/* animasi */
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.15});
$$('.rv,.fd,#inter,#gal').forEach(e=>io.observe(e));
const nav=$('#nav'),gh=$('#ghost'),ls=$$('nav a');
const mv=a=>{gh.style.transform='translateX('+(a.offsetLeft+a.offsetWidth/2-10)+'px)'};
const so=new IntersectionObserver(es=>es.forEach(x=>{if(!x.isIntersecting)return;const id=x.target.id;ls.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+id));nav.classList.toggle('lt',id==='portfolio'||id==='contact');mv($('nav a.on'))}),{rootMargin:'-45% 0px -50% 0px'});
$$('[data-nav]').forEach(e=>so.observe(e));
addEventListener('resize',()=>{const a=$('nav a.on');a&&mv(a)});setTimeout(()=>mv($('nav a.on')||ls[0]),60);
const hh=$('#hh');let tk=0;addEventListener('scroll',()=>{if(tk)return;tk=1;requestAnimationFrame(()=>{const y=scrollY,h=innerHeight,p=Math.min(1,y/(h*.7));hh.style.opacity=1-p;hh.style.transform='translateY('+(y*.25)+'px) scale('+(1-p*.12)+')';tk=0})},{passive:true});
