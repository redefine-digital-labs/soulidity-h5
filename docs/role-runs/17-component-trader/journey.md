# 17 · 独立装备买家与转卖者

[从 Components 市场开始](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/so/market/components) · [本地复现入口](http://127.0.0.1:8807/#/so/market/components) · [逐屏点击原型](prototypes/index.html) · [实测记录](verification.json)

**成功条件**是同一件 Amber Signal Gear 从 Maker Creator 钱包进入 Market Buyer 的 Components，经 Gear 穿戴、确认卸装并挂牌，再进入 OC Owner 的 Components。原角色 TINY Signal Courier 仍归 Market Buyer，Gear 为空，Body、原图与 OC 身份可读回。OC Owner 有自己的 V1 Soul，可以持有这件 V2 装备，但衣柜会拦截穿戴。

## 开始状态与权限

| 对象或角色 | 开始状态和权限 |
| --- | --- |
| 独立装备 | 外部 Product `PRODUCT-00103` 定义 PNG 款式、准入及兼容目标 `MAKER-TINY · V2 / Gear`。实例 `ITEM-00106` 才有钱包持有人、报价和装备占用。开始由 Maker Creator 持有并以 5.50 demo USDC 挂牌 |
| Market Buyer `0xd4…d4` | 首次买家，随后为装备持有人与转卖者。持有未挂牌的 TINY Signal Courier，`SOUL-00109 / OC-00109 / STATE-00109`，绑定 V2，有 Gear 槽和 Maker 访问权限。Gear 初始为 Maker 自带的 Archive Visor A，衣柜修订 1 |
| OC Owner `0xa1…a1` | 转卖买家。持有 TINY Starfarer（`SOUL-DEMO-TINY`），绑定同一个 Maker 的 V1。与 Product 的作者身份共用演示钱包，Maker 的准入决定仍由 Maker Creator 执行 |
| Maker Creator `0xca…ca` | Maker 控制者，负责准入与撤销。也是第一次出售的 Item 持有人 |

2026-11-09 使用全新隔离的 Chrome 演示账本走查，主线状态均通过 H5 控件产生。桌面 1280 × 1120，另用触屏设备配置复验 390 × 844。实测基线为本地 v1.4.0（`d92cd1b`），`/app.js` HTTP 200，SHA-256 为 `d38d0d0370ec5e7774ccb7a6d3564b070b3d8b0f85256e7e734894f263d3582e`。线上入口在本次未登录检查中返回 HTTP 401，以下交易与截图来自本地演示。ID 由该次账本分配，已有操作的账本可能使用其他 ID。

<details>
<summary>从空账本准备同样的挂牌和两个版本</summary>

1. 在工作树启动 `python3 -m http.server 8807 --bind 127.0.0.1 --directory outputs/round-2-v1.4.0/dist`。打开市场，新浏览器默认 Maker Creator，种子市场有两件装备。为完整核对 Product、发行和准入，本次另外制作一件外部 Item。
2. Maker Creator 打开 [Maker 的 Composable Items](http://127.0.0.1:8807/#/ac/maker/MAKER-TINY/composable)，沿用 TINY man 的 Body 和 Gear 配置，点 `Publish → Continue to publish`，确认两阶段得到 V2（`REQ-00101`）。Starfarer 继续绑定 V1。
3. 切 OC Owner，到 [V2 Item Studio](http://127.0.0.1:8807/#/ac/items/MAKER-TINY/v2)。选 External Item、Gear，命名 Amber Signal Gear。上传发布包 `assets/wardrobe-demo/signal-amber.png`（800 × 800），款式 Amber signal，另加 Signal teal（`#2db7a3`）。`Review Item Product → Prepare storage and publication` 后确认三阶段，得到 `PRODUCT-00103`，准入为 Pending。
4. 切 Maker Creator，在 Product 页确认 `Review open admission`。切回 OC Owner，选 Maker Creator 作收件人，确认 `Review issuance`，从回执打开 `ITEM-00106`。切 Maker Creator，以 5.50 挂牌（`REQ-00107`）。
5. 切 Market Buyer，打开 [V2 Player](http://127.0.0.1:8807/#/ac/player/MAKER-TINY/v2)。`Start making → Identity`，填写 TINY Signal Courier，走 `Export & Complete → Player Complete`，确认两阶段（`REQ-00108`）。回到 Components 市场。

</details>

## 逐屏走查

| 屏 | H5 实际操作和读回 |
| --- | --- |
| **T01 市场** | Market → Components，搜索 `Amber Signal Gear`，点卡片。市场只列在售实例，5.50 是这件 Item 的报价。[目标画面](prototypes/t01-market.png) |
| **T02 Item 详情** | 核对 `Standalone Component`、`ITEM-00106`、`gear`、持有人和 `MAKER-TINY · V2`。点 `PRODUCT-00103` 进入定义页核对 `Open / Active`、确切版本及 Part，再回 Item 点 `Buy Component`。详情原有的兼容衣柜入口在买入前可访问，装备还没有进钱包。[实测详情](screens/e01-detail.png) · [目标画面](prototypes/t02-detail.png) |
| **T03 报价和签名** | `Review purchase` 中核对 Item、卖家、5.50、费用和交付范围。点 `Prepare purchase request` 进入钱包审核。用 Market Buyer 完成 `REQ-00110`，回执显示 `Delivered asset ITEM-00106`。本次实际经过拒签、同请求续办和签后查询，详见下文。[钱包审核与回执](screens/e03-first-purchase.png) · [目标画面](prototypes/t03-purchase.png) |
| **T04 到账** | 从回执点 `My Souls → Components`，看到该钱包持有同一 Item。实测下一步是 `View → TINY Signal Courier · Wardrobe`，衣柜打开 Gear。目标图把可用的 Gear 选款入口放到持有卡片上。[目标画面](prototypes/t04-wallet.png) |
| **T05 选款并装备** | 在 Gear 的 Wallet components 找到该 Item，点 `Select Style`，选 Amber signal / Signal teal，点 `Equip component`。v1.4.0 在原页直接确认并显示 `Equipment updated.`。也可先用 `Try component` 预览，取消试穿保留已确认选择。[目标画面](prototypes/t05-style.png) |
| **T06 使用结果** | 刷新并点 Gear，看到 `Current · Amber Signal Gear`、`ITEM-00106`、`Equipped here` 和修订 2。立绘显示新层，Body 保持 Archive Courier A。 `Query last equipment receipt` 可查 `REQ-00111`。从该钱包行点 `Item details` 回到同一实例。[目标画面](prototypes/t06-equipped.png) |
| **T07 确认卸装并挂牌** | 在 Item 详情点 `Review unequip and list`，输入 11.00。报价显示 TINY Signal Courier 的 Gear 将卸下。点 `Continue to wallet review`，此时 Gear 仍装备、Item 还未挂牌。用 `REQ-00112` 确认后，Item 仍归 Market Buyer、状态 Listed、Gear 为空、修订变为 3。此时 OC Owner 尚未收到 Item。[实测详情、报价及审核](screens/e04-relist.png) · [目标画面](prototypes/t07-list-review.png) |
| **T08 换手与两边读回** | 在 `List Component · Success` 点 `View asset`，确认报价 11.00。用顶部钱包切为 OC Owner，从 Components 市场打开同一 Item，点 `Buy Component → Prepare purchase request → Approve and continue`（`REQ-00113`）。回执和刷新后的 `My Souls → Components` 均显示 `ITEM-00106`，报价关闭。切回 Market Buyer，Components 已空，`My Souls → Souls → TINY Signal Courier → Wardrobe` 仍可打开，Gear 为空、修订仍为 3。卖方可提收益增加 10.725 demo USDC。[换钱包、报价、审核与回执](screens/e05-resale.png) · [卖家衣柜读回](screens/e06-seller-soul.png) · [目标画面](prototypes/t08-delivered.png) |

![已穿戴后刷新，衣柜显示同一个 Item ID、当前装备和修订 2](prototypes/t06-equipped.png)

![转卖后 OC Owner 的 Components 显示同一个 Item ID](prototypes/t08-delivered.png)

## 分支和恢复

- **有 Item，Soul 版本不匹配。** 主线买家 OC Owner 从 Components 打开该 Item，兼容区提示需要匹配的版本与 Part。再从 `My Souls → Owned → TINY Starfarer → Manage → Open Wardrobe → Gear` 查看。同为 `MAKER-TINY`，Starfarer 是 V1，Item 是 V2。钱包行显示 `Different Maker or release`，`Select Style` 禁用。返回 Components 可继续持有或打开 Item 交易。有匹配的 V2 Soul 时，从 Item 详情进入该 Soul 的 Gear。390 × 844 触屏配置复现同一提示与禁用状态，页面宽度 390，无横向溢出。[窄屏实测](screens/e08-mobile-incompatible.png)
- **准入撤销后仍可持有和转卖。** 从 T06 已装备的检查点复制演示账本到另一隔离会话。Maker Creator 在 `PRODUCT-00103` 确认 `Review revocation`。切回 Market Buyer，Gear 中原有层仍显示，衣柜仍为修订 2。点 `Unequip Gear` 后，Item 回到该钱包的未装备状态。同一个 V2 Gear 槽的 `Select Style` 禁用。持有人在 Item 详情以 9.00 挂牌，OC Owner 的购买报价明确提示撤销与新穿戴限制，仍能完成购买并在刷新后的 Components 读到 `ITEM-00106`（分支回执 `REQ-00115`）。该分支沿用检查点的序号，和主线回执分别阅读。[撤销后的购买报价](screens/e07-revoked-checkout.png)
- **拒签或签后未知。** 首次买入 `REQ-00110` 先模拟 `Decline signature`。刷新后点 `Resume original request`，再模拟 `Sign · result unknown`。两次均先保持 Maker Creator 持有。OC Owner 打开这条请求只能看到切钱包提示。切回准备钱包 Market Buyer，点 `Query original transaction`，原请求成功，扣款一次并交付同一 Item。也可从该钱包的 `Saved requests` 或 Item 的 `Resume market request` 找回原请求。[结果未知界面](screens/e02-recover.png)
- **取消挂牌审核。** 在 `REQ-00112` 点 `Cancel review`，账本保留装备修订 2、Gear 引用与未挂牌状态。点 `Resume original request` 回到同一审核后再确认。如果界面提示装备修订已变，用 `Refresh listing review` 重新核对当前 Gear、Item 和报价。该冲突恢复入口依据 v1.4.0 的请求页与 [角色验收](../../../ROLE-ACCEPTANCE.md)，本次实跑的是取消与续办。
- **验收读回。** 对照两次买入回执的 Delivered asset、两个钱包刷新后的 Components 和卖方衣柜。Item 的 Product 与实例 ID 都保留。挂牌只修改占用槽和衣柜修订，转卖只改变 Item 的持有人及报价状态。卖方 Soul 的 ID、OC ID、State ID、所有权周期、原图和其他槽位经账本核对均一致。[核验记录](verification.json)

## 目标图的控件与返回

[打开可点击画面](prototypes/index.html)。点击编号按钮按流程前进，页面下方也列出键盘可达的同名入口。目标图的产品控件、导航、立绘和素材沿用 H5。标为「补充」的内容只用临时浏览器 DOM 呈现。原手册对照 J42 Components 市场、J47 Component 挂牌、J48 Component 买入和原 Wardrobe，来源见 [SOURCES.md](../../../SOURCES.md) 与 [ROLE-JOURNEYS.md](../../../ROLE-JOURNEYS.md)。

| 目标图 | 取材 | 主控件 → 结果 | 返回与异常入口 |
| --- | --- | --- | --- |
| [T01 市场](prototypes/t01-market.png) | 沿用 | 卡片 → T02，识别 Item ID 和兼容范围 | 搜索不到时改搜索词或过滤器 |
| [T02 详情](prototypes/t02-detail.png) | 补充准入状态及匹配的 Soul 说明 | `Buy Component` → T03；Product ID 仍指向定义页 | `Component market` → T01；兼容区展示可用条件 |
| [T03 购买报价](prototypes/t03-purchase.png) | 补充接收钱包及交付位置 | `Prepare purchase request` → 钱包审核 → 成功回执 → T04 | `Cancel` → T02；结果未知查询原请求 |
| [T04 持有卡片](prototypes/t04-wallet.png) | 补充 `Choose Gear style` | 单个可用 Soul 时直达该 Gear 的 T05；`View` 查看实例 | 多个可用 Soul 时先选择目标；无可用目标时保留 `View`，并在详情说明限制 |
| [T05 选款](prototypes/t05-style.png) | 沿用 | `Equip component` → T06，原页刷新装备后显示确认结果 | `Cancel` 回衣柜；如有资格或占用冲突，回 Gear 钱包行检查 |
| [T06 已穿戴](prototypes/t06-equipped.png) | 沿用 | `Item details` → 实例详情 → 卸装报价 → T07；回执按钮可查装备确认 | 刷新核对当前装备，使用 Item 详情的衣柜入口返回 |
| [T07 挂牌审核](prototypes/t07-list-review.png) | 补充 Item、卖家钱包、将来交付范围、Soul ID 和 Gear 修订 | `Approve and continue` → 已挂牌，卖家仍持有；再切 OC Owner 买入 | `Cancel review` 保留占用；旧修订需重新报价 |
| [T08 新钱包到账](prototypes/t08-delivered.png) | 沿用 | 查看同一 Item；切回 Market Buyer 核对原 Soul | 未到账时先核对钱包及原买入回执；版本不匹配时从详情回 Components |
