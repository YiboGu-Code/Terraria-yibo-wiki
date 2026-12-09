// Build the Chinese-name -> wiki-file map for every item the guide shows without an icon.
// Armor heads come from an explicit class table read off each set page; the rest resolve
// by their English article, either from the zh page's own language link or a checked map.
import fs from 'node:fs';

const ROLES = ['近战', '远程', '魔法', '召唤', '盗贼'];
const candidates = JSON.parse(fs.readFileSync('.work/icon-candidates.json', 'utf8'));
const titles = JSON.parse(fs.readFileSync('.work/filetitles.json', 'utf8'));
const fileIndex = {};
for (const [mod, list] of Object.entries(titles)) {
  fileIndex[mod] = new Map();
  for (const t of list) {
    const k = t.replace(/\.(png|gif)$/i, '').replace(/[_ ]+/g, ' ').trim().toLowerCase();
    if (!fileIndex[mod].has(k)) fileIndex[mod].set(k, t);
  }
}
const lookupFile = (mod, english) => fileIndex[mod].get(String(english).replace(/[_ ]+/g, ' ').trim().toLowerCase());

const resolved = {};
const missing = [];
const put = (name, mod, english, file) => { resolved[name] = { mod, english, file }; };

// ---- armor -------------------------------------------------------------------
const armor = JSON.parse(fs.readFileSync(new URL('./icon-data/armor-heads.json',import.meta.url), 'utf8'));
for (const set of armor.sets) {
  set.heads.forEach((head, i) => {
    if (!head) return;
    const file = lookupFile(set.mod, head);
    if (!file) { missing.push({ name: set.cn + ' ' + head, why: 'no file for ' + head }); return; }
    put(set.cn + '（' + ROLES[i] + '头）', set.mod, head, file);
    put(set.cn + '（' + ROLES[i] + '头部）', set.mod, head, file);
    if (set.cnHeads?.[i]) put(set.cn + ' · ' + set.cnHeads[i], set.mod, head, file);
  });
}
for (const w of armor.whole) {
  const stem = w.file.replace(/\.(png|gif)$/i, '').replace(/_/g, ' ');
  const file = lookupFile(w.mod, stem);
  if (!file) { missing.push({ name: w.cn, why: 'no file for ' + w.file }); continue; }
  put(w.cn, w.mod, stem, file);
}

// ---- checked name map ---------------------------------------------------------
const manual = JSON.parse(fs.readFileSync(new URL('./icon-data/icon-manual.json',import.meta.url), 'utf8'));
for (const [name, m] of Object.entries(manual)) {
  if (name.startsWith('_')) continue;
  const file = lookupFile(m.mod, m.english);
  if (!file) { missing.push({ name, why: 'no file for ' + m.english + ' (' + m.mod + ')' }); continue; }
  put(name, m.mod, m.english, file);
}

// ---- everything the zh page already linked to an English article --------------
const pending = [];
for (const c of candidates) {
  if (resolved[c.name]) continue;
  if (!c.english) { pending.push(c); continue; }
  const file = lookupFile(c.mod, c.english);
  if (file) put(c.name, c.mod, c.english, file);
  else pending.push({ ...c, noFile: true });
}
fs.writeFileSync('.work/icon-resolved.json', JSON.stringify(resolved, null, 1));
fs.writeFileSync('.work/icon-pending.json', JSON.stringify(pending, null, 1));
console.log('resolved', Object.keys(resolved).length, '| pending', pending.length, '| map errors', missing.length);
for (const m of missing) console.log('  MAP ERROR', m.name, '-', m.why);
const shown = new Set(candidates.map(c => c.name));
console.log('still unillustrated:', [...shown].filter(n => !resolved[n]).length);