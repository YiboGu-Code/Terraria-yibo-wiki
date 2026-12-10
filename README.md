# Terraria-yibo-wiki

[打开泰拉图鉴](https://yibogu-code.github.io/Terraria-yibo-wiki/)

五职业的灾厄与 Fargo 联动流程、Boss 配装和战斗准备。GitHub Pages 从 `main` 的根目录发布，首页是 `index.html`，站点数据、样式、脚本和图片位于 `guide/`。

更新装备或路线后，用 Node.js 运行以下命令检查所有职业和难度组合，再根据同一份内容生成可下载的离线版。
检查会逐页确认每场战斗的五个职业都配齐了武器、防具、饰品、药水与补给，并且**页面里出现的每件物品都带 Wiki 图标**。

```sh
node scripts/check-guide.mjs
node scripts/build-offline.mjs
```

`check-guide.mjs` 只证明站内自洽，不联网。要确认内容仍与 Wiki 一致，再跑一次线上核对：

```sh
node scripts/audit-wiki.mjs
```

它把站内**实际渲染出的每一个链接**（配装、补给、战术、资料来源、图标条目）逐条拿到对应 Wiki 查证，
并检查有没有「拿 Boss 立绘当物品图标」「弹药配成发射它的武器」的行；有问题时以非零码退出，明细写入 `.work/wiki-audit.json`。

## 补给分栏

补给按图标库登记的 `category` 分栏，不靠名字猜：食物、酒水、场地增益、武器灌注、弹药、其他补给各占一栏，
同一件东西不会同时出现在两栏（熟鱼曾同时列在食物与弹药）。饱食只生效最高一档，所以高阶段不再追加低档的熟鱼。

**弹药跟着实际列出的武器走，不跟着职业走。** 四柱推荐的是「别职」的柱武器——打日耀柱时近战会拿到星旋机枪，
那一份子弹必须照常给出。校验用 `ATLAS_AMMO_BY_WEAPON` 这份对照判断是否该备弹，
因此近战／魔法／召唤不带弹药是正常的，而列了枪却没有子弹会被查出来。

## Wiki 访问说明

三个 Wiki 的行为并不一致，脚本按此区别处理：

| Wiki | 脚本可读 | 说明 |
| --- | --- | --- |
| `calamitymod.wiki.gg` | 可以 | 灾厄英文站，图标与条目核对的基准 |
| `terraria.wiki.gg`（含 `/zh/`） | 可以 | 原版站，**中文站保留英文重定向**，英文标题也能落到中文条目 |
| `fargosmods.wiki.gg`（含 `/zh/`） | 可以 | Fargo 站，**中文站没有英文重定向**，且只翻译了一部分条目 |
| `calamity.huijiwiki.com` | 不可以 | 灾厄中文站，整站被 Cloudflare 挡住，脚本一律 403 |

两点后果：

- **Node 的 `fetch` 会被 wiki.gg 按 TLS 指纹拦成挑战页**，换请求头无效。所有联网脚本统一走
  `scripts/wiki-api.mjs`，由它调用 `curl`；不要再直接用 `fetch` 访问 Wiki。
- Fargo 中文站缺条目时（如咒术师之魂、钨钢魔石），链接指向英文站，中文条目名与站内展示名不同的
  （钴魔石→钴蓝魔石、海龟魔石→乌龟魔石、大巫师之魂→巫师之魂）单独指定条目名。
  灾厄中文链接无法脚本核对，改动后需在浏览器里自查。

## 补齐图标

图标全部取自 Wiki 原图，不自行绘制。新增物品后按顺序运行：

```sh
node scripts/resolve-icons.mjs   # 找出还没有图标的物品，解析英文条目
node scripts/map-icons.mjs       # 对应到 Wiki 的实际文件名
node scripts/fetch-icons.mjs     # 下载原图并写入 guide/weapons.js
node scripts/classify-items.mjs  # 按真实类型登记（武器／防具／饰品／药水／食物／场地增益…）
```

`guide/weapons.js` 既是图标库，也是物品类型登记表：配装页按 `category` 分栏，
所以魔石、职业之魂、精华都登记为 `accessory`，不会混进武器栏。

人工核对过的对照表放在 `scripts/icon-data/`：`armor-heads.json` 是各套装按职业排列的头部文件表，
`icon-manual.json` 是中英物品名对照（灾厄中文维基离线时用它兜底）。抓取过程的中间结果落在 `.work/`，可随时删除重跑。
每条记录都保留 Wiki 文件页、原图地址与授权信息，可在站内「资料来源」页逐件核对。

修好某件物品的条目或图标后，用 `node scripts/repair-icons.mjs` 按实际条目重取原图并改写链接：
它从物品自己的信息框取图（`auto = <物品 id>` 的条目，图片与条目同名，动图是 `.gif`），
而不是回退到 Boss 页面——早期正是这个回退把「蜂窝」配成了蜂王立绘、「坠落之星」配成了夜景插图。
`build-offline.mjs` 只打包站内引用到的图片，退役的旧图留在磁盘上也不会进离线包。
