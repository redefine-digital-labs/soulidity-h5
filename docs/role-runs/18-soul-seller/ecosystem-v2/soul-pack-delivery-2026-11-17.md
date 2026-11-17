# 18 · 付费 Pack 与衣柜交割

2026-11-17 角色分支首轮实跑通过。集成候选 `fa692e8` 的首轮与同一冻结包的独立二审均已通过。原冻结版 `7ff6408` 和 11 月 15 日记录保留为历史。 [当前交互原型](index.html#M14.06/1) · [设计规则 6942c3c](https://github.com/redefine-digital-labs/soulidity-h5/blob/6942c3c/docs/ecosystem-roles/Soul-Pack-%E8%A1%A3%E6%9F%9C%E4%B8%8E%E4%BA%A4%E5%89%B2.md)

## 构建与复跑

- 分支 `codex/role-18-soul-seller`，应用提交 `88f0200af3c4b8aeaa77c8d279342bdb2fec67f8`。
- `app.js` SHA-256 `6f4618e24f87812f617ec1b1bfccefd4c5300d6506914230499bfbdc5e4b73b9`。入口 `index.html` SHA-256 `10d414dcb00bf8a1008474f53d15d5ef1d1f3ca96e672000d74e688d34d36020`。
- 角色入口 `http://127.0.0.1:8838/#/so/mine/souls`。付费 Pack 入口 `/#/so/pack/PACK-ARCHIVE`。模拟钱包 A 为 OC Owner，B 为 Market Buyer。
- Chromium 157.0.8103.79，390 × 844 与 1440 × 844 分别用全新浏览器上下文。主流程从空账本通过 UI 买入、发行和转入物件。历史撤销分支载入已归档 C03 账本。浏览器比较两方确认与成交回执的清单；模型测试 20 项通过。 [移动结果 JSON](evidence/2026-11-17/result.json) · [桌面结果 JSON](evidence/2026-11-17/result-desktop.json)

在工作树根目录运行构建、测试和本地服务。

```sh
npm run build
npm test
python3 -m http.server 8838 --bind 127.0.0.1 --directory dist
```

另开终端运行浏览器回放。

```sh
node qa/role-18-soul-delivery.mjs
ROLE_18_VIEWPORT=1440 ROLE_18_QA_OUTPUT=/tmp/role-18-soul-delivery-desktop node qa/role-18-soul-delivery.mjs
```

## A 挂牌、B 接手、A 对账

| 操作 | 同一账本的证据 |
| --- | --- |
| A 为已有 Soul 购买并使用付费 Pack | `SOUL-DEMO-TINY` · `MAKER-TINY` V1，购买 `PACK-ARCHIVE` 4.00 demo USDC，回执 `REQ-00101`，绑定 `PASS-00102`。B 无兼容 Soul 时可查看发售页，购买按钮不可用。 [购买回执](evidence/2026-11-17/01-paid-pack-receipt.png) |
| A 转入三件装备 | `REQ-00110/111/112` 分别转入 `ITEM-BODY-B`、`ITEM-GEAR-C`、`ITEM-00109`。Body 保持穿戴，两个 Gear 实例收纳，当前 Gear 是 Pack 样式。 |
| 取消、恢复、撤单与取回 | 第一次挂牌 `REQ-00114` 先取消，再恢复原请求并确认。撤单 `REQ-00115` 后取回 `ITEM-00109`，请求 `REQ-00116`。两次检查 Body 与 Gear 穿戴都保持。 [卖家保留项](evidence/2026-11-17/06-seller-retained-component.png) |
| A 重新挂牌，B 核对 | `REQ-00117` 以 14.00 挂牌。A 与 B 均看到永久衣柜、`PASS-00102`、穿戴中的 `ITEM-BODY-B`、收纳中的 `ITEM-GEAR-C` 和当前 Pack Gear。取回实例从清单移除。 [卖家清单](evidence/2026-11-17/02-seller-listing.png) · [买家清单](evidence/2026-11-17/03-buyer-quote.png) |
| B 付款、刷新与使用同一 Pack | `REQ-00118` 模拟签后未知，刷新查原请求，只确认一笔。购买余额 99.86 → 85.86。B 从 Owned → Manage 打开同一 Soul，读回穿戴、收纳和已购凭证。B 卸下 Gear 后重新使用同一 Pack，无重复购买。 [成交回执](evidence/2026-11-17/04-buyer-delivery.png) · [成交后穿戴](evidence/2026-11-17/05-buyer-wearing.png) |
| A 回看原对象与收益 | A 的 Components 留有 `ITEM-00109`，可查自己的 Pack 购买与挂牌回执。旧衣柜入口要求切到当前持有人。提现 `REQ-00121` 到账 13.37 demo USDC，由卖家款 12.67 与原创版税 0.70 组成，钱包余额 89.82 → 103.19。 [提现回执](evidence/2026-11-17/07-seller-withdrawal.png) |

## 历史撤销准入

载入已有撤销回执 `REQ-00108` 的 C03 样例。A 把仍穿在 Gear 的 `ITEM-00105` 转入衣柜，保持原穿戴，以 16.00 挂牌。B 的成交 `REQ-00111` 交付该实例。B 刷新后仍看见同一实例，卸下确认先显示重新穿戴限制。确认后该实例留在该 Soul 的收纳内，**Select Style** 禁用。`PRODUCT-00102` 显示历史撤销，**Review issuance** 禁用。 [成交后原穿戴](evidence/2026-11-17/08-legacy-mount-after-sale.png) · [卸下前提示](evidence/2026-11-17/09-legacy-removal-warning.png) · [新装受阻](evidence/2026-11-17/10-legacy-new-placement-blocked.png) · [发行受阻](evidence/2026-11-17/11-legacy-issuance-blocked.png)

## 集成交接

- R04 / J06 / C01 / C04 对应购买目标的准确 Soul、Maker 版本、旧钱包凭证与 Complete 门禁。模型覆盖错钱包、无 Soul、错版本、同钱包两只兼容 Soul，及旧报价或错误付款金额无扣款。
- R05 / J05 / J07 与 A01–A05 用同一个快照检查卖家、买家和回执。`soul.paidPackPasses` 按 Pack ID 存该 Soul 的凭证，`item.wardrobeSoulId` 表示实际入柜，`soul.listingDelivery` 保存挂牌清单。当前穿戴由槽位引用读取。角色分支沿用 07 的显式转入和取回动作，对旧钱包挂载要求卖家先确认转入或卸下。旧钱包付费凭证保留原回执，归属迁移待产品决定。
- R07 / C03 用上述历史夹具。集成后用候选的实际入柜策略和清单结构核对相同结果，保留历史撤销回执和原装备 ID。
## 冻结集成版 · 两轮验收

冻结源码 `fa692e894aa3e8ac562912f68478d678920de0a7`，归档 SHA-256 `f3c874086a654c85add32692402f0603e16638cb7681260b6c750a99bcdc452c`，应用 SHA-256 `d46ba3e3a9fda10750becf9acf6043ffb57df8dab7919bfe00f0cfd2fabb23e0`。两轮各通过 17 条角色旅程和 C03。正式验收以这份归档为准，以下回执来自集成版。 [冻结清单](https://github.com/redefine-digital-labs/soulidity-h5/blob/5945b4538034ec433ba64531729498d98b11fa52/docs/role-runs/journey-entry/ecosystem-v2/evidence/frozen-fa692e8/freeze.json) · [首轮结果](https://github.com/redefine-digital-labs/soulidity-h5/blob/5945b4538034ec433ba64531729498d98b11fa52/docs/role-runs/journey-entry/ecosystem-v2/evidence/frozen-fa692e8/round-1/product.json) · [独立二审](https://github.com/redefine-digital-labs/soulidity-h5/blob/5945b4538034ec433ba64531729498d98b11fa52/docs/role-runs/journey-entry/ecosystem-v2/evidence/frozen-fa692e8/README.md)

- 角色 18 的最终挂牌 `REQ-00121`、买家旧报价 `REQ-00118` 和成交 `REQ-00122` 均已核对。买家从同一个 Soul 读回原穿戴、收纳和 `PASS-00104`；卖家保留取回的 `ITEM-00113` 与仅试穿的 `ITEM-00115`，入账 13.37 demo USDC。
- C03 的 `ITEM-00105` 在成交 `REQ-00110` 后保留原穿戴。二审另用 320px 浏览器核对先收纳再交割、买家收到同一件装备、新装仍被拦。 [收纳分支](https://github.com/redefine-digital-labs/soulidity-h5/blob/5945b4538034ec433ba64531729498d98b11fa52/docs/role-runs/journey-entry/ecosystem-v2/evidence/frozen-fa692e8/c03-stored/readback.json)

[Drive 验收清单](https://docs.google.com/spreadsheets/d/1ul4bwOFgcwEU5rnDq1Ayd5FIpKSHDsXXF3FWCCn-OHs/edit)
