# 11 · 导入 Soul 的穿戴与交割续审

2026-11-17（莫斯科时间）。角色分支从 `bce932390fe21cc65094e449dc94fea53a1a5acb` 接续。此前已经验证导入和原请求恢复，本轮重点推进同一导入 Soul 的实际穿戴、挂牌锁、撤单和买家接管。两个全新的 Chrome 会话（1440 × 960、390 × 844）都从角色目录点击 **打开 H5 起点**，进入角色 11 并使用 OC Owner。账本只由页面操作写入。320 × 760 补查买家衣柜的原封面与卸装按钮，页面宽度和按钮均在视口内。

本次服务使用发布记录 `cc5cf99` 对应的只读 `05c0cea16454531ff5a633e914e33830e9aaf287` 包。应用、主题、入口、目录和 manifest 均获 HTTP 200，哈希与旧发布记录相符。本轮记作首轮补验，另对已提交的集成源码快照做差异诊断。[旧发布版角色入口](http://127.0.0.1:18831/journeys/index.html#11-oc-import) · [浏览器版本、完整指纹与两次账本回执](evidence-2026-11-17/run.json)

| 验收行与子情境 | 逐屏动作和结果 |
| --- | --- |
| **J09 · S03.01** | **Import Soul → Source file → Field Mapping**，上传新有效 JSON，用 `character_title → Name`、`short_bio → Description`、`world_note → Skip`。裁切原 Wayfinder 图，上传实际 `soul.md` 和 `memory.md`。**Review fees & continue** 后分别确认 0.04 与 0.06 demo USDC，`REQ-00101` 产生一个 `SOUL-00102 / OC-00102 / STATE-00102`。**My Souls → Manage** 指向该 ID。坏替换、取消／拒签／失败、未知和跨会话恢复见已完成的角色 11 首轮报告。[导入原型](prototype/index.html#upload) · [首轮主报告](journey.md) |
| **R03 / J02 · S03.10-a** | **Manage → Set up wardrobe**，传同尺寸底图及 Teal／Amber 图层，选择 Lantern signal 为槽。**Review wardrobe setup → Back** 保留未启用状态且未生成请求。重新审阅并批准 `REQ-00103`，存储 0.04 确认后仍未启用，启用 0.06 确认后同一 Soul 可进入衣柜。当前 Teal、修订 1。选 Amber 先看到 **Unsaved preview**，修订仍为 1。**Replace selected** 消耗 0.02，刷新读到 Amber 和修订 2（`REQ-00105`）。两端均走到保存结果。此处装备为自上传来源中的样式，独立实例发行由 J04 验收。[永久确认](evidence-2026-11-17/01-permanent-review-1440.jpg) · [保存后刷新](evidence-2026-11-17/02-seller-applied-after-refresh-1440.jpg) · [交互原型](prototype/index.html#wardrobe) |
| **R02 / C06 · S03.10-b** | **My Souls → Sell** 审阅同一个 Soul，10.00 报价，挂牌费 0.02（`REQ-00106`）。挂牌后 **View Wardrobe** 为只读，槽选择已清理。**Return to listing controls to delist → Delist**，确认 0.02（`REQ-00107`）。原持有人恢复可写，槽为空。重新选 Amber，**Equip selected** 收 0.02（`REQ-00108`），读到 Amber。然后重新挂牌 `REQ-00109`，Asset 路由仍是原 ID。[390 挂牌只读](evidence-2026-11-17/03-listed-read-only-390.jpg) · [撤单原型](prototype/index.html#listed) |
| **J07 / C07 · S03.10-c、S03.11-a** | 切 **Market Buyer → Buy Soul → Prepare purchase request**，`REQ-00110` 支付 10.00。**My Souls → Manage** 仍为 `SOUL-00102`，当前持有人为买家，持有期 0 → 1。Overview 可查原文件名、全部映射，Soul Character 和 Memory 可读原文。**Open Wardrobe → Teal signal → Equip selected** 收 0.02（`REQ-00111`），刷新读回 Teal 和修订 7。**View original export** 可读原封面。买家余额 89.98；原持有人余额 99.70，可提合计 9.75。切回原持有人并重开同一详情，文件名、映射、私人人格和可写衣柜入口都不可用。本例未分配第三方 Grant，已授权的读者另由 15/16 验收。[买家穿戴 1440](evidence-2026-11-17/04-buyer-applied-after-refresh-1440.jpg) · [390](evidence-2026-11-17/04-buyer-applied-after-refresh-390.jpg) · [原持有人](evidence-2026-11-17/05-former-owner-locked-1440.jpg) · [交割原型](prototype/index.html#buyer-owned) |

原素材、OC/Soul/State ID、绑定 `MAKER-00104 · V1`、原文件映射及 Living Content 持续可核对。私有 Maker 来源的控制仍由原 OC Owner 保有，买家可以在原 Soul 的槽内使用合格样式。该导入 Soul 的私有来源与 `PACK-ARCHIVE` 的母 Maker 不同。这里的证据只支持两者不兼容，未覆盖付费 Pack 交割。

## 跨角色对照及接续

- **J04 / C02 / C03** 的兼容实例必须以同一发布版本、商品、实例、收件钱包和 Soul 槽追踪。角色 17 的旧 H5 专项实测以 Maker Complete 的原 V1 Soul 为标的，走通外部 Product 准入、Item 发行、V2 上线后 V1 穿戴、撤销后已装保留、卸下回钱包、再装禁用及转售。它是这轮交接的对照，走的是不同来源，模拟 ID 恰好一致不代表同一账本。新候选由角色 03／05／06／07／17 和独立验收重跑。[角色 17 证据](https://github.com/redefine-digital-labs/soulidity-h5/blob/0ce36b0ef65d1146f53308b6ffb7e472f52511a9/docs/role-runs/17-component-trader/ecosystem-v2/diagnostics-2026-11-15.md)
- **C01** 交给实际绑定付费 Pack 母版的对象。角色 18 的续审补了只购 Pass、已附加未装备和买家实际穿戴。它使用 `SOUL-DEMO-TINY`，与本报告的导入对象分开。确认页对附加何时清除、旧搭配及内容权限变化提示不全，由集成按两端实际读回补验。角色 18 本地续审提交为 `a2a97e7ae1a865bb1c88098a278aa5786fb03c37`，报告位于 `docs/role-runs/18-soul-seller/ecosystem-v2/continuation-2026-11-15.md`。
- **S04 / J18** 仍需真实旧对象、支持该对象的运行环境、原交易及权限证明。就绪后按已有原型复跑合格只读、仅许可操作、错误版本和显式另铸分支。[覆盖表](coverage.md) · [依赖与交接](handoff.md)

## 集成源码快照差异

集成分支推进到 `7ec8ccf563d8dc33e53a6f9ec73333f5277afd2f` 后，从该提交归档的 `dist` 启动 18834。应用与 HTML 为 HTTP 200，应用 SHA-256 为 `3670ab3fd4b2c5100cecf62dc1166dfb6ac9630b1bf8451e8b02e4ec3a2c17f7`。1440 全新会话从 Import Soul 场景 URL 重走同一链路。Market Buyer 在成交前能看见衣柜已开启及私有图层不开放试穿的提示，没有 **Try Wardrobe**。成交后仍读回来源、人格与记忆，实际保存 Teal，刷新读到修订 7。原钱包再次进入仍受限。由于当前集成工作树还有未提交的应用和目录修改，这次只验归档源码的行为，待集成发布全站冻结包后进行 A02。[快照入口与回执](evidence-2026-11-17/integration-snapshot.json) · [挂牌时的私有衣柜截图](evidence-2026-11-17/06-integration-snapshot-private-source-hidden-1440.jpg) · [对应交互](prototype/index.html#listed-buyer)

新增的启用、试穿、撤单、买家接管与原持有人门禁画面在 1440、390、320 核对按钮去向、证据载入和页面宽度，并从 Manage 点击走到买家已穿戴结果。
