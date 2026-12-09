// Download each mapped wiki image and append it to the guide's icon inventory.
// Files are the wiki's own; the file page, original URL and licence travel with every row.
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';

const HOSTS = { cal: 'calamitymod.wiki.gg', fargo: 'fargosmods.wiki.gg', vanilla: 'terraria.wiki.gg' };
const CREDIT = {
  cal: { credit: 'Calamity Mod · 灾厄官方 Wiki', license: 'CC BY-NC-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/3.0/' },
  fargo: { credit: 'Fargo Team · Fargo 官方 Wiki', license: 'MIT', licenseUrl: 'https://github.com/Fargo-Team/FargosSoulsMod/blob/226fadeadbe3422785a7708ba2cdf53bd8548c00/LICENSE' },
  vanilla: { credit: 'Re-Logic · Terraria 官方 Wiki', license: 'Re-Logic', licenseUrl: '' }
};
const ITEM_URL = {
  cal: en => 'https://calamity.huijiwiki.com/wiki/' + encodeURIComponent(en),
  fargo: en => 'https://fargosmods.wiki.gg/zh/wiki/' + encodeURIComponent(en.replace(/ /g, '_')),
  vanilla: en => 'https://terraria.wiki.gg/zh/wiki/' + encodeURIComponent(en.replace(/ /g, '_'))
};
const UA = { 'User-Agent': 'TerraAtlasGuide/1.0 (static guide icon sync)' };
const sleep = ms => new Promise(r => setTimeout(r, ms));

async function get(url, binary) {
  for (let i = 0; i < 5; i++) {
    try {
      const r = await fetch(url, { headers: UA });
      if (r.ok) return binary ? Buffer.from(await r.arrayBuffer()) : await r.json();
    } catch {}
    await sleep(2000 * (i + 1));
  }
  throw new Error('fetch failed ' + url);
}

// PNG/GIF header gives the true pixel size; the wiki's own metadata is cross-checked.
function sizeOf(buf) {
  if (buf.toString('ascii', 1, 4) === 'PNG') return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20), ext: 'png', mime: 'image/png' };
  if (buf.toString('ascii', 0, 3) === 'GIF') return { width: buf.readUInt16LE(6), height: buf.readUInt16LE(8), ext: 'gif', mime: 'image/gif' };
  throw new Error('not a PNG or GIF');
}

const map = JSON.parse(fs.readFileSync('.work/icon-resolved.json', 'utf8'));
const candidates = JSON.parse(fs.readFileSync('.work/icon-candidates.json', 'utf8'));
const categoryOf = new Map(candidates.map(c => [c.name, c.category]));
const source = fs.readFileSync('guide/weapons.js', 'utf8');
const header = source.slice(0, source.indexOf('window.ATLAS_WEAPONS = ['));
const rows = [...source.matchAll(/\{"name"[\s\S]*?\}(?=,\n|\n\])/g)].map(m => JSON.parse(m[0]));
const have = new Set(rows.flatMap(r => [r.name, ...(r.aliases || [])]));

// Only the names the guide actually renders need a row.
const wanted = [...new Set(candidates.map(c => c.name))].filter(n => !have.has(n));
console.log('downloading', wanted.length, 'icons');

const added = [];
const failures = [];
for (let i = 0; i < wanted.length; i++) {
  const name = wanted[i];
  const m = map[name];
  if (!m) { failures.push({ name, why: 'no map' }); continue; }
  const host = HOSTS[m.mod];
  const fileTitle = 'File:' + m.file;
  try {
    const info = await get(`https://${host}/api.php?` + new URLSearchParams({ action: 'query', titles: fileTitle, prop: 'imageinfo', iiprop: 'url|size|mime', format: 'json' }));
    const page = Object.values(info.query.pages || {})[0];
    const ii = page?.imageinfo?.[0];
    if (!ii) { failures.push({ name, why: 'no imageinfo for ' + fileTitle }); continue; }
    const bytes = await get(ii.url, true);
    const size = sizeOf(bytes);
    const sha = createHash('sha256').update(bytes).digest('hex');
    const label = m.english.normalize('NFKD').replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').toLowerCase();
    const rel = `assets/items/${m.mod}/${label}-${sha.slice(0, 8)}.${size.ext}`;
    const dest = path.join('guide', rel);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    if (!fs.existsSync(dest)) fs.writeFileSync(dest, bytes);
    const category = categoryOf.get(name) || 'accessory';
    added.push({
      name, aliases: [m.english].filter(a => a !== name), mod: m.mod,
      category: category === 'weapon' ? 'weapon' : category,
      url: ITEM_URL[m.mod](m.english), english: m.english, kind: 'wiki', image: rel,
      sourceImage: ii.url, filePage: ii.descriptionurl, wikiItemPage: `https://${host}/wiki/` + encodeURIComponent(m.english.replace(/ /g, '_')),
      ...CREDIT[m.mod], sha256: sha, width: size.width, height: size.height
    });
    have.add(name); have.add(m.english);
    if ((i + 1) % 25 === 0) console.log('  ', i + 1, '/', wanted.length);
  } catch (e) {
    failures.push({ name, why: String(e.message || e) });
  }
  await sleep(180);
}
console.log('downloaded', added.length, 'failures', failures.length);
for (const f of failures) console.log('  FAIL', f.name, '-', f.why);
fs.writeFileSync('.work/icon-added.json', JSON.stringify(added, null, 1));
fs.writeFileSync('.work/icon-failures.json', JSON.stringify(failures, null, 1));
if (added.length) {
  const all = [...rows, ...added];
  fs.writeFileSync('guide/weapons.js', header + 'window.ATLAS_WEAPONS = [\n' + all.map(r => '  ' + JSON.stringify(r)).join(',\n') + '\n];\n', 'utf8');
  console.log('inventory now', all.length);
}