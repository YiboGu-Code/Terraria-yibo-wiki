# Terraria-yibo-wiki

[打开泰拉图鉴](https://yibogu-code.github.io/Terraria-yibo-wiki/)

五职业的灾厄与 Fargo 联动流程、Boss 配装和战斗准备。GitHub Pages 从 `main` 的根目录发布，首页是 `index.html`，站点数据、样式、脚本和图片位于 `guide/`。

更新装备或路线后，用 Node.js 运行以下命令检查所有职业和难度组合，再根据同一份内容生成可下载的离线版。

```sh
node scripts/check-guide.mjs
node scripts/build-offline.mjs
```
