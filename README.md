# Animacraft 与 Soulidity 全旅程 H5

当前确认基线为 **h5-v1.5.0 · 核心产品体系成型**。[里程碑索引与历次版本](H5-MILESTONES.md)

## 打开与本地运行

- 私有 Sites 的可访问地址、版本与验收记录见 [delivery.json](delivery.json)。
- 本地已有完整静态成品。在本目录运行 `npm run serve`，打开 `http://127.0.0.1:8751/`。
- 源码修改后执行 `npm ci` 和 `npm run build`。成品由 `dist/index.html`、`dist/app.js`、`dist/theme.css` 和 `dist/assets/` 组成。Hash 路由支持站内直达和刷新。
- `npm test` 检查账本、批次、权限和费用。启动本地服务后执行 `node qa/browser.mjs` 跑完整 Chrome 旅程。macOS 默认使用已安装的 Google Chrome，可用 `CHROME_PATH` 指向其他 Chromium。

当前 H5 的角色与交接见 [角色目录](docs/role-runs/journeys.md)。装备作者为已发布的兼容槽位直接发布并发行，持有人从自己的 Components 接续。Pack 作者独立发布 DLC，Player 可使用基础款直接 Complete，也可在同一 Maker 版本内加购和选用 Pack。Soul 卖家挂牌，Soul 买家核对报价后购买并在 Owned 查收。

## 演示入口

| 路径 | 钱包角色 | 推荐走法 |
| --- | --- | --- |
| `#/ac/studio` | Maker Creator | New OC Maker → 选 TINY layers → 编辑 / Save → Publish → 两步审批 → Open in Player |
| `#/ac/player/MAKER-TINY` 或新发布的 Maker | OC Owner | 切换角色 → Start making → 选配 / Identity → Export & Complete → Player Complete → My Souls |
| `#/so/soul/SOUL-DEMO-TINY/wardrobe` 或 Complete 后的 Soul 详情 → Wardrobe | OC Owner | 身体选 Arctic Vanguard B → Gear 选 Phantom Scope B → Apply → 解锁 Named loadouts → Save current loadout → 关闭后重开 |
| `#/so/create/create` | OC Owner | Use Starfarer sample → Living Content → Preview → 分段审批 → View Soul |
| `#/so/create/import` | OC Owner | JSON → Use Starfarer JSON sample → 映射 → Load sample content → Preview → 分段审批 |
| `#/so/create/join` | NFT Holder | 选 TINY Starfarer Original → Load sample content → Preview → 分段审批 |
| `#/so/create/collection` | OC Owner | Use Collection sample → Bulk → 加载 Starfarer 与 Wayfinder → 审核成员 → 至少确认首位，再模拟失败或未知 |
| `#/so/market` | Market Buyer | 选 Soul / Collection Right / Component → 核对报价 → Decline signature 或 Sign · result unknown → 原请求恢复 |
| `#/requests` | 准备请求的钱包 | 查看原请求、阶段、模拟收据及加密恢复。可选择把完整演示账本和关联本地文件打包，供干净的浏览器恢复 |
| `#/so/linked/guide` | 任意 | 可点击的入口索引 |
| `#/so/linked/roles` | 任意 | 角色入口、可撤销动作和资产归属 |
| `#/so/soul/SOUL-WAYFINDER/wardrobe` | 挂牌卖家、买家或访客 | 未开启衣柜的例子。卖家撤单或买家完成购买后，可给同一个 Soul 配置分层 PNG |

角色开关在页头。Demo controls 中可以重置演示。重开同一浏览器会从 localStorage 读账本、从 IndexedDB 读本地文件。加载和下载使用当前 Site 同源静态资源；文件控件写入浏览器。恢复文件使用用户设置的口令进行 PBKDF2 派生和 AES-GCM 加密，当前账本可识别同一请求，可移植版仅允许导入干净的演示环境。

## 五条工程线的参考入口

