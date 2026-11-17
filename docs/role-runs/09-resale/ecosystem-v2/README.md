# 09 · Soul 买家、受赠与接管

2026-11-17 · 角色一审续作。自上传 Soul 和使用已付费 Pack 的 Starfarer 都完成了同 ID 交割，买家刷新后仍能实际使用新装备。待索引、受赠和原生整包已有交互方案，实际交易待对应环境。

[7ff6408 冻结专项](frozen-check.md) · [逐屏可点击原型](index.html) · [状态和验收清单映射](coverage.md) · [集成与独立复验交接](handoff.md) · [浏览器记录与截图指纹](evidence/h5/results.json)

本轮付费 Pack 与衣柜的交割规则见 [新版实施与证据](soul-pack-delivery/README.md)，对应交互从 [M03.08](index.html#M03.08/1) 开始。以下记录对应 05c0cea 或 7ff6408。

## 从入口走到可用结果

本轮专项实测使用已发布 H5 `05c0cea16454531ff5a633e914e33830e9aaf287`（发布记录 `cc5cf99`）。本地 8848，Chrome 157.0.8103.78，每个组合从浏览器空上下文开始。HTTP 验证 app、theme、入口、catalog 和 manifest 五项指纹。UI 推进操作，另读本地账本核对对象、回执和费用。桌面走操作，390 / 320 核指定终态和关键控件。独立会话的演示流水编号可重合，以对象及旅程识别。

| 情境 | 操作、结果和前后钱包 | 本轮证据 |
| --- | --- | --- |
| [M03.03 自上传 Soul](index.html#M03.03/1) | OC Owner 创建 `SOUL-00102 / OC-00102`，确认永久衣柜，装备 Amber dispatch，再从 Owned → Sell 以 8.00 demo USDC 挂同一 Soul（`REQ-00114`）。Market Buyer 买入（`REQ-00115`），ID、封面与衣柜定义相同，持有期 0 → 1，私有搭配库清空。由 Owned → Manage → Open Wardrobe 应用 Teal dispatch，刷新读回，修订 6 → 7。切回卖家，衣柜、旧交易入口和买家请求均重新校验钱包。 | [卖家穿戴](evidence/h5/02-uploader-same-soul-replacement-390.png) · [买家 390](evidence/h5/09-resale-self-upload-buyer-continues-390.png) · [桌面](evidence/h5/09-resale-self-upload-buyer-continues-desktop.png) |
| [M03.02 付费 Pack 后卖本体](index.html#M03.02/1) | OC Owner 花 4.00 买 `PACK-ARCHIVE` 得 `PASS-00102`，附加并装备 Gear，再装 `ITEM-BODY-B`，保存旧搭配（`REQ-00107`）。经 18 的 Owned → Sell 核装备清单，取消保留原装备，恢复原挂牌 `REQ-00109` 后锁衣柜，撤单恢复操作。再次挂牌并调价 11.00 → 12.25。09 以新报价确认 `REQ-00114`，读回 `SOUL-DEMO-TINY / OC-DEMO-TINY / MAKER-TINY V1`。原封面、固定层和永久衣柜随 Soul。旧 Pass、独立 Item 和旧回执留 OC Owner。 | [卸装审核](evidence/h5/18-soul-seller-sell-before-wallet-review-320.png) · [挂牌只读](evidence/h5/18-soul-seller-listed-wardrobe-read-only-320.png) · [撤单恢复](evidence/h5/18-soul-seller-delisted-wardrobe-can-equip-320.png) |
| [S10.01 签收 · S10.02 原持有人](index.html#S10.01/1) | Market Buyer 的 Owned 行只给 Manage 和 Sell。由 Manage 到衣柜，把 Phantom Scope B 装到 Gear 并保存新搭配，刷新仍可用，修订为 8。OC Owner 的旧交易入口被拦截，仍能查自己的 Item、Pass 和历史回执，从 Activity 提取该次卖方收益。 | [买家同 ID](evidence/h5/09-resale-buyer-same-soul-holding-320.png) · [买家新搭配](evidence/h5/09-resale-same-soul-new-buyer-look-desktop.png) · [旧主人入口](evidence/h5/18-soul-seller-former-owner-trade-gate-320.png) · [卖方提取](evidence/h5/18-soul-seller-seller-withdrawal-after-handoff-390.png) |
| [M03.04 改价](index.html#M03.04/1) | 18 → 09 的目录链接带买家角色到同一 Soul。准备好的 11.00 请求无确认回执。`05c0cea` 提前提示现价 12.25，关闭旧请求批准动作。点 Review updated quote 回同一对象，按新报价完成。 | [旧报价不能批准](evidence/h5/09-resale-stale-quote-before-any-approval-320.png) · [320 重审按钮](evidence/h5/09-resale-direct-requote-button-320.png) |
| [M03.01 普通购买 · M18.02/03 原请求恢复](index.html#M18.03/1) | Market Buyer 买未开启衣柜的 `SOUL-WAYFINDER`。原 `REQ-00101` 依次模拟取消、拒签、失败和签后未知，均为 0 回执、余额 100、原持有人不变。切 OC Owner 刷新时关闭查询入口。切回买家查询原请求，得到唯一回执 `REQ-00101/1/2`，余额 100 → 88。刷新仍是原请求。随后打开原 Soul，确认永久衣柜并实际穿戴。 | [签后待查](evidence/h5/09-resale-unknown-original-request-390.png) · [原请求成功](evidence/h5/09-resale-queried-original-once-390.png) · [Wayfinder 可用](evidence/h5/01-visitor-same-wayfinder-permanent-320.png) |
| [S10.04 新版后保留旧来源](index.html#S10.04/1) | Maker Creator 发布 V2（`REQ-00101`）。OC Owner 在 V2 Player 购入许可并取得 V2 Soul `SOUL-00104`。同账本旧 Starfarer 和衣柜仍读回 V1。角色 17 另用同一买家钱包、V1 Soul 和明确 V1 Gear 穿戴并刷新。补跑在同一账本完成 V2 发布 → OC Owner 挂牌旧 Starfarer（REQ-00109）→ Market Buyer 买入（REQ-00110）→ 同一 V1 Gear 装 Phantom Scope B 并刷新。 | [V2 发布后的旧 V1](evidence/h5/03-maker-old-v1-after-v2-390.png) · [新买家实穿 V1](evidence/h5/09-resale-buyer-v1-gear-after-v2-390.png) · [角色 17 的 V1 实装](https://github.com/redefine-digital-labs/soulidity-h5/blob/0ce36b0ef65d1146f53308b6ffb7e472f52511a9/docs/role-runs/17-component-trader/ecosystem-v2/diagnostics-2026-11-15.md) |
| [S10.05 发装备、实装、撤销](index.html#S10.05/1) | Market Buyer 在 V1 Item Studio 发布 `PRODUCT-00102`。Maker Creator 准入后，发行者将 `ITEM-00105` 发给 OC Owner。收件钱包经 Components 进入同一 Gear，取消试穿时槽未变，实装后刷新见同一实例。Maker Creator 撤销准入，原 Gear 仍在槽位。OC Owner 卸下后仍持有 Item，同 V1/Part 的 Select Style 因撤销禁用。 | [发行回执](evidence/h5/05-item-author-receipt-to-recipient-390.png) · [实际穿戴](evidence/h5/07-wearer-issued-item-equipped-320.png) · [撤销后原装备](evidence/h5/06-reviewer-revoked-item-remains-equipped-390.png) · [卸下仍持有](evidence/h5/06-reviewer-revoked-item-retained-in-wallet-320.png) |
| [S10.03 旧权限 · M18.01 分账](index.html#S10.03/1) | 本轮验证同一对象的错钱包和旧管理入口。角色 18 的 11 月 15 日专项另在一次成交前后核旧 Character Grant、付费 Memory、原回执和新持有人读写。本轮 Collection 联动用新发成员 `SOUL-00103` 验 Right 钱包提取 0.60。此前预置 Wayfinder 的报价、入账和新增权限仍见原报告。 | [本轮 Right 入账](evidence/h5/14-collection-right-independent-member-royalty-390.png) · [预置 Wayfinder 复验](../round-2.md) · [角色 18 交接](handoff.md#同对象交接) |

发布基线以上的改动用独立的冻结专项读回。新归档 7ff6408 的 C01–C03 及 09 恢复已通过角色专项。C03 保留改前 7ec8ccf 的再装回归证据，以及修复后同账本读回。[版本差异与专项回执](frozen-check.md)

## 原生候选

- **S09 受赠与接管。** 核网络、原交易效果、收件方和当前持有。地址转入按实读 owner。Account/Kiosk 接管核精确托管对象、Cap/Authority 和保护模块义务，通过后从原回执进同一 Soul 的 Manage。原生直接转移的 Vault 代际和扩展授权按实际路径验证。收件没有 Soul 销售价，Gas 从原交易读回。错网络和待证回到原查询。[受赠入口](index.html#S09.01/1)
- **M06 成交发现延迟。** 原交易成功且当前控制已证明时，允许从回执或原 ID 打开对象，Owned 等同步。后续若转手，历史成交和当前持有分别读回。原交易单次查无保留待查，确认失败才进入相应恢复路径。[待索引入口](index.html#M06.01/1)
- **M15 原生整包。** 对照 Manifest、修订、实际币种、托管和报价，再核 Root、Bound 实例、Reference 引用和各对象锁。回执与当前读回一致后开放承诺的可用操作。独立 Free 或 Pass 的交付需对象级证据。清单不符、托管义务不明或策略缺失时停止签名。[整包入口](index.html#M15.01/1)

规则依据为本地 `release/sprint-01/contract-source/move` 的 `soulidity_market/sources/market.move`（bundle、buy_soul、buy_soul_with_collection）、`soulidity_application/sources/character.move`（handover、manifest_hash）和 `vault.move`，以及 `soulidity_custody/sources/lifecycle.move`（begin_handover、acknowledge_handover、finish_handover）。原查询、确认与后续换手对照 `output/user-guide-confirmed-ui/baseline/so-exact/web` 下的 `components/souls/native-purchase-recovery.tsx` 与 `lib/animacraft/browser-native-market-readback.ts`。

原型采用 H5 主题及现有角色图。每个画面显示当下钱包、条件和动作去向，点击只切原型画面，刷新恢复当前步骤。在仓库根目录启动静态服务，访问 `/docs/role-runs/09-resale/ecosystem-v2/index.html`。[原型验证记录](evidence/prototype/result.json)
