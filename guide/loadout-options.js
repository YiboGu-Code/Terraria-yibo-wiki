// A budget names the fights and resources available *before* this encounter.
// The four pillars, for example, never need a weapon made from that pillar's loot.
(() => {
  const roles = ["melee","ranged","magic","summon","rogue"];
  const roleNames = ["近战","远程","魔法","召唤","盗贼"];
  const cal = name => "https://calamity.huijiwiki.com/wiki/" + encodeURIComponent(name);
  const vanilla = name => "https://terraria.wiki.gg/zh/wiki/" + encodeURIComponent(name);
  const all = [...window.BOSS_EARLY, ...window.BOSS_HARD, ...window.BOSS_LATE,
    ...window.BOSS_CHAMPIONS, ...window.BOSS_EXTRA];
  const bosses = new Map(all.map(boss => [boss.id,boss]));
  const item = (name,how,url) => ({name,how,url});
  const v = (name,how,page=name) => item(name,how,vanilla(page));
  const c = (name,how,page=name) => item(name,how,cal(page));
  const classRow = fn => Object.fromEntries(roles.map((role,i) => [role,fn(role,i)]));
  // The named pre-fight sources already describe the recipe or the actual enemy.
  // Some rows place armor first, so look the weapon up by its explicit class name.
  function fromKit(bossId,names) {
    return classRow((role,i) => {
      const boss = bosses.get(bossId);
      const match = boss.classes[role].cal.find(entry => entry.name === names[i]);
      return item(match.name, match.how, match.url || match.source || cal(match.name));
    });
  }
  function hpDrop(bossId,names,uses) {
    const boss = bosses.get(bossId);
    return classRow((role,i) => item(names[i],
      "先击败"+boss.name+"，从其武器掉落池取得，首杀未出可重打。"+uses[i],
      boss.group === "cal" ? cal(names[i]) : boss.sources[0].url));
  }
  const w = {};
  w.start = fromKit("trojan-squirrel",["钨钢螺丝刀","钨钢火铳","钨钢义肢","钨钢控制器","钨钢飞刀"]);
  w.explore = {
    melee:v("附魔回旋镖","从地下宝箱寻找木回旋镖，配坠落之星制作附魔回旋镖。回程还能命中，适合与冲撞目标保持距离。"),
    ranged:v("迷你鲨","持枪或子弹并留一间空房吸引军火商，到他处购买并备足子弹。持续命中容易，开荒攒钱较慢。"),
    magic:v("紫晶法杖","采紫晶和铜矿，在熔炉炼铜锭后到铁砧或铅砧合成。用直线弹道打远距离目标。"),
    summon:c("松鼠召唤杖","工作台用木材与橡实制作，也可开新手礼包。它使用哨兵栏，能与移动仆从一起守平台。"),
    rogue:c("镀金匕首","12 金锭在铁砧或铅砧制作。匕首能弹向第二个敌人，适合本体带随从的战斗。金矿缺乏时先用钨钢飞刀。")
  };
  w.preBoss = {
    melee:v("草剑","地下丛林收集毒刺、丛林孢子与藤蔓，回铁砧或铅砧制作。剑身可覆盖靠近身边的小怪。"),
    ranged:v("铜弓","铜锭在铁砧或铅砧制作；也可从灾厄新手礼包取得开荒弓。带火把与木箭制作火箭，适合节省子弹。"),
    magic:v("火花魔棒","地表普通宝箱中寻找。弹道有下坠，发射成本低，在狭窄场地内较易命中。"),
    summon:v("荆鞭","地下丛林收集毒刺、藤蔓和丛林孢子，在铁砧或铅砧制作。用于标记目标，可与钨钢控制器搭配。"),
    rogue:c("仙人掌尖钉球","去沙漠砍仙人掌，在工作台用 8 个制作。球可黏在敌人或地面上，潜伏攻击会同时投出四个。")
  };
  w.sand = fromKit("eye-of-cthulhu",["撒哈拉双刃","巴淋内德","流沙权杖","海蛇尾召唤杖","沙漠之灾"]);
  const fargoArms = (bossId,rogue) => classRow(role => {
    if (role === "rogue") return rogue;
    const boss = bosses.get(bossId), reward = boss.classes[role].after;
    return item(reward.name,"先完成"+boss.name+"支线。"+reward.how,reward.url || reward.source);
  });
  w.squirrel = fargoArms("trojan-squirrel",w.explore.rogue);
  w.fungus = fromKit("eater-of-worlds",["真菌爪","真菌枪","菌杖","蓬松蘑菇","真菌回旋爪"]);
  w.sky = fromKit("skeletron",["金羽","烈风","信风","烬英法杖","羽刃"]);
  w.abyss = fromKit("slime-god",["河豚链球","射水鱼","黑尿鱼","鲱鱼法杖","狮子鱼"]);
  w.gel = fromKit("wall-of-flesh",["凝胶波刃","过载凝胶发射器","深渊之书","鲱鱼法杖","凝胶飞镖"]);
  w.evil = {
    melee:v("火山","击败世界邪恶首领，用梦魇镐或死亡使者镐采狱石，配黑曜石在地狱熔炉炼锭，于铁砧制作。近身挥砍范围大。"),
    ranged:v("熔火之怒","用邪恶镐采狱石，在地狱熔炉把狱石和黑曜石炼成锭，于铁砧制作。可用木箭持续输出。"),
    magic:v("太空枪","击败世界邪恶首领、等待陨石落地后采矿，陨石锭在砧制作。穿齐流星盔甲可持续发射。"),
    summon:v("小鬼法杖","邪恶首领后挖狱石，配黑曜石炼狱石锭并在砧上制作。小鬼可从远处发射火球。"),
    rogue:c("地狱飞剑","用邪恶镐采狱石，配黑曜石炼锭，再配灰烬木于铁砧或铅砧制作。适合在平台上移动投掷。")
  };
  // 世界邪恶首领后的狱石召唤武器；其余职业沿用 w.evil。
  w.hellSummon = classRow(role => role === "summon"
    ? c("烬英法杖","用邪恶镐挖狱石，配黑曜石在地狱熔炉炼锭，再加灰烬木与火焰花在铁砧或铅砧制作。小鬼之外多一个能远程射火球的随从。")
    : w.evil[role]);
  w.coffin = {
    ...hpDrop("cursed-coffin",["西西弗斯的笞刑","灵魂长弓","鎏金权杖","奥西里斯之沃壤","地狱飞剑"],
      ["与目标错身时挥击。","预瞄冲刺路线再放箭。","在退路上保持法术火力。","鞭击标记，让仆从集火。",""]),
    rogue:w.evil.rogue
  };
  w.dungeon = {
    melee:v("永夜刃","解除地牢诅咒后开锁住的金箱取村正，备齐草剑、火山与邪恶剑，在世界邪恶祭坛合成。适合清理近身杂兵。"),
    ranged:v("地狱之翼弓","骷髅王后取得地牢暗影钥匙，到地狱开暗影箱寻找。配木箭能连续发射。"),
    magic:v("水矢","骷髅王后，在地牢书架寻找可取下的水矢。利用地形反弹，同时命中多个目标。"),
    summon:v("脊柱骨鞭","骷髅王后在地牢收集骨头，配蛛网于工作台制作。鞭击提供标记，与主仆从配合。"),
    rogue:w.sky.rogue
  };
  w.ore = {
    melee:v("暗影焰刀","血肉墙后在哥布林军队击败哥布林术士，有概率掉落。匕首投掷能在拉开距离时持续命中。"),
    ranged:v("代达罗斯风暴弓","血肉墙后击败神圣宝箱怪，有概率掉落。箭雨适合上方开阔的战场，搭配穿透箭打长体型目标。"),
    magic:v("水晶蛇","进入困难模式后在神圣之地垂钓取得。爆散弹适合在目标折返时重复命中。"),
    summon:v("蜘蛛法杖","血肉墙后在蜘蛛洞击杀黑隐士，用蜘蛛牙在铁砧或铅砧制作。布置背景墙或平整地形，让蜘蛛贴住敌人。"),
    rogue:c("钯金投矛","血肉墙后采集钯金矿，熔炼钯金锭，在铁砧或铅砧制作。停手蓄潜行，再瞄准穿过目标的角度。")
  };
  w.clam = fromKit("cryogen",["海蚌锤","音波步枪","波塞冬","海贝法杖","钴蓝苦无"]);
  w.baron = {
    ...hpDrop("banished-baron",["遗爵獠牙","锈蚀海军步枪","玫瑰激光镜","老旧空袭装置","钴蓝苦无"],
      ["靠近能安全挥剑时引爆。","备足子弹，适合移动射击。","移动时瞄准高速目标。","提前标定敌人将经过的位置。",""]),
    rogue:w.clam.rogue
  };
  w.ice = fromKit("lifelight",["雪崩","白霜弓","冰晶风暴","冰川之拥","破冰者"]);
  w.aquatic = hpDrop("aquatic-scourge",["潜渊震荡者","巴淋诺提卡","水灌","深海权杖","渊海之灾"],
    ["适合卡住出土点近身命中。","拉开与本体的距离开火。","注意保留移动施法需要的魔力。","仆从追击，自己优先避开冲撞。","让敌人折返时穿过毒云。"]);
  w.blood = {
    melee:v("真永夜刃","备齐机械三王的三种魂，在秘银砧或山铜砧升级永夜刃。剑气让近战能继续拉开距离。"),
    ranged:v("巨兽鲨","击败毁灭者取得力量之魂，用迷你鲨、鲨鱼鳍、非法枪械部件在秘银砧或山铜砧升级。速射适合追踪目标。"),
    magic:v("彩虹魔杖","先击败双子魔眼；用视域之魂、光明之魂、水晶碎块、妖精尘和独角兽角在困难模式砧制作。可控制弹道。"),
    summon:v("魔眼法杖","先击败双子魔眼，收集视域之魂、黑晶状体、晶状体、神圣锭，在秘银砧或山铜砧制作。按灾厄矿物重做等三机械后备锭。"),
    rogue:w.aquatic.rogue
  };
  w.shadow = fromKit("plantera",["遗殇","憎恨","混乱火鞭","混乱之祈祷","渊海之灾"]);
  w.light = fargoArms("lifelight",w.aquatic.rogue);
  w.ocean = fromKit("golem",["翡翠之潮","利维坦海潮枪","亚特兰蒂斯","畸变吞食者法杖","利维坦之牙"]);
  w.jungle = {
    melee:v("泰拉刃","花后日食刷蛾怪取得断裂英雄剑，用真永夜刃与真断钢剑在困难模式砧合成。剑气适合边退边打。"),
    ranged:v("维纳斯万能枪","世纪之花的随机掉落。连续射击会加快射速，适合较长的输出窗口。"),
    magic:v("幽灵法杖","世纪之花后进地牢刷褴褛邪教法师。追踪弹适合移动频繁的战斗。"),
    summon:v("乌鸦法杖","世纪之花后取地牢灵气制作南瓜月勋章，在夜间事件中刷南瓜王的随机掉落。乌鸦可追击飞行目标。"),
    rogue:w.aquatic.rogue
  };
  w.starship = hpDrop("astrum-aureus",["星云鞭","极光烈焰","南极光羽","极光爆破","源野天光"],
    ["挥击和本体保持距离。","稳定瞄准时持续开火。","在敌人转向时集中弹幕。","可移交追踪火力，以移动优先。","利用投掷轨迹扫过成组敌人。"]);
  w.plague = fromKit("lunatic-cultist",["瘟疫狂潮","蜂巢发射器","瘟疫法杖","燃料电池组","瘟疫注射器"]);
  w.ravager = hpDrop("ravager",["斩首者","灭域者","血涌","地刺王法杖","碎颅飞盘"],
    ["适合有明确近身窗口的回合。","拉开距离并备足弹药。","预判敌人移动后开火。","沿战场移动，调整召唤物的目标。","用回程补命中。"]);
  w.pillars = {
    melee:v("日耀喷发剑","击败邪教徒取得远古操纵机；击破日耀柱后用日耀碎片制作。挥动时可穿过地形。"),
    ranged:v("星旋机枪","击破星旋柱后在远古操纵机用星旋碎片制作。带子弹，在长输出窗口逐渐加快射速。"),
    magic:v("星云烈焰","击破星云柱后在远古操纵机用星云碎片制作。为远程持续施法预留魔力。"),
    summon:v("星尘之龙法杖","击破星尘柱后在远古操纵机用星尘碎片制作。增加仆从位可延长同一条龙。"),
    rogue:c("毁灭之星","拜月教邪教徒后在天界柱附近收集冥思溶剂，备 18 份在远古操纵机制作。适合反复投掷。")
  };
  w.astral = fromKit("moon-lord",["微波辐照","星辰溅散","流星雨","唤星螺旋杖","星体暴乱"]);
  w.lunar = fromKit("profaned-guardians",["星体击碎者","玛瑙链炮","聚核射线","战术瘟疫引擎","月明苦无"]);
  w.moonDrop = {
    melee:v("彩虹猫之刃","月亮领主随机掉落。猫形剑气可在接触本体前输出，适合对付逼近的敌人。"),
    ranged:v("太空海豚机枪","月亮领主随机掉落。搭配叶绿弹打移动小目标，切普通弹降低消耗。","S.D.M.G."),
    magic:v("月耀","月亮领主随机掉落。可沿光标位置打击，适合有地形阻挡或多目标的阶段。"),
    summon:v("七彩水晶法杖","月亮领主随机掉落。使用哨兵栏，可以与原有仆从叠加，用于守住固定的战场区域。"),
    rogue:w.astral.rogue
  };
  w.dragon = {...w.lunar,
    melee:c("镀金鸟喙","痴愚金龙的概率掉落，适合在有空档时蓄力突刺。"),
    ranged:c("黄金之鹰","痴愚金龙的概率掉落。备好子弹，在持续移动中射击。"),
    magic:c("殷红鞭笞","痴愚金龙的概率掉落。这本法术书释放穿透弧刃，适合扫过成组目标。")
  };
  w.sun = fromKit("polterghast",["圣火之刃","极乐升天炮","净化激光炮","耀目穿刺者杖","熔岩切碎者"]);
  w.ghost = fromKit("devourer-of-gods",["女妖之爪","鬼火弓","鬼之形","幽花之主","狱卒之镰"]);
  w.duke = hpDrop("old-duke",["阴险穿刺者","腐臭倾泻者","酸蚀毒蝰","干缩腐尸","剧毒旋风"],
    ["抓住近身的命中窗口。","备好子弹维持火力。","保留魔力应对多次转向。","占用哨兵栏，在反复经过的平台布置炮台，可与追踪仆从共存。","从侧面投掷，沿目标移动路线打击。"]);
  w.dog = fromKit("yharon",["永噬之颚","湮灭之弦","终灭裂隙权杖","虚空吞噬者傀具","破界飞盘"]);
  w.yharon = fromKit("exo-mechs",["焚灭天惩","巨龙之息","星火凤凰雨","巨龙七星灯","终曲黎明"]);
  const finaleLoot = bossId => classRow(role => {
    const boss = bosses.get(bossId), entry = boss.classes[role].after;
    return item(entry.name,entry.how,entry.url || entry.source || cal(entry.name));
  });
  // 有些「战后首换」是饰品（精华、徽章、坐骑），不能当武器备选。
  const kindOf = name => (window.ATLAS_WEAPONS || []).find(w => w.name === name)?.category;
  const armsOnly = (bossId, fallback) => classRow(role => {
    const entry = bosses.get(bossId).classes[role].after;
    if (kindOf(entry.name) === "weapon") return item(entry.name, entry.how, entry.url || entry.source || cal(entry.name));
    return fallback[role];
  });
  w.signus = finaleLoot("signus");
  w.void = armsOnly("ceaseless-void", w.sun);
  w.storm = armsOnly("storm-weaver", w.sun);
  // 机械三王各自的掉落：本路线双子 → 毁灭者 → 机械骷髅王，后面的战斗应能选前面的产出。
  w.twins = armsOnly("twins", w.ore);
  w.destroyer = armsOnly("destroyer", w.twins);
  w.prime = armsOnly("skeletron-prime", w.destroyer);
  // 打某一柱时，另外三柱的武器已经可做；本柱自己的武器不算战前。
  const otherPillar = skip => classRow(role => w.pillars[roles[(roles.indexOf(role) + 1) % roles.length] === w.pillars[skip]
    ? roles[(roles.indexOf(role) + 2) % roles.length] : roles[(roles.indexOf(role) + 1) % roles.length]]);
  w.pillarOther = {solar:otherPillar("melee"), vortex:otherPillar("ranged"), nebula:otherPillar("magic"), stardust:otherPillar("summon")};
  w.exo = finaleLoot("exo-mechs");
  w.witch = finaleLoot("supreme-calamitas");

  const a = {};
  function roleArmor(name,how,tips) {
    return classRow((_,i) => c(name+"（"+roleNames[i]+"头）",how+tips[i],name));
  }
  const heavy = v("金盔甲","采金矿炼成金锭，在铁砧或铅砧制作三件。侧重基础防御，可在还没取得职业套时使用。");
  const plated = v("铂金盔甲","地下采铂金矿炼锭，在铁砧或铅砧做全套。防御优先，适合先练 Boss 模式；缺本矿时选金盔甲。");
  const fossil = v("化石盔甲","将地下沙漠的沙漠化石放入提炼机得到坚固化石，回铁砧或铅砧制作。偏弓枪输出。");
  const jungle = v("丛林盔甲","到地下丛林收集丛林孢子、藤蔓、毒刺，在砧台制作三件。适合依靠大量魔力持续施法。");
  const bee = v("蜜蜂盔甲","先击败蜂王，收集蜜蜂蜡并在铁砧或铅砧制作全套。增加仆从栏和召唤伤害。");
  const flinx = v("小雪怪皮毛外套","地下雪原收集小雪怪皮毛，备丝绸和金或铂金锭，在织布机做胸甲增加仆从栏。头腿可在铁砧或铅砧用铁锭做铁头盔和铁护胫补防御。");
  const obsidian = v("黑曜石盔甲","击败邪恶首领取暗影鳞片或组织样本，配黑曜石、丝绸在地狱熔炉制作。适合以鞭击覆盖多个目标。");
  const snow = c("雪境暴徒套装","采针叶木，配地下雪原小雪怪皮毛与丝绸，在铁砧或铅砧制作。远程输出优先。");
  const wulfrum = c("钨钢套装","地表击败钨钢机械，收集金属废料与充能机械掉落的能源核心，在砧台制作。可利用套装能力补召唤输出。");
  const desert = c("沙漠巡游者套装","地下沙漠刷风暴蚁狮取风暴之颚，配丝绸在织布机制作。职业套装开启潜行，适合蓄力投掷。");
  const gladiator = v("角斗士盔甲","地下大理石洞穴刷装甲步兵，收集头盔、胸甲和护腿。灾厄赋予整套盗贼加成及潜行，兼顾抗击退。");
  const acid = c("硫磺套装","克苏鲁之眼后打首阶酸雨取硫磺鳞片，采酸蚀木，在铁砧或铅砧制作。适合早期盗贼保持潜行。");
  const molten = v("熔岩盔甲","击败世界邪恶首领，用邪恶镐采狱石，与黑曜石在地狱熔炉炼锭，回砧台做全套。近身作战时用高防御换容错。");
  const meteor = v("流星盔甲","击败世界邪恶首领后等陨石落下，采陨石炼锭，在铁砧或铅砧制作。配太空枪能显著降低魔力压力。");
  const necro = v("死灵盔甲","骷髅王后刷地牢骷髅收集骨头，与蛛网在工作台合成。专注弓枪伤害。");
  const spider = v("蜘蛛盔甲","困难模式在蜘蛛洞刷黑隐士，用蜘蛛牙在铁砧或铅砧制作。适合依赖多个仆从持续输出的召唤师。");
  const titan = c("泰坦之心套装","血肉墙后到星辉瘟疫收集星幻木材，并击败擎星者取泰坦之心，在铁砧或铅砧做三件。适合打满潜伏攻击。");
  const shell = c("软壳套装","先打困难模式巨像蛤取软体动物外壳，配沉沦之海的海棱晶在砧台做全套。减伤较强，横向移动受限。");
  const shade = c("日影套装","灾厄之影后在日食刷日影面纱，配神圣锭在困难模式砧制作；启用早期矿物重做时备好三机械进度。偏盗贼伤害。");
  const wings = ["保持近战伤害。","配合弓枪持续输出。","加强施法。","增加仆从输出。","保留盗贼潜行。"];
  a.start = {melee:heavy,ranged:snow,magic:jungle,summon:wulfrum,rogue:desert};
  a.explore = {melee:plated,ranged:fossil,magic:plated,summon:flinx,rogue:gladiator};
  a.quick = {...a.start,melee:v("仙人掌盔甲","在沙漠砍伐仙人掌，回工作台做头盔、胸甲和护腿。整套碰撞反伤，省去采矿时间，适合先练走位。")};
  a.victide = roleArmor("胜潮套装","荒漠灾虫后取珍珠碎片，在海边采珊瑚、贝壳和海星，制成海洋残渣，回铁砧或铅砧做本职三件。",wings);
  a.preEvil = {...a.start,rogue:acid};
  a.evil = {melee:molten,ranged:fossil,magic:meteor,summon:obsidian,rogue:acid};
  a.aero = roleArmor("天蓝套装","击败腐巢意志或血肉宿主后获取天蓝矿，炼天蓝锭并备羽毛，在铁砧或铅砧做胸甲、腿甲和职业头。",wings);
  // 死灵盔甲要骷髅王之后才刷得到，不能出现在打骷髅王之前的备选里。
  a.preSkeletron = {melee:molten,ranged:snow,magic:meteor,summon:bee,rogue:acid};
  a.bee = {melee:molten,ranged:necro,magic:meteor,summon:bee,rogue:acid};
  a.deviant = classRow(role => {
    if (role === "rogue") return a.evil.rogue;
    const reward = bosses.get("deviantt").classes[role].after;
    return item(reward.name,reward.how,reward.url);
  });
  a.gel = roleArmor("斯塔提斯套装","击败史莱姆之神后收集纯净凝胶，配邪恶区域的枯萎凝胶，在固化机制作职业三件。",wings);
  a.metal = classRow((role,i) => {
    if (role === "summon") return spider;
    if (role === "rogue") return titan;
    return v("钴盔甲（"+roleNames[i]+"头）","用熔岩镐在困难模式开采钴矿，炼锭后在铁砧或铅砧制作。选择"+roleNames[i]+"头部，先补齐入门整套。","钴盔甲");
  });
  a.palladium = classRow((role,i) => {
    if (role === "summon") return obsidian;
    if (role === "rogue") return a.gel.rogue;
    return v("钯金盔甲（"+roleNames[i]+"头）","肉后开采钯金矿，炼锭并在砧台制作"+roleNames[i]+"头及其余两件；命中时再生，适合持续交战。","钯金盔甲");
  });
  a.clam = {...a.palladium,melee:shell,rogue:shell};
  a.crystal = classRow(() => v("水晶刺客盔甲","另行击败史莱姆皇后并收齐三件。套装冲刺便于快速变向，灾厄也为盗贼提供潜行。"));
  a.daedalus = roleArmor("代达罗斯套装","先击败极地之灵。启用灾厄矿物重做时，还需击败两个不同机械首领，用精金或钛金镐采雪原寒元矿，在高级熔炉炼锭后用困难模式砧制作。",wings);
  a.hallowed = classRow((role,i) => role === "rogue" ? a.crystal.rogue :
    v("神圣盔甲（"+roleNames[i]+"头）","三机械后收集神圣锭，在秘银砧或山铜砧做对应职业头及其余两件。神圣防护适合提高关键命中的容错。","神圣盔甲"));
  const turtle = v("海龟盔甲","三机械后获得能挖叶绿矿的镐，采矿炼锭并刷巨型陆龟取龟壳，在困难模式砧制作。贴近敌人时偏重防护。");
  const beetle = v("甲虫盔甲","先做海龟盔甲，再用石巨人的甲虫外壳在困难模式砧升级。偏防御选甲虫壳，偏攻速选甲虫铠甲。");
  const shroomite = v("蘑菇矿盔甲","花后向松露人购买自动锤炼机，把叶绿锭与发光蘑菇熔成蘑菇矿锭，选枪弹、弓箭或火箭所对应的头盔。");
  const spectre = v("幽灵盔甲","花后地牢刷地牢幽魂取灵气，配叶绿锭炼幽灵锭，于困难模式砧制作。面具偏伤害，兜帽偏恢复。");
  const spooky = v("阴森盔甲","世纪之花后取灵气制作南瓜月勋章，夜间挑战南瓜月，收集树精与哀木掉落的阴森木并在工作台制作。仆从输出优先。");
  const tiki = v("提基盔甲","击败世纪之花后向巫医购买整套，巫医需先在蜂王后入住。增加仆从伤害与栏位，适合不刷南瓜月的路线。");
  a.flower = {melee:turtle,ranged:shroomite,magic:spectre,summon:tiki,rogue:shade};
  a.flowerPlus = {...a.flower,melee:beetle,summon:spooky};
  a.hydro = roleArmor("渊泉套装","先击败石巨人取得锯刃镐，前往深渊开采熔渣矿，炼成熔渣锭，在困难模式砧做本职套装。",wings);
  a.astral = classRow(() => c("星幻套装","先打星神游龙解锁星幻矿，另需邪教徒掉落的远古操纵机。加工星幻锭做全套，适合同时保留多种输出手段。"));
  const luminite = ["耀斑盔甲","星旋盔甲","星云盔甲","星尘盔甲","皇天套装"];
  const fragments = ["日耀","星旋","星云","星尘"];
  a.moon = classRow((role,i) => role === "rogue" ?
    c("皇天套装","击败月亮领主取夜明矿，炼夜明锭，配冥思溶剂在远古操纵机制作。适合靠潜伏攻击输出的盗贼。") :
    v(luminite[i],"击败月亮领主后炼成夜明锭，配"+fragments[i]+"碎片在远古操纵机制作。"+wings[i]));
  a.tarragon = roleArmor("龙蒿套装","亵渎天神后在洞穴层挖龙蒿矿，炼成龙蒿锭，配天神掉落的神圣晶石制作。",wings);
  a.bloodflare = roleArmor("血炎套装","击败亵渎天神和噬魂幽花后，备齐血石、血珠与毁灭之灵，在困难模式砧做本职三件。",wings);
  a.dog = classRow((role,i) => {
    const suit = role === "magic" || role === "summon" ? "始源林海套装" : "弑神者套装";
    return c(suit+"（"+roleNames[i]+"头）","击败神明吞噬者后用宇宙锭制作星宇砧，回刷强化事件材料制作化神魂精，再收齐本套配方。"+wings[i],suit);
  });
  a.auric = roleArmor("古圣金源套装","犽戎后挖圣金源矿，用龙魂碎片制作圣金源锭，在星宇砧升级龙蒿、血炎与上阶职业装。",wings);
  a.demon = classRow(() => c("魔影套装","基础同开需先击败星流巨械和至尊女巫，备齐两战材料及其他配方材料制成魔影锭，在嘉登熔炉制作。套装技能提高双方承伤，适合熟悉招式后追求输出。"));

  // Rows are ordered by purpose, not damage ranking. All named detours are optional.
  const loadouts = new Map();
  function assign(ids,weapons,armor) {
    for (const id of ids.split(" ")) loadouts.set(id,{weapons,armor});
  }
  assign("trojan-squirrel", [w.explore,w.preBoss,w.start], [a.start,a.explore,a.quick]);
  assign("king-slime desert-scourge", [w.squirrel,w.explore,w.preBoss,w.start], [a.start,a.explore,a.quick]);
  assign("eye-of-cthulhu giant-clam", [w.sand,w.explore,w.preBoss,w.squirrel,w.start], [a.victide,a.start,a.explore]);
  assign("crabulon horrible-hog", [w.sand,w.squirrel,w.explore,w.preBoss], [a.victide,a.preEvil,a.explore]);
  assign("eater-of-worlds brain-of-cthulhu", [w.fungus,w.sand,w.squirrel,w.explore], [a.victide,a.preEvil,a.explore]);
  // 召唤的狱石法杖（烬英法杖）与盗贼的地狱飞剑同档，都该在邪恶首领战后可选。
  assign("hive-mind perforators cursed-coffin dark-mage", [w.evil,w.hellSummon,w.fungus,w.sand], [a.evil,a.victide,a.preEvil]);
  assign("queen-bee skeletron deerclops", [w.sky,w.evil,w.coffin,w.fungus], [a.aero,a.evil,a.preSkeletron]);
  assign("deviantt", [w.abyss,w.dungeon,w.coffin,w.sky], [a.aero,a.bee,a.evil]);
  assign("slime-god", [w.abyss,w.dungeon,w.coffin,w.sky], [a.aero,a.deviant,a.bee,a.evil]);
  assign("wall-of-flesh", [w.gel,w.abyss,w.dungeon,w.coffin], [a.gel,a.deviant,a.bee,a.aero]);
  assign("giant-clam-hardmode", [w.ore,w.gel,w.dungeon], [a.metal,a.palladium,a.gel]);
  assign("queen-slime banished-baron cryogen cloud-elemental earth-elemental flying-dutchman dreadnautilus",
    [w.ore,w.clam,w.gel], [a.metal,a.clam,a.gel]);
  assign("mechdusa", [w.ore,w.clam,w.ice], [a.metal,a.clam,a.crystal]);
  assign("twins", [w.ice,w.baron,w.ore,w.clam], [a.crystal,a.metal,a.clam]);
  assign("aquatic-scourge ogre", [w.ice,w.twins,w.ore,w.clam], [a.crystal,a.metal,a.clam]);
  assign("destroyer cragmaw-mire", [w.aquatic,w.twins,w.ore,w.ice], [a.crystal,a.metal,a.clam]);
  assign("brimstone-elemental skeletron-prime", [w.aquatic,w.destroyer,w.twins,w.ice], [a.daedalus,a.crystal,a.metal]);
  assign("lifelight", [w.prime,w.destroyer,w.aquatic,w.ice], [a.hallowed,a.daedalus,a.crystal]);
  assign("calamitas-clone", [w.light,w.prime,w.destroyer,w.aquatic], [a.hallowed,a.daedalus,a.crystal]);
  assign("plantera", [w.shadow,w.light,w.blood,w.ice], [a.daedalus,a.hallowed,a.crystal]);
  assign("mothron mourning-wood pumpking", [w.shadow,w.blood,w.ice], [a.flower,a.hallowed,a.daedalus]);
  assign("leviathan-anahita astrum-aureus great-sand-shark everscream santa-nk1 ice-queen",
    [w.jungle,w.shadow,w.blood,w.ice], [a.flower,a.hallowed,a.daedalus]);
  assign("golem", [w.ocean,w.starship,w.jungle], [a.flower,a.hallowed,a.daedalus]);
  assign("plaguebringer-goliath plaguebringer empress-of-light duke-fishron ravager betsy martian-saucer",
    [w.ocean,w.starship,w.jungle], [a.hydro,a.flowerPlus,a.hallowed]);
  assign("lunatic-cultist", [w.plague,w.ravager,w.starship], [a.hydro,a.flowerPlus,a.hallowed]);
  // 四柱各自为战：打某柱时另外三柱的武器已可做，本柱自己的武器不能算进战前。
  assign("solar-pillar", [w.pillarOther.solar,w.plague,w.ravager], [a.hydro,a.flowerPlus,a.hallowed]);
  assign("vortex-pillar", [w.pillarOther.vortex,w.plague,w.ravager], [a.hydro,a.flowerPlus,a.hallowed]);
  assign("nebula-pillar", [w.pillarOther.nebula,w.plague,w.ravager], [a.hydro,a.flowerPlus,a.hallowed]);
  assign("stardust-pillar", [w.pillarOther.stardust,w.plague,w.ravager], [a.hydro,a.flowerPlus,a.hallowed]);
  // 星神游龙要留最后一柱激活信标，所以另外三柱的武器与破晓之光这类已可做的都算进来。
  assign("astrum-deus", [w.pillars,w.plague,w.ravager], [a.hydro,a.flowerPlus,a.hallowed]);
  assign("moon-lord", [w.pillars,w.astral,w.plague], [a.astral,a.hydro,a.flowerPlus]);
  assign("profaned-guardians dragonfolly dungeon-guardian champion-timber champion-terra champion-earth champion-nature champion-life champion-spirit champion-death champion-will",
    [w.moonDrop,w.lunar,w.pillars], [a.moon,a.astral,a.hydro]);
  assign("providence", [w.dragon,w.lunar,w.moonDrop,w.pillars], [a.moon,a.astral,a.hydro]);
  assign("ceaseless-void storm-weaver signus", [w.sun,w.dragon,w.lunar], [a.tarragon,a.moon,a.astral]);
  assign("polterghast", [w.signus,w.sun,w.dragon], [a.tarragon,a.moon,a.astral]);
  assign("old-duke colossal-squid eidolon-wyrm reaper-shark mauler nuclear-terror", [w.ghost,w.sun,w.signus], [a.bloodflare,a.tarragon,a.moon]);
  assign("devourer-of-gods eridanus", [w.duke,w.ghost,w.signus,w.void,w.storm], [a.bloodflare,a.tarragon,a.moon]);
  assign("yharon", [w.dog,w.duke,w.ghost], [a.dog,a.bloodflare,a.tarragon]);
  assign("abominationn exo-mechs supreme-calamitas xb-hekate archmage-permafrost mutant",
    [w.yharon,w.dog,w.duke], [a.auric,a.dog,a.bloodflare]);
  assign("primordial-wyrm the-lorde boss-rush", [w.witch,w.exo,w.yharon], [a.demon,a.auric,a.dog]);

  function listFor(role,rows) {
    const selected = new Map();
    for (const row of rows) {
      const choice = row[role];
      if (!selected.has(choice.name)) selected.set(choice.name,choice);
    }
    return [...selected.values()];
  }
  window.ATLAS_LOADOUT_OPTIONS = function(bossId,role,mode) {
    let plan = loadouts.get(bossId);
    if (!plan || !roles.includes(role)) return {weapons:[],armor:[]};
    if (mode === "dlc") {
      if (bossId === "eridanus") plan = loadouts.get("yharon");
      if (bossId === "mutant" || plan.armor.includes(a.demon)) {
        // The DLC Shadowspec recipe needs Mutant's Eternity-exclusive Eternal Energy.
        // These optional challenges do not assume an Eternity Mutant kill.
        plan = {weapons:[w.witch,w.exo,w.yharon],armor:[a.auric,a.dog,a.bloodflare]};
      }
    }
    return {weapons:listFor(role,plan.weapons),armor:listFor(role,plan.armor)};
  };
})();
