import { readdir, readFile, writeFile } from 'fs/promises';
const name = (await readdir('/input'))[0];
const data = await readFile('/input/' + name, 'utf8');
await writeFile('/output/' + name.replace('.in', '.out'), data.replace(/([^\n])([^\n])/gu, '$2$1'));
