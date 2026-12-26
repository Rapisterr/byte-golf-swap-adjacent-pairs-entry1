const fs = require('fs');
const name = fs.readdirSync('/input')[0];
const data = fs.readFileSync('/input/' + name, 'utf8');
fs.writeFileSync('/output/' + name.replace('.in', '.out'), data.replace(/([^\n])([^\n])/gu, '$2$1'));
