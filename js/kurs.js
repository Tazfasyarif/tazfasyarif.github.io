(function(){
'use strict';
const CACHE_KEY='kurs:v1',PREF_KEY='kurs:prefs',ROUTE=/^\/kurs(?:\/([A-Za-z]{3}))?\/?$/,TTL=30*60*1000,TIMEOUT=9000;
const DEFAULT_FAV=['USD','EUR','SGD','MYR','JPY','SAR','AUD','GBP'];
const QUICK=[1,10000,100000,1000000,10000000];
const MAX_AMOUNT=1e15;
const EXTRA_NAMES={FOK:'Krona Kepulauan Faroe',GGP:'Pound Guernsey',IMP:'Pound Pulau Man',JEP:'Pound Jersey',KID:'Dolar Kiribati',TVD:'Dolar Tuvalu',CNH:'Yuan Tiongkok (offshore)',XDR:'Hak Penarikan Khusus (IMF)',ZWG:'Zimbabwe Gold'};
const FLAGS={AED:'ae',AFN:'af',ALL:'al',AMD:'am',ANG:'cw',AOA:'ao',ARS:'ar',AUD:'au',AWG:'aw',AZN:'az',BAM:'ba',BBD:'bb',BDT:'bd',BGN:'bg',BHD:'bh',BIF:'bi',BMD:'bm',BND:'bn',BOB:'bo',BRL:'br',BSD:'bs',BTN:'bt',BWP:'bw',BYN:'by',BZD:'bz',CAD:'ca',CDF:'cd',CHF:'ch',CLP:'cl',CNH:'cn',CNY:'cn',COP:'co',CRC:'cr',CUP:'cu',CVE:'cv',CZK:'cz',DJF:'dj',DKK:'dk',DOP:'do',DZD:'dz',EGP:'eg',ERN:'er',ETB:'et',EUR:'eu',FJD:'fj',FKP:'fk',FOK:'fo',GBP:'gb',GEL:'ge',GGP:'gg',GHS:'gh',GIP:'gi',GMD:'gm',GNF:'gn',GTQ:'gt',GYD:'gy',HKD:'hk',HNL:'hn',HRK:'hr',HTG:'ht',HUF:'hu',IDR:'id',ILS:'il',IMP:'im',INR:'in',IQD:'iq',IRR:'ir',ISK:'is',JEP:'je',JMD:'jm',JOD:'jo',JPY:'jp',KES:'ke',KGS:'kg',KHR:'kh',KID:'ki',KMF:'km',KRW:'kr',KWD:'kw',KYD:'ky',KZT:'kz',LAK:'la',LBP:'lb',LKR:'lk',LRD:'lr',LSL:'ls',LYD:'ly',MAD:'ma',MDL:'md',MGA:'mg',MKD:'mk',MMK:'mm',MNT:'mn',MOP:'mo',MRU:'mr',MUR:'mu',MVR:'mv',MWK:'mw',MXN:'mx',MYR:'my',MZN:'mz',NAD:'na',NGN:'ng',NIO:'ni',NOK:'no',NPR:'np',NZD:'nz',OMR:'om',PAB:'pa',PEN:'pe',PGK:'pg',PHP:'ph',PKR:'pk',PLN:'pl',PYG:'py',QAR:'qa',RON:'ro',RSD:'rs',RUB:'ru',RWF:'rw',SAR:'sa',SBD:'sb',SCR:'sc',SDG:'sd',SEK:'se',SGD:'sg',SHP:'sh',SLE:'sl',SLL:'sl',SOS:'so',SRD:'sr',SSP:'ss',STN:'st',SYP:'sy',SZL:'sz',THB:'th',TJS:'tj',TMT:'tm',TND:'tn',TOP:'to',TRY:'tr',TTD:'tt',TVD:'tv',TWD:'tw',TZS:'tz',UAH:'ua',UGX:'ug',USD:'us',UYU:'uy',UZS:'uz',VES:'ve',VND:'vn',VUV:'vu',WST:'ws',YER:'ye',ZAR:'za',ZMW:'zm',ZWG:'zw',ZWL:'zw'};
const SORTS=[['code','Kode A sampai Z'],['name','Nama A sampai Z'],['high','Nilai terbesar'],['low','Nilai terkecil']];
const ICONS={
 back:'M19 12H5M12 19l-7-7 7-7',
 refresh:'M21 12a9 9 0 1 1-2.64-6.36M21 4v5h-5',
 search:'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16M21 21l-4.3-4.3',
 star:'M12 3l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9z'
};
const SOURCES=[
 {id:'er',name:'ExchangeRate-API',link:'https://www.exchangerate-api.com',url:'https://open.er-api.com/v6/latest/IDR',
  parse:j=>{
   if(!j||j.result!=='success'||!j.rates||typeof j.rates!=='object')throw new Error('format');
   return {rates:cleanRates(j.rates,false),ts:(+j.time_last_update_unix||0)*1000,dateOnly:false};
  }},
 {id:'fa',name:'fawazahmed0/currency-api',link:'https://github.com/fawazahmed0/exchange-api',url:'https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/idr.json',parse:parseFawaz},
 {id:'fb',name:'fawazahmed0/currency-api',link:'https://github.com/fawazahmed0/exchange-api',url:'https://latest.currency-api.pages.dev/v1/currencies/idr.json',parse:parseFawaz}
];

function parseFawaz(j){
 const r=j&&j.idr;
 if(!r||typeof r!=='object')throw new Error('format');
 const upper={};
 Object.keys(r).forEach(k=>{upper[k.toUpperCase()]=r[k]});
 return {rates:cleanRates(upper,true),ts:Date.parse(j.date)||0,dateOnly:true};
}

const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const store={
 get(k,d){try{const v=localStorage.getItem(k);return v===null?d:JSON.parse(v)}catch(e){return d}},
 set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
};
const makeNames=l=>{try{return new Intl.DisplayNames([l],{type:'currency',fallback:'none'})}catch(e){return null}};
const namesId=makeNames('id'),namesEn=makeNames('en');
const nameOf=c=>EXTRA_NAMES[c]||(namesId&&namesId.of(c))||c;
const nameEn=c=>(namesEn&&namesEn.of(c))||'';
const knownCode=c=>!!(EXTRA_NAMES[c]||(namesId&&namesId.of(c)));

function cleanRates(src,strict){
 const out={};
 Object.keys(src).forEach(k=>{
  const v=+src[k];
  if(!/^[A-Z]{3}$/.test(k)||k==='IDR'||!isFinite(v)||v<=0)return;
  if(strict&&!knownCode(k))return;
  out[k]=v;
 });
 if(!Object.keys(out).length)throw new Error('empty');
 return out;
}

const formats={};
const numberFormat=d=>formats[d]||(formats[d]=new Intl.NumberFormat('id-ID',{minimumFractionDigits:Math.min(2,d),maximumFractionDigits:d}));
const fmt=v=>{
 if(!isFinite(v))return '-';
 const a=Math.abs(v);
 return numberFormat(a>=1e5?0:a>=100?2:a>=1?4:a>=.01?6:8).format(v);
};
const amountFormat=new Intl.NumberFormat('id-ID',{maximumFractionDigits:2});
const LOCALES={id:'id-ID',en:'en-US',zh:'zh-CN',es:'es-ES',hi:'hi-IN',ja:'ja-JP',fr:'fr-FR',ko:'ko-KR'};
const curLang=()=>{const l=window.I18N&&window.I18N.lang;return LOCALES[l]?l:'id'};
const dtCache={};
const dtf=(l,dateOnly)=>{
 const k=l+(dateOnly?'d':'t');
 return dtCache[k]||(dtCache[k]=new Intl.DateTimeFormat(LOCALES[l],dateOnly
  ?{timeZone:'UTC',day:'numeric',month:'short',year:'numeric'}
  :{timeZone:'Asia/Jakarta',day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit',hourCycle:l==='id'?'h23':undefined}));
};
const wib=(l,ms)=>dtf(l,false).format(new Date(ms)).replace(/,/g,'')+' WIB';
const ST={
 id:{w1:'Memuat kurs terbaru',w2:'Memperbarui kurs',off:'Kurs tidak tersedia',cache:'Tidak terhubung. Memakai data tersimpan.',mid:'Kurs tengah pasar',src:'Data sumber',chk:'Dicek',unk:'tanggal tidak diketahui'},
 en:{w1:'Loading latest rates',w2:'Updating rates',off:'Rates unavailable',cache:'Offline. Using saved data.',mid:'Mid-market rate',src:'Source data',chk:'Checked',unk:'date unknown'},
 zh:{w1:'正在加载最新汇率',w2:'正在更新汇率',off:'汇率不可用',cache:'已离线，正在使用已保存的数据。',mid:'市场中间价',src:'数据源时间',chk:'检查时间',unk:'日期未知'},
 es:{w1:'Cargando los tipos de cambio más recientes',w2:'Actualizando tipos de cambio',off:'Tipos de cambio no disponibles',cache:'Sin conexión. Usando datos guardados.',mid:'Tipo de cambio medio del mercado',src:'Datos de origen',chk:'Consultado',unk:'fecha desconocida'},
 hi:{w1:'ताज़ा दरें लोड हो रही हैं',w2:'दरें अपडेट हो रही हैं',off:'दरें उपलब्ध नहीं हैं',cache:'ऑफ़लाइन। सहेजा गया डेटा उपयोग हो रहा है।',mid:'बाज़ार की मध्य दर',src:'स्रोत डेटा',chk:'जाँच का समय',unk:'तारीख़ अज्ञात'},
 ja:{w1:'最新レートを読み込み中',w2:'レートを更新中',off:'レートを取得できません',cache:'オフラインです。保存済みのデータを使用しています。',mid:'市場仲値レート',src:'データ元の更新',chk:'確認',unk:'日付不明'},
 fr:{w1:'Chargement des derniers taux',w2:'Mise à jour des taux',off:'Taux indisponibles',cache:'Hors ligne. Données enregistrées utilisées.',mid:'Taux moyen du marché',src:'Données source',chk:'Vérifié',unk:'date inconnue'},
 ko:{w1:'최신 환율을 불러오는 중',w2:'환율을 업데이트하는 중',off:'환율을 사용할 수 없음',cache:'오프라인입니다. 저장된 데이터를 사용 중입니다.',mid:'시장 중간 환율',src:'원본 데이터',chk:'확인',unk:'날짜를 알 수 없음'}
};
const stamp=(d,l)=>!d.ts?ST[l].unk:d.dateOnly?dtf(l,true).format(new Date(d.ts)):wib(l,d.ts);

const parseAmount=raw=>{
 let s=String(raw||'').replace(/\s/g,'').replace(/^rp\.?/i,'');
 if(!s||!/^[\d.,]+$/.test(s))return NaN;
 const dots=(s.match(/\./g)||[]).length,commas=(s.match(/,/g)||[]).length;
 if(dots&&commas){
  const dec=s.lastIndexOf(',')>s.lastIndexOf('.')?',':'.';
  const thou=dec===','?'.':',';
  s=s.split(thou).join('').replace(dec,'.');
 }else if(dots>1||commas>1){
  s=s.replace(/[.,]/g,'');
 }else if(dots===1){
  const [a,b]=s.split('.');
  s=b.length===3&&a!=='0'&&a!==''?a+b:s;
 }else if(commas===1){
  const [a,b]=s.split(',');
  s=b.length===3&&a!=='0'&&a!==''?a+b:a+'.'+b;
 }
 const n=+s;
 return isFinite(n)&&n>=0&&n<=MAX_AMOUNT?n:NaN;
};

const prefs=Object.assign({amount:'1.000.000',dir:'from',sort:'code',fav:DEFAULT_FAV.slice()},store.get(PREF_KEY,{}));
if(!Array.isArray(prefs.fav))prefs.fav=DEFAULT_FAV.slice();
if(prefs.dir!=='to')prefs.dir='from';
if(!SORTS.some(s=>s[0]===prefs.sort))prefs.sort='code';
const savePrefs=()=>store.set(PREF_KEY,prefs);

const S={data:null,loading:false,error:'',offline:false,q:'',hl:''};
let root,scroller,inflight=null,isOpen=false,closeTimer=0,toastTimer=0,hlTimer=0;
const ORIG_TITLE=document.title;

const svg=(n,s)=>'<svg width="'+(s||18)+'" height="'+(s||18)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+ICONS[n]+'"/></svg>';
const $=s=>root.querySelector(s);
const hue=c=>{let h=0;for(const ch of c)h=(h*31+ch.charCodeAt(0))%360;return h};

const getJson=async url=>{
 const ctl=window.AbortController?new AbortController():null;
 const timer=setTimeout(()=>{if(ctl)ctl.abort()},TIMEOUT);
 try{
  const res=await fetch(url,{cache:'no-store',signal:ctl?ctl.signal:undefined});
  if(!res.ok)throw new Error('http '+res.status);
  return await res.json();
 }finally{clearTimeout(timer)}
};

const useData=(d,fromCache)=>{
 S.data=d;
 S.offline=!!fromCache;
};

const load=force=>{
 if(inflight)return inflight;
 const cached=store.get(CACHE_KEY,null);
 const valid=cached&&cached.rates&&typeof cached.rates==='object'&&cached.fetched;
 if(valid&&!S.data)useData(cached,false);
 if(!force&&valid&&Date.now()-cached.fetched<TTL){renderAll();return Promise.resolve()}
 S.loading=true;S.error='';renderAll();
 inflight=(async()=>{
  let ok=false;
  for(const src of SOURCES){
   try{
    const parsed=src.parse(await getJson(src.url));
    const d={rates:parsed.rates,ts:parsed.ts,dateOnly:parsed.dateOnly,source:src.name,link:src.link,fetched:Date.now()};
    store.set(CACHE_KEY,d);
    useData(d,false);
    ok=true;
    break;
   }catch(e){}
  }
  if(!ok){
   if(S.data)S.offline=true;
   else S.error='Kurs belum bisa dimuat. Cek koneksi internet, lalu coba lagi.';
  }
 })().finally(()=>{inflight=null;S.loading=false;renderAll();focusHighlight()});
 return inflight;
};

const rowsFor=()=>{
 if(!S.data)return [];
 const a=parseAmount(prefs.amount);
 return Object.keys(S.data.rates).map(c=>{
  const r=S.data.rates[c];
  return {c,r,n:nameOf(c),e:nameEn(c),out:prefs.dir==='from'?a*r:a/r};
 });
};

const matches=(row,q)=>!q||(row.c+' '+row.n+' '+row.e).toLowerCase().includes(q);
const sorter=()=>{
 const by={
  code:(x,y)=>x.c.localeCompare(y.c),
  name:(x,y)=>x.n.localeCompare(y.n,'id'),
  high:(x,y)=>(y.out||0)-(x.out||0),
  low:(x,y)=>(x.out||0)-(y.out||0)
 };
 return by[prefs.sort];
};

const badgeHtml=c=>{const iso=FLAGS[c],h=hue(c);return iso?'<span class="kr-b kr-fl" data-c="'+c+'" style="--h:'+h+'"><img src="https://flagcdn.com/w80/'+iso+'.png" alt="" width="44" height="44" loading="lazy" decoding="async" referrerpolicy="no-referrer"></span>':'<span class="kr-b" style="--h:'+h+'">'+c+'</span>'};
const onImgErr=e=>{const im=e.target;if(im.tagName!=='IMG')return;const b=im.parentNode;if(!b||!b.classList.contains('kr-fl'))return;b.classList.remove('kr-fl');b.textContent=b.dataset.c};
const rowHtml=d=>{
 const fav=prefs.fav.includes(d.c);
 const target=prefs.dir==='from'?d.c:'IDR';
 const valueText=fmt(d.out);
 const hl=S.hl===d.c?' hl':'';
 return '<li class="kr'+hl+'" data-c="'+d.c+'">'+
  '<button type="button" class="kr-row" data-act="copy" data-c="'+d.c+'" aria-label="Salin '+esc(valueText)+' '+target+'">'+
   badgeHtml(d.c)+
   '<span class="kr-n"><b>'+esc(d.n)+'</b><small>1 '+d.c+' = Rp '+fmt(1/d.r)+'</small></span>'+
   '<span class="kr-v"><b>'+esc(valueText)+'</b><small>'+target+'</small></span>'+
  '</button>'+
  '<button type="button" class="kr-s" data-act="star" data-c="'+d.c+'" aria-pressed="'+fav+'" aria-label="'+(fav?'Hapus ':'Jadikan favorit ')+d.c+(fav?' dari favorit':'')+'">'+svg('star',20)+'</button>'+
 '</li>';
};

const skeleton=()=>Array(8).fill('<li class="kr-sk" aria-hidden="true"><i style="width:44px;height:44px"></i><i style="flex:1;height:34px"></i><i style="width:90px;height:34px"></i></li>').join('');

const section=(title,count,items)=>'<h2 class="kr-h">'+esc(title)+'<small>'+count+' mata uang</small></h2><ul>'+items.map(rowHtml).join('')+'</ul>';

const listHtml=()=>{
 if(S.error&&!S.data)return '<div class="kr-empty"><b>Kurs tidak tersedia</b><span>'+esc(S.error)+'</span><button type="button" class="kr-btn" data-act="refresh">Coba lagi</button></div>';
 if(!S.data)return '<ul>'+skeleton()+'</ul>';
 const q=S.q.trim().toLowerCase(),sort=sorter();
 const all=rowsFor().filter(r=>matches(r,q));
 if(!all.length)return '<div class="kr-empty"><b>Mata uang tidak ditemukan</b><span>Coba kode seperti USD, atau nama seperti dolar, yen, atau ringgit.</span></div>';
 if(q)return section('Hasil pencarian',all.length,all.slice().sort(sort));
 const favs=prefs.fav.map(c=>all.find(r=>r.c===c)).filter(Boolean);
 const rest=all.filter(r=>!prefs.fav.includes(r.c)).sort(sort);
 return (favs.length?section('Favorit',favs.length,favs):'')+(rest.length?section('Semua mata uang',rest.length,rest):'');
};

const statusHtml=()=>{
 const l=curLang(),T=ST[l];
 let cls='kr-dot',text;
 if(S.loading&&!S.data){cls+=' wait';text=T.w1}
 else if(S.loading){cls+=' wait';text=T.w2}
 else if(S.error&&!S.data){cls+=' off';text=T.off}
 else if(S.offline&&S.data){cls+=' off';text=T.cache+' '+T.src+': '+stamp(S.data,l)}
 else if(S.data){
  text=T.mid+' \u00b7 '+T.src+': '+stamp(S.data,l);
  if(S.data.fetched)text+=' \u00b7 '+T.chk+': '+wib(l,S.data.fetched);
 }else text='';
 return '<i class="'+cls+'"></i><span data-i18n-skip>'+esc(text)+'</span>';
};

const hintHtml=()=>{
 const a=parseAmount(prefs.amount);
 if(!String(prefs.amount).trim())return {t:'Ketik jumlah yang ingin dikonversi.',bad:false};
 if(isNaN(a))return {t:'Jumlah tidak valid. Pakai angka saja, misalnya 1.500.000 atau 2500,75.',bad:true};
 return {t:prefs.dir==='from'?'Rp '+amountFormat.format(a)+' dihitung ke semua mata uang di bawah.':'Jumlah '+amountFormat.format(a)+' dihitung dalam tiap mata uang, hasilnya dalam Rupiah.',bad:false};
};

const renderList=()=>{const el=$('#krList');if(el)el.innerHTML=listHtml()};
const renderStatus=()=>{
 const el=$('#krStat');if(el)el.innerHTML=statusHtml();
 const btn=$('.kr-rf');
 if(btn){btn.disabled=S.loading;btn.classList.toggle('spin',S.loading)}
};
const renderHint=()=>{
 const el=$('#krHint'),h=hintHtml();
 if(el){el.textContent=h.t;el.classList.toggle('bad',h.bad)}
};
const renderFooter=()=>{
 const el=$('#krFt');
 if(!el)return;
 const src=S.data?{name:S.data.source||SOURCES[0].name,link:S.data.link||SOURCES[0].link}:SOURCES[0];
 el.innerHTML='Kurs tengah pasar dari <a href="'+esc(src.link)+'" target="_blank" rel="noopener noreferrer">'+esc(src.name)+'</a>. Bank dan money changer memakai kurs jual dan beli yang berbeda dari kurs tengah, jadi pakai angka ini sebagai acuan saja.';
};
const renderAll=()=>{
 if(!root)return;
 renderStatus();renderHint();renderList();renderFooter();
};

const build=()=>{
 root=document.createElement('div');
 root.id='kurs';root.hidden=true;
 root.setAttribute('role','region');root.setAttribute('aria-label','Aplikasi kurs Rupiah');
 root.innerHTML=
  '<div class="kr-bar"><button type="button" class="kr-x" data-act="exit" aria-label="Kembali ke website">'+svg('back')+'<span>Website</span></button>'+
  '<div class="kr-ttl">Kurs Rupiah</div>'+
  '<button type="button" class="kr-rf" data-act="refresh" aria-label="Perbarui kurs">'+svg('refresh')+'</button></div>'+
  '<div class="kr-main" tabindex="-1"><div class="kr-in">'+
   '<div class="kr-tools"><label class="kr-q">'+svg('search')+'<input id="krQ" type="search" autocomplete="off" placeholder="Cari kode atau nama, misalnya USD atau yen" aria-label="Cari mata uang"></label>'+
   '<select class="kr-sort" id="krSort" aria-label="Urutkan daftar">'+SORTS.map(s=>'<option value="'+s[0]+'">'+s[1]+'</option>').join('')+'</select></div>'+
   '<h1>Rupiah ke semua mata uang</h1>'+
   '<label class="kr-field" for="krAmt"><span class="kr-cur" id="krCur"></span><input id="krAmt" class="kr-amt" type="text" inputmode="decimal" autocomplete="off" spellcheck="false" placeholder="0" aria-describedby="krHint"></label>'+
   '<p class="kr-hint" id="krHint" role="status"></p>'+
   '<div class="kr-ctl"><div class="kr-seg" role="group" aria-label="Arah konversi"><button type="button" data-act="dir" data-d="from">Dari Rupiah</button><button type="button" data-act="dir" data-d="to">Ke Rupiah</button></div>'+
   '<div class="kr-chips" role="group" aria-label="Jumlah cepat">'+QUICK.map(v=>'<button type="button" class="kr-chip" data-act="quick" data-v="'+v+'">'+numberFormat(0).format(v)+'</button>').join('')+'</div></div>'+
   '<div class="kr-stat" id="krStat" aria-live="polite"></div>'+
   '<div class="kr-panel" id="krList"></div>'+
   '<p class="kr-ft" id="krFt"></p>'+
  '</div></div><div class="kr-toast" id="krToast" role="status" aria-live="polite"></div>';
 document.body.appendChild(root);
 scroller=$('.kr-main');
 syncControls();
};

const syncControls=()=>{
 $('#krAmt').value=prefs.amount;
 $('#krCur').textContent=prefs.dir==='from'?'Rp':'\u00a4';
 $('#krSort').value=prefs.sort;
 root.querySelectorAll('[data-act=dir]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.d===prefs.dir)));
};

const toast=msg=>{
 const el=$('#krToast');
 if(!el)return;
 el.textContent=msg;el.classList.add('on');
 clearTimeout(toastTimer);
 toastTimer=setTimeout(()=>el.classList.remove('on'),1800);
};

const copyText=async text=>{
 try{await navigator.clipboard.writeText(text);return true}catch(e){}
 try{
  const ta=document.createElement('textarea');
  ta.value=text;ta.setAttribute('readonly','');ta.style.cssText='position:fixed;opacity:0;top:0;left:0';
  root.appendChild(ta);ta.select();
  const ok=document.execCommand('copy');
  ta.remove();
  return ok;
 }catch(e){return false}
};

const focusHighlight=()=>{
 if(!S.hl||!root)return;
 const el=root.querySelector('.kr[data-c="'+S.hl+'"]');
 if(!el)return;
 el.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
 clearTimeout(hlTimer);
 hlTimer=setTimeout(()=>{S.hl='';el.classList.remove('hl')},2600);
};

const open=()=>{
 clearTimeout(closeTimer);
 if(isOpen)return;
 isOpen=true;root.hidden=false;
 document.documentElement.classList.add('kurs-open');
 requestAnimationFrame(()=>requestAnimationFrame(()=>root.classList.add('on')));
 document.title='Kurs Rupiah | '+ORIG_TITLE.split('|')[0].trim();
 document.dispatchEvent(new CustomEvent('kurs-toggle',{detail:true}));
 scroller.focus({preventScroll:true});
};
const close=()=>{
 if(!isOpen)return;
 isOpen=false;
 root.classList.remove('on');
 document.documentElement.classList.remove('kurs-open');
 document.title=ORIG_TITLE;
 document.dispatchEvent(new CustomEvent('kurs-toggle',{detail:false}));
 closeTimer=setTimeout(()=>{if(!isOpen)root.hidden=true},380);
};
const exit=()=>{
 if(ROUTE.test(location.pathname))RT.go('/',true);
 close();
};

const route=()=>{
 const m=location.pathname.match(ROUTE);
 if(!m){close();return}
 S.hl=(m[1]||'').toUpperCase();
 open();
 renderAll();
 load(false).then(focusHighlight);
 if(!inflight)focusHighlight();
};

const onClick=e=>{
 const b=e.target.closest('[data-act]');
 if(!b)return;
 const act=b.dataset.act;
 if(act==='exit')exit();
 else if(act==='refresh')load(true);
 else if(act==='dir'){
  prefs.dir=b.dataset.d;savePrefs();syncControls();renderHint();renderList();
 }else if(act==='quick'){
  prefs.amount=numberFormat(0).format(+b.dataset.v);savePrefs();syncControls();renderHint();renderList();
 }else if(act==='star'){
  const c=b.dataset.c,i=prefs.fav.indexOf(c);
  if(i>-1)prefs.fav.splice(i,1);else prefs.fav.push(c);
  savePrefs();renderList();
 }else if(act==='copy'){
  const d=rowsFor().find(r=>r.c===b.dataset.c);
  if(!d||!isFinite(d.out))return;
  const target=prefs.dir==='from'?d.c:'IDR',text=fmt(d.out)+' '+target;
  copyText(text).then(ok=>toast(ok?'Disalin: '+text:'Tidak bisa menyalin otomatis'));
 }
};

const onInput=e=>{
 if(e.target.id==='krAmt'){prefs.amount=e.target.value;savePrefs();renderHint();renderList()}
 else if(e.target.id==='krQ'){S.q=e.target.value;renderList()}
};
const onChange=e=>{
 if(e.target.id==='krSort'){prefs.sort=e.target.value;savePrefs();renderList()}
};

const init=()=>{
 build();
 root.addEventListener('click',onClick);
 root.addEventListener('input',onInput);
 root.addEventListener('change',onChange);
 root.addEventListener('error',onImgErr,true);
 document.addEventListener('keydown',e=>{
  if(!isOpen||e.key!=='Escape'||document.querySelector('.gs-sb.gs-open'))return;
  e.preventDefault();exit();
 });
 addEventListener('routechange',route);
 document.addEventListener('lang-change',()=>{if(root)renderStatus()});
 window.KURSX={open:()=>{RT.go('/kurs')},exit,isOpen:()=>isOpen,url:c=>'/kurs'+(c?'/'+encodeURIComponent(c):'')};
 if(ROUTE.test(location.pathname))route();
};

if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
