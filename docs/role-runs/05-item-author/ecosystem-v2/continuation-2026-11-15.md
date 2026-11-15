# 05 · 2026-11-15 首轮补验

补验自上传 Soul 的同源装备、Maker 更新后的旧版换装，以及旧外部准入撤销后的持有与成交。三个 Chrome 157.0.8103.78 会话从空存储开始，运行在本机静态构建，分别持有独立演示账本。视口为 1440 × 970，V2 到账和撤销后的买方路径补 390 × 844。所有编号和 demo USDC 都来自 H5。

| 构建 | 实际 HTTP 读回的 SHA-256 |
| --- | --- |
| `ffcd748dfe6721bc7f5cddc31fbca86c6624b7b5`，无审批装备候选，127.0.0.1:8796 | app.js `baa621bac658a587326671a79878098cb67354c1b0baa445c1cf2c024c9186a2`，theme.css `734d1e09169d080a4c8257116003ffcaa1bf64820fa728dd061ad3f92b614d46` |
| `05c0cea16454531ff5a633e914e33830e9aaf287`，含 Open/Certified 准入的旧版，127.0.0.1:8795 | app.js `7fffc3ae87fc4492d6b918b9573d908a128b7a6d795853acf499ec94b69873ca`，theme.css `abd7f55eee5c826bb9deb99ea711d56691e7c78c75e1e81ef43573265f3245b3` |

## 自上传 Soul 与同源装备 · R03、J02、J04

OC Owner 上传封面、填入内容，经 `REQ-00101` 创建 `SOUL-00102`。从 Owned 的 Manage 打开同一 Soul，上传同尺寸的底图与 Signal 层，设置为 Wardrobe Slot。永久开启确认列出原 Soul 和保留封面。钱包审核取消后读回仍未开启。恢复 `REQ-00103` 并确认两个阶段，刷新后原 Soul ID、持有人及封面一致，衣柜已开启。此时来源仍私有，OC Owner 从原衣柜通过 `REQ-00105` 发布准确的 `MAKER-00104 · V1`。[永久开启确认](screens/nov15-uploaded/01-permanent-wardrobe-review.jpg) · [私有来源](screens/nov15-uploaded/02-private-source.jpg)

Market Buyer 为该 Release 的 Signal Part 发布 `PRODUCT-00107`，通过 `REQ-00108` 向 OC Owner 发 `ITEM-00109`。签前核对精确 Maker、Part 和收件钱包。OC Owner 从 Components 打开这件 Item，经详情的兼容入口进入同一 Soul，戴上后刷新仍显示 `ITEM-00109` 和修订 2。卸下后修订 3，Item 仍在 OC Owner 钱包。从 Owned → Manage → Open Wardrobe 重进，Signal 槽为空且衣柜仍开启。Part 内部键是当前样本创建的 `part-6a16c450`，下次重跑按 Signal 名称和当次绑定读回。[同源 Item 到账](screens/nov15-uploaded/03-exact-uploaded-source-item.jpg) · [实装刷新](screens/nov15-uploaded/04-issued-item-equipped-after-reload.jpg) · [卸下后重进](screens/nov15-uploaded/05-empty-slot-wardrobe-still-enabled.jpg) · [浏览器断言和请求](screens/nov15-uploaded/results.json) · [I08.07 原型](prototype.html#I08.07/1)

## 发布 V2 后继续使用 V1 装备 · R06、C02

Market Buyer 先在 V1 发行 Gear `PRODUCT-00102 / ITEM-00104` 给 OC Owner。Maker Creator 经 `REQ-00105` 发布 Gear 固定、Body 可换的 V2。Market Buyer 在 V2 另发 Body `PRODUCT-00107 / ITEM-00109` 给同一 OC Owner。V2 Item 在 Components 可见；进入原 `SOUL-DEMO-TINY` 的 V1 Body 槽，该项显示 `Different Maker or release`，Select Style 禁用。换回 V1 Item 的 Wardrobe 入口，成功穿戴并刷新。原 Soul 仍绑定 `MAKER-TINY · V1`，Gear 由 `ITEM-00104` 占用，修订 1 → 2。Pack 组合接给 04、07、08。[V2 到账](screens/nov15-version/01-v2-item-in-wallet.jpg) · [V2 禁装](screens/nov15-version/02-v2-body-blocked-on-v1.jpg) · [同一 V1 Soul 实装](screens/nov15-version/03-v1-gear-equipped-after-v2-release.jpg) · [浏览器断言和请求](screens/nov15-version/results.json) · [I08.08 原型](prototype.html#I08.08/1)

## 旧撤销后的实装、拆出、成交 · R07、C03、J16

OC Owner 发布 V1 Gear `PRODUCT-00102`，Maker Creator 批准 Open，OC Owner 发 `ITEM-00105` 给自己，并装到 `SOUL-DEMO-TINY`。Maker Creator 以 `REQ-00107` 撤销准入。切回 OC Owner，原 Product 新发禁用，衣柜刷新仍保留相同 Gear 和修订 2。卸下后修订 3，同一 Item 留在钱包，Select Style 禁用。[撤销 Product](screens/nov15-revoke/01-maker-revoked-product.jpg) · [原装备保留](screens/nov15-revoke/02-revoked-item-still-equipped.jpg) · [卸下后禁重装](screens/nov15-revoke/03-revoked-item-reequip-blocked.jpg)

OC Owner 用 `REQ-00109` 挂牌该件。Market Buyer 从组件市场进入同一 Item，购买前看到禁止新装的提示和 10.00 demo USDC 报价，通过 `REQ-00110` 成交。买家刷新 Components 后持有相同 `ITEM-00105`，详情仍显示放置限制。卖家刷新后 Components 已无该件，原 Product 控制仍在 OC Owner，发行数 1，准入仍 Revoked。买家档案没有兼容 Soul，本轮在卖家的兼容衣柜实际验证重装被挡。无审批候选旧撤销迁移仍有分歧。[签前提示](screens/nov15-revoke/04-buyer-warned-at-review.jpg) · [买方到账](screens/nov15-revoke/05-buyer-holds-same-revoked-item.jpg) · [浏览器断言和请求](screens/nov15-revoke/results.json) · [I03.05 原型](prototype.html#I03.05/1)

启动方法沿用 README。三个实跑均无浏览器脚本、控制台或资源响应错误。机器生成的结果记录各自的时间、请求 ID 和 HTTP 指纹。[完整复跑脚本](replay.mjs)

```sh
node docs/role-runs/05-item-author/ecosystem-v2/replay.mjs uploaded-handoff "$atlas_tmp/uploaded"
node docs/role-runs/05-item-author/ecosystem-v2/replay.mjs version-handoff "$atlas_tmp/version"
node docs/role-runs/05-item-author/ecosystem-v2/replay.mjs revocation "$atlas_tmp/revoked"
```
