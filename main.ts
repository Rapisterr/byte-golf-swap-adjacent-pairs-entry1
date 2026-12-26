import fs from 'node:fs';
const [file] = fs.readdirSync('/input');
fs.writeFileSync('/output/' + file.replace('.in', '.out'), fs.readFileSync('/input/' + file, 'utf-8').replace(/([^\n])([^\n])/gu, '$2$1'));
