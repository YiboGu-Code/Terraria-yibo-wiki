// Each step is an equipment checkpoint. Encounters at the same checkpoint can
// share a loadout. A checkpoint describes our route, not a game's summon lock.
(() => {
  const step = (title, note, ids, type = "推进", mode) => ({title, note, ids:ids.split(" "), type, mode});
  const champions = "champion-timber champion-terra champion-earth champion-nature champion-life champion-spirit champion-death champion-will";
  // These are checkpoints for the loadout, including optional sources of gear.
  // The fight card records the game's actual summoning requirements separately.
  window.ATLAS_PREP_STOPS = {
    "eye-of-cthulhu":["desert-scourge","trojan-squirrel"], crabulon:["desert-scourge","trojan-squirrel"],
    "eater-of-worlds":["crabulon"],"brain-of-cthulhu":["crabulon"],"hive-mind":["eater-of-worlds"],
    perforators:["brain-of-cthulhu"],deviantt:["skeletron"],"slime-god":["skeletron","king-slime"],
    "wall-of-flesh":["slime-god","king-slime"],"giant-clam-hardmode":["desert-scourge","wall-of-flesh"],
    "banished-baron":["giant-clam-hardmode"],"queen-slime":["giant-clam-hardmode"],cryogen:["giant-clam-hardmode"],
    twins:["cryogen","giant-clam-hardmode"],"aquatic-scourge":["cryogen","twins"],
    destroyer:["aquatic-scourge","twins"],"brimstone-elemental":["cryogen","destroyer"],
    "skeletron-prime":["aquatic-scourge","destroyer"],lifelight:["cryogen","skeletron-prime"],
    "calamitas-clone":["cryogen","skeletron-prime"],plantera:["calamitas-clone"],golem:["plantera","leviathan-anahita"],
    "leviathan-anahita":["plantera"],"astrum-aureus":["plantera"],"plaguebringer-goliath":["golem","leviathan-anahita"],
    "lunatic-cultist":["golem","plaguebringer-goliath"],"astrum-deus":["lunatic-cultist"],"moon-lord":["astrum-deus","lunatic-cultist"],
    "profaned-guardians":["moon-lord"],dragonfolly:["moon-lord"],providence:["profaned-guardians"],
    "ceaseless-void":["providence"],"storm-weaver":["providence"],signus:["providence"],polterghast:["providence"],
    "old-duke":["polterghast"],"devourer-of-gods":["ceaseless-void","storm-weaver","signus","polterghast"],
    yharon:["devourer-of-gods","eridanus"],abominationn:["eridanus","yharon"],
    "exo-mechs":["yharon","eridanus"],"supreme-calamitas":["yharon","eridanus"]
  };
  window.ATLAS_FLOW = [
    [
      step("取得第一把主武器","先在地表做钨钢武器。特洛伊松鼠能补职业武器或松鼠钩；史莱姆王的固化机留给后面的凝胶装备。","trojan-squirrel king-slime","收集"),
      step("在沙漠建立第一套配装","用开荒武器对付长条虫体。珍珠碎片通向胜潮装备，已装 DLC 还可以沿胜潮魔石继续合成。","desert-scourge")
    ],
    [
      step("荒漠灾虫后探索沉沦之海","巨像蛤是沙漠线的可选目标。先熟悉水下场地，进入困难模式后还可以回来取得新一档职业武器。","giant-clam","可选"),
      step("补机动与穿透","夜晚打眼球，地下蘑菇地打菌生蟹。两次探索可以分别补跑图装备与处理多目标的武器。","eye-of-cthulhu crabulon"),
      step("按所在世界走一条邪恶线","腐化世界走世界吞噬怪、腐巢意志；猩红世界走克苏鲁之脑、血肉宿主。完成对应灾厄首领后再找天蓝矿。","eater-of-worlds brain-of-cthulhu hive-mind perforators","世界分支"),
      step("解锁地牢，按需补支线掉落","骷髅王后探索地牢、准备深渊装备。金字塔灵棺、蜂巢与雪原可以按所需掉落安排。","skeletron cursed-coffin queen-bee deerclops"),
      step("在肉墙前凑齐凝胶装备","击败史莱姆之神后，用纯净凝胶制作本职武器。需要 Fargo 饰品链时，带同档装备挑战戴薇安并保留能量。","slime-god deviantt"),
      step("进入困难模式","在地狱铺设移动路线再开战；血肉墙的职业徽章和困难模式资源支撑下一轮换装。","wall-of-flesh","里程碑")
    ],
    [
      step("回沉沦之海拿困难模式武器","以下多张配装卡会用到困难模式巨像蛤的职业掉落。用肉墙前已经成型的凝胶装备回访；还没拿到掉落时可以继续用原主手。","giant-clam-hardmode","补装"),
      step("先补困难模式主手","先在地表和沉沦之海补装。放逐遗爵与史莱姆皇后是同阶段支线，有合适主手就可直接准备机械 Boss。","banished-baron queen-slime","可选"),
      step("雪原取武器，再打第一只机械 Boss","本路线先打极地之灵，再打双子。首杀会让寒元矿出现，但启用灾厄矿物重做时，仍需更高级的镐才能开采。","cryogen twins"),
      step("硫磺海补穿透，挑战毁灭者","先收渊海灾虫的掉落，再用穿透武器对付毁灭者。启用矿物重做时，第二个不同机械首杀开放精金或钛金。","aquatic-scourge destroyer"),
      step("补齐最后一种机械之魂","去硫火之崖补本职掉落，再打机械骷髅王。三王彼此次序可换；全部击败后，用已开放的材料准备职业精华。","brimstone-elemental skeletron-prime","里程碑")
    ],
    [
      step("用机械三王材料扩充输出","已有神圣锭后检查本职 Fargo 精华，再用寒元装备打灾厄之影。飘渺游光适合在同一强度投入挑战。","calamitas-clone lifelight"),
      step("打开神庙路线","在地下丛林开战，拿神庙钥匙；若沿用灾厄之影掉落，可以省去一轮单独刷装。","plantera","里程碑"),
      step("海洋和星辉瘟疫按掉落选打","海洋双 Boss 与白金星舰都能补职业装备。本路线的石巨人卡按已取得海洋掉落配装。","leviathan-anahita astrum-aureus","收集"),
      step("取神庙资源","用钥匙进入神庙。拿到能开采熔渣矿的镐后，再去深渊准备石巨人后护甲。","golem","里程碑")
    ],
    [
      step("备齐月前主手","先用神庙后的装备打瘟疫使者。光之女皇、猪龙鱼公爵和毁灭魔像按所需掉落与熟悉的场地补打。","plaguebringer-goliath empress-of-light duke-fishron ravager"),
      step("启动天界事件","备好石巨人后的职业装备，到地牢入口触发邪教徒。胜利后四柱将同时出现在世界中。","lunatic-cultist"),
      step("优先取本职碎片，保留最后一柱","先打能供给自己职业武器的柱子；盗贼按目标配方选碎片。剩最后一柱时暂缓击破，先去挑战星神游龙。","solar-pillar vortex-pillar nebula-pillar stardust-pillar","并行目标"),
      step("补星辉装备，再回到最后一柱","夜间挑战星神游龙。用星辉矿和天界碎片完成最后一轮换装，再回去打剩下的一柱。","astrum-deus"),
      step("过渡到两模组月后线","确认本职碎片装备成型，再清最后一柱。留夜明锭给护甲、唤灵魔符和下一批工作站。","moon-lord","里程碑")
    ],
    [
      step("取得召唤亵渎天神的晶核","先在白天挑战亵渎守卫。痴愚金龙位于丛林，可以平行安排，闪耀金羽留给之后的配方。","profaned-guardians dragonfolly"),
      step("按魔石缺口选择环境英灵","用同一套月后装备挑战对应环境的英灵。先查目标之力缺的组件，能合成或已有的魔石可以跳过。",champions,"按需收集"),
      step("取得神圣晶石","白天在神圣或地狱使用亵渎晶核。神圣晶石与新矿物支撑后续职业装，DLC 下还要为联动之力预留晶石。","providence","里程碑")
    ],
    [
      step("分三处收齐宇宙之虫材料","在地牢、太空、地狱分别使用神印。三个仆从次序可换，这条配方需要各自的材料。","ceaseless-void storm-weaver signus"),
      step("在地牢与酸雨补本职装备","先打噬魂幽花，再决定是否用第三阶段酸雨挑战硫海遗爵。准备神吞时优先拿自己用得到的武器。","polterghast old-duke"),
      step("回补 Fargo 的宇宙英灵","基础同开下，Fargo 的召唤线与灾厄独立；此处选用幽花后的装备，再将宇宙英灵的掉落接进灾厄线。","eridanus","Fargo 支线","base"),
      step("拿宇宙锭，进入终局制作","留足宇宙锭用于职业装备和工作站。DLC 模式的宇宙英灵接在这一战后。","devourer-of-gods","里程碑")
    ],
    [
      step("用神吞后装备打宇宙英灵","DLC 将宇宙英灵按神吞后平衡，宇宙之力配方也会消耗宇宙锭。","eridanus","DLC 联动","dlc"),
      step("解锁圣金源装备","用神吞后的武器打犽戎，随后收集圣金源矿与魂片，为憎恶和灾厄双终局配装。","yharon"),
      step("收憎恶能量","已有宇宙英灵材料后回到 Fargo 线，憎恶能量用于更高阶的饰品和职业魂。","abominationn"),
      step("完成 Fargo 终局","基础同开的两条终局线独立。本路线先在憎恶后打突变体，沿用犽戎后的职业装备，再回灾厄线挑战双终局。","mutant","里程碑","base"),
      step("完成灾厄双终局","二者可以任意先打。DLC 线为寰宇之魂同时保留星流棱晶与湮灭余烬，再去挑战突变体。","exo-mechs supreme-calamitas","并行目标"),
      step("完成 Fargo 终局","DLC 永恒线先攒齐两边终局材料，再挑战突变体。战后可把永恒能量用于魔影锭等配方。","mutant","里程碑","dlc"),
      step("用最终配装挑战深渊与连战","始源妖龙检验水下机动；Boss Rush 考验连续换场。已有两场灾厄终局装备时，可以按自己的目标选择挑战时点。","primordial-wyrm boss-rush","终局选修")
    ]
  ];
})();
