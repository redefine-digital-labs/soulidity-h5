# 18 · 卖家确认与取回后重新挂牌

本轮从 H5 `0d5e420` 接续，分支 `codex/role-18-seller-confirmation`，工作树 `18-seller-confirmation`。接在 09 的 `803d143` 共用清单与快照之后。应用补丁 `d5dfdb2`、`92f92e9`。本地可点击原型从 `http://127.0.0.1:8840/#/so/mine` 进入，点本人的 Manage 开始。

| 用户看到的问题 | 补丁后的行为 |
| --- | --- |
| 先读一屏对象 ID 才知道卖什么 | 挂牌表单和签名前审核先看实际形象、名称、付费 Pack、实穿与收纳。精确 ID、Pass、修订号在 Object details。 |
| 取回的装备没出现在卖家说明中 | 共用清单加 seller 模式，显示 You keep in your wallet。取回件标明 Excluded from this sale，且从原交付对象的 items 中移除。买家显示同一原清单及排除件。 |
| 成交净额和当下手续费混在一起 | Listing price、成交后收到和 Listing fee due now 分别展示。14.00 的样例中卖家款 12.67，加本人版税 0.70 后收到 13.37，挂牌当下支付 0.02。 |
| 旧挂牌或成交回执跟着当前衣柜变化 | 挂牌确认保存 listingPresentation。改价和买家审核使用此快照，原请求和成交回执保留 assetSnapshot。撤单后重新挂牌会重新取样，原请求留档。 |

共用接口沿用 09 的 `WardrobeDeliveryDetails({delivery,presentation,historical})` 和 `payload.assetSnapshot`。给 `DeliveryInventory` 增加可选 seller 与 children，前者只改变保留项的称呼，后者让卖家的价格和费用放在 Object details 之前。付款与物品转移仍沿用原模型。新增 `SoulSellerSummary` 和 `SoulSellerCosts`，在 trade 弹窗与 RequestPage 使用同一份报价。旧记录缺少快照时只展示原记录已有字段，金额称为 Seller sale proceeds。

## 实跑与接续

`qa/seller-confirmation-clarity.mjs` 从空浏览器账本的 My Souls 开始点 Manage，通过衣柜购买 Pack，再买两件装备、发行第三件、入柜、穿戴、取消与恢复挂牌、撤单、取回一件、重新挂牌。另一钱包从 Market 点同一 Soul 核对、买入和刷新读回。卖家回查保留项、原挂牌回执及提现。1440 和 390 各完整实跑，320 检查同一路径的表单、对象详情与按钮。22 项模型回归通过，C03 仍按历史夹具通过原穿戴延续、卸下和重新装配受限。

新签名前取消无扣款。恢复时使用原请求。已签未知仍查询原请求。衣柜修改前先撤单。当前角色脚本使用基线衣柜按钮，合入 07 的统一动作后需跟随其新按钮调整适配，再在集成候选的冻结归档上跑两轮。

证据放在同目录 evidence，before 来自 `0d5e420` 原构建，after 是此角色分支的新构建。最终统一 H5 的首轮、冻结指纹、独立二审和访问入口由集成与验收任务登记。

运行方法：

```sh
npm run build
npm test
python3 -m http.server 8840 --bind 127.0.0.1 --directory dist
```

另开终端执行：

```sh
SELLER_QA_WIDTH=390 SELLER_QA_OUTPUT=/tmp/seller-final-390 node qa/seller-confirmation-clarity.mjs
SELLER_QA_WIDTH=1440 SELLER_QA_OUTPUT=/tmp/seller-final-1440 node qa/seller-confirmation-clarity.mjs
```

| 本轮输入与结果 | 证据 |
| --- | --- |
| 390px 旧确认 → 新确认 | [旧挂牌](evidence/before-390/03-final-listing.png) · [新挂牌](evidence/after-390/03-final-listing.png) · [新费用](evidence/after-390/03-final-listing-fees.png) |
| 1440px 旧确认 → 新确认 | [旧挂牌](evidence/before-1440/03-final-listing.png) · [新挂牌](evidence/after-1440/03-final-listing.png) · [新签名前审核](evidence/after-1440/04-wallet-review.png) |
| 320px 核心控件 | [价格与费用](evidence/after-320/03-final-listing-fees.png) · [签名前审核](evidence/after-320/04-wallet-review.png) |
| 同一件的去向与费用 | [390 读回](evidence/after-390/result.json) · [1440 读回](evidence/after-1440/result.json) · [320 读回](evidence/after-320/result.json) |
| 原请求与历史清单 | [卖家原挂牌](evidence/after-390/09-historical-listing.png) · [买方回执](evidence/after-390/06-purchase-receipt.png) |
| 历史撤销与发行门禁 | [C03 结果](evidence/legacy/results.json) |
| 模型与构建指纹 | [22 项检查](evidence/model.tap) · [角色冻结说明](evidence/freeze.json) |

固定样例为 `SOUL-DEMO-TINY`，`PACK-ARCHIVE` / `PASS-00102`。穿戴实例 `ITEM-BODY-B`、收纳实例 `ITEM-GEAR-C` 随 Soul 交付。取回 `ITEM-00111` 的请求为 `REQ-00115`。重挂 `REQ-00116` 与买入 `REQ-00117` 的交付数据和展示快照完全相同。卖家提现 `REQ-00118` 到账 13.37。

开发稿曾把 09 的快照当作嵌套 soul 字段读取，导致表单渲染报错。现已按共用的平铺 assetSnapshot 字段修复，最终 1440/390/320 均从空账本走完同一表单、钱包审核和回执。 [开发稿失败画面](evidence/diagnostic/presentation-shape-failure.png)

本角色冻结源码为 `92f92e9`，主要应用补丁 `d5dfdb2`，后续提交补齐截图、旧记录金额标签和证据。归档位于工作树 outputs/seller-confirmation-92f92e9-preview.tar.gz，精确摘要见 freeze.json。统一候选要先接 09，再接这两个应用提交，并保留集成自己的 RequestPage 修复。
