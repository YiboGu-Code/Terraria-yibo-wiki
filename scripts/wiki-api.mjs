// Shared wiki transport for the sync scripts.
//
// wiki.gg answers Node's fetch with a TLS-fingerprint challenge ("Just a second…"
// / "Blocked - wiki.gg") no matter which headers are sent, while curl is served
// normally. Every wiki call therefore shells out to curl. calamity.huijiwiki.com
// is Cloudflare-gated in the same way and cannot be read from a script at all;
// the Chinese Calamity links are maintained by hand in icon-data/icon-manual.json.
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
const run = promisify(execFile);

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
export const HOSTS = { cal: 'calamitymod.wiki.gg', fargo: 'fargosmods.wiki.gg', vanilla: 'terraria.wiki.gg' };
export const sleep = ms => new Promise(r => setTimeout(r, ms));

const CHALLENGE = /Just a second|Blocked - wiki\.gg|请稍候/;

async function curl(url, binary) {
  const { stdout } = await run('curl', ['-sSL', '--max-time', '40', '--compressed', '-A', UA, url],
    { maxBuffer: 64 * 1024 * 1024, encoding: binary ? 'buffer' : 'utf8' });
  const head = binary ? stdout.subarray(0, 4000).toString('utf8') : stdout.slice(0, 4000);
  if (!stdout.length || (!binary && CHALLENGE.test(head))) throw new Error('wiki challenge page');
  return stdout;
}

async function retry(url, pick, binary) {
  let last;
  for (let i = 0; i < 5; i++) {
    try { return pick(await curl(url, binary)); }
    catch (e) { last = e; if (process.env.WIKI_DEBUG) console.error('  retry', i, String(e.message).slice(0, 160)); }
    await sleep(1500 * (i + 1));
  }
  throw new Error('fetch failed: ' + url + ' (' + String(last?.message).slice(0, 200) + ')');
}

export const getJson = url => retry(url, t => JSON.parse(t));
export const getHtml = url => retry(url, t => t);
export const getBytes = url => retry(url, b => b, true);

export async function api(host, params, { zh = false } = {}) {
  const q = new URLSearchParams({ ...params, format: 'json', formatversion: '2' });
  return getJson(`https://${host}${zh ? '/zh' : ''}/api.php?${q}`);
}

// MediaWiki accepts at most 50 titles per request; keep batches under that.
export async function pages(host, titles, params = {}, opts = {}) {
  const out = new Map();
  const uniq = [...new Set(titles.filter(Boolean))];
  for (let i = 0; i < uniq.length; i += 45) {
    const j = await api(host, { action: 'query', redirects: '1', titles: uniq.slice(i, i + 45).join('|'), ...params }, opts);
    for (const p of j.query?.pages || []) out.set(p.title, p);
    for (const n of j.query?.normalized || []) out.set('N:' + n.from, n.to);
    for (const n of j.query?.redirects || []) out.set('R:' + n.from, n.to);
    await sleep(150);
  }
  return out;
}

export const lookup = (map, title) =>
  map.get(title) || map.get(map.get('N:' + title)) || map.get(map.get('R:' + title));