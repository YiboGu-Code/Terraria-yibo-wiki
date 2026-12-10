// Audit the guide against the live wikis. check-guide.mjs proves the site is
// internally consistent; this proves it still agrees with the source material.
//
// It catches the two defects that are invisible offline:
//   * a link whose article does not exist on the edition it points at — notably
//     an English title under fargosmods.wiki.gg/zh, which has no English redirects
//     (terraria.wiki.gg/zh does keep them, so those resolve);
//   * an "icon" that is really the boss's portrait, left behind when the resolver
//     fell back to the encounter page instead of the item.
//
// Run from the repo root: node scripts/audit-wiki.mjs
// calamity.huijiwiki.com is Cloudflare-gated and cannot be read from a script, so
// its links are counted but not verified.
import fs from 'node:fs';
import vm from 'node:vm';
import { pages, lookup, HOSTS, sleep } from './wiki-api.mjs';

const d = { URL, URLSearchParams, location: { hash: '' }, addEventListener() {}, localStorage: { getItem: () => null },
  document: { addEventListener() {}, querySelector: () => ({ innerHTML: '', addEventListener() {}, querySelectorAll: () => [] }), querySelectorAll: () => [] } };
d.window = d; vm.createContext(d);
for (const [, p] of fs.readFileSync('index.html', 'utf8').matchAll(/<script src="([^"]+)" defer>/g))
  vm.runInContext(fs.readFileSync(p, 'utf8'), d, { filename: p });

const items = d.ATLAS_WEAPONS;
const bosses = [...d.BOSS_EARLY, ...d.BOSS_HARD, ...d.BOSS_LATE, ...d.BOSS_CHAMPIONS, ...d.BOSS_EXTRA];
const ROLES = ['melee', 'ranged', 'magic', 'summon', 'rogue'];
const problems = [];

// ---- 1. every URL the site actually renders ----------------------------------
const urls = new Map();
const add = (it, kind) => {
  const u = it?.url || it?.source;
  if (!u || !/^https:\/\//.test(u)) return;
  if (!urls.has(u)) urls.set(u, { url: u, names: new Set(), kinds: new Set() });
  if (it.name) urls.get(u).names.add(it.name);
  urls.get(u).kinds.add(kind);
};
for (const w of items) { add(w, 'icon'); add({ url: w.wikiItemPage, name: w.name }, 'icon-article'); }
for (const mode of ['base', 'dlc']) for (const b of bosses) {
  (b.sources || []).forEach(s => add(s, 'source'));
  (b.dlc?.sources || []).forEach(s => add(s, 'source'));
  for (const r of ROLES) {
    const build = { ...b.classes[r], ...(mode === 'dlc' ? b.dlc?.classes?.[r] : {}) };
    const o = d.ATLAS_LOADOUT_OPTIONS(b.id, r, mode), s = d.ATLAS_SUPPLIES(b.id, r, mode), a = d.ATLAS_ACCESSORIES(b.id, r, mode);
    for (const it of [...(build.cal || []), ...(build.fargo || []), ...o.weapons, ...o.armor, ...a,
      ...s.potions, ...s.resources, ...(s.food || []), ...(s.drink || []), ...(s.stations || []),
      ...(s.flasks || []), ...(s.ammo || []), ...(build.after ? [build.after] : []),
      ...(build.afterFargo ? [build.afterFargo] : [])]) add(it, 'item');
  }
  (d.ATLAS_TACTICS[b.id]?.sources || []).forEach(x => add(x, 'tactic'));
}

const groups = new Map();
let unverifiable = 0;
for (const r of urls.values()) {
  const u = new URL(r.url);
  if (!/wiki\.gg$/.test(u.hostname)) { unverifiable++; continue; }
  const zh = u.pathname.startsWith('/zh/');
  const key = u.hostname + '|' + (zh ? 'zh' : 'en');
  if (!groups.has(key)) groups.set(key, []);
  groups.get(key).push({ ...r, page: decodeURIComponent(u.pathname.replace(/^\/(zh\/)?wiki\//, '')).replace(/_/g, ' '), host: u.hostname, zh });
}
let checked = 0;
for (const [key, list] of groups) {
  const [host, ed] = key.split('|');
  const map = await pages(host, list.map(x => x.page), { prop: 'info' }, { zh: ed === 'zh' });
  for (const it of list) {
    checked++;
    const p = lookup(map, it.page);
    if (!p || p.missing) problems.push({ kind: 'dead-link', edition: ed, host, page: it.page, url: it.url, names: [...it.names] });
  }
  await sleep(200);
}

// ---- 2. icons that are really a boss portrait --------------------------------
// Calamity publishes large weapon sprites, so size alone is not proof; the tell is
// the file being named after an encounter while the row is not that encounter.
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const bossFiles = new Set(bosses.map(b => slug(b.id.replace(/-/g, ' '))));
for (const w of items) {
  const file = decodeURIComponent(new URL(w.filePage).pathname).replace('/wiki/File:', '').replace(/\.(png|gif)$/i, '');
  if (bossFiles.has(slug(file))) problems.push({ kind: 'boss-portrait-icon', name: w.name, english: w.english, file, size: `${w.width}x${w.height}` });
}

// ---- 3. an ammo row illustrated with the weapon that fires it -----------------
// 橡实 once carried the Mounted Acorn Gun's sprite: the resolver had matched the
// weapon article instead of the ammunition.
for (const r of items) {
  if (r.category === 'weapon') continue;
  // 可重复投掷的武器，「备用量」就是同一件物品，共用条目是对的。
  if (/的备用量$/.test(r.name)) continue;
  const twin = items.find(o => o !== r && o.category === 'weapon' && o.mod === r.mod && o.english === r.english);
  if (twin) problems.push({ kind: 'ammo-shows-weapon', name: r.name, category: r.category, weapon: twin.name, english: r.english });
}

fs.writeFileSync('.work/wiki-audit.json', JSON.stringify({ checked, unverifiable, problems }, null, 1));
console.log(JSON.stringify({ icons: items.length, urlsChecked: checked, unverifiable, problems: problems.length }));
for (const p of problems) {
  if (p.kind === 'dead-link') console.log(` DEAD LINK [${p.edition}] ${p.page}  (${p.names.join(', ')})`);
  else if (p.kind === 'boss-portrait-icon') console.log(` BOSS PORTRAIT AS ICON  ${p.name} <- ${p.file} ${p.size}`);
  else console.log(` AMMO SHOWS WEAPON  ${p.name} (${p.category}) uses ${p.weapon}'s article ${p.english}`);
}
if (problems.length) process.exitCode = 1;