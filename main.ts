const { readdirSync, readFileSync, writeFileSync } = require('fs');
const input = readdirSync('/input')[0];
const text = readFileSync('/input/' + input, 'utf8');
const output = text.replace(/([^\n])([^\n])/gu, '$2$1');
writeFileSync('/output/' + input.replace('.in', '.out'), output);
