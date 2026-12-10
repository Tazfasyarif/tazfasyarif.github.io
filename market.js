/* Market Monitor: dashboard pasar crypto real-time di bawah grafik Hard Skill.
   Data: Binance Spot, endpoint publik khusus data pasar (gratis, tanpa API key):
     REST  https://data-api.binance.vision/api/v3   (klines, ticker/24hr)
     WS    wss://data-stream.binance.vision/stream  (ticker + kline, dorong data tiap ~1 detik)
   Chart: TradingView Lightweight Charts v5 (vendor/, Apache-2.0; logo atribusi dibiarkan tampil).
   Hemat: pustaka chart dan koneksi baru dimuat saat kartu mendekati layar. Koneksi ditutup saat kartu keluar layar
   atau tab disembunyikan, lalu data yang terlewat diisi ulang saat kembali.
   Opsional: window.SITE.market = { symbols:[{s:'BTCUSDT',n:'Bitcoin'}], interval:'15m' } mengganti daftar bawaan. */
(function(){
'use strict';
const root=document.getElementById('market');
if(!root)return;
const LIB='vendor/lightweight-charts.standalone.production.js?v=5.4.0',
 REST='https://data-api.binance.vision/api/v3',WSU='wss://data-stream.binance.vision/stream',LSK='mk:v1',
 UP='#2ebd85',DN='#f6465d',
 TFS=[['1m','1m'],['5m','5m'],['15m','15m'],['1h','1H'],['4h','4H'],['1d','1D']],
 DEF=[{s:'BTCUSDT',n:'Bitcoin'},{s:'ETHUSDT',n:'Ethereum'},{s:'BNBUSDT',n:'BNB'},{s:'SOLUSDT',n:'Solana'},{s:'XRPUSDT',n:'XRP'},{s:'DOGEUSDT',n:'Dogecoin'},{s:'PAXGUSDT',n:'Emas (PAXG)',c:'XAU'}],
 NOTES={PAXGUSDT:'PAXG adalah token yang dijamin 1 troy ounce emas fisik per token. Harganya mengikuti emas, tapi bukan angka spot XAU/USD yang persis sama.'};

/* ---------- util ---------- */
const $=(s,r)=>(r||root).querySelector(s),$$=(s,r)=>[...(r||root).querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const base=s=>s.replace(/(USDT|USDC|FDUSD|BUSD|IDR|BTC|ETH)$/,'')||s;
/* Ikon koin asli (SVG lokal di vendor/coins, lisensi di sana). Koin tanpa ikon atau gambar gagal dimuat memakai badge huruf. */
const COINS=new Set('1inch aave act ada agix ai algo apt ar arb ark atom audio avax axs bat bch blast blur bnb btc c98 cake celo cfx chz ckb comp cow crv cyber dai dash doge dot dydx edu egld enj ens eos etc eth fdusd fet fida fil flow ftm gala gas glm gmx grt hbar hnt hook icp icx id imx iota jasmy jup kas kava ksm ldo lever link lpt lqty lrc ltc luna lunc mana mask matic mav metis mina mkr move near neo nexo nkn ocean om omni one ont op ordi osmo paxg pendle people pepe pha pixel pol polyx portal pyth qnt qtum ray rlc rndr rose rpl rune rvn sand sats sei sfp shib skl snx sol srm ssv strk stx sui sushi sys tao the theta tia tlm ton trb tru trx twt uma uni usdc usdt ustc vet waves wbtc xai xaut xem xlm xmr xrp xtz xvs yfi ygg zec zil zrx'.split(' ')),
 icoHtml=x=>{const k=base(x.s).toLowerCase();return COINS.has(k)?'<img class="mk-ci" src="vendor/coins/'+k+'.svg" alt="" loading="lazy" decoding="async" draggable="false">':esc(x.c.slice(0,4))},
 icoSet=(el,x)=>{if(!el)return;const h=icoHtml(x);el.classList.toggle('has',h.charAt(0)==='<');if(el.dataset.k!==x.s){el.dataset.k=x.s;el.innerHTML=h}};
window.MK_COINS=COINS;
const pair=s=>/(USDT|USDC|FDUSD|BUSD)$/.test(s)?s.replace(/(USDT|USDC|FDUSD|BUSD)$/,'/$1'):s;
const hue=s=>{let h=0;for(const c of s)h=(h*31+c.charCodeAt(0))%360;return h};
const NF={},nf=d=>NF[d]||(NF[d]=new Intl.NumberFormat('en-US',{minimumFractionDigits:d,maximumFractionDigits:d}));
const dp=p=>!(p>0)?2:p>=100?2:p>=1?3:p>=.1?4:p>=.01?5:6;
const fp=(p,d)=>isFinite(p)?nf(d==null?dp(p):d).format(p):'-';
const CF=new Intl.NumberFormat('en-US',{notation:'compact',maximumFractionDigits:2});
const fv=v=>isFinite(v)?'$'+CF.format(v):'-';
const fpc=p=>isFinite(p)?(p>0?'+':'')+p.toFixed(2)+'%':'-';
const TZ='Asia/Jakarta',DF=(l,o)=>new Intl.DateTimeFormat(l,Object.assign({timeZone:TZ},o));
const fHM=DF('en-GB',{hour:'2-digit',minute:'2-digit',hour12:false}),fHMS=DF('en-GB',{hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false}),
 fDay=DF('id-ID',{day:'numeric',month:'short'}),fMon=DF('id-ID',{month:'short'}),fYr=DF('id-ID',{year:'numeric'});
const fFull=t=>{const d=new Date(t*1000);return fDay.format(d)+' '+fHM.format(d)+' WIB'};

/* ---------- konfigurasi dan state ---------- */
const cfg=()=>{const m=(window.SITE&&window.SITE.market)||{};
 let l=(Array.isArray(m.symbols)&&m.symbols.length?m.symbols:DEF).map(x=>typeof x==='string'?{s:x}:x)
  .filter(x=>x&&/^[A-Z0-9]{5,20}$/.test(x.s)).slice(0,12).map(x=>({s:x.s,n:x.n||base(x.s),c:x.c||base(x.s)}));
 if(!l.length)l=DEF.map(x=>({s:x.s,n:x.n,c:x.c||base(x.s)}));
 return {list:l,iv:TFS.some(t=>t[0]===m.interval)?m.interval:'15m'}};
const C=cfg();
const saved=()=>{try{return JSON.parse(localStorage.getItem(LSK))||{}}catch(e){return {}}};
const st=Object.assign({sym:C.list[0].s,iv:C.iv,type:'candle'},saved());
if(!C.list.some(x=>x.s===st.sym))st.sym=C.list[0].s;
if(!TFS.some(t=>t[0]===st.iv))st.iv=C.iv;
if(st.type!=='area')st.type='candle';
const save=()=>{try{localStorage.setItem(LSK,JSON.stringify({sym:st.sym,iv:st.iv,type:st.type}))}catch(e){}};
const T={},SP={},meta=s=>C.list.find(x=>x.s===s)||{s,n:base(s),c:base(s)};
let chart=null,candleS=null,areaS=null,volS=null;
let vis=false,running=false,started=false,ready=false,req=0,mid=0;
let ws=null,tries=0,rt=0,wd=0,clk=0,lastMsg=0,lastOk=0;

/* ---------- tampilan ---------- */
const rowHtml=x=>'<li><button type="button" class="mk-r" data-s="'+x.s+'" aria-pressed="false"><span class="mk-ic'+(COINS.has(base(x.s).toLowerCase())?' has':'')+'" data-k="'+x.s+'" style="--h:'+hue(x.s)+'">'+icoHtml(x)+'</span>'+
 '<span class="mk-nm"><b>'+esc(x.n)+'</b><small>'+esc(pair(x.s))+'</small></span>'+
 '<svg class="mk-sp" viewBox="0 0 64 22" preserveAspectRatio="none" aria-hidden="true"><polyline points=""/></svg>'+
 '<span class="mk-rp"><b>-</b><small>-</small></span></button></li>';
function build(){
 root.innerHTML=
 '<div class="mk-top"><span class="mk-dots"><i></i><i></i><i></i></span><span class="mk-cmd">root@portfolio:~$ <b>./market-monitor</b> --live</span><span class="mk-clk" id="mkClk" aria-hidden="true"></span><span class="mk-pill" id="mkSt" role="status" aria-live="polite"><i></i><b>Menghubungkan</b></span></div>'+
 '<div class="mk-body"><aside class="mk-wl" aria-label="Daftar pasar"><div class="mk-wh"><span>Watchlist</span><small>24 jam</small></div><ul class="mk-list" id="mkList">'+C.list.map(rowHtml).join('')+'</ul></aside>'+
 '<section class="mk-main"><div class="mk-hd"><div class="mk-id"><span class="mk-ic" id="mkIc"></span><div><h3 id="mkNm"></h3><small id="mkPr"></small></div></div>'+
 '<div class="mk-quote"><div class="mk-big" id="mkBig">-</div><div class="mk-chg" id="mkChg">-</div></div></div>'+
 '<div class="mk-stats"><div><small>Tertinggi 24j</small><b id="mkHi">-</b></div><div><small>Terendah 24j</small><b id="mkLo">-</b></div><div><small>Volume 24j</small><b id="mkVo">-</b></div></div>'+
 '<div class="mk-bar"><div class="mk-tabs" role="tablist" aria-label="Timeframe">'+TFS.map(t=>'<button type="button" role="tab" data-iv="'+t[0]+'" aria-selected="false">'+t[1]+'</button>').join('')+'</div>'+
 '<div class="mk-type" role="group" aria-label="Jenis chart"><button type="button" data-type="candle" aria-pressed="false">Candle</button><button type="button" data-type="area" aria-pressed="false">Area</button></div></div>'+
 '<div class="mk-chart" id="mkChart"><div class="mk-ov" id="mkOv"></div></div><p class="mk-note" id="mkNote" hidden></p></section></div>'+
 '<div class="mk-foot"><span>Data: Binance Spot, harga real-time lewat WebSocket. Waktu WIB. Bukan saran investasi.</span><a href="https://www.tradingview.com/lightweight-charts/" target="_blank" rel="noopener noreferrer">Chart: TradingView Lightweight Charts™</a></div>';
 overlay('load');markSel();markTf();markType();paintHead();setSt('connecting');tickClock();
}
root.addEventListener('error',e=>{const t=e.target;if(!t||t.tagName!=='IMG'||!t.classList.contains('mk-ci'))return;const p=t.parentElement;if(!p)return;p.classList.remove('has');p.textContent=(meta(p.dataset.k||'').c||'').slice(0,4)},true);
function setSt(k){const p=$('#mkSt');if(!p)return;
 const m={connecting:['','Menghubungkan'],live:['live','Live'],retry:['retry','Menyambung ulang'],pause:['','Jeda'],off:['off','Offline']}[k]||['',k];
 p.className='mk-pill '+m[0];$('b',p).textContent=m[1]}
function overlay(mode,msg){const o=$('#mkOv');if(!o)return;
 if(!mode){o.hidden=true;o.innerHTML='';return}
 o.hidden=false;
 o.innerHTML=mode==='load'?'<div class="mk-sk"><i></i><i></i><i></i><i></i></div>':
  '<div class="mk-er"><b>Data belum bisa dimuat</b><span>'+esc(msg||'Coba lagi sebentar.')+'</span><button type="button" class="mk-rt" data-act="retry">Coba lagi</button></div>'}
const markSel=()=>$$('.mk-r').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.s===st.sym)));
const markTf=()=>$$('.mk-tabs button').forEach(b=>b.setAttribute('aria-selected',String(b.dataset.iv===st.iv)));
const markType=()=>$$('.mk-type button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.type===st.type)));
const flash=(el,t)=>{if(!el||!t||!t.fl)return;el.classList.remove('f-up','f-dn');void el.offsetWidth;el.classList.add(t.fl>0?'f-up':'f-dn')};
function spark(a,last){const v=a.slice();if(isFinite(last))v[v.length-1]=last;
 const mn=Math.min.apply(null,v),mx=Math.max.apply(null,v),r=mx-mn||1;
 return {pts:v.map((y,i)=>(i/(v.length-1)*64).toFixed(1)+','+(20-(y-mn)/r*18).toFixed(1)).join(' '),dn:v[v.length-1]<v[0]}}
function paintRow(s){const li=$('.mk-r[data-s="'+s+'"]');if(!li)return;const t=T[s]||{};
 if(isFinite(t.p)){const b=$('.mk-rp b',li),g=$('.mk-rp small',li);b.textContent=fp(t.p);g.textContent=fpc(t.pct);g.className=t.pct>=0?'up':'dn';flash(b,t)}
 const a=SP[s];if(a&&a.length>1){const sp=$('.mk-sp',li),o=spark(a,t.p);$('polyline',sp).setAttribute('points',o.pts);sp.setAttribute('class','mk-sp'+(o.dn?' dn':''))}}
function paintHead(){const m=meta(st.sym),t=T[st.sym]||{},ic=$('#mkIc');if(!ic)return;
 icoSet(ic,m);ic.style.setProperty('--h',hue(st.sym));
 $('#mkNm').textContent=m.n;$('#mkPr').textContent=pair(st.sym)+' · Spot';
 const big=$('#mkBig');
 if(isFinite(t.p)){big.textContent=fp(t.p);flash(big,t);
  const c=$('#mkChg');c.className='mk-chg '+(t.pct>=0?'up':'dn');c.textContent=fpc(t.pct)+'  ('+(t.chg>0?'+':'')+fp(t.chg,dp(t.p))+')';
  $('#mkHi').textContent=fp(t.hi);$('#mkLo').textContent=fp(t.lo);$('#mkVo').textContent=fv(t.vol)}
 const n=$('#mkNote'),x=NOTES[st.sym];n.hidden=!x;n.textContent=x||''}
let dirty=new Set(),sched=false;
function mark(s){dirty.add(s);if(!sched){sched=true;requestAnimationFrame(flush)}}
function flush(){sched=false;const d=dirty;dirty=new Set();
 d.forEach(s=>{paintRow(s);if(s===st.sym)paintHead();if(T[s])T[s].fl=0})}
function tickClock(){const c=$('#mkClk');if(c)c.textContent=fHMS.format(new Date())+' WIB'}

/* ---------- data (REST) ---------- */
async function getJSON(u,ms){const ac=window.AbortController?new AbortController():null,t=setTimeout(()=>{if(ac)ac.abort()},ms||10000);
 try{const r=await fetch(u,{signal:ac?ac.signal:undefined,cache:'no-store'});
  if(!r.ok){const e=new Error('HTTP '+r.status);e.status=r.status;throw e}return await r.json()}
 finally{clearTimeout(t)}}
const errMsg=e=>e&&e.status===451?'Binance memblokir akses dari wilayah atau jaringan ini.':e&&e.status===429?'Terlalu banyak permintaan. Tunggu sebentar.':'Periksa koneksi internet, atau Binance diblokir di jaringan ini.';
async function loadWatch(){
 try{const r=await getJSON(REST+'/ticker/24hr?symbols='+encodeURIComponent(JSON.stringify(C.list.map(x=>x.s))));
  r.forEach(d=>{const o=T[d.symbol]||(T[d.symbol]={});o.p=+d.lastPrice;o.pct=+d.priceChangePercent;o.chg=+d.priceChange;o.hi=+d.highPrice;o.lo=+d.lowPrice;o.vol=+d.quoteVolume;o.fl=0});
  C.list.forEach(x=>paintRow(x.s));paintHead()}catch(e){}}
async function loadSpark(){
 await Promise.all(C.list.map(async x=>{try{const r=await getJSON(REST+'/klines?symbol='+x.s+'&interval=1h&limit=24');SP[x.s]=r.map(k=>+k[4]);paintRow(x.s)}catch(e){}}))}
function setPrec(p){if(!candleS)return;const d=dp(p),o={priceFormat:{type:'price',precision:d,minMove:1/Math.pow(10,d)}};candleS.applyOptions(o);areaS.applyOptions(o)}
async function loadKlines(quiet){const my=++req,sym=st.sym,iv=st.iv;
  if(!quiet){overlay('load');ready=false}
 try{const r=await getJSON(REST+'/klines?symbol='+sym+'&interval='+iv+'&limit=500');
  if(my!==req)return;
  const cs=r.map(k=>({time:Math.floor(k[0]/1000),open:+k[1],high:+k[2],low:+k[3],close:+k[4]})),
   vs=r.map(k=>({time:Math.floor(k[0]/1000),value:+k[5],color:(+k[4]>=+k[1]?UP:DN)+'55'}));
  setPrec(cs.length?cs[cs.length-1].close:(T[sym]||{}).p);
  candleS.setData(cs);areaS.setData(cs.map(c=>({time:c.time,value:c.close})));volS.setData(vs);
  if(!quiet&&cs.length)chart.timeScale().setVisibleLogicalRange({from:Math.max(0,cs.length-110),to:cs.length+6});
  ready=true;overlay(null);lastOk=Date.now()}
 catch(e){if(my!==req)return;if(!quiet||!lastOk)overlay('err',errMsg(e))}}

/* ---------- chart ---------- */
function buildChart(){const L=window.LightweightCharts,box=$('#mkChart');
 chart=L.createChart(box,{autoSize:true,
  layout:{background:{type:L.ColorType.Solid,color:'transparent'},textColor:'#8f9bbd',fontFamily:getComputedStyle(root).fontFamily,fontSize:11},
  grid:{vertLines:{color:'rgba(255,255,255,.035)'},horzLines:{color:'rgba(255,255,255,.05)'}},
  rightPriceScale:{borderVisible:false,scaleMargins:{top:.08,bottom:.24}},
  timeScale:{borderVisible:false,timeVisible:true,secondsVisible:false,rightOffset:6,barSpacing:9,
   tickMarkFormatter:(t,type)=>{const d=new Date(t*1000);return type===0?fYr.format(d):type===1?fMon.format(d):type===2?fDay.format(d):fHM.format(d)}},
  localization:{timeFormatter:fFull},
  crosshair:{mode:L.CrosshairMode.Normal,vertLine:{color:'rgba(160,185,255,.35)',labelBackgroundColor:'#26304f'},horzLine:{color:'rgba(160,185,255,.35)',labelBackgroundColor:'#26304f'}}});
 candleS=chart.addSeries(L.CandlestickSeries,{upColor:UP,downColor:DN,borderVisible:false,wickUpColor:UP,wickDownColor:DN,visible:st.type==='candle'});
 const ac=getComputedStyle(root).getPropertyValue('--g1').trim()||'#6aa6ff';
 areaS=chart.addSeries(L.AreaSeries,{lineColor:ac,lineWidth:2,topColor:ac+'55',bottomColor:ac+'00',visible:st.type==='area'});
 volS=chart.addSeries(L.HistogramSeries,{priceFormat:{type:'volume'},priceScaleId:'vol',lastValueVisible:false,priceLineVisible:false});
 chart.priceScale('vol').applyOptions({scaleMargins:{top:.82,bottom:0}})}
function liveCandle(k){const time=Math.floor(+k.t/1000),o=+k.o,h=+k.h,l=+k.l,c=+k.c,v=+k.v;
 if(!candleS||!ready)return;
 try{candleS.update({time,open:o,high:h,low:l,close:c});areaS.update({time,value:c});volS.update({time,value:v,color:(c>=o?UP:DN)+'55'})}catch(e){}}

/* ---------- koneksi realtime (WebSocket) ---------- */
const klStream=()=>st.sym.toLowerCase()+'@kline_'+st.iv;
const streams=()=>C.list.map(x=>x.s.toLowerCase()+'@ticker').concat(klStream());
const send=(method,params)=>{if(ws&&ws.readyState===1){try{ws.send(JSON.stringify({method,params,id:++mid}));return true}catch(e){}}return false};
function onMsg(raw){let m;try{m=JSON.parse(raw)}catch(e){return}
 const d=m&&m.data;if(!d)return;
 if(d.e==='24hrTicker'){const t=T[d.s]||(T[d.s]={}),p=+d.c;
  if(isFinite(t.p)&&p!==t.p)t.fl=p>t.p?1:-1;
  t.p=p;t.pct=+d.P;t.chg=+d.p;t.hi=+d.h;t.lo=+d.l;t.vol=+d.q;mark(d.s)}
 else if(d.e==='kline'&&d.s===st.sym&&d.k&&d.k.i===st.iv)liveCandle(d.k)}
function connect(){
 if(ws||!running)return;
 let s;try{s=new WebSocket(WSU+'?streams='+streams().join('/'))}catch(e){retry();return}
 ws=s;
 s.onopen=()=>{if(ws!==s)return;const gap=Date.now()-lastMsg;tries=0;lastMsg=Date.now();setSt('live');startWd();
  if(lastOk&&gap>6000){loadKlines(true);loadWatch()}}
 s.onmessage=e=>{lastMsg=Date.now();onMsg(e.data)};
 s.onerror=()=>{try{s.close()}catch(e){}};
 s.onclose=()=>{if(ws===s)ws=null;stopWd();if(running)retry()}}
function retry(){if(!running)return;clearTimeout(rt);
 const n=tries++;setSt(n>=6?'off':'retry');
 rt=setTimeout(connect,Math.min(30000,1000*Math.pow(2,Math.min(n,5)))+Math.random()*400)}
function closeWs(){clearTimeout(rt);stopWd();const s=ws;ws=null;if(s){s.onclose=s.onerror=s.onmessage=s.onopen=null;try{s.close()}catch(e){}}}
function startWd(){stopWd();wd=setInterval(()=>{if(ws&&Date.now()-lastMsg>15000){const s=ws;try{s.close()}catch(e){}}},5000)}
function stopWd(){clearInterval(wd);wd=0}

/* ---------- pemuatan pustaka dan siklus hidup ---------- */
let libP=null;
const loadLib=()=>libP||(libP=new Promise((res,rej)=>{
 if(window.LightweightCharts)return res();
 const s=document.createElement('script');s.src=LIB;s.onload=res;s.onerror=()=>{libP=null;rej(new Error('lib'))};document.head.appendChild(s)}));
async function init(){setSt('connecting');
 try{await loadLib()}catch(e){started=false;setSt('off');overlay('err','Pustaka chart gagal dimuat. Periksa koneksi internet.');return}
 if(!chart)buildChart();
 await Promise.all([loadWatch(),loadKlines()]);
 if(running)connect();
 setTimeout(loadSpark,500)}
function resume(){if(!vis||document.hidden||running)return;
 running=true;clearInterval(clk);clk=setInterval(tickClock,1000);tickClock();
 if(!started){started=true;init();return}
 setSt('connecting');loadKlines(true);loadWatch();connect()}
function pause(){if(!running)return;running=false;clearInterval(clk);closeWs();setSt('pause')}
function retryAll(){tries=0;overlay('load');closeWs();setSt('connecting');
 if(!started||!chart){started=true;init();return}
 Promise.all([loadWatch(),loadKlines()]).then(()=>{if(running)connect()})}

/* ---------- aksi pengguna ---------- */
function rewire(o,n){if(o!==n){send('UNSUBSCRIBE',[o]);send('SUBSCRIBE',[n])}}
function pick(s){if(s===st.sym)return;const o=klStream();st.sym=s;save();markSel();paintHead();
 if((T[s]||{}).p)setPrec(T[s].p);rewire(o,klStream());if(chart)loadKlines();}
function setTf(iv){if(iv===st.iv)return;const o=klStream();st.iv=iv;save();markTf();rewire(o,klStream());if(chart)loadKlines()}
function setType(t){if(t===st.type)return;st.type=t;save();markType();if(candleS){candleS.applyOptions({visible:t==='candle'});areaS.applyOptions({visible:t==='area'})}}
root.addEventListener('click',e=>{
 const r=e.target.closest('.mk-r');if(r){pick(r.dataset.s);return}
 const tf=e.target.closest('.mk-tabs button');if(tf){setTf(tf.dataset.iv);return}
 const ty=e.target.closest('.mk-type button');if(ty){setType(ty.dataset.type);return}
 if(e.target.closest('[data-act="retry"]'))retryAll()});

/* ---------- mulai ---------- */
try{
 build();
 if('IntersectionObserver' in window){
  new IntersectionObserver(es=>{es.forEach(x=>{vis=x.isIntersecting;vis?resume():pause()})},{rootMargin:'400px 0px'}).observe(root)}
 else{vis=true;resume()}
 document.addEventListener('visibilitychange',()=>{document.hidden?pause():resume()})
}catch(e){root.innerHTML=''}
})();
