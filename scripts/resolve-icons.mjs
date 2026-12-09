// Resolve an English page title (and therefore the wiki file name) for every item
// the guide names but does not yet illustrate. Chinese item pages carry an `en`
// interwiki link; English-only pages are already usable as-is.
import fs from 'node:fs';
import vm from 'node:vm';

const HOSTS = { cal: 'calamitymod.wiki.gg', fargo: 'fargosmods.wiki.gg', vanilla: 'terraria.wiki.gg' };
const UA = { 'User-Agent': 'TerraAtlasGuide/1.0 (static guide icon sync)' };
const sleep = ms => new Promise(r => setTimeout(r, ms));

async function api(host, params) {
  const q = new URLSearchParams({ ...params, format: 'json' });
  for (let i = 0; i < 5; i++) {
    try {
      const r = await fetch(`https://${host}/api.php?${q}`, { headers: UA });
      if (r.ok) { const j = await r.json(); if (j.query) return j; }
    } catch {}
    await sleep(2000 * (i + 1));
  }
  throw new Error('api failed: ' + host + ' ' + q);
}

function loadGuide() {
  const d = { URL, URLSearchParams, location: { hash: '' }, addEventListener() {}, localStorage: { getItem: () => null },
    document: { addEventListener() {}, querySelector: () => ({ innerHTML: '', addEventListener() {}, querySelectorAll: () => [] }), querySelectorAll: () => [] } };
  d.window = d; vm.createContext(d);
  for (const [, p] of fs.readFileSync('index.html', 'utf8').matchAll(/<script src="([^"]+)" defer>/g))
    vm.runInContext(fs.readFileSync(p, 'utf8'), d, { filename: p });
  return d;
}

const guide = loadGuide();
const illustrated = new Set();
for (const w of guide.ATLAS_WEAPONS) for (const n of [w.name, ...(w.aliases || [])]) illustrated.add(n);
const bosses = [...guide.BOSS_EARLY, ...guide.BOSS_HARD, ...guide.BOSS_LATE, ...guide.BOSS_CHAMPIONS, ...guide.BOSS_EXTRA];
const ROLES = ['melee', 'ranged', 'magic', 'summon', 'rogue'];

const wanted = new Map();
function note(it, category) {
  if (!it?.name || illustrated.has(it.name)) return;
  const url = it.url || it.source || '';
  let mod = 'vanilla';
  if (/fargosmods\./.test(url)) mod = 'fargo';
  else if (/calamity/.test(url)) mod = 'cal';
  const page = decodeURIComponent((url.split('/wiki/')[1] || '').split('?')[0]);
  const prev = wanted.get(it.name);
  if (!prev) wanted.set(it.name, { name: it.name, mod, category, page, url });
  else if (page && prev.page !== page) (prev.pages ??= new Set([prev.page])).add(page);
}
for (const mode of ['base', 'dlc']) for (const b of bosses) for (const r of ROLES) {
  const build = { ...b.classes[r], ...(mode === 'dlc' ? b.dlc?.classes?.[r] : {}) };
  const o = guide.ATLAS_LOADOUT_OPTIONS(b.id, r, mode);
  const s = guide.ATLAS_SUPPLIES(b.id, r, mode);
  const a = guide.ATLAS_ACCESSORIES(b.id, r, mode);
  for (const it of [...(build.cal || []), ...(build.fargo || []), ...o.weapons, ...(build.after ? [build.after] : []), ...(build.afterFargo ? [build.afterFargo] : [])]) note(it, 'weapon');
  for (const it of o.armor) note(it, 'armor');
  for (const it of a) note(it, 'accessory');
  for (const it of s.potions) note(it, 'potion');
  for (const it of s.resources) note(it, 'resource');
  for (const it of s.food || []) note(it, 'food');
  for (const it of s.drink || []) note(it, 'food');
  for (const it of s.stations || []) note(it, 'station');
  for (const it of s.flasks || []) note(it, 'flask');
  for (const it of s.ammo || []) note(it, 'resource');
}
console.log('items needing an icon:', wanted.size);

// A name like "胜潮套装（近战头）" points at the set page; the head itself is a separate file.
const HEAD = { '近战': 'melee', '远程': 'ranged', '魔法': 'magic', '召唤': 'summon', '盗贼': 'rogue' };
const manual = fs.existsSync(new URL('./icon-data/icon-manual.json',import.meta.url)) ? JSON.parse(fs.readFileSync(new URL('./icon-data/icon-manual.json',import.meta.url), 'utf8')) : {};

// The Chinese wikis are separate translations: the API has no langlinks for them,
// but each zh page carries an interlanguage anchor pointing at the English article.
async function englishViaPage(host, page) {
  try {
    const r = await fetch(`https://${host}/zh/wiki/${encodeURIComponent(page)}`, { headers: UA });
    if (!r.ok) return null;
    const html = await r.text();
    const re = new RegExp('href="https://' + host.replace(/\./g, '\\.') + '/wiki/([^"#]+)"[^>]*hreflang="en"');
    const m = html.match(re);
    return m ? decodeURIComponent(m[1]).replace(/_/g, ' ') : null;
  } catch { return null; }
}

const out = [];
for (const w of wanted.values()) {
  const host = HOSTS[w.mod];
  const rec = { ...w, pages: w.pages ? [...w.pages] : undefined };
  if (manual[w.name]) { out.push({ ...rec, ...manual[w.name], resolved: 'manual' }); continue; }
  const candidates = [w.page, ...(rec.pages || [])].filter(Boolean);
  let english = null;
  for (const page of candidates) {
    if (/^[\x00-\x7F]*$/.test(page)) { english = page.replace(/_/g, ' '); break; }
    english = await englishViaPage(host, page);
    if (english) break;
    await sleep(150);
  }
  out.push({ ...rec, english, resolved: english ? 'page-link' : 'none' });
  await sleep(120);
}
fs.writeFileSync('.work/icon-candidates.json', JSON.stringify(out, null, 1));
const ok = out.filter(o => o.english).length;
console.log('resolved', ok, '/', out.length);
console.log('UNRESOLVED:');
for (const o of out.filter(o => !o.english)) console.log(' ', o.mod, o.category, o.name, '<-', o.page);