const file = require('fs').readdirSync('/input')[0];
const data = require('fs').readFileSync('/input/' + file, 'utf8');
const lines = data.split('\n');
const swapped = lines.map(line => [...line].map((char, index, chars) => chars[index % 2 ? index - 1 : index + 1] ?? char).join(''));
require('fs').writeFileSync('/output/' + file.replace('.in', '.out'), swapped.join('\n'));
