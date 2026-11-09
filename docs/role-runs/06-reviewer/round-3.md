# Maker 准入审核者 · 第三轮

## 汇总

在已发布基线 **h5-v1.4.0**（`d92cd1b0267db7e8e4d000b69c21810f387918a8`）走完待审队列、独立作者交接、PNG 检查、签名和最终衣柜。外部作者无法代审，Maker 控制钱包兼任发布者时仍可自审。Pack 的 PNG 和精确签名目标可见，V1/V2 同名 Product 已分开。暂停、撤销、钱包转手、旧版本与新持有人隔离均读回预期状态。

**重要**：Product 最终签名前丢失 ID、版本和槽位，撤销时还丢失不可逆提示（R06-01）。陈旧准入请求虽安全失败，原样重试会再次失败（R06-02）。**一般**：长标题被裁切、移动端审核入口与素材阅读顺序分散、待审 Pack 恢复入口不显状态、弹窗焦点及窄屏差异摘要可用性不足（R06-03 至 R06-07）。**润色**：审核成功页出现购买者的凭证入口（R06-08）。本轮未发现阻断主链的缺陷。

2026-11-09（莫斯科时间）。在 `06-reviewer` 运行 `python3 -m http.server 8786 --bind 127.0.0.1 --directory outputs/round-2-v1.4.0/dist`。HTTP `app.js` SHA-256 为 `d38d0d0370ec5e7774ccb7a6d3564b070b3d8b0f85256e7e734894f263d3582e`，`theme.css` 为 `dcb0c794f7a2e75bf2c77bc357582a846ab62a58a00a167e018fbca8e8924ea5`。Chrome 156.0.8078.80，桌面 1440 × 1050，手机 390 × 844，拥挤确认页与衣柜对话框补 320 × 844。每次用新本地会话，业务动作通过页面点击，账本只读用于核对对象、费额和回执。签名、回执和资产皆为浏览器模拟。浏览器断言无页面或控制台错误。

