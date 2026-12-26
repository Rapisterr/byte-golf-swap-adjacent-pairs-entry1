'use strict';
const { readdirSync, readFileSync, writeFileSync } = require('fs');
const name = readdirSync('/input')[0];
const data = readFileSync('/input/' + name, 'utf8');
writeFileSync('/output/' + name.replace('.in', '.out'), data.replace(/([^\n])([^\n])/gu, '$2$1'));
