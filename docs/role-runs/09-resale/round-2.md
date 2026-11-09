# 09 · 二手 Soul 买家 · 第二轮独立复验

2026-11-09 · Soulidity H5 **v1.4.0** · 总任务修复提交 `d92cd1b0267db7e8e4d000b69c21810f387918a8`

**通过。** Starfarer 转售及双方钱包隔离通过。预置 `SOUL-WAYFINDER` 的 Collection royalty 报价为 **0.60 demo USDC**，Right 持有人可提收益实际增加 **0.60 demo USDC**。新增成员权限仍归 Maker Creator。

## 全新会话复跑 · 2026-11-09 23:36（UTC+3）

在 `09-resale` 工作树用 `python3 -m http.server 8899 --bind 127.0.0.1 --directory outputs/round-2-v1.4.0/dist` 启动总任务交付版。HTTP 读回的 `app.js`、`index.html` 和 `theme.css` 与 `d92cd1b` 中的构建文件一致。用 Chromium `156.0.8078.80` 开全新 Playwright 上下文（1440 × 1000），确认无 cookie 和站点存储，进入 Pack 后的演示账本也没有历史请求。全程只访问本地服务；通过界面操作，另读回本地账本和回执核对。下表和图均来自这次复跑，金额单位为 demo USDC。

| 检查 | 复跑结果 | 新截图 |
| --- | --- | --- |
| Pack、装备与挂牌 | OC Owner 花 `4.00` 买入 `PACK-ARCHIVE`，收到 `PASS-00102`（`REQ-00101`）。附加后单独装 Gear，再装备独立 `ITEM-BODY-B` 并保存 `Seller Expedition`（`REQ-00107`）。取消挂牌审核时装备保留；恢复原 `REQ-00109` 并确认 `10.00` 挂牌后，Body/Gear 卸下，装备写入锁定。 | [Pack 回执](screens-round-2-replay/02-pack-receipt.jpg) · [挂牌卸装清单](screens-round-2-replay/06-listing-review.jpg) · [挂牌后空槽](screens-round-2-replay/08-listed-empty-slots.jpg) |
| Market Buyer 钱包 | `REQ-00110` 支付 `10.00`，余额 `100.00 → 90.00`，收到同一个 `SOUL-DEMO-TINY` 及固定层和 V1 永久衣柜。Body/Gear 为空，Pack access 和 Components 均为 0，私有搭配库为空，打不开卖家的保存回执。 | [买家钱包](screens-round-2-replay/buyer-owned-starfarer.jpg) · [Pack 和私有搭配](screens-round-2-replay/13-buyer-pack-and-library.jpg) |
| OC Owner 钱包 | Starfarer 移出钱包，`PASS-00102`、`ITEM-BODY-B` 和原私有搭配的历史回执仍在原钱包。Activity 显示该阶段待提收益 `9.55`。 | [卖家无 Soul](screens-round-2-replay/seller-no-soul.jpg) · [原 Pack pass](screens-round-2-replay/14-seller-pack-wallet.jpg) · [原 Component](screens-round-2-replay/15-seller-component-wallet.jpg) · [历史回执](screens-round-2-replay/16-seller-history-receipt.jpg) |
| Collection Right | Market Buyer 支付 `18.00` 买下 `COLL-ARCHIVE`（`REQ-00111`），余额变为 `72.00`。Right 与 Creator 分属 Market Buyer 和 Maker Creator；成员仍为 1/6，Wayfinder 尚归 Maker Creator。此时 Right 买家待提收益为 `0.00`。 | [Right 归属](screens-round-2-replay/18-collection-right-new-holder.jpg) · [成交前收益基线](screens-round-2-replay/right-earnings-before.jpg) |
| 预置 Wayfinder 与实收 | OC Owner 从 Collection 成员卡进入，花 `12.00` 买下同一 `SOUL-WAYFINDER`（`REQ-00112/1/1`）。报价的 **Collection royalty**、该请求的 Collection 分账和 Market Buyer 的 **Available 增量**均为 **`0.60 demo USDC`**（`12.00 × 5%`）。另列的 Soul creator royalty 也是 `0.60`，是不同的分账项。 | [Wayfinder 回执](screens-round-2-replay/21-wayfinder-receipt.jpg) · [Right 钱包实际入账](screens-round-2-replay/22-right-wallet-earnings.jpg) |
| 新增成员权限 | Wayfinder 转手后，Right 仍归 Market Buyer，Creator 仍为 Maker Creator。Market Buyer 无 **Add member**，直达新增路由也被拦截；OC Owner 接手 Wayfinder 后同样被拦截。Maker Creator 点 **Add member** 可进入该 Collection 的新增成员表单。 | [Right 持有人被拦截](screens-round-2-replay/right-holder-blocked-after-sale.jpg) · [创建者可进入表单](screens-round-2-replay/creator-member-form-after-sale.jpg) |
| 提取并刷新 | Market Buyer 提取这笔收益（`REQ-00113/1/1`），演示钱包余额从 `72.00` 到 **`72.60`**，已提 `0.60`，待提回到 `0.00`；刷新后金额保持，提取按钮禁用。 | [提取后的钱包](screens-round-2-replay/right-royalty-withdrawn.jpg) |