| 工程 | 主要实现 | v3 重点 |
| --- | --- | --- |
| Animacraft Creator | `src/animacraft.jsx` 的 MakerLibrary、MakerEditor 和 PackStudio | J04–J17 |
| Animacraft Player | `src/animacraft.jsx` 的 PlayerBrowser、Player | J18–J23 |
| Soulidity 创建 | `src/creation.jsx` 的 Creation、CollectionDetail；`src/main.jsx` 的 RequestPage | J24–J27E、I01–I22、P01–P18、C01–C16、C27–C37 |
| Soulidity 管理与装备 | `src/soulidity.jsx` 的 MySouls、SoulDetail、Wardrobe；`src/loadout-adapter.jsx` | J28–J39Z、V01–V12 |
| Soulidity 交易与收益 | `src/trade.jsx`、Market、MySouls Activity、`src/model.js` | J40–J50、C17–C26 |

[逐编号来源索引](v3-index.json) 包含 v3 中英同编号条目、截图参照、代码和状态；[原件与组件来源](SOURCES.md) 记录原组件、主题、素材和补设计边界。验收机器结果见 [browser-result.json](qa/browser-result.json) 与 [official-entrypoints.json](qa/official-entrypoints.json)。

## 原型边界

Maker Editor 的 UI 外壳、Soulidity 的导航和表单原组件、Named loadouts 和 Sprite JSON 校验沿原前端。账本、角色、跨站接续、分段收据、受控外部 Item 配色、Pack 作者工作台和七层试穿比较使用本地适配。两站已有线上资产、授权及链上状态由正式产品负责；站内的 Community、Docs 与 Desktop 入口说明了外部交接。v3 中的长批次采用同一可逐批执行的模型，随附示例为两位有原始资料的角色。

## v1.1 装备与 Pack

[按角色验收表](ROLE-ACCEPTANCE.md) 把上传者、Maker 作者、装备发行者、Pack 作者、审核者、玩家、买家和二手持有人分开。现有 Soul 的详情会按持有及挂牌状态提供「预览／撤单／购买／配置」入口。Wayfinder 可直接试穿，再给同一 Soul 绑定分层配置。作者通过 Item Studio 分开创建 Product 定义和发行钱包 Item。Pack 市场与持有页分别显示报价和凭证，Maker 版本、一次性访问价与 Player Complete 费用和配额各自核对。

额外跑 `node qa/equipment-browser.mjs` 走新旧角色视角，结果见 [equipment-result.json](qa/equipment-result.json)。本地独立数据保留 v1 存档。

v1.2 在确认开启后永久保留 Wardrobe。草稿与试穿可以取消；空槽、挂牌和转售仍保留固定底图及换装能力。Creator 在首个可换装版本发布后锁定该开关。若装备请求的签名结果未知，需先查询原请求，再继续同一资产的冲突操作。


## v1.3 角色旅程与组合审计

[角色旅程图文](ROLE-JOURNEYS.md) 从既有前端和 v3 截图出发，按身份记录入口、步骤、交接和检查项。恢复 Creator 的原 Parts 列表与 Soulidity 导航次序。Soul 详情的 Wardrobe 页签显示绑定版本和当前角色可用操作。

[第一轮记录](qa/conflict-round-1.json) 固定 v1.2.0 基线及六组实测结果。[第二轮记录](qa/conflict-round-2.json) 用 v1.3.0 构建复跑同组场景。运行 `node qa/conflict-browser.mjs` 复查第二轮。仅在 v1.2.0 基线服务下使用 `AUDIT_ROUND=1` 复现第一轮。原旅程和装备回归见 [通用浏览器结果](qa/browser-result.json) 与 [装备浏览器结果](qa/equipment-result.json)。


## v1.3.1 Wayfinder 就地试穿

Wayfinder 的 Wardrobe 页签直接展示原封面与可切换的示例叠层。挂牌期间可试穿。持有人撤单或买入后，可以带示例图层继续配置并确认永久开启。[逐步实走与截图](docs/role-walkthrough/01-upload-wardrobe.md#在-wayfinder-先体验换装) · [复跑结果](qa/conflict-round-3.json)

## v1.4 游戏式装备与独立角色审计

- [九个独立角色的旅程与截图](docs/role-runs/README.md)
- [装备和 Pack Studio 的两轮审计](docs/equipment-audit/README.md)
- [私有 GitHub 仓库](https://github.com/redefine-digital-labs/soulidity-h5)

从访客角色起点进入市场。Trail Scout 已开启衣柜，公开样式可试穿。Wayfinder 尚未开启，由持有人设置后才能穿戴。Pack 作者进入 Expansion Pack Studio，通过原编辑器的 Parts 和合并预览编辑独立草稿，再配置访问与 Complete 条款。
