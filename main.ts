const fs = require('fs');
const f=fs.readdirSync('/input')[0];
const text=fs.readFileSync('/input/'+f,'utf8');
const swapped = text.replace(/([^\n])([^\n])/gu, '$2$1');
fs.writeFileSync('/output/'+f.replace('.in','.out'),swapped);
