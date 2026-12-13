const fs=require('fs');
const path=require('path');
const crypto=require('crypto');

const root=path.resolve(__dirname,'..');
const licenseFile=path.join(root,'LICENSE');
const guardFile=path.join(root,'js','license-guard.js');
const SEAL=/var SEAL='([0-9a-f]{64})';/;
const MUST=[
  'Attribution Source License',
  'Copyright (c) 2026 Tazfa Syarif',
  'https://github.com/Tazfasyarif/tazfasyarif.github.io',
  'tazfasyarif.github.io | By Tazfasyarif'
];

const norm=t=>String(t).replace(/\r\n?/g,'\n').replace(/[ \t]+\n/g,'\n').replace(/\s+$/,'')+'\n';
const fail=msg=>{console.error(msg);process.exit(1)};

if(!fs.existsSync(licenseFile))fail('File LICENSE tidak ditemukan. Pulihkan dulu LICENSE asli.');
if(!fs.existsSync(guardFile))fail('File js/license-guard.js tidak ditemukan.');

const text=norm(fs.readFileSync(licenseFile,'utf8'));
const missing=MUST.filter(s=>!text.includes(s));
if(missing.length)fail('LICENSE kehilangan teks wajib:\n- '+missing.join('\n- '));

const hash=crypto.createHash('sha256').update(text,'utf8').digest('hex');
const guard=fs.readFileSync(guardFile,'utf8');
const match=guard.match(SEAL);
if(!match)fail('Baris var SEAL tidak ditemukan di js/license-guard.js.');

if(process.argv.includes('--check')){
  if(match[1]!==hash)fail('LICENSE berbeda dari segel. Jalankan: node tools/license-seal.js');
  console.log('segel LICENSE cocok');
  process.exit(0);
}

if(match[1]===hash){console.log('segel sudah sesuai');process.exit(0)}
fs.writeFileSync(guardFile,guard.replace(SEAL,"var SEAL='"+hash+"';"));
console.log('segel diperbarui: '+hash);
