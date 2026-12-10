(() => {
  "use strict";
  const roles = ["melee", "ranged", "magic", "summon", "rogue"];
  const calWiki = page => "https://calamity.huijiwiki.com/wiki/" + page;
  const fargoWiki = page => "https://fargosmods.wiki.gg/zh/wiki/" + page;
  const terrariaWiki = page => "https://terraria.wiki.gg/wiki/" + page;
  const dlcWiki = page => "https://fargosmods.wiki.gg/wiki/" + page;
  const gear = (name, how, source) => ({ name, how, source });
  const cal = (name, how, page = name) => gear(name, how, calWiki(page));
  const fargo = (name, how, page = name) => gear(name, how, fargoWiki(page));
  // 中文条目名与展示名不同时单独指定。
  const fargoAt = (name, page, how) => gear(name, how, fargoWiki(page));
  const vanilla = (name, how, page) => gear(name, how, terrariaWiki(page));
  const lineup = (melee, ranged, magic, summon, rogue) => ({melee, ranged, magic, summon, rogue});
  const wrap = value => Array.isArray(value) ? value : [value];

  // Keep independent branches explicit: these loadouts can precede ANY of the three mechanical bosses.
  const titan = cal("泰坦之心套装", "进入困难模式的星辉瘟疫，砍树取 44 份星幻木材，击杀擎星者取 3 个泰坦之心，在铁砧或铅砧做全套。保留套装以维持潜伏攻击。");
  const kunai = cal("钴蓝苦无", "用狱石镐开采钴矿，熔成钴锭，在铁砧或铅砧做苦无。只有钯金矿时可改做钯金投矛。");
  const clamWeapon = name => cal(name, "先击败荒漠灾虫，再于困难模式到沉沦之海挑战巨像蛤。从其武器池取得；首次没有开出本职武器可再刷。", "巨像蛤");
  const clamArmor = cal("软壳套装", "收集沉沦之海的海棱晶和困难模式蛤类掉落的软体动物外壳，在铁砧或铅砧制作。套装提供减伤，代价是机动性下降。");
  const opening = lineup(
    [clamWeapon("海蚌锤"), clamArmor],
    clamWeapon("音波步枪"), clamWeapon("波塞冬"), clamWeapon("海贝法杖"), [kunai, titan]
  );
  const tungsten = fargo("钨魔石", "在邪恶祭坛用全套钨甲、钨宽剑、标尺和武士刀制作。命中可触发冲击波，适合近战和鞭击。");
  const copper = fargo("铜魔石", "把铜甲全套、铜短剑、火花魔棒和地下沙漠宝箱的雷霆法杖带到邪恶祭坛。暴击可引出额外闪电。");
  const fossil = fargo("化石魔石", "在地下沙漠备齐化石甲、骨投刀、琥珀法杖和颌骨剑，到邪恶祭坛制作。致命伤时的复起适合练习首杀。");
  const spider = fargo("蜘蛛魔石", "在蛛丝洞刷黑隐士，以蜘蛛牙制蜘蛛甲、蜘蛛法杖和蜘蛛女王法杖，另取蛛丝吊索，在巫师出售的水晶球处合成。");
  const hallowed = fargo("神圣魔石", "三机械后备好神圣盔甲一套、仙灵铃铛、神圣骑枪和旅商的中士联盾，在水晶球合成。治疗药水附带的冲击波有助于盗贼争取走位空间。");
  // 魔石要跟着矿物阶梯换代。钴／钯金入困难模式即可挖；秘银／山铜、精金／钛金按灾厄矿物重做逐只机械开放。
  // 这些魔石都在水晶球合成，所以先让巫师入住；祭坛系的钨／铜／化石只作为没凑齐材料时的下位备选。
  const crystal = "在巫师出售的水晶球合成。";
  const cobalt = fargoAt("钴魔石", "钴蓝魔石", "用狱石镐开采钴矿炼锭，做整套钴盔甲。另到地下丛林刷古代钴盔甲三件，配 10 炸弹、10 雷管、10 手榴弹在邪恶祭坛做远古钴魔石，再备 10 甲虫炸弹，"+crystal+"起跳会引发爆炸，适合贴近后立刻脱离。本世界只有钯金时改做钯金魔石。");
  const palladium = fargo("钯金魔石", "本世界生成钯金时，用狱石镐开采炼锭做整套钯金盔甲。另备蝙蝠棍、血腥僵尸掉的夺命杖和地下宝箱的绘画作品《地下奖励》，"+crystal+"造成伤害即获得快速再生，适合换血频繁的持久战。");
  const mythril = fargo("秘银魔石", "首只机械 Boss 后用钴／钯金镐开采秘银，做整套秘银盔甲与秘银砧。另备血肉墙掉的发条式突击步枪、旅商的鳄鱼机关枪和玛瑙爆破枪，"+crystal+"停手 5 秒可蓄一次攻速爆发，正好配合躲完一轮再输出。本世界只有山铜时改做山铜魔石。");
  const orichalcum = fargo("山铜魔石", "首只机械 Boss 后开采山铜，做整套山铜盔甲与山铜砧。另备火之花、寒霜之花和腐化／猩红宝箱的诅咒焰，"+crystal+"所有伤害都会放出花瓣，并让减益伤害提高，适合靠点燃和中毒输出的打法。");
  const adamantite = fargo("精金魔石", "第二种机械 Boss 后开采精金，做整套精金盔甲与精金熔炉。另备地下丛林的三发猎枪、地下沙漠的四管霰弹枪和地狱的暗黑长枪，"+crystal+"连续射击会逐步提高射速（最多 30%），代价是散布变大，适合近距离压大型目标。");
  const titanium = fargo("钛金魔石", "本世界生成钛金时，在第二种机械 Boss 后开采做整套钛金盔甲与钛金熔炉。另备水晶碎块做的吉克球、水晶风暴和魔晶碎块，"+crystal+"命中会追加碎晶攻击。");
  const chlorophyte = fargo("叶绿魔石", "世纪之花后到地下丛林采叶绿矿，在叶绿提炼机炼锭做整套叶绿盔甲。另备丛林魔石、叶绿战锤与叶绿双刃刀，"+crystal+"把丛林阶段的机动延续到花后，近战与远程都能用。");
  const turtle = fargoAt("海龟魔石", "乌龟魔石", "世纪之花后用叶绿锭与地下丛林冰雪陆龟的海龟壳做整套海龟盔甲。另备仙人掌魔石、叶绿镋和叶列茨球，"+crystal+"高防御加反伤，适合需要贴近的近战与鞭击。");
  const tiki = fargo("提基魔石", "世纪之花后让巫医入住，向他购买整套提基盔甲。另备吹箭筒、矮人法杖和海盗入侵的海盗法杖，"+crystal+"提高仆从栏与鞭子范围，是花后召唤的本职换代。");
  const assassin = fargo("水晶刺客魔石", "击败史莱姆皇后集齐水晶刺客三件套，另备飞刀、棒棒独角兽和 50 个烟雾弹，"+crystal+"把冲刺与投掷手感一起带进来，是没有联动 DLC 时盗贼的本职上位。");
  // 每场战斗给「当前阶段主选 + 上一级备选」，不再让开局魔石一路用到月亮领主。
  const entryFargo = lineup(cobalt, palladium, copper, spider, fossil);
  const cryoFargo = lineup(cobalt, palladium, copper, spider, fossil);
  const mechFargoBase = lineup(mythril, orichalcum, mythril, spider, assassin);
  const mechFallback = lineup(tungsten, copper, copper, spider, fossil);
  const twoMechFargo = lineup(adamantite, titanium, adamantite, spider, assassin);
  const essence = (name, emblem, weapons, effect) =>
    fargo(name, "备齐血肉墙的"+emblem+"、5 个神圣锭和职业配方中的旧武器（含"+weapons+"），在工匠作坊合成。"+effect);
  // 精华要等第三种机械开放神圣锭；在那之前用同期矿物魔石顶住本职格。
  const preEssence = lineup(adamantite, titanium, adamantite, spider, hallowed);
  const postFlowerFargo = lineup(turtle, chlorophyte, fargo("幽魂魔石","世纪之花后到地牢刷灵气，做整套幽灵甲，再从褴褛邪教徒法师取幽灵法杖。连同一枚化石魔石带到水晶球合成，兼顾灵魂治疗与一次复起。"), tiki, assassin);
  const essences = lineup(
    essence("野蛮人精华","战士徽章","链刀、冰雪刃","强化近战输出。"),
    essence("神射手精华","游侠徽章","蜂膝弓、地狱之翼弓","强化远程暴击与弹速。"),
    essence("学徒精华","巫士徽章","水矢、恶魔锄刀","增加魔法伤害和魔力上限。"),
    essence("术士精华","召唤师徽章","黄蜂法杖、小鬼法杖","增加仆从位和鞭子范围。"),
    hallowed
  );
  const outlaw = gear("盗贼精华（Outlaw’s Essence）",
    "仅联动 DLC。取血肉墙的盗贼徽章、5 个神圣锭和配方中的前期盗贼武器，在工匠作坊合成。强化投掷伤害、弹速与暴击。",
    dlcWiki("Outlaw%27s_Essence"));
  const lateEnchants = lineup(
    fargo("甲虫魔石","石巨人后用甲虫外壳升级海龟甲。另备甲虫翅膀、蜜蜂之翼和蝴蝶之翼，与整套甲虫甲在水晶球合成，获得攻守切换的甲虫增益。"),
    fargo("蘑菇魔石","花后向松露人买自动锤炼机做蘑菇矿盔甲。把全套、蘑菇长矛、丛林的乌兹冲锋枪和花后地牢的战术霰弹枪带到水晶球，给穿透弹幕补充伤害。"),
    fargo("幽魂魔石","花后地牢刷灵气制作幽灵甲，刷褴褛邪教徒法师取幽灵法杖。全套幽灵甲、法杖与化石魔石在水晶球合成，提供复起和灵魂治疗。"),
    tiki,
    hallowed
  );
  const noMechs = "以血肉墙后、尚未击败机械三王为起点。沉沦之海武器另需荒漠灾虫与困难模式巨像蛤。";
  const firstMechGate = "本路线在困难模式巨像蛤和极地之灵之后先打双子。若跳过极地之灵，可以先用沉沦之海主手。在夜间使用机械魔眼。";
  const secondMechGate = "本路线已有双子魔眼与渊海灾虫掉落，将毁灭者作为第二种机械首杀。在夜间使用机械蠕虫；若改作首只机械，可先靠困难模式巨像蛤武器。";
  const thirdMechGate = "本路线已击败极地之灵、渊海灾虫、硫磺火元素和两种机械 Boss，可用代达罗斯套装备战。夜间使用机械骷髅头；若先打本战，可沿用沉沦之海武器。";
  const mechNote = "开启灾厄矿物进度重做时，首个、第二个不同机械 Boss 分别开放秘银／山铜、精金／钛金，神圣锭在第三个不同机械 Boss 后开放。";
  const optionalScourge = (name, why) => cal(name, "可选支线：先击败硫磺海的渊海灾虫，从武器池刷取。"+why, "渊海灾虫");
  const scourgeArms = lineup(
    optionalScourge("潜渊震荡者","用旋转的近战弹幕接触目标。"),
    optionalScourge("巴淋诺提卡","携带木箭，利用弓的多发转化弹。"),
    optionalScourge("水灌","用沙弹的爆炸覆盖相邻体节或手臂。"),
    optionalScourge("深海权杖","保持仆从追击，腾出移动时间。"),
    optionalScourge("渊海之灾","让扎入目标后产生的毒云覆盖其移动路线。")
  );
  const mechPre = Object.fromEntries(roles.map(role => [role, [...wrap(opening[role]), scourgeArms[role]]]));
  const baronDrops = lineup(
    fargo("遗爵獠牙","击败放逐遗爵后从武器池取得。先让飞出的牙片扎入敌人，再用剑身引爆堆叠。"),
    fargo("锈蚀海军步枪","击败放逐遗爵后可刷取。备足子弹，留作双子魔眼等移动目标的主枪。"),
    fargo("玫瑰激光镜","放逐遗爵的随机武器掉落。用定向激光追打机械 Boss 的暴露部位。"),
    fargo("老旧空袭装置","放逐遗爵的随机武器掉落。指定落点，预判毁灭者出土的位置。"),
    cal("渊海之灾","遗爵的武器池只覆盖原版四职业。盗贼下一件先取渊海之灾：在硫磺海再打渊海灾虫，刷这把能留下毒云的标枪。")
  );
  const mechFargo = Object.fromEntries(roles.map(role => {
    const items = [mechFargoBase[role]];
    if (mechFallback[role].name !== mechFargoBase[role].name) items.push(mechFallback[role]);
    if (role !== "rogue") items.push({...baronDrops[role],how:"可选支线。"+baronDrops[role].how});
    return [role,items];
  }));
  const cryoArms = lineup(
    cal("雪崩","极地之灵可掉这把近战武器。冰爆适合清理成群目标，跳跃进攻时也能兼顾输出。"),
    cal("白霜弓","从极地之灵的武器池刷取，备箭后用连续射击代替短程火力。"),
    cal("冰晶风暴","从极地之灵刷取。用鼠标引导雪花持续接触较大的目标。"),
    cal("冰川之拥","极地之灵有机会额外掉落。用空余仆从位增加冰钉，帮助集火单体。"),
    cal("破冰者","极地之灵的随机盗贼掉落。利用回旋轨迹和潜伏攻击保持距离。")
  );
  const afterCryogen = Object.fromEntries(roles.map(role=>[role,[cryoArms[role],...wrap(opening[role])]]));
  const daedalus = (role) => cal("代达罗斯套装（"+role+"头）",
    "先击败极地之灵。以精金镐／钛金镐开采地下雪原寒元矿，在困难模式熔炉冶炼后，到秘银砧或山铜砧做胸甲、护胫和本职头部。","代达罗斯套装");
  const daedalusSet = lineup(daedalus("近战"),daedalus("远程"),daedalus("魔法"),daedalus("召唤"),daedalus("盗贼"));
  const afterTwoMechs = Object.fromEntries(roles.map(role=>[role,[scourgeArms[role],daedalusSet[role]]]));
  const threeMech = Object.fromEntries(roles.map(role=>[role,[cryoArms[role],daedalusSet[role]]]));
  const midGate = "按三机械与极地之灵已击败排装。寒元装备还需能挖寒元矿的镐和困难模式熔炉。";
  const cloneGear = lineup(
    cal("遗殇","从灾厄之影的武器池取得。悠悠球可在维持距离时释放追踪火球。"),
    cal("憎恨","灾厄之影可掉落这把射击武器，作为花前枪械升级。"),
    cal("混乱火鞭","灾厄之影可掉落这本法术书。爆炸与穿透弹交替，能兼顾本体和触手。"),
    cal("混乱之祈祷","从灾厄之影刷取召唤武器。先补进仆从阵容，再准备下一场长距离绕行。"),
    cal("日影套装","灾厄之影后在日食刷死神、吸血鬼和变态人取得日影面纱，配神圣锭在秘银砧或山铜砧制作。提升盗贼输出并保留潜行。")
  );
  const flowerPre = Object.fromEntries(roles.map(role => [role,[cloneGear[role],...(role==="rogue"?[scourgeArms.rogue]:[daedalusSet[role]])]]));
  const flowerAfter = lineup(
    vanilla("泰拉刃","世纪之花后在日食刷蛾怪取断裂英雄剑，再用真永夜刃、真断钢剑于困难模式砧合成。剑气让神庙战斗多一段安全距离。","Terra_Blade"),
    vanilla("维纳斯万能枪","世纪之花的武器池可出，未掉落可重打。在移动中用子弹持续压制石巨人。","Venus_Magnum"),
    vanilla("幽灵盔甲（面具）","进入花后地牢，击败地牢幽魂收集灵气，配叶绿锭冶炼幽灵锭，在困难模式砧制作法师套。","Spectre_armor"),
    vanilla("乌鸦法杖","花后地牢收灵气，配神圣锭、南瓜合成南瓜月勋章；夜间开启南瓜月，刷南瓜王取得法杖。","Raven_Staff"),
    cal("精准手套","世纪之花后向已入住的强盗购买。用于强化潜伏流；保留日影或代达罗斯的盗贼套装效果。")
  );
  const leviGear = lineup(
    cal("翡翠之潮","击败利维坦和阿娜希塔后从武器池刷取，以远及身的近战攻击应对移动目标。"),
    cal("利维坦海潮枪","双海洋 Boss 的随机枪械掉落，准备子弹作下一场单体战的主武器。"),
    cal("亚特兰蒂斯","由利维坦和阿娜希塔随机掉落。用穿透的水流处理成排敌人。"),
    cal("畸变吞食者法杖","由利维坦和阿娜希塔随机掉落，召唤仆从持续追击。"),
    cal("利维坦之牙","击败利维坦和阿娜希塔后可刷取，让牙齿附着于同一目标来积累持续伤害。")
  );
  const afterFlowerGate = "已击败三机械、极地之灵、灾厄之影和世纪之花。海洋双 Boss 与白金星舰可以分开打。";
  const hydroArmor = role => cal("渊泉套装（"+role+"头）",
    "取得石巨人的锯刃镐后开采深渊熔渣矿。在精金／钛金熔炉炼熔渣锭，再到困难模式砧做全套本职装。","渊泉套装");
  const hydro = lineup(hydroArmor("近战"),hydroArmor("远程"),hydroArmor("魔法"),hydroArmor("召唤"),hydroArmor("盗贼"));
  const golemPre = Object.fromEntries(roles.map(role=>[role,[leviGear[role],role==="rogue"?cloneGear.rogue:daedalusSet[role]]]));
  const afterGolem = Object.fromEntries(roles.map(role=>[role,[leviGear[role],hydro[role]]]));
  const golemGate = "按花后先打海洋双 Boss、再打石巨人的路线。若尚未打利维坦与阿娜希塔，先沿用世纪之花卡的战前武器。";
  const lateGate = "已击败世纪之花和石巨人；本路线已完成海洋双 Boss。渊泉套装另需取得锯刃镐，前往深渊采矿。";
  const plagueGear = lineup(
    cal("瘟疫狂潮","从瘟疫使者歌莉娅刷取。用近战穿透攻击应对拥挤的战场。"),
    cal("蜂巢发射器","首杀歌莉娅后，取 7 个瘟疫装甲镀层和 12 个瘟疫细胞罐，配矿砂碎岩炮在秘银或山铜砧升级。携带火箭，蓄力发射范围更大的爆炸。"),
    cal("瘟疫法杖","从瘟疫使者歌莉娅的掉落中取得。用瘟疫弹幕在移动中维持魔法伤害。"),
    cal("燃料电池组","击败瘟疫使者歌莉娅后可刷取。让迷你瘟疫使者持续锁定同一目标，逐步加快射击。"),
    cal("瘟疫注射器","由瘟疫使者歌莉娅随机掉落。在远距离用潜伏攻击发射注射器，命中后继续用碎片与蜜蜂追击。")
  );
  const plaguePre = Object.fromEntries(roles.map(role=>[role,[plagueGear[role],hydro[role]]]));
  const lunarGear = lineup(
    cal("微波辐照","星神游龙可掉落这枚悠悠球，维持合适距离让目标留在伤害区域内。"),
    cal("星辰溅散","星神游龙的随机远程掉落。备好坠落之星作弹药，连续射击时的大彗星会追踪目标。"),
    cal("流星雨","星神游龙的随机法术掉落。用持续的弹幕压制月亮领主睁开的眼睛。"),
    cal("唤星螺旋杖","星神游龙可掉落。召唤环绕角色的幻星探测器，让它们对近处目标持续发射激光。"),
    cal("星体暴乱","从星神游龙刷取盗贼武器。留出恢复潜行的走位时间，把潜伏攻击集中在可受伤部位。")
  );
  const lunarPre = Object.fromEntries(roles.map(role=>[role,[lunarGear[role],hydro[role]]]));
  const answer = (group,name,rows,how) => {
    const wiki = group === "fargo" ? fargo : cal;
    return Object.fromEntries(roles.map((role,i)=>[role,wiki(rows[i],how[i],name)]));
  };
  function card(id,name,group,stage,gate,calItems,fargoItems,upgrades,options={}) {
    const classes = Object.fromEntries(roles.map(role=>[role,{
      cal:wrap(calItems[role]),
      fargo:[...wrap(fargoItems[role]),...(stage===4 && role!=="rogue" ? [lateEnchants[role]] : [])],
      after:upgrades[role]
    }]));
    const url = group === "fargo" ? fargoWiki(name) : calWiki(name);
    const sources = [{label:name+" · 条目",url},
      {label:"灾厄阶段进度",url:calWiki("指南/各阶段发展路线")},
      {label:"Fargo 魔石可用时期",url:fargoWiki("指南：魔石可用时期")}];
    let note=options.note;
    if(!note) note = stage===2 ? mechNote
      : "联动盗贼可在有神圣锭后做专属精华；原版四职业可继续使用各自的 Fargo 精华。";
    const dlc={note};
    if(stage>=3)dlc.classes={rogue:{fargo:[outlaw,...classes.rogue.fargo]}};
    if(options.overrides)dlc.classes={...dlc.classes,...options.overrides};
    return {id,name,group,stage,gate,classes,sources,dlc};
  }
  const list = [];
  list.push(card("banished-baron","放逐遗爵","fargo",2,noMechs+"到海洋，将机械鱼饵扔进水中。",opening,entryFargo,baronDrops));
  list.push(card("queen-slime","史莱姆皇后","vanilla",2,noMechs+"在神圣之地使用明胶水晶。",opening,entryFargo,lineup(
    vanilla("水晶刺客套装","从史莱姆皇后的掉落收集全套取得冲刺，用冲刺进出近战范围。可能需要多次挑战。","Crystal_Assassin_armor"),
    vanilla("明胶女式鞍","史莱姆皇后有概率掉落该坐骑，快速上下移动有助于射击时躲开冲撞。","Gelatinous_Pillion"),
    vanilla("明胶女式鞍","从史莱姆皇后的掉落中取得，改善纵向机动，让法师有更多安全回蓝窗口。","Gelatinous_Pillion"),
    vanilla("刃杖","史莱姆皇后可掉落刃杖。小刀仆从配鞭子标记能专注单体目标。","Blade_Staff"),
    vanilla("明胶女式鞍","从史莱姆皇后的掉落中取得，骑乘移动躲弹时可停手积蓄潜行。","Gelatinous_Pillion")
  )));
  list.push(card("cryogen","极地之灵","cal",2,noMechs+"在雪原使用极寒之匙，保持在雪原内。",opening,cryoFargo,cryoArms,{
    note:"极地之灵首杀生成寒元矿。开启灾厄矿物重做时，还需两种机械 Boss 后才能取得精金／钛金镐与相应熔炉；眼下先用本次掉落。"
  }));
  list.push(card("aquatic-scourge","渊海灾虫","cal",2,"在硫磺海使用海鲜饵料。本路线已击败极地之灵与双子；若想更早挑战，可先用困难模式巨像蛤的武器。",afterCryogen,cryoFargo,
    answer("cal","渊海灾虫",["潜渊震荡者","巴淋诺提卡","水灌","深海权杖","渊海之灾"],[
      "渊海灾虫的随机近战掉落。提前挥向冲入射程的体节，准备后续机械战。",
      "从渊海灾虫刷取此弓，用木箭触发转化弹，覆盖宽大的目标。",
      "渊海灾虫的随机法杖掉落，沙弹命中后爆裂，适合多节目标。",
      "由渊海灾虫随机掉落，召出仆从后可腾出精力处理冲撞。",
      "从渊海灾虫刷取标枪。毒云能反复命中，适合接下来挑战毁灭者。"
    ])));
  list.push(card("brimstone-elemental","硫磺火元素","cal",2,"本路线先打极地之灵、渊海灾虫及两种机械 Boss。用暗影之魂、混乱精华和污痕核心在地狱熔炉制焦炭玩偶，到硫火之崖使用。",afterTwoMechs,twoMechFargo,lineup(
    cal("硫磺火矛","从硫磺火元素刷取此矛，拉开一点距离仍能维持近战输出。"),
    cal("地狱降临","硫磺火元素的随机枪械掉落。让旋转的枪身击中敌人装填，再右键发射会爆炸的能量球。"),
    cal("沸腾之火","从硫磺火元素的武器池取得，用硫火魔法攻击成群目标。"),
    cal("沉眠寻焰者","从硫磺火元素刷取，召出硫火搜寻者协助集火。"),
    cal("玫瑰石","从硫磺火元素刷取此通用饰品。保留盗贼武器和潜行套装，让随行元素补伤。")
  )));
  const mechMetal = (role) => vanilla("山铜套装（"+role+"头）",
    "若这是首只机械，矿物重做会开放山铜／秘银。用钴或钯金镐采矿，在困难模式砧制作本职头和衣裤。若这是第二种机械，可直接升精金／钛金；第三种则做神圣套。","Orichalcum_armor");
  const twinsRogue = cal("R-PLS：脉冲手雷","收集双子的 20 个视域之魂；破译小行星实验室原型图后，在困难模式砧用可疑镀层、神秘电路与秘银级锭合成。用范围爆炸清场。");
  const remote = fargo("遥控装置","永恒模式击败毁灭者取得。用它免疫避雷针，承受电击或激光后可进入充能状态。");
  const lens = fargo("融合晶状体","永恒模式击败双子魔眼取得。可用减益负载热键主动触发其增益，先在场外熟悉开关。");
  const plating = fargo("强化钢板","永恒模式击败机械骷髅王取得。放入饰品位提升防御，给下一场机械战增加容错。");
  list.push(card("destroyer","毁灭者","vanilla",2,secondMechGate,mechPre,mechFargo,lineup(
    daedalusSet.melee,
    vanilla("巨兽鲨","毁灭者掉力量之魂。用它与迷你鲨、非法枪械部件、鲨鱼鳍在困难模式砧合成，得到稳定的单体连射。","Megashark"),
    daedalusSet.magic,
    daedalusSet.summon,
    daedalusSet.rogue),{note:mechNote+"永恒模式另外掉落遥控装置。",overrides:{summon:{after:remote},rogue:{after:remote}}}));
  list.push(card("twins","双子魔眼","vanilla",2,firstMechGate,afterCryogen,mechFargo,lineup(
    mechMetal("近战"),
    cal("劲弩","留 10 个视域之魂，配 10 个秘银级锭和 15 个齿轮在秘银或山铜砧合成。持续发射会逐步放大箭矢；即使双子是首只机械，也能走这条合成路线。"),
    vanilla("彩虹魔杖","用双子的视域之魂，加上光明之魂、水晶碎块、独角兽角与妖精尘，在困难模式砧合成。可引导射弹追击目标。","Rainbow_Rod"),
    vanilla("爆炸烈焰手杖","首只机械 Boss 后，向酒馆老板用 15 枚护卫奖章购买二级哨兵。先通过一次撒旦军队，便能在普通战斗中放置；留视域之魂，神圣锭开放后再做魔眼法杖。","Flameburst_Cane"),
    twinsRogue),{note:mechNote+"永恒模式可取得融合晶状体。",overrides:{melee:{after:lens}}}));
  list.push(card("skeletron-prime","机械骷髅王","vanilla",2,thirdMechGate,afterTwoMechs,mechFargo,lineup(
    essences.melee,
    vanilla("火焰喷射器","以机械骷髅王掉落的恐惧之魂、非法枪械部件和铁／铅锭在困难模式砧制作。携带凝胶，利用穿透火焰清场。","Flamethrower"),
    essences.magic,
    fargo("术士精华","若本战补齐第三种机械，取 5 个神圣锭、召唤师徽章和旧召唤武器，在工匠作坊做精华增加仆从位。尚无神圣锭时沿用蜘蛛魔石。"),
    cal("命运之矛","每种机械魂各留 5 个。三机械齐后用腐脓标枪、7 个神圣锭和三种魂在困难模式砧升级；当前只有恐惧之魂时先保留。")
  ),{note:mechNote+"永恒模式额外掉落强化钢板，可直接装备。",overrides:{melee:{after:plating},magic:{after:plating},rogue:{after:plating}}}));
  list.push(card("lifelight","飘渺游光","fargo",3,midGate+"此处按三机械后推荐强度，白天在神圣之地使用水晶圣像。",threeMech,preEssence,lineup(
    fargo("附魔蕴生之剑","飘渺游光可掉落，作为下一次单体战的近战换装。"),
    fargo("曙光投射器","从飘渺游光的武器池刷取，留作远程对单输出。"),
    fargo("魔引凝晶","飘渺游光的随机法器掉落，取得后以魔法弹幕持续压制目标。"),
    fargo("爆炸妖精杖","从飘渺游光刷取，召唤爆炸妖精为下一场战斗增加持续伤害。"),
    cal("日影套装","游光的武器池只覆盖原版四职业。盗贼接着打灾厄之影，日食期间收集日影面纱，用面纱配神圣锭在困难模式砧做日影套，提升潜伏伤害。")
  )));
  list.push(card("calamitas-clone","灾厄之影","cal",3,midGate+"夜间挑战，先备好硫火战场的移动空间。",threeMech,preEssence,cloneGear));
  list.push(card("plantera","世纪之花","vanilla",3,midGate+"本路线先打灾厄之影；若先打花，可沿用上一卡的极地之灵武器。",flowerPre,preEssence,flowerAfter));
  list.push(card("leviathan-anahita","利维坦和阿娜希塔","cal",3,afterFlowerGate+"在海面找到并击杀「？？？」引出战斗。",flowerPre,postFlowerFargo,leviGear));
  const aureusGear = answer("cal","白金星舰",["星云鞭","极光烈焰","南极光羽","极光爆破","源野天光"],[
    "白金星舰随机掉落的近战连枷。借伸长的攻击距离准备神庙战。",
    "从白金星舰的远程武器掉落中取得，保持距离处理下一场目标。",
    "从白金星舰刷取法杖，用魔法弹幕补强对空火力。",
    "从白金星舰刷取召唤武器，在首领反复经过的位置增加输出。",
    "从白金星舰的盗贼武器掉落中取得，拉开距离再打下一轮投掷。"
  ]);
  list.push(card("astrum-aureus","白金星舰","cal",3,afterFlowerGate+"夜间在星辉瘟疫使用星辉碎块。",flowerPre,postFlowerFargo,aureusGear));
  list.push(card("golem","石巨人","vanilla",3,golemGate,golemPre,postFlowerFargo,hydro));
  list.push(card("plaguebringer-goliath","瘟疫使者歌莉娅","cal",4,lateGate+"去丛林使用瘟疫起动装置。",afterGolem,essences,plagueGear));
  list.push(card("empress-of-light","光之女皇","vanilla",4,lateGate+"夜间在地表神圣之地击杀七彩草蛉。此卡按夜战首杀准备。",afterGolem,essences,lineup(
    vanilla("星光","从光之女皇刷取，以连续的近战刺击攻击靠近的敌人。","Starlight"),
    vanilla("日暮","从光之女皇的随机武器掉落中取得。用木箭可发出成束的贯穿光矢，适合星神游龙等多节目标。","Eventide"),
    vanilla("夜光","从光之女皇刷取此法术，在走位中用多道追踪光束持续打击目标。","Nightglow"),
    vanilla("万花筒","夜间击败女皇即可从武器池刷到这根鞭子，标记目标让仆从集火。若目标是泰拉棱镜，需要整场伤害都在白天造成并于白天击杀。","Kaleidoscope"),
    vanilla("女皇之翼","击败光之女皇后可刷取翅膀，用快速上升调整投掷位置；继续穿盗贼套积蓄潜行。","Empress_Wings")
  )));
  list.push(card("duke-fishron","猪龙鱼公爵","vanilla",4,lateGate+"到地下发光蘑菇地捕松露虫，再用它作饵，在海洋钓出公爵。",afterGolem,essences,lineup(
    vanilla("猪鲨链球","击败公爵后可取得此连枷。近战时用链球和飞出的泡泡同时覆盖目标。","Flairon"),
    vanilla("海啸","击败公爵后从武器池刷取。一发多箭，能在下一场对体形较大的目标集中输出。","Tsunami"),
    vanilla("利刃台风","从公爵刷取这本法术书。反弹追踪的投射物能反复攻击移动目标。","Razorblade_Typhoon"),
    vanilla("暴风雨法杖","公爵的随机掉落。召唤鲨鱼龙卷风，让仆从在移动战中持续射击。","Tempest_Staff"),
    vanilla("猪龙鱼之翼","公爵可额外掉落这对翅膀。提升空中机动，保留盗贼潜行套装和主武器。","Fishron_Wings")
  )));
  list.push(card("ravager","毁灭魔像","cal",4,lateGate,afterGolem,essences,
    answer("cal","毁灭魔像",["斩首者","灭域者","血涌","地刺王法杖","碎颅飞盘"],[
      "从毁灭魔像的武器掉落中刷取，作为月前近战升级。",
      "从毁灭魔像的随机掉落取得，补充月前重火力。",
      "由毁灭魔像随机掉落，可作为月前法术升级。",
      "由毁灭魔像随机掉落，用召唤物增加持续伤害。",
      "从毁灭魔像刷取这把盗贼飞盘，走位中用投掷维持输出。"
    ])));
  const fragmentWeapons = lineup(
    vanilla("日耀喷发剑","击败邪教徒取得远古操纵机，再摧毁日耀柱取得碎片合成。剑身穿透，适合星神游龙。","Solar_Eruption"),
    vanilla("星旋机枪","击败邪教徒取得远古操纵机，再摧毁星旋柱用碎片制作。适合留作月前主枪。","Vortex_Beater"),
    vanilla("星云烈焰","取得远古操纵机后摧毁星云柱，用碎片制作。用投射物瞄准单个弱点。","Nebula_Blaze"),
    vanilla("星尘之龙法杖","取得远古操纵机后摧毁星尘柱，用碎片合成。反复召唤可消耗更多仆从位延长龙身。","Stardust_Dragon_Staff"),
    cal("毁灭之星","击败邪教徒取得远古操纵机。到天界柱区域刷特殊敌怪集齐 18 份冥思溶剂后制作，保留最后一柱即可在月亮领主前换上这枚盗贼炸弹。")
  );
  list.push(card("lunatic-cultist","拜月教邪教徒","vanilla",4,lateGate+"已击败瘟疫使者歌莉娅；按职业取得瘟疫武器后在地牢入口开战。",plaguePre,essences,fragmentWeapons));
  list.push(card("astrum-deus","星神游龙","cal",4,lateGate+"已击败瘟疫使者歌莉娅和邪教徒。保留最后一座天界柱，夜间用擎星者的泰坦之心激活星辉信标。",plaguePre,essences,lunarGear));
  const moonArmor = (name,fragment,page) => vanilla(name,"击败月亮领主后用夜明矿在远古操纵机炼锭，配"+fragment+"制作本职套装。一次首杀材料不足时可重打四柱与月亮领主。",page);
  list.push(card("moon-lord","月亮领主","vanilla",4,lateGate+"本路线先打星神游龙，再摧毁剩余天界柱；夜明锭及月后护甲留在胜利后制作。",lunarPre,essences,lineup(
    moonArmor("耀斑盔甲","日耀碎片","Solar_Flare_armor"),
    moonArmor("星旋盔甲","星旋碎片","Vortex_armor"),
    moonArmor("星云盔甲","星云碎片","Nebula_armor"),
    moonArmor("星尘盔甲","星尘碎片","Stardust_armor"),
    cal("皇天套装","月亮领主后取夜明锭，配星神游龙的冥思溶剂在远古操纵机制作。用专属盗贼套支撑月后潜行输出。")
  ),{note:"永恒模式下月亮领主按阶段切换职业弱点。纯职业在对应阶段及全职业时段输出；联动 DLC 的盗贼可在日耀阶段攻击。"}));
  list.find(boss => boss.id === "moon-lord").sources.push(
    {label:"Fargo 月亮领主机制",url:dlcWiki("Moon_Lord")},
    {label:"DLC 日耀阶段与盗贼",url:dlcWiki("DLC%3A1.2")}
  );
  window.BOSS_HARD = list;
})();
