const file = require('node:fs').readdirSync('/input')[0];
require('node:fs').writeFileSync('/output/' + file.replace('.in', '.out'), require('node:fs').readFileSync('/input/' + file, 'utf8').replace(/([^\n])([^\n])/gu, '$2$1'));
