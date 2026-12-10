import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";
import { createHash } from "node:crypto";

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
const names = new Set(data.ATLAS_WEAPONS.filter(w=>w.category==="weapon").flatMap(w=>[w.name,...w.aliases]));
const illustrated = new Set(data.ATLAS_WEAPONS.flatMap(w=>[w.name,...w.aliases]));
const resourceFolder = dirname([...html.matchAll(/<script src="([^"]*weapons\.js)" defer>/g)][0][1]);
for (const w of data.ATLAS_WEAPONS) {
  assert.match(w.url,/^https:\/\//,w.name);
  assert.equal(w.kind,"wiki",w.name);
  assert.ok(w.credit && w.width>0 && w.height>0,w.name);
  const original = new URL(w.sourceImage), page = new URL(w.filePage);
  assert.equal(original.protocol,"https:",w.name);
  assert.ok(page.hostname.endsWith(".wiki.gg") && decodeURIComponent(page.pathname).includes("/File:"),w.name);
  if (w.image.startsWith("assets/items/")) {
    const bytes=await readFile(join(source,resourceFolder,w.image));
    assert.equal(createHash("sha256").update(bytes).digest("hex"),w.sha256,w.name);
    assert.ok(bytes.toString("ascii",1,4)==="PNG" || bytes.toString("ascii",0,3)==="GIF",w.name);
  } else {
    assert.equal(w.image,w.sourceImage,w.name);
  }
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
      for(const [items,min] of [[options.weapons,2],[options.armor,2],[accessories,5],[supplies.potions,3],[supplies.food,2],[supplies.stations,1]]){
        assert.ok(new Set(items.map(i=>i.name)).size>=min,key+" 缺少备选");
        for(const item of items) assert.ok(item.how && /^https:\/\//.test(item.url || item.source || ""),key+" "+item.name);
      }
      // 弹药按所用武器推导：近战／魔法／召唤不带弹药，只有用到弹药的武器才要求备弹。
      const AMMO_NAME=/子弹|木箭|火箭|橡实|凝胶|废料|钱币|坠落之星|飞刀|飞镖/;
      const ammoNames=new Set((supplies.ammo||[]).map(i=>i.name));
      const usesAmmo=[...options.weapons,...(boss.classes[role].cal||[]),...(boss.classes[role].fargo||[])]
        .some(w=>data.ATLAS_AMMO_BY_WEAPON.has(w.name));
      for(const it of supplies.ammo||[]) assert.ok(AMMO_NAME.test(it.name),key+" 非弹药进了弹药栏 "+it.name);
      if(usesAmmo) assert.ok(ammoNames.size>=1,key+" 用到弹药却没有备弹");
      // 同一件补给不该同时出现在两个分类里（熟鱼曾同时列在食物与弹药）。
      const buckets=[["potions",supplies.potions],["food",supplies.food||[]],["drink",supplies.drink||[]],
        ["stations",supplies.stations||[]],["flasks",supplies.flasks||[]],["ammo",supplies.ammo||[]],["misc",supplies.misc||[]]];
      const owner=new Map();
      for(const [label,list] of buckets) for(const it of list){
        if(owner.has(it.name)) assert.equal(owner.get(it.name),label,key+" 补给重复分类 "+it.name);
        owner.set(it.name,label);
      }
      for(const it of supplies.misc||[]) assert.ok(it.how && /^https:\/\//.test(it.url || it.source || ""),key+" "+it.name);
      for (const w of options.weapons) assert.ok(names.has(w.name),key+" 未配武器图标 "+w.name);
      // Every item the page renders must carry a wiki icon, not just the weapons.
      const build = {...boss.classes[role],...(mode==="dlc"?boss.dlc?.classes?.[role]:{})};
      const shown = [...(build.cal||[]),...(build.fargo||[]),...options.weapons,...options.armor,
        ...accessories,...supplies.potions,...supplies.resources,...(supplies.food||[]),...(supplies.drink||[]),...(supplies.stations||[]),...(supplies.flasks||[]),...(supplies.ammo||[]),
        ...(build.after?[build.after]:[]),...(build.afterFargo?[build.afterFargo]:[])];
      for (const it of shown) assert.ok(illustrated.has(it.name),key+" 缺图标 "+it.name);
      assert.ok(tactics.classes[role],key);
      data.location.hash="#loadout?class="+role+"&mode="+mode+"&boss="+boss.id;
      events.get("hashchange")();
      const page=element("main").innerHTML;
      for(const part of ['id="kit-weapons"','id="kit-armor"','id="kit-accessories"','id="kit-potions"','id="kit-food"','id="kit-stations"','id="fight-tactics"','id="first-drop"']){
        assert.ok(page.includes(part),key+" "+part);
      }
      // 弹药与其他补给只在有内容时成栏。
      if((supplies.ammo||[]).length) assert.ok(page.includes('id="kit-ammo"'),key+' id="kit-ammo"');
      if((supplies.misc||[]).length) assert.ok(page.includes('id="kit-misc"'),key+' id="kit-misc"');
      assert.ok(page.includes('class="weapon-name"') && data.document.title.includes(boss.name),key);
      count++;
    }
  }
}
console.log(JSON.stringify({targets:bosses.length,classes:roles.length,configurations:count,icons:data.ATLAS_WEAPONS.length}));
