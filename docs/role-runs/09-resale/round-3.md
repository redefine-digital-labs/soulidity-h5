# 09 · 二手 Soul 买家 · 第三轮独立实跑与目标原型

2026-11-09 · 已发布 H5 **v1.4.0**（`h5-v1.4.0`）· `d92cd1b0267db7e8e4d000b69c21810f387918a8`

**结论。** 桌面和手机都完成 Pack 购买、装备、转售、双钱包回读及买家重新换装。旧报价确认被拦截，买家没有被扣款，但界面仍让买家重试不可成交的旧请求。Wayfinder 的 Collection royalty 报价和实际入账均为 **0.60 demo USDC**。本轮新增 **0 阻断、1 重要、5 一般、0 润色**。目标原型单独呈现交易前后的操作、资产和钱包状态。

## 环境与证据边界

- 在 `09-resale` 工作树运行 `python3 -m http.server 8789 --bind 127.0.0.1 --directory outputs/round-2-v1.4.0/dist`。HTTP 读回的 `app.js` SHA-256 为 `d38d0d0370ec5e7774ccb7a6d3564b070b3d8b0f85256e7e734894f263d3582e`。
- Chrome 156.0.8078.80 / Playwright 两个全新上下文，分别以 **1440×960**、**390×844** 完整实跑。390 会话在挂牌、买入、待查、钱包和收益页临时切到 **320×700**，另用独立会话补装备修订过期和长名称。共用同源第二标签页制造买卖报价冲突，两标签页共享演示账本和当前钱包。操作经界面提交，使用本地账本只读核对状态与分账。
- `OC Owner`（`0xa1a1…a1a1`）是 Starfarer 卖家及 Wayfinder 买家，`Market Buyer`（`0xd4d4…d4d4`）买 Starfarer 和 Right，`Maker Creator`（`0xcaca…caca`）是 Collection 创建者和 Wayfinder 原持有人。
- [原私有 H5 入口](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/so/pack/PACK-ARCHIVE) · [本地入口](http://127.0.0.1:8789/#/so/pack/PACK-ARCHIVE) · [第二轮结果](round-2.md)。截图里的支付、签名和收益均来自本地演示账本。
- 参照路径下文相对于 `output/user-guide-confirmed-ui`。`bilingual/release-steps.zh-CN.json` 提供 J/C 步骤到 `screens/` 的映射。J40 是原市场截图，J43–45 使用原产品界面的受控示例，C20–26 是原 Collection 界面的受控购买与恢复演示。V3 的换装材料含建议设计。界面证据与生产签名、支付状态分别判读。

## 实跑记录

| 屏幕、路由和角色 | 操作与实际结果 | 参照与判断 | 本轮截图 |
| --- | --- | --- | --- |
| Pack 报价与回执 · `#/so/pack/PACK-ARCHIVE`、`#/request/REQ-00101` · OC Owner | 核对 TINY man V1、一次性 4.00 和单列的 Player Complete。**Review Pack purchase → Approve and continue** 后收到 `PASS-00102`。 | J35 `screens/so30-wardrobe.png` 有 Browse Pack access；该演示 Pack 报价和凭证页无对应原截图，按演示扩展验收。 | [1440 报价](round-3-screens/d-01-pack-offer.jpg) · [390 回执](round-3-screens/m-02-pack-receipt.jpg) |
| 旧持有人衣柜 · `#/so/wardrobe/SOUL-DEMO-TINY/PACK-ARCHIVE` · OC Owner | **Attach Pack definition** 确认后原 Gear 保留。**Choose slot for this Style → Archive Expedition Pack → Replace selected** 才应用。另买 `ITEM-BODY-B`，从 Body 的钱包组件选择样式并 **Equip component**。解锁后保存 `Seller Expedition`，两段确认。回读两槽装备、Pack Attached、修订 4，未产生 Player Complete 使用记录。 | J35、J38 `screens/so34-loadout-view.png` 及 `releases/v3` Named loadouts 补验。沿用当前外观、槽位、保存/查看语义；游戏式槽位和立绘为 v1.4 合理改编。 | [1440 穿戴](round-3-screens/d-04-seller-equipped.jpg) · [390 穿戴](round-3-screens/m-04-seller-equipped.jpg) · [390 Attached 与保存](round-3-screens/m-05-seller-attached-and-saved.jpg) |
| 挂牌和取消 · `#/so/soul/SOUL-DEMO-TINY`、`#/request/REQ-00109` · OC Owner | **List Soul** 报 10.00，清单列 `ITEM-BODY-B`、`PACK-ARCHIVE` 和修订 4。**Cancel review** 后回衣柜，装备、附加、搭配全在。**Resume market request → Resume original request** 确认同一请求后 Body/Gear 才清空，附加和搭配留在本持有期。衣柜里试选 Phantom Scope B，**Equip selected** 禁用。确认 **Delist** 后仍属 OC Owner，槽未自动补回。以 10.00 重新挂牌（`REQ-00111`）。 | J44–45 `screens/so52-native-sell.png`、`screens/so53-native-authorize.png`，J46B `screens/so50-delist.png`。沿用范围与卸装确认；演示保留永久衣柜是已定归属。清单和主操作层级偏离（R09-02）。 | [1440 报价](round-3-screens/d-06-listing-review.jpg) · [390 取消](round-3-screens/m-07-listing-cancelled.jpg) · [390 上架空槽](round-3-screens/m-08-listed-empty-slots.jpg) · [1440 下架](round-3-screens/d-36-delist.jpg) · [320 报价](round-3-screens/s-40-listing-320.jpg) |
| 市场查找与详情 · `#/so/market`、`#/so/soul/SOUL-DEMO-TINY` · Market Buyer | 找到挂牌卡并打开详情；填不匹配搜索词出现 **No matching listings**，清空恢复。键盘 Enter 开报价，Tab、Esc 验焦点；原条目成功打开。 | J40 `screens/so23-market.png`、`baseline/so-exact/web/app/market/page.tsx`。沿用搜索/排序/筛选、分类、My Souls。新增 Packs 分类和本地即时数量合理，链上扫描、断点状态在本地没有对应参照状态。 | [1440 市场](round-3-screens/d-24-market-listed.jpg) · [390 市场](round-3-screens/m-24-market-listed.jpg) · [390 搜索空态](round-3-screens/m-25-market-empty.jpg) |
| 待签切钱包和改价 · `#/request/REQ-00112`、`#/so/soul/SOUL-DEMO-TINY` · Market Buyer → OC Owner | A 标签准备 10.00 购买；B 标签切 OC Owner，A 立即隐藏买家请求内容，刷新后仍只提示切回准备钱包。B 点 **Change price**，确认到 13.75，仍是卖家持有且空槽。切回 Market Buyer，A 仍显示旧 10.00。 | J46 `screens/so49-update-price.png`、`baseline/so-exact/web/components/souls/native-update-price-modal.tsx`。价格和签名独立符合原意，模拟请求页面合理改编。 | [390 原钱包待签](round-3-screens/m-26-pending-buyer.jpg) · [390 切钱包并刷新](round-3-screens/m-27-pending-other-wallet.jpg) · [1440 改价](round-3-screens/d-28-reprice.jpg) |
| 过期报价与恢复 · `#/request/REQ-00112`、`#/so/soul/SOUL-DEMO-TINY` · Market Buyer | 确认旧价出现 **Listing changed. Open a fresh quote.**，0 回执、余额 100、卖家仍持有。**Resume original request** 后再确认仍失败。浏览器返回详情仅有 **Resume market request**。从原请求 **Stop retrying request → Confirm stop retrying**，返回详情才可买 13.75。 | C25–26 `screens/co30-purchase-full-review.png`、`screens/co28-purchase-recovery.png` 是固定请求及查询的受控参照。过期购物报价缺少可用下一步属偏离（R09-01）。 | [1440 确认失败](round-3-screens/d-29-stale-failed.jpg) · [390 返回后被旧请求占位](round-3-screens/m-30-stale-detail.jpg) · [320 失败](round-3-screens/s-38-stale-request-320.jpg) |
| 新价、签名待查、成功回执 · `#/so/soul/SOUL-DEMO-TINY`、`#/request/REQ-00114` · Market Buyer | 新报价 13.75，**Prepare purchase request**。模拟 **Sign · result unknown** 后刷新，结果仍未知。点 **Retry same request** 保持未知、余额仍为 100。点 **Query original transaction** 成交。刷新仍是同一笔 `REQ-00114/1/1`，余额 86.25，卖家待提 13.1312（含其 Soul creator royalty）。 | J43 `screens/so42-buy-review.png`、`baseline/so-exact/web/app/souls/[id]/buy/page.tsx`；原普通 Soul 的费用算法不同，只对照总额层级。签名安全通过，金额、回执与待查文案偏离（R09-02/03/06）。 | [1440 新报价](round-3-screens/d-09-buyer-quote.jpg) · [390 新报价](round-3-screens/m-09-buyer-quote.jpg) · [320 首屏](round-3-screens/s-31-fresh-quote-320.jpg) · [320 弹窗内滚后](round-3-screens/s-39-fresh-quote-scrolled-320.jpg) · [390 待查与重试](round-3-screens/m-33-unknown-retry.jpg) · [1440 回执](round-3-screens/d-10-soul-receipt.jpg) |
| 新持有人与双钱包 · `#/so/soul/SOUL-DEMO-TINY/wardrobe`、`#/so/wardrobe/SOUL-DEMO-TINY`、`#/so/mine/{souls,packs,components,activity}` · 双方 | 买家接手同一 Soul、OC、State、原封面、Maker V1 和永久衣柜，持有期 1、修订 7。Body/Gear 空，五固定层可见，Pack 显示 Access required；重开报价仍可买；解锁为 **No saved loadouts yet.**。买家有 1 Soul、0 Pack、0 Component，且直达卖家搭配回执被拦截。卖家 0 Soul，保留 `PASS-00102`、`ITEM-BODY-B`、原 `REQ-00107`，旧衣柜要求当前持有人。 | J35 原衣柜、J38 搭配及本仓 `ROLE-JOURNEYS.md`「归属」和首二轮。沿用原对象区分；钱包自有 Pack 清单与模拟回执合理改编。 | [1440 同一 Soul / V1](round-3-screens/d-11-buyer-soul-wardrobe.jpg) · [390 空槽](round-3-screens/m-12-buyer-empty-slots.jpg) · [390 空搭配与 Pack 锁定](round-3-screens/m-13-buyer-pack-and-library.jpg) · [1440 卖家 Pack](round-3-screens/d-14-seller-pack-wallet.jpg) · [390 卖家独立装备](round-3-screens/m-15-seller-component-wallet.jpg) · [390 卖家回执](round-3-screens/m-16-seller-history-receipt.jpg) |
| Right、预置成员、收益 · `#/so/collection/COLL-ARCHIVE`、`#/so/soul/SOUL-WAYFINDER`、`#/so/mine/activity` · 三钱包 | Market Buyer 付 18.00 买 Right（`REQ-00115`），原成员仍归 Maker Creator。OC Owner 从成员卡以 12.00 买同一个预置 Wayfinder（`REQ-00116`）。报价 Collection royalty 0.60，Market Buyer 的 Available 从 0.00 到 0.60，Right 持有不随成员购买变动。新 Right 持有人直达新增路由被拦截，Maker Creator 的 **Add member** 仍打开表单。 | C23–26 及 `baseline/so-exact/web/components/collections/collection-purchase-panel.tsx`。资产权限通过；购买摘要用泛用 Soul 金额行，有可见偏离（R09-03）。 | [1440 Right 报价](round-3-screens/d-17-collection-right-quote.jpg) · [390 Right / Creator](round-3-screens/m-18-collection-right-new-holder.jpg) · [390 新增受限](round-3-screens/m-19-collection-right-buyer-add-blocked.jpg) · [390 成员 0.60 报价](round-3-screens/m-20-wayfinder-royalty-quote.jpg) · [320 Right 钱包收益](round-3-screens/s-41-activity-320.jpg) · [1440 创建者可新增](round-3-screens/d-23-creator-keeps-add-member.jpg) |
| 买家开始实际使用 · `#/so/wardrobe/SOUL-DEMO-TINY` · Market Buyer | 选择 V1 自带 Body **Archive Courier A** 与 Gear **Phantom Scope B**，点 **Apply loadout**。刷新后两槽与立绘读回，装备修订 8。保存 **Buyer First Look**，重新打开并解锁看到新搭配。买家 Pack 附加仍空，原卖家的 pass 仍有效。 | J35 衣柜、J38 应用保存，V1.4 游戏式槽位。沿用同一 Soul/OC 的连续应用和读回，权限边界符合已定设计。 | [1440 买家穿戴](round-3-screens/d-42-buyer-equipped.jpg) · [390 买家穿戴](round-3-screens/m-42-buyer-equipped.jpg) · [390 买家新搭配](round-3-screens/m-43-buyer-saved-new-look.jpg) |

**另测。** 390px 的 OC Owner 先准备挂牌，再把 Gear 换成 Phantom Scope B，旧修订的签名被拒绝，Soul 仍未挂牌且 Gear 保留。**Refresh listing review** 一步返回可重新挂牌，对比买家旧报价缺少同级入口。通过正常创建路径发行一个 80 字符无空格名称的 Soul。在 320px 输入 101，原生上限校验挡住；99.99 可挂牌，买入报价可显示四位小数分账。66 字符对象 ID 使用另一隔离的只读渲染夹具，复制该测试 Soul 只替换 ID，详情和报价都换行，未提交该夹具交易。主链路使用原演示对象 ID。 [旧装备报价拒绝](round-3-screens/e-stale-equipment.jpg) · [1440 长名称](round-3-screens/e-long-detail-1440.jpg) · [320 长名称](round-3-screens/e-long-detail-320.jpg) · [320 长名称/ID 报价](round-3-screens/e-long-id-quote-320.jpg)

## 逐项对照原界面

| 对照屏 | 已定设计事实 | 本轮实测与视觉判断 |
| --- | --- | --- |
| Market · J40 | `so23-market.png` 将 Market 标题与 My Souls/Create Soul、搜索/排序/筛选、分类自上而下组织。原页有扫描状态。 | H5 1440 保持同样主要分组，390 控件换行仍能搜索、清空、打开挂牌。沿用已有 Market 导航和分类形态。Packs 与 0 条搜索空态是演示账本改编。 |
| Seller Set Price / Authorize · J44–45 | `so52-native-sell.png`、`so53-native-authorize.png` 分价格、授权、Listed 三阶段。明确只卖 Soul、逐项卸装、总价含协议费和版税、单独显示钱包授权。参照中的链上绑定关闭条款属于其受控状态。 | H5 保持只卖 Soul 和卸装规则，但第一层 modal 以只有一个值的下拉来呈现范围，钱包页变通用请求摘要。320px 文本截断、主按钮折下，逐项读负担高。应沿用原步骤及分组，保留 v1.4 永久衣柜规则。 |
| Buyer Soul Review / Success · J43 | `so42-buy-review.png` 顶部是资产与卖家，下方是费用和高亮 Total，主按钮复述金额。它是普通 Soul 的受控样例，费用按其链上模型计算。 | H5 展示同一对象 ID、买家应付及拆分，且模拟模型内分账正确。长表内金额同权，按钮无金额，成功首屏仅有 ID 与 `soul`。应沿用原总额/按钮层级，并保留 H5 的含费总价。 |
| Collection Right · C24–26 | `co30-purchase-full-review.png` 的已准备面板将 Seller receives、Platform fee、Total payment 和固定请求放在一起。购买权利范围见 `co26-purchase-open.png`；恢复入口见 `co28-purchase-recovery.png`。 | H5 提示未来版税和成员分开，但同时显示三个为 0 的 Soul/Maker/Collection 版税行。演示签名和本地恢复可复用原购买面板的组织方式，金额和 Gas 按演示模型；未来 5% 与这次 Right 买卖的费用分开呈现。 |

## 本轮新增问题与复验标准

| ID · 优先级 | 实际现象与影响 | 复用与复验标准 |
| --- | --- | --- |
| **R09-01 · 重要** | 陈旧购价安全拒绝后，页面提示开新报价，却只给通用查询和恢复。恢复再次失败，详情也被同一旧请求占位。需要发现次要的 Stop retrying、确认归档，再返回。两宽度复现，旧价未付款。 | 复用已有 **Refresh listing review** 的一跳模式与原固定报价恢复语义。旧 10.00 显示已失效且未扣款，主按钮直接引导归档并审核当前 13.75，必须经新签名。旧回执仍可查。 |
| **R09-02 · 一般** | 挂牌一个选项的范围下拉在 320px 显示截短；第一屏末尾露出后续警示但主按钮完全不见。初始挂牌弹窗底端与按钮顶端在 1440 为 y902/927、390 为 y793/1013、320 为 y658/1132。320 购买弹窗底端 y658，按钮初始 y856，内滚 257px 后可操作。均无水平溢出。 | 用原挂牌阶段与风险清单和原购买摘要组织内容。范围用完整可换行文本，卸下去向逐行。320/390 下总价和主动作仍能定位，风险和确认区可依序键盘访问，内滚时按钮不被容器遮挡。 |
| **R09-03 · 一般** | Starfarer 报价的应付与分账同层；下一页重复 Fee / payment 和 Price，行名缩成 Source/Seller 等；完成首屏藏起实际付款，需展开明细。Right 复用 Soul 报价，三条零版税与未来 5% 混在同一任务。成交正确，用户要自己区分支付、费用、权利和到账。 | 复用 J43 的总额强调和 C25 的专属准备摘要。审价和回执均显示应付/已付；版税标清接收方和「已含于总额」；Right 购买展示适用费用与未来收益分区，Wayfinder 的实际 0.60 可从收益追溯。 |
| **R09-04 · 一般** | 合法的 80 字符无空格名称在详情标题被屏外裁掉。标题可用宽/内容宽在 1440 为 682/1649px、390 为 330/1029px、320 为 260/1029px。外层视口未增加横滚，报价的 `dd` 能换行。长 ID 夹具在 320 报价可读。 | 在详情标题沿用 `.meta dd` 已有断词规则或等效显示。三个宽度均可读全名、稳定显示复制 ID 和购买按钮，报价 ID 仍可读。 |
| **R09-05 · 一般** | 键盘 Enter 打开原生 dialog 后焦点到 Close，首次 Tab 到 Cancel。Esc 可关闭，但焦点落到 BODY，未回 **Buy Soul**。继续到准备请求页也落到 BODY。两宽度均复现，Esc 后再按 Tab 移到 Overview。 [1440 键盘焦点](round-3-screens/d-44-keyboard-escape.jpg) | 保留现有 Modal 的键盘关闭，关闭后恢复触发按钮；进入准备请求把焦点送到页标题或审核摘要。用 Tab/Shift+Tab 和 Esc 验证连续操作，焦点不进入遮罩后的内容。 |
| **R09-06 · 一般** | **Result unknown** 有原签名引用。**Retry same request** 仍可点，却保持原未知状态，界面未提供新反馈。**Query original transaction** 成功且只有一次结算。低风险入口与高风险签名动作不易区分。 | 沿用原恢复面板的查询主动作及固定请求语义。待查状态以原引用和查询为主，不能重复提交时将重试隐藏或说明其状态。刷新和跨钱包返回后同一请求只允许一次交割。 |

**已知与边界。** 首轮的预置 Wayfinder 零版税已在 v1.4.0 修复，本轮两尺寸确认 0.60/0.60。链上扫描、Gas、Kiosk 和真实签名仅作为原设计参照；本轮验证的是同源本地演示操作。长 ID 夹具只用于排版，结果没有外推到真实对象交易。桌面与 390px 走完角色主线，320px 专项截图覆盖挂牌、购价、待查和收益。 [320 钱包切换](round-3-screens/s-37-wallet-320.jpg) · [320 待查](round-3-screens/s-35-recovery-320.jpg)

## 目标原型 · 与实跑截图分开

以下画板是基于已发布 CSS、Soulidity 页头、真实 PNG 原画和图层的静态交互提案。金额和资产取自本轮实测。按钮画出下一步和完成状态。新编排和新增操作标「建议」，交易结果以实跑证据为准。

| 画板 | 操作入口与用户所见 | 完成判据与来源 |
| --- | --- | --- |
| [P01 买 Pack](round-3-prototypes/p01-pack-offer.jpg) | OC Owner 在 Pack 入口看到精确 V1、兼容 Soul、一次性 4.00 和单列的 Player Complete。点 **Review Pack purchase**。 | 确认后发到 OC Owner 钱包；Gear 预览按已有 access 解锁。沿用 v1.4 报价、已确认 Starfarer 原画；双栏摘要为建议。 |
| [P02 卖家穿戴和保存](round-3-prototypes/p02-seller-equipped.jpg) | 从回执进入 Wardrobe，附加、装备 Pack Gear 和独立 Body，保存搭配。看到槽位、立绘、Attached 和 pass ID。 | 两槽确认为修订 4，`Seller Expedition` 可查看；J35/J38、原 v1.4 装备板与真实图层。将当前搭配与穿戴结果并列为建议。 |
| [P03 挂牌授权](round-3-prototypes/p03-seller-authorize.jpg) | OC Owner 以 **10.00 demo USDC** 挂牌，授权前核对 Soul、两槽去向和挂牌动作费。 | 确认才卸装，钱包保留凭证和独立装备。用 J44/J45 的步骤、风险卡和含费价格层级。逐行标去向为建议。 |
| [P03B 卖家改价](round-3-prototypes/p03b-seller-reprice.jpg) | 仍由 OC Owner 在同一挂牌点 **Change price**，将 **10.00** 改为 **13.75 demo USDC** 并确认。左侧为确认前，右侧为确认后的挂牌。 | 挂牌新价生效，原 10.00 买家报价作废。已保存旧报价的买家从 P07 的陈旧报价分支点 **Review updated quote** 进入 P04。沿用 J46 改价。作废提示为建议。 |
| [P04 买家重新核价 390px](round-3-prototypes/p04-buyer-review.jpg) | 买家看到卖家已改价、原 10.00 报价已过期。复核同一 Soul 的新价 **13.75 demo USDC**、含费分账和接手范围。 | 买家明确核对并重新签名。390×844 首屏可见复述新金额的主按钮。采用 J43 的总额与按钮层级，保留演示含费模型。 |
| [P05 交付与原封面](round-3-prototypes/p05-delivery.jpg) | 回执显示已付 **13.75 demo USDC**，以同一 Starfarer 的 **Original export** 为主图。旁边独立显示当前 Body 和 Gear 均为空，固定层保留。可切换当前装备外观，或点 **Open Wardrobe**。 | 原封面和当前装备分别可辨。买家接手同一 Soul、V1 永久衣柜与空槽，独立 Item 和 Pack pass 归卖家。复用 v1.4 原封面、外观切换和回执，版面整合为建议。 |
| [P06 分别检查两边钱包](round-3-prototypes/p06-wallets.jpg) | 当前 H5 实拍买家取得同一 Starfarer 后的 Owned。点 **Manage → Open Wardrobe** 查空槽。 | 切回卖家，在 Pack access、Components 和 Activity 分别查 pass、独立 Item 和历史回执。 |
| [P09 买家装备并保存新搭配](round-3-prototypes/p09-buyer-uses-wardrobe.jpg) | 买家进衣柜，选自己可用的 Maker Body/Gear，应用并保存。可查看搭配、卸下装备或继续保存。 | 刷新后立绘、修订 8 与 `Buyer First Look` 一致，付费 Pack 仍显示 Access required。复用现有装备板和真实图层。 |
| [P07 陈旧报价与签名待查](round-3-prototypes/p07-recovery.jpg) | 卖家在 P03B 改价后，保存旧价的买家走左侧。新价签名结果待查时走右侧。陈旧报价显示 10.00→13.75 与未扣款，点 **Review updated quote**。待查显示原引用，点 **Query original transaction**。 | 陈旧报价只通过新审核成交；已签只结算一次。沿用 J45 的刷新和 C25/C26 的固定请求查询。买家一键归档并重审是建议。 |
| [P08 Right 购买和版税收益](round-3-prototypes/p08-collection-right.jpg) | 购买摘要强调 Right 的 18.00 和未来 5%。Wayfinder 售出后，到 Activity 看到该笔 +0.60，成员归 OC Owner，Add member 仍归 Maker Creator。 | 版税报价与到款相等，成员持有权与管理权限分开。沿用 C24/C25 的交易摘要；Activity 可追溯的版税事件为建议。 |
