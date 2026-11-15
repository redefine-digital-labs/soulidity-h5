# 17 · 2026-11-15 专项诊断

本轮定位 J04、C02、C03 和 J16 的同对象证据。通过 Chrome 157.0.8103.78 的两个新隔离模拟钱包会话，从 [本地角色 17 入口](http://127.0.0.1:8857/journeys/index.html#17-component-trader) 点击「打开 H5 起点」。服务读取发布基线 `05c0cea16454531ff5a633e914e33830e9aaf287` 的只读快照，app、入口与目录均返回 HTTP 200 并与发布指纹匹配。桌面 1440 × 1080 与触屏 390 × 844 实跑全链，320 × 844 复核同版买家的禁用控件。未取得 ecosystem-v2 全站冻结候选，这些记录用于角色一审及复验准备。[构建指纹与回执](diagnostics-2026-11-15.json)

| 场景 | 动作与读回 |
| --- | --- |
| **M17.08 · 原 V1 Soul 在 V2 上线后仍可穿戴** | 角色 17 起点默认 OC Owner。切 Market Buyer，在 `/ac/player/MAKER-TINY/v1` 创建 TINY V1 Relay，Complete `REQ-00101`，Soul `SOUL-00102`。Maker Creator 随后发布 V2（`REQ-00103`）。OC Owner 从 V1 Item Studio 上传同版本 Gear 图层，发布 Amber Signal V1 Product `PRODUCT-00105`，Pending 时发行按钮禁用。Maker Creator 准入后，OC Owner 将独立 `ITEM-00108` 发行至 Maker Creator。后者挂价 5.00 demo USDC。Market Buyer 买入（`REQ-00110`），从回执进 My Souls → Components → View → TINY V1 Relay · Wardrobe。点同一 Gear 实例的 Select Style → Equip component，刷新后读到同一 Item，修订 2（`REQ-00111`）。原 Soul 绑定 V1，Maker 最新为 V2。[穿戴读回](screens/r15-v1-equipped-after-v2-1440.jpg) |
| **M09.06 · 同版先保持已装，再卸到钱包** | 角色 17 持有人在 Product 页看不到发行或撤销控件。切 Maker Creator 在原 Product 点 Review revocation → 钱包审核，原请求 `REQ-00112` 读回永久撤销。切回 Market Buyer，原 Gear 和修订 2 照原状态读回。点 Unequip Gear，收取 0.02 demo USDC 的装备保存费。刷新后 Gear 空、修订 3，原 `ITEM-00108` 显示 In wallet，Select Style 因当前 Product 已撤销而禁用。卸装回执为 `REQ-00113`。[旧装保留](screens/r16-revoked-existing-1440.jpg) · [卸下后门禁](screens/r17-revoked-detached-1440.jpg) |
| **M17.07 · 换手到同源、同版本、同槽的买家** | Market Buyer 在同一 Item 以 9.00 demo USDC 重新挂牌（`REQ-00114`）；挂牌费 0.02。OC Owner 到 Components 市场核对已撤销提示与新穿戴限制后，买回同一 Item（`REQ-00115`）。刷新 Components 可查同 ID。My Souls → Manage → TINY Starfarer（`SOUL-DEMO-TINY`）→ Open Wardrobe → Gear。Item 与 Soul 均为 `MAKER-TINY V1`，且 Part 匹配，Select Style 仍因 `External Product admission was revoked for this release.` 禁用。卖家的 Components 已空，原 `SOUL-00102` 可管理，衣柜永久开启，Gear 空、修订仍为 3。Product 控制者始终是原发布者 OC Owner。[转卖报价](screens/r18-revoked-resale-quote-390.jpg) · [匹配版本仍禁用](screens/r19-compatible-revoked-390.jpg) |

三个子情境可从原型目录逐屏打开。历史的 [M17.02](index.html#M17.02/blocked) 继续记录不同版本，当前的 [M17.07](index.html#M17.07/blocked) 单独记录同版本却撤销。M09.03 的旧修订实拍来自 Base Body，原索引的 External Gear 标签已纠正，截图保留。[独立复验接续](handoff.md#2026-11-15-接续)

原型从 [M17.08](index.html#M17.08/entry) 依次点到 M09.06、M17.07 和禁用终态。1440、390、320 都复核了按钮去向、截图加载和横向宽度，刷新后仍落在所选状态。原型操作只切换样例画面。
