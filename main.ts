const file = '/input/' + require('fs').readdirSync('/input')[0];
require('fs').writeFileSync(file.replace('input', 'output').replace('.in', '.out'), require('fs').readFileSync(file, 'utf8').replace(/([^\n])([^\n])/gu, '$2$1'));
