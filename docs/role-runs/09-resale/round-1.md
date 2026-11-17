# 09 · 二手 Soul 买家 · 第一轮实测

2026-11-09 · Soulidity H5 **v1.3.1** · 基线 `4709aaa` · 分支 `codex/role-09-resale`

TINY Starfarer 的挂牌、交割和双方资产隔离通过。Collection Right 交割和管理权限隔离通过。Collection 的预置成员 Wayfinder 成交时，当前 Right 持有人未收到应有的 Collection royalty。正常发行的成员对照成交后，当前 Right 持有人收到了分账。

## 入口与环境

- [原私有 H5 · Archive Expedition Pack](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/so/pack/PACK-ARCHIVE) 需要站点权限。未登录的只读探测返回 HTTP 401。以下操作和截图均来自本地。
- 在本工作树运行 `python3 -m http.server 8769 --bind 127.0.0.1 --directory dist`，从全新浏览器配置打开 [本地 Pack](http://127.0.0.1:8769/#/so/pack/PACK-ARCHIVE)。后续可直达 [Starfarer](http://127.0.0.1:8769/#/so/soul/SOUL-DEMO-TINY)、[衣柜](http://127.0.0.1:8769/#/so/wardrobe/SOUL-DEMO-TINY)、[Collection Right](http://127.0.0.1:8769/#/so/collection/COLL-ARCHIVE)。
- 实测用Playwright 驱动的全新 Chromium 会话（Chrome 156.0.8078.80），同一标签页通过页头的 Demo wallet 切换角色，交易均经界面提交和确认。下文的持有期、装备引用、使用计数和收益同时用本地账本读回核对。服务提供的 `dist/app.js` SHA-256 为 `4cd0f938934419c9ea4d339761c8d7ed5ae94929074b19982d0660660adda6ab`。模型测试 16 项通过。

| 演示钱包 | 钱包标识（缩写） | 本次操作 |
| --- | --- | --- |
| OC Owner | `0xa1a1…a1a1` | 买 Pack 和 Component，给 Starfarer 装备并挂牌。之后独立买入 Collection 成员用于核对分账 |
| Market Buyer | `0xd4d4…d4d4` | 二手买入 Starfarer，再买入 Collection Right |
| Maker Creator | `0xcaca…caca` | Collection 创建者和原 Right 持有人。确认成交后仍有 Add member，用普通发行流程做分账对照 |

## 1. 卖家买 Pack、附加并保存搭配

1. 切到 **OC Owner**，在 Pack 入口核对 `PACK-ARCHIVE`、`TINY man · V1`、一次性 `4.00 demo USDC` 和单列的 `Player Complete · Unlimited free`。点 **Review Pack purchase → Approve and continue**。回执 `REQ-00101` 显示 OC Owner 的 `PASS-00102`。
2. 点 **Return to original page → Open Wardrobe · TINY Starfarer → Attach Pack definition → Approve and continue**。回执 `REQ-00103` 确认附加。读回 Gear 仍是原来的 Archive Visor A。返回衣柜，点 **Choose slot for this Style**，在 Gear 选 **Archive Expedition Pack → Review & apply look → Review equipment request → Approve and continue**。应用回执为 `REQ-00104`，Gear 才变成 Pack 样式。
3. 为了同时检查独立资产，仍用 OC Owner 打开 [Arctic Vanguard B](http://127.0.0.1:8769/#/so/item/ITEM-BODY-B)，点 **Buy Component → Prepare purchase request → Approve and continue**（`REQ-00105`，`3.50 demo USDC`）。回衣柜选 **Body**，在 **Wallet components** 的 `ITEM-BODY-B` 行点 **Select Style**，选第一项样式和 **Original** 颜色，点 **Try component**，按同样流程应用（`REQ-00106`）。从 Wallet components 选，才能验证独立 Item 实例的归属。
4. 打开 **Unlock private loadouts**，输入 `Seller Expedition`，点 **Save current loadout**，连续确认两步（`REQ-00107`）。回衣柜重新解锁，看到已保存的两槽搭配。此时 Equipment revision 为 4，Gear 引用 `PACK-ARCHIVE`，Body 引用 `ITEM-BODY-B`，Pack 的 Player Complete 使用记录为空。

[01 · Pack 报价](01-pack-offer.jpg) · [02 · Pack 购买回执](02-pack-receipt.jpg)

![03 · 卖家 Gear、Pack 附加及已保存搭配](03-seller-attached-equipped-saved.jpg)

## 2. 挂牌与交割

1. 进 Starfarer 详情，点 **List Soul**，填 `10.00`。报价显示装备修订 4，列出 **body · ITEM-BODY-B** 和 **gear · PACK-ARCHIVE**。点 **Continue to wallet review → Cancel review**，回衣柜确认 Gear 仍在，账本中持有人、报价、装备、附加和搭配均与审核前一致。
2. 回详情，点 **Resume market request → Resume original request → Approve and continue**，原请求 `REQ-00109` 成功。此时仍属 OC Owner，持有期 0、装备修订 5，衣柜只读，Body 和 Gear 已空。Pack 仍标为 **Attached**，原私有搭配仍在卖家当期，独立 Component 和原 pass 仍属卖家。
3. 在同一标签切到 **Market Buyer**，回同一 Starfarer 详情，点 **Buy Soul → Prepare purchase request → Approve and continue**。核对买家支付 `10.00`、卖家所得 `9.05`、创作者版税 `0.50`、Maker 版税 `0.20`、协议费 `0.25 demo USDC`。成交回执 `REQ-00110`。卖家也是 Soul 创作者，所以卖家待提收益增加 `9.55`。买家余额从 `100.00` 降到 `90.00`。

[04 · 挂牌卸装清单](04-listing-review.jpg) · [05 · 二手买家报价](05-buyer-quote.jpg) · [06 · Soul 交割回执](06-soul-receipt.jpg)

## 3. 两边钱包读回

1. 买家从回执点 **View asset → Wardrobe**。详情为 **Market Buyer**，持有期由 0 到 1，装备修订为 6。原封面、`SOUL-DEMO-TINY`、`OC-DEMO-TINY`、`STATE-DEMO-TINY` 和 `MAKER-TINY · V1` 一致，Wardrobe 显示 **Permanently enabled**。进 **Open Wardrobe**，确认 Body 和 Gear 为空，Background、Face、Mouth、Eye、Hair 五个固定层保留。
2. 买家在 Gear 查看 **Maker and attached Pack Styles**，原 `Archive Expedition Pack` 项消失。截图里仍有 Maker 自带的 `Expedition Gear C`，它与付费 Pack 样式共用示例图片，验收时以条目名称和 Pack 访问状态为准。点 **Browse Pack access** 选同一个 Pack，显示 **Access required**。买家解锁 **Named loadouts**，显示 **No saved loadouts yet.**。点 **Open Pack offer** 并刷新，仍显示 **Review Pack purchase**。`My Souls → Souls` 有 Starfarer，`Pack access` 是 0，`Components` 是 0。
3. 切回 **OC Owner**。其 `My Souls → Souls` 是 0，`Pack access` 仍有 **PASS-00102**，`Components` 仍有 **ITEM-BODY-B**。直达旧衣柜只显示 **Connect the current owner to view or change equipped appearance.**。用 `My Souls → Activity` 的 **Approve private library update** 可打开原 `REQ-00107` 两段确认回执，买家的 Activity 没有这条记录。

[07 · 新持有人、V1 和永久衣柜](07-buyer-soul-wardrobe.jpg) · [09 · 卖家的原 pass](09-seller-pack-wallet.jpg) · [10 · 卖家历史回执](10-seller-history-receipt.jpg)

![08 · 买家的 Gear、Pack 访问状态和空搭配库](08-buyer-empty-gear-pack-library.jpg)

## 4. Collection Right 归属与分账

1. 仍用 **Market Buyer** 进 [TINY Archive Couriers](http://127.0.0.1:8769/#/so/collection/COLL-ARCHIVE)，点 **Buy Collection Right → Prepare purchase request → Approve and continue**。支付 `18.00 demo USDC`，回执 `REQ-00111` 交付 `COLL-ARCHIVE`。买家余额变为 `72.00`，`My Souls → Collections` 显示 **Right holder**，其 Soul 数仍为 1。
2. Collection 详情显示 **Right holder · Market Buyer**、**Creator · Maker Creator**、成员数仍为 1/6、Collection royalty 为 5%。买家没有 **Add member**，直达 [新增成员页](http://127.0.0.1:8769/#/so/create/member/COLL-ARCHIVE) 也显示 **Only the Collection creator can add members while there is capacity.**。切回 Maker Creator，**Add member** 仍可用。此时 Collection 中原有的 `SOUL-WAYFINDER` 完整读回一致，持有人仍是 Maker Creator。
3. **发现缺陷**。上述 Right 成交后，切到 **OC Owner**，从 Collection 成员卡打开已挂牌的 [TINY Wayfinder](http://127.0.0.1:8769/#/so/soul/SOUL-WAYFINDER)，点 **Buy Soul**。报价 `12.00 demo USDC`，但 **Collection royalty** 为 `0.00`。确认独立买入 Wayfinder（`REQ-00112`）后，Market Buyer 仍持有 Right，其待提收益为 `0.00`。预置账本的 `COLL-ARCHIVE.members` 包含 Wayfinder，但 Wayfinder 缺少 `collectionId` 和 `collectionRoyalty`。Soul 的报价和分账都读取 Soul 侧的归属字段。
4. **对照通过**。切到 **Maker Creator**，从 Collection 详情点 **Add member → Use Wayfinder sample**，改名 `Royalty control member`，两次 **Continue** 后点 **Review fees & continue**，批准两步，得到 `SOUL-00114`（`REQ-00113`）。给新成员单独 **List Soul**，挂牌 `12.00`。切到 **OC Owner**，点 **Buy Soul**，报价的 **Collection royalty** 为 `0.60 demo USDC`。确认成交（`REQ-00116`）后，Market Buyer 待提收益增加 `0.60`，新成员归 OC Owner。

[11 · Collection Right 报价](11-collection-right-quote.jpg) · [12 · Right 与 Creator 分属两个钱包](12-collection-right-new-holder.jpg) · [13 · 买家直达新增成员页被拦截](13-collection-right-buyer-add-blocked.jpg) · [14 · 创建者仍可 Add member](14-collection-creator-keeps-add.jpg)

[15 · 预置 Wayfinder 的 0.00 版税](15-seeded-member-royalty-quote.jpg) · [16 · 新发成员的 0.60 对照报价](16-new-member-royalty-quote.jpg) · [17 · 预置成员成交后 Right 钱包待提为 0.00](17-right-wallet-after-seeded-sale.jpg) · [18 · 对照成交后 Right 钱包待提为 0.60](18-right-wallet-after-control-sale.jpg)

## 第二轮独立复验

1. 用新配置从 Pack 入口重走第 1–3 节。分三次检查 Gear、附加及搭配。取消挂牌审核时三者保留。确认同一挂牌请求时 Gear 与独立 Body 卸下，附加和搭配仍留在卖家当期。买家交割后附加和搭配清空，原固定层和 V1 仍在，卖家保留原 pass、独立 Item 和 Activity 回执。
2. 先用 **Market Buyer** 买下 `COLL-ARCHIVE`，核对 Wayfinder 仍由 Maker Creator 持有，买家直达新增成员页被拦截。再切到 **OC Owner**，从成员卡买入仍按 `12.00` 挂牌的预置 `SOUL-WAYFINDER`。预期报价显示 5% 即 `0.60 demo USDC`，成交只交付 Wayfinder，**Market Buyer** 的 **My Souls → Activity → Available** 增加 `0.60`，Right 和 Add member 权限仍各归原钱包。另做一次用 **Add member** 发行并独立出售的新成员作为对照。
