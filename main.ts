import fs from 'node:fs';
const name = fs.globSync('/input/*.in')[0];
fs.writeFileSync(name.replace('input', 'output').replace('.in', '.out'), fs.readFileSync(name, 'utf8').replace(/([^\n])([^\n])/gu, '$2$1'));
