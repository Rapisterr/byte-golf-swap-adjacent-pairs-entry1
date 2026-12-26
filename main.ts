const fs=require('fs');
const p='/input/';
const f=fs.readdirSync(p)[0];
const t=fs.readFileSync(p+f,'utf8');
fs.writeFileSync(p.replace('in','out')+f.replace('.in','.out'),t.replace(/([^\n])([^\n])/gu,'$2$1'));
