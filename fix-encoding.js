// Reverse mojibake repeatedly: mojibake happens when UTF-8 bytes are decoded
// as CP1252 and re-encoded as UTF-8. Reverse = decode as utf8, re-encode as latin1.
const fs = require('fs');
const path = require('path');

const file = path.join(__dirname, 'index.html');
let s = fs.readFileSync(file, 'utf8');
if (s.charCodeAt(0) === 0xfeff) s = s.slice(1);

for (let i = 0; i < 6; i++) {
  const round = Buffer.from(s, 'latin1').toString('utf8');
  if (round === s) break;
  s = round;
}

fs.writeFileSync(file, s, 'utf8');
console.log(s.split('\n').slice(0, 9).join('\n'));
console.log('---');
console.log('mojibake left:', /Ã|Â|á»/.test(s) ? 'YES' : 'no');
