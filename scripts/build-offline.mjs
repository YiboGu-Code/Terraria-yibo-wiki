import { readFile, writeFile, readdir } from "node:fs/promises";
import { dirname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

// The published site uses normal static files. Bundle the same entry and data
// for players who want to keep the guide on a computer without a connection.
const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const guide = join(root, "guide");
const output = join(root, "泰拉图鉴-Boss配装.html");
const embeds = {};
const types = {png:"image/png", gif:"image/gif", svg:"image/svg+xml", webp:"image/webp"};

// Only bundle images the site actually points at. Retired artwork left on disk
// would otherwise be embedded as base64 and bloat every download.
const referenced = new Set();
const noteRefs = text => {
  // The match already carries the assets/ prefix, matching keys relative to guide/.
  for (const [path] of text.matchAll(/assets\/[A-Za-z0-9_\-\/.]+/g)) referenced.add(path);
};
noteRefs(await readFile(join(root,"index.html"),"utf8"));
for (const entry of await readdir(guide,{withFileTypes:true})) {
  if (entry.isFile() && /\.(js|css)$/.test(entry.name)) noteRefs(await readFile(join(guide,entry.name),"utf8"));
}
let skipped = 0;
async function collect(directory) {
  for (const entry of await readdir(directory, {withFileTypes:true})) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) {
      await collect(path);
      continue;
    }
    const mime = types[entry.name.split(".").pop()];
    if (!mime) continue;
    const key = relative(guide,path).split(sep).join("/");
    if (!referenced.has(key)) { skipped++; continue; }
    embeds[key] = "data:"+mime+";base64,"+(await readFile(path)).toString("base64");
  }
}
await collect(join(guide,"assets"));
let html = await readFile(join(root,"index.html"),"utf8");
const sheet = await readFile(join(guide,"style.css"),"utf8");
html = html.replace(/<link rel="stylesheet" href="guide\/style\.css">/, () =>
  "<style>"+sheet.replace(/url\("(assets\/[^"]+)"\)/g, (_,key)=>'url("'+embeds[key]+'")')+"</style>");
html = html.replace(/(href|src)="guide\/(assets\/[^"]+)"/g, (_,attribute,key)=>attribute+'="'+embeds[key]+'"');
const scriptTags = [...html.matchAll(/<script src="(guide\/[\w.-]+\.js)" defer><\/script>/g)];
if (!scriptTags.length) throw new Error("The homepage has no guide scripts to bundle.");
const scripts = ["window.ATLAS_EMBED="+JSON.stringify(embeds)+";"];
for (const [tag,path] of scriptTags) {
  html = html.replace(tag,"");
  scripts.push(await readFile(join(root,path),"utf8"));
}
html = html.replace(/(?:\r?\n[ \t]*)+(?=<\/head>)/,"\n");
const inline = scripts.map(script=>"<script>"+script.replace(/<\/script/gi,"<\\/script")+"</script>").join("\n");
html = html.replace("</body>",()=>inline+"\n</body>");
await writeFile(output,html,"utf8");
console.log(JSON.stringify({embedded:Object.keys(embeds).length, skippedUnused:skipped, bytes:Buffer.byteLength(html)}));
