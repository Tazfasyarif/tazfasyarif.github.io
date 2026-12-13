const fs=require('fs');
const path=require('path');
const cp=require('child_process');

let acorn=null;
try{acorn=require('internal/deps/acorn/acorn/dist/acorn')}catch(e){}
if(!acorn){try{acorn=require('acorn')}catch(e){}}
if(!acorn){
  if(process.execArgv.includes('--expose-internals')){console.error('acorn tidak ditemukan');process.exit(1)}
  const r=cp.spawnSync(process.execPath,['--expose-internals',__filename],{stdio:'inherit'});
  process.exit(r.status===null?1:r.status);
}

const root=path.resolve(__dirname,'..');
const src=fs.readFileSync(path.join(root,'js/owner.js'),'utf8');
const dict=fs.readFileSync(path.join(__dirname,'owner-dict.txt'),'utf8').split('\n').filter(l=>l.includes('|')).join('\n');

const found=new Set();
const take=s=>{
  s.split(/<[^>]*>/).forEach(p=>{
    p=p.replace(/&[a-z#0-9]+;/gi,' ').replace(/\s+/g,' ').trim();
    if(p.length<2||p.length>300)return;
    if(/["={};<>\\]/.test(p))return;
    if(/^[.#\[]|^[A-Z]?[a-z0-9_:-]+$/.test(p)&&!/^[A-ZÀ-Ý]/.test(p))return;
    if(/^(M|L|H|V|m|l|h|v)[0-9 .,-]+/.test(p))return;
    if(!/[a-zà-ÿ]{2}/.test(p))return;
    if(!/^[A-ZÀ-Ý]/.test(p)&&!/\s/.test(p))return;
    found.add(p)});
};
const walk=n=>{
  if(!n||typeof n.type!=='string')return;
  if(n.type==='Literal'&&typeof n.value==='string')take(n.value);
  if(n.type==='TemplateElement')take(n.value.cooked||'');
  for(const k in n){const v=n[k];if(Array.isArray(v))v.forEach(walk);else if(v&&typeof v.type==='string')walk(v)}
};
walk(acorn.parse(src,{ecmaVersion:'latest'}));
dict.split('\n').forEach(l=>found.add(l.split('|')[0]));

const list=Array.from(found).sort();
const out='window.OWN_UI='+JSON.stringify({list,raw:dict})+';\nif(window.I18N&&window.I18N.lang!==\'id\')window.I18N.set(window.I18N.lang);\n';
const file=path.join(root,'js/owner-ui.js');
const before=fs.existsSync(file)?fs.readFileSync(file,'utf8'):'';
if(before!==out){fs.writeFileSync(file,out);console.log('diperbarui: js/owner-ui.js ('+list.length+' teks)')}
else console.log('js/owner-ui.js sudah sesuai');
