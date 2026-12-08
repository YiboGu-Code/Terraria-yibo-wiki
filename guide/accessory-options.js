// Accessory alternatives use the selected encounter's pre-fight stage.
// Finishing an optional encounter is never assumed before that encounter itself.
(() => {
  const pages = {
    cal: "https://calamity.huijiwiki.com/wiki/",
    vanilla: "https://terraria.wiki.gg/zh/wiki/",
    fargo: "https://fargosmods.wiki.gg/zh/wiki/",
    dlc: "https://fargosmods.wiki.gg/wiki/"
  };
  const gear = (mod, name, page, how) => ({name, how, url: pages[mod] + encodeURIComponent(page)});
  const van = (name, page, how) => gear("vanilla", name, page, how);
  const cal = (name, how) => gear("cal", name, name, how);
  const fargo = (name, how) => gear("fargo", name, name, how);

  const boots = van("赫尔墨斯靴","Hermes_Boots","探索地下与洞穴金箱取得。长平台可以跑满速度；已有同类跑靴时留一格给生存或输出。");
  const cloud = van("云朵瓶","Cloud_in_a_Bottle","开地下或洞穴金箱；多一次空中跳跃，适合从下层平台临时换高。已有更好的多段跳时换出。");
  const amphibian = van("两栖靴","Amphibian_Boots","钓鱼取蛙腿，从木匣或铁匣等取得航鱼靴，在工匠作坊合成。向上闪避频繁时有价值，已有跑靴的水平奔跑效果只取一件。");
  const fairy = van("仙灵之翼","Fairy_Wings","困难模式到神圣地刷妖精尘、高空刷飞龙取飞翔之魂，在秘银砧或山铜砧制作。与已有翅膀择一，靠短点飞行键控制高度。");
  const hover = van("悬浮板","Hoverboard","世纪之花后向松露人购买自动锤炼机，将叶绿锭和发光蘑菇压成蘑菇矿锭，配飞翔之魂在困难模式砧合成。需要横向掠过弹幕时用它替换普通翅膀。");
  const solar = van("日耀之翼","Wings","月亮领主后，把夜明锭与日耀碎片带到远古操纵机制作。标准模式可做，适合连续拉高；同栏已有更合手的翅膀可沿用。");
  const starboard = van("天界星盘","Celestial_Starboard","专家或大师世界从月亮领主宝藏袋中取得，占翅膀位。急升降和平飞转向时很灵敏；经典世界可换日耀之翼。");
  const elysian = cal("极乐之翼","先击败亵渎天神。灾厄 2.1 起两种场地均有此掉落；较旧版本在神圣之地获取。与其他翅膀择一，配独立冲刺位。");
  const aegis = cal("极乐之庇护","先击败亵渎天神。灾厄 2.1 起两种场地均可取得，较旧版本在地狱取得。用盾冲过敌人的身体；不要依赖盾冲躲过所有射弹。");
  const asgard = cal("阿斯加德之庇护","神明吞噬者后，在星宇砧用阿斯加德之英勇、极乐之庇护、10 宇宙锭与 4 化神魂精升级。若已选这面冲刺盾，可把另一件冲刺饰品换成职业位。");
  const diving = cal("深渊潜游装","北极潜水装备、深渊咒符、20 深渊细胞与 15 流明晶在秘银砧或山铜砧合成（灾厄 2.2.2）。延长深渊呼吸并减轻缺氧时的水压伤害，常驻深层比额外跑速重要。");
  const flippers = van("脚蹼","Flipper","从水中箱或海洋匣取得。没有水下坐骑时留一格给游泳，把场地的上下回避空间用起来。");

  const barrier = cal("钨钢屏障生成仪","在地表刷钨钢敌怪。护盾在一段时间未受击后充能，适合一轮冲撞后可以拉开距离的战斗。");
  const fossil = fargo("化石魔石","提炼沙漠化石，做化石套、骨投刀并准备琥珀法杖和颌骨剑，在世界邪恶祭坛合成。致命伤时可复起，冷却约五分钟；开打前检查冷却。");
  const band = van("再生手环","Band_of_Regeneration","地下或洞穴金箱中寻找，再生可补回躲避期间损失的生命。被连续撞到时应先改善位移。");
  const obsidian = van("黑曜石护盾","Obsidian_Shield","已击败骷髅王后，开地牢上锁金箱取钴护盾，配用黑曜石制成的黑曜石骷髅头，在工匠作坊合成。依靠免击退保持移动路线。");
  const charm = van("神话护身符","Charm_of_Myths","困难模式普通宝箱怪掉落点金石，与地下金箱的再生手环在工匠作坊合成。缩短治疗药水冷却，适合需要多次喝药的持久战。");
  const frozen = van("冰冻护盾","Frozen_Shield","世纪之花后地牢圣骑士掉圣骑士护盾，地下雪原冰雪陆龟掉冰冻海龟壳，在工匠作坊合成。低生命时用其减伤，兼顾防击退。");
  const chalice = cal("血神圣杯","专家或更高难度。神吞后把血契、神话护身符、血石、血珠与化神魂精在星宇砧合成。持续掉血时预留治疗药水，此格适合长战。");
  const jungle = fargo("丛林魔石","备齐丛林套、荆棘旋刃、常春藤鞭和丛林玫瑰，带到恶魔或猩红祭坛。一次孢子二段跳兼短冲刺，已有盾冲时主要衡量二段跳的价值。");
  const cactus = fargo("仙人掌魔石","用仙人掌套、幌菊、绿洲钓获的偏口鱼及地下沙漠箱的沙漠的秘密，在邪恶祭坛合成。环形针刺适合清近身杂兵，远程单体战可换生存位。");
  const luxor = cal("卢克索的礼物","探索地下沙漠的神龛获得。附加攻击会随手持武器职业变化；盗贼会发射弹跳蝎子，适合暂时缺职业饰品的开荒期。");
  const wulfrum = gear("dlc","钨钢魔石","Wulfrum_Enchantment","仅联动 DLC。将钨钢全套、钨钢控制器、钨钢探测仪和 5 嘉登能源电池带到邪恶祭坛。无人机能扫描敌人，适合探索与首次试打。");
  const statigel = gear("dlc","斯塔提斯魔石","Statigel_Enchantment","仅联动 DLC。击败史莱姆之神后，将斯塔提斯护甲及配方指定的忍者之刃、过载凝胶发射器、凝胶飞镖带到邪恶祭坛。高速跑动时增伤，但起步和急停会变慢。");

  const preClass = {
    melee: van("猛爪手套","Feral_Claws","在地下丛林常春藤箱或丛林匣寻找，提高近战攻速。选择需要持续挥击的武器时比偶尔近身打一刀收益大。"),
    ranged: van("鲨牙项链","Shark_Tooth_Necklace","血月夜间在地表刷血腥僵尸或滴滴怪。护甲穿透适合单发伤害较低、打击频率较高的枪和弓。"),
    magic: van("大自然的恩赐","Nature's_Gift","在地下丛林草上找蓝色小花并采摘。持续施法缺蓝时选它降低魔力消耗，喝药频率也会降低。"),
    summon: cal("钨钢电池","在地表刷钨钢机械可掉落；召唤伤害加成同时适用于随从和哨兵，开局可与制作钨钢套一起准备。"),
    rogue: luxor
  };
  const coin = cal("欺诈硬币","12 个铜或锡锭与 8 个魔矿或猩红矿锭在铁砧或铅砧合成。克苏鲁之眼可供邪恶矿，潜伏攻击后能保留部分潜行值；配有潜行条的护甲。");
  const gelCell = cal("凝胶充能电池","史莱姆之神后，用钨钢电池、伏打凝胶、10 纯净凝胶、2 风暴之颚在铁砧或铅砧合成。加一格仆从栏并产生静电球，仆从栏效果不与下位伏打凝胶叠加。");
  const hellClass = {
    melee:{...luxor,how:"探索地下沙漠神龛获得。使用凝胶波刃或金羽时补充近战甲虫弹幕；血肉墙快速逼近时先保证跑速。"},
    ranged:van("毒刺项链","Stinger_Necklace","蜂王掉落的蜂窝与血月取得的鲨牙项链在工匠作坊升级。穿甲对多次命中的武器有利，受伤时还能释放蜜蜂。"),
    magic:van("魔力花","Mana_Flower","地下丛林采大自然的恩赐，与普通魔力药水在工匠作坊合成。自动喝蓝可减少断火，但会触发魔力病；背包预备蓝药。"),
    summon:gelCell, rogue:coin
  };
  const emblems = {};
  for (const [role, name, page, effect] of [
    ["melee","战士徽章","Warrior_Emblem","近战伤害，适合需要保持距离的近战投射物"],
    ["ranged","游侠徽章","Ranger_Emblem","远程伤害，切换枪、弓或发射器都能受益"],
    ["magic","巫士徽章","Sorcerer_Emblem","魔法伤害，魔力够用时比继续堆减耗更合适"],
    ["summon","召唤师徽章","Summoner_Emblem","召唤伤害，兼顾随从和哨兵"],
    ["rogue","盗贼徽章","盗贼徽章","盗贼伤害，连续投掷和潜伏攻击都能受益"]
  ]) emblems[role] = gear(role==="rogue" ? "cal":"vanilla",name,page,"血肉墙的职业徽章随机掉落；可重打取本职。提高"+effect+"。");
  const midClass = {
    melee: van("机械手套","Mechanical_Glove","击破三机械后，用三种魂和职业徽章做复仇者徽章，再与强力手套在工匠作坊合成。适合挥击速度和击退都能发挥的近战武器。"),
    ranged: van("魔法箭袋","Magic_Quiver","困难模式地下和洞穴的骷髅弓箭手可掉落。以弓为主时选箭袋；用枪或火箭发射器则选游侠徽章。"),
    magic: van("天界徽章","Celestial_Emblem","三机械后做复仇者徽章，配天界磁石在工匠作坊升级。提高魔法伤害和吸取魔力星的范围，清杂兵时容易补蓝。"),
    summon: van("矮人项链","Pygmy_Necklace","击败蜂王让巫医入住，在夜间向他购买。增加仆从栏，适合正好能再召一只主力随从时换上。"),
    rogue: cal("毁灭勋章","困难模式收集 4 污痕核心、2 混乱精华和欺诈硬币，在秘银砧或山铜砧合成。以潜伏攻击为主时替换下位硬币。")
  };
  const flowerClass = {
    melee: midClass.melee,
    ranged: van("毁灭者徽章","Destroyer_Emblem","石巨人的石巨人之眼与复仇者徽章在工匠作坊合成。想让枪和弓共用一个增伤格时可选，弓专精可继续用箭袋。"),
    magic: cal("灾厄符章","三机械及灾厄之影后，收集 15 灾厄尘与 8 熔渣锭，配天界徽章在困难模式砧升级。提高魔法伤害和最大魔力。"),
    summon: cal("斯塔提斯的祝福","花后准备甲虫莎草纸、矮人项链、召唤师徽章、5 日光精华和 30 圣水，在困难模式砧合成。整合仆从栏和伤害，优先腾出原项链占的格。"),
    rogue: midClass.rogue
  };
  const moonClass = {
    melee: flowerClass.melee, ranged: flowerClass.ranged,
    magic: cal("月长石头冠","在远古操纵机用天羽头冠、5 夜明锭、5 星云碎片及 2 灾劫核心升级。适合维持魔力与羽毛效果的打法，频繁喝蓝优先用灾厄符章。"),
    summon: cal("斯塔提斯的诅咒","用斯塔提斯的祝福、始源暗影炎和 6 星尘碎片在远古操纵机制作。换下旧祝福，用空出的格子补冲刺或保命。"),
    rogue: cal("暗物质剑鞘","击败拜月教邪教徒后，在远古操纵机用寂静刀鞘、毁灭勋章与 5 冥思溶剂合成。移动但停手时恢复潜行，配合蓄满后的投掷。")
  };
  const cosmicClass = {
    melee: cal("元素之握","神吞后把烈火手套与 4 化神魂精带到星宇砧。它与烈火手套、机械手套等下位的近战攻速加成不会叠加；保留这件即可把另一个格给生存。"),
    ranged: cal("破界者行囊","神吞后去加强的霜月、南瓜月和日食收齐化神魂精材料。用任意箭袋、神射手胸针、4 化神魂精在星宇砧合成，适合需要切弹和较长续航的远程战。"),
    magic: cal("空灵护符","神吞后在星宇砧用灾厄符章、任意魔力花和 4 化神魂精升级。整合魔力与输出效果，留一格给高速位移。"),
    summon: cal("蚀日尊戒","神吞后的强化日食收集 20 日蚀之阴碎片，与 10 龙蒿锭在星宇砧合成。增加两格仆从栏并免疫击退，可同时满足补伤害和稳定走位的需要。"),
    rogue: cal("日蚀魔镜","神吞后到加强的日食收集 20 日蚀之阴碎片，与深渊魔镜和暗物质剑鞘在星宇砧合成。潜行出手频繁时优先，连续投掷可保留盗贼徽章。")
  };
  const essences = {};
  for (const [role, name, part] of [
    ["melee","野蛮人精华","链刀、冰雪刃"],["ranged","神射手精华","蜂膝弓、地狱之翼弓"],
    ["magic","学徒精华","水矢、恶魔锄刀"],["summon","术士精华","黄蜂法杖、小鬼法杖"]
  ]) essences[role] = fargo(name,"备本职血肉墙徽章、5 神圣锭与配方上的前期武器（包括"+part+"），在工匠作坊合成。已装备相应上位职业之魂时，先把空位给机动。");
  const outlaw = gear("dlc","盗贼精华","Outlaw's_Essence","仅联动 DLC。收集本职徽章、5 神圣锭及七种前期盗贼武器，在工匠作坊合成；两种世界的贵金属匕首可任选其一。换上后再决定是否保留基础徽章。");
  const pillars = {
    melee: fargo("耀斑魔石","月后备齐耀斑护甲、两件日耀柱武器及月亮领主的狂星之怒，在远古操纵机制作。适合能维持命中的近战武器。"),
    ranged: fargo("星旋魔石","使用星旋套、星旋机枪、幻影弓和月亮领主的太空海豚机枪，在远古操纵机制作。远距离命中可以追加激光，近身躲避频繁时可换生存格。"),
    magic: fargo("星云魔石","在远古操纵机用星云护甲、两件星云柱武器及月亮领主的月耀制作。场地允许拾取强化球时收益更稳。"),
    summon: fargo("星尘魔石","集齐星尘护甲、两件星尘柱召唤武器及月亮领主的七彩水晶法杖，在远古操纵机制作。守卫随行适合边移动边输出。")
  };
  const cosmos = fargo("宇宙之力","击败宇宙英灵取得波江水晶，备流星、巫师及四柱的六种魔石，在宇宙坩埚整合。尚未收齐时继续使用本职魔石。");

  const afterEye = new Set("horrible-hog eater-of-worlds brain-of-cthulhu hive-mind perforators cursed-coffin dark-mage queen-bee skeletron deerclops deviantt slime-god wall-of-flesh".split(" "));
  const afterDungeon = new Set(["deviantt","deerclops","slime-god","wall-of-flesh"]);
  const abyss = new Set(["colossal-squid","eidolon-wyrm","reaper-shark","primordial-wyrm"]);
  const underwater = new Set(["giant-clam","giant-clam-hardmode","banished-baron"]);
  const rush = new Set("desert-scourge king-slime eye-of-cthulhu queen-slime wall-of-flesh aquatic-scourge ravager".split(" "));
  const events = new Set("dark-mage ogre betsy flying-dutchman pirate-ship solar-pillar vortex-pillar nebula-pillar stardust-pillar".split(" "));

  // Index lazily so content files may appear before or after this file in the bundle.
  let byId;
  window.ATLAS_ACCESSORIES = (bossId, role, mode) => {
    if (!byId) byId = new Map([window.BOSS_EARLY,window.BOSS_HARD,window.BOSS_LATE,window.BOSS_CHAMPIONS,window.BOSS_EXTRA].filter(Array.isArray).flat().map(b => [b.id,b]));
    const boss = byId.get(bossId);
    if (!boss || !Object.hasOwn(preClass,role)) return [];
    const dlc = mode === "dlc";
    const stage = dlc ? (boss.dlc?.stage ?? boss.stage) : boss.stage;
    let move, guard, offense, support;
    if (stage <= 1) {
      move = underwater.has(bossId) ? flippers : rush.has(bossId) || stage===0 ? boots : cloud;
      guard = afterDungeon.has(bossId) ? obsidian : barrier;
      offense = role === "rogue" && afterEye.has(bossId) ? coin : preClass[role];
      if (bossId==="wall-of-flesh") offense = hellClass[role];
      support = dlc ? (bossId==="wall-of-flesh" ? statigel : wulfrum) : (stage===0 ? cactus : jungle);
    } else {
      move = stage===2 ? amphibian : stage===3 ? fairy : stage===4 ? hover : stage===5 ? solar : elysian;
      if (bossId==="devourer-of-gods" || bossId==="dungeon-guardian") move = starboard;
      if (abyss.has(bossId)) move = diving;
      if (underwater.has(bossId)) move = flippers;
      guard = stage===2 || stage===3 ? charm : stage<6 ? frozen : stage===6 ? aegis : asgard;
      offense = (stage===2 ? emblems : stage===3 ? midClass : stage===4 ? flowerClass : stage<7 ? moonClass : cosmicClass)[role];
      support = stage===2 ? (dlc ? statigel : fossil) : (essences[role] || (dlc ? outlaw : fossil));
      if (stage>=5 && pillars[role]) support = pillars[role];
      if (stage===7 && bossId!=="eridanus") {
        support = {...cosmos, how:cosmos.how+(dlc ? " 联动配方还需要神明吞噬者的宇宙锭。":"")};
      }
    }
    const option = (entry,slot) => ({...entry,slot});
    const options = [option(move,"机动"),option(guard,"生存"),option(offense,"本职输出"),option(support,"模组备选")];
    if (bossId==="dungeon-guardian") {
      options[1] = option(jungle,"换向");
      options[1].how += " 此战优先避免碰撞，复活与硬扛都不宜当作常规走位。";
    } else if (stage===7 && dlc) {
      options.push(option(chalice,"长战备选"));
    } else if (stage===0 || bossId==="eye-of-cthulhu") {
      options.push(option(band,"持续回复"));
    } else if (events.has(bossId) && stage>0 && stage<5) {
      options.push(option(cactus,"清理杂兵"));
    }
    return options;
  };
})();
