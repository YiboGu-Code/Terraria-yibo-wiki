# Terraria-yibo-wiki

[打开泰拉图鉴](https://yibogu-code.github.io/Terraria-yibo-wiki/)

五职业的灾厄与 Fargo 联动流程、Boss 配装和战斗准备。GitHub Pages 从 `main` 的根目录发布，首页是 `index.html`，站点数据、样式、脚本和图片位于 `guide/`。

更新装备或路线后，用 Node.js 运行以下命令检查所有职业和难度组合，再根据同一份内容生成可下载的离线版。
检查会逐页确认每场战斗的五个职业都配齐了武器、防具、饰品、药水与补给，并且**页面里出现的每件物品都带 Wiki 图标**。

```sh
node scripts/check-guide.mjs
node scripts/build-offline.mjs
```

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
