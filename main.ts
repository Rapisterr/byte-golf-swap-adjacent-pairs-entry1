const name = require('fs').readdirSync('/input')[0];
require('fs').writeFileSync('/output/' + name.replace('.in', '.out'), require('fs').readFileSync('/input/' + name, 'utf8').replace(/([^\n])([^\n])/gu, '$2$1'));
