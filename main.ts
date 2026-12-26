import { readdirSync, readFileSync, writeFileSync } from 'fs';
const name = readdirSync('/input')[0];
const data = readFileSync('/input/' + name, 'utf8');
const output = data.replace(/([^\n])([^\n])/gu, '$2$1');
writeFileSync('/output/' + name.replace('.in', '.out'), output);
