// Fargo's Souls gives the vanilla bosses their own weapon pool. Each fight already
// lists a Calamity reward; these are the Fargo-side alternatives from the same kill.
(() => {
  const fargo = page => 'https://fargosmods.wiki.gg/wiki/' + page;
  const drop = (name, page, boss, use, extra = '') => ({
    name,
    how: 'Fargo 魂石给' + boss + '加了自己的武器池，' + name + '是其中一件（普通模式约 10%，大师模式约 33%）。' + use + extra,
    url: fargo(page)
  });
  const eternity = '仅永恒模式掉落。';

  // One row per class, in the guide's fixed order. null keeps that fight's existing reward.
  const pools = {
    'king-slime': [
      drop('史莱姆王砍刀', 'Slime_King%27s_Slasher', '史莱姆王', '任意方向都能挥砍，命中附加史莱姆减益；目标已着火时伤害提高两成，可配火焰灌注。'),
      null, null, null, null
    ],
    'eye-of-cthulhu': [
      drop('眼球镣铐', 'Eyeleash', '克苏鲁之眼', '按住攻击键让链球绕身旋转，最多召出七只克苏鲁仆从环绕；松开时把它们一起甩向光标。'),
      null, null, null, null
    ],
    'eater-of-worlds': [
      null,
      drop('爆破撕咬者', 'The_Blastbiter', '世界吞噬怪', '以腐肉作弹药，在物品栏右键装填，每块腐肉提供 100 发。腐肉块命中后分裂成追踪的小吞噬怪。'),
      null, null, null
    ],
    'brain-of-cthulhu': [
      null, null, null,
      drop('心灵破碎', 'Mind_Break', '克苏鲁之脑', '召出微型克苏鲁之脑与一只爬行者；仆从栏有空位时再次使用可多召爬行者。'),
      null
    ],
    'queen-bee': [
      null,
      drop('小刺针', 'The_Small_Sting', '蜂王', '用飞镖作弹药，五成概率不消耗。毒刺钉在敌人身上五秒，再射中同一处可追加伤害并附加寄生。'),
      null, null, null
    ],
    'skeletron': [
      null,
      drop('骸骨领域', 'The_Bone_Zone', '骷髅王', '用骨头作弹药，三成概率不消耗。每第三发射出穿透三体的暗影焰骷髅，正好接着刷地牢的骨头。'),
      null, null, null
    ],
    'wall-of-flesh': [
      null, null,
      drop('血肉之手', 'Flesh_Hand', '血肉墙', '发射追踪附近敌人的饥饿者，短暂存在后消失，适合在地狱跑道上边退边打。'),
      null, null
    ],
    'twins': [
      drop('双子回旋镖', 'Twinrangs', '双子魔眼', '左键掷出快速旋转的魔焰回旋镖并附加诅咒狱火；右键掷出向最近敌人发射激光的视网膜回旋镖，同时最多三枚。'),
      null, null, null, null
    ],
    'destroyer': [
      null, null, null,
      drop('电流锁链', 'Voltaic_Chain', '毁灭者', '鞭击标记目标，并让最近的四名仆从或哨兵放出连锁闪电，每次挥击最多触发四次；另有毁灭者枪可作随从主手。'),
      null
    ],
    'skeletron-prime': [
      null, null,
      drop('折射冲击枪', 'Refractor_Blaster', '机械骷髅王', '扇形快速激光从光标上下方掠过，散布较大，贴近目标时命中最稳。'),
      drop('机械骷髅法杖', 'Prime_Staff', '机械骷髅王', '召出微型机械骷髅王头颅，随附一只小机械臂：锯臂贴脸、激光臂保持距离，按战况切换。'),
      null
    ],
    'plantera': [
      drop('切块者', 'The_Dicer', '世纪之花', '悠悠球沿途留下尖刺球，稍后炸开成荆棘，适合封住世纪之花第二阶段的移动路线。'),
      null, null, null, null
    ],
    'golem': [
      null, null,
      drop('岩崩', 'The_Rockslide', '石巨人', '发射短程爆炸的蜥蜴人碎块，贴身输出高，需要预判石巨人的落点。'),
      null, null
    ],
    'empress-of-light': [
      drop('棱彩华服', 'Prisma_Regalia', '光之女皇', '长矛以尖端命中会放出追踪棱彩弹；按住攻击键蓄力提高伤害，蓄满时每次命中都追加星弹。'),
      null, null, null, null
    ],
    'duke-fishron': [
      null,
      drop('鱼串', 'Fish_Stick', '猪龙鱼公爵', '右键在光标处布下持续一分钟的台风；台风存在期间射击会让它发射小鲨鱼龙，无视 20 点防御。'),
      null, null, null
    ]
  };
  const darkMage = drop('黑暗法典', 'Dark_Tome', '黑暗魔法师', '按住攻击键召出最多三本幽魂书跟随光标，松开时齐射书页。', eternity);

  const roles = ['melee', 'ranged', 'magic', 'summon', 'rogue'];
  const all = [...(window.BOSS_EARLY || []), ...(window.BOSS_HARD || []), ...(window.BOSS_EXTRA || [])];
  for (const boss of all) {
    if (boss.id === 'dark-mage') {
      for (const mode of ['base', 'dlc']) {
        const classes = mode === 'dlc' ? boss.dlc?.classes : boss.classes;
        if (classes?.magic) classes.magic.after = darkMage;
      }
      continue;
    }
    const pool = pools[boss.id];
    if (!pool) continue;
    roles.forEach((role, i) => {
      if (!pool[i]) return;
      // The Fargo pool is a vanilla-boss drop in both modes; the DLC does not gate it.
      if (boss.classes?.[role]) boss.classes[role].afterFargo = pool[i];
      if (boss.dlc?.classes?.[role]) boss.dlc.classes[role].afterFargo = pool[i];
    });
    const pages = new Set((boss.sources || []).map(s => s.url));
    for (const item of pool.filter(Boolean)) {
      if (!pages.has(item.url)) boss.sources.push({label: 'Fargo · ' + item.name, url: item.url});
    }
  }
})();