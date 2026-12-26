import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
const [file] = readdirSync('/input');
writeFileSync('/output/' + file.replace('.in', '.out'), readFileSync('/input/' + file, 'utf-8').replace(/([^\n])([^\n])/gu, '$2$1'));
