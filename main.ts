const name = require('fs').readdirSync('/input')[0];
const data = require('fs').readFileSync('/input/' + name, 'utf8');
require('fs').writeFileSync('/output/' + name.replace('.in', '.out'), data.replace(/([^\n])([^\n])/gu, '$2$1'));
