// Side encounters reuse the equipment budget at an explicitly named point in the route.
// Their summons, class rewards and special-world conditions belong to the encounter itself.
(() => {
  const wiki = {
    cal: page => "https://calamity.huijiwiki.com/wiki/" + encodeURIComponent(page),
    vanilla: page => "https://terraria.wiki.gg/zh/wiki/" + encodeURIComponent(page),
    fargo: page => "https://fargosmods.wiki.gg/wiki/" + page
  };
  const primary = [...window.BOSS_EARLY, ...window.BOSS_HARD, ...window.BOSS_LATE];
  const byId = Object.fromEntries(primary.map(boss => [boss.id, boss]));
  const extra = [];
  // The default reward is useful to any class. A named class can override it.
  function reward(name, how, url) { return {name, how, url}; }
  function encounter(id, name, group, routeType, stage, afterId, budget, gate, common, picks = {}, options = {}) {
    const base = byId[budget];
    const url = options.url || wiki[group](name);
    const sources = [{label:name + "与掉落",url}, ...(options.sources || []), ...base.sources];
    function classes(mode) {
      return Object.fromEntries(Object.entries(base.classes).map(([role, entry]) => {
        const overrides = mode === "dlc" && !options.baseOnly ? base.dlc?.classes?.[role] : undefined;
        const chosen = picks[role] || common;
        let cal = overrides?.cal || entry.cal;
        // These fights are placed after both Calamity finales. Their normal loot is available.
        if (options.endgame) cal = [byId["supreme-calamitas"].classes[role].after, ...cal.slice(1)];
        return [role, {cal, fargo:overrides?.fargo || entry.fargo, after:{...chosen,url:chosen.url || url}}];
      }));
    }
    const record = {id,name,group,stage,branch:options.branch || "side",routeType,afterId,gate,classes:classes("base"),sources};
    record.dlc = {classes:classes("dlc"), sources:options.baseOnly ? [] : (base.dlc?.sources || [])};
    if (options.note) record.dlc.note = options.note;
    extra.push(record);
  }
  const optional = "可选挑战", event = "事件支线", seed = "特殊种子", hidden = "隐藏挑战";
  const eventSources = (group, page) => [{label:page + "机制", url:wiki[group](page)}];
  const afterWall = "用血肉墙后的装备备战。此处推荐的沉沦之海武器需先击败困难模式的巨像蛤。";
  const afterPlantera = "按已打灾厄之影和机械三王的路线备战。";
  const afterOcean = "按已击败利维坦和阿娜希塔、取得海洋武器的路线备战。";
  const moonEvent = "入夜即开启事件，留出从低波数推到目标的时间。";
  const acid3 = {sources:eventSources("cal","酸雨")};
  const abyss = {sources:eventSources("cal","深渊")};
  const gfb = {sources:eventSources("cal","Get fixed boi"),branch:"seed"};
  const late = {...gfb,endgame:true};

  encounter("horrible-hog","骇人猪猪","cal","商人解锁",1,"eye-of-cthulhu","eye-of-cthulhu",
    "灾厄 2.2.0 起可挑战。克苏鲁之眼后在血月地表寻找，也能提前对小猪猪使用魔粉或毒粉手动转化。本路线沿用荒漠灾虫与特洛伊松鼠后的职业武器，天亮前结束战斗。",
    reward("怪味柴肉","骇人猪猪掉落的消耗品。首杀还解锁可疑猪贩，此后每晚有机会到访，可留意他的饰品与探索物资。"),{},
    {sources:[{label:"血月生成与转化方法",url:"https://calamitymod.wiki.gg/wiki/Horrible_Hog"},{label:"可疑猪贩与货品",url:wiki.cal("可疑猪贩")}]});
  encounter("giant-clam","巨像蛤","cal",optional,1,"desert-scourge","eye-of-cthulhu",
    "荒漠灾虫后到地下沙漠下方的沉沦之海寻找。先确认水下呼吸和横向退路。特洛伊松鼠武器可作副手；尚未击败它时用灾虫武器。困难模式重访会开启第二套掉落。",
    reward("阿米迪亚斯之垂饰","首杀可救出海王。垂饰是概率掉落，可作为沉沦之海探索装备。困难模式再战时另有软体动物外壳及职业武器。"),
    {},{baseOnly:true,note:"首杀以后才有海王。开启联动时，此后可向海王买夹贝，补做胜潮魔石。",sources:[{label:"胜潮魔石",url:wiki.fargo("Victide_Enchantment")}]});
  encounter("dark-mage","黑暗魔法师","vanilla",event,1,"brain-of-cthulhu","hive-mind",
    "击败世界吞噬怪或克苏鲁之脑，解救酒馆老板。在平整场地的埃特尼亚水晶座放入水晶，保护它直到一级撒旦军队末波。备装按先打菌生蟹的路线。",
    reward("战争桌","黑暗魔法师有概率掉落。放置后交互获得额外哨兵栏位，配合守点战中的酒馆老板哨兵。"),{}, {sources:eventSources("vanilla","撒旦军队")});
  encounter("cloud-elemental","雨云元素","cal",optional,2,"wall-of-flesh","queen-slime",
    afterWall+"下雨时在高空寻找。先铺好可以掉落到下一层的平台，给龙卷留下换边空间。",
    reward("风暴之眼","雨云元素有概率掉落，能召唤友方元素，之后可留作元灵之心的配件。"));
  encounter("earth-elemental","大地元素","cal",optional,2,"wall-of-flesh","queen-slime",
    afterWall+"前往洞穴层寻找稀有的大地元素。先清出能横向撤退的空间，留意穿墙接近的本体。",
    reward("软体动物外壳","大地元素只掉近战长矛与远程马格南。其余职业沿用困难模式初期配装，把这次的钱与材料留给沉沦之海：软体动物外壳配海棱晶可做软壳套装，减伤适合硬扛穿墙冲撞。"),
    {melee:reward("磐石地元叉","大地元素的概率掉落，用作困难模式初期的近战长矛。"),ranged:reward("熔渣马格南","大地元素的概率掉落。带上子弹，在下一场战斗保持射程。")},
    {sources:[{label:"当前版本的掉落表",url:"https://calamitymod.wiki.gg/wiki/Earth_Elemental"}]});
  encounter("flying-dutchman","荷兰飞盗船","vanilla",event,2,"wall-of-flesh","queen-slime",
    afterWall+"在海洋打怪取得海盗地图，开启海盗入侵，进度过半后找有四门炮的飞船。",
    reward("幸运币","飞船有概率掉落。可留作刷钱装备；不急于做经济饰品时，结束入侵即可。"),{}, {sources:eventSources("vanilla","海盗入侵")});
  encounter("dreadnautilus","恐惧鹦鹉螺","vanilla","稀有敌怪",2,"wall-of-flesh","queen-slime",
    afterWall+"在血月夜间垂钓，用声呐药水辨认鱼讯。水池上方留出可绕圈的平台。",
    reward("血泪","血月钓鱼敌怪可掉落。收好用于再次召唤血月，方便刷取血月材料或召唤武器。"),
    {summon:reward("血红法杖","击败困难模式血月钓出的恐惧鹦鹉螺后可获得。血蝙蝠适合追击移动目标。")},{sources:eventSources("vanilla","血月")});
  encounter("cragmaw-mire","峭咽潭","cal",event,2,"aquatic-scourge","cryogen",
    "渊海灾虫后，酸雨升至第二阶。进入硫磺海水下找海底的峭咽潭，提前准备呼吸和抗环境伤害手段。噬魂幽花后的第三阶有强化版本。",
    reward("核燃料棒","击败峭咽潭取得，可增加仆从栏。保留与凝胶充能电池、星爆核心及生命合金合成召唤饰品玷星之源。"),{},acid3);
  encounter("ogre","食人魔","vanilla",event,2,"twins","cryogen",
    afterWall+"击败任意一个机械 Boss，撒旦军队升级为第二级。在水晶两侧布置哨兵，守到末波。",
    reward("护卫奖章","通过事件波次取得，打完末波回水晶处拾取。到酒馆老板处按当前流派升级哨兵或护甲。"),{}, {sources:eventSources("vanilla","撒旦军队")});
  encounter("mechdusa","机械美杜莎","vanilla",seed,2,"cryogen","cryogen",
    "仅 get fixed boi（天顶）世界。在困难模式用机械魔眼、机械蠕虫和机械颅骨于秘银砧或山铜砧合成奥库瑞姆剃刀，准备充分再挑战三机械合体。备装按困难模式巨像蛤后。",
    reward("力量之魂","三个组件各自掉落自己的魂：毁灭者出力量之魂、双子魔眼出视域之魂、机械骷髅王出恐惧之魂。分别收取掉落或宝藏袋，按职业留存后可转入三机械后的制作路线。"),{},
    {branch:"seed",url:"https://terraria.wiki.gg/zh/wiki/Mechdusa"});
  encounter("great-sand-shark","旱海狂鲨","cal",optional,3,"plantera","leviathan-anahita",
    afterPlantera+"花后在沙漠等沙尘暴，击杀十只沙鲨引出首领。准备一条横向平台辨别跃起方向。",
    reward("大狂鲨鳞","击败旱海狂鲨获得，可作为沙漠系列武器或饰品的升级材料。先查当前职业的目标配方再决定刷取数量。"));
  encounter("giant-clam-hardmode","巨像蛤（困难模式）","cal",optional,2,"wall-of-flesh","wall-of-flesh",
    "击败血肉墙和荒漠灾虫后回到沉沦之海。沿用史莱姆之神后的护甲和主手，准备水下呼吸。此时巨像蛤更强，并新增职业武器掉落。",
    reward("软体动物外壳","困难模式击败巨像蛤掉落。先把材料带回制作或收藏，盗贼继续保留带潜行的套装。"),
    {melee:reward("海蚌锤","困难模式巨像蛤会掉落四件主手之一。近战刷取海蚌锤应对初期机械 Boss。"),ranged:reward("音波步枪","困难模式巨像蛤武器池的随机掉落。换枪后备足子弹。"),magic:reward("波塞冬","困难模式巨像蛤武器池的随机掉落。适合打击移动或多段目标。"),summon:reward("海贝法杖","困难模式巨像蛤武器池的随机掉落。换成附着型仆从后用鞭子标记目标。")},
    {url:wiki.cal("巨像蛤")});
  encounter("mothron","蛾怪","vanilla","稀有敌怪",3,"plantera","leviathan-anahita",
    afterPlantera+"世纪之花后等白天的日食，或在白天用日耀碑牌触发。在空地迎战并及时清掉虫卵。",
    reward("蛾怪之翼","蛾怪有概率掉落，可作为花后飞行饰品；已有合适翅膀时无需重刷。"),
    {melee:reward("断裂英雄剑","花后日食的蛾怪有概率掉落。留作合成泰拉刃的材料，先确认已备齐真永夜刃与真断钢剑。")},{sources:eventSources("vanilla","日食")});
  encounter("mourning-wood","哀木","vanilla",event,3,"plantera","leviathan-anahita",
    afterPlantera+"花后从地牢取灵气，配南瓜和神圣锭制作南瓜月勋章。"+moonEvent,
    reward("阴森嫩枝","哀木有概率掉落。用飞翔之魂制作阴森之翼，供缺飞行饰品的职业换装。"),
    {summon:reward("死灵卷轴","哀木有概率掉落。直接增加召唤物上限与伤害，也可留作甲虫莎草纸的组件。")},{sources:eventSources("vanilla","南瓜月")});
  encounter("pumpking","南瓜王","vanilla",event,3,"plantera","leviathan-anahita",
    afterPlantera+"在南瓜月持续清怪得分，推进到南瓜王出现。哀木与南瓜王可同时在场，作战区域要能绕过地面火焰。",
    reward("黑色仙尘","南瓜王概率掉落，可配飞翔之魂制作褴褛仙灵之翼，已有同档翅膀时继续主线。"),
    {summon:reward("乌鸦法杖","南瓜王的概率掉落，用乌鸦搭配本事件取得的阴森木护甲。")},{sources:eventSources("vanilla","南瓜月")});
  encounter("everscream","常绿尖叫怪","vanilla",event,3,"plantera","leviathan-anahita",
    afterPlantera+"花后用丝绸、灵气与恐惧之魂制作调皮礼物。"+moonEvent,
    reward("喜庆之翼","常绿尖叫怪有概率掉落，可换花后翅膀。"),{magic:reward("剃刀松","霜月的常绿尖叫怪有概率掉落，适合短时间集中输出。")},{sources:eventSources("vanilla","霜月")});
  encounter("santa-nk1","圣诞坦克","vanilla",event,3,"plantera","leviathan-anahita",
    afterPlantera+"花后夜间用调皮礼物开启霜月，击败前几波敌人直到圣诞坦克出场。绕到侧上方，预留机枪扫射时的退路。",
    reward("链式机枪","圣诞坦克有概率掉落。远程可立即试用，月亮领主后还可用来合成灾厄的玛瑙链炮。其他职业可收藏或跳过。"),{}, {sources:eventSources("vanilla","霜月")});
  encounter("ice-queen","冰雪女王","vanilla",event,3,"plantera","leviathan-anahita",
    afterPlantera+"花后夜间用调皮礼物开启霜月，快速推进到后段波次。保留机动力追上女王，旋转弹幕时从外圈穿过空隙。",
    reward("驯鹿铃铛","冰雪女王有概率掉落，可作为飞行坐骑。若只追求主线进度，无需刷到才离开。"),
    {ranged:reward("雪人炮","霜月冰雪女王有概率掉落。准备火箭弹，用追踪火箭应对高速目标。")},{sources:eventSources("vanilla","霜月")});
  encounter("plaguebringer","瘟疫使者","cal",optional,4,"golem","plaguebringer-goliath",
    afterOcean+"石巨人后进入丛林或地下丛林，寻找大型瘟疫使者。与主线的瘟疫使者歌莉娅是两场不同的战斗。",
    reward("瘟疫细胞罐","击败这只迷你首领取得较多细胞罐。集齐瘟疫起动装置的材料后，再召唤瘟疫使者歌莉娅。"));
  encounter("betsy","双足翼龙","vanilla",event,4,"golem","plaguebringer-goliath",
    afterOcean+"石巨人后开启第三级撒旦军队，守住水晶至第七波。把守点火力留在水晶两侧，主手追击空中的双足翼龙。",
    reward("双足翼龙之翼","双足翼龙概率掉落，提供可悬停的飞行机动。"),
    {melee:reward("飞龙","双足翼龙武器池的随机掉落。剑气可穿墙。"),ranged:reward("空中祸害","双足翼龙武器池的随机掉落。备好箭矢，对空中目标集中输出。"),magic:reward("双足翼龙怒气","双足翼龙武器池的随机掉落。用其防御削弱辅助持续输出。")},
    {sources:[...eventSources("vanilla","撒旦军队"),{label:"永恒模式双足翼龙",url:wiki.fargo("Betsy_(Eternity_Mode)")}]});
  encounter("martian-saucer","火星飞碟","vanilla",event,4,"golem","plaguebringer-goliath",
    afterOcean+"石巨人后让地图外侧的火星探测器发现玩家并逃走，触发火星暴乱。持续清理入侵者等待飞碟。",
    reward("宇宙车钥匙","火星飞碟的概率掉落，可用飞碟坐骑持续飞行，在大场地探索与搭建战场时省下翅膀体力。"),
    {summon:reward("外星法杖","火星飞碟的概率掉落。小型 UFO 能传送到敌人上方持续攻击。")},{sources:eventSources("vanilla","火星暴乱")});

  const pillars = [
    ["solar-pillar","日耀柱","日耀碎片","近战","以地面走位为主，避免长时间滞空吸引千足蜈蚣。"],
    ["vortex-pillar","星旋柱","星旋碎片","远程","留意头顶的传送门，优先清理能继续繁殖的异星幼虫。"],
    ["nebula-pillar","星云柱","星云碎片","魔法","预留横向空间，及时打掉附着到头上遮挡视野的敌人。"],
    ["stardust-pillar","星尘柱","星尘碎片","召唤","先清身边敌人，再处理星细胞分裂出的个体。"]
  ];
  for (const [id, name, fragment, roleName, tip] of pillars) {
    encounter(id,name,"vanilla","并行目标",4,"lunatic-cultist","lunatic-cultist",
      "击败拜月教邪教徒触发天界生物入侵。四柱可任选先后，先攻自己需要碎片的柱。在护盾范围内击杀守卫，护盾消失再打柱体。"+tip+"最后一柱倒下后准备月亮领主。",
      reward(fragment,"击毁"+name+"拾取碎片。可在远古操纵机做"+roleName+"柱武器；其他职业可保留碎片、优先转向自己的柱。盗贼另查灾厄的碎片配方。"),{},
      {branch:"pillars",sources:[{label:"天界生物入侵",url:wiki.vanilla("月亮事件")},{label:"永恒模式改动",url:wiki.fargo(id.split("-")[0][0].toUpperCase()+id.split("-")[0].slice(1)+"_Pillar_(Eternity_Mode)")}]});
  }
  encounter("dungeon-guardian","地牢守卫","vanilla",optional,5,"moon-lord","profaned-guardians",
    "骷髅王前进入地牢深处可提前遇到。此处按月后回补收藏安排，Fargo 突变模组可在白天使用可疑头骨复战。永恒模式加入骨墙和标线攻击。优先高命中频率与机动。",
    reward("骨头钥匙","击败地牢守卫后拾取，可召唤骷髅头宝宝宠物。普通流程可直接推进下一场战斗。"),{},
    {sources:[{label:"Fargo 白天复战与永恒机制",url:wiki.fargo("Dungeon_Guardian_(Eternity_Mode)")}]});
  encounter("colossal-squid","巨像乌贼","cal",optional,6,"polterghast","old-duke",
    "可较早在深渊遇见，此处为噬魂幽花后的新掉落而回访第三、四层。先增加潜水能力，在深水预留横向空间。远离其他尚未激怒的生物，避免同时开战。",
    reward("黑墨水","乌贼会掉落黑墨水，可用于制作与染色。其他职业无需为召唤武器持续重刷。"),
    {summon:reward("乌贼之哀歌","噬魂幽花后击败巨像乌贼时有概率掉落。用新增召唤物补充月后持续输出。"),rogue:reward("墨水炸弹","巨像乌贼概率掉落的盗贼饰品，适合为受击后的潜伏攻击恢复做准备。")},abyss);
  encounter("eidolon-wyrm","幻海妖龙","cal",optional,6,"polterghast","old-duke",
    "到深渊底部搜索游动的普通幻海妖龙。噬魂幽花后才开放目标武器。提前准备潜水和照明，在深渊使用产生混沌状态的传送会额外引出始源妖龙。",
    reward("流明晶","按已击败利维坦和阿娜希塔的路线，从妖龙收取材料。可用于深渊装备和潜水系列配方。"),
    {magic:reward("幻妖龙吟","噬魂幽花后普通幻海妖龙有概率掉落。取得后可用声波攻击成组敌人。")},abyss);
  encounter("reaper-shark","猎魂鲨","cal",optional,6,"polterghast","old-duke",
    "击败噬魂幽花再前往深渊底部刷职业掉落。它靠近时会隐藏身形，清出横向水道，在听见动静后保持移动。",
    reward("猎魂鲨牙","噬魂幽花后击败猎魂鲨获得，保留用作猎魂鲨牙项链等合成材料。"),
    {rogue:reward("辞别飞镰","噬魂幽花后的猎魂鲨概率掉落。潜伏攻击能命中高速目标，适合作为此阶段的回旋镖。")},abyss);
  encounter("mauler","渊海狂鲨","cal",event,6,"polterghast","old-duke",
    "噬魂幽花后在硫磺海开启第三阶酸雨，寻找海里的变异鲨鱼。拉开距离绕开高速游动和酸雾，避免把战场挤到岸边死角。",
    reward("硫酸炮","渊海狂鲨概率掉落。这是一把远程武器，其余职业取得后可收藏，继续推进第三阶酸雨。"),{},acid3);
  encounter("nuclear-terror","辐核骇兽","cal",event,6,"polterghast","old-duke",
    "仅在第三阶酸雨出现。击败噬魂幽花后回到硫磺海；让海面平台与岸边连通，给骇兽传送后放出的密集射弹留出横向空间。",
    reward("伽马共生者","击败辐核骇兽有概率掉落。召唤师可换上；其他职业若没有空闲仆从栏，可保留自用装备，继续酸雨。"),
    {melee:reward("磷光拳套","辐核骇兽有概率掉落。用冲拳时预留命中后的反冲空间。")},acid3);
  encounter("primordial-wyrm","始源妖龙","cal",hidden,7,"supreme-calamitas","exo-mechs",
    "建议先击败星流巨械与至尊女巫。携终局武器、潜水装备到深渊第四层，在深渊获得混沌状态可引出它。普通幻海妖龙是另一种生物。",
    reward("大比目鱼炮","始源妖龙必掉的终局远程枪械，需装备子弹。其余职业可把它收为通关奖励。"),
    {magic:reward("幻妖龙吟","始源妖龙会掉落这件魔法武器；若此前已从幻海妖龙获得，则保留现有终局主手。")},{...abyss,endgame:true});
  encounter("xb-hekate","XB-∞赫卡忒","cal",seed,7,"yharon","exo-mechs",
    "仅 get fixed boi 世界。完成密码破译器的组件与原型图破译，在电池槽插入血管碎块，选择唤醒。它是星流巨械战的合体替代挑战。",
    reward("星流棱晶","击毁合体机甲后保留星流棱晶，进入正常星流装备制作线。额外的熔岩鸡肉煲兼有火系减益，食用前先查看说明。"),{},gfb);
  encounter("archmage-permafrost","至尊大法师，永冻","cal",seed,7,"yharon","supreme-calamitas",
    "仅 get fixed boi 世界。完成犽戎阶段的备战，在手持美味冻肉时激活诅咒祭坛，使大法师替代至尊女巫出场。",
    reward("寒心冰柱","大法师专属的概率掉落，手持接触敌人时按最大生命造成伤害。也可以使用本战获得的常规女巫材料制作本职终局装备。"),{},gfb);
  encounter("the-lorde","THE LORDE","cal",seed,7,"supreme-calamitas","exo-mechs",
    "仅 get fixed boi 世界。击败至尊女巫和星流巨械后，刷神庙滚石取得 NO 并使用；直接击杀神庙滚石也有小概率提前触发。NO U 减益会封锁护甲、饰品和坐骑效果，提前铺好可步行的平台。",
    reward("可疑的NO U","此战的收藏目标是照明宠物。查所在版本掉落表里的难度条件，完成后可回到常规终局路线。"),{},late);
  encounter("boss-rush","Boss Rush","cal","终局事件",7,"supreme-calamitas","exo-mechs",
    "从深渊第四层神龛取得终末石，长按启用连战。可提前取得道具，推荐在至尊女巫和星流巨械后挑战。带满补给，做好连续换场与多场作战的准备。",
    reward("古恒石","完成整场 Boss Rush 取得纪念奖励。事件适合检验终局配装，刷普通 Boss 装备则回到其独立战斗。"),{}, {endgame:true,url:wiki.cal("Boss_Rush"),sources:[{label:"终末石获取",url:wiki.cal("终末石")}]});

  window.BOSS_EXTRA = extra;
})();
