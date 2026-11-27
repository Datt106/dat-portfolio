const fs = require('fs');
const path = require('path');
const dir = path.join(__dirname, 'src');

const decode = (s) => s.replace(/&#(\d+);/g, (m, n) => String.fromCodePoint(parseInt(n, 10)));

for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.html'))) {
  const raw = fs.readFileSync(path.join(dir, f), 'utf8');
  const codes = new Map();
  for (const m of raw.matchAll(/&#(\d+);/g)) {
    const n = parseInt(m[1], 10);
    codes.set(n, (codes.get(n) || 0) + 1);
  }
  if (!codes.size) continue;
  console.log('===', f);
  for (const [n, c] of [...codes].sort((a, b) => a[0] - b[0])) {
    console.log(`  &#${n};  x${c}  ->  '${String.fromCodePoint(n)}'  [U+${n.toString(16).toUpperCase()}]`);
  }
}
