// Rebuild index.html from src/*.html parts (UTF-8 safe)
const fs = require('fs');
const path = require('path');

const root = __dirname;
const srcDir = path.join(root, 'src');
const outFile = path.join(root, 'index.html');

const files = fs.readdirSync(srcDir).filter(f => f.endsWith('.html')).sort();
let html = files.map(f => fs.readFileSync(path.join(srcDir, f), 'utf8')).join('\n');

html += '\n</body>\n</html>\n';
fs.writeFileSync(outFile, html, 'utf8');

console.log('Built index.html from:', files.join(', '));
console.log('Bytes:', Buffer.byteLength(html, 'utf8'));
console.log('Contains mojibake:', /Ã|Ä|á»/.test(html) ? 'YES' : 'no');