![本次复跑：预置 Wayfinder 的 Collection royalty 报价为 0.60 demo USDC](screens-round-2-replay/20-wayfinder-royalty-quote.jpg)

![本次复跑：Market Buyer 的待提收益实际增加 0.60 demo USDC](screens-round-2-replay/22-right-wallet-earnings.jpg)

## 原第二轮记录

### 构建与入口

在 `09-resale` 工作树启动 Python 静态服务，绑定 `127.0.0.1:8779`，使用总任务交付的 `outputs/round-2-v1.4.0/dist`。启动命令为 `python3 -m http.server 8779 --bind 127.0.0.1 --directory outputs/round-2-v1.4.0/dist`。HTTP 读回的 `app.js` SHA-256 为 `d38d0d0370ec5e7774ccb7a6d3564b070b3d8b0f85256e7e734894f263d3582e`。Chromium 156.0.8078.80 使用全新 Playwright 上下文，开始时没有浏览器存储。全程在同一标签切换演示钱包，按界面提交，并读回本地账本核对归属、报价和成交分账。首轮对照见 [round-1.md](round-1.md)。

[本地 Pack](http://127.0.0.1:8779/#/so/pack/PACK-ARCHIVE) · [Starfarer](http://127.0.0.1:8779/#/so/soul/SOUL-DEMO-TINY) · [Collection Right](http://127.0.0.1:8779/#/so/collection/COLL-ARCHIVE) · [原私有 H5 Pack 入口](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/so/pack/PACK-ARCHIVE)

| 演示钱包 | 钱包标识 | 本轮操作 |
| --- | --- | --- |
| OC Owner | `0xa1a1…a1a1` | 买 Pack 和独立 Body，给 Starfarer 装备并挂牌。随后单独买入预置 Wayfinder |
| Market Buyer | `0xd4d4…d4d4` | 买入 Starfarer 和 Collection Right，核对收款 |
| Maker Creator | `0xcaca…caca` | 预置 Wayfinder 的原持有人和 Collection 创建者，复验 Add member |

### Pack 与 Starfarer 转售

1. **OC Owner 买 Pack 并附加。** 打开 `PACK-ARCHIVE`，点 **Review Pack purchase → Approve and continue**，支付 `4.00 demo USDC`，收到 `PASS-00102`（`REQ-00101`）。点 **Open Wardrobe · TINY Starfarer → Attach Pack definition** 并确认（`REQ-00103`）。此时 Gear 仍是原样式。点 Pack 卡片的 **Choose slot for this Style** 切到 Gear，再选 **Archive Expedition Pack → Replace selected**（`REQ-00104`），槽位与立绘同步更新。
2. **装备独立 Body、保存搭配。** 在 `ITEM-BODY-B` 详情买入独立 Component（`REQ-00105`）。回衣柜点 **Body slot**，在 **Wallet components** 的独立 Item 行点 **Select Style → Equip component**（`REQ-00106`）。解锁 **Named loadouts**，以 **Save current loadout** 保存 `Seller Expedition` 并确认两段（`REQ-00107`）。衣柜读回两件装备和已保存搭配，装备修订为 4，Pack 的 Player Complete 使用记录为空。
3. **取消并恢复同一次挂牌。** 在 Starfarer 详情点 **List Soul**，输入 `10.00 demo USDC`，报价列出 Body 的 `ITEM-BODY-B`、Gear 的 `PACK-ARCHIVE` 和装备修订 4。钱包点 **Cancel review** 后，装备、附加和搭配均保留。回详情点 **Resume market request → Resume original request → Approve and continue**，原 `REQ-00109` 完成。此时 Body、Gear 为空，衣柜装备写入被禁用。卖家仍持有 Soul，修订为 5，Pack 附加和搭配仍在卖家当期。
4. **Market Buyer 买入并分别核对两边钱包。** 在同一标签切到 Market Buyer，回 Starfarer 详情点 **Buy Soul → Prepare purchase request → Approve and continue**（`REQ-00110`）。买家余额从 `100.00` 到 `90.00`。买家接手同一 `SOUL-DEMO-TINY`、`OC-DEMO-TINY`、`STATE-DEMO-TINY`、原封面、五个固定层和 `MAKER-TINY · V1` 永久衣柜，持有期从 0 到 1，装备修订为 6。

[Pack 购买回执](screens-round-2/02-pack-receipt.jpg) · [卖家两槽装备](screens-round-2/04-seller-equipped.jpg) · [附加与卖家搭配](screens-round-2/05-seller-attached-and-saved.jpg) · [挂牌卸装清单](screens-round-2/06-listing-review.jpg) · [取消审核](screens-round-2/07-listing-cancelled.jpg) · [挂牌后空槽](screens-round-2/08-listed-empty-slots.jpg) · [新持有人及 V1 永久衣柜](screens-round-2/11-buyer-soul-wardrobe.jpg)

| 成交后检查 | Market Buyer | OC Owner |
| --- | --- | --- |
| My Souls → Souls | 持有 Starfarer | 0 个 Soul |
| 当前装备、Pack 附加 | Body、Gear 为空，固定层仍可见。浏览原 Pack 显示 **Access required**，报价刷新后仍可发起购买 | 旧衣柜提示切换到当前持有人 |
| My Souls → Pack access / Components | 两处均为 0 | 原 `PASS-00102` 和 `ITEM-BODY-B` 仍在 |
| 私有搭配与回执 | 解锁后显示 **No saved loadouts yet.**。Activity 无卖家的保存记录，直达 `REQ-00107` 时提示切换到准备请求的钱包 | Activity 可打开 `REQ-00107` 原两段确认回执 |

[买家空槽和固定层](screens-round-2/12-buyer-empty-slots.jpg) · [Pack 访问与空搭配库](screens-round-2/13-buyer-pack-and-library.jpg) · [卖家原 Pack pass](screens-round-2/14-seller-pack-wallet.jpg) · [卖家独立 Component](screens-round-2/15-seller-component-wallet.jpg) · [卖家历史回执](screens-round-2/16-seller-history-receipt.jpg)

### Collection Right 与预置 Wayfinder

1. **Market Buyer** 打开 `COLL-ARCHIVE`，点 **Buy Collection Right → Prepare purchase request → Approve and continue**。支付 `18.00 demo USDC`（`REQ-00111`）。详情和钱包均显示 Market Buyer 持有 Right，Creator 仍是 Maker Creator，成员数是 1/6，Collection royalty 是 5%。预置 Wayfinder 此时仍由 Maker Creator 持有，买家的 Soul 数仍为 1。
2. 切 **OC Owner**，从 Collection 的成员卡打开预置 `SOUL-WAYFINDER`，点 **Buy Soul**。报价支付 `12.00`，**Collection royalty 为 0.60**。报价另外列出 Soul creator royalty `0.60`、协议费 `0.30`、卖家所得 `10.50 demo USDC`。确认 `REQ-00112` 后，Wayfinder 归 OC Owner，`COLL-ARCHIVE` 的 Right 仍归 Market Buyer。
3. 切 **Market Buyer**，打开 **My Souls → Activity**。**Available 从 0.00 增到 0.60 demo USDC**，与确认请求和账本的分账金额一致。首轮预置成员同价成交的报价和入账均为 0.00。
4. **Market Buyer** 在 Collection 页无法新增成员，直达 `#/so/create/member/COLL-ARCHIVE` 也被权限提示拦截。Wayfinder 成交后切到 **Maker Creator**，点击 **Add member** 能进入新增表单。

[Right 持有人与创建者](screens-round-2/18-collection-right-new-holder.jpg) · [Right 买家直达新增页被拦截](screens-round-2/19-collection-right-buyer-add-blocked.jpg) · [Wayfinder 成交回执](screens-round-2/21-wayfinder-receipt.jpg) · [创建者仍可 Add member](screens-round-2/23-creator-keeps-add-member.jpg)

![预置 Wayfinder 的 Collection royalty 报价为 0.60](screens-round-2/20-wayfinder-royalty-quote.jpg)

![Market Buyer 的待提收益实际增加 0.60](screens-round-2/22-right-wallet-earnings.jpg)
