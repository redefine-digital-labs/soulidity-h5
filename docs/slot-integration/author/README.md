# 装备作者双轮验收

两轮均通过。桌面作者为 Maker 原生 Gear 槽制作装备，手机作者为已发布 Pack 新增的 Back signal 槽制作装备。两人使用的作者演示钱包都是 Market Buyer，收件钱包为 OC Owner。每轮都从全新浏览器上下文启动，通过页面操作发布与发行，再切换到收件钱包刷新核验。

| 操作与验收 | 第一轮 · Chrome 桌面 1440 × 960 | 第二轮 · Chrome 移动视口 390 × 844 |
| --- | --- | --- |
| 从现有页面进入 | 打开 Maker 的 Composable Items 页，点击 Equipment slots。[Maker 工作台](author-round-1/01-existing-entry.png) | 从 Pack Studio 的 Published Packs 打开 Signal Back Pack，在详情点 Equipment slots。[Pack 工作台](author-round-2/01-existing-entry.png) · [Pack 详情](author-round-2/01b-published-pack.png) |
| 确认参考规范 | 选择 Gear。页面给出 MAKER-TINY、V1、画布与槽位容量。[Gear 规范](author-round-1/02-slot-reference.png) | Pack 详情直接带入 MAKER-TINY V1 的 Back signal 扩展槽，画布 800 × 800，容量 1。[参考效果](author-round-2/02-slot-reference.png) · [规范与创作按钮](author-round-2/02b-slot-controls.png) |
| 上传与试穿 | 点 Create Item for this slot。在 Item Studio 上传原项目的 signal-teal.png，输入产品名称，并用原有角色图层试穿。[Gear 试穿](author-round-1/03-author-artwork.png) | 先上传无效 PNG，页面阻止提交。再上传项目的 signal-amber.png、输入名称，查看人物合成。[扩展槽试穿](author-round-2/03-author-artwork.png) |
| 发布与发行 | Review Item Product 确认目标 Gear。依次确认存储、发布。产品创建时实例数为 0。在产品页选择 OC Owner 并核对收件人。[发行确认](author-round-1/04-issue-to-recipient.png) | 复核发布和发行目标均为 back-signal。作者使用同样的两阶段发布，随后在产品页选择 OC Owner。[发行确认](author-round-2/04-issue-to-recipient.png) |
| 验收实际收件 | 确认发行成功，打开 Wallet Components，核对作者钱包无新实例。切换 OC Owner，刷新、打开实例。确认持有人、产品、槽位和版本。[发行回执](author-round-1/05-issued-receipt.png) · [收件详情](author-round-1/06-recipient-inventory.png) | 同样核对交付。OC Owner 持有 Back signal 的实例。产品控制权保留在发行者 Market Buyer。[发行回执](author-round-2/05-issued-receipt.png) · [收件详情](author-round-2/06-recipient-inventory.png) |

两次使用独立的本地演示账本，因此第一笔发布、产品、发行、实例编号分别相同，为 REQ-00101、PRODUCT-00102、REQ-00103、ITEM-00104。这次验收检查浏览器中的 H5 原型交互和刷新后的状态，使用的是站内演示钱包。两轮均未出现浏览器脚本错误，14 张截图均通过对应视口的横向溢出检查。

测试站点为本机集成实例 `http://127.0.0.1:8979/`。两轮开始和结束时提供的 app.js SHA-256 均为 `3c0954a07c9c8abf46226d748f6fd9dbfb7e87c4ea5dace75f34ae7e73e03dbb`。[第一轮机器记录](author-round-1/result.json) · [第二轮机器记录](author-round-2/result.json) · [重跑脚本](replay.cjs)

在项目根目录用以下命令可复验。若使用另一份已安装的 Chrome，可通过 CHROME_PATH 传入可执行文件路径。

```sh
node docs/slot-integration/author/replay.cjs http://127.0.0.1:8979 /tmp/soulidity-author-evidence
```
