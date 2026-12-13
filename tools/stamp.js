const fs=require('fs');
const path=require('path');
const crypto=require('crypto');

const root=path.resolve(__dirname,'..');
const REF=/(\/(?:css|js)\/[A-Za-z0-9._-]+)\?v=[A-Za-z0-9]+/g;
const TARGETS=['js/site-loader.js','index.html','404.html'];

const hashOf=file=>crypto.createHash('sha1').update(fs.readFileSync(file)).digest('hex').slice(0,8);

let changed=0;
for(const rel of TARGETS){
  const file=path.join(root,rel);
  if(!fs.existsSync(file))continue;
  const before=fs.readFileSync(file,'utf8');
  const after=before.replace(REF,(m,p)=>{
    const target=path.join(root,p);
    return fs.existsSync(target)?p+'?v='+hashOf(target):m;
  });
  if(after!==before){fs.writeFileSync(file,after);changed++;console.log('diperbarui: '+rel)}
}
console.log(changed?changed+' file diperbarui':'versi sudah sesuai');
