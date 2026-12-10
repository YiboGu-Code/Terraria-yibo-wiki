// Repair the icon library against the live wikis.
//
// Two defect classes are fixed here:
//  1. Rows whose "icon" is really the boss's portrait. These came from a resolver
//     that fell back to the encounter page when it could not find the item, so the
//     row also carries the boss's name as its English title and links to the boss.
//  2. Links that point at an English title under a /zh/ path. terraria.wiki.gg/zh
//     keeps English redirect stubs, but fargosmods.wiki.gg/zh does not, so those
//     Fargo links are dead ends and must use the Chinese article (or the English
//     wiki when no Chinese article exists).
//
// Run from the repo root: node scripts/repair-icons.mjs
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { api, pages, lookup, getBytes, HOSTS, sleep } from './wiki-api.mjs';

const CREDIT = {
  cal: { credit: 'Calamity Mod · 灾厄官方 Wiki', license: 'CC BY-NC-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/3.0/' },
  fargo: { credit: 'Fargo Team · Fargo 官方 Wiki', license: 'MIT', licenseUrl: 'https://github.com/Fargo-Team/FargosSoulsMod/blob/226fadeadbe3422785a7708ba2cdf53bd8548c00/LICENSE' },
  vanilla: { credit: 'Re-Logic · Terraria 官方 Wiki', license: 'Re-Logic', licenseUrl: '' }
};

// Guide display name -> the article that actually describes the item.
// `mod` moves an item to the wiki that owns it: Black Ink and Squirrel Hook are
// vanilla items that Fargo/Calamity merely link to via their `tgc:` interwiki.
const ITEM = {
  '蜂窝': { mod: 'vanilla', en: 'Honey Comb' },
  '眼骨': { mod: 'vanilla', en: 'Eye Bone' },
  '坠落之星': { mod: 'vanilla', en: 'Fallen Star' },
  '阴森嫩枝': { mod: 'vanilla', en: 'Spooky Twig' },
  '死灵卷轴': { mod: 'vanilla', en: 'Necromantic Scroll' },
  '黑色仙尘': { mod: 'vanilla', en: 'Black Fairy Dust' },
  '喜庆之翼': { mod: 'vanilla', en: 'Festive Wings' },
  '驯鹿铃铛': { mod: 'vanilla', en: 'Reindeer Bells' },
  '宇宙车钥匙': { mod: 'vanilla', en: 'Cosmic Car Key' },
  '骨头钥匙': { mod: 'vanilla', en: 'Bone Key' },
  '战争桌': { mod: 'vanilla', en: 'War Table' },
  '黑墨水': { mod: 'vanilla', en: 'Black Ink' },
  '松鼠钩': { mod: 'vanilla', en: 'Squirrel Hook' },
  '闪烁崇心': { mod: 'fargo', en: 'Sparkling Adoration' },
  '可疑的NO U': { mod: 'cal', en: 'Suspicious Looking NO U' }
};

// Fargo accessories whose Chinese article exists but under a different name.
const ZH_TITLE = { '钴魔石': '钴蓝魔石', '海龟魔石': '乌龟魔石', '大巫师之魂': '巫师之魂' };

const source = fs.readFileSync('guide/weapons.js', 'utf8');
const header = source.slice(0, source.indexOf('window.ATLAS_WEAPONS = ['));
const rows = [...source.matchAll(/\{"name"[\s\S]*?\}(?=,\n|\n\])/g)].map(m => JSON.parse(m[0]));

const ITEM_URL = {
  cal: en => 'https://calamity.huijiwiki.com/wiki/' + encodeURIComponent(en),
  fargo: zh => 'https://fargosmods.wiki.gg/zh/wiki/' + encodeURIComponent(zh.replace(/ /g, '_')),
  vanilla: zh => 'https://terraria.wiki.gg/zh/wiki/' + encodeURIComponent(zh.replace(/ /g, '_'))
};

function sizeOf(buf) {
  if (buf.toString('ascii', 1, 4) === 'PNG') return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20), ext: 'png' };
  if (buf.toString('ascii', 0, 3) === 'GIF') return { width: buf.readUInt16LE(6), height: buf.readUInt16LE(8), ext: 'gif' };
  throw new Error('not a PNG or GIF');
}

// Item infoboxes use `auto = <id>`, so the sprite is named after the article;
// animated items publish a .gif instead of a .png.
async function iconFor(host, en) {
  const base = en.replace(/ /g, '_');
  const q = await api(host, { action: 'query', prop: 'imageinfo', iiprop: 'url|size|mime',
    titles: ['File:' + base + '.png', 'File:' + base + '.gif'].join('|') });
  const hit = (q.query?.pages || []).find(p => !p.missing && p.imageinfo);
  return hit ? { title: hit.title, ...hit.imageinfo[0] } : null;
}

