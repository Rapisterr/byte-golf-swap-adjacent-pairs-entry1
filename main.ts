const file = require('fs').readdirSync('/input')[0];
const data = require('fs').readFileSync('/input/' + file, 'utf8').replace(/([^\n])([^\n])/gu, '$2$1');
require('fs').writeFileSync('/output/' + file.replace('.in', '.out'), data);
