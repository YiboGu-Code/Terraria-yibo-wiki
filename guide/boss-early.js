// Each column follows the five class tabs in the guide.
(() => {
  const roles = ['melee', 'ranged', 'magic', 'summon', 'rogue'];
  const roleNames = ['近战', '远程', '魔法', '召唤', '盗贼'];
  const cal = page => 'https://calamity.huijiwiki.com/wiki/' + encodeURIComponent(page);
  const fargo = page => 'https://fargosmods.wiki.gg/zh/wiki/' + encodeURIComponent(page);
  const dlcWiki = page => 'https://fargosmods.wiki.gg/wiki/' + page;
  const vanilla = page => 'https://terraria.wiki.gg/zh/wiki/' + encodeURIComponent(page);
  const item = (name, how, url) => ({name, how, url});
  const source = (label, url) => ({label, url});
  const each = fn => roles.map((role, i) => fn(i, role));
  const uniform = entry => each(() => entry);
  const plate = '铁砧或铅砧';
  const altar = '恶魔祭坛或猩红祭坛';
  function dropTable(boss, names, tips, wiki = cal) {
    return names.map((name, i) => item(name, boss + '的随机掉落。' + tips[i], wiki(boss)));
  }
  function crafted(name, ingredients, station, tip, wiki = cal) {
    return item(name, ingredients + '，在' + station + '制作。' + tip, wiki(name));
  }
  const wulfrum = ['钨钢螺丝刀', '钨钢火铳', '钨钢义肢', '钨钢控制器', '钨钢飞刀'].map((name, i) =>
    crafted(name, '在地表击败钨钢机械收集钨钢金属废料', plate, [
      '近身刺击有机会取得螺丝，右键抛出后可再用螺丝刀击飞。', '多留一组废料作弹药。', '主攻击耗魔，交战间隙可恢复魔力。',
      '先部署钨钢无人机，再保持移动。', '搭配盗贼护甲，蓄足潜行后再出手。'
    ][i]));
  const pack = crafted('钨钢杂技背包', '用钨钢金属废料、能源核心和链条', plate, '用钩爪在平台间摆荡，绕开冲刺。');
  const starterArmor = [
    pack,
    crafted('雪境暴徒套装', '在雪原采针叶木，地下雪原刷小雪怪皮毛，另备丝绸', plate, '三件配齐，作为早期远程套。'),
    pack,
    crafted('钨钢套装', '在钨钢增幅器附近击败被充能的机械，收集能源核心和钨钢金属废料', plate, '三件配齐后使用动力装甲。'),
    crafted('沙漠巡游者套装', '在沙漠刷风暴蚁狮收集风暴之颚，用蛛网织丝绸', '织布机', '全套解锁潜行攻击。')
  ];
  const firstEnchants = [
    crafted('仙人掌魔石', '收齐仙人掌盔甲、幌菊、绿洲钓出的偏口鱼和地下沙漠宝箱的沙漠的秘密', altar, '仙人掌尖刺补近身清怪。', fargo),
    crafted('针叶木魔石', '备齐针叶木盔甲、寒颤棘、李子和 300 个雪球', altar, '攻击带出的雪球齐射可补伤害。', fargo),
    crafted('铜魔石', '用铜盔甲、铜短剑、火花魔棒和地下沙漠宝箱中的雷霆法杖', altar, '连锁闪电能同时打到附近杂兵。', fargo),
    crafted('化石魔石', '提炼沙漠化石制作化石盔甲、120 把骨投刀，另备琥珀法杖和颌骨剑', altar, '冷却完毕时可以抵挡一次致命伤。', fargo),
    crafted('红木魔石', '用红木盔甲、月光草、菠萝和抓钩', altar, '用强化的抓钩换位，留出积攒潜行的时间。', fargo)
  ];
  const jungle = crafted('丛林魔石', '在地下丛林收齐丛林盔甲、荆棘旋刃、常春藤鞭与丛林玫瑰', altar, '额外机动能力适合躲避连续冲刺。', fargo);
  const troy = dropTable('特洛伊松鼠',
    ['树剑', '安装好的橡实枪', '雪球效应', '神风松鼠杖', '松鼠钩'],
    ['优先拿近战主手。', '用来替换入门枪械。', '作为法术主手。', '优先补一把召唤主手。', '用抓钩快速换位。'], fargo);
  troy[4] = item('松鼠钩', '特洛伊松鼠首次击败时掉落。先改善落点和位移，继续用盗贼武器积攒潜行。', fargo('特洛伊松鼠'));
  const firstFargo = each(i => [firstEnchants[i]]);
  // 特洛伊松鼠的掉落只在紧邻它的几场战斗里还算平级；再往后就换成同期可做的魔石。
  const troyFargo = each(i => [troy[i], firstEnchants[i]]);
  const meteor = crafted('流星魔石', '首杀世界吞噬怪或克苏鲁之脑后等陨石坠落，采陨石炼锭做流星盔甲与太空枪，另备魔光护符和星力手环', altar, '命中会引来流星，适合边横移边输出。', fargo);
  const evilFargo = each(i => [i === 2 ? meteor : jungle, firstEnchants[i]]);
  const tungsten = crafted('钨魔石', '哥布林入侵后攒钨锭做全套钨盔甲，另备钨宽剑、标尺，向旅商买武士刀', altar, '命中触发冲击波，近战与鞭击都能受益。', fargo);
  const beeEnchant = crafted('蜜蜂魔石', '若已在专家或更高难度击败蜂王，收齐蜂巢背包、蜜蜂枪、蜜蜂盔甲和任务鱼蜂蜜鱼', altar, '提供短距离飞行，经过开花处可引出蜂群。', fargo);
  // 蜂王以后：本职魔石已经换代，不再把松鼠的开局武器当作备选。
  const midFargo = each(i => [i === 0 ? tungsten : jungle, i === 3 ? beeEnchant : firstEnchants[i]]);
  const desertWeapons = dropTable('荒漠灾虫',
    ['撒哈拉双刃', '巴淋内德', '流沙权杖', '海蛇尾召唤杖', '沙漠之灾'],
    ['换成双刃打移动目标。', '备足箭矢，用作下一场的主弓。', '用流沙覆盖首领移动路线。', '把海蛇加入随从阵容。', '用潜行攻击打下一场。']);
  const victideHeads = ['胜潮贝盔', '胜潮瑚巾', '胜潮隐帽', '胜潮面罩', '胜潮蟹盔'];
  const victide = each(i => item('胜潮套装 · ' + victideHeads[i],
    '击败荒漠灾虫取珍珠碎片。到海边收集珊瑚、贝壳和海星，在熔炉炼海洋残渣，再到' + plate + '做胸甲、护胫与' + roleNames[i] + '头。', cal('胜潮套装')));
  const crab = dropTable('菌生蟹',
    ['真菌爪', '真菌枪', '菌杖', '蓬松蘑菇', '真菌回旋爪'],
    ['用爪打近身目标。', '适合边横移边输出。', '用孢子覆盖前方。', '换上蘑菇随从，走位时仍能输出。', '用回旋路径多次穿过目标。']);
  const eye = [
    item('泪刃', '克苏鲁之眼概率掉落；优先替换早期短兵器。', cal('泪刃')),
    item('剧毒烈弓', '首杀解锁第一阶段酸雨。在硫磺海采酸蚀木，事件期间刷硫磺鳞片，回铁砧或铅砧制作。优先把木箭变成带毒箭矢。', cal('剧毒烈弓')),
    item('酸液枪', '首杀解锁第一阶段酸雨。在硫磺海采酸蚀木，事件期间刷硫磺鳞片，回铁砧或铅砧制作这把魔法枪。', cal('酸液枪')),
    item('死亡凝视法杖', '克苏鲁之眼概率掉落。眼球随从会留在人物头顶，向附近敌人自动发射激光。', cal('死亡凝视法杖')),
    item('硫磺套装', '首杀解锁第一阶段酸雨。去硫磺海采酸蚀木，在事件里刷硫磺鳞片，回铁砧或铅砧做三件，保留潜行。', cal('硫磺套装'))
  ];
  function hellstoneAfter(evilBoss) {
    const steps = evilBoss === '世界吞噬怪' ? '用魔矿锭与暗影鳞片做梦魇镐' : '用猩红矿锭与组织样本做死亡使者镐';
    const metal = steps + '，去地狱挖狱石，在地狱熔炉加黑曜石炼锭。';
    return [
      item('火山', metal + '在铁砧或铅砧做火山，优先提升近身爆发。', vanilla('火山')),
      item('熔火之怒', metal + '在铁砧或铅砧做弓，后续打邪恶阵营首领可以边移动边射。', vanilla('熔火之怒')),
      item('太空枪', '首杀使陨石有机会坠落。等提示后挖陨石、熔成陨石锭，在铁砧或铅砧打造太空枪；等待期间继续用菌杖。', vanilla('太空枪')),
      item('烬英法杖', metal + '加灰烬木和火焰花，在铁砧或铅砧做法杖，换上新的随从。', cal('烬英法杖')),
      item('地狱飞剑', metal + '加灰烬木，在铁砧或铅砧制作，作为下一场的投掷主手。', cal('地狱飞剑'))
    ];
  }
  const skyHeads = ['天蓝战盔', '天蓝兜帽', '天蓝帽', '天蓝头盔', '天蓝头套'];
  const sky = each(i => item('天蓝套装 · ' + skyHeads[i],
    '本世界首杀腐巢意志或血肉宿主后，浮空岛天蓝矿充能。用梦魇镐或死亡使者镐开采，熔炉炼锭，配鸟妖羽毛在铁砧或铅砧做' + skyHeads[i] + '、胸甲和护胫。', cal('天蓝套装')));
  const skyWeapons = [
    crafted('金羽', '击败腐巢意志或血肉宿主后挖浮空岛天蓝矿，熔炉炼天蓝锭', plate, '用长柄武器保持身位。'),
    crafted('烈风', '用腐巢意志或血肉宿主战后解锁的天蓝矿熔炼天蓝锭', plate, '备足箭矢，边跑边射。'),
    crafted('信风', '用腐巢意志或血肉宿主战后解锁的天蓝矿熔炼天蓝锭', '书架', '若还没取得书架，先沿用菌杖。'),
    item('烬英法杖', '用梦魇镐或死亡使者镐挖狱石，在地狱熔炉和黑曜石炼锭。加灰烬木、火焰花，在铁砧或铅砧制作。', cal('烬英法杖')),
    crafted('羽刃', '用腐巢意志或血肉宿主战后解锁的天蓝矿熔炼天蓝锭', plate, '可搭配盗贼天蓝头套打潜行攻击。')
  ];
  const coffin = dropTable('咒缚灵棺',
    ['西西弗斯的笞刑', '灵魂长弓', '鎏金权杖', '奥西里斯之沃壤', '诅咒十字章'],
    ['优先换近战武器。', '适合保持距离拉弓。', '优先换施法主手。', '先升级鞭子，再和随从搭配。', ''], fargo);
  coffin[4] = item('地狱飞剑', '盗贼可跳过重刷灵棺武器，用邪恶镐挖狱石，加黑曜石炼锭，再配灰烬木在铁砧或铅砧合成飞剑。这件升级沿用已解锁的狱石路线。', cal('地狱飞剑'));
  const bee = dropTable('蜂王', ['养蜂人', '蜂膝弓', '蜜蜂枪', '黄蜂法杖', '蜂窝'],
    ['飞蜂能追击杂兵。', '备木箭触发蜂群。', '追踪蜜蜂适合移动施法。', '', '受击触发蜂群，继续保留盗贼主手与职业套装。'], vanilla);
  bee[3] = item('黄蜂法杖', '蜂王给蜂蜡。到铁砧或铅砧做出法杖，优先换成能远程射击的随从。', vanilla('黄蜂法杖'));
  const abyss = ['河豚链球', '射水鱼', '黑尿鱼', '鲱鱼法杖', '狮子鱼'].map((name, i) => item(name,
    '击败骷髅王后，备好水下呼吸装备，去深渊第二层开启远古宝藏箱找' + name + '。' +
    ['链球可以在身前持续控场。', '优先换成可远距离持续射击的主枪。', '先升级能远距离输出的魔法武器。', '用鲱鱼群追击移动敌人。', '让狮子鱼附着目标，走位时仍有输出。'][i], cal(name)));
  const deer = dropTable('独眼巨鹿', ['露西斧', '气喇叭', '天候棒', '眼球激光塔', '眼骨'],
    ['兼作近战武器和工具。', '备普通火枪子弹，枪会把子弹变成不同伤害的射弹。', '用魔法天气打移动目标。', '哨兵与现有随从能同时在场。', '召出的切斯特可随身存取物品。继续保留盗贼主手。'], vanilla);
  const boots = item('和风靴', '收集戴薇安能量，再备泰拉闪耀靴、绿马蹄气球、欧洛斯之袜，在工匠作坊升级。盗贼可保留潜行护甲，同时改善位移。', fargo('和风靴'));
  const deviant = each(i => i === 4 ? boots : item('猫猫睡衣套装', '击败戴薇安收集戴薇安能量，用丝绸在织布机做三件。材料不足可重打。整套支持擦弹，适合愿意贴近弹幕练习的' + roleNames[i] + '玩家。', fargo('猫猫睡衣套装')));
  const gelHeads = ['斯塔提斯头盔', '斯塔提斯头饰', '斯塔提斯帽子', '斯塔提斯兜帽', '斯塔提斯面具'];
  const gelArmor = each(i => item('斯塔提斯套装 · ' + gelHeads[i], '打史莱姆之神收集纯净凝胶，在邪恶生物群系刷枯萎史莱姆取枯萎凝胶，用史莱姆王的固化机制作' + gelHeads[i] + '、盔甲和护胫。全套强化' + roleNames[i] + '并提供二段跳。', cal('斯塔提斯套装')));
  const slime = [
    item('凝胶波刃', '打史莱姆之神取纯净凝胶，再收集枯萎凝胶，在固化机制作。剑气适合在地狱跑道上边退边打。', cal('凝胶波刃')),
    item('过载凝胶发射器', '史莱姆之神概率掉落。把凝胶作为弹药，换成下一战的远程主手。', cal('过载凝胶发射器')),
    item('深渊之书', '史莱姆之神概率掉落。优先用作跨距离输出的法术。', cal('深渊之书')),
    gelArmor[3],
    item('凝胶飞镖', '收集史莱姆之神的纯净凝胶与邪恶生物群系的枯萎凝胶，在固化机制作。用潜行攻击对付血肉墙。', cal('凝胶飞镖'))
  ];
  const wall = each(i => item(['战士徽章', '游侠徽章', '巫士徽章', '召唤师徽章', '盗贼徽章'][i],
    '血肉墙的徽章池随机给出职业徽章。优先装备' + roleNames[i] + '对应的一枚，提升该类伤害；首杀没拿到可重打。', cal('血肉墙')));
  const king = uniform(item('王冠宝石', '灾厄为史莱姆王添加的概率掉落饰品。需要提高早期回复能力时优先拿，保留现有职业武器。', cal('王冠宝石')));
  const baseGear = each(i => [wulfrum[i], starterArmor[i]]);
  const desertGear = each(i => [desertWeapons[i], victide[i]]);
  const crabGear = each(i => [crab[i], victide[i]]);
  const skyGear = each(i => [skyWeapons[i], sky[i]]);
  const abyssGear = each(i => [abyss[i], sky[i]]);
  const wallGear = each(i => [i === 3 ? abyss[i] : slime[i], gelArmor[i]]);
  const necro = crafted('死灵魔石', '骷髅王后进地牢收集骨头和蛛网，制作死灵盔甲和脊柱骨鞭，另备白骨魔棒、静物画', altar, 'Boss 掉出的骨堆可触发友方地牢守卫。', fargo);
  const lateFargo = each(i => [necro, i === 3 ? beeEnchant : jungle]);
  const heart = item('闪烁崇心', '可选永恒模式支线。击败戴薇安必掉，擦过弹幕能逐渐提高伤害，受击会清空加成。', fargo('闪烁崇心'));
  const wallFargo = each(i => [necro, heart, i === 3 ? beeEnchant : jungle]);
  const dlcItems = {
    wulfrum: item('钨钢魔石', '另装 Fargo’s Souls DLC 后，备齐钨钢套装、钨钢控制器、钨钢探测仪，以及实验室的 5 枚嘉登能源电池，在恶魔祭坛或猩红祭坛制作。', dlcWiki('Wulfrum_Enchantment')),
    victide: item('胜潮魔石', '需联动 DLC。灾虫后再击败沉沦之海的巨像蛤，向海王买夹贝。备好胜潮三件套、海胆链枷和渊海海胆掉落的深渊海胆蛰，在恶魔祭坛或猩红祭坛合成。', dlcWiki('Victide_Enchantment')),
    statigel: item('斯塔提斯魔石', '另装 Fargo’s Souls DLC 并击败史莱姆之神。备齐斯塔提斯套装、忍者之刃、过载凝胶发射器和凝胶飞镖，在恶魔祭坛或猩红祭坛制作。', dlcWiki('Statigel_Enchantment'))
  };
  const starterGate = '可作为首领初战。按地表、沙漠、雪原与地下探索能取得的装备备战。';
  const earlyGate = '按已击败荒漠灾虫和特洛伊松鼠准备。尚未挑战时，可先用钨钢武器和开荒魔石。';
  const evilGate = '这条路线先打荒漠灾虫、特洛伊松鼠和菌生蟹，再挑战所在世界的邪恶首领。';
  const skyGate = '按已经击败本世界邪恶首领，以及腐巢意志或血肉宿主准备。特洛伊松鼠武器须先击败该可选首领。';
  const dungeonGate = '按已击败骷髅王、已探索深渊第二层准备；天蓝套还需先击败腐巢意志或血肉宿主。特洛伊松鼠掉落属于可选支线。';
  function card(id, name, stage, group, gate, calGear, fargoGear, upgrades, crossMod, pages = []) {
    const bossUrl = group === 'fargo' ? fargo(id === 'deviantt' ? '戴薇安（Boss）' : name) : cal(name);
    const classes = Object.fromEntries(roles.map((role, i) => [role, {
      cal: calGear[i], fargo: fargoGear[i], after: upgrades[i]
    }]));
    const optional = dlcItems[crossMod];
    return {
      id, name, stage, group, gate, classes,
      sources: [source(name + ' · 首领与掉落', bossUrl), ...pages,
        source('联动配方 · ' + optional.name, optional.url)],
      dlc: {note: '装有 Fargo’s Souls DLC 时可额外制作' + optional.name + '。',
        classes: Object.fromEntries(roles.map((role, i) => [role, {fargo: [optional, ...fargoGear[i]]}]))}
    };
  }
  window.BOSS_EARLY = [
    card('trojan-squirrel', '特洛伊松鼠', 0, 'fargo', starterGate + '使用松鼠盾徽召唤。', baseGear, firstFargo, troy, 'wulfrum'),
    card('king-slime', '史莱姆王', 0, 'vanilla', starterGate + '做史莱姆王冠可主动挑战。', baseGear, firstFargo, king, 'wulfrum'),
    card('desert-scourge', '荒漠灾虫', 0, 'cal', starterGate + '在沙漠使用荒漠吊坠。', baseGear, firstFargo, desertWeapons, 'wulfrum'),
    card('eye-of-cthulhu', '克苏鲁之眼', 1, 'vanilla', earlyGate + '在夜晚挑战。', desertGear, troyFargo, eye, 'victide'),
    card('crabulon', '菌生蟹', 1, 'cal', earlyGate + '前往发光蘑菇群落。', desertGear, troyFargo, crab, 'victide'),
    card('eater-of-worlds', '世界吞噬怪', 1, 'vanilla', evilGate + '本卡走腐化线。', crabGear, evilFargo, hellstoneAfter('世界吞噬怪'), 'victide'),
    card('brain-of-cthulhu', '克苏鲁之脑', 1, 'vanilla', evilGate + '本卡走猩红线。', crabGear, evilFargo, hellstoneAfter('克苏鲁之脑'), 'victide'),
    card('hive-mind', '腐巢意志', 1, 'cal', evilGate + '本卡按已击败世界吞噬怪的腐化线准备。', crabGear, evilFargo, sky, 'victide'),
    card('perforators', '血肉宿主', 1, 'cal', evilGate + '本卡按已击败克苏鲁之脑的猩红线准备。', crabGear, evilFargo, sky, 'victide'),
    card('cursed-coffin', '咒缚灵棺', 1, 'fargo', evilGate + '按已有邪恶镐准备。在沙漠金字塔的灵棺密室使用灵魂瓮。', crabGear, evilFargo, coffin, 'victide'),
    card('queen-bee', '蜂王', 1, 'vanilla', skyGate + '前往地下丛林蜂巢。', skyGear, midFargo, bee, 'victide'),
    card('skeletron', '骷髅王', 1, 'vanilla', skyGate + '夜晚到地牢入口对话。', skyGear, midFargo, abyss, 'victide',
      [source('深渊宝藏与探索条件', cal('指南/探索深渊'))]),
    card('deerclops', '独眼巨鹿', 1, 'vanilla', skyGate + '雪原支线可独立安排。', skyGear, lateFargo, deer, 'victide'),
    card('deviantt', '戴薇安', 1, 'fargo', dungeonGate + '使用戴薇安的诅咒挑战。', abyssGear, lateFargo, deviant, 'victide'),
    card('slime-god', '史莱姆之神', 1, 'cal', dungeonGate + '战后合成路线还需史莱姆王掉落的固化机。', abyssGear, lateFargo, slime, 'victide'),
    card('wall-of-flesh', '血肉墙', 1, 'vanilla', dungeonGate + '另按已击败史莱姆之神、已取得固化机准备。', wallGear, wallFargo, wall, 'statigel')
  ];
})();
