const fs=require('fs');
const path=require('path');
const crypto=require('crypto');

const root=path.resolve(__dirname,'..');
const licenseFile=path.join(root,'LICENSE');
const guardFile=path.join(root,'js','license-guard.js');
const loaderFile=path.join(root,'js','site-loader.js');
const indexFile=path.join(root,'index.html');
const MUST=[
  'Attribution Source License',
  'Copyright (c) 2026 Tazfa Syarif',
  'https://github.com/Tazfasyarif/tazfasyarif.github.io',
  'tazfasyarif.github.io | By Tazfasyarif',
  'Anti-circumvention',
  'Integrity lock',
  'Undang-Undang Republik'
];
const GUARD_FIELDS={
  SEAL:/var SEAL='([0-9a-f]*)';/,
  SEAL512:/var SEAL512='([0-9a-f]*)';/,
  LEN:/var LEN=(\d+);/,
  WEAK:/var WEAK='([0-9a-f]*)';/
};
const LOADER_FIELD=/var GSEAL='([0-9a-f]*)';/;

const norm=t=>String(t).replace(/\r\n?/g,'\n').replace(/[ \t]+\n/g,'\n').replace(/\s+$/,'')+'\n';
const lf=t=>String(t).replace(/\r\n?/g,'\n');
const sha=(alg,t)=>crypto.createHash(alg).update(t,'utf8').digest('hex');
const pad=n=>('00000000'+n.toString(16)).slice(-8);
const weak=t=>{
  let a=2166136261,b=2654435761;
  for(let i=0;i<t.length;i++){
    const c=t.charCodeAt(i);
    a=Math.imul(a^c,16777619)>>>0;
    b=Math.imul(b^((c+i)&255),16777619)>>>0;
  }
  return pad(a)+pad(b);
};
const fail=msg=>{console.error(msg);process.exit(1)};
const need=(file,label)=>{if(!fs.existsSync(file))fail(label+' tidak ditemukan.')};

need(licenseFile,'File LICENSE (pulihkan LICENSE asli)');
need(guardFile,'File js/license-guard.js');
need(loaderFile,'File js/site-loader.js');
need(indexFile,'File index.html');

const text=norm(fs.readFileSync(licenseFile,'utf8'));
const missing=MUST.filter(s=>!text.includes(s));
if(missing.length)fail('LICENSE kehilangan teks wajib:\n- '+missing.join('\n- '));

const want={SEAL:sha('sha256',text),SEAL512:sha('sha512',text),LEN:String(text.length),WEAK:weak(text)};
const fmt=(k,v)=>k==='LEN'?'var LEN='+v+';':"var "+k+"='"+v+"';";

let guard=fs.readFileSync(guardFile,'utf8');
for(const k of Object.keys(GUARD_FIELDS))if(!GUARD_FIELDS[k].test(guard))fail('Baris var '+k+' tidak ditemukan di js/license-guard.js.');
const guardBad=Object.keys(GUARD_FIELDS).filter(k=>guard.match(GUARD_FIELDS[k])[1]!==want[k]);

const loader0=fs.readFileSync(loaderFile,'utf8');
if(!LOADER_FIELD.test(loader0))fail('Baris var GSEAL tidak ditemukan di js/site-loader.js.');
if(!/LICENSE_READY/.test(loader0)||!/gate\(\)\.then\(/.test(loader0))fail('Gerbang lisensi di js/site-loader.js hilang.');
if(!/<script src="\/js\/license-guard\.js(\?v=[A-Za-z0-9]+)?"><\/script>/.test(fs.readFileSync(indexFile,'utf8')))fail('Tag skrip js/license-guard.js di index.html hilang.');

const checkOnly=process.argv.includes('--check');

if(checkOnly){
  if(guardBad.length)fail('LICENSE berbeda dari segel ('+guardBad.join(', ')+'). Jalankan: node tools/license-seal.js');
  const gh=sha('sha256',lf(guard));
  if(loader0.match(LOADER_FIELD)[1]!==gh)fail('js/license-guard.js berbeda dari segel di js/site-loader.js. Jalankan: node tools/license-seal.js');
  console.log('segel LICENSE dan guard cocok');
  process.exit(0);
}

let changed=0;
if(guardBad.length){
  for(const k of Object.keys(GUARD_FIELDS))guard=guard.replace(GUARD_FIELDS[k],fmt(k,want[k]));
  fs.writeFileSync(guardFile,guard);
  changed++;
}
const gh=sha('sha256',lf(guard));
if(loader0.match(LOADER_FIELD)[1]!==gh){
  fs.writeFileSync(loaderFile,loader0.replace(LOADER_FIELD,"var GSEAL='"+gh+"';"));
  changed++;
}
console.log(changed?'segel diperbarui: LICENSE '+want.SEAL.slice(0,12)+', guard '+gh.slice(0,12):'segel sudah sesuai');
