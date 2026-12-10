(() => {
  "use strict";
  const v = name => "https://terraria.wiki.gg/zh/wiki/" + encodeURIComponent(name);
  const c = name => "https://calamity.huijiwiki.com/wiki/" + encodeURIComponent(name);
  const f = page => "https://fargosmods.wiki.gg/wiki/" + page;
  const item = (name, how, url = v(name)) => ({name, how, url});
  const brew = (name, materials, use, url = v(name)) =>
    item(name, materials + "，在放置的瓶子或炼药桌制作。" + use, url);
  const set = names => new Set(names.split(" "));

  const supplies = {
    lesserHeal:item("弱效治疗药水","砸开地下罐子、搜宝箱或向商人购买。放进快捷治疗可读取的物品栏；各种瞬时回血药共享药水疾病冷却。"),
    heal:brew("治疗药水","弱效治疗药水与发光蘑菇","回复 100 生命；发光蘑菇在地下蘑菇群落采集。与其他治疗药共享冷却。"),
    greater:brew("强效治疗药水","瓶装水、地表神圣之地妖精掉落的妖精尘、地下神圣之地的水晶碎块","回复 150 生命；刚进困难模式就能备齐。与其他治疗药共享冷却。"),
    super:brew("超级治疗药水","4 瓶强效治疗药水与四种天界碎片各 1 个","合成 4 瓶，每瓶回复 200 生命。打完四柱即可在月亮领主出现前制作；与其他治疗药共享冷却。"),
    supreme:brew("至尊治疗药水","4 瓶超级治疗药水与 3 块血石","沿推荐路线，先击败亵渎天神，捡其掉落的药水或收集血石制作。回复 250 生命，与其他治疗药共享冷却。",c("至尊治疗药水")),
    omega:brew("终极治疗药水","20 瓶至尊治疗药水与 1 份化神魂精","神明吞噬者首杀可掉药与魂精；每瓶回复 300 生命。与其他治疗药共享冷却。",c("终极治疗药水")),
    iron:brew("铁皮药水","瓶装水、太阳花、铁矿或铅矿","提高防御，开打前喝。可与再生药水同用。"),
    regen:brew("再生药水","瓶装水、太阳花、普通蘑菇","提高持续回血速度，可与铁皮及直接治疗药合用。同种增益再喝只刷新持续时间。"),
    endurance:brew("耐力药水","瓶装水、地下或洞穴钓的装甲洞穴鱼、闪耀根","提供减伤，可与铁皮和生命力同用。鱼难钓时可先备铁皮。"),
    life:brew("生命力药水","瓶装水、神圣之地钓的七彩矿鱼、月光草、寒颤棘和幌菊","增加生命上限。先喝并补满血再召唤；可与耐力同用。",v("Lifeforce_Potion")),
    run:brew("敏捷药水","瓶装水、闪耀根和仙人掌","需要长距离地面跑动时选用，先试一次折返距离。"),
    obstacle:brew("黑曜石皮药水","瓶装水、火焰花、幌菊和黑曜石","防落入熔岩造成的环境伤害；Boss 的火焰、硫磺火弹幕仍须躲避。"),
    gills:brew("鱼鳃药水","瓶装水、幌菊和海底的珊瑚","沉沦之海普通水域可延长作战时间，无须上浮换气。"),
    sulphur:brew("硫磺皮肤药水","瓶装水、硫磺海的硫磺沙和幌菊","减少误入硫磺海水的伤害，仍需躲酸雨敌人的直接攻击。",c("硫磺皮肤药水")),
    ice:brew("保暖药水","瓶装水、雪原钓的寒霜鲦鱼和寒颤棘","用于冰雪女王等含冰冷攻击的霜月战场，降低特定寒冷来源的威胁。",v("Warmth_Potion")),
    lit:brew("夜猫子药水","瓶装水、太阳花和闪耀根","增强已有光源的照明；先摆火把，方便在暗处辨认地形。"),
    abyss:item("深渊潜游装备","入深渊前把北极潜水装备与深渊咒符升级为深渊潜游装：延长水下呼吸，并降低缺氧时的水压伤害。再带照明宠物或光源；深渊有独立呼吸机制，普通鱼鳃药水无法提供无限呼吸。",c("深渊潜游装")),
    food:item("熟鱼","普通湖泊钓鲈鱼，到烹饪锅制成熟鱼；开战前吃一份取得吃得好。已有更高级的食物增益时沿用，同类饱食等级仅保留一个。",v("Cooked_Fish")),
    archery:brew("箭术药水","瓶装水、太阳花和恶魔眼的晶状体","提升弓箭表现；本场改用枪、喷火器或发射器时改选节弹。"),
    reserve:brew("弹药储备药水","瓶装水、月光草、丛林地表钓的双鳍鳕鱼","提高节省弹药的概率，适合速射和消耗昂贵弹药的武器。使用无尽弹药时可省。"),
    magic:brew("魔能药水","瓶装水、月光草、死亡草和坠落之星","提升魔法输出，可与魔力再生药水同用。"),
    manaRegen:brew("魔力再生药水","瓶装水、月光草、太阳花和坠落之星","改善回蓝；需要停火躲弹时让法力恢复，保留快速回魔给爆发窗口。"),
    lesserMana:item("弱效魔力药水","商人出售，也可从罐子或宝箱补充。用快速魔力键应急；魔力病期间魔法输出会下降，别在满蓝时连续喝。"),
    greaterMana:item("强效魔力药水","在困难模式地下解救巫师后向他购买。优先在蓝量不足时补，给魔力病留出衰减时间。"),
    summon:brew("召唤药水","瓶装水、月光草和地下丛林钓的斑驳油鱼","仆从上限增加 1。先喝药，再用法杖补出新增仆从；可与施法桌叠加。"),
    table:item("施法桌","骷髅王后从地牢搬回。战前右键多得 1 个仆从栏，再补召唤；它不增加哨兵栏位。",v("Bewitching_Table")),
    sharp:item("利器站","在地下丛林的地下小屋寻找家具，拿回基地后战前右键，取得近战护甲穿透。可与一种武器灌注并用。",v("Sharpening_Station")),
    clarity:item("水晶球","在困难模式地下解救巫师后购买。战前右键取得洞察增益，再带上法力药；可与魔能药水同用。"),
    shadow:brew("暗影药剂","瓶装水、闪耀根、在硫火之崖岩浆钓的暗影鱼","提高盗贼潜行恢复。取得岩浆垂钓手段后按需制作；骷髅王后也可在炼药桌用瓶装水与血珠替代。",c("暗影药剂")),
    wrath:brew("怒气药水","瓶装水、死亡草和腐化水域钓的黑檀锦鲤","提高伤害。按本世界先做容易取得的邪恶鱼药；有两种环境时可与暴怒药水叠加。"),
    rage:brew("暴怒药水","瓶装水、死亡草和猩红水域钓的血腥食人鱼","提高可暴击攻击的暴击率。腐化世界可先做怒气药水。"),
    fire:item("烈火瓶","击败蜂王后让巫医入住并购买灌注站，用瓶装水与狱石制作。近战、鞭子和灾厄盗贼攻击可上燃烧；其他灌注会覆盖它。",v("Flask_of_Fire")),
    flaskIchor:item("灵液瓶","猩红路线在困难模式地下猩红打灵液黏黏怪取灵液。击败蜂王让巫医入住，购买灌注站，与瓶装水制作。近战、鞭击和盗贼可给非免疫目标降防。一次只启用一种灌注。"),
    flaskCursed:item("诅咒焰瓶","腐化路线在困难模式地下腐化刷诅咒焰，配瓶装水在巫医出售的灌注站制作。为近战、鞭击和盗贼攻击附加诅咒狱火，不能与灵液瓶同时维持。",v("Flask_of_Cursed_Flames")),
    holy:item("圣火瓶","月亮领主后，在神圣之地或地狱击杀产出浊火精华的亵渎敌怪，用瓶装水与精华在炼药桌制作。目标能受神圣之火时，近战、鞭击或盗贼可用它替换当前灌注。",c("圣火瓶")),
    sentry:item("护卫奖章","与酒馆老板交谈领取起步奖章，或完成此前的撒旦军队波次积攒。战前用奖章购买哨兵法杖；事件开始后，要花地上捡到的埃特尼亚魔力部署更多哨兵。",v("Defender_Medal"))
  };

  const abyss = set("primordial-wyrm colossal-squid eidolon-wyrm reaper-shark");
  const sulphur = set("aquatic-scourge cragmaw-mire old-duke mauler nuclear-terror");
  const hell = set("wall-of-flesh brimstone-elemental signus champion-earth");
  const dark = set("cursed-coffin crabulon hive-mind perforators brain-of-cthulhu eater-of-worlds dark-mage");
  const endurance = set("deviantt slime-god exo-mechs supreme-calamitas abominationn mutant devourer-of-gods boss-rush eridanus providence archmage-permafrost xb-hekate the-lorde");
  const afterDungeon = set("deviantt slime-god wall-of-flesh");
  const eventDefense = set("dark-mage ogre betsy");
  const earlyEvil = set("eater-of-worlds hive-mind");
  const afterEvilSet = set("hive-mind perforators cursed-coffin queen-bee skeletron deerclops deviantt slime-god wall-of-flesh");
  const earlyCrimson = set("brain-of-cthulhu perforators");
  const healthPotion = (stage, id) => {
    if (stage >= 7) return supplies.omega;
    if (stage === 6) return supplies.supreme;
    if (stage === 5 || id === "moon-lord") return supplies.super;
    if (stage >= 2) return supplies.greater;
    return stage === 0 ? supplies.lesserHeal : supplies.heal;
  };
  function contextSupply(id, stage) {
    if (abyss.has(id)) return supplies.abyss;
    if (sulphur.has(id)) return supplies.sulphur;
    if (hell.has(id)) return supplies.obstacle;
    if (id === "giant-clam" || id === "giant-clam-hardmode") return supplies.gills;
    if (id === "banished-baron") return item("脚蹼","首阶段 Boss 会提供水下呼吸与机动，出水还会受伤。宝箱里的脚蹼补水中位移，省下鱼鳃药，把补给位给铁皮或耐力；转阶段后可再利用水面上方。");
    if (id === "ice-queen") return supplies.ice;
    if (dark.has(id)) return supplies.lit;
    if (endurance.has(id) && stage < 2) return supplies.endurance;
    if (stage < 2) return supplies.run;
    return supplies.life;
  }

  const ammoTypes = {
    scrap:"钨钢火铳",
    acorn:"安装好的橡实枪",
    coin:"头彩7",
    arrow:"巴淋内德 烈风 白霜弓 巴淋诺提卡 鬼火弓 湮灭之弦 诘责 铜弓 熔火之怒 灵魂长弓 地狱之翼弓 代达罗斯风暴弓",
    bullet:"迷你鲨 真菌枪 射水鱼 音波步枪 锈蚀海军步枪 憎恨 利维坦海潮枪 玛瑙链炮 巨兽鲨 维纳斯万能枪 灭域者 星旋机枪 太空海豚机枪 黄金之鹰 腐臭倾泻者 煌晖御流炮",
    gel:"过载凝胶发射器 巨龙之息 极光烈焰",
    rocket:"蜂巢发射器 极乐升天炮",
    star:"星辰溅散"
  };
  const ammoByWeapon = new Map(Object.entries(ammoTypes).flatMap(([type,names]) =>
    names.split(" ").map(name=>[name,type])));
  // 让校验脚本用同一份「武器→弹药」对照，而不是靠名字猜。
  window.ATLAS_AMMO_BY_WEAPON = ammoByWeapon;
  function weaponGroups(names) {
    const groups = new Map();
    for (const name of new Set(names)) {
      const type = ammoByWeapon.get(name);
      if (!type) continue;
      if (!groups.has(type)) groups.set(type, []);
      groups.get(type).push(name);
    }
    return groups;
  }
  function ammunition(type, names, stage) {
    const list = names.join("、") + "。";
    switch (type) {
      case "scrap": return item("钨钢金属废料",list+"击杀地表钨钢机械，先留一组废料用于装填。火铳用自己的装弹系统，也可用银币装填。",c("钨钢火铳"));
      case "acorn": return item("橡实",list+"砍成熟的普通树收集橡实，放在背包供这把枪发射。",f("Mounted_Acorn_Gun"));
      case "coin": return item("钱币",list+"击杀敌人或卖物品攒铜、银、金币；只消耗随身的钱币。铂金币只供左键使用，打练习战先用小额钱币。",c("头彩7"));
      case "gel": return item("凝胶",list+"击杀普通史莱姆或刷史莱姆雨补货。这几件喷射武器消耗凝胶，纯净凝胶留作制作材料。",v("凝胶"));
      case "star": return item("坠落之星",list+"夜间在地表捡取，在日出前收进背包。与制作魔力水晶共用材料，留出这场战斗的发射量。",c("星辰溅散"));
      case "rocket": return item("一级火箭",list+"世纪之花后腾出住房让机器侠入住，向他购买一级火箭。一级适合保留现成战场和平台。",v("Rocket_I"));
      case "bullet": {
        let how = list+"向军火商购买火枪子弹。";
        if (stage >= 2) how += "困难模式可在巫师的水晶球用 3996 发制作无尽火枪袋，适合练习或会转化子弹的枪。";
        if (names.some(n=>["迷你鲨","巨兽鲨","维纳斯万能枪","太空海豚机枪","星旋机枪"].includes(n)) && stage >= 2)
          how += "保留弹种效果的枪可改带水晶子弹：神圣地下采水晶碎块，与火枪子弹在秘银砧或山铜砧制作。";
        if (names.includes("煌晖御流炮")) how += "煌晖御流炮会转换所有子弹，无需为追踪特效另买弹药。";
        return item("火枪子弹",how,v("Musket_Ball"));
      }
      case "arrow": {
        let how = list+"用木材与石块在工作台做木箭。";
        if (names.some(n=>["白霜弓","巴淋诺提卡","熔火之怒","地狱之翼弓","巴淋内德"].includes(n))) how += "标有木箭转化的弓优先配木箭，以触发武器自己的弹道。";
        if (names.includes("灵魂长弓")) how += "灵魂长弓会把所有箭转成灵魂箭，木箭已足够。";
        if (names.includes("鬼火弓")) how += "鬼火弓保留箭矢：可用夜明锭在远古操纵机做夜明箭提高输出。";
        if (names.includes("诘责")) how += "诘责会转化所有箭；保留弹种特效不是选箭依据。";
        if (stage >= 2) how += "也可在巫师的水晶球用 3996 支木箭做无尽箭袋。";
        if (names.includes("铜弓")) how += "铜弓可改用木箭配火把徒手做出的烈焰箭。";
        return item("木箭",how,v("Wooden_Arrow"));
      }
      default: return null;
    }
  }

  const all = [window.BOSS_EARLY,window.BOSS_HARD,window.BOSS_LATE,window.BOSS_CHAMPIONS,window.BOSS_EXTRA].flat();
  const bosses = new Map(all.filter(Boolean).map(boss => [boss.id,boss]));
  window.ATLAS_SUPPLIES = function (bossId, role, mode = "base") {
    const boss = bosses.get(bossId);
    if (!boss || !boss.classes[role]) return {potions:[],resources:[]};
    const dlc = mode === "dlc" ? boss.dlc : null;
    const stage = dlc?.stage ?? boss.stage;
    const build = {...boss.classes[role], ...dlc?.classes?.[role]};
    const more = window.ATLAS_LOADOUT_OPTIONS?.(bossId,role,mode)?.weapons || [];
    const names = [...(build.cal || []), ...(build.fargo || []), ...more].map(i=>i.name);
    const covered = weaponGroups(names);
    const potions = [healthPotion(stage,bossId), stage < 2 ? supplies.iron : supplies.endurance];
    const resources = [];
    // 弹药跟着实际列出的武器走，而不是跟着职业：四柱推荐的是「别职」的柱武器，
    // 近战也会拿到星旋机枪，那一份子弹不能漏。
    for (const [type, weapons] of covered) resources.push(ammunition(type,weapons,stage));
    if (stage>=2 && ["bullet","arrow","gel","rocket"].some(type=>covered.has(type)))
      resources.push(item("弹药箱","困难模式向军火商购买，放置后右键取得节弹增益。适合使用有限弹药练习首杀；无尽箭袋、无尽火枪袋不必为节弹专门购买。",v("Ammo_Box")));
    const env = contextSupply(bossId,stage);
    if (env===supplies.abyss || bossId==="banished-baron") resources.push(env);
    else potions.push(env);
    if (stage >= 2 && env !== supplies.life && !abyss.has(bossId)) potions.push(supplies.life);
    if (role === "ranged") {
      potions.push(covered.has("arrow") ? supplies.archery : supplies.reserve);
    } else if (role === "magic") {
      potions.push(supplies.magic,supplies.manaRegen);
      resources.push(stage < 2 ? supplies.lesserMana : supplies.greaterMana);
      if (stage >= 2) resources.push(supplies.clarity);
    } else if (role === "summon") {
      potions.push(supplies.summon);
      if (stage >= 2 || afterDungeon.has(bossId)) resources.push(supplies.table);
      if (eventDefense.has(bossId)) resources.push(supplies.sentry);
      if (names.includes("战术瘟疫引擎")) resources.push(item("战机用火枪子弹","战术瘟疫引擎的仆从开火需要随身携带子弹。可向军火商买火枪子弹，或在水晶球用 3996 发做无尽火枪袋。",c("战术瘟疫引擎")));
    } else {
      if (role === "rogue") {
        if (stage >= 2 || afterDungeon.has(bossId)) potions.push(supplies.shadow);
        else potions.push(supplies.regen);
        if (names.includes("钨钢飞刀")) resources.push(item("钨钢飞刀的备用量","飞刀可反复使用。先装好盗贼套装，开战前停手蓄潜行，把钨钢金属废料留给制作装备。",c("钨钢飞刀")));
        else if (names.includes("凝胶飞镖")) resources.push(item("凝胶飞镖的备用量","现行版本一件即可重复投掷。制作后把剩余纯净凝胶留给职业套装，战斗中重点留意潜行条。",c("凝胶飞镖")));
      }
      if (role === "melee") resources.push(supplies.sharp);
    }
    if (["melee","rogue","summon"].includes(role)) {
      if (stage >= 2) {
        resources.push(supplies.flaskIchor,supplies.flaskCursed);
        if (stage >= 6 && !["exo-mechs","xb-hekate"].includes(bossId)) resources.push(supplies.holy);
      } else if (afterDungeon.has(bossId) || bossId === "skeletron") {
        resources.push(supplies.fire);
      }
    }
    // 食物按阶段由上面的 food 分档给出；这里不再追加熟鱼，否则高阶段会同时列出
    // 低档食物，而饱食只生效最高一档。
    resources.push(item("篝火","用木材和火把制作，战前放在能覆盖主要走位区的位置。多人可共享恢复增益；长跑道沿途设置时，同种增益只生效一次。",v("Campfires")));
    if (stage>0) resources.push(item("红心灯笼","用多余的生命水晶和链条制作，挂在战场上方的实心物块下。先提升自己的生命上限，再用富余水晶布置；可与篝火的恢复效果叠加。",v("Heart_Lantern")));
    if (!earlyCrimson.has(bossId) || role === "summon") potions.push(supplies.wrath);
    if (!earlyEvil.has(bossId) && role !== "summon") potions.push(supplies.rage);
    potions.push(supplies.iron,supplies.regen,supplies.run,supplies.endurance);
    if (stage >= 2) potions.push(supplies.life);
    else if (afterDungeon.has(bossId)) potions.push(item("生命力药水","肉前可用地牢取得的暗影钥匙到地狱开暗影箱，偶尔找到现成药水。已有时留给艰难首杀；常规量产要等困难模式钓到七彩矿鱼。",v("Lifeforce_Potion")));
    // 增益不止药水：按阶段补食物、酒水与场地增益，并把它们与弹药、灌注分开返回。
    const B = window.ATLAS_BUFFS;
    const food = [], drink = [], stations = [], flasks = [], ammo = [];
    // 饱食三档只生效最高一档，所以按阶段给「当前能做到的最好一档」，另附一条同级备选。
    if (stage >= 2) food.push(B.food.goldenDelight, B.food.bacon, B.food.creamSoda);
    else if (stage >= 1) food.push(B.food.grubSoup, B.food.spaghetti, B.food.escargot);
    else food.push(B.food.cookedFish, B.food.pumpkinPie, B.food.marshmallow);
    if (stage >= 2) food.push(B.food.prismaticPunch);
    else food.push(role === "rogue" || afterEvilSet.has(bossId) ? B.drink.bloodyMoscato : B.drink.peachSangria);
    // 微醺只服务近战与鞭击；其他职业喝了白掉防御。
    if (role === "melee" || role === "summon") drink.push(stage >= 1 ? B.drink.sake : B.drink.ale);
    if (role === "melee" && stage >= 2) drink.push(B.drink.ale);
    drink.push(B.drink.milk);
    stations.push(B.station.campfire);
    if (stage > 0) stations.push(B.station.heartLantern);
    if (role === "melee") stations.push(B.station.sharpening);
    if (role === "magic") stations.push(B.station.starBottle);
    if (role === "summon" && (stage >= 2 || afterDungeon.has(bossId))) stations.push(B.station.bewitching);
    if (role === "magic" && stage >= 2) stations.push(B.station.crystalBall);
    if (role === "ranged" && stage >= 2) stations.push(B.station.ammoBox);
    if (eventDefense.has(bossId)) stations.push(B.station.warTable);
    if (stage >= 1) stations.push(B.station.sunflower);
    if (bossId === "queen-bee" || bossId === "plantera" || bossId === "hornet") stations.push(B.station.honey);
    // 灾厄自己的增益药水
    const extra = [];
    if (stage <= 1) extra.push(B.calPotions.bounding, B.calPotions.calcium);
    if (stage >= 1) extra.push(B.calPotions.omniscience);
    if (stage >= 2) extra.push(B.calPotions.photosynthesis);
    if (["astrum-deus","astrum-aureus","exo-mechs","ceaseless-void","storm-weaver","eridanus"].includes(bossId))
      extra.push(B.calPotions.gravityNormalizer);
    if (role === "magic" && stage >= 3) extra.push(B.calPotions.astralInjection);
    if (stage >= 6) extra.push(B.calPotions.ceaselessHunger);
    // 把原来的 resources 拆成弹药／灌注／场地增益／其他补给。分类以图标库登记的
    // category 为准，名字只作兜底：否则熟鱼会同时出现在食物与弹药，脚蹼会被当成弹药。
    const stationNames = new Set(["篝火","红心灯笼","利器站","施法桌","弹药箱","水晶球","战争桌"]);
    const flaskNames = new Set(["烈火瓶","灵液瓶","诅咒焰瓶","圣火瓶"]);
    const kindOf = new Map((window.ATLAS_WEAPONS || []).map(w => [w.name, w.category]));
    const AMMO_NAME = /子弹|木箭|火箭|橡实|凝胶|废料|钱币|坠落之星|飞刀|飞镖/;
    // 只去掉真正重复的条目：熟鱼已由 food 给出，场地增益已单列。魔力药水不在
    // potions 里，仍要保留，否则魔法职业会失去补蓝手段。
    const shownElsewhere = new Set([...food, ...drink, ...stations].map(it => it.name));
    const misc = [];
    for (const it of resources) {
      if (stationNames.has(it.name)) continue;              // 已单列在场地增益
      if (shownElsewhere.has(it.name)) continue;            // 食物／酒水不重复列
      if (flaskNames.has(it.name)) { flasks.push(it); continue; }
      const kind = kindOf.get(it.name);
      if (kind === "station") { stations.push(it); continue; }
      if (kind === "food") { food.push(it); continue; }
      if (kind === "accessory" || kind === "mount") { misc.push(it); continue; }
      if (AMMO_NAME.test(it.name)) ammo.push(it);
      else if (kind === "potion") potions.push(it);
      else misc.push(it);
    }
    return {potions:[...new Set([...potions,...extra])],resources,food,drink,stations,flasks,ammo,misc};
  };
})();
