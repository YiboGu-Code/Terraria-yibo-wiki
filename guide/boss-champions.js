/* The eight biome champions are parallel fights. Use the same early post-Moon
   Lord equipment budget, then choose the upgrade from each champion's own pool. */
(() => {
  const wiki = page => "https://fargosmods.wiki.gg/wiki/"+page;
  const choice = (name,page,reason) => ({name,page,reason});
  const mahogany = choice("红木魔石","Rich_Mahogany_Enchantment","加快钩爪射出、牵引和收回，让换层与贴墙转向更灵活。");
  const pearlwood = choice("珍珠木魔石","Pearlwood_Enchantment","拾取掉落物后能短时强化暴击，适合边移动边输出。");
  const tungsten = choice("钨魔石","Tungsten_Enchantment","扩大近战武器或鞭子的覆盖范围，追击时能多留一些距离。");
  const copper = choice("铜魔石","Copper_Enchantment","暴击有机会触发连锁闪电，清理多目标时可补伤害。");
  const mythril = choice("秘银魔石","Mythril_Enchantment","停止攻击可积累短时间的攻速增益，适合躲过一轮攻击后集中输出。");
  const palladium = choice("钯金魔石","Palladium_Enchantment","持续造成伤害能刷新生命再生，适合长时间作战。");
  const rain = choice("雨云魔石","Rain_Enchantment","头顶的雨伞能拦截来自上方的部分投射物，减少纵向走位的压力。");
  const frost = choice("冰霜魔石","Frost_Enchantment","攻击能发射累积的冰锥，冰锥造成魔法伤害。");
  const turtle = choice("乌龟魔石","Turtle_Enchantment","站定并停手可以缩壳减伤，适合有明确停火窗口的战斗。");
  const spider = choice("蜘蛛魔石","Spider_Enchantment","允许召唤武器暴击，保留鞭子或召唤武器在手时更能利用效果。");
  const forbidden = choice("禁戒魔石","Forbidden_Enchantment","可绑定主动技能召出沙暴，让弹幕穿过沙暴来强化攻击。");
  const hallowed = choice("神圣魔石","Hallowed_Enchantment","提高治疗药水的总恢复量并改为持续恢复，适合提前喝药。");
  const assassin = choice("水晶刺客魔石","Crystal_Assassin_Enchantment","提供冲刺和急停，适合调整与下一名英灵的距离。");
  const spooky = choice("阴森魔石","Spooky_Enchantment","给仆从增加镰刀攻击，能直接强化现有召唤物。");
  const gold = choice("金魔石","Gold_Enchantment","主动金壳能用来处理密集弹幕，适合需要停火保命的回合。");
  const gladiator = choice("角斗士魔石","Gladiator_Enchantment","绑定旗帜技能，在可守住的位置插旗强化持续输出。");

  const encounters = [
    {key:"Timber",name:"森林英灵",where:"白天的普通森林",force:"森林之力",first:mahogany,picks:{ranged:pearlwood,magic:pearlwood}},
    {key:"Terra",name:"泰拉英灵",where:"普通地下层",force:"泰拉之力",first:copper,picks:{melee:tungsten,summon:tungsten}},
    {key:"Earth",name:"大地英灵",where:"地狱",force:"大地之力",first:palladium,picks:{melee:mythril,rogue:mythril}},
    {key:"Nature",name:"自然英灵",where:"地下雪原的洞穴层",force:"自然之力",first:rain,picks:{magic:frost,ranged:frost}},
    {key:"Life",name:"生命英灵",where:"白天的神圣之地",force:"生命之力",first:turtle,picks:{summon:spider}},
    {key:"Spirit",name:"心灵英灵",where:"地下沙漠",force:"心灵之力",first:hallowed,picks:{magic:forbidden,summon:forbidden,ranged:forbidden}},
    {key:"Death",name:"死亡英灵",where:"夜晚的腐化或猩红之地",force:"死亡之力",first:assassin,picks:{summon:spooky}},
    {key:"Will",name:"意志英灵",where:"海洋",force:"意志之力",first:gold,picks:{ranged:gladiator,summon:gladiator}}
  ];
  const baseline = window.BOSS_LATE?.find(boss => boss.name.includes("亵渎守卫"));
  if (!baseline) return;

  function loadouts(encounter, mode) {
    return Object.fromEntries(Object.entries(baseline.classes).map(([cls, base]) => {
      const pre = mode === "dlc" ? {...base,...baseline.dlc?.classes?.[cls]} : base;
      const item = encounter.picks[cls] || encounter.first;
      return [cls,{
        cal:pre.cal, fargo:pre.fargo,
        after:{
          name:item.name, url:wiki(item.page),
          how:`${encounter.name}会从自己的魔石池中随机掉落。${item.reason}若首杀未出，可再战或按物品页合成；已有同件时留作${encounter.force}的材料。`
        }
      }];
    }));
  }

  window.BOSS_CHAMPIONS = encounters.map(encounter => ({
    id:"champion-"+encounter.key.toLowerCase(), name:encounter.name,
    stage:5, group:"fargo", branch:"champions",
    gate:`按月亮领主后的装备水平备战。在远古操纵机用夜明锭等材料制作唤灵魔符，前往${encounter.where}，右键确认回应后使用。八位环境英灵可按缺少的魔石选择。`,
    classes:loadouts(encounter,"base"),
    sources:[
      {label:"英灵掉落表",url:wiki("Champion_of_"+encounter.key)},
      {label:"唤灵魔符与环境",url:wiki("Sigil_of_Champions")},
      {label:encounter.force+"配方",url:wiki("Force_of_"+encounter.key)},
      {label:"Fargo 职业精华",url:"https://fargosmods.wiki.gg/zh/wiki/精华"},
      {label:"月后职业装备",url:"https://calamity.huijiwiki.com/wiki/指南/各阶段发展路线/月亮领主后/装备推荐"}
    ],
    dlc:{
      note:"此处按月后回补单枚魔石安排。准备上一级「力」时，还需核对联动配方所用的灾厄材料。",
      sources:[{label:"联动盗贼精华",url:wiki("Outlaw%27s_Essence")}],
      classes:loadouts(encounter,"dlc")
    }
  }));
})();