const changes = [];

// 1. Re-point the boss-portrait rows at the real item and download its sprite.
for (const [name, fix] of Object.entries(ITEM)) {
  const row = rows.find(r => r.name === name);
  if (!row) { console.log('  ! no row for', name); continue; }
  const host = HOSTS[fix.mod];
  const info = await iconFor(host, fix.en);
  if (!info) { console.log('  ! no icon for', name, fix.en); continue; }
  const bytes = await getBytes(info.url);
  const size = sizeOf(bytes);
  const sha = createHash('sha256').update(bytes).digest('hex');
  const label = fix.en.normalize('NFKD').replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').toLowerCase();
  const rel = `assets/items/${fix.mod}/${label}-${sha.slice(0, 8)}.${size.ext}`;
  const dest = path.join('guide', rel);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  if (!fs.existsSync(dest)) fs.writeFileSync(dest, bytes);

  // The Chinese article title, so the reader lands on a Chinese page.
  let zh = name;
  if (fix.mod !== 'cal') {
    const j = await api(host, { action: 'query', prop: 'info', redirects: '1', titles: fix.en }, { zh: true });
    const p = j.query?.pages?.[0];
    if (p && !p.missing && p.title !== '翅膀' && p.title !== '火箭') zh = p.title;
  }
  const before = `${row.english} ${row.width}x${row.height}`;
  Object.assign(row, {
    aliases: [fix.en], mod: fix.mod, url: ITEM_URL[fix.mod](fix.mod === 'cal' ? fix.en : zh),
    english: fix.en, image: rel, sourceImage: info.url, filePage: info.descriptionurl,
    wikiItemPage: `https://${host}/wiki/` + encodeURIComponent(fix.en.replace(/ /g, '_')),
    ...CREDIT[fix.mod], sha256: sha, width: size.width, height: size.height
  });
  changes.push(`${name}: ${before} -> ${fix.en} ${size.width}x${size.height}`);
  await sleep(150);
}

// 2. Fargo rows: /zh/ has no English redirect stubs, so use the Chinese article
//    where one exists and the English wiki where the item is untranslated.
const fargoRows = rows.filter(r => r.mod === 'fargo');
const zhTitles = fargoRows.map(r => ZH_TITLE[r.name] || r.name);
const zhMap = await pages(HOSTS.fargo, zhTitles, { prop: 'info' }, { zh: true });
for (let i = 0; i < fargoRows.length; i++) {
  const row = fargoRows[i];
  const want = zhTitles[i];
  const p = lookup(zhMap, want);
  if (p && !p.missing) {
    const url = ITEM_URL.fargo(p.title);
    if (row.url !== url) { changes.push(`${row.name}: link -> zh/${p.title}`); row.url = url; }
  } else {
    const url = 'https://fargosmods.wiki.gg/wiki/' + encodeURIComponent(row.english.replace(/ /g, '_'));
    if (row.url !== url) { changes.push(`${row.name}: no zh article, link -> en/${row.english}`); row.url = url; }
  }
}

// 3. Vanilla rows: point at the real Chinese title instead of an English stub.
const vanillaRows = rows.filter(r => r.mod === 'vanilla');
const enTitles = vanillaRows.map(r => r.english.replace(/_/g, ' '));
const vMap = await pages(HOSTS.vanilla, enTitles, { prop: 'info' }, { zh: true });
for (let i = 0; i < vanillaRows.length; i++) {
  const row = vanillaRows[i];
  const p = lookup(vMap, enTitles[i]);
  if (!p || p.missing) { console.log('  ! vanilla zh missing:', row.name, row.english); continue; }
  // Generic set/rocket pages ("翅膀", "火箭") are less useful than the item's own
  // redirect stub, so leave those pointing where they already resolve.
  if (p.title === '翅膀' || p.title === '火箭') continue;
  const url = ITEM_URL.vanilla(p.title);
  if (row.url !== url) { changes.push(`${row.name}: link -> zh/${p.title}`); row.url = url; }
}

fs.writeFileSync('guide/weapons.js',
  header + 'window.ATLAS_WEAPONS = [\n' + rows.map(r => '  ' + JSON.stringify(r)).join(',\n') + '\n];\n', 'utf8');
fs.writeFileSync('.work/repair-log.json', JSON.stringify(changes, null, 1));
console.log('rows:', rows.length, '| changes:', changes.length);
for (const c of changes) console.log('  ' + c);