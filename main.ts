const inputFile = require('fs').readdirSync('/input')[0];
require('fs').writeFileSync('/output/' + inputFile.replace('.in', '.out'), require('fs').readFileSync('/input/' + inputFile, 'utf8').replace(/([^\n])([^\n])/gu, '$2$1'));
