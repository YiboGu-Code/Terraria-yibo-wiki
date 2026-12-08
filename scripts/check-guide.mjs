import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

// Validate every class/encounter combination. In particular, a new side
// encounter must have options and tactics before it can appear in the selector.
const root = resolve(dirname(fileURLToPath(import.meta.url)),"..");
const source = process.argv[2] ? resolve(process.argv[2]) : root;
const html = await readFile(join(source,"index.html"),"utf8");
const nodes = new Map();
const events = new Map();
function element(selector) {
  if (!nodes.has(selector)) nodes.set(selector,{
    innerHTML:"", addEventListener(){}, querySelectorAll(){return []}, scrollIntoView(){}, focus(){}
  });
  return nodes.get(selector);
}
const data = {URL,URLSearchParams,location:{hash:""},addEventListener:(name,handler)=>events.set(name,handler),
  localStorage:{getItem(){return null}},
  document:{addEventListener(){},querySelector:element,querySelectorAll(){return []}}};
data.window = data;
vm.createContext(data);
for (const [,path] of html.matchAll(/<script src="([^"]+)" defer><\/script>/g)) {
  vm.runInContext(await readFile(join(source,path),"utf8"),data,{filename:path});
}
const bosses = [...data.BOSS_EARLY,...data.BOSS_HARD,...data.BOSS_LATE,...data.BOSS_CHAMPIONS,...data.BOSS_EXTRA];
const ids = new Set(bosses.map(b=>b.id));
assert.equal(ids.size,bosses.length,"重复目标编号");
const names = new Set(data.ATLAS_WEAPONS.flatMap(w=>[w.name,...w.aliases]));
for (const w of data.ATLAS_WEAPONS) {
  assert.match(w.url,/^https:\/\//,w.name);
  assert.ok(w.credit && w.image.startsWith("data:image/png;base64,"),w.name);
  const png=Buffer.from(w.image.split(",")[1],"base64");
  assert.equal(png.toString("ascii",1,4),"PNG",w.name);
}
const roles=["melee","ranged","magic","summon","rogue"];
let count=0;
for (const mode of ["base","dlc"]) {
  const seen=new Set();
  for(const [stage,steps] of data.ATLAS_FLOW.entries()){
    for(const step of steps.filter(s=>!s.mode || s.mode===mode)){
      for(const id of step.ids){
        const b=bosses.find(b=>b.id===id);
        assert.ok(b && !seen.has(id),mode+" "+id);
        assert.equal(mode==="dlc"?(b.dlc?.stage??b.stage):b.stage,stage,id);
        seen.add(id);
      }
    }
  }
  for (const boss of bosses) {
    if (!seen.has(boss.id)) assert.ok(ids.has(boss.afterId),boss.id+" 缺少流程锚点");
    const tactics=data.ATLAS_TACTICS[boss.id];
    assert.ok(tactics?.arena && tactics.threat && tactics.sources.length,boss.id);
    for (const role of roles) {
      const key=[mode,boss.id,role].join("/");
      const options=data.ATLAS_LOADOUT_OPTIONS(boss.id,role,mode);
      const supplies=data.ATLAS_SUPPLIES(boss.id,role,mode);
      const accessories=data.ATLAS_ACCESSORIES(boss.id,role,mode);
      for(const [items,min] of [[options.weapons,2],[options.armor,2],[accessories,3],[supplies.potions,3],[supplies.resources,1]]){
        assert.ok(new Set(items.map(i=>i.name)).size>=min,key+" 缺少备选");
        for(const item of items) assert.ok(item.how && /^https:\/\//.test(item.url || item.source || ""),key+" "+item.name);
      }
      for (const w of options.weapons) assert.ok(names.has(w.name),key+" 未配武器图标 "+w.name);
      assert.ok(tactics.classes[role],key);
      data.location.hash="#loadout?class="+role+"&mode="+mode+"&boss="+boss.id;
      events.get("hashchange")();
      const page=element("main").innerHTML;
      for(const part of ['id="kit-weapons"','id="kit-armor"','id="kit-accessories"','id="kit-potions"','id="kit-resources"','id="fight-tactics"','id="first-drop"']){
        assert.ok(page.includes(part),key+" "+part);
      }
      assert.ok(page.includes('class="weapon-name"') && data.document.title.includes(boss.name),key);
      count++;
    }
  }
}
console.log(JSON.stringify({targets:bosses.length,classes:roles.length,configurations:count,icons:data.ATLAS_WEAPONS.length}));
