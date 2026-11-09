# 18 · Soul 卖家 · Starfarer 从管理到收款

2026-11-09 · Soulidity H5 v1.4.0 · 角色工作树 `codex/role-18-soul-seller`

**起点** [TINY Starfarer 管理详情](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/so/soul/SOUL-DEMO-TINY) · [本地同路由](http://127.0.0.1:8808/#/so/soul/SOUL-DEMO-TINY)。打开顶栏钱包，切到 **OC Owner**（`0xa1a1…a1a1`），从 **My Souls → Owned → TINY Starfarer → Manage** 进入。新账本默认连接 Maker Creator，切到持有人后才出现 **Open Wardrobe** 和 **List Soul**。

当前 H5 在 Owned 的未挂牌行提供 **Sell**，打开既有挂牌表单，再由卖家继续钱包审核。挂牌后用 **Manage listing** 定位同一 Soul 的 **Change price** 与 **Delist**。下文保留 v1.4.0 实跑的详情路径。

卖家要先核对出售范围，再用同一个 Soul 完成挂牌、撤单、改价、成交和提现。只有当前持有的 OC Owner 能管理这笔挂牌。**Market Buyer**（`0xd4d4…d4d4`）只在报价与交付时接手，成交后回 OC Owner 核对资产和收益。金额均为浏览器演示账本中的 demo USDC。

## 走查条件

- 在角色工作树运行 `python3 -m http.server 8808 --bind 127.0.0.1 --directory outputs/round-2-v1.4.0/dist`。实际请求首页和 `/app.js` 均为 HTTP 200。发布构建 `d92cd1b` 的 HTTP 响应 SHA-256 为 `d38d0d0370ec5e7774ccb7a6d3564b070b3d8b0f85256e7e734894f263d3582e`。
- Playwright 使用 Chrome 156.0.8078.80 的全新隔离上下文，桌面为 1280 × 940 CSS px。交易、钱包切换和回执查询都通过 H5 控件完成，读回账本核对状态。手机复验使用另一隔离上下文和 iPhone 13 的 390 × 664 CSS px 模拟视口，从桌面挂牌前账本副本开始，经挂牌表单进入钱包审核并取消。表单宽度无溢出，向下滚动可到确认按钮，取消后读回装备未变。
- 实证图来自发布版，目标图中标有 **TARGET PREVIEW** 的内容来自临时 DOM 预览。预览沿用发布版的导航、控件、配色和原素材，截图中的目标按钮通过下文的链接说明去向。原界面对照采用确认手册中的 `so40-sell-price`、`so41-sell-authorize`、`so49-update-price`、`so50-delist`、`so47-my-activity` 与 `so52-native-sell`。请求 ID 只在各自的演示账本中可打开。[组件来源](../../../SOURCES.md)

## 逐屏旅程

主线 [P01 管理](#p01) → [P02 挂牌影响](#p02) → [P03 钱包确认](#p03) → [P04 撤单结果](#p04) → [P05 改价](#p05) → [P06 买家换价](#p06) → [P07 买入交付](#p07) → [P08 卖家收款](#p08)。

### P01

![目标 P01 卖家管理页汇总 V1、两槽占用、Pack 和私有搭配](prototypes/01-seller-overview.png)

**管理页 · 补设计。** 保留原图、持有人、**Open Wardrobe**、**List Soul**，在挂牌按钮前补一块待售检查。卖家能在同一屏核对 `MAKER-TINY · V1`、装备修订、Pack 钱包凭证、当期附加和已保存搭配。

1. 初始 `SOUL-DEMO-TINY` 未挂牌，`OC-DEMO-TINY`、`STATE-DEMO-TINY` 和永久衣柜已存在。装备修订 1，Body 和 Gear 是 Maker 预置样式，卖家余额 100.00。
2. **Open Wardrobe → Find paid and free Packs → Archive Expedition Pack → Review Pack purchase → Approve and continue**，付 4.00，得到 `PASS-00102`（`REQ-00101`）。回执 **Open Pack release → Open Wardrobe · TINY Starfarer → Attach Pack definition**，确认 `REQ-00103`。**Choose slot for this Style → Archive Expedition Pack → Replace selected**，Gear 才换上 Pack 样式。附加和装备后，Pack 的 Player Complete 用量仍为空。
3. **Component Market → Arctic Vanguard B → Buy Component → Prepare purchase request → Approve and continue**，付 3.50 获得 `ITEM-BODY-B`（`REQ-00105`）。从 Item 详情的 **TINY Starfarer · Wardrobe → Body slot → Select Style → Equip component** 装备它。衣柜点 **Unlock private loadouts**，输入 `Seller Expedition`，再点 **Save current loadout** 并确认两次，得到保存回执 `REQ-00107`。
4. 衣柜显示 Body 为独立 Item，Gear 为 Pack 样式，Pack 标为 **Attached**，私有库有一套搭配。展开 **Soul and source details** 可核对 V1 和 Soul / State。此时装备修订 4，余额 92.40。**Soul details → Overview → List Soul** 进入 [P02](#p02)。看不到卖家控件时回顶栏切 OC Owner。 [衣柜实证](screens/01-prepared-wardrobe.png)

### P02

![目标 P02 原挂牌表单补齐卸下清单、钱包留存和成交边界](prototypes/02-listing-impact.png)

**挂牌影响 · 补设计。** 出售对象为 Soul，报价填 **10.00**。原审核列出修订 4 和卸下的两槽，目标图把不同对象的去向放到价格旁，仍使用原范围选项和 **Continue to wallet review**。

| 对象 | 确认挂牌 | 成交 |
| --- | --- | --- |
| Starfarer、原图、五个固定层、绑定 V1 和永久衣柜 | 仍归 OC Owner，挂牌中衣柜装备写入锁定 | 同一 Soul 交给 Market Buyer |
| Body 的 `ITEM-BODY-B` | 清掉占用，Item 回到卖家可单独管理的库存 | 留在 OC Owner 的 **Components** |
| Gear 的 Pack 样式 | 从 Gear 卸下，当前附加定义仍在 | 附加定义随卖家持有期结束而清理，`PASS-00102` 留在卖家 **Pack access** |
| `Seller Expedition` | 保留在卖家当期私有库 | 新持有期从空库开始，卖家可查原保存回执 |

**Cancel** 或右上角关闭回 [P01](#p01)，尚未生成钱包请求。**Continue to wallet review** 进入 [P03](#p03)。手机实测点进钱包审核后执行取消。 [手机原表单实证](screens/02-mobile-list-review.png)

### P03

![目标 P03 沿用原钱包审核页，确认或取消本次挂牌](prototypes/03-wallet-approval.png)

**钱包审核 · 沿用发布版。** 核对 `REQ-00109` 的钱包为 OC Owner，费用 0.02，装备修订 4，卸下清单与 [P02](#p02) 一致。桌面实测先点 **Cancel review**，回执显示 **Review cancelled / 0 of 1 confirmed**。回原详情进入衣柜，两件装备、Pack 附加、私有搭配都保留，修订和余额仍为 4、92.40。

从原详情点 **Resume market request → Resume original request → Approve and continue**，完成同一 `REQ-00109`。**View asset** 回详情看见 **Listed · 10.00**，**Open Wardrobe** 看见 Body、Gear 为空且装备按钮禁用，固定层仍可见。修订升至 5，所有权仍为 OC Owner。回详情点 **Delist → Continue to wallet review → Approve and continue** 到 [P04](#p04)。结果未知时从原钱包打开 **Saved requests**，用 **Query original transaction** 核对原请求。 [取消审核实证](screens/03-cancelled-review.png)

### P04

![目标 P04 沿用原撤单成功回执及返回资产入口](prototypes/04-delist-receipt.png)

**撤单回执 · 沿用发布版。** `REQ-00110` 确认后点 **View asset**。挂牌价消失，**List Soul** 重新出现。再点 **Open Wardrobe**，Body 和 Gear 仍为空，修订仍为 5，原持有人、Pack 附加、私有搭配和钱包凭证均保留。试选 **Arctic Vanguard B**，确认 **Equip selected** 已可用，本轮点 **Cancel try-on** 回到空槽。撤单在钱包审核失败时从原卖家请求回查，先看挂牌状态再决定是否续办。

回详情再 **List Soul**，按 10.00 确认 `REQ-00111`，装备修订变为 6。切 Market Buyer，点 **Buy Soul → Prepare purchase request**，停在 10.00 的旧请求 `REQ-00112`。切回 OC Owner 后，买家请求页要求切回准备请求的钱包。回 Soul 详情点 **Change price** 进入 [P05](#p05)。 [撤单后空槽实证](screens/04-delisted-empty.png)

### P05

![目标 P05 沿用改价弹窗，复核 12.00 与分账](prototypes/05-change-price.png)

**改价 · 沿用发布版。** 卖家把 10.00 改成 **12.00**。**Continue to wallet review → Approve and continue** 确认 `REQ-00113`，**View asset** 回详情读回 12.00。挂牌修订从 3 到 4，装备修订仍为 6，Soul 仍归 OC Owner。审核前可 **Cancel** 回原挂牌。若提交结果不明，先在原卖家请求查回执，再刷新详情核对实际标价。

把同一 Soul 详情交给 Market Buyer。买家切回自己的钱包后点 **Resume market request**，仍进入原 10.00 的 `REQ-00112`。点 **Approve and continue** 后到 [P06](#p06)。 [改价实证](screens/05-reprice.png)

### P06

![目标 P06 旧报价失效，显示零扣款和重开当前报价的入口](prototypes/06-refresh-buyer-quote.png)

**旧买价恢复 · 补设计。** 发布版提示 **Listing changed. Open a fresh quote.**，旧请求为 **Confirmed failure / 0 of 1 confirmed**，没有回执。买家余额仍为 100.00，Soul 仍归卖家，卖家待提收益仍为 0.00。现版依次点 **Stop retrying request → Confirm stop retrying → Return to original page → Buy Soul**，才能发起新报价。只恢复原请求会继续使用旧价。

目标图将明确失败后的路径合并为 **Open current quote**。先归档旧请求，再读同一 Soul 的最新挂牌并打开 [P07](#p07)。此步只打开报价，买家在新请求中另行确认。**Return to Soul** 回详情。若标价继续变动，重新展示当前价格并等待买家确认。若已撤单或成交，回资产详情展示最新状态。签后结果未知时保留查原请求的路径，待读回后再处理。 [旧报价被拒实证](screens/06-stale-buyer.png)

### P07

![目标 P07 沿用买家 12.00 新报价，核对交付及分账](prototypes/07-fresh-purchase.png)

**新报价及交付 · 沿用发布版。** 买家看到 **Buyer pays 12.00**、**Seller proceeds 10.86**。**Cancel** 回详情。**Prepare purchase request → Approve and continue** 生成并确认新请求 `REQ-00114`。收据显示 **Buy Soul · Success**，买家余额为 88.00。若确认时报报价已变，走 [P06](#p06)。若结果未知，留在原钱包查询这笔请求。

**View asset → Wardrobe** 核对当前持有人变为 Market Buyer，持有期 0 → 1，装备修订 6 → 7，永久衣柜绑定 V1。**Open Wardrobe** 后两槽为空，固定层可见，私有库解锁后显示 **No saved loadouts yet.**，Pack 显示 **Access required**。随后切回 OC Owner，进入 **My Souls → Activity** 到 [P08](#p08)。 [买家交付实证](screens/07-buyer-delivery.png)

### P08

![目标 P08 卖家钱包分开展示成交所得、版税、留存资产及提现入口](prototypes/08-seller-settlement.png)

**卖家收款 · 补设计。** 实测成交后 OC Owner 的 **Souls** 为 0，**Pack access** 仍显示 `PASS-00102`，**Components** 仍持有 `ITEM-BODY-B`。打开 Item 详情显示 **Holder · OC Owner** 和 **List Component**，装备占用提示消失。**Activity → Approve private library update** 打开卖家自己的 `REQ-00107` 原保存回执。Market Buyer 打开同一请求时被要求切回准备钱包。成交的 **Buy Soul** 回执归买家，当前卖家 Activity 显示卖家自己的挂牌、撤单、改价和搭配请求。目标图在这些记录上方补卖家自己的成交摘要。

- 成交价 12.00，卖家所得 10.86，另有 0.60 Soul 创作者版税也归 OC Owner。Maker 版税 0.24，协议费 0.30，Collection 版税 0.00。卖家的 **Available** 由 0.00 增至 **11.46**，普通余额在提现前为 92.32。两次挂牌、撤单、改价各扣 0.02。
- **Pack access** 和 **Components** 分别回钱包留存资产页，**View sold Soul** 去已售详情，Activity 的历史行回原回执。切错钱包时用原准备钱包打开 **Saved requests**。
- **Withdraw earnings → Approve and continue → Return to original page**，`REQ-00115` 完成。刷新后 **Available 0.00**、**Previously withdrawn 11.46**，余额 **103.78**，提现按钮禁用。若确认后结果未知，从 OC Owner 的原请求查回执，再用这三项余额核对是否已经入账。 [卖家提现实证](screens/08-seller-withdrawal.png)

## 复验清单

| 分支 | 通过条件 | 发布版实证 |
| --- | --- | --- |
| 取消挂牌审核 | 原请求 0 确认，修订 4，两槽仍穿戴，余额 92.40。原请求可继续 | [03 取消回执](screens/03-cancelled-review.png) |
| 确认挂牌再撤单 | 确认挂牌才卸下，撤单后仍为空槽且可以重新装备，所有权仍归卖家 | [04 撤单后衣柜](screens/04-delisted-empty.png) |
| 改价遇到旧请求 | 10.00 旧请求失败且零扣款，归档后 12.00 新请求才成交 | [05 卖家改价](screens/05-reprice.png) · [06 旧请求失败](screens/06-stale-buyer.png) |
| 买家可使用交付 | 同一个 Soul 和 V1 衣柜交付，买家自己的空槽和私有库可打开 | [07 买家 Wardrobe](screens/07-buyer-delivery.png) |
| 卖家完成收款 | Pack、Item、历史归原钱包，可提 11.46 实际转入余额，刷新后可读回 | [08 提现后钱包](screens/08-seller-withdrawal.png) |