[发布版入口](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/ac/items/MAKER-TINY/v1) · [本轮本地入口](http://127.0.0.1:8786/#/ac/items/MAKER-TINY/v1) · [第二轮](round-2.md) · [第一轮及钱包表](round-1.md)

## 参照及证据边界

下列路径相对于同级交付区的 `user-guide-confirmed-ui/`。按 `SOURCE_MAINTENANCE.md`、`SPEC.md`、`panel-manifest.json` 和 `bilingual/release-steps.en.json` 的编号对齐。标记为原界面的材料仍可能是受控读回，分类如下。

| 索引 | 参照和事实 |
| --- | --- |
| A | **原界面组件，受控本地画面。** J13C `screens/ac08-composable.png` 展示原 Composable Items 中的策略、钱包外部 Products、读取发行与准入操作。J13D `screens/ac07-expansions.png` 只证明 Expansion Pack 入口。原实现 `baseline/ac-exact/maker-workspace-v8-view.js` 的 `composableAdmissionPanel` 有 Root、66 字符 External Product ID、开放／认证／撤销，以及保存已审阅请求（无需签名）。 |
| B | **原签名布局和受控恢复。** J14 `screens/ac11-preflight.png` 是原 Maker 发布前置审核。I19 `screens/v3-import-unknown.png` 与 J39F `screens/v3-loadouts-query-pending.png` 是原组件受控恢复，明确提示查询原交易、保留签名身份和避免误作新请求。它们是同类状态参照。 |
| C | **原衣柜与 loadout 组件，受控数据。** J35 `screens/so30-wardrobe.png`、J36/J36B `screens/so31-pack-access.png`、`screens/so32-pack-content.png`、J38 `screens/so34-loadout-view.png`；实现见 `baseline/so-exact/web/components/souls/{native-wardrobe,native-loadouts,owned-equipment-selection}.tsx`。J35 原画面用顺序区段展示当前装备、钱包部件和 Pack，受控截图本身省略角色图。 |
| D | **建议设计。** V03 `screens/v01-current-en.png` 及 `releases/v3/Soulidity_OC_and_Wardrobe_Visuals_v3/preview/Wardrobe_Current_and_Preview_EN.png` 为角色构图参照。三栏图形界面不能据此认定为原衣柜已上线布局。 |
| E | **原实现合同，无对应现场截图。** `baseline/ac-exact/{maker-v8-pack-controller.js,maker-v8-pack-lifecycle.js,expansion-pack-lifecycle-i18n.js}` 区分 Pack 发布项目、权限、精确链上 Release 和生命周期读回，含治理撤销能力。没有找到可对齐 H5 待审 Pack PNG 卡片的原截图。 |

## 实跑记录

所有 hash 路径均以本轮本地地址为基准。桌面走完整链路，390 上实际操作取消、拒签、未知读回和键盘，其他手机截屏在同一真实已执行状态切视口并滚动核对。第一轮/第二轮的复现 PNG 沿用 `dist/assets/wardrobe-demo/signal-amber.png` 与 `signal-teal.png`。本轮额外用 79 字符 Product 名和 96 字符 Pack 名（连续 `GEARADMISSION`／`GEARREVIEW`）做压力测试。记录实际生成的短 ID，未通过改账本伪造链上长 ID。

| 屏、角色与路由 | 实际操作及结果 | 桌面与手机证据 | 参照分类 |
| --- | --- | --- | --- |
| Composable Items → Item Studio，Maker Creator，`#/ac/maker/MAKER-TINY/composable`、`#/ac/items/MAKER-TINY/v1` | Maker 保持 V1 的 Gear 可装备、政策 OPEN。首次空态显示无 Product；发布后从 Wallet Item Products 打开候选。 | [1440 Maker 工作区](round-3-screens/d-supplement-composable.png) · [390 工作区](round-3-screens/m390-supplement-composable.png) · [390 空态](round-3-screens/m390-01-v1-entry.png) · [1440 队列](round-3-screens/d-09-v1-queue-only-v1.png) · [390 队列](round-3-screens/m390-09-v1-queue-only-v1.png) | **沿用组件**，A 的 Parts 与策略控件；**合理改编**，H5 自动读演示账本。**偏离**，审核落在独立的发行工作区末尾，缺少原准入工作区的显式读回层。 |
| External Product 待审，Market Buyer → Maker Creator，`#/ac/product/PRODUCT-00102` | 独立作者在 V1 Gear 上传 Amber PNG，三阶段发布后 `Pending`，没有审核入口且发行禁用。Maker Creator 看 PNG、Maker release、Gear、controller，点 `Review open admission`，弹窗保留 Product ID、Maker 和 Part。390 用 Enter 开窗、Escape 取消，下一次 Tab 回到跳转链接。 | [1440 发布者](round-3-screens/d-02-product-publisher-pending.png) · [390 长标题](round-3-screens/m390-02-product-publisher-pending.png) · [1440 弹窗](round-3-screens/d-03-product-review.png) · [390 弹窗](round-3-screens/m390-03-product-review.png) · [390 焦点](round-3-screens/m390-supplement-keyboard-focus.png) | A **合理改编**，用选中的本地 Product 替代手填对象 ID；**偏离**，键盘取消未回到触发点。 |
| Product 最终签名及读回，Maker Creator → Market Buyer，`#/request/REQ-00103` | 钱包页 `Target` 只显示名称。390 点 `Cancel review` 后刷新，状态仍待审、余额未扣。返回 Product → `Resume Product request` → `Resume original request`，ID 不变。切 Market Buyer 刷新同页时签名详情及确认按钮隐藏。切回 Maker Creator 签名成功，Market Buyer 随后发给 OC Owner `ITEM-00105`（`REQ-00104`）。 | [1440 签名](round-3-screens/d-product-signing-target.png) · [390 签名](round-3-screens/m390-product-signing-target.png) · [390 取消后刷新](round-3-screens/m390-product-cancelled-reload.png) · [390 换钱包旧页](round-3-screens/m390-04-product-request-wallet-lock.png) | A/B **合理改编**分离审阅、签名、原请求恢复；**偏离**，最终签名丢失上一页的核对事实。 |
| 同钱包边界，Maker Creator，`#/ac/product/PRODUCT-00102` 与 `#/request/REQ-00103`（独立会话） | 在另一干净会话以 Maker 控制钱包发布类型为 External Item 的 Gear Product，同钱包完成开放准入，从 Pending 到 Open。账本发布者和签名者均为 `creator`。这是总任务第二轮确认的控制权例外，独立作者的权限仍按上两行拦截。 | [390 同钱包签名](round-3-screens/m390-same-wallet-signing.png) · [390 Open](round-3-screens/m390-same-wallet-open.png) | A **合理改编**，按控制权授权。 |
| Pack 待审素材，NFT Holder → Maker Creator，`#/ac/packs/MAKER-TINY/v1` → `#/ac/pack/PACK-00107` | 新版 Artwork 默认 Gear，上传 Teal PNG，在 Access & completion 设 4.50 demo USDC 后两阶段发布。作者没有准入入口。OC Owner 的市场和直接详情均无法购买，直达页无 PNG。Maker Creator 从 Published Packs 打开同一记录，未买凭证即可看实际 800 × 800 PNG、Gear 标记和 V1。 | [1440 素材和详情](round-3-screens/d-06-pack-review-png.png) · [390 滚到 PNG](round-3-screens/m390-06-pack-review-png.png) | E **无可用参照**对应的待审 PNG 卡；A 仅有入口；材质审阅本身为 **合理改编**。 |
| Pack 签名、拒签、未知结果及读回，Maker Creator / NFT Holder，`#/request/REQ-00108` | 点 `Review Pack admission`，最终页同时显示 `PACK-00107` 与 `MAKER-TINY · V1`。切 NFT Holder 并刷新只见钱包门禁。切回 Maker Creator，390 选择 `Decline signature`，刷新仍拒签、Pack 待审；从详情再点同名审核按钮进入同一请求。恢复后模拟结果未知，刷新保留 `REQ-00108/1/1`。`Retry same request` 留在未知状态，停止重试被拦；`Query original transaction` 只读回一次成功回执。已批准后无重复准入入口。OC Owner 购买才得到 `PASS-00110`（`REQ-00109`）。 | [1440 精确签名](round-3-screens/d-07-pack-signing-target.png) · [390 签名](round-3-screens/m390-07-pack-signing-target.png) · [320 首屏](round-3-screens/m320-07-pack-signing-target.png) · [320 滚到按钮](round-3-screens/m320-07-pack-signing-scrolled.png) · [390 钱包门禁](round-3-screens/m390-08-pack-request-wallet-lock.png) · [390 拒签](round-3-screens/m390-pack-signature-declined.png) · [390 详情恢复入口](round-3-screens/m390-supplement-pack-declined-detail.png) · [390 原签名读回](round-3-screens/m390-pack-unknown-reload.png) · [390 确认后刷新](round-3-screens/m390-pack-confirmed-reload.png) | B **合理改编**，同一请求、查询与停止保护；**偏离**，详情不区分新审和恢复，确认结果复用购买者出口。 |
| 版本和陈旧报价，Maker Creator / Market Buyer / OC Owner，`#/ac/items/MAKER-TINY/v2`、`#/request/REQ-00114`、`#/so/wardrobe/SOUL-00118/PACK-00107` | 发布 V2 Certified only 并交同名 `PRODUCT-00113`。V1/V2 各只列自己的记录。Maker 预备认证后，独立发布者暂停 V2 Product（`REQ-00115`）。回 Maker 签旧请求，提示 `Product definition changed`，无回执和扣费；恢复并再签仍失败。归档旧请求并由发布者恢复发行（`REQ-00116`）。V2 Soul 的 Gear 拒 V1 Item，V1 Pack 直达衣柜无附加入口；其原详情仍只给 V1 Wardrobe/Player。 | [1440 陈旧失败](round-3-screens/d-stale-admission-failed.png) · [390 重试入口](round-3-screens/m390-stale-admission-failed.png) · [1440 V2 衣柜](round-3-screens/d-11-v2-wardrobe-isolation.png) · [390 不兼容 Item](round-3-screens/m390-11-v2-wardrobe-isolation.png) | B/C **合理改编**，精确版本拦截；**偏离**，陈旧失败的恢复动线。 |
| Product 暂停与撤销，Market Buyer / Maker Creator，`#/ac/product/PRODUCT-00102` → `#/request/REQ-00124` | OC Owner 在 Starfarer 的 Gear 装 Amber Item（`REQ-00119`），保存 loadout。发布者暂停（`REQ-00122`），发行和新选款禁用，Gear 保留；恢复（`REQ-00123`）重新启用。Maker 撤销弹窗标明永久、保留已装备及禁止新装。进入最终签名页后警告与 ID、版本、槽消失。签名确认后 V1 为 Revoked，无重新准入按钮；V2 后续单独认证（`REQ-00127`）。 | [390 暂停](round-3-screens/m390-12-product-paused.png) · [1440 撤销弹窗](round-3-screens/d-14-product-revoke-review.png) · [390 撤销弹窗](round-3-screens/m390-14-product-revoke-review.png) · [320 撤销弹窗](round-3-screens/m320-14-product-revoke-review.png) · [390 最终撤销签名](round-3-screens/m390-product-revoke-signing-target.png) | A/B **合理改编**已有动作层级；**偏离**，最终签名前的不可逆确认信息。 |
| 持有人应用结果，OC Owner / Market Buyer，`#/so/wardrobe/SOUL-DEMO-TINY`、`#/so/item/ITEM-00105` | 撤销后刷新仍有 Item，换 Body（`REQ-00125`）未改变 Gear。点 `Unequip Gear` 直接保存（`REQ-00126`），刷新显示 Gear 空、原 Item 仍在钱包，直接选款禁用。旧 loadout 的审核弹窗拦截应用。OC Owner 挂牌并由 Market Buyer 买入（`REQ-00132`/ `REQ-00133`）；买家无法进旧持有人的衣柜，新买家自己的同源 V1 Soul `SOUL-00135` 仍不能装该 Item。 | [1440 撤销后保留](round-3-screens/d-15-revoked-wardrobe-retained.png) · [390 卸下后重装被拦](round-3-screens/m390-16-revoked-reinstall-blocked.png) · [1440 loadout](round-3-screens/d-17-revoked-loadout-blocked.png) · [390 loadout 滚到拦截](round-3-screens/m390-17-revoked-loadout-blocked.png) · [320 首屏](round-3-screens/m320-supplement-loadout-first.png) · [320 滚到拦截](round-3-screens/m320-supplement-loadout-scroll.png) · [390 新持有人](round-3-screens/m390-revoked-item-new-holder-v1.png) | C 的 Named loadouts **沿用组件**；D 的构图为 **合理改编**；窄屏审批信息顺序 **偏离**。 |
| Pack 暂停及凭证，NFT Holder / OC Owner，`#/ac/pack/PACK-00107`、`#/so/pack/PACK-00107` | Maker 无暂停入口；发布者暂停新增购买（`REQ-00128`），新买家无购买按钮。OC Owner 仍持原凭证，在 V1 Starfarer 附加和应用 Teal Gear（`REQ-00129`/ `REQ-00130`）。恢复（`REQ-00131`）后新买家重新有购买入口。 | [1440 保有原凭证](round-3-screens/d-18-pack-paused-access-held.png) · [390 保有原凭证](round-3-screens/m390-18-pack-paused-access-held.png) | C/E **合理改编**，报价暂停与资产持有分离。 |

## 三处逐项设计对照

| 对照 | 已定设计事实 | 现状与视觉判断 |
| --- | --- | --- |
| 原准入工作区 J13C／A 与 H5 Item Studio | A 原弹窗将政策、外部产品、读回操作分区。原准入实现以 Root 和 Product ID 作为输入，保存请求与签名分开。 | H5 左作者表单、右本地候选，版本、状态和 PNG 能核对。390 把右栏排到上传、可选颜色和发布按钮之后，审核者第一次进页只看到兼容及作者表单；候选卡没有 ID，需点详情。保留原区段语义，把审核队列前置比改造作者表单更贴合审核任务。 |
| 原前置审核与恢复 B 对比 H5 Product/Pack 签名 | B 受控恢复将状态、原交易身份、下一步查询置于主任务区。A 的审阅对象以 ID 定位。 | H5 的 Pack 钱包页有独立 Pack ID／Maker 版本表。Product 页的同款表只在前一步弹窗出现，签名页变成通用标题和长名称。1440 CTA 可同屏；Pack 压力样例在 320 的确认按钮从 y=928 开始，必须滚动但可达。优先保留稳定标识和风险摘要，避免把重复价格与余额排在关键标识之前。 |
| 原衣柜/保存搭配 C 与 H5 当前／试穿 | J35 原组件明确区分当前装备、独立资产和 Pack，J38 在 Apply 前说明旧引用与当前权限检查。V03 是建议构图。 | 1440 的槽、人物、库存并列，能同时读到当前 Gear 与警示。390/320 依次堆叠，loadout 审核先放角色图和全量槽位，撤销理由和禁用按钮只在滚到底部才出现。保留人物图及 Named loadouts，先呈现阻断摘要，再展开完整差异。 |

## 发现与复验判据

| ID／优先级 | 实际问题与影响 | 建议沿用及复验 |
| --- | --- | --- |
| **R06-01 · 重要** | Product 开放准入和撤销的最终签名页只以 `Target` 显示可重名的名称。撤销页还丢失永久影响、保留现有装备及卸下后禁重装的说明。弹窗有这些字段和提示；从保存的请求直达最终签名时无法核对对象。 | 沿用 Pack 请求现有 `Meta` 和 Product 撤销弹窗 `Notice`。用 V1/V2 同名记录，从保存请求直达，1440/390/320 在确认前均能找到 ID、版本、槽和不可逆影响。 |
| **R06-02 · 重要** | 发布者暂停使旧认证请求因版本变化进入 Confirmed failure，安全性通过。失败页同时给 `Resume original request`，再次确认必失败；回 Product 也先遇到 Resume。当前需先 Stop、归档，再重审。 | 用现有陈旧市场报价的 `Refresh listing review` 交互和 B 的原请求状态卡。显式给“回当前 Product／重新审阅”并保留旧记录。模拟相同暂停，旧请求不得再次进入签名，无扣费。 |
| **R06-03 · 一般** | 长连续名称被截断。390 时 Product 主区可用约 362 px、内容 scrollWidth 851 px；Pack 为 1179 px。1440 Pack 主区约 1180 px、内容 scrollWidth 1834 px，标题仍被裁切；页面级 scrollWidth 看不出这一点。签名 `Meta` 可折行，短 ID 完整。 | 沿用签名 `Meta` 的断词与内缩规则到 `SectionHeader`。用相同 79/96 字符名称测试 1440/390/320，无裁切，版本与 ID 可辨。 |
| **R06-04 · 一般** | 390 的 Product 待审候选排在作者表单后。待审 Pack 的 `Review Pack admission` 在 PNG 之上，按钮可先出现于画面，PNG 还需下滚。素材本身可见，问题在于顺序和审核定位。 | 沿用 A 的区段分工、现有版本选择器、状态卡和素材卡。审核视角首屏露出队列；详情先能核对 ID/版本/Part/素材，再到主确认。用审核钱包在 390 从 V1 深链进入，能在首个滚屏找到待审项，并在到达主按钮前读到素材。 |
| **R06-05 · 一般** | Pack 拒签后回详情仍叫 `Review Pack admission`，实际返回旧请求；未知页点 `Retry same request` 后仍为 Result unknown，缺少区分读回与可重试阶段的反馈。保护生效，结果没有重复。 | 沿用 Product 的 `Resume Product request` 和 B 的原交易查询。拒签后详情明确“恢复原请求”；未知态突出查询且给出当前原签名，避免无反馈重试。刷新后同一 ID 最多一条确认回执。 |
| **R06-06 · 一般** | 390 用 Enter 打开 Product 审核，初始焦点为 Close；直接 Escape 或 Shift+Tab 后 Escape 均不回原触发按钮。下一次 Tab 命中页首 `Skip to content`，审核者需要重新走导航。 | 复用原 `Modal`，关闭前保存触发元素并在原位恢复焦点。键盘打开、Escape 和 Cancel 三种路径测试，焦点落回同一审核按钮。 |
| **R06-07 · 一般** | 390 loadout 对话框可视高 741 px，内容 1227 px；禁用按钮初始 y=1220。320 可视高 741 px、内容 1283 px，按钮初始 y=1277。首屏无拦截理由，320 的 Changed 徽标在长 Gear 名旁被挤成多行。滚到底可操作 Back，拦截有效。 | 沿用 J38 的检查提示和当前 H5 `Notice`，把阻断放到摘要顶部，变化徽标保持完整并允许内容列换行。320 首屏看见原因，滚动仍能访问禁用控件和返回。 |
| **R06-08 · 润色** | Pack 准入成功同时展示 `My Pack access`。点击进入 Maker 的凭证页，找不到刚审核的外部 Pack，因为审核未购买。 | 使用同一结果按钮组件，主要出口为已审核 Pack 或返回待审队列。审核成功后应读到目标 ID／版本，购买成功才给凭证出口。 |

## 已知边界与未覆盖

- 同钱包兼任权限按 Maker 控制权判定，复现保留。拒签、取消是签名/请求状态，H5 本版待审 Pack 页面无独立的“拒绝发布”决策；拒签后仍待审。
- H5 本版 Pack 生命周期覆盖暂停及恢复报价；批准后 Maker 详情未提供 Pack 撤销入口。原 exact 源码 E 有独立的治理撤销与读回能力，本轮没有对应的原画面或 H5 路径可验证，Product 的永久撤销已实跑。[已准入 Pack 的审核者入口](round-3-screens/d-pack-admitted-reviewer-actions.png)
- 通过一次同账本、跨钱包的陈旧请求序列验证冲突保护。未模拟真实并发链上结算、主网对象长 ID、真实钱包扩展或实体手机触控。

## 目标原型 · 建议

以下是用同一 v1.4 构建在隔离浏览器临时编排后拍摄的静态目标图。沿用发布版页头、配色、表格、现有按钮样式、Teal PNG 与 Starfarer 的真实画布。新增分组、文案、操作排序和签名摘要标为 **Design proposal**。原型使用本轮样例 ID 和简短展示名，队列画面把两类待审状态并列供设计评审。真实操作和账本结果以上面的实跑截图为准。

### 入口到准入

| 目标画面 | 操作入口与用户可见内容 | 完成判据与来源 |
| --- | --- | --- |
| [01 · Maker 待审队列，1440](round-3-prototypes/01-review-queue-desktop.png) · [12 · 队列首屏，390](round-3-prototypes/12-review-queue-mobile.png) | Maker Creator 从 `#/ac/items/MAKER-TINY/v1` 进入。先见 V1、准入政策、两类待审记录、作者和 Gear，再选 `Review Product` 或 `Review Pack`。 | 进入准确对象的详情。保留 A 的版本/权限语义和现有 Product、Pack 卡片，前置统一队列为建议（R06-04）。 |
| [02 · Pack 素材与范围，1440](round-3-prototypes/02-pack-material-desktop.png) | `#/ac/pack/PACK-00107`，Maker Creator 先核对 Teal PNG、画布、Gear、V1、作者、价格，然后 `Review Pack admission`。 | 审核前可见实际 PNG、ID、Part 和目标版本；签名页继续携带这些事实。保留现有 Pack PNG 与详情字段，透明底和阅读顺序为建议（R06-04）。 |
| [13 · Product 素材与范围，1440](round-3-prototypes/13-product-material-desktop.png) | `#/ac/product/PRODUCT-00102`，Maker Creator 先核对 Amber PNG、Product ID、V1、Gear、作者和已发行数量，再走开放或认证准入。 | 确认内容与目标后才能选择审核动作；此时 Item 仍未发行。沿用现有 Product 素材和 A 的两个审核动作，前置核对区为建议。 |
| [03 · Product 准入签名，390](round-3-prototypes/03-product-approval-mobile.png) | `#/request/REQ-00103`。Product 弹窗进入钱包后继续显示对象 ID、精确版本、Gear、revision、费用和 Pending → Open。 | 可取消，或由 Maker 控制钱包确认至 Open；发行仍归 Product 控制者。沿用 A 的已审阅目标及现有 Pack 签名 `Meta`（R06-01）。 |
| [03b · Product 已 Open 与钱包交接，390](round-3-prototypes/03b-product-open-handoff-mobile.png) | **Maker Creator** 在 `REQ-00103` 签名成功后点 `Open Item Product`，回到 `#/ac/product/PRODUCT-00102`，看到 `Open · Active`、`MAKER-TINY · V1`、Gear、Product controller 为 **Market Buyer**，已发行数量为 0。 | Maker 的批准在此完成。切 **Market Buyer** 以 `Review issuance` 发给 **OC Owner**。再切 **OC Owner**，在 V1 Starfarer 的 Gear 选择已发行的 Item 并确认穿戴。Open 和控制者来自发布版实际读回，交接提示为建议。 |
| [09 · Pack 准入签名，390](round-3-prototypes/09-pack-approval-mobile.png) → [10 · 已准入读回，1440](round-3-prototypes/10-pack-confirmed-desktop.png) | `#/request/REQ-00108`。同屏核对 Pack ID、版本和 Gear，确认后回队列或查看已准入 Pack。 | 准确 V1 Pack 可购买，Maker 审核钱包不会因审批获得凭证。保留现有 Pack 签名目标与成功组件，按审核角色调整按钮（R06-08）。 |

### Maker 撤销与持有人卸下

05–07 从 Product 已获准入、已发行且已穿戴的状态开始。**Maker Creator** 确认撤销。**OC Owner** 刷新核对原层，并决定是否卸下。

| 目标画面 | 操作入口与用户可见内容 | 完成判据与来源 |
| --- | --- | --- |
| [05 · 永久撤销签名，390](round-3-prototypes/05-revoke-admission-mobile.png) | Maker Creator 从 V1 Product 点 `Review revocation`，最终签名前仍可核对 ID、V1、Gear 和已装备层规则。 | 取消可退出，确认后仅该记录变 Revoked。沿用现有撤销提示，最终签名保留风险和动作专名（R06-01）。 |
| [06 · 已穿戴层保留，1440](round-3-prototypes/06-revoked-equipped-retained-desktop.png) | OC Owner 回 `#/so/wardrobe/SOUL-DEMO-TINY`。Body 更换后，当前 Gear、Item ID、Starfarer 实际 Amber 叠层和 `Unequip Gear` 同屏。 | 刷新仍显示既有层，且提前读到卸下后只能持有、无法重装。沿用 C 的装备/钱包语义和 v1.4 画布，前置警示为建议。 |
| [07 · 卸下后不可重装，1440](round-3-prototypes/07-unequipped-reinstall-blocked-desktop.png) | 同一衣柜卸下后刷新。Gear 显示 Empty，实际画布已移除 Amber，钱包仍有同一 Item，`Select Style` 禁用。 | 直接选择和旧 loadout 都不会把该 Item 装回，钱包持有权保留。沿用原衣柜现有动作和真实模拟状态。 |
| [11 · 旧 loadout 被拦，320](round-3-prototypes/11-loadout-blocked-mobile.png) | 同一衣柜在卸下后点旧 loadout 的 `Apply to Soul`。首屏就显示 Gear 原因、Item ID、当前空槽和禁用的提交。 | 维持装备原状，持有人可返回或展开其他槽位差异。沿用 C 的权限检查和原对话框，摘要前置为建议（R06-07）。 |
| [08 · 陈旧请求恢复，390](round-3-prototypes/08-stale-review-recovery-mobile.png) | `#/request/REQ-00114` 中 V2 Product 已被发布者暂停。显示失败、未扣费、所审版本和当前生命周期，并能返回当前 Product。 | 陈旧请求无法继续签名，需从最新对象重审。用 B 的原请求提示及现有陈旧挂牌恢复作为参照（R06-02）。 |

### 发布者的独立分支

暂停和恢复由 **Market Buyer** 作为 Product 控制者发起。这条分支独立于 Maker 审核者的批准或撤销，也不要求持有人卸下。

| 目标画面 | 操作入口与用户可见内容 | 完成判据与来源 |
| --- | --- | --- |
| [04 · 发布者暂停发行确认，1440](round-3-prototypes/04-pause-issuance-desktop.png) | Market Buyer 从 Product 详情点 `Pause issuance`，签名时看到 Active → Paused、受影响范围、恢复条件。 | Product 暂停后不可新发行或新装，持有人仍保留已装备层。沿用现有 Product 暂停提示和签名结构。 |

手机目标图保留现有 Logo、钱包与导航，在 390 px 将顶部动作独立排一行。截图待连接提示消失后取证。衣柜 06 和 07 的 Body 均为 Arctic Vanguard B，Gear 的增减可直接对照。
