# 16 · 内容读取与付费 Pack 的交割对照

规则采用管理分支 `6942c3c` 的「Soul、Pack、衣柜与交割」，产品经理交接固定于 `d02c6925a3e8fc4666407553e47e481622207b42`。本轮在同一 `SOUL-DEMO-TINY` 上分别观察内容付费、付费 Pack 及 Soul 成交。用 **OC Owner** 作出售前持有人和 Pack 买家，用 **Market Buyer** 作成交前内容读者和成交后新持有人。 [产品经理交接](https://github.com/redefine-digital-labs/soulidity-h5/blob/d02c6925a3e8fc4666407553e47e481622207b42/docs/ecosystem-roles/%E4%BA%A7%E5%93%81%E7%BB%8F%E7%90%86%E4%BA%A4%E6%8E%A5.md) · [已定规则](https://github.com/redefine-digital-labs/soulidity-h5/blob/6942c3c/docs/ecosystem-roles/Soul-Pack-%E8%A1%A3%E6%9F%9C%E4%B8%8E%E4%BA%A4%E5%89%B2.md)

| 构建 | 本轮范围 |
| --- | --- |
| **历史冻结** `7ff640852ada1efd62ec36f37b5b1da9411e75ae` | 从 8931 的角色目录启动，在 1440 与 390 px 两个全新账本实跑。封包 SHA-256 `a3da3f8687fd4df6978df1bedf869e307644f21635953165efcde01891457181`，应用 SHA-256 `1eb47e21e3342fa0444164341d677f826f571d22056e69fb73e7a25ee48fe6b4`。历史实现的付费 Pack 记在钱包。 [冻结入口](http://127.0.0.1:8931/journeys/index.html#16-content-reader) · [浏览器证据](evidence/content-pack-handover-frozen-7ff6408.json) |
| **新版集成工作快照** | 从集成工作树的 `dist` 克隆到独立回环目录，源 HEAD 为 `d7345b14c284c4ea52817295fcef3f0bc0eea854`，含当时尚未提交的实现。实际应用 SHA-256 `82a72aac203a3894b640123e92183c58dffba47bb5742d9e00920c17a7f0fe8c`，入口 HTML 为 `e21547526e0767270f974cf9eefa207e351cb257aa7f00d2d88ac2b2f3a00a63`，目录数据为 `a5b2aff397a0c5381d7f045a401e02e58062623e022fb56a2577b3fdff1a552c`。1440、390、320 px 各开一个新账本完成角色预检。 [本机快照入口](http://127.0.0.1:53457/journeys/index.html#16-content-reader) · [浏览器证据](evidence/content-pack-handover-draft-82a72aa.json) |
| **新版冻结** `fa692e894aa3e8ac562912f68478d678920de0a7` | 角色 16 在 1440、390、320 px 分别用空账本重跑以下步骤；归档 SHA-256 `f3c874086a654c85add32692402f0603e16638cb7681260b6c750a99bcdc452c`。应用、入口 HTML、目录和清单的 HTTP 响应均为 200，散列与冻结清单一致，应用 SHA-256 `d46ba3e3a9fda10750becf9acf6043ffb57df8dab7919bfe00f0cfd2fabb23e0`。由独立验收记录新冻结包二审。 [新版冻结入口](http://127.0.0.1:8933/journeys/index.html#16-content-reader) · [浏览器证据](evidence/content-pack-handover-frozen-fa692e8.json) |

## C04.10 · 两个钱包，同一 Soul

| 时点与操作 | 实际结果及权限边界 |
| --- | --- |
| 从角色目录打开 H5，切 **OC Owner**，经 **My Souls → Manage → Access** 为 Starfarer 的 Character 定价 2.00 demo USDC／24 小时。切 **Market Buyer → Soul Character → Buy reading access**，核对 Kind、价格与时长后签名。 | 内容回执 `REQ-00102/1/1`，读者余额 100→98，获得本对象的 Character 读取。点 **Read unlocked content → Download soul.md** 实际取得 820 字节，Memory 仍受限，读者钱包持有 Soul 与 Pack 均为零。 [内容付款回执](screens/pack-content-handover/new-freeze-reader-receipt.png) |
| 切 **OC Owner**，对 `PACK-ARCHIVE` 指定目标 `SOUL-DEMO-TINY`，核对 `MAKER-TINY · V1` 后付 4.00。点 **Open Soul wardrobe → Gear slot** 并实装。 | Pack 回执 `REQ-00104/1/1` 对应 `PASS-00105`。新版冻结包显示 Bound Soul。旧冻结版凭证位于 OC Owner 钱包，购买后另附加定义再实装。 [新版 Pack 回执](screens/pack-content-handover/new-freeze-pack-receipt.png) · [旧版钱包 Pack](screens/pack-content-handover/frozen-seller-wallet-pack.png) |
| 卖家从卡片 **Sell** 挂牌 14.00。切 **Market Buyer** 审核并成交，从 **Manage** 进入原 Soul。 | 同一 Starfarer 持有期 0→1，买家余额 98→84。内容的旧读权和旧报价从当前持有期清除。买家可凭当前持有人权限下载同一文件，文件 SHA-256 一致，Access 只显示当前授权。 [新版成交回执](screens/pack-content-handover/new-freeze-sale-receipt.png) · [买家当前 Access](screens/pack-content-handover/new-freeze-buyer-access.png) |
| 新持有人从当前 Pack 入口打开同一 Soul 衣柜并刷新。 | 新版冻结包读到同一 `PASS-00105` 与 **Current · Archive Expedition Pack**。买家改穿 Phantom Scope B，再换回 Archive Expedition Pack，刷新后读回原 Pass 与当前穿戴。两次换装各有 0.02 手续费，余额 84.00→83.96，全部操作只产生一笔付费 Pack 购买。旧冻结版的卖家保有钱包 Pass，买家看到新的购买入口。 [新版原 Pass](screens/pack-content-handover/new-freeze-buyer-pack.png) · [新版原穿戴](screens/pack-content-handover/new-freeze-buyer-wearing.png) · [重新装备后刷新](screens/pack-content-handover/new-freeze-buyer-reapplied-pack.png) · [旧版买家报价](screens/pack-content-handover/frozen-buyer-pack-offer.png) |
| 双方分别打开旧回执，再查当前内容与衣柜。 | Market Buyer 可查自己旧内容回执，此时打开文件靠当前持有人权限。OC Owner 可查自己的原 Pack 回执，但同一 Soul 当前 Character 已锁定，旧 Pack 回执上的 **Open Soul wardrobe** 最终落到当前持有人门禁。两个钱包互查对方的原付款回执均被拦截。 [卖家原 Pack 回执](screens/pack-content-handover/new-freeze-seller-old-pack-receipt.png) · [原回执打开衣柜](screens/pack-content-handover/new-freeze-seller-wardrobe-denied.png) · [卖家 Character 锁定](screens/pack-content-handover/new-freeze-seller-character-locked.png) |

在新界面验收时分别确认三个问题。**Access** 显示当前内容资格和旧内容付款的历史状态。**Wardrobe** 显示当前 Soul 已购 Pack 和原穿戴。**Saved requests** 仍让原付款钱包查询各自的回执。新版冻结包里原卖家回执仍显示 **Open Soul wardrobe**，点击才看到门禁。验收时应按当前持有人给出可用动作，例如显示 **View Soul details** 并在回执标明该 Pack 随 Soul 交付。原内容回执也需要显示当前读取来源，防止把买家当前的 owner 权限误判成旧付费仍有效。

沿用角色 16 的 C04.09 作为第三钱包对照，验证读者即使不是成交买方，旧 Grant 与付费读权也会随持有期失效。内置 Character 付费属于这套 H5 演示能力，真实付费访问以可购买的受保护 Sprite 或该部署允许的 Kind 复验。旧钱包 Pass 到 Soul 的归属迁移、旧购买的款项与回执处理仍待已定策略。 [逐屏原型 C04.10](prototype/index.html#C04.10) · [交接](handoff.md)
