(() => {
  const roles = ['melee', 'ranged', 'magic', 'summon', 'rogue'];
  const titles = ['近战', '远程', '魔法', '召唤', '盗贼'];
  const byRole = fn => Object.fromEntries(roles.map((role, i) => [role, fn(i)]));
  const item = (name, how) => ({ name, how });
  const same = value => roles.map(() => value);
  const cal = page => ({ label: '灾厄 · ' + page, url: 'https://calamity.huijiwiki.com/wiki/' + page });
  const fargo = (label, page) => ({ label: 'Fargo · ' + label, url: 'https://fargosmods.wiki.gg/wiki/' + page });
  const balance = { label: 'DLC 作者 · 联动进度与配方', url: 'https://steamcommunity.com/sharedfiles/filedetails/changelog/3044249615?p=4' };
  const essencesSource = { label: 'Fargo · 职业精华', url: 'https://fargosmods.wiki.gg/zh/wiki/Essence_Accessories' };
  const pillarSource = { label: 'Fargo · 四柱魔石配方', url: 'https://fargosmods.wiki.gg/zh/wiki/配方/远古操纵机' };
  const cosmosSource = fargo('宇宙之力', 'Force_of_Cosmos');
  const universeSource = fargo('寰宇之魂', 'Soul_of_the_Universe');
  const outlawSource = fargo('盗贼精华', 'Outlaw%27s_Essence');
  const vagabondSource = fargo('流浪者之魂及联动寰宇配方', 'Vagabond%27s_Soul');

  const moonWeapons = [
    item('星体击碎者', '在远古操纵机用堕落圣骑士之锤、5 夜明锭、5 日耀碎片和 2 灾劫核心合成。投锤可以一边后撤一边攻击。'),
    item('玛瑙链炮', '在秘银砧或山铜砧用玛瑙爆破枪、链式机枪和 5 夜明锭合成。链式机枪来自霜月的圣诞坦克，另备子弹。'),
    item('聚核射线', '在秘银砧或山铜砧用光合射线、5 星云碎片、5 夜明锭和 5 生命合金合成。适合瞄准同一目标持续施法。'),
    item('战术瘟疫引擎', '在秘银砧或山铜砧用黑鹰遥控器、燃料电池组和 5 夜明锭合成。携带子弹，让召唤的无人机持续开火。'),
    item('月明苦无', '在远古操纵机用 5 夜明锭合成。穿有潜行条的盗贼护甲，躲避时停手积攒下一次潜袭。')
  ];
  const relic = item('聚魂圣物', '亵渎守卫中的圣晶守卫有概率掉落。把圣物放在快捷栏，安全时引导水晶，在光环内等它碎裂即可回血；引导时会降低防御和仆从伤害。');
  const guardianDrops = same(relic);
  const dropSet = (boss, items) => items.map(([name, purpose]) => item(name, boss + '的职业武器掉落之一。首杀未出可重打。' + purpose));
  const providenceDrops = dropSet('亵渎天神', [
    ['圣火之刃', '靠近时用蓄力挥击留下圣火，再以蓄力斩击中圣火，向光标打出爆炎。'],
    ['极乐升天炮', '准备火箭，用爆炸攻击大型目标。'],
    ['净化激光炮', '把连续光束集中在幽花本体，走位时仍能追瞄。'],
    ['耀目穿刺者杖', '先召出圣剑，再用鞭子指示它们集中攻击同一目标。'],
    ['熔岩切碎者', '用回旋投掷覆盖目标的移动路线，躲开时再积攒潜行。']
  ]);
  const ghostDrops = dropSet('噬魂幽花', [
    ['女妖之爪', '挥出的多道穿透刃适合攻击神明吞噬者相邻的体节。'],
    ['鬼火弓', '备箭持续射击，弓还会放出鬼火。'],
    ['鬼之形', '用法术在保持距离的同时攻击，把饰品位留给魔力与走位。'],
    ['幽花之主', '幽花仆从会发射追踪弹，适合专心闪避长距离冲刺。'],
    ['狱卒之镰', '潜袭会放出追踪亡魂，适合把停手走位转成下一轮伤害。']
  ]);
  const devourerDrops = dropSet('神明吞噬者', [
    ['永噬之颚', '拉开距离时仍可用近战投射物维持输出。'],
    ['湮灭之弦', '将原先的鬼火弓换为这把弓，保留箭袋与箭类弹药。'],
    ['终灭裂隙权杖', '提升下一阶段的法术输出，保留施法距离。'],
    ['虚空吞噬者傀具', '重新召出吞噬者仆从，在长时间飞行的战斗中持续攻击。'],
    ['破界飞盘', '优先换上这件远攻盗贼武器，并留作 DLC 流浪者之魂的组件。']
  ]);
  const yharonDrops = dropSet('犽戎', [
    ['焚灭天惩', '换作终局战的近战主武器，留出空间避开目标本体。'],
    ['巨龙之息', '备足凝胶，从弓切换到喷火器，在目标掠过时持续扫射。'],
    ['星火凤凰雨', '以魔法覆盖目标的移动区域，为下一轮走位留出时间。'],
    ['巨龙七星灯', '召出龙仆从，让它在长距离走位时继续追击。'],
    ['终曲黎明', '以远程投掷和潜袭应对会迅速换位的终局目标。']
  ]);
  const supremeDrops = dropSet('至尊女巫，灾厄', [
    ['恣睢', '用这把近战武器继续挑战星流巨械或进行毕业刷取。'],
    ['诘责', '优先拿这把远程武器，强化对单个高生命目标的持续攻击。'],
    ['异端', '换作魔法主手，之后还可作为更高阶法器的合成材料。'],
    ['永劫', '召唤新的仆从，用鞭标把火力集中到指定目标。'],
    ['牺牲', '可继续沿用潜行护甲，强化终局潜袭循环。']
  ]);
  const exoDrops = [
    item('光子撕裂者', '将阿瑞斯留到最后击败以解锁其掉落。用伸缩的能量锯持续接触目标，可在近战武器的攻击距离外开始蓄势。'),
    item('煌晖御流炮', '将阿尔忒弥斯与阿波罗这组双子留到最后击败以解锁其掉落。追踪火力适合随后应付快速换位的目标。'),
    item('耀界之光', '战后用星流棱晶等材料造嘉登熔炉，再用星流棱晶、圣金源锭等合成奇迹物质。把它与聚核射线、终结裂空戟、幻象之怒、影流法杖合成多段光束法器。'),
    item('阿瑞斯外骨骼', '将阿瑞斯留到最后击败以解锁其掉落。为机械臂分配仆从栏位，按目标大小配置火力。'),
    item('微元劫裂者', '将阿尔忒弥斯与阿波罗这组双子留到最后击败以解锁其掉落。潜袭可引出大量追加标枪。')
  ];

  const essences = [
    item('野蛮人精华', '在工匠作坊用战士徽章、5 神圣锭和配方中的近战武器合成，提高近战攻速与伤害。'),
    item('神射手精华', '在工匠作坊用游侠徽章、5 神圣锭和配方中的枪弓合成，提高弹速和远程伤害。'),
    item('学徒精华', '在工匠作坊用巫士徽章、5 神圣锭和配方中的法器合成，增加最大魔力与魔法伤害。'),
    item('术士精华', '在工匠作坊用召唤师徽章、5 神圣锭和配方中的召唤武器合成，增加仆从栏位与鞭子范围。'),
    item('忍者魔石', '击杀史莱姆王集齐忍者套装，带上稽古衣、手里剑和投刀，到恶魔或猩红祭坛合成。移动较慢时弹速会上升，弹速又能提高这次投掷的暴击率。')
  ];
  const outlaw = item('盗贼精华（Outlaw’s Essence）', 'DLC 工匠作坊配方。用盗贼徽章、5 神圣锭和配方中的早期投掷武器合成，提高盗贼伤害、弹速和暴击。');
  const pillarAccessories = [
    item('耀斑魔石', '在远古操纵机用耀斑套装、日耀喷发剑、破晓之光和月亮领主掉落的狂星之怒合成。持续攻击蓄力，停手时释放日耀爆发。'),
    item('星旋魔石', '用星旋套装、星旋机枪、幻影弓与月亮领主掉落的太空海豚机枪在远古操纵机合成。远距离命中可追加穿透激光。'),
    item('星云魔石', '用星云套装、星云奥秘、星云烈焰和月亮领主掉落的月耀在远古操纵机合成。留存这枚魔石，之后可合入宇宙之力。'),
    item('星尘魔石', '用星尘套装、星尘细胞法杖、星尘之龙法杖和月亮领主掉落的七彩水晶法杖在远古操纵机合成。装备后会有星尘守卫随行。'),
    essences[4]
  ];
  const dlcAccessories = [...pillarAccessories.slice(0, 4), outlaw];
  const cosmos = item('宇宙之力', '先击败宇宙英灵，凑齐流星、巫师、耀斑、星旋、星云、星尘六种魔石，再用 5 波江水晶在宇宙坩埚合成。停手释放环绕卫星，拾取强化球。');
  const dlcCosmos = item('宇宙之力', '击败神明吞噬者与宇宙英灵，留存宇宙锭和 5 波江水晶，补齐流星、巫师及四柱魔石，在宇宙坩埚按联动配方合成。');
  // 月后到神吞之间，四柱魔石配本职职业之魂；宇宙之力要等宇宙英灵的波江水晶，不能提前列入战前。
  // 职业之魂在月亮领主后即可合成：只吃本职精华、职业饰品与花后／公爵武器，不需要憎恶能量。
  const soulStation = '在宇宙坩埚合成。宇宙坩埚由多功能中心、元素组装台、金浸染缸、困难模式熔炉与砧、书架、水晶球、自动锤炼机等工作站合制，月亮领主后即可备齐。';
  const classSouls = [
    item('狂战士之魂', '备野蛮人精华、毒刺项链、悠悠球袋、烈火手套、狂战士手套、天界贝壳、致胜炮、冰雪镰刀、滴滴怪致残者、腐化者之戟、克拉肯球、猪鲨链球、天龙之怒、北极，以及天顶剑。' + soulStation + '整合近战增伤、攻速与击退，是月后到犽戎之间的本职主饰品。'),
    item('神枪手之魂', '备神射手精华、熔火箭袋、潜行者箭袋、侦察镜、飞镖手枪、巨兽鲨、脉冲弓、钉枪、食人鱼枪、狙击步枪、海啸、尖桩发射器、精灵熔枪、外星霰弹枪与喜庆弹射器Mk2。' + soulStation + '整合远程增伤、弹速与弹药节约。'),
    item('大巫师之魂', '备学徒精华、魔力斗篷、磁花、奥术花、天界手铐、天界徽章、蛇发女妖头、血荆棘、磁球、彩虹枪、双足翼龙怒气、星星吉他、利刃台风与激光机枪。' + soulStation + '整合魔力续航与魔法增伤。'),
    item('咒术师之魂', '备术士精华、武僧腰带、侍卫护盾、女猎人圆盾、学徒围巾、矮人项链、甲虫莎草纸、刃杖、魔眼法杖、致命球法杖、沙漠虎杖、寒霜九头蛇法杖与暴风雨法杖。' + soulStation + '整合仆从栏、鞭子范围与召唤增伤。'),
    item('忍者魔石', '击杀史莱姆王集齐忍者套装，带上稽古衣、100 手里剑和 100 投刀，到恶魔或猩红祭坛合成。移动较慢时弹速上升，弹速又提高这次投掷的暴击率。没有联动 DLC 时，它一路用到宇宙之力做成为止。')
  ];
  // 宇宙之力已经把四柱魔石整合进一格，第二格给本职精华（盗贼给忍者魔石），不再重复列四柱魔石。
  const cosmosWithSoul = essences.map(essence => [cosmos, essence]);
  const dlcCosmosWithSoul = essences.map((essence, i) => [dlcCosmos, i === 4 ? outlaw : essence]);
  const soulAccessories = pillarAccessories.map((entry, i) => i === 4 ? entry : [entry, classSouls[i]]);
  const dlcSoulAccessories = dlcAccessories.map((entry, i) => i === 4 ? entry : [entry, classSouls[i]]);
  const elements = item('元素之力', '亵渎天神后取 4 神圣晶石，配天蓝、代达罗斯、掠夺者和渊泉四种魔石，在宇宙坩埚合成。可按战况切换形态。');
  const universe = item('寰宇之魂', '将狂战士之魂、神枪手之魂、巫师之魂、召唤之魂与 10 个憎恶能量在宇宙坩埚合成，把四种职业魂的效果合进同一格。');
  const dlcUniverse = item('寰宇之魂', '在宇宙坩埚用四种原版职业对应的职业之魂、流浪者之魂、10 憎恶能量，以及星流巨械的 5 星流棱晶、至尊女巫的 5 湮灭余烬合成。');
  const vagabond = item('流浪者之魂', '用 10 憎恶能量、盗贼精华、日蚀魔镜、纳米技术，以及破界飞盘等指定盗贼武器，在宇宙坩埚合成。整合饰品效果并提高盗贼伤害。');
  const abomWand = item('憎恶手杖', '永恒模式下憎恶必掉。装备后可在致命一击时保留 1 点生命，为终局战提供一次恢复机会。');
  const mutantEye = item('突变之眼', '在永恒模式击败突变体后直接取得。装备后用炸弹键消除多数敌方弹幕。再刷永恒能量可继续做联动魔影锭与永恒之魂。');

  const earlyArmor = [null, null, null, null, item('皇天套装', '向星神游龙收集 45 冥思溶剂，在远古操纵机与 36 夜明锭制作整套盗贼护甲，保留潜行条。')];
  const classArmor = (name, how) => titles.map(t => item(name + '（' + t + '头部）', how));
  const tarragon = classArmor('龙蒿套装', '击败亵渎天神，开采地下丛林出现的龙蒿矿并冶炼成锭，再带上神圣晶石，在秘银砧或山铜砧制作本职头部、胸甲和护腿。');
  const bloodflare = classArmor('血炎套装', '在亵渎天神后的硫火之崖刷血石，血月刷血珠，再向噬魂幽花取毁灭之灵。用 110 血石、45 血珠、9 毁灭之灵在秘银砧或山铜砧合成三件套。');
  const godslayer = titles.map((t, i) => {
    if (i === 2 || i === 3) return item('始源林海套装（' + t + '头部）', '击败神明吞噬者，用宇宙锭做星宇砧。收集闪耀金羽、植物混融块，并以强化事件掉落等材料制化神魂精，再制作本职套装。');
    return item('弑神者套装（' + t + '头部）', '击败神明吞噬者取得宇宙锭并做星宇砧。重访强化后的霜月、南瓜月和日食，收集材料制作化神魂精，再合成本职套装。');
  });
  const auric = classArmor('古圣金源套装', '犽戎后到地下采圣金源矿，搭配龙魂碎片加工圣金源锭。将龙蒿、血炎和本职上阶套装带到星宇砧逐件升级，整套另用 45 圣金源锭，腿甲还需要飞毯。');

  const cards = (weapons, armor, accessories, after) => byRole(i => ({
    cal: [weapons[i], armor[i]].filter(Boolean),
    fargo: (Array.isArray(accessories[i]) ? accessories[i] : [accessories[i]]).filter(Boolean),
    after: after[i]
  }));
  const extras = (cards, extra) => byRole(i => ({ ...cards[roles[i]], fargo: [...cards[roles[i]].fargo, extra] }));
  const withRelic = cards => byRole(i => ({ ...cards[roles[i]], cal: [...cards[roles[i]].cal, relic] }));
  const postGhost = (items, after) => cards(ghostDrops, bloodflare, items, after);
  const postDevourer = (items, after) => cards(devourerDrops, godslayer, items, after);
  const postYharon = (items, after) => cards(yharonDrops, auric, items, after);
  const moonGuide = cal('指南/各阶段发展路线/月亮领主后/装备推荐');
  const armorSource = cal('古圣金源套装');
  const normalMutantTarget = supremeDrops.map(x => item(x.name, '普通同开可把这次首杀作为 Fargo 终点。下一件可追求至尊女巫掉落的' + x.name + '，须另行挑战女巫取得。'));
  const direct = (boss, name, how) => item(name, boss + '有概率掉落。' + how);
  const dragon = [
    direct('痴愚金龙', '镀金鸟喙', '把它放在投锤旁，在目标短暂停留时蓄力突刺并回复生命。'),
    direct('痴愚金龙', '黄金之鹰', '备子弹，换这把枪应付能在空中快速变向的目标。'),
    direct('痴愚金龙', '殷红鞭笞', '这本法术书每次打出数道穿透弧刃，适合扫过成群敌人。'),
    direct('痴愚金龙', '痴愚饲料', '放入坐骑栏，骑乘时有飞行与追踪攻击，原有仆从仍可随行。'),
    item('悖论增幅器', '取痴愚金龙掉落的 8 闪耀金羽，配瘟疫燃料背包在秘银砧或山铜砧合成，升级盗贼本职饰品。')
  ];
  const voidRewards = [
    direct('无尽虚空', '镜之刃', '作为近战副手，对能接近的目标挥击。'),
    item('虚无箭袋', '任意箭袋、无尽虚空的 3 暗离子体和 5 星旋碎片，在秘银砧或山铜砧合成。带弓出战时优先装备。'),
    item('黑洞边缘', '把流星雨、原核之怒、遗迹圣物及无尽虚空的 3 暗离子体带到书架合成，用法术覆盖大片区域。'),
    direct('无尽虚空', '幽冥统御', '留出四个仆从栏位。暗能量环绕时可减伤，右键指定敌人时会改为协助集火。'),
    item('秘封奇点', '把瓶中尘与无尽虚空的 3 暗离子体带到秘银砧或山铜砧合成。用持续力场封住目标移动路线。')
  ];
  const stormRewards = [
    direct('风暴编织者', '苍澜龙骑兵', '换上这把长矛，在首领掠过时抓住近战窗口。'),
    direct('风暴编织者', '风暴', '这是一把弓。换回箭类弹药，用它补上火箭发射器之外的远程打法。'),
    direct('风暴编织者', '雷霆意志', '这是魔法枪，可继续穿戴魔力饰品和龙蒿法师头。'),
    item('星环召唤杖', '用外星法杖、3 装甲外壳和 6 星尘碎片在秘银砧或山铜砧合成。星环仆从用穿透光束清理多目标。'),
    item('雷劫', '取风暴编织者的 3 装甲外壳，与风暴剃刃、15 浊火精华在秘银砧或山铜砧合成。潜袭可追加闪电。')
  ];
  const signusRewards = [
    item('银河', '先留 1 扭曲虚空。若还没有，另击败风暴编织者取 1 装甲外壳、无尽虚空取 1 暗离子体；把三者与真·环境之刃在秘银砧或山铜砧合成，可切换攻击形态。'),
    item('头彩7', '在秘银砧或山铜砧用西格纳斯的 3 扭曲虚空、海盗入侵的钱币枪、12 夜明锭、7 铂金币和 77 金币合成。以钱币为弹药，适合已有积蓄的射手。'),
    item('磁场之融', '取 3 扭曲虚空，配世纪之花后地牢掉落的磁球，在秘银砧或山铜砧合成。放出磁球后继续移动，让它们向附近敌人放出射线。'),
    direct('西格纳斯', '无限之灯', '作为召唤主手使用，用鞭标指定目标即可继续走位。'),
    direct('西格纳斯', '星体苦无', '升级投掷主武器，搭配带潜行条的盗贼套。')
  ];
  const dukeRewards = dropSet('硫海遗爵', [
    ['阴险穿刺者', '投出的近战长矛黏附目标并造成持续伤害。'],
    ['腐臭倾泻者', '备子弹，换这把枪用于神吞战的持续射击。'],
    ['酸蚀毒蝰', '换作魔法主手，用毒牙与酸液攻击目标。'],
    ['干缩腐尸', '占用哨兵栏位，在主战区地面放置炮台，与幽花仆从同时攻击。'],
    ['剧毒旋风', '换上新环刃，使用潜袭追加攻击，适合攻击高速移动的目标。']
  ]);
  const sentinel = (id, name, where, material, rewards, extraSources) => ({
    id, name, stage: 6, group: 'cal',
    gate: '本路线先击败亵渎天神，取首杀的普罗维登斯神印，在' + where + '使用。三名仆从可自行决定顺序；本战保留' + material + '供宇宙之虫使用。',
    classes: cards(providenceDrops, tarragon, pillarAccessories, rewards),
    dlc: { note: '可先用职业魔石或元素之力。制作元素之力时，需要备好由各工作站与夜明锭合成的宇宙坩埚。', classes: extras(cards(providenceDrops, tarragon, dlcAccessories, rewards), elements) },
    sources: [cal(name), cal(material), ...extraSources.map(cal), cal('神之仆从'), pillarSource, fargo('元素之力', 'Force_of_the_Elements')]
  });

  window.BOSS_LATE = [
    {
      id: 'profaned-guardians', name: '亵渎守卫', stage: 5, group: 'cal',
      gate: '先击败月亮领主并保留夜明锭和四柱碎片。白天在神圣之地或地狱使用亵渎碎片召唤三名守卫。',
      classes: cards(moonWeapons, earlyArmor, pillarAccessories, guardianDrops),
      dlc: { note: '盗贼可把投掷武器与徽章做成联动职业精华。', classes: { rogue: { fargo: [outlaw] } } },
      sources: [cal('亵渎守卫'), cal('聚魂圣物'), moonGuide, essencesSource, fargo('忍者魔石', 'Ninja_Enchantment'), outlawSource]
    },
    {
      id: 'dragonfolly', name: '痴愚金龙', stage: 5, group: 'cal',
      gate: '建议月亮领主后在丛林使用奇异信息素。可与亵渎守卫交换顺序，掉落的闪耀金羽可留给犽戎的召唤物。',
      classes: cards(moonWeapons, earlyArmor, pillarAccessories, dragon),
      dlc: { note: '如果是永恒＋复仇的射手，除武器外，宝藏袋里的痴愚金龙干细胞也能强化远程命中。', classes: { rogue: { fargo: [outlaw] } } },
      sources: [cal('痴愚金龙'), cal('闪耀金羽'), cal('悖论增幅器'), cal('痴愚金龙干细胞'), essencesSource, outlawSource]
    },
    {
      id: 'providence', name: '亵渎天神，普罗维登斯', stage: 5, group: 'cal',
      gate: '先击败亵渎守卫，取亵渎晶核。首次挑战宜在白天的神圣之地或地狱使用晶核。',
      classes: withRelic(cards(moonWeapons, earlyArmor, pillarAccessories, providenceDrops)),
      dlc: { note: '这次胜利会开放需要神圣晶石的联动之力。先取得本职武器，再保留晶石。', classes: { rogue: { fargo: [outlaw] } } },
      sources: [cal('亵渎天神，普罗维登斯'), cal('聚魂圣物'), moonGuide, essencesSource, outlawSource]
    },
    sentinel('ceaseless-void', '无尽虚空', '地牢', '暗离子体', voidRewards, ['黑洞边缘', '秘封奇点']),
    sentinel('storm-weaver', '风暴编织者', '太空', '装甲外壳', stormRewards, ['星环召唤杖', '雷劫']),
    sentinel('signus', '西格纳斯', '地狱', '扭曲虚空', signusRewards, ['银河', '头彩7', '磁场之融']),
    {
      id: 'polterghast', name: '噬魂幽花', stage: 6, group: 'cal',
      gate: '本路线先击败亵渎天神、制作龙蒿护甲。首战可在月后地牢击杀 30 个幻魂触发；也可用 50 灵质与 25 木材在秘银砧或山铜砧制死灵魂炬召唤。',
      classes: cards(providenceDrops, tarragon, soulAccessories, ghostDrops),
      dlc: { note: '若已备好宇宙坩埚，可把神圣晶石和四种灾厄魔石做成元素之力。', classes: extras(cards(providenceDrops, tarragon, dlcSoulAccessories, ghostDrops), elements) },
      sources: [cal('噬魂幽花'), cal('亵渎天神，普罗维登斯'), cal('龙蒿套装'), pillarSource, fargo('元素之力', 'Force_of_the_Elements'), outlawSource]
    },
    {
      id: 'old-duke', name: '硫海遗爵', stage: 6, group: 'cal',
      gate: '击败噬魂幽花，回到硫磺海完成第三阶段酸雨，遗爵将随龙卷生成。也可用血蠕虫作饵在硫磺海垂钓。',
      classes: postGhost(soulAccessories, dukeRewards),
      dlc: { note: '第三阶段酸雨的首领可在挑战神明吞噬者前击败。本路线沿用龙蒿阶段的联动之力与幽花后的本职装备。', classes: extras(postGhost(dlcSoulAccessories, dukeRewards), elements) },
      sources: [cal('硫海遗爵'), cal('酸雨'), cal('噬魂幽花'), cal('血炎套装'), pillarSource, fargo('元素之力', 'Force_of_the_Elements')]
    },
    {
      id: 'devourer-of-gods', name: '神明吞噬者', stage: 6, group: 'cal',
      gate: '本路线先击败噬魂幽花与神明吞噬者的三名仆从。三名仆从的材料可合宇宙之虫，持它召唤本体。三名仆从属于推荐顺序，月后也可按另一条配方制作宇宙之虫。',
      classes: postGhost(soulAccessories, devourerDrops),
      dlc: { note: '宇宙英灵安排在本战之后。先用亵渎天神阶段可做的元素之力，留出宇宙锭供战后合成。', classes: extras(postGhost(dlcSoulAccessories, devourerDrops), elements) },
      sources: [cal('神明吞噬者'), cal('噬魂幽花'), cal('血炎套装'), pillarSource, fargo('元素之力', 'Force_of_the_Elements'), balance]
    },
    {
      id: 'eridanus', name: '宇宙英灵厄里达诺斯', stage: 6, group: 'fargo',
      gate: 'Fargo 侧在月亮领主后可准备唤灵魔符，去太空使用。本路线建议先完成亵渎天神与噬魂幽花，再回头收集宇宙魔石。',
      classes: postGhost(soulAccessories, same(cosmos)),
      dlc: { stage: 7, gate: '先击败神明吞噬者、备好宇宙锭与新护甲，再去太空挑战宇宙英灵。', note: '联动把宇宙英灵安排在神吞后，宇宙之力的合成也需要宇宙锭。', classes: extras(postDevourer(dlcSoulAccessories, same(dlcCosmos)), elements) },
      sources: [fargo('宇宙英灵', 'Eridanus'), cosmosSource, cal('噬魂幽花'), cal('神明吞噬者'), pillarSource, balance]
    },
    {
      id: 'yharon', name: '重生之龙，犽戎', stage: 7, group: 'cal',
      gate: '先击败神明吞噬者，并按本路线完成宇宙英灵。用宇宙锭、强化事件材料备齐装备，在地表使用圣佑烬昭龙蛋召唤犽戎。',
      classes: postDevourer(soulAccessories, yharonDrops),
      dlc: { note: '在神吞和宇宙英灵之后准备这场战斗。犽戎的掉落与圣金源矿决定接下来的憎恶和两场灾厄终局战配装。', classes: postDevourer(dlcSoulAccessories, yharonDrops) },
      sources: [cal('重生之龙，犽戎'), cal('弑神者套装'), cal('始源林海套装'), cosmosSource, balance]
    },
    {
      id: 'abominationn', name: '憎恶', stage: 7, group: 'fargo',
      gate: '先取得宇宙英灵的坩埚和魔石。此处按灾厄侧已击败犽戎来配装，准备憎恶诅咒后在空旷场地使用。',
      classes: postYharon(cosmosWithSoul, same(universe)),
      dlc: { gate: '先击败宇宙英灵、神明吞噬者与犽戎。取犽戎后开放的圣金源锭，按联动配方制作憎恶诅咒。', note: '四职业可直接用永恒专属憎恶手杖。盗贼若已经存齐其他组件，优先把本次的憎恶能量做成流浪者之魂。', classes: postYharon(same(dlcCosmos), [abomWand, abomWand, abomWand, abomWand, vagabond]) },
      sources: [fargo('憎恶', 'Abominationn_(boss)'), universeSource, fargo('憎恶手杖', 'Abominable_Wand'), vagabondSource, cal('重生之龙，犽戎'), armorSource, balance]
    },
    {
      id: 'exo-mechs', name: '星流巨械', stage: 7, group: 'cal',
      gate: '先击败犽戎，并按本路线取得宇宙之力。完成嘉登实验室图纸破译、装好密码破译器并联系嘉登。可先打本战或至尊女巫。',
      classes: postYharon(cosmosWithSoul, exoDrops),
      dlc: { note: '两场灾厄终局战可交换顺序。寰宇之魂需要两边的材料；首杀本战前可继续佩戴宇宙之力。', classes: postYharon(dlcCosmosWithSoul, exoDrops) },
      sources: [cal('星流巨械'), cal('嘉登熔炉'), cal('耀界之光'), armorSource, cosmosSource, vagabondSource, balance]
    },
    {
      id: 'supreme-calamitas', name: '至尊女巫，灾厄', stage: 7, group: 'cal',
      gate: '先击败犽戎，并按本路线取得宇宙之力。携带灾厄尘，右键诅咒祭坛召唤。即使还没击败星流巨械，也可按此配装开打。',
      classes: postYharon(cosmosWithSoul, supremeDrops),
      dlc: { note: '收好湮灭余烬。若星流巨械也已击败，可再把它与星流棱晶、职业之魂等合成寰宇之魂。', classes: postYharon(dlcCosmosWithSoul, supremeDrops) },
      sources: [cal('至尊女巫，灾厄'), cal('重生之龙，犽戎'), armorSource, cosmosSource, vagabondSource, balance]
    },
    {
      id: 'mutant', name: '突变体', stage: 7, group: 'fargo',
      gate: '基础同开时可在憎恶后独立完成 Fargo 线。本卡按已击败宇宙英灵、憎恶和犽戎，尚未打至尊女巫来备装。用憎恶巫毒娃娃召唤时，确认城镇突变体与憎恶都存活，再将娃娃投入熔岩。',
      classes: postYharon(cosmosWithSoul, normalMutantTarget),
      dlc: { gate: '本终局路线先击败憎恶、星流巨械与至尊女巫，用齐双方材料的装备挑战永恒突变体。', note: 'DLC 默认联动路线将魔影锭排在永恒突变体之后。此战的两边武器、古圣金源套装与寰宇之魂都可提前取得。', classes: cards(supremeDrops, auric, same(dlcUniverse), same(mutantEye)) },
      sources: [fargo('突变体', 'Mutant_(boss)'), fargo('突变之眼', 'Mutant_Eye'), universeSource, vagabondSource, cal('至尊女巫，灾厄'), cal('星流巨械'), balance]
    }
  ];
})();
