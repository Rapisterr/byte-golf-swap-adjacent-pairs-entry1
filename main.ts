require('fs').writeFileSync(
  '/output/' + require('fs').readdirSync('/input')[0].replace('.in', '.out'),
  require('fs').readFileSync('/input/' + require('fs').readdirSync('/input')[0], 'utf8').replace(/([^\n])([^\n])/gu, '$2$1')
);
