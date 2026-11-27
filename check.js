const fs = require('fs');
const s = fs.readFileSync('index.html', 'utf8');

const bad = [...s.matchAll(/&#(\d{1,4});/g)]
  .map(m => ({ ent: m[0], n: parseInt(m[1], 10) }))
  .filter(o => o.n < 32 || o.n > 0x10FFFF);
console.log('suspicious entities:', bad.map(b => b.ent).join(' ') || 'none');

const ids = [...s.matchAll(/id="([a-zA-Z0-9_-]+)"/g)].map(m => m[1]);
console.log('section ids:', ids.join(', '));

const links = [...s.matchAll(/href="#([a-zA-Z0-9_-]+)"/g)].map(m => m[1]);
const missing = [...new Set(links)].filter(l => !ids.includes(l));
console.log('anchor links w/o target:', missing.join(', ') || 'none');

console.log('bytes:', Buffer.byteLength(s, 'utf8'));
console.log('has </html>:', s.trim().endsWith('</html>'));
console.log('mojibake:', /Ã|Â|â€/.test(s) ? 'YES' : 'no');

// Count tags balance roughly for key containers
for (const tag of ['section', 'div', 'ul', 'li', 'a', 'p']) {
  const open = (s.match(new RegExp('<' + tag + '[\\s>]', 'g')) || []).length;
  const close = (s.match(new RegExp('</' + tag + '>', 'g')) || []).length;
  console.log(`${tag}: ${open} open / ${close} close ${open === close ? 'OK' : 'MISMATCH'}`);
}
