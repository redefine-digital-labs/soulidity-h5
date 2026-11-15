# 17 · 组件交易、领取与 Physical

[进入可点击原型](index.html) · [逐情境覆盖与拒绝边界](coverage.md) · [集成与独立验收交接](handoff.md)

2026-11-09。管理基线为 `codex/ecosystem-role-atlas` 的 `0b3cfce9846f7b82834777f15490f33134bb15ab`。本轮主责 M07、M08、M09、M16、M17 及 H01–H10。情境编号保留上级编号，尾部子编号和条件名可作为独立验收入口。同一钱包承担多种情境。覆盖以动作、权限、归属和终态可区分为准。

`index.html#情境/画面/条件` 可直接打开每个画面。顶部选择情境与当前画面，主按钮标出目标画面，右侧显示前提、费用、验收结果及反向路径。产品画面均是可点击补图。标为 H5 实测的路径另可展开本轮原始截图。原型使用冻结 H5 的原 Soul 立绘、Body/ Gear PNG 和品牌图标，Physical 样例编号、序号、报价和策略都是演示值。

## 能力与证据

| 层 | 本轮能核对的范围 | 证据 |
| --- | --- | --- |
| 已发布 H5 产品 `05c0cea16454531ff5a633e914e33830e9aaf287` · 发布记录 `cc5cf99` | 通过本地模拟钱包实跑 Base/External 市场、持有、Gear/Body 穿戴、挂牌、交付及恢复。Owned Soul 卡操作为 Manage 与 Sell/Manage listing。 | [已发布角色入口](https://soulidity-18-role-journeys-h5.hixiaopai.chatgpt.site/journeys/index.html#17-component-trader) · [本轮冻结副本入口](http://127.0.0.1:8847/journeys/index.html#17-component-trader) |
| Animacraft v8 候选源码 | 用准确 Root、Release、registry、Style 和权限设计普通 Base 领取、独立装备托管、Physical 策略、发行、证物化、转售、直接转移和消费。候选交易与部署仍待复验。 | [v8 Physical 规格与源码](</Users/naoernue/Documents/ChatGPT/soulidity 合约/output/user-guide-confirmed-ui/baseline/ac-exact/move/animacraft_v8_physical/README.md>) · [v8 Market 规格](</Users/naoernue/Documents/ChatGPT/soulidity 合约/output/user-guide-confirmed-ui/baseline/ac-exact/move/animacraft_v8_market/README.md>) |
| 拆包 Native 候选 | 另有已发布 Product 版本生成 Base 策略表、双控制注册 Pack、Player/Canonical Soul 来源、含时效的报价、消费及托管。与 v8 的 Root 封存和 Market 条件分开读。 | [Native Physical 源码](</Users/naoernue/Documents/ChatGPT/soulidity 合约/release/sprint-01/contract-source/move/soulidity_v1/sources/physical.move>) · [白皮书证据 E12](</Users/naoernue/Documents/ChatGPT/soulidity 合约/output/soulidity-ecosystem-whitepaper-20261109/证据索引.md>) |
| 规格、历史与生产 | J32 包含券、库存和消耗。独立券的可用 ABI、正式 Physical 站内入口和两钱包链上结果待绑定。实际履约另需服务、条款及订单。现有 v7 退役测试可核其旧前端范围。 | [原旅程 J32](</Users/naoernue/Documents/ChatGPT/soulidity 合约/output/soulidity-ecosystem-whitepaper-20261109/原旅程索引.md:38>) · [v7 前端退役测试](</Users/naoernue/Documents/ChatGPT/soulidity 合约/release/sprint-01/verified-product/tests/new-web/physical-wardrobe-retirement.test.ts>) · [首发发布清单](</Users/naoernue/Documents/ChatGPT/soulidity产品设计/Soulidity 与 Animacraft 首发发布清单.md>) |

两种隔离浏览器会话从本轮 `git archive 05c0cea` 解出的冻结文件进入，分别为 Chrome 156.0.8078.80 的 1440 × 1080、390 × 844 触屏。两种宽度分别从空账本点实际角色起点，完成 Base 与 External。320 × 844 单独重开已准备的挂牌审核，页面宽度 320，控件可纵向到达。以下响应均为 HTTP 200。

| 响应 | SHA-256 |
| --- | --- |
| `/app.js` | `7fffc3ae87fc4492d6b918b9573d908a128b7a6d795853acf499ec94b69873ca` |
| `/journeys/index.html` | `2d5c76e952445f9014d5066ed06f11e0513243f8f2f78d88c6a7820ae16683fb` |
| `/journeys/catalog.json` | `917c3c878cd898932c4a013f4c25a80a9e3c07d95bb48a3db5796788a427c9b8` |

## H5 真实动作与读回

1. 角色 17 → **打开 H5 起点**，到 Components 市场，默认 OC Owner。两条在售种子件。点 `ITEM-BODY-B`，核对 V1 / Body，Product 字段是种子 `Demo Component`。以 3.50 demo USDC 买入（`REQ-00101`），回执 → My Souls → Components → View → Starfarer Wardrobe → Select Style → Equip component。当前 Body 引用同一 Item。以 9.50 卸下挂牌（`REQ-00103`），切 Market Buyer 成交（`REQ-00104`）。买家 Components 读到同一 Item，卖方仍持有原 Starfarer，Body 为空。[Base 实装](screens/r01-base-equipped.png)
2. 另开空账本，从实际角色入口进市场。以 Maker Creator 发布 V2，以 OC Owner 在 V2 Item Studio 发布 Gear 外部 Product，Maker Creator 准入。切回 OC Owner 把 `ITEM-00106` 发给 Maker Creator，后者挂 5.50。Market Buyer 在 V2 Player 完成 `SOUL-00109 / OC-00109 / STATE-00109`，Gear 初始为 Maker 自带的 Archive Visor A、修订 1。Item 详情可看准确 Product、Item、版本和 Part，点 Product 才能看 Open / Active。未持有 Item 时页面关闭穿戴入口。入口直跑 V2 仍需要这组准备。[Product 准入](screens/r02-product.png)
3. Market Buyer 点 `Buy Component → Prepare purchase request`。`REQ-00110` 依次模拟拒签、确认失败及签后未知。刷新后由准备钱包恢复原请求。错钱包只看到切换钱包提示。未知时用原钱包查询成功，只扣一次 5.50，交付同 ID。Components → View 读回，同源目录从 17 的持有步骤接 07，保留 Market Buyer 和同一 Item。[签后未知](screens/r03-unknown.png)
4. 从 Item View → TINY Signal Courier · Wardrobe → Gear，选 Amber signal / Signal teal。桌面试穿并复核后批准，390 直接 Equip component。确认后刷新读回 `Equipped here`、Gear 引用同 ID、修订 2 及立绘，`REQ-00111` 可查。[External 实装](screens/r04-equipped.png)
5. Gear 行 Item details → Review unequip and list → 11.00 → Continue to wallet review。`REQ-00112` 首次取消时保留装备与未挂牌状态，恢复原请求确认后才卸装和挂牌，修订 3。最终审核已经显示 Item、Gear 和原钱包名，仍缺准确 Soul ID、该次衣柜修订与成交钱包去向。[320 审核](screens/r05-list-320.png)
6. 切 OC Owner 以 11.00 买入（`REQ-00113`）。从自己的 Components 刷新读同 ID。切回 Market Buyer，Components 已空，收益 10.725 demo USDC。原 Soul 的 Owned 卡只见 Manage 与 Sell。进 Manage → Wardrobe 查 `Permanently enabled`、绑定 V2、Gear 空、修订 3。原 Soul ID、OC ID、State ID、所有权周期、Body 和原图读回相符。[新钱包读回](screens/r06-resale.png) · [原 Soul 与永久衣柜](screens/r09-soul.png)
7. OC Owner 已持有该 V2 Item，在自己的 V1 Starfarer → Gear 钱包行读到 `Different Maker or release`，`Select Style` 禁用。另从已装检查点复制隔离账本。普通持有钱包无 Product 撤销控件，Maker Creator 批准后准入永久 Revoked。旧装保留在修订 2，卸下后重新安装受阻。Market Buyer 以 9.00 挂牌，OC Owner 在带撤销告知的报价里仍可买到同一 Item（分支 `REQ-00115`）。[V1 版本门禁](screens/r07-version-390.png) · [撤销后仍穿戴](screens/r10-revoked-installed.png) · [撤销后仍能购买](screens/r08-revoked-buy.png)

补测在另一空账本验证改价、独立未装上架、撤单、已挂牌选择门禁和 stale 装备。Maker Creator 将 Arctic Vanguard B 从 3.50 调到 4.25，原买家请求 `REQ-00101` 显示旧价、现价及未扣款，审批按钮消失。点 `Review updated quote` 后按新价完成。OC Owner 未装时挂牌 6.00，衣柜选款禁用，撤单后恢复。随后穿戴、开卸装报价、从原衣柜换回 Archive Courier A，再批旧挂牌请求 `REQ-00107`，显示确认失败和 `Refresh listing review`，新衣柜选择与未挂牌状态均保留。[改价后的旧报价](screens/r11-stale-price.png) · [装备修订失效](screens/r12-stale-equipment.png)

## Physical 关键交接

| 同一对象 | 发起 → 接续 | 签前核对 → 使用结果 |
| --- | --- | --- |
| Base Physical 策略 | [H01.01 Base Root](index.html#H01.01/policy) → [H03.01 Player 领取](index.html#H03.01/qualification) | 同一 sealed Style/Registry，确认后用原回执读唯一 ID / serial。示例 `PHYS-BODY-007` |
| Pack Physical 策略 | [H02.01 Pack 控制](index.html#H02.01/policy) → [H04.02 付费发行](index.html#H04.02/quote) | 校验 Parent、Release、Pass、Treasury 与付款钱包。Pack 获取、Complete、Physical 是三项独立费用。示例 `PHYS-GEAR-003` |
| Canonical Soul 证明 | [H05.01 证物化](index.html#H05.01/proof) → 同一 Physical 的持仓及来源 | 原 Complete/Soul/Output/Loadout 与 epoch，已签需按原证明查。原 Soul 可继续管理 |
| Physical 卖方 → 买方 | [H06.01 托管](index.html#H06.01/lock) → [H09.01 成交](index.html#H09.01/quote) → [H07.01 消耗](index.html#H07.01/quote) | 同一 ID / serial，listing 期间逻辑 holder 不变，成交 epoch +1。确认消耗后对象销毁，消费事件保留 |
| Pack 交易分支 | [H06.04 上架](index.html#H06.04/quote) → [H09.04 接收](index.html#H09.04/holdings) → [H07.03 消耗](index.html#H07.03/quote) | 原 Pack Release / Treasury 一并核验，Asset 持有人与 PackPass 权益分开 |
| 凭券与链外 | [H10.01 资格待证](index.html#H10.01/blocked) → [H08.01 独立订单](index.html#H08.01/order) | 券、链上领取、链上消费、服务订单、物流签收各自需要证据。确认对象映射和业务顺序后才接服务 |

策略补图对接成熟工作台的原入口。冻结 H5 的 [Maker Studio](screens/r13-maker-studio.jpg) 和 [Pack Studio](screens/r14-pack-studio.jpg) 提供原导航、素材和部位结构。Physical 策略及使用画面可在原型中直达。 [Maker 策略](screens/p01-base-policy.jpg) · [Pack 双权阻断](screens/p02-pack-controls.jpg) · [付费审核](screens/p03-paid-390.jpg) · [证物化](screens/p04-proof.jpg) · [320 消耗确认](screens/p05-consume-320.jpg) · [券待确认](screens/p06-voucher.jpg) · [履约订单](screens/p07-fulfillment.jpg)

角色一审在 1440 与 390 检查了目录中的每个情境、目标画面和可区分条件，复核深链接、回退、跨角色同对象接续和刷新恢复。320 另核关键审核与门禁。候选链上验证和独立二审见 [交接](handoff.md)。

v8 源码锚点为 Animacraft 原基线 `65b4218012b54c37966a5ad88e803a9d66185ff4` 的 `physical_v8.move`、`runtime_v8.move`、`output_v8.move`、`market_v8.move`。本机文件 SHA-256 分别为 `eb1a8ebac58b1e64c7a6da6b869e94d0f221d21a961862b43e52ae0dd4350bcf`、`3f4dc15af214f6777cfd42306e596ef5a9e64c07db9535fab842bbb21e6745dd`、`74222fa9284976db0a831774c822b3987c48957c8a974cdf4ca347650734e7d7`、`082faf8fac39a60b103ef322116eab10e638aa1a6ab79a72154a74c055742b95`。Native Physical 本机拆包文件指纹为 `15ca4e3ffbd580cee11dc50928206f3cc4080e7631ddd74c956b02fdd846e686`。原 H5 素材来源参照 [SOURCES.md](../../../../SOURCES.md)。

2026-11-15 补审把 Maker 新版后旧 Soul 穿戴与准入撤销分开验证。旧 V1 Soul 在 V2 发布前已经创建，撤销后买方也使用 V1 和同一个 Gear 部位，以排除版本不兼容的干扰。[复跑步骤、回执和截图](diagnostics-2026-11-15.md) · [清单映射](coverage.md#2026-11-15-验收清单映射)
