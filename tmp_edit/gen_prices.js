const fs = require('fs');
const src = fs.readFileSync('script.js', 'utf8');
function grab(name) {
  const re = new RegExp('function\\s+' + name + '\\s*\\(');
  const m = re.exec(src);
  if (!m) return null;
  let i = src.indexOf('{', m.index);
  if (i < 0) return null;
  let depth = 0, j = i;
  for (; j < src.length; j++) {
    const ch = src[j];
    if (ch === '{') depth++;
    else if (ch === '}') { depth--; if (depth === 0) { j++; break; } }
  }
  return src.slice(m.index, j);
}
const names = ['esc', 'fmtP', 'serN', 'serTxt', 'unitNote', 'priceBit'];
let code = '';
for (const n of names) { const f = grab(n); if (f) code += '\n' + f + '\n'; }
const cat = JSON.parse(fs.readFileSync('data/catalog.json', 'utf8'));
let fn;
try { fn = new Function(code + '\nreturn {priceBit: priceBit};')(); }
catch (e) { console.error('EVAL FAIL: ' + e.message); process.exit(1); }
const out = {};
for (const m of (cat.models || [])) { try { out[String(m.c)] = fn.priceBit(m); } catch (e) { out[String(m.c)] = null; } }
process.stdout.write(JSON.stringify(out));
