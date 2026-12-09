// The icon inventory doubles as the item-type registry the loadout page groups by.
// Enchantments, souls, essences and wings are accessories, not weapons — reclassify them
// so a Fargo 魔石 never shows up in the 武器 column.
import fs from 'node:fs';

const path = 'guide/weapons.js';
const source = fs.readFileSync(path, 'utf8');
const header = source.slice(0, source.indexOf('window.ATLAS_WEAPONS = ['));
const rows = [...source.matchAll(/\{"name"[\s\S]*?\}(?=,\n|\n\])/g)].map(m => JSON.parse(m[0]));

// These read like accessories but are real weapons.
const WEAPONS = new Set(['最终棱镜','泰拉棱镜','地狱之翼弓','玫瑰激光镜','燃料电池组']);
// 云朵瓶是二段跳饰品；烈火瓶／灵液瓶／诅咒焰瓶／圣火瓶是武器灌注，不是喝的药水。
const FORCE = {'云朵瓶':'accessory','烈火瓶':'flask','灵液瓶':'flask','诅咒焰瓶':'flask','圣火瓶':'flask',
  '深渊潜游装备':'accessory','水下阶段补给位':'resource','护卫奖章':'material','寒颤棘':'material'};
const ACCESSORY = /魔石|之魂|精华|之力|徽章|手套|箭袋|卷轴|莎草纸|之翼|翅膀|靴$|背包|护身符|护盾|项链|星盘|贝壳|尊戒|剑鞘|行囊|圣杯|硬币|电池$|礼物|手环|生成仪|潜游装|瓶$|气球|马掌|面纱|斗篷|指虎|甲虫$|攀爬装备|悠悠球袋|瞄准镜|狙击镜|潜水装备|海神贝壳|月亮石|太阳石|点金石|平衡锤|细绳|魔镜|头冠|符章|勋章|祝福|诅咒|庇护|之握|护符|崇心|垂饰|王冠宝石|玫瑰石|风暴之眼|遥控装置|融合晶状体|强化钢板|悖论增幅器|聚魂圣物|憎恶手杖|突变之眼|幸运币|血泪|骨头钥匙|宇宙车钥匙|阿米迪亚斯|怪味柴肉|大狂鲨鳞|护卫奖章|古恒石/;
const MOUNT = /坐骑|车钥匙|痴愚饲料|明胶女式鞍|驯鹿铃铛|眼骨|蜜蜂坐骑|宇宙车钥匙/;
const MATERIAL = /^(钨钢金属废料|软体动物外壳|流明晶|猎魂鲨牙|星流棱晶|瘟疫细胞罐|核燃料棒|黑墨水|凝胶|坠落之星|钱币|日耀碎片|星旋碎片|星云碎片|星尘碎片|断裂英雄剑|阴森嫩枝|黑色仙尘|橡实|火枪子弹|木箭|一级火箭|战机用火枪子弹|钨钢飞刀的备用量|凝胶飞镖的备用量|深渊潜游装备|墨水炸弹)$/;
const POTION = /药水$|药剂$|瓶$|麦芽酒|清酒|果汁|奶昔|果酒|潘趣酒|柠檬水|牛奶|咖啡|苏打水|椰子/;
const FOOD = /^(熟鱼|牛排|培根|金美味|海鲜大餐|鱼菇汤|南瓜派|食用蜗牛|蛆虫汤|烤鸟|烤鸭|蛙腿三明治|香蕉船|意大利面|披萨|泰式炒面|越南河粉|圣诞布丁|蜜糖饼干|姜饼|鲜虾三明治|龙虾尾|血腥麝香葡萄|热带奶昔|桃子果酒|七彩潘趣酒|熟棉花糖|炖兔兔|怪物千层面|炒蛙腿|寿司|生鱼片|苹果汁|葡萄汁|奶油苏打水)$/;
const STATION = /^(篝火|红心灯笼|利器站|施法桌|弹药箱|水晶球|战争桌|蛋糕块|向日葵|星星瓶|蜂蜜|灌注站|酒桶|烹饪锅|炼药桌|放置的瓶子)$/;

let changed = 0;
for (const r of rows) {
  if (FORCE[r.name]) { if (r.category !== FORCE[r.name]) { r.category = FORCE[r.name]; changed++; } continue; }
  if (WEAPONS.has(r.name)) continue;
  let next = r.category;
  if (STATION.test(r.name)) next = 'station';
  else if (FOOD.test(r.name)) next = 'food';
  else if (POTION.test(r.name)) next = 'potion';
  else if (MATERIAL.test(r.name)) next = 'material';
  else if (MOUNT.test(r.name)) next = 'mount';
  else if (/套装|盔甲|护甲/.test(r.name)) next = 'armor';
  else if (/钩$|抓钩/.test(r.name)) next = 'accessory';
  else if (r.category === 'weapon' && ACCESSORY.test(r.name)) next = 'accessory';
  if (next !== r.category) { r.category = next; changed++; }
}
fs.writeFileSync(path, header + 'window.ATLAS_WEAPONS = [\n' + rows.map(r => '  ' + JSON.stringify(r)).join(',\n') + '\n];\n', 'utf8');
const counts = {};
for (const r of rows) counts[r.category] = (counts[r.category] || 0) + 1;
console.log('reclassified', changed, counts);