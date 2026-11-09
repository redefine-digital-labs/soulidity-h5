# 17 · 独立装备买家与转卖者 · 汇总候选复跑

2026-11-09，冻结候选 `e272e25c77d5982c87e3b03c18e0b6afb172f670`。1440 × 1080 和 390 × 844 分别用全新 Chrome 156.0.8078.80 / Playwright 隔离会话跑完 V1 入口路线、V2 主线和撤销分支，390 使用触屏配置。另以 320 × 844 打开待确认的挂牌审核，审批与取消控件可纵向到达，页面宽度 320。两轮浏览器均无页面脚本异常。状态通过 H5 控件产生，撤销分支从已穿戴检查点复制独立账本。

[请求指定的角色入口](http://127.0.0.1:8759/journeys/index.html#17-component-trader) · [实际复跑的冻结入口](http://127.0.0.1:8809/journeys/index.html#17-component-trader) · [上一轮旅程](journey.md) · [既有目标图](prototypes/index.html)

8759 初检时两份指定响应均返回 HTTP 200 且指纹匹配。复检时，该端口的 `app.js` 仍匹配，角色入口 HTML 已变为 `4ac01a86cf7a8f0c070330648b143e97ad948037fd777b2b447598caf8d0ca08`。改从协调工作树的只读 `outputs/h5-18-candidate/preview-e272e25-verified` 启动独立端口 8809。以下为实际实跑的 HTTP 响应。

| 响应 | 状态 | SHA-256 |
| --- | --- | --- |
| `/app.js` | 200 | `5bbd450ddd3c977b6ca2c5f067bf6ee0f89761112d4d7368f0c985441151b687` |
| `/journeys/index.html` | 200 | `2d5c76e952445f9014d5066ed06f11e0513243f8f2f78d88c6a7820ae16683fb` |
| `/journeys/catalog.json` | 200 | `a2b53b5c21039ae7962ce8c3b611cb617201ec029f077b95e8a6026a435e7a9e` |

## 入口、权限与使用结果

**通过**买入、穿戴、取消和恢复挂牌、卸装挂牌、转卖、两钱包读回、V1 版本拦截和撤销后持有与转卖。**入口缺口**是角色起点可以直接跑 V1 种子路线，完整 V2 目标旅程必须先准备资产。**目标差异**集中在准入、收件和挂牌审核字段，以及 Components 的选款快捷入口，见下表。实际交易链路可完成。

1. 打开角色 17，点 **打开 H5 起点**。实际链接为 `/?journey=17-component-trader#/so/market/components`，新标签进入市场并选中 **OC Owner**。新账本有两条种子挂牌，Product 记录为空。默认件 `ITEM-BODY-B` 有 `MAKER-TINY · V1 / body`，Product 显示 `Demo Component`。OC Owner 以 3.50 买入，从自己的 Components 找到同一 Item，在 Starfarer 的 Body 穿戴，再以 9.50 卸装挂牌。Market Buyer 收到同一件 `ITEM-BODY-B`，Starfarer 留在 OC Owner 的钱包且 Body 为空。这一独立账本的首次购买、挂牌、转卖回执依次为 `REQ-00101 / 00103 / 00104`。[目录起点实测](screens-rerun-integrated-2026-11-09/01-role-entry-1440.png)
2. 另开全新会话，从同一角色起点进入。切 Maker Creator 发布 V2。OC Owner 在 V2 Item Studio 发布 Amber Signal Gear，使用候选自带的 800 × 800 Signal PNG，目标 Gear，附 Signal teal 色值。Maker Creator 准入为 `Open`，OC Owner 将 `ITEM-00106` 发行给 Maker Creator，后者挂价 5.50。Market Buyer 从 V2 Player 完成 TINY Signal Courier，得到 `SOUL-00109 / OC-00109 / STATE-00109`。初始 Gear 为 Archive Visor A、修订 1。市场只按实例挂牌，Product 定义为 `PRODUCT-00103`。V1 种子路线与此路线的回执编号各自独立。[实例与 Product 对照](screens-rerun-integrated-2026-11-09/02-item-product-1440.png)
3. 以 Market Buyer 从 Components 市场买入 V2 Gear。首次请求 `REQ-00110` 先拒签，刷新后续办，再模拟签后未知。两个待处理状态下 Item 仍归 Maker Creator。切 OC Owner 打开原请求只出现钱包切换提示，不能批准。回 Market Buyer 查询原请求后成功，只扣一次 5.50，回执交付 `ITEM-00106`。从回执点 `My Souls → Components` 读回。此时从角色目录的 T04 点交接到 **07 装备持有人**，再点「打开此步的 H5 入口」，进入同源 Components。仍是 Market Buyer，原 Item 可见。[报价](screens-rerun-integrated-2026-11-09/03-buy-quote-390.png) · [首次到账](screens-rerun-integrated-2026-11-09/04-first-components-1440.png)
4. 从钱包卡片 `View → TINY Signal Courier · Wardrobe` 进入正确 Gear。选 `Amber signal / Signal teal`。桌面走 `Try component → Review & apply look → Review equipment request → Approve and continue`，试穿期间确认修订仍为 1。390 走 `Equip component`，原衣柜直接确认。两轮刷新后均为修订 2，立绘更新、Gear 引用 `ITEM-00106` 且钱包行显示 `Equipped here`。装备回执为 `REQ-00111`，钱包仍持有 Item。[390 选款](screens-rerun-integrated-2026-11-09/05-style-390.png) · [刷新后穿戴结果](screens-rerun-integrated-2026-11-09/06-equipped-1440.png)
5. 从 Gear 行点 `Item details → Review unequip and list`，填 11.00。报价与最终审核均指向同一 Item 和 TINY Signal Courier 的 Gear。取消 `REQ-00112` 保留 Gear、修订 2 和未挂牌状态。恢复原请求再审批后，Item 成为 Listed，仍归 Market Buyer，Gear 为空、修订变成 3。[320 挂牌最终审核](screens-rerun-integrated-2026-11-09/07-relist-review-320.png)
6. 在同一账本切换 OC Owner，从 Components 市场打开 11.00 的挂牌并购买（`REQ-00113`）。刷新后的新钱包 Components 有同一 `ITEM-00106`，报价关闭。切回 Market Buyer，Components 为空，收益为 10.725 demo USDC，仍可打开原 Soul 和衣柜。Soul ID、OC ID、State ID、所有权周期、原图及 Body 与挂牌前一致，Wardrobe 明示 `Permanently enabled`，仍绑定 V2。Gear 为空、修订仍为 3，成交没有再改衣柜。[新钱包、原 Soul 与 Gear](screens-rerun-integrated-2026-11-09/08-resale-readback-1440.png)

## 异常分支

- **版本不兼容。** OC Owner 仍可打开 `ITEM-00106`，详情提示需要版本与 Part 匹配的未挂牌 Soul。在自己的 `SOUL-DEMO-TINY → Wardrobe → Gear` 中，同一 Item 显示 `In wallet` 和 `Different Maker or release`，`Select Style` 禁用。Item 和 Starfarer 均保留在 OC Owner 钱包。满足条件时再从 Item 详情进入匹配 V2 的衣柜。[390 版本拦截](screens-rerun-integrated-2026-11-09/09-incompatible-390.png)
- **准入撤销。** 从修订 2 分出独立会话。Market Buyer 在同一 Product 页没有撤销控件，切 Maker Creator 才可审批。最终审核明示撤销对该 Product 和版本永久生效，审批后 Product 为 `Revoked`，原准入入口消失。切回 Market Buyer，Gear 中的旧装备和修订 2 仍在。点 `Unequip Gear` 后回到未装备持有状态，同一个 V2 Gear 的 `Select Style` 禁用。Market Buyer 仍能以 9.00 挂牌，OC Owner 的购买报价明确告知新穿戴受限，确认后在刷新后的 Components 读回 `ITEM-00106`，准入仍为 Revoked。分支撤销、挂牌与买入回执为 `REQ-00112 / 00114 / 00115`。[撤销后原层保留](screens-rerun-integrated-2026-11-09/10-revoked-equipped-1440.png) · [390 撤销后仍可买入](screens-rerun-integrated-2026-11-09/11-revoked-checkout-390.png)

## 与既有目标图逐屏对照

两种宽度都在目录按「下一步」走完八张目标图，八个图像响应均为 HTTP 200，逐文件比对与本角色此前提交的 PNG 字节一致。原件对照为手册 J42（`so26-market-components`）、J47（`so54-component-list`）、J48（`so55-component-buy`）和原 Wardrobe（`so30-wardrobe`）。原件在选定 Component 后用签名控件发起买卖，Wardrobe 提供卸装和查看交易入口。候选把相同资产链路接到了独立详情、钱包审核、回执及 Components，市场扫描和签名交互属于不同环境。

| 既有目标图 | 冻结候选实测 | 差异与验收标准 |
| --- | --- | --- |
| [T01 市场](prototypes/t01-market.png) | Components、搜索、报价与实例卡入口通过。默认场景是 OC Owner / V1，角色首屏说明了 V2 准备前提。 | **完整 V2 直跑有前置条件。** 从空账本打开角色起点时，无法直接点到目标 V2 Item。验收可给出明确可点的 V2 准备或续接入口，使用户能进入 Market Buyer 并找到已挂牌 V2 Item 与自己的匹配 Soul。 |
| [T02 详情](prototypes/t02-detail.png) | 实例显示 Item ID、持有人、V2、Gear 和 Product 链接。需点开 Product 才看见 `Open / Active`。购买前兼容衣柜按钮可打开，但该 Item 尚不出现在目标 Gear 的钱包行。[截图](screens-rerun-integrated-2026-11-09/02-item-product-1440.png) | **同屏准入与购买前含义部分匹配。** 详情直接显示当前准入和新穿戴限制，购买前的衣柜入口应表达可浏览、成交后可选。 |
| [T03 报价](prototypes/t03-purchase.png) | 报价现在已有 Object ID、卖家、Maker 版本、Product、Part、费用与 `My Souls → Components` 提示。收件钱包由页头和下一步请求身份体现。[截图](screens-rerun-integrated-2026-11-09/03-buy-quote-390.png) | **报价框缺收件钱包字段。** 最终签名前，同一审核界面可对照当前接收钱包名或短地址、确切 Item 及交付位置。 |
| [T04 持有卡片](prototypes/t04-wallet.png) | 同一 Item 在 Market Buyer 的 Components 可读回，点 `View` 再由详情进入正确 Soul；目录交接到角色 07 也读回同一钱包和实例。[截图](screens-rerun-integrated-2026-11-09/04-first-components-1440.png) | **快捷入口缺失。** 仅有一个可用 Soul 时，卡片的目标入口应直达对应 Gear 选款。多个可用 Soul 时先选目标，无可用 Soul 时仍可查看 Item 和限制。 |
| [T05 选款](prototypes/t05-style.png) | 390 下可选样式与颜色，显示 Item ID、Gear 和 0.02 保存费；桌面试穿再审核与手机直接确认均通过。[截图](screens-rerun-integrated-2026-11-09/05-style-390.png) | 通过。 |
| [T06 已穿戴](prototypes/t06-equipped.png) | 立绘、Item ID、占用与修订 2 刷新后可读；从同一行进入 Item 详情。[截图](screens-rerun-integrated-2026-11-09/06-equipped-1440.png) | 通过。 |
| [T07 挂牌审核](prototypes/t07-list-review.png) | `List Component` 最终签名前已显示 Object ID、Market Buyer 请求身份、Soul 名称、Gear、报价及卸下后回卖家库存。实际状态按修订 2 原子卸下并进入挂牌。[截图](screens-rerun-integrated-2026-11-09/07-relist-review-320.png) | **审核缺精确 Soul ID、已审衣柜修订和成交去向。** 最终审核应列出 Soul ID 与修订 2，并分别说明挂牌后仍由当前钱包持有，以及成交后交付实际买家钱包的 Components。取消和恢复同一请求要保留该占用，直至批准。 |
| [T08 新钱包到账](prototypes/t08-delivered.png) | OC Owner 刷新读回同一 Item。卖家衣柜仍可访问，Gear 已释放，原 Soul 可在详情读回永久启用及 V2 绑定。[截图](screens-rerun-integrated-2026-11-09/08-resale-readback-1440.png) | 通过。 |

截图 02 和 08 由本轮连续的原始页面截图纵向拼接。其他证据均为本轮浏览器单屏截图。
