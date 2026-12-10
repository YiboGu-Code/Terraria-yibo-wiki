(() => {
  "use strict";
  const classes = {
    melee: { name:"战士", en:"MELEE", kind:"近战", color:"#81dfb5" },
    ranged: { name:"射手", en:"RANGER", kind:"远程", color:"#e5bb70" },
    magic: { name:"法师", en:"MAGE", kind:"魔法", color:"#c1a1f1" },
    summon: { name:"召唤师", en:"SUMMONER", kind:"召唤", color:"#8ac9ef" },
    rogue: { name:"盗贼", en:"ROGUE", kind:"潜行", color:"#ee9e8d" }
  };
  const paths = {
    book:"M3 4q5-1 9 2 4-3 9-2v15q-5-1-9 2-4-3-9-2z M12 6v15",
    route:"M6 19v-3q0-4 4-4h4q4 0 4-4V5 M3 19l3-3 3 3 M15 5l3 3 3-3",
    map:"M3 5l6-2 6 3 6-2v15l-6 2-6-3-6 2z M9 3v15 M15 6v15",
    search:"M16.5 16.5l4.5 4.5 M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0",
    layers:"M3 8l9-5 9 5-9 5z M3 12l9 5 9-5 M3 16l9 5 9-5",
    swords:"M4 3l4 1 11 11-4 4L4 8z M14 19l5-5 M17 18l4 4 M20 3l-4 1-3 3 M8 13l-4 4 M4 14l5 5 M6 18l-4 4",
    shield:"M12 2l8 3v6q0 6-8 11-8-5-8-11V5z M12 6v11",
    gem:"M3 8l4-5h10l4 5-9 13z M3 8h18 M8 8l4 13 4-13",
    sword:"M4 21l5-5 M5 12l7 7 M8 14L18 4l4-1-1 5-10 10",
    list:"M8 6h13 M8 12h13 M8 18h13 M3 6h.01 M3 12h.01 M3 18h.01",
    check:"M4 12l5 5L20 6",flag:"M4 21V4q4-3 8 0t8 0v10q-4 3-8 0t-8 0",
    external:"M14 3h7v7 M21 3l-9 9 M10 5H5q-2 0-2 2v12q0 2 2 2h12q2 0 2-2v-5",
    pack:"M6 8h12l2 2v10H4V10z M9 8V5q0-2 3-2t3 2v3 M7 13h10v5H7z",
    nodes:"M7 6h9 M6 7v10 M9 18h6 M3 3h5v5H3z M16 3h5v5h-5z M3 16h5v5H3z M16 16h5v5h-5z",
    settings:"M3 6h5m5 0h8 M3 17h10m5 0h3 M9 3h4v6H9z M14 14h4v6h-4z",
    scroll:"M6 3h14v13q0 4-4 4H5q-3 0-3-3v-2h13v2q0 3 3 3 M6 3v12 M9 7h8 M9 11h6",
    spark:"M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z",
    compass:"M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0 M16 7l-3 7-6 3 3-7z"
  };
  const chapters=window.CHAPTERS;
  const builds=window.CAL_BUILDS;
  const fargo=window.FARGO;
  const bosses = [window.BOSS_EARLY, window.BOSS_HARD, window.BOSS_LATE, window.BOSS_CHAMPIONS, window.BOSS_EXTRA]
    .filter(Array.isArray).flat();
  const bossById = new Map(bosses.map(boss => [boss.id, boss]));
  if (bosses.length) document.querySelector("#boss-count").textContent = bosses.length+" 个挑战";
  const main=document.querySelector("main");
  const applicationScript = document.querySelector("script[src$='app.js']");
  function asset(path) {
    if (!path.startsWith("assets/")) return path;
    return window.ATLAS_EMBED?.[path] || (applicationScript?.src ? new URL(path,applicationScript.src).href : path);
  }
  const nav=document.querySelector("#top-nav");
  const dialog=document.querySelector("#search-dialog");
  const overview=document.querySelector("#overview-dialog");
  const query=document.querySelector("#query");
  const sources={
    cal:"https://calamity.huijiwiki.com/wiki/指南/各阶段发展路线/子页面快速链接",
    fargo:"https://fargosmods.wiki.gg/zh/wiki/Bosses",
    dlc:"https://steamcommunity.com/sharedfiles/filedetails/?id=3044249615",
    patch:"https://steamcommunity.com/sharedfiles/filedetails/changelog/3044249615?p=4",
    guide:"https://calamitymod.wiki.gg/wiki/Mod_progression",
    energy:"https://fargosmods.wiki.gg/wiki/Eternal_Energy"
  };
  const groups={vanilla:["原版","#9db4cf"],cal:["灾厄","#f29c83"],fargo:["Fargo","#bd9fe5"]};
  const tabs={loadout:["Boss 备战","swords"],bosses:["联动流程","map"],route:["职业配装","route"],sources:["资料来源","book"]};
  const defaultBoss = bosses.find(boss => boss.name === "荒漠灾虫") || bosses[0];
  const defaultState={view:"loadout",cls:"melee",stage:0,mode:"base",boss:defaultBoss?.id};
  let state={...defaultState};
  let searchTargets=[];
  let completed={};
  try{completed=JSON.parse(localStorage.getItem("terra-atlas-progress-v1"))||{};if(typeof completed!=="object"||Array.isArray(completed))completed={}}catch{}
  const weaponNames = new Map();
  for (const weapon of window.ATLAS_WEAPONS || []) {
    for (const name of [weapon.name,...(weapon.aliases || [])]) if (name) weaponNames.set(name,weapon);
  }
  const classExamples = {melee:"泰拉刃",ranged:"蜂膝弓",magic:"紫晶法杖",summon:"蜘蛛法杖",rogue:"凝胶飞镖"};
  function classImage(id) {
    const item=weaponNames.get(classExamples[id]);
    return `<img src="${esc(asset(item.image))}" alt="" title="${esc(item.name)} · Wiki 物品栏图">`;
  }
  const quoted = [...weaponNames.keys()].sort((a,b)=>b.length-a.length)
    .map(name=>name.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"));
  const weaponPattern = quoted.length ? new RegExp(quoted.join("|"),"g") : null;
  function esc(value){return String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c])}
  function icon(key){return '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="'+(paths[key]||paths.spark)+'"/></svg>'}
  function fillIcons(root){root.querySelectorAll("[data-icon]").forEach(el=>{el.innerHTML=icon(el.dataset.icon)})}
  function pad(n){return String(n).padStart(2,"0")}
  function link(url,title){if(!/^https:\/\//.test(url))return "";return '<a class="source-link" href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(title)+icon("external")+'</a>'}
  const ambiguousNames = new Set(["金羽","雪崩","银河","烈风","憎恨","风暴","信风","血涌","异端","永劫","羽刃","牺牲","余震","火山","星光","日暮","海啸","夜光","飞龙","投刀","晨星"]);
  function weaponText(value, interactive=true, weaponSlot=false, alreadyNamed=[]) {
    const text = String(value || "");
    if (!weaponPattern) return esc(text);
    const parts = [];
    const shown = new Set(alreadyNamed.map(name=>weaponNames.get(name)?.name || name));
    let end = 0;
    for (const match of text.matchAll(weaponPattern)) {
      const weapon = weaponNames.get(match[0]);
      if (shown.has(weapon.name)) continue;
      if (ambiguousNames.has(match[0]) && !weaponSlot && text!==match[0]) {
        const before = text.slice(0,match.index);
        const after = text.slice(match.index+match[0].length);
        if (!/(?:做成|武器[「“]?|主手[「“]?|改用|装备|拿到|使用|刷取|取得)$/.test(before) || !/^([」”，。、；；）\s]|$)/.test(after)) continue;
      }
      const label = esc(match[0]);
      shown.add(weapon.name);
      const title = esc(weapon.name+" · "+weapon.credit);
      const image = `<img src="${esc(asset(weapon.image))}" width="29" height="29" alt="" loading="lazy">`;
      const content = interactive
        ? `<a class="weapon-file" href="${esc(weapon.filePage || weapon.url)}" title="${title}" aria-label="${esc(weapon.name)}的 Wiki 原图" target="_blank" rel="noopener noreferrer">${image}</a><a class="weapon-info" href="${esc(weapon.url)}" target="_blank" rel="noopener noreferrer">${label}</a>`
        : image+label;
      parts.push(esc(text.slice(end,match.index)), `<span class="weapon-name" title="${title}">${content}</span>`);
      end = match.index + match[0].length;
    }
    return parts.join("")+esc(text.slice(end));
  }
  function flowAt(stage, mode=state.mode) {
    return window.ATLAS_FLOW[stage].filter(step=>!step.mode || step.mode===mode);
  }
  function sideEncounters(stage) {
    const scheduled = new Set(flowAt(stage).flatMap(step=>step.ids));
    return bosses.filter(boss=>bossStage(boss,state.mode)===stage && !scheduled.has(boss.id));
  }
  function orderedBosses(stage) {
    return [...flowAt(stage).flatMap(s=>s.ids.map(id=>bossById.get(id)).filter(Boolean)),...sideEncounters(stage)];
  }
  function completedBoss(id) { return Boolean(completed[[state.mode,state.cls,"boss",id].join("-")]); }
  function encounterChip(id) {
    const b = bossById.get(id);
    if (!b) return "";
    const [name,color] = groups[b.group];
    return `<a class="encounter-chip" style="--origin:${color}" href="${route({view:"loadout",boss:id})}">
      <span>${esc(name)}</span>${esc(b.name)}${completedBoss(id)?'<b aria-label="已击败">✓</b>':""}</a>`;
  }
  function encounterChoices(ids) {
    if (!ids.includes("hive-mind") || !ids.includes("perforators")) return ids.map(encounterChip).join("");
    return `<div class="world-paths">${[["腐化","eater-of-worlds","hive-mind"],["猩红","brain-of-cthulhu","perforators"]].map(
      ([world,first,second])=>`<div><strong>${world}</strong>${encounterChip(first)}<span aria-hidden="true">›</span>${encounterChip(second)}</div>`
    ).join("")}</div>`;
  }
  function combatPosition(boss) {
    const path = chapters.flatMap((_,i)=>flowAt(i));
    const index = path.findIndex(s=>s.ids.includes(boss.id));
    if (index >= 0) return {current:path[index], next:path[index+1]};
    const anchor = path.find(s=>s.ids.includes(boss.afterId));
    return {current:{title:boss.routeType || "同期支线",type:boss.routeType || "支线"}, next:anchor ? path[path.indexOf(anchor)+1] : flowAt(state.stage+1<chapters.length?state.stage+1:state.stage)[0]};
  }
  function bossStage(boss, mode) {
    return mode === "dlc" ? (boss.dlc?.stage ?? boss.stage) : boss.stage;
  }
  function route(patch = {}) {
    const s = {...state, ...patch};
    const params = new URLSearchParams({class:s.cls, stage:s.stage+1, mode:s.mode});
    if (s.view === "loadout" && defaultBoss) {
      let boss = bossById.get(s.boss) || defaultBoss;
      if (!patch.boss && state.view !== "loadout" && bossStage(boss, s.mode) !== s.stage) {
        boss = bosses.find(b => bossStage(b, s.mode) === s.stage) || boss;
      }
      params.set("boss", boss.id);
      params.set("stage", bossStage(boss, s.mode)+1);
    }
    return "#"+s.view+"?"+params;
  }
  function readRoute(){
    const [view,params]=location.hash.slice(1).split("?");
    const q=new URLSearchParams(params);
    const cls=q.get("class"), n=Number(q.get("stage"));
    const mode = ["base","dlc"].includes(q.get("mode")) ? q.get("mode") : state.mode;
    const page = Object.hasOwn(tabs,view) ? view : "loadout";
    const boss = bossById.get(q.get("boss")) || bossById.get(state.boss) || defaultBoss;
    const stage = Number.isInteger(n) && n>=1 && n<=8 ? n-1 : state.stage;
    return {view:page,cls:Object.hasOwn(classes,cls)?cls:state.cls,
      stage:page==="loadout" && boss?bossStage(boss,mode):stage,mode,boss:boss?.id};
  }
  function progressKey(i){return [state.mode,state.cls,i].join("-")}
  function navigate(patch) {
    // Another control can fire before hashchange finishes rendering the last selection.
    state = readRoute();
    location.hash = route(patch);
  }
  function modeSwitch(){return '<div class="modes" role="group" aria-label="联动配置">'+[["base","基础同开"],["dlc","DLC 联动"]].map(([id,label])=>'<button type="button" data-mode="'+id+'" class="'+(state.mode===id?"active":"")+'" aria-pressed="'+(state.mode===id)+'">'+label+'</button>').join("")+'</div>'}
  function classesView() {
    const cards = Object.entries(classes).map(([id, info]) => {
      const active = id === state.cls;
      return `<a class="class-card ${active ? 'selected' : ''}" style="--accent:${info.color}"
          href="${route({cls:id})}" ${active ? 'aria-current="true"' : ''}>
        ${classImage(id)}
        <span><b>${info.name}</b><small lang="en">${info.en}</small></span>
        ${active ? '<span class="select-check" aria-hidden="true">✓</span>' : ''}
      </a>`;
    });
    return `<section aria-labelledby="classes-heading">
      <div class="section-line">
        <h2 id="classes-heading">${icon("swords")}选择职业</h2>
        <button class="overview-trigger" type="button" id="open-overview">${icon("nodes")}全程配装</button>
      </div>
      <div class="classes">${cards.join("")}</div>
    </section>`;
  }
  function stageMenu(){
    const done=chapters.reduce((n,_,i)=>n+Number(Boolean(completed[progressKey(i)])),0);
    return '<aside class="sidebar" aria-label="阶段导航"><div class="side-title"><h2>'+icon("list")+'阶段导航</h2><span class="count">'+pad(state.stage+1)+' / 08</span></div><div class="stage-list">'+chapters.map((ch,i)=>{
      const checked=Boolean(completed[progressKey(i)]),active=state.stage===i;
      return '<a href="'+route({stage:i})+'" class="stage-link '+(checked?"done ":"")+(active?"selected":"")+'" '+(active?'aria-current="step"':'')+'><span class="stage-num">'+(checked?"✓":pad(i+1))+'</span><span><b>'+ch.name+'</b><small>'+ch.range+'</small></span></a>';
    }).join("")+'</div><div class="side-progress"><div class="progress-label"><span>职业完成进度</span><span>'+done+' / 8</span></div><div class="track"><i style="width:'+done*12.5+'%"></i></div></div><div class="mobile-stage"><label for="stage-select">阶段导航</label><select id="stage-select">'+chapters.map((ch,i)=>'<option value="'+i+'" '+(i===state.stage?"selected":"")+'>'+pad(i+1)+' · '+ch.name+(completed[progressKey(i)]?' ✓':'')+'</option>').join("")+'</select></div></aside>';
  }
  function gear(name,value,symbol,color){return '<div class="gear" style="--gear-color:'+color+'"><div class="gear-label">'+icon(symbol)+name+'</div><p>'+weaponText(value,true,name==="武器")+'</p></div>'}
  const commonBossNames = {
    "荒漠灾虫":["荒灾"], "史莱姆之神":["史神"], "血肉墙":["肉山"],
    "双子魔眼":["双子"], "机械骷髅王":["铁骷髅"], "毁灭者":["铁长直"],
    "世纪之花":["世花"], "月亮领主":["月总"], "亵渎天神":["普罗维登斯"],
    "噬魂幽花":["幽花"], "神明吞噬者":["神吞"], "宇宙英灵":["厄里达诺斯"],
    "重生之龙":["犽戎"], "至尊女巫":["至尊灾厄","灾厄女巫"], "星流巨械":["嘉登"]
  };
  function namesForBoss(boss) {
    const aliases = Object.entries(commonBossNames)
      .filter(([name, others]) => [name,...others].some(n => boss.name.includes(n)))
      .flatMap(([name, others]) => [name,...others]);
    return [...new Set([boss.name, ...(boss.aliases || []), ...aliases])];
  }
  function loadoutFor(boss, cls, mode) {
    const extra = mode === "dlc" ? boss.dlc?.classes?.[cls] : null;
    return {...boss.classes[cls], ...extra};
  }
  function itemName(item) {
    const illustrated = weaponText(item.name);
    if (illustrated !== esc(item.name)) return illustrated;
    const url = item.url || item.source;
    if (!/^https:\/\//.test(url || "")) return esc(item.name);
    return `<a class="item-source" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(item.name)}${icon("external")}</a>`;
  }
  // 物品类型以图标库的登记为准：魔石、职业之魂、精华都是饰品，不进武器栏。
  const kindOf = item => weaponNames.get(item.name)?.category || (/套装|盔甲/.test(item.name) ? "armor" : "weapon");
  function kitFor(boss, build, role=state.cls, mode=state.mode) {
    const choices = window.ATLAS_LOADOUT_OPTIONS?.(boss.id,role,mode) || {weapons:[],armor:[]};
    const supplies = window.ATLAS_SUPPLIES?.(boss.id,role,mode) || {potions:[],resources:[]};
    const weapons = [], armor = [], mounts = [];
    for (const item of [...build.cal,...build.fargo]) {
      const kind = kindOf(item);
      if (kind === "armor") armor.push(item);
      else if (kind === "mount") mounts.push(item);
      else if (kind === "weapon") weapons.push(item);
      // 饰品统一由 ATLAS_ACCESSORY_ROWS 按槽位给出，这里不再重复收。
    }
    const rows = window.ATLAS_ACCESSORY_ROWS?.(boss.id,role,mode) || [];
    const sections = [
      ["weapons","武器","sword",[...weapons,...choices.weapons]],
      ["armor","防具","shield",[...armor,...choices.armor]],
      ["accessories","饰品","gem",rows.flatMap(r=>r.items)],
      ["potions","药水","spark",supplies.potions],
      ["food","食物","pack",supplies.food||[]],
      ["drink","酒水","spark",supplies.drink||[]],
      ["stations","场地增益","flag",supplies.stations||[]],
      ["flasks","武器灌注","sword",supplies.flasks||[]],
      ["ammo","弹药","pack",supplies.ammo||[]],
      ["misc","其他补给","gem",supplies.misc||[]]
    ];
    if (mounts.length) sections.splice(2,0,["mounts","坐骑","route",mounts]);
    return sections.filter(([,,,list])=>list.length).map(([key,label,symbol,list])=>{
      const suggestions = new Map();
      for (const item of list) {
        const name = item.name.split(/[（(·]/)[0].trim();
        const existing=suggestions.get(name);
        if (!existing) suggestions.set(name,item);
        else if (item.slot && !existing.slot) suggestions.set(name,{...existing,slot:item.slot});
      }
      return {key,label,symbol,items:[...suggestions.values()],rows:key==="accessories"?rows:null};
    });
  }
  function itemSource(item) {
    const url=item.url || item.source || "";
    if (url.includes("fargosmods.")) return "Fargo Wiki";
    if (url.includes("calamity." ) || url.includes("calamitymod.")) return "灾厄 Wiki";
    if (url.includes("terraria.wiki.")) return "原版 Wiki";
    return "获取依据";
  }
  // 每件先说「给什么效果」，再说「怎么拿到」。效果是挑装备的依据，来源是执行步骤。
  function itemLine(item) {
    return `<li>
      <strong>${itemName(item)}</strong>${item.slot?`<span class="item-purpose">${esc(item.slot)}</span>`:""}
      ${item.effect?`<p class="item-effect">${weaponText(item.effect,true,false,[item.name])}</p>`:""}
      <p>${weaponText(item.how,true,false,[item.name])}</p>
      ${link(item.url || item.source,itemSource(item))}
    </li>`;
  }
  function inventorySection(group) {
    const list = items => '<ul class="kit-items">'+items.map(itemLine).join("")+"</ul>";
    const hints = {
      weapons:"按场地和弹道带一把主手、一把备用。点图看 Wiki 原图，点名称查物品。",
      armor:"每项是一种套装方案，优先凑齐套装效果。",
      accessories:"经典 5 格、专家 6 格、大师 7 格。下面按用途分槽，每槽给主选与可替换项，按已有的东西挑。",
      mounts:"坐骑占独立栏位，不挤占饰品格。",
      potions:"按战斗长度备药；同名增益刷新时长，治疗药共用冷却。",
      food:"饱食分「吃得好／相当满意／酒足饭饱」三档，同时只生效最高一档，低档不必重复吃。",
      drink:"麦芽酒与清酒给「微醺」：近战三项加成，代价是 4 点防御，只有近战与鞭击值得喝。果汁类属于饱食，不与微醺冲突。",
      stations:"放置后右键或站在范围内取得，不占使用次数，多人可共享。开战前先摆好。",
      flasks:"灌注给近战、鞭击与灾厄盗贼攻击附加减益，一次只能维持一种。",
      ammo:"按实际使用的武器与职业机制取用。",
      misc:"机动与召唤类补给，按这场战斗的场地和职业机制取用。"
    };
    // 饰品按槽位展示：每槽一个标题，主选在前，备选折在后面。
    if (group.rows) {
      const slots = group.rows.map(row=>`<div class="acc-slot">
        <h5>${esc(row.slot)}</h5>
        <ul class="kit-items">${row.items.map((item,i)=>itemLine({...item,slot:i===0?"主选":"备选"})).join("")}</ul>
      </div>`).join("");
      return `<section class="kit-group" data-kit-group="${group.key}" id="kit-${group.key}"><header>
        <h4>${icon(group.symbol)}${group.label}</h4><small>${group.rows.length} 槽 · ${group.items.length} 件可选</small></header>
        <p class="kit-hint">${hints[group.key]}</p>${slots}</section>`;
    }
    const limit = group.key==="weapons"||group.key==="armor" ? 3 : group.key==="potions" ? 6 : 4;
    return `<section class="kit-group" data-kit-group="${group.key}" id="kit-${group.key}"><header>
      <h4>${icon(group.symbol)}${group.label}</h4><small>${group.items.length} 项</small></header>
      <p class="kit-hint">${hints[group.key]}</p>
      ${list(group.items.slice(0,limit))}
      ${group.items.length>limit?`<details class="kit-more"><summary>展开其余 ${group.items.length-limit} 项${group.label}</summary>${list(group.items.slice(limit))}</details>`:""}
    </section>`;
  }
  function inventory(kit) {
    return `<section class="pre-fight kit" id="preparation" tabindex="-1"><h3 class="mini-title">${icon("pack")}${classes[state.cls].name}战前配装</h3>
      <div class="kit-filters" role="group" aria-label="按装备栏查看">
        <button type="button" data-kit-filter="all" aria-pressed="true">全部</button>
        ${kit.map(g=>`<button type="button" data-kit-filter="${g.key}" aria-controls="kit-${g.key}" aria-pressed="false">${g.label}</button>`).join("")}
      </div>${kit.map(inventorySection).join("")}</section>`;
  }
  function firstBuild(kit) {
    const mainWeapon=kit[0].items[0],armor=kit[1].items[0];
    const accessories=kit[2].items;
    const movement=accessories.find(item=>item.slot?.includes("机动"));
    const primary=accessories.find(item=>item.slot==="本职输出");
    const fargoPick=accessories.find(item=>itemSource(item)==="Fargo Wiki" && item!==primary && item!==movement);
    const picks=[["主手",mainWeapon],["套装",armor],["输出位",primary],["机动位",movement],["Fargo 搭配",fargoPick]].filter(([,item])=>item);
    return `<section class="quick-kit" aria-label="首战建议搭配"><h3>${icon("pack")}首战建议</h3>
      <dl>${picks.map(([label,item])=>`<div><dt>${label}</dt><dd>${itemName(item)}</dd></div>`).join("")}</dl></section>`;
  }
  function bossOptions() {
    return chapters.map((chapter,index) => {
      const choices = orderedBosses(index);
      if (!choices.length) return "";
      return `<optgroup label="${pad(index+1)} · ${esc(chapter.name)}">${choices.map(b =>
        `<option value="${esc(b.id)}" ${b.id===state.boss?"selected":""}>${esc(b.name)}</option>`
      ).join("")}</optgroup>`;
    }).join("");
  }
  function bossGuideView() {
    const boss = bossById.get(state.boss);
    if (!boss) return '<p class="panel empty-msg">Boss 配装资料载入失败，请刷新页面重试。</p>';
    const cls = classes[state.cls];
    const ch = chapters[state.stage];
    const build = loadoutFor(boss,state.cls,state.mode);
    const kit = kitFor(boss,build);
    const extra = state.mode === "dlc" ? boss.dlc : null;
    const tactics = window.ATLAS_TACTICS[boss.id];
    const position = combatPosition(boss);
    let prepStops=window.ATLAS_PREP_STOPS[boss.id] || (boss.afterId?[boss.afterId]:[]);
    if(boss.id==="eridanus")prepStops=state.mode==="dlc"?["devourer-of-gods"]:["polterghast"];
    if(boss.id==="mutant")prepStops=state.mode==="dlc"?["abominationn","exo-mechs","supreme-calamitas"]:["abominationn","yharon"];
    if(boss.branch==="champions")prepStops=["moon-lord"];
    const evilPairs = {"eater-of-worlds":"hive-mind","hive-mind":"eater-of-worlds","brain-of-cthulhu":"perforators","perforators":"brain-of-cthulhu"};
    const peers = evilPairs[boss.id] ? [evilPairs[boss.id]] : (position.current.ids || []).filter(id=>id!==boss.id);
    const done = completedBoss(boss.id);
    const note = extra?.note ? `<aside class="boss-condition">
      <b>${icon("nodes")} DLC · 永恒＋复仇</b><span>${esc(extra.note)}</span>
    </aside>` : "";
    const refs = [...boss.sources, ...(extra?.sources || [])];
    for (const entry of tactics?.sources || []) {
      const url = typeof entry==="string" ? entry : entry.url;
      if (!url || refs.some(ref=>ref.url===url)) continue;
      let title = decodeURIComponent(new URL(url).pathname.split("/").pop()).replaceAll("_"," ");
      refs.push({url,label:(typeof entry==="object" && entry.label) || title});
    }
    return classesView()+`<section class="boss-workbench" aria-label="按 Boss 查询配装">
      <div class="panel boss-toolbar">
        <div class="boss-picker"><label for="boss-select">${icon("compass")} 挑战目标</label>
          <select id="boss-select">${bossOptions()}</select>
        </div>
        <div class="boss-config"><span>联动配置</span>${modeSwitch()}</div>
      </div>
      <article class="panel boss-sheet" id="boss-guide" aria-labelledby="boss-title">
        <header class="boss-heading">
          <div class="boss-heading-text">
            <div class="head-labels"><span class="stage-tag">${esc(groups[boss.group][0])}</span>
              <a class="era stage-jump" href="${route({view:"bosses",stage:state.stage})}">${esc(ch.era)} · ${esc(ch.name)}</a>
              <span class="flow-type">${esc(position.current.type)}</span></div>
            <h2 id="boss-title">${esc(boss.name)}</h2>
          </div>
          <button type="button" id="boss-complete" class="action ${done?"checked":""}" aria-pressed="${done}">${icon("check")}${done?"已击败":"标记击败"}</button>
        </header>
        <div class="boss-gate"><strong>${icon("flag")} 备战前提</strong><p>${esc(extra?.gate || boss.gate)}</p></div>
        ${note}
        ${firstBuild(kit)}
        <nav class="guide-jumps" aria-label="本场备战目录"><button type="button" data-jump="preparation">战前配装</button><button type="button" data-jump="fight-tactics">场地与打法</button><button type="button" data-jump="first-drop">战后首换</button><button type="button" data-jump="next-fight">后续路线</button></nav>
        <div class="boss-body">
          ${inventory(kit)}
          <aside class="boss-aside" aria-label="本场攻略">
          <section class="first-upgrade" id="first-drop" tabindex="-1">
            <h3>${icon("spark")}战后首换</h3>
            <strong>${itemName(build.after)}</strong><p>${weaponText(build.after.how,true,false,[build.after.name])}</p>
            ${link(build.after.source || build.after.url,"核对掉落或配方")}
            ${build.afterFargo ? `<div class="alt-drop"><small>Fargo 同场备选</small>
              <strong>${itemName(build.afterFargo)}</strong><p>${weaponText(build.afterFargo.how,true,false,[build.afterFargo.name])}</p>
              ${link(build.afterFargo.source || build.afterFargo.url,"核对 Fargo 掉落")}</div>` : ""}
          </section>
        ${tactics ? `<section class="combat-plan" id="fight-tactics" tabindex="-1" aria-label="实战准备"><h3 class="mini-title">${icon("compass")}开战前的安排</h3><dl>
          <div><dt>场地与召唤</dt><dd>${weaponText(tactics.arena)}</dd></div>
          <div><dt>危险招式</dt><dd>${weaponText(tactics.threat)}</dd></div>
          <div style="--role-color:${cls.color}"><dt>${esc(cls.name)}打法</dt><dd>${weaponText(tactics.classes[state.cls])}</dd></div>
        </dl></section>` : ""}
        <section class="next-checkpoint" id="next-fight" tabindex="-1"><h3 class="mini-title">${icon("route")}联动路线</h3>
          <p><b>${esc(position.current.title)}</b>${position.current.note?" · "+weaponText(position.current.note):""}</p>
          ${prepStops.length ? `<div class="adjacent"><strong>本套配装参考前站</strong><div>${prepStops.map(encounterChip).join("")}</div></div>` : ""}
          ${peers.length ? `<div class="adjacent"><strong>同一节点</strong><div>${peers.map(encounterChip).join("")}</div></div>` : ""}
          ${position.next ? `<div class="adjacent"><strong>下一节点</strong><div>${encounterChoices(position.next.ids)}</div></div>` : ""}
          <a class="source-link" href="${route({view:"bosses",stage:state.stage})}">查看完整联动流程</a>
        </section>
        </aside></div>
        <details class="boss-citations"><summary>本战 Wiki 依据（${refs.length}）</summary><div class="boss-references">${refs.map(ref=>link(ref.url,ref.label)).join("")}</div></details>
      </article>
      <div class="lookup-foot">
        <a class="source-link" href="${route({view:"route"})}">${icon("route")}查看本阶段的${cls.name}路线</a>
        <a class="source-link" href="${route({view:"bosses"})}">${icon("map")}查看联动流程</a>
      </div>
    </section>`;
  }
  function stagePanel(){
    const i=state.stage,ch=chapters[i],b=builds[state.cls][i],f=fargo.stages[i];
    const done=Boolean(completed[progressKey(i)]);
    const dlc=state.mode==="dlc";
    const equipment = [
      gear("武器", b.weapon, "sword", "#9ce3bd"),
      gear("防具", b.armor, "shield", "#95c9ed"),
      gear("饰品", b.accessory, "gem", "#c8acea")
    ].join("");
    const modeNote = dlc ? `<section class="callout">
      <strong>${icon("nodes")} DLC 联动条件 · 永恒＋复仇</strong>
      <p>${esc(f.dlc)}</p><div class="source-row">${link(f.dlcSource,"联动依据")}</div>
    </section>` : "";
    const targetTags = orderedBosses(i).map(b=>encounterChip(b.id)).join("");
    const previous = i > 0
      ? `<a class="step-button" href="${route({stage:i-1})}">上一阶段</a>`
      : '<span class="small-meta">职业路线起点</span>';
    const next = i < chapters.length - 1
      ? `<a class="step-button next" href="${route({stage:i+1})}">下一阶段 · ${chapters[i+1].name}</a>`
      : `<a class="step-button next" href="${route({view:"bosses"})}">查看全程图谱</a>`;
    return `<div class="work-area">
      <div class="mode-row"><span>${icon("settings")}联动配置</span>${modeSwitch()}</div>
      <article class="panel stage-panel" id="stage-detail">
        <div class="stage-head">
          <div class="head-top">
            <div class="head-labels"><span class="stage-tag">STAGE ${pad(i+1)}</span><span class="era">${ch.era}</span></div>
            <button type="button" class="action ${done?'checked':''}" id="complete" aria-pressed="${done}">${icon("check")}${done?'已完成':'标记完成'}</button>
          </div>
          <h2>${ch.name}</h2><p>${ch.intro}</p>
        </div>
        <div class="detail">
          <h3 class="mini-title">${icon("pack")}${classes[state.cls].name}配装</h3>
          <div class="gear-grid">${equipment}</div>
          <dl class="notes">
            <div class="note"><dt>获取顺序</dt><dd>${weaponText(b.acquire)}</dd></div>
            <div class="note"><dt>实战打法</dt><dd>${weaponText(b.tactic)}</dd></div>
          </dl>
          <div class="source-row">${link(b.source,"灾厄装备指南")}</div>
          ${stageDetail(i)}
          <section class="fargo-block">
            <h3>${icon("layers")}Fargo 搭配 · ${esc(f.name)}</h3>
            <p>${weaponText(f.goal)}</p><p><strong>${classes[state.cls].name}：</strong>${weaponText(f.classes[state.cls])}</p>
            <div class="source-row">${link(f.source,"Fargo 资料")}</div>
          </section>
          ${modeNote}
          <section class="route-stops">
            <h3 class="mini-title">${icon("flag")}阶段目标</h3>
            <div class="stop-tags">${targetTags}</div><p class="end-goal">${ch.gate}</p>
            <div class="source-row"><a class="source-link" href="${route({view:"loadout",stage:i})}">${icon("swords")}按 Boss 查询战前与战后装备</a></div>
            <div class="source-row"><a class="source-link" href="${route({view:"bosses"})}">${icon("map")}在 Boss 图谱中查看</a></div>
          </section>
        </div>
        <div class="step-nav">${previous}${next}</div>
      </article>
    </div>`;
  }
  // 阶段配装的实体清单：把本档每场战斗的可选武器／防具／饰品汇总，按职业过滤。
  function stageDetail(i) {
    const note = window.ATLAS_STAGE_NOTES?.[i];
    const focus = window.ATLAS_CLASS_FOCUS?.[state.cls]?.[i];
    const fights = orderedBosses(i);
    const weapons = new Map(), armors = new Map(), accs = new Map();
    for (const boss of fights) {
      const options = window.ATLAS_LOADOUT_OPTIONS?.(boss.id,state.cls,state.mode);
      if (!options) continue;
      for (const w of options.weapons) if (!weapons.has(w.name)) weapons.set(w.name,w);
      for (const a of options.armor) if (!armors.has(a.name)) armors.set(a.name,a);
      for (const a of window.ATLAS_ACCESSORIES?.(boss.id,state.cls,state.mode) || [])
        if (!a.alternative && !accs.has(a.name)) accs.set(a.name,a);
    }
    const column = (title, symbol, map, limit) => {
      const items = [...map.values()];
      if (!items.length) return "";
      return `<div class="stage-column"><h4>${icon(symbol)}${title}<small>${items.length}</small></h4>
        <ul class="stage-gear">${items.slice(0,limit).map(item=>`<li>${itemName(item)}${item.effect?`<span>${esc(item.effect)}</span>`:""}</li>`).join("")}</ul>
        ${items.length>limit?`<details class="kit-more"><summary>其余 ${items.length-limit} 项</summary>
          <ul class="stage-gear">${items.slice(limit).map(item=>`<li>${itemName(item)}${item.effect?`<span>${esc(item.effect)}</span>`:""}</li>`).join("")}</ul></details>`:""}
      </div>`;
    };
    const parts = [];
    if (focus) parts.push(`<section class="class-focus"><h3 class="mini-title">${icon("swords")}${classes[state.cls].name}本档要点</h3><p>${weaponText(focus)}</p></section>`);
    parts.push(`<section class="stage-gear-grid">
      ${column("可做武器","sword",weapons,6)}
      ${column("可做防具","shield",armors,5)}
      ${column("饰品主选","gem",accs,8)}
    </section>`);
    if (note) parts.push(`<section class="stage-brief compact"><dl>
      <div><dt>${icon("pack")}本档换装</dt><dd>${weaponText(note.unlock)}</dd></div>
      <div><dt>${icon("layers")}Fargo 线</dt><dd>${weaponText(note.fargoLine)}</dd></div>
      <div class="warn"><dt>${icon("compass")}容易踩的坑</dt><dd>${weaponText(note.pitfall)}</dd></div>
    </dl></section>`);
    return parts.join("");
  }
  function mapCard(ch,i){
    const optional = sideEncounters(i);
    const steps = flowAt(i).map(s=>{
      const side = optional.filter(b=>s.ids.includes(b.afterId));
      return `<li class="flow-stop"><i aria-hidden="true"></i><div>
        <div class="flow-line"><small>${esc(s.type)}</small><h3>${esc(s.title)}</h3></div>
        <p>${weaponText(s.note)}</p><div class="flow-choices">${encounterChoices(s.ids)}</div>
        ${side.length?`<details class="flow-side"><summary>同期支线（${side.length}）</summary><div class="flow-choices">${side.map(b=>encounterChip(b.id)).join("")}</div></details>`:""}
      </div></li>`;
    }).join("");
    const anchored = new Set(flowAt(i).flatMap(s=>s.ids));
    const other = optional.filter(b=>!anchored.has(b.afterId));
    const note = window.ATLAS_STAGE_NOTES?.[i];
    const brief = note ? `<section class="stage-brief">
      <dl>
        <div><dt>${icon("flag")}进入门槛</dt><dd>${weaponText(note.gate)}</dd></div>
        <div><dt>${icon("pack")}本档换装</dt><dd>${weaponText(note.unlock)}</dd></div>
        <div><dt>${icon("layers")}Fargo 线</dt><dd>${weaponText(note.fargoLine)}</dd></div>
        <div><dt>${icon("route")}推荐顺序</dt><dd>${weaponText(note.order)}</dd></div>
        <div class="warn"><dt>${icon("compass")}容易踩的坑</dt><dd>${weaponText(note.pitfall)}</dd></div>
      </dl>
      <div class="source-row">${link(note.calRef,"灾厄阶段指南")}${link(note.fargoRef,"Fargo 依据")}</div>
    </section>` : "";
    return `<article class="panel flow-panel" id="map-${i+1}">
      <header><span class="stage-tag">阶段 ${pad(i+1)}</span><h2>${esc(ch.name)}</h2><p>${esc(ch.intro)}</p></header>
      ${brief}
      <ol class="flow-steps">${steps}</ol>
      ${other.length?`<section class="flow-extras"><h3>本阶段的独立挑战</h3><div class="flow-choices">${other.map(b=>encounterChip(b.id)).join("")}</div></section>`:""}
      <div class="flow-footer"><a class="source-link" href="${route({view:"route",stage:i})}">${icon("pack")}${classes[state.cls].name}阶段配装</a>
        ${i<chapters.length-1?`<a class="step-button next" href="${route({view:"bosses",stage:i+1})}">下一阶段 · ${chapters[i+1].name}</a>`:""}</div>
    </article>`;
  }
  function mapView(){
    const menu = chapters.map((ch,i)=>{
      const choices = orderedBosses(i);
      return `<a href="${route({stage:i})}" class="flow-stage ${i===state.stage?"selected":""}" ${i===state.stage?'aria-current="step"':""}>
        <span>${pad(i+1)}</span><div><b>${esc(ch.name)}</b><small>${choices.filter(b=>completedBoss(b.id)).length} / ${choices.length} 已击败</small></div></a>`;
    }).join("");
    return classesView()+`<div class="page-top flow-intro"><div><h2>联动推进流程</h2><p>每个节点共用一档装备。按材料收益推进，遇到世界分支或可选掉落时按需挑选。</p></div>${modeSwitch()}</div>
      <div class="flow-layout"><nav class="panel flow-stages" aria-label="联动流程阶段">${menu}</nav>${mapCard(chapters[state.stage],state.stage)}</div>`;
  }
  function sourceCard(title,body,links){return '<article class="panel source-card"><h3>'+esc(title)+'</h3><p>'+esc(body)+'</p><div class="source-row">'+links.map(([url,label])=>link(url,label)).join("")+'</div></article>'}
  function imageCredits(items) {
    const publishers={cal:"灾厄",vanilla:"原版",fargo:"Fargo"};
    return Object.entries(publishers).map(([mod,title])=>{
      const subset=items.filter(item=>item.mod===mod);
      return `<details class="art-library"><summary>${title}（${subset.length} 件物品）</summary><ul>
        ${subset.map(item=>`<li><b>${esc(item.name)}</b><span>${link(item.wikiItemPage,"物品条目")} ${link(item.filePage,"Wiki 文件页")} ${link(item.sourceImage,"原始图片")}
        ${item.licenseUrl?link(item.licenseUrl,item.license):""}</span></li>`).join("")}</ul></details>`;
    }).join("");
  }
  function sourceView(){
    const refs=[...new Set(Object.values(builds).flat().map(v=>v.source))];
    const weapons = window.ATLAS_WEAPONS;
    const weaponCount = weapons.filter(w=>w.category==="weapon").length;
    const iconCount = weapons.length;
    const cards = [
      sourceCard("灾厄中文维基","职业配装参考灰机 Wiki 的五职业攻略。节点按战前能取得的材料划分，可选掉落和世界邪恶分支在流程图中单列。",[[sources.cal,"中文阶段索引"],[sources.guide,"灾厄进度指南"]]),
      sourceCard("Fargo’s Mods Wiki","首领场地、永恒模式改动、装备与魔石配方取自 Fargo 中英文 Wiki。每场战斗都附有对应条目。",[[sources.fargo,"Fargo 首领索引"],["https://fargosmods.wiki.gg/wiki/Crafting_materials","关键合成材料"]]),
      sourceCard("基础同开与 DLC","基础同开指灾厄与 Fargo’s Souls 同时启用。DLC 配装按另装 Calamity - Fargo’s Souls DLC、使用永恒＋复仇的路线整理；涉及永恒专属掉落时按卡片条件取用。",[[sources.dlc,"联动扩展说明"],[sources.patch,"配方与强度调整"],["https://fargosmods.wiki.gg/wiki/Configuration_option","模式优先级设置"]]),
      sourceCard("游戏物品原图","收录 "+iconCount+" 件物品的 Wiki 物品栏原图，其中武器 "+weaponCount+" 件，另有防具、饰品、药水与职业补给；配装页里出现的每件物品都配图。点击图标打开对应文件页，点击名称查看配方与掉落。原版物品图归 Re-Logic，模组物品图归各自美术团队。",[
        ["https://terraria.wiki.gg/wiki/Weapons","原版武器"],["https://calamitymod.wiki.gg/wiki/Weapons","灾厄武器"],["https://fargosmods.wiki.gg/wiki/Weapons","Fargo 武器"],["https://terraria.wiki.gg/wiki/Terraria_Wiki:Copyrights","原版 Wiki 图像说明"],["https://calamitymod.wiki.gg/wiki/Calamity_Mod_Wiki:General_disclaimer","灾厄 Wiki 图像说明"]])
    ];
    return `<div class="page-top"><div><h2>资料来源与适用范围</h2><p>校对于 2026 年 12 月 9 日。面向 tModLoader 1.4.4 的灾厄 2.x 与 Fargo 魂石。特殊种子、永恒专属掉落与版本限定战斗在对应备战页标注。</p></div></div>
      <div class="sources-grid">${cards.join("")}</div>
      <h2 class="section-subtitle">逐件图标出处</h2><div class="panel art-sources">${imageCredits(weapons)}</div>
      <h2 class="section-subtitle">模式与合成条件</h2><div class="sources-grid">${fargo.modes.map(m=>sourceCard(m.name,m.description,[[m.source,"查看模式依据"]])).join("")}</div>
      <h2 class="section-subtitle">职业装备章节</h2><div class="panel source-card"><div class="source-row">${refs.map((url,i)=>{
        const path = decodeURIComponent(new URL(url).pathname).split("/").filter(x=>x && !["wiki","指南","各阶段发展路线","装备推荐"].includes(x));
        return link(url,path.join(" / ") || "装备章节 "+(i+1));
      }).join("")}</div></div>`;
  }
  function render(){
    state=readRoute();
    nav.innerHTML=Object.entries(tabs).map(([id,[label,symbol]])=>'<a href="'+route({view:id})+'" '+(state.view===id?'class="active" aria-current="page"':'')+'>'+icon(symbol)+label+'</a>').join("");
    if(!builds||!fargo||!chapters){main.innerHTML='<p class="panel empty-msg">图鉴数据未能载入，请重新加载页面。</p>';return}
    const views = {
      loadout: bossGuideView,
      route: () => classesView()+'<div class="route-layout">'+stageMenu()+stagePanel()+'</div>',
      bosses: mapView,
      sources: sourceView
    };
    main.innerHTML = views[state.view]();
    const heading = state.view === "loadout" ? (bossById.get(state.boss)?.name || "Boss 配装") : chapters[state.stage].name;
    document.title = (["route","loadout"].includes(state.view) ? classes[state.cls].name+" · "+heading : tabs[state.view][0])+" | 泰拉图鉴";
  }
  function showOverview() {
    const name = classes[state.cls].name;
    document.querySelector("#overview-heading").innerHTML =
      classImage(state.cls)+name+' · 全程配装';
    document.querySelector("#overview-rows").innerHTML = chapters.map((ch,i) => {
      const build = builds[state.cls][i];
      return `<a class="overview-row" href="${route({view:"route",stage:i})}" data-overview-stage="${i}">
        <span class="stage-num">${pad(i+1)}</span><div>
          <b>${ch.name}</b><small>${ch.era}</small>
          <p><span>武器</span>${weaponText(build.weapon,false,true)}</p>
          <p><span>防具</span>${esc(build.armor)}</p>
          <p><span>Fargo</span>${esc(fargo.stages[i].name)}</p>
        </div></a>`;
    }).join("");
    overview.showModal();
  }
  document.querySelector("#close-overview").addEventListener("click", () => overview.close());
  overview.addEventListener("click", e => {
    const item=e.target.closest("[data-overview-stage]");
    if(!item||e.ctrlKey||e.metaKey)return;
    e.preventDefault();
    const result={target:{view:"route",stage:Number(item.dataset.overviewStage)}};
    overview.close();
    if(item.hash===location.hash)showResult(result);
    else {pendingResult=result;location.hash=item.hash}
  });
  const searchIndexes = new Map();
  function getSearchTargets(){
    if(searchIndexes.has(state.mode))return searchIndexes.get(state.mode);
    const all=[];
    for (const boss of bosses) {
      const stage = bossStage(boss,state.mode);
      const names = namesForBoss(boss);
      for (const id of Object.keys(classes)) {
        const build = loadoutFor(boss,id,state.mode);
        const items = [...kitFor(boss,build,id,state.mode).flatMap(g=>g.items),build.after,...(build.afterFargo?[build.afterFargo]:[])];
        const tactics = window.ATLAS_TACTICS[boss.id];
        all.push({name:boss.name+" · "+classes[id].name,sub:"Boss 备战 · "+chapters[stage].name,
          fields:[...names,boss.id,classes[id].kind,...items.flatMap(x=>[x.name,x.how,...(weaponNames.get(x.name)?.aliases || [])]),...(tactics?[tactics.arena,tactics.threat,tactics.classes[id]]:[])],
          target:{view:"loadout",cls:id,boss:boss.id,stage}});
      }
    }
    for(const [id,cls] of Object.entries(classes)){
      builds[id].forEach((b,i)=>{
        const ch=chapters[i],f=fargo.stages[i];
        all.push({name:cls.name+" · "+ch.name,sub:ch.range,fields:[cls.kind,cls.en,b.weapon,b.armor,b.accessory,b.acquire,b.tactic,f.name,f.goal,f.classes[id],state.mode==="dlc"?f.dlc:""],target:{view:"route",cls:id,stage:i}});
      });
    }
    chapters.forEach((ch,i)=>flowAt(i).forEach(s=>all.push({name:s.title,sub:"联动流程 · "+ch.name,fields:[s.note],target:{view:"bosses",stage:i}})));
    searchIndexes.set(state.mode,all);
    return all;
  }
  function search(){
    const needle=query.value.trim().toLocaleLowerCase();
    const results=document.querySelector("#search-results");
    if(!needle){results.innerHTML='<p>可搜索「肉山」「盗贼 神明吞噬者」或装备名称。</p>';searchTargets=[];return}
    const terms = needle.split(/\s+/);
    function score(v) {
      const heading = (v.name+" "+v.sub).toLowerCase();
      if (terms.every(term=>heading.includes(term))) return 3;
      const content = [heading,...v.fields].join(" ").toLowerCase();
      return terms.every(term=>content.includes(term)) ? 1 : 0;
    }
    searchTargets=getSearchTargets().map(v=>[v,score(v)]).filter(([,n])=>n).sort((a,b)=>b[1]-a[1] || Number(b[0].target.cls===state.cls)-Number(a[0].target.cls===state.cls)).map(([v])=>v);
    results.innerHTML='<p>'+(searchTargets.length?'找到 '+searchTargets.length+' 条结果':'未找到匹配条目，试试职业名、Boss 名或装备简称。')+'</p>'+searchTargets.map((v,i)=>{const match=v.fields.find(s=>String(s).toLowerCase().includes(needle));return '<a class="result" href="'+route(v.target)+'" data-result="'+i+'"><b>'+esc(v.name)+'</b><small>'+esc(v.sub)+(match?' · '+esc(match.length>56?match.slice(0,56)+'…':match):'')+'</small></a>'}).join("");
  }
  let pendingResult=null;
  function showResult(v){
    if(v.target.view==="loadout"){document.querySelector("#boss-guide")?.scrollIntoView({block:"start"});return}
    if(v.target.view==="bosses")document.querySelector("#map-"+(v.target.stage+1))?.scrollIntoView({block:"start"});
    else document.querySelector("#stage-detail")?.scrollIntoView({block:"start"});
  }
  function openSearch(){if(dialog.open||overview.open||!builds||!fargo)return;query.value="";search();dialog.showModal();query.focus()}
  document.querySelector("#open-search").addEventListener("click",openSearch);
  document.querySelector("#close-search").addEventListener("click",()=>dialog.close());
  dialog.addEventListener("click",e=>{if(e.target===dialog){const b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close()}});
  query.addEventListener("input",search);
  document.querySelector(".skip").addEventListener("click",e=>{
    e.preventDefault();
    main.focus({preventScroll:true});
    main.scrollIntoView({block:"start"});
  });
  document.querySelector("#search-results").addEventListener("click",e=>{const a=e.target.closest("[data-result]");if(!a||e.ctrlKey||e.metaKey)return;e.preventDefault();const v=searchTargets[Number(a.dataset.result)];dialog.close();if(location.hash===a.hash)showResult(v);else{pendingResult=v;location.hash=a.hash}});
  document.addEventListener("keydown",e=>{if((e.key==="/"||((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"))&&!dialog.open&&!["INPUT","TEXTAREA","SELECT"].includes(e.target.tagName)){e.preventDefault();openSearch()}});
  main.addEventListener("change",e=>{
    if(e.target.id==="stage-select")navigate({stage:Number(e.target.value)});
    if(e.target.id==="boss-select" && bossById.has(e.target.value))navigate({view:"loadout",boss:e.target.value});
  });
  main.addEventListener("click",e=>{
    const jump=e.target.closest("[data-jump]");
    if(jump) {
      const target=document.getElementById(jump.dataset.jump);
      target?.focus({preventScroll:true});
      target?.scrollIntoView({block:"start"});
      return;
    }
    const filter=e.target.closest("[data-kit-filter]");
    if(filter) {
      const key=filter.dataset.kitFilter;
      main.querySelectorAll("[data-kit-filter]").forEach(button=>button.setAttribute("aria-pressed",String(button===filter)));
      main.querySelectorAll("[data-kit-group]").forEach(group=>{
        group.hidden=key!=="all" && group.dataset.kitGroup!==key;
        const more=group.querySelector("details");
        if (more && !group.hidden) more.open=key!=="all";
      });
      return;
    }
    if(e.target.closest("#open-overview")){showOverview();return}
    const mode=e.target.closest("[data-mode]");if(mode){navigate({mode:mode.dataset.mode});return}
    if(e.target.closest("#boss-complete")){
      const key=[state.mode,state.cls,"boss",state.boss].join("-");
      if(completed[key]) delete completed[key]; else completed[key]=true;
      let saved=true;
      try{localStorage.setItem("terra-atlas-progress-v1",JSON.stringify(completed))}catch{saved=false}
      render();
      const button=document.querySelector("#boss-complete");
      button.focus({preventScroll:true});
      if(!saved)button.insertAdjacentHTML("afterend",'<span class="small-meta" role="status">仅本次访问有效</span>');
      return;
    }
    const complete=e.target.closest("#complete");if(complete){
      const key=progressKey(state.stage);if(completed[key])delete completed[key];else completed[key]=true;
      let saved=true;try{localStorage.setItem("terra-atlas-progress-v1",JSON.stringify(completed))}catch{saved=false}
      render();const btn=document.querySelector("#complete");btn.focus({preventScroll:true});if(!saved)btn.insertAdjacentHTML("afterend",'<span class="small-meta" role="status">仅本次访问有效</span>');
    }
  });
  window.addEventListener("hashchange",()=>{
    const old={...state};
    const focus=document.activeElement;
    const focusClass=focus?.closest(".class-card"),focusStage=focus?.closest(".stage-link"),focusMode=focus?.closest("[data-mode]"),focusSelect=focus?.id==="stage-select",stepNav=focus?.closest(".step-nav"),topNav=focus?.closest("#top-nav");
    render();
    if(pendingResult){showResult(pendingResult);pendingResult=null;return}
    if(state.view!==old.view){
      if(state.view==="bosses"&&!topNav){document.querySelector("#map-"+(state.stage+1))?.scrollIntoView({block:"start"})}
      else main.scrollIntoView({block:"start"});
    }else if(stepNav){document.querySelector("#stage-detail")?.scrollIntoView({block:"start"})}
    const selector=focus?.id==="boss-select"?"#boss-select":focusClass?".class-card.selected":focusStage?".stage-link.selected":focusMode?".modes .active":focusSelect?"#stage-select":topNav?"#top-nav .active":null;
    if(selector)document.querySelector(selector)?.focus({preventScroll:true});
  });
  fillIcons(document);render();
})();
