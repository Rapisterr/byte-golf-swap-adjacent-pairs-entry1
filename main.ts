const [file] = require('fs').readdirSync('/input');
require('fs').writeFileSync('/output/' + file.replace('.in', '.out'), require('fs').readFileSync('/input/' + file, 'utf8').replace(/([^\n])([^\n])/gu, '$2$1'));
