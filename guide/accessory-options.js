// Accessory alternatives use the selected encounter's pre-fight stage.
// Finishing an optional encounter is never assumed before that encounter itself.
//
// A character has five accessory slots, six in Expert, seven in Master. Each row below
// is one slot with a stated purpose, and every slot lists alternatives so the reader can
// swap by what they already own. Effects come from ATLAS_ACCESSORY_POOL.
(() => {
  const P = window.ATLAS_ACCESSORY_POOL;
  const S = window.ATLAS_ACCESSORY_SLOTS;
  const {ench, essences, souls, emblems, avenger} = P;
  const roles = ["melee","ranged","magic","summon","rogue"];

  const afterEye = new Set("horrible-hog eater-of-worlds brain-of-cthulhu hive-mind perforators cursed-coffin dark-mage queen-bee skeletron deerclops deviantt slime-god wall-of-flesh".split(" "));
  // 这些战斗在日历上属于早期档，但实际排在骷髅王之后，护盾与跑靴都该换代。
  const lateEarly = new Set(["deviantt","slime-god","wall-of-flesh","deerclops"]);
  const afterEvil = new Set("hive-mind perforators cursed-coffin dark-mage queen-bee skeletron deerclops deviantt slime-god wall-of-flesh".split(" "));
  const afterBee = new Set("skeletron deerclops deviantt slime-god wall-of-flesh".split(" "));
  const afterDungeon = new Set("deviantt","slime-god","wall-of-flesh");
  const afterSkeletron = new Set(["deerclops","deviantt","slime-god","wall-of-flesh"]);
  const abyss = new Set(["colossal-squid","eidolon-wyrm","reaper-shark","primordial-wyrm"]);
  const underwater = new Set(["giant-clam","giant-clam-hardmode","banished-baron"]);
  const rush = new Set("desert-scourge king-slime eye-of-cthulhu queen-slime wall-of-flesh aquatic-scourge ravager".split(" "));
  const events = new Set("dark-mage ogre betsy flying-dutchman solar-pillar vortex-pillar nebula-pillar stardust-pillar".split(" "));
  const debuffHeavy = new Set("providence polterghast old-duke devourer-of-gods yharon exo-mechs supreme-calamitas abominationn mutant eridanus archmage-permafrost xb-hekate the-lorde boss-rush plaguebringer-goliath".split(" "));

  // 每个槽位：用途、主选、可替换项。主选放第一位，页面按顺序显示。
  const slot = (purpose, primary, ...alts) => ({slot: purpose, primary, alts: alts.filter(Boolean)});

  // 同一档里的战斗也有先后。翅膀、冲刺盾这类换代件按实际前置判断，不看笼统的 stage。
  const afterPlantera = new Set(["leviathan-anahita","astrum-aureus","golem","plaguebringer-goliath","empress-of-light",
    "duke-fishron","ravager","lunatic-cultist","astrum-deus","moon-lord","mothron","mourning-wood","pumpking",
    "everscream","santa-nk1","ice-queen","plaguebringer","betsy","martian-saucer","great-sand-shark"]);
  const afterGolem = new Set(["plaguebringer-goliath","empress-of-light","duke-fishron","ravager","lunatic-cultist",
    "astrum-deus","moon-lord","plaguebringer","betsy","martian-saucer"]);
  const afterMoon = new Set(["profaned-guardians","dragonfolly","providence","ceaseless-void","storm-weaver","signus",
    "polterghast","old-duke","devourer-of-gods","eridanus","yharon","abominationn","exo-mechs","supreme-calamitas",
    "mutant","dungeon-guardian","colossal-squid","eidolon-wyrm","reaper-shark","mauler","nuclear-terror",
    "primordial-wyrm","xb-hekate","archmage-permafrost","the-lorde","boss-rush",
    "champion-timber","champion-terra","champion-earth","champion-nature","champion-life","champion-spirit",
    "champion-death","champion-will"]);
  const afterProvidence = new Set(["ceaseless-void","storm-weaver","signus","polterghast","old-duke","devourer-of-gods",
    "yharon","abominationn","exo-mechs","supreme-calamitas","mutant","colossal-squid","eidolon-wyrm","reaper-shark",
    "mauler","nuclear-terror","primordial-wyrm","xb-hekate","archmage-permafrost","the-lorde","boss-rush"]);
  const afterDevourer = new Set(["yharon","abominationn","exo-mechs","supreme-calamitas","mutant","eridanus",
    "primordial-wyrm","xb-hekate","archmage-permafrost","the-lorde","boss-rush"]);
  const threeMechs = new Set(["lifelight","calamitas-clone","plantera","leviathan-anahita","astrum-aureus","golem",
    "mothron","mourning-wood","pumpking","everscream","santa-nk1","ice-queen","great-sand-shark"]);

  function mobility(stage, bossId) {
    if (abyss.has(bossId)) return slot("机动 · 深渊", S.diving, S.terraspark, S.frogGear);
    if (underwater.has(bossId)) return slot("机动 · 水下", S.flippers, S.frogGear, S.terraspark);
    if (stage <= 1) {
      if (stage === 0) return slot("机动 · 跑速", S.boots, S.flurry, S.sailfish, S.cloud);
      return lateEarly.has(bossId)
        ? slot("机动 · 跑速", S.lightning, S.frostspark, S.spectre, S.frogGear)
        : slot("机动 · 跑速", S.spectre, S.lightning, S.boots, S.rocket);
    }
    if (stage === 2) return slot("机动 · 跑速", S.lightning, S.frostspark, S.frogGear, S.spectre);
    if (stage === 3) return afterPlantera.has(bossId)
      ? slot("机动 · 飞行", S.hover, S.fairy, S.terraspark, S.frogGear)
      : slot("机动 · 飞行", S.fairy, S.frostspark, S.frogGear, S.terraspark);
    if (stage === 4) return slot("机动 · 飞行", S.hover, S.fairy, S.terraspark, S.starboard);
    if (stage === 5) return afterProvidence.has(bossId)
      ? slot("机动 · 飞行", S.elysian, S.starboard, S.solar, S.hover)
      : slot("机动 · 飞行", S.starboard, S.solar, S.hover, S.elysian);
    return slot("机动 · 飞行", S.elysian, S.starboard, S.solar, S.hover);
  }
  function airJump(stage, bossId) {
    if (stage >= 3) return null;                       // 翅膀已经覆盖多段跳
    if (stage === 2) return slot("机动 · 二段跳", S.blizzard, S.tsunamiBottle, S.cloud, S.balloon);
    if (afterEvil.has(bossId)) return slot("机动 · 二段跳", S.tsunamiBottle, S.cloud, S.blizzard, S.balloon);
    return slot("机动 · 二段跳", S.cloud, S.tsunamiBottle, S.blizzard, S.horseshoe);
  }
  function guard(stage, bossId) {
    if (stage <= 1) return afterSkeletron.has(bossId)
      ? slot("生存 · 免击退", S.obsidian, S.charm, S.barrier, S.band)
      : slot("生存 · 护盾", S.barrier, S.band, S.cobaltShield);
    if (stage === 2) return slot("生存 · 减伤", S.charm, S.obsidian, S.frozen, S.band);
    if (stage === 3) return slot("生存 · 减伤", S.frozen, S.charm, S.starVeil, S.obsidian);
    if (stage === 4) return slot("生存 · 减伤", S.frozen, S.starVeil, S.ankh, S.charm);
    if (stage === 5) return afterProvidence.has(bossId)
      ? slot("生存 · 盾冲", S.aegis, S.ankh, S.frozen, S.starVeil)
      : slot("生存 · 减伤", S.ankh, S.frozen, S.starVeil, S.charm);
    if (stage === 6) return afterDevourer.has(bossId)
      ? slot("生存 · 盾冲", S.asgard, S.aegis, S.chalice, S.ankh)
      : slot("生存 · 盾冲", S.aegis, S.ankh, S.chalice, S.frozen);
    if (stage === 5 && afterProvidence.has(bossId)) return slot("生存 · 盾冲", S.aegis, S.ankh, S.frozen, S.starVeil);
    return slot("生存 · 盾冲", S.asgard, S.aegis, S.chalice, S.ankh);
  }
  function offense(stage, bossId, role) {
    if (stage === 0) return slot("输出 · 本职", S.preClass[role], S.coin && role === "rogue" ? S.coin : null);
    if (stage === 1) {
      if (role === "rogue" && afterEye.has(bossId)) return slot("输出 · 本职", S.coin, S.preClass.rogue);
      if (bossId === "wall-of-flesh") return slot("输出 · 本职", S.gelCell && role === "summon" ? S.gelCell : S.preClass[role], S.preClass[role]);
      return slot("输出 · 本职", S.preClass[role]);
    }
    if (stage === 2) return slot("输出 · 本职", emblems[role], S.preClass[role], avenger[role]);
    if (stage === 3) return afterPlantera.has(bossId)
      ? slot("输出 · 本职", S.flowerClass[role], S.midClass[role], avenger[role])
      : slot("输出 · 本职", S.midClass[role], avenger[role], emblems[role]);
    if (stage === 4) return slot("输出 · 本职", S.flowerClass[role], S.midClass[role], avenger[role]);
    if (stage === 5) return afterMoon.has(bossId)
      ? slot("输出 · 本职", S.moonClass[role], S.flowerClass[role], S.midClass[role])
      : slot("输出 · 本职", S.flowerClass[role], S.midClass[role], avenger[role]);
    if (stage === 6) return afterDevourer.has(bossId)
      ? slot("输出 · 本职", S.cosmicClass[role], S.moonClass[role], S.flowerClass[role])
      : slot("输出 · 本职", S.moonClass[role], S.flowerClass[role], S.midClass[role]);
    return slot("输出 · 本职", S.cosmicClass[role], S.moonClass[role], S.flowerClass[role]);
  }
  // 第二输出格：与本职格不叠加的同类上位不要重复放，改放另一条加成。
  function offense2(stage, bossId, role) {
    if (stage <= 1) return null;
    if (stage === 2) return slot("输出 · 补充", S.preClass[role], emblems[role]);
    if (stage === 3) return slot("输出 · 补充", emblems[role], S.preClass[role]);
    if (stage === 4) return slot("输出 · 补充", avenger[role] || S.midClass[role], S.midClass[role]);
    if (stage === 5) return slot("输出 · 补充", afterMoon.has(bossId) ? S.flowerClass[role] : avenger[role] || S.midClass[role], S.midClass[role]);
    if (stage === 6) return slot("输出 · 补充", afterDevourer.has(bossId) ? S.moonClass[role] : S.flowerClass[role], S.midClass[role]);
    return slot("输出 · 补充", S.moonClass[role], S.flowerClass[role]);
  }
  function utility(stage, bossId, role) {
    if (role === "summon") {
      if (stage >= 5) return slot("功能 · 仆从栏", S.papyrus, S.hercules, S.midClass.summon);
      if (stage >= 3) return slot("功能 · 仆从栏", S.papyrus, S.midClass.summon, S.hercules);
      if (stage >= 1 && afterBee.has(bossId)) return slot("功能 · 仆从栏", S.midClass.summon, S.gelCell);
      return null;
    }
    if (role === "melee" && stage >= 3) return slot("功能 · 近战", S.ninjaGear, S.yoyoBag, S.preClass.melee);
    if (role === "rogue" && stage >= 3) return slot("功能 · 潜行", S.ninjaGear, S.coin);
    if (stage >= 5 || afterMoon.has(bossId)) return slot("功能 · 通用", S.moonClass.melee, S.ninjaGear);   // 天界贝壳全职业通用
    if (stage >= 4) return slot("功能 · 通用", S.starVeil, S.charm, S.ninjaGear);
    if (stage >= 2) return slot("功能 · 通用", S.charm, S.obsidian);
    return null;
  }
  // Fargo 位：魔石 → 精华 → 职业之魂 → 力，随阶段换代，永远只占一到两格。
  function fargoSlots(stage, bossId, role, dlc) {
    const out = [];
    const r = role;
    if (stage === 0) {
      const first = {melee: ench.cactus, ranged: ench.boreal, magic: ench.copper, summon: ench.fossil, rogue: ench.mahogany}[r];
      out.push(slot("Fargo · 魔石", first, dlc ? ench.wulfrum : null, ench.jungle));
      return out;
    }
    if (stage === 1) {
      const tier = afterDungeon.has(bossId) ? ench.necro
        : afterSkeletron.has(bossId) ? ench.necro
        : afterBee.has(bossId) ? (r === "melee" ? ench.tungsten : ench.jungle)
        : afterEvil.has(bossId) ? (r === "magic" ? ench.meteor : ench.jungle)
        : afterEye.has(bossId) ? ench.jungle
        : {melee: ench.cactus, ranged: ench.boreal, magic: ench.copper, summon: ench.fossil, rogue: ench.mahogany}[r];
      const alt = dlc ? (afterDungeon.has(bossId) ? ench.statigel : ench.victide) : ench.fossil;
      out.push(slot("Fargo · 魔石", tier, alt, ench.jungle));
      if (bossId === "wall-of-flesh") out.push(slot("Fargo · 永恒支线", P.heart, ench.bee));
      return out;
    }
    if (stage === 2) {
      const tier = {melee: ench.cobalt, ranged: ench.palladium, magic: ench.mythril, summon: ench.spider, rogue: ench.fossil}[r];
      const early = {melee: ench.cobalt, ranged: ench.palladium, magic: ench.copper, summon: ench.fossil, rogue: ench.fossil}[r];
      out.push(slot("Fargo · 魔石", tier, early, ench.hallowed));
      return out;
    }
    if (stage === 3) {
      const pre = {melee: ench.adamantite, ranged: ench.titanium, magic: ench.adamantite, summon: ench.tiki, rogue: ench.crystalAssassin}[r];
      const post = {melee: ench.turtle, ranged: ench.chlorophyte, magic: ench.spectre, summon: ench.tiki, rogue: ench.crystalAssassin}[r];
      out.push(slot("Fargo · 魔石", afterPlantera.has(bossId) ? post : pre, afterPlantera.has(bossId) ? pre : ench.mythril, essences[r] || ench.hallowed));
      const essenceReady = threeMechs.has(bossId) || afterPlantera.has(bossId);
      if (essenceReady && essences[r]) out.push(slot("Fargo · 精华", essences[r], post));
      else if (essenceReady && dlc) out.push(slot("Fargo · 精华", essences.rogue, ench.hallowed));
      return out;
    }
    if (stage === 4) {
      out.push(slot("Fargo · 精华", essences[r] || (dlc ? essences.rogue : ench.ninja), essences[r] ? ench.beetle : ench.hallowed));
      const late = {melee: ench.beetle, ranged: ench.shroomite, magic: ench.spectre, summon: ench.spooky, rogue: ench.ninja}[r];
      out.push(slot("Fargo · 魔石", late, ench.hallowed));
      return out;
    }
    if (stage === 5) {
      const pillar = {melee: ench.solar, ranged: ench.vortex, magic: ench.nebula, summon: ench.stardust, rogue: ench.ninja}[r];
      const late = {melee: ench.beetle, ranged: ench.shroomite, magic: ench.spectre, summon: ench.spooky, rogue: ench.ninja}[r];
      out.push(slot("Fargo · 四柱魔石", pillar, late));
      out.push(slot("Fargo · 精华", essences[r] || (dlc ? essences.rogue : ench.ninja), pillar));
      return out;
    }
    if (stage === 6) {
      const pillar = {melee: ench.solar, ranged: ench.vortex, magic: ench.nebula, summon: ench.stardust, rogue: ench.ninja}[r];
      if (souls[r]) {
        out.push(slot("Fargo · 职业之魂", souls[r], essences[r]));
        out.push(slot("Fargo · 四柱魔石", pillar, ench.hallowed));
      } else {
        out.push(slot("Fargo · 魔石", dlc ? ench.hydrothermic : ench.ninja, ench.ninja));
        out.push(slot("Fargo · 精华", dlc ? essences.rogue : ench.ninja, pillar));
      }
      if (dlc) out.push(slot("Fargo · 元素之力", P.elements, pillar));
      return out;
    }
    // stage 7：宇宙之力要等宇宙英灵；寰宇之魂要等憎恶，两者都不提前列入战前。
    if (bossId === "eridanus") {
      const pillar = {melee: ench.solar, ranged: ench.vortex, magic: ench.nebula, summon: ench.stardust, rogue: ench.ninja}[r];
      out.push(slot("Fargo · 四柱魔石", pillar, essences[r] || ench.ninja));
      if (souls[r]) out.push(slot("Fargo · 职业之魂", souls[r], pillar));
      return out;
    }
    const force = dlc ? P.dlcCosmos : P.cosmos;
    out.push(slot("Fargo · 宇宙之力", force, souls[r] || ench.ninja));
    if (souls[r]) out.push(slot("Fargo · 职业之魂", souls[r], essences[r]));
    else out.push(slot("Fargo · 精华", dlc ? essences.rogue : ench.ninja, ench.hallowed));
    if (bossId === "mutant" || bossId === "abominationn") {
      // 这两场的战后才能做寰宇之魂／流浪者之魂，战前仍用宇宙之力。
    }
    return out;
  }

  let byId;
  window.ATLAS_ACCESSORIES = (bossId, role, mode) => {
    if (!byId) byId = new Map([window.BOSS_EARLY,window.BOSS_HARD,window.BOSS_LATE,window.BOSS_CHAMPIONS,window.BOSS_EXTRA]
      .filter(Array.isArray).flat().map(b => [b.id,b]));
    const boss = byId.get(bossId);
    if (!boss || !roles.includes(role)) return [];
    const dlc = mode === "dlc";
    const stage = dlc ? (boss.dlc?.stage ?? boss.stage) : boss.stage;
    const slots = [
      mobility(stage, bossId),
      airJump(stage, bossId),
      guard(stage, bossId),
      offense(stage, bossId, role),
      offense2(stage, bossId, role),
      utility(stage, bossId, role),
      ...fargoSlots(stage, bossId, role, dlc)
    ].filter(Boolean);
    // 同名饰品只保留一次：上位与下位不叠加，重复占格没有意义。
    const seen = new Set();
    const rows = [];
    for (const s of slots) {
      const items = [s.primary, ...s.alts].filter(Boolean);
      const fresh = items.filter(i => !seen.has(i.name));
      if (!fresh.length) continue;
      for (const i of fresh) seen.add(i.name);
      rows.push({slot: s.slot, primary: fresh[0], alts: fresh.slice(1)});
    }
    // 展平成原来的接口：主选在前，备选随后，每项都带 slot 与 effect。
    const out = [];
    for (const r of rows) {
      out.push({...r.primary, slot: r.slot});
      for (const a of r.alts) out.push({...a, slot: r.slot + " · 备选", alternative: true});
    }
    return out;
  };
  // 供页面按槽位分组显示。
  window.ATLAS_ACCESSORY_ROWS = (bossId, role, mode) => {
    const list = window.ATLAS_ACCESSORIES(bossId, role, mode);
    const rows = new Map();
    for (const item of list) {
      const key = item.slot.replace(/ · 备选$/, "");
      if (!rows.has(key)) rows.set(key, []);
      rows.get(key).push(item);
    }
    return [...rows].map(([slot, items]) => ({slot, items}));
  };
})();