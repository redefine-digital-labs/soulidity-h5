# 装备持有人 · 第三轮独立审计

**汇总。** v1.4.0 的入库、试穿、Body/Gear 穿戴、换装、卸下、刷新、私有搭配、付费 Pack 和 Wayfinder 练习均走到了实际效果。跨 Soul 占用、挂牌、撤销准入和陈旧报价拦截已实跑。新增 **3 项重要、3 项一般、1 项润色**，本轮未见阻断整个角色旅程的问题。最重要的是**无变化的审核仍会扣演示费用**、**全套搭配会释放预设未指定的第二格 Item**，以及**同名装备审核无法区分独立 Item 与 Maker 样式**。这些问题都出现在同一发布构建。

2026-11-09（莫斯科时间），以全新 Chrome 156.0.8078.80 / Playwright 隔离会话访问 `127.0.0.1:8787`。浏览器只请求本地构建。已发布的 Sites v6 对应 `h5-v1.4.0`、Git `d92cd1b0267db7e8e4d000b69c21810f387918a8`。实际 HTTP 的 `app.js` SHA-256 为 `d38d0d0370ec5e7774ccb7a6d3564b070b3d8b0f85256e7e734894f263d3582e`，`theme.css` 为 `dcb0c794f7a2e75bf2c77bc357582a846ab62a58a00a167e018fbca8e8924ea5`。测试视口为 1440 × 900/1000、390 × 844 和 320 × 844 CSS px。手机另用触摸输入点选槽位、选款和练习。收据、费用和请求均属于本地演示账本。分场景新建会话，因此请求 ID 会重用。

- 持有人入口为 `#/so/soul/SOUL-DEMO-TINY/wardrobe` 或 `#/so/mine/components`，主操作页为 `#/so/wardrobe/SOUL-DEMO-TINY`。角色为 `OC Owner`，默认 Soul 绑定 `MAKER-TINY · V1`。[原私有 H5 衣柜](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/so/wardrobe/SOUL-DEMO-TINY)
- 访客练习入口为 `#/so/soul/SOUL-WAYFINDER/wardrobe`。用默认 `Maker Creator` 和 `Market Buyer` 核对挂牌练习与持有人边界。准入场景由 `Maker Creator` 撤销，切回 `OC Owner` 继续。[原私有 H5 练习](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/so/soul/SOUL-WAYFINDER/wardrobe)

## 参照与证据边界

下文参考路径以 `output/user-guide-confirmed-ui/` 为根。**原控件**以 `baseline/so-exact/web/components/souls/native-wardrobe.tsx`、`native-equipment-preview.tsx`、`native-loadouts.tsx` 和 J35C–F、J39A–Z 为准。截图 `screens/so30-wardrobe.png`、`w03-original-ready-equip.png`、`w05-original-result-top.png` 和 `v3-loadouts-ready.png` 为这些原控件的**受控采集**。其中 Red hat 测试素材与本轮 TINY 的 Item 不同。

**同 OC 受控补验**见 `releases/v3/oc-integration/README.md`、`steps.zh-CN.json` 和 `screens/v3-oc-body-b-current.png`、`v3-oc-gear-b-result.png`。它证明同一身份的分槽操作、当前外观与原图可分别回读。**建议设计**见 `bilingual/visual-steps.zh-CN.json` V03–V12、`screens/v01-current-zh.png`、`v03-compare-zh.png`、`v05-review-zh.png` 和 `releases/v3/Soulidity_OC_and_Wardrobe_Visuals_v3/wardrobe-reference/{README.md,app.js,style.css}` 的 W01–W10。两者的分类依据是 `SPEC.md` 和 `SOURCE_MAINTENANCE.md`。建议设计的本地示例不能证明产品授权或生产写入。

## 按屏实跑

`Starfarer` 下指 `SOUL-DEMO-TINY`，`Wayfinder` 下指 `SOUL-WAYFINDER`。除特别标明，均用 `OC Owner`，主链两件 Gear 在 UI 购买或由 Item Studio 发给钱包。双格 Gear 与长名称/ID 各使用独立预置，变更和撤销通过实际界面触发。

| 视口、路由和角色 | 实际操作与结果 | 证据与参照归类 |
| --- | --- | --- |
| 1440，`#/so/soul/SOUL-DEMO-TINY/wardrobe` | 查看 `Permanently enabled`、绑定 V1、修订与持有人，再点 `Open Wardrobe`。切到 `Market Buyer` 直接访问衣柜，只有切换钱包入口。 | [详情入口](round-3-screens/33-desktop-soul-entry.jpg) · [390 非持有人](round-3-screens/28-phone-other-wallet.jpg)。**合理改编**。保留原组件的 owner/revision/availability 判断，H5 用独立编辑页。 |
| 390，`#/so/mine/components` → `#/so/item/ITEM-GEAR-C` → `#/so/wardrobe/SOUL-DEMO-TINY/ITEM-GEAR-C` | 买入 C，打开钱包资产卡和 Item 详情，点 `TINY Starfarer · Wardrobe`，Gear 预选。买入与装备分开。Item 的详情仍显示持有人和兼容入口。 | [钱包](round-3-screens/34-phone-wallet-entry.jpg) · [Item 详情](round-3-screens/35-phone-item-entry.jpg)。**合理改编**。对照 J35C 的 J48 到账→衣柜→钱包组件。 |
| 1440，`#/so/wardrobe/SOUL-DEMO-TINY` | 购买 `ITEM-BODY-B` 和 `ITEM-GEAR-C`。仅 Body/Gear 各一格，Background/Face/Mouth/Eye/Hair 固定。Body 穿 B 后 Gear 保持 A，画布改变。换 Gear 到 C 后两件 ID 都保留，面部固定层仍能看到。B/C Gear 贴合原画布头部且覆盖部分眼侧和发侧，Body 位于脸和发之后。卸下 Gear 后 Body B 仍在，Gear Item 释放。用 Maker `Archive Armor C` 替换 Body 后 `ITEM-BODY-B` 显示 `In wallet`，刷新保留。 | [Body](round-3-screens/01-desktop-body-wallet.jpg) · [Gear](round-3-screens/02-desktop-gear-wallet.jpg)。**合理改编**。原联调的分槽、修订、原图分离保留。三列使用建议稿 W01–W03 的语义，但压缩方式不同。 |
| 1440 和 390，钱包 Gear 的 `Select Style` | 初次打开已有 `Default/Original` 或旧件默认 Style。Legacy C 还显示两种模拟配色。用 Enter 打开，用 Esc 关闭后焦点落到 BODY，下次 Tab 落到页脚 `Demo guide`。390 可实际点击选款和试穿。 | [桌面选款](round-3-screens/03-desktop-picker.jpg) · [390 选款](round-3-screens/06-phone-picker.jpg)。**合理改编**了 J35C/D 的控件和顺序，默认值与原控件逐级启用不同。焦点问题见 W07-05。 |
| 390 和 320，同衣柜 | 触摸 Gear 后边框和 `aria-pressed=true` 可确认选择，Inventory 标题和当前行重复显示 Gear 和 Item ID。390 能走到成功回执，320 刷新后能重新打开并取消选款。320 长名称及 66 字符测试 ID 自动换行，页面宽 320，弹窗内宽和滚动宽都为 290。 | [390 槽位与立绘](round-3-screens/05-phone-board.jpg) · [390 保存区](round-3-screens/07-phone-actions.jpg) · [390 回执](round-3-screens/flow-11-mobile-receipt.jpg) · [320 槽位](round-3-screens/08-320-board.jpg) · [320 库存](round-3-screens/09-320-wallet-row.jpg) · [320 长名称库存](round-3-screens/18-320-long-inventory.jpg) · [320 长 ID 弹窗](round-3-screens/19-320-long-picker.jpg)。**无可用参照**用于 320 px 逐像素比对，W01–W03 仅提供布局意图。问题见 W07-04。 |
| 1440，逐步审核 → `#/request/REQ-00107` → 原衣柜 | 买入 C 和另发 `ITEM-00105`。钱包 Item 先 `Try component`，审核前仍是旧 Gear。确认替换后刷新，旧件 `In wallet`，新件 `Equipped here`。从新件详情再进，`Unequip Gear` 原页直接确认并留回执 `REQ-00108`。刷新显示空 Gear，两件都归原钱包。 | [替换读回](round-3-screens/flow-02-replaced-and-reloaded.jpg)。**合理改编**。保留 J35E/F 的原请求与回读，入口改为 `Query last equipment receipt`。同名和无变化分支见 W07-01/03。 |
| 1440 和 390，`#/so/wardrobe/SOUL-DEMO-TINY` 的 `Try a full look`、`Named loadouts` | 桌面点 B 全套只试穿，取消保持修订 1。审核并应用一次后 Body/Gear 均 B、修订 2。保存私有命名搭配走两次审批，装备仍修订 2。刷新并重新解锁，看见原卡。先卸下 Gear，390 用 `View → Apply to Soul` 再次审核，确认后刷新读回 B、修订 4。 | [桌面试穿](round-3-screens/10-desktop-batch-preview.jpg) · [桌面审核](round-3-screens/11-desktop-batch-review.jpg) · [桌面私有库](round-3-screens/12-desktop-private-loadout.jpg) · [390 私有库](round-3-screens/13-phone-private-loadout.jpg) · [390 应用审核](round-3-screens/14-phone-loadout-review.jpg)。**沿用组件**。J39 原控件由 H5 `src/vendor/native-loadouts.tsx` 与模拟适配器承接。全套卡与比较区见 W07-02/06。 |
| 1440，双格预置 `#/so/wardrobe/SOUL-DEMO-TINY` 和 `#/so/wardrobe/SOUL-AUDIT-OTHER` | 默认第一格 A，可让第二格的 C 与它同时渲染，头侧两层有重叠，未观察到遮挡固定层以外的异常裁切。只装一件后切第二格，同 ID 在 `Select Style` 即被拒绝。先卸下再装第二格，刷新只保留 `gear@2` 的引用；另一个 Soul 显示 `Equipped on another Soul` 并禁用。 | [双格合成](round-3-screens/24-desktop-double-gear.jpg) · [同件占用](round-3-screens/flow-04-duplicate-blocked-at-selection.jpg)。**无可用参照**用于双格 TINY 合成。V03 原设计图只有每部位一个槽位。批量丢引用见 W07-02。 |
| 1440 和 390，`#/so/wardrobe/SOUL-DEMO-TINY/PACK-ARCHIVE` → `#/so/pack/PACK-ARCHIVE` | 桌面未购显示 `Access required`。买入 4 demo USDC 得 pass，附加定义是单独的确认，Gear 仍 A。390 点 `Choose slot for this Style`、试穿并确认，Gear 显示 Pack 样式，账本无 Item 引用，Complete 用量未增加。切换 Market Buyer 后其钱包仍需购买，非持有人进衣柜被拦截。 | [未购](round-3-screens/15-desktop-pack-locked.jpg) · [390 附加后](round-3-screens/16-phone-pack-attached.jpg) · [390 Gear 已装](round-3-screens/17-phone-pack-slot.jpg)。**合理改编**。原 `native-wardrobe.tsx` 的 held access、attach/select 分开保留，H5 增加独立报价入口。 |
| 320 和 1440，外部件 Product、衣柜和私有搭配 | 预置获准的 External Item，320 选已配置的 Pulse green 实装。保存搭配后用 Maker 控制者撤销，切回持有人并刷新。已穿件仍显示在 Gear，可卸下，钱包保留原 ID。直接重装禁用，旧搭配提交也显示撤销原因并禁用。 | [320 选款和色通道](round-3-screens/19-320-long-picker.jpg) · [撤销后仍穿戴](round-3-screens/20-desktop-revoked-retained.jpg) · [旧搭配被拦截](round-3-screens/21-revoked-loadout-blocked.jpg)。**无可用参照**用于这组 v1.4 撤销布局，原控件只用来核对设备来源和准入语义。 |
| 1440，`#/so/item/ITEM-GEAR-C`、Soul 详情和衣柜 | Item 的 `Review unequip and list` 审批后 Gear 空，Body 未动。挂牌 Item 禁止选款，撤单后恢复。Soul 挂牌列出两个待移除项，确认后 Body/Gear 空，原封面及固定层保留。挂牌中 Maker 试穿可用但两种提交禁用，撤单后可选款且仍为空。 | [Item 挂牌](round-3-screens/flow-07-listed-item.jpg) · [Soul 挂牌](round-3-screens/flow-09-listed-soul-blocked.jpg)。**偏离**原 `native-wardrobe.tsx` 常驻挂牌说明，H5 在试穿操作区或详情页提示，第二轮已记。 |
| 1440，同会话双标签页 `#/request/:id`、衣柜、Soul 详情 | A 生成挂牌报价，B 先换 Body。A 审批显示陈旧报价、修订未退回、价格保持空，存在 `Refresh listing review`。再模拟装备签后结果未知，B 的衣柜显示 `Resume equipment request`、禁用选款，继续挂牌提示必须先查原请求。A 刷新后从同 ID 查询，只有一个成功回执，刷新读到 Body C。 | [陈旧报价失败](round-3-screens/22-desktop-stale-listing.jpg) · [签后未知时阻拦挂牌](round-3-screens/23-concurrent-unknown-lock.jpg)。**合理改编**。原 J35E 的只查原请求原则保留，故障由模拟选项注入。 |
| 1440、390 和 320，`#/so/soul/SOUL-WAYFINDER/wardrobe` → 同一 Soul 的设置和衣柜 | 1440/390 Amber 试穿并练习装备，Teal 替换、卸下。刷新恢复 Teal 预览及空练习槽，练习前后账本相同。320 点 Signal 槽焦点移到练习库存标题。另用挂牌持有人撤单，Amber 作为设置草稿默认值，完成两阶段启用后在同一 Soul 衣柜保存 Teal，刷新保留，修订 1→2。 | [1440 练习](round-3-screens/31-desktop-wayfinder-practice.jpg) · [390 练习](round-3-screens/26-phone-wayfinder.jpg) · [320 练习](round-3-screens/27-320-wayfinder.jpg) · [启用后实装](round-3-screens/32-desktop-wayfinder-permanent.jpg)。**无可用参照**用于原官网 Wayfinder 的练习。该面板是 H5 补充，建议稿提供区分当前与试穿的原则。 |

## 四个关键屏的设计比对

| 屏幕 | 可核实的设计事实 | 本轮判断 |
| --- | --- | --- |
| 槽位／立绘／库存 | 原控件将当前外观、装备修订、Wallet components 分区排列。同 OC 的受控联调保留原图和当前外观两份。建议 W01–W03 给立绘独立左区、横向部位卡和裁切后的零件图。H5 1440 中间画布 450 × 450，右库存宽 418，左槽位宽 228。 | 三列合理地把当前槽位和效果放到一起。320 两列的槽位只宽 105，内部仍有 48 图标、间距和内边距，普通英文款名也按单词中段断开。见 W07-04/07。 |
| 钱包选款／装备确认 | J35C/D 在原 Item 行显示 Style、按来源显示适用颜色，控件未选齐前禁用；启动装备后进入原签名和确认。v1.4 的对话框显示 Item ID、Part、已填的 Style 与 Original，提供独立 `Try component` 与直接保存按钮。 | 模态让同槽多件的选款更清楚。审批仍可从试穿进入，但按钮层级与手册的逐步审核顺序有偏差，且离开模态丢键盘焦点。应保留原 ID／样式／颜色的可辨识信息。见 W07-03/05。 |
| 全套试穿／审核 | 建议 W10 将两幅 OC 等宽并排，W08 的主要列表关注变化；原受控联调保留固定身份和每格样式。H5 的两幅 450 px 图上下排列，审核含五条未变的固定层、Body 和 Gear。 | 将固定层保留在底层是合理的，默认逐条展示却拉长了审核。手机上滚动后看不到选中槽位与预览。应让变化项优先，原始详情可展开。见 W07-01/02/06。 |
| 私有搭配／回执 | 原 NativeLoadouts 有 `Refresh loadouts`、历史持有期、命名输入、卡片与费用阶段，J39 受控截图可核对。H5 使用同名控件和两步模拟请求，从卡片打开独立装备审核。 | **沿用组件**。390 卡片可完整读名，应用后仍由装备修订和原请求回执确认。用户可区分保存引用与写入装备。 |

## 新发现与复验标准

| ID／优先级 | 实测与影响 | 可沿用的组件／复验标准 |
| --- | --- | --- |
| **W07-01 · 重要** | 已装 `ITEM-GEAR-C` 时选择完全相同 Style/Original，试穿后 `Equip selected` 禁用，`Review & apply look` 仍能进入。审核没有任何 `Changed`，继续确认 `REQ-00103` 后扣 0.02 demo USDC，修订 2→3，look/refs/styles/tints 全部一致。用户可能为零变化付费。 [零变化审核](round-3-screens/29-noop-review.jpg) · [回执](round-3-screens/30-noop-receipt.jpg) | 复用现有 `sameSlot` 和 `changes` 控制两条提交路径，在创建请求前统一校验。无变化时明确显示已穿戴，不生成请求、收费或新修订。 |
| **W07-02 · 重要** | 双格预置中 Gear 1 为 A、Gear 2 用钱包 `ITEM-GEAR-C`。应用只给 Body/Gear 主槽定义样式的 B 后，第二格的外观仍是 C，Item 引用却被清掉，钱包行回到 `In wallet`。审核显示 `Gear · 2 / Expedition Gear C → Expedition Gear C / Changed`，没有说明释放。此时用户可能误判哪个槽仍实际占用独立资产。 [审核证据](round-3-screens/25-batch-secondary-gear.jpg) | 沿用 W04 批量草稿与现有槽差异审核。只改预设点名的槽位，复验第二格引用保持。若业务明确要求释放，审核需列出 Item ID、目标类型及钱包去向并由用户确认。 |
| **W07-03 · 重要** | 单 Gear 当前是钱包独立 C 时，同名 Maker C 卡也有选中边框。点该 Maker 卡试穿，Gear 审核显示 `Expedition Gear C → Expedition Gear C`，有 Changed 但看不到 `ITEM-GEAR-C` 或来源。使用同一美术时，用户只能看到相同名称和相同造型。 [当前槽和卡片](round-3-screens/02-desktop-gear-wallet.jpg) · [审核](round-3-screens/04-review-identical-names.jpg) | 沿用 Item 详情的来源、简短 ID 和 `Equipped here` 标记。两端都显示来源，当前独立件仅在钱包行标已穿戴，审核明确哪件回钱包；同名但不同 ID 的替换也可区分。 |
| **W07-04 · 一般** | 390 的当前画布 194 × 194。试穿状态的 Gear 槽起点到直接保存按钮相差约 999 px，超过一屏。320 槽宽 105，画布宽 137，默认名 `Expedition Gear C` 在槽卡断为 `Exped / ition / Gear / C`，要到下方 Inventory 行才能连续读名。选中边框仍可辨认，长 ID 未溢出。 [390](round-3-screens/07-phone-actions.jpg) · [320](round-3-screens/08-320-board.jpg) | 沿用 W01–W03 的部位选择与当前身份提示。窄屏用更紧凑的部位摘要、正常词边界和贴近试穿的操作栏。320 可完整读当前 Gear 与状态，滚到操作区仍能确认选中槽位。 |
| **W07-05 · 一般** | 1440 键盘 Enter 从 Item 的 `Select Style` 打开原生 dialog，Esc 关闭后实际焦点为 BODY，下一次 Tab 落在页脚 `Demo guide`。键盘用户需要重新定位到库存。 | 沿用 `src/ui.jsx` 的 Modal，关闭时恢复触发按钮。复验 Esc、Cancel 后焦点回到当前 Item 选款，下一次 Tab 在同一行或下一合理控件。 |
| **W07-06 · 一般** | 1440 的当前和试穿各 450 px 高，画布起点分别为页面 y=422 和 y=916，视觉对比需滚动。单 Gear 审核仍渲染 7 行，含 5 行固定层与未变 Body，390 首屏看不到提交。 [双画布](round-3-screens/10-desktop-batch-preview.jpg) · [窄屏审核](round-3-screens/14-phone-loadout-review.jpg) | 沿用建议稿 W10 等宽并排对比和 W08 变化列表。1440 同一屏可比较两图，390 优先展示变化，固定层合并为可展开一行，提交在滚动容器中保持可达。 |
| **W07-07 · 润色** | 1440 Gear 样式图框为 178 × 84。按 PNG alpha >32 的边界及实际 `object-fit: contain` 计算，C 的可见装备约 21 × 32 px、B 约 40 × 26 px。大块透明留白让近似造型难以扫读。整体立绘并未被这类缩略图裁切影响。 [库存图框](round-3-screens/02-desktop-gear-wallet.jpg) | 沿用 W03 的部位缩略图裁切，只调卡片预览的透明边留白，合成继续使用原全画布。三件 Gear 在同一排的有效图形大小接近，关键形状完整。 |

**已知限制。** 第二轮已经记录同件锁在 `Select Style`、移槽须先确认卸下、`Unequip` 原页直接确认、挂牌在试穿区提示。本轮把这些行为作为复验基准。可见收据和已发布构建一致，但真实链路的签名、索引和生产钱包未在本次演示角色中操作。准入撤销以受控获准长名称件验证，未把该预置当成外部发行的生产验收。

## 目标原型 · 从入口到实际效果

以下画板以 **目标原型 · Proposed UI** 标记。以 v1.4 的 `theme.css`、Soulidity 标识、真实 TINY 原图和透明分层重排。经 Playwright 在隔离的临时 HTML 中逐步点通主线；画板上的请求是状态示意。实际发布版证据见前文 `round-3-screens/`。目标稿保留现有导航、资产卡、选款对话框、状态标签、逐步审核和钱包回执。窄屏部位行、裁切后的库存图、并排对照、差异摘要、统一审核与只读提示是建议改动。

22 张画板的顶栏统一复用发布版 H5 的 Soulidity Navbar（`src/vendor/soulidity-navbar.tsx`、`src/vendor/nav-create-menu.tsx` 和 `src/main.jsx` 的钱包与切换控件）。桌面顺序为 Market → Community → My Souls → 紫色 `+ New` 下拉 → Docs。320 px 以同一行呈现标识、钱包和原手机菜单，实测菜单按钮为 36 × 36 px，完整可见并能开关。画板的原型标识条保留，`Saved requests` 和 `Demo controls` 等全局入口以发布版 H5 为准。

| 入口与动作 | 用户看到什么，如何确认完成 | 组件来源与画板 |
| --- | --- | --- |
| **01 · Soul 详情或钱包 Item**。从 `#/so/soul/SOUL-DEMO-TINY/wardrobe` 点 `Open Wardrobe`；或从 `#/so/mine/components` 进入 `ITEM-GEAR-C` 详情，点对应 Soul 的衣柜。 | 详情显示持有人、绑定 V1 和当前 Body/Gear；钱包显示 Item ID、归属和可兼容 Soul。两个入口都进入同一衣柜，钱包入口预选 Gear。 | 沿用 H5 详情 Wardrobe 页签与 Equipment compatibility 卡，原逻辑见 J35C。 [Soul 入口](round-3-prototypes/01-soul-entry.png) · [钱包 Item 入口](round-3-prototypes/01b-wallet-entry.png) |
| **02 · 确定槽位与 Item**。在 `#/so/wardrobe/SOUL-DEMO-TINY` 选 Gear，从 Wallet components 点 `ITEM-GEAR-C` 的 `Select Style`。 | Gear 选中，立绘仍佩戴 A；库存明确 C 和 Scope 都在钱包，缩略图使用同一原始 PNG 的可见区域。选款弹窗显示 Item、目标槽、Style、Original，关闭返回原行。 | 沿用 `EquipmentBoard`、H5 的选款框和 J35C/D，裁切方式参照 W03。 [库存](round-3-prototypes/02-inventory.png) · [选款](round-3-prototypes/03-style.png) |
| **03 · 试穿**。点 `Try component`，对比后点 `Review & apply look`。 | 左边显示当前 A 和修订 1，右边显示未保存的 C。Gear 当前状态与候选 Item 同屏可辨。320 px 的 CTA 位于对照图下方、库存前，第一屏可达。取消回到当前。 | 建议 W10 的等宽对比与 W06/W07，窄屏把摘要放回立绘附近。 [桌面对照](round-3-prototypes/03-try-on.png) · [320 px 对照与 CTA](round-3-prototypes/15-phone-320-try-on.png) |
| **04 · 确认目标和费用**。在差异页核对后点 `Review equipment request → Approve and continue`。 | 默认显示唯一变化 Gear，来源由 Maker style 变为 External Item，并列出 `ITEM-GEAR-C`。未变的 6 项可展开。模拟钱包再次显示 Soul、Gear、Item ID 与 0.02 demo USDC。 | 沿用 H5 请求页与 J35D/E，建议 W08 变化优先。 [差异审核](round-3-prototypes/04-review.png) · [钱包审批](round-3-prototypes/04b-wallet-approval.png) |
| **05 · 穿戴效果和原回执**。确认成功回衣柜，点 `Review phases and receipts`，再返回原页。 | 立绘显示 C，Gear 和钱包行都引用 `ITEM-GEAR-C`，修订 2。回执可按同一请求 ID 查看已确认槽位、Item 和费用。 | 沿用 H5 确认回执、J35E 原交易回读与原 Current equipped appearance。 [穿戴后](round-3-prototypes/05-equipped.png) · [回执详情](round-3-prototypes/05b-receipt.png) |
| **06 · 替换**。点 `Preview replacement` 或第二件 Item 的 `Select Style`，进入同一审核与钱包确认。 | 审核显示旧件 `ITEM-GEAR-C` 与新件 `ITEM-00105` 的来源、ID 和回钱包去向。成功后修订 3，立绘戴上 Scope，C 标为 `In wallet`。 | 保留原控件的原子替换与回读语义，建议审核加资产差异。 [替换审核](round-3-prototypes/06-replacement-review.png) · [替换后](round-3-prototypes/07-replaced.png) |
| **07 · 卸下和最后读回**。点 `Unequip Gear`，查看 Gear → Empty，进钱包确认。 | 确认后修订 4，立绘无 Gear，Body 与固定层保留，两件 Item 都在钱包。回执列出被释放的 ID，可返回钱包。 | 原 J35F 的卸下与归属语义，使用原请求模式补上当前 H5 直接卸下缺少的审核。 [卸下审核](round-3-prototypes/08-unload.png) · [空槽与钱包](round-3-prototypes/09-empty.png) |
| **分支 · 零变化**。在同一 Gear 再选已穿戴的 Item、Style 和 Color。 | 操作栏说明当前已穿戴，审核禁用。完成判据是修订、费用和请求数量保持原值。 | 沿用 H5 已有的直存禁用状态，将同一判定用于逐步审核。 [无变化](round-3-prototypes/10-no-change.png) |
| **分支 · 访客练习**。打开 `#/so/soul/SOUL-WAYFINDER/wardrobe`，在 Amber 已练习穿戴时选 Teal，点 `Replace with Teal`，再点 `Unequip`。 | 黄条和 `Practice only` 明示练习。可同时看 Amber 与 Teal，卸下后槽显示 Empty、画布没有叠层。刷新恢复练习初始状态，演示账本无新增请求。 | 沿用 H5 Wayfinder 的面板、角色图和 Signal 原素材，建议把练习身份、当前及候选并列。 [390 px 练习对照](round-3-prototypes/11-wayfinder.png) · [390 px 卸下](round-3-prototypes/11c-practice-empty.png) |
| **分支 · 挂牌只读**。挂牌后从 Soul 详情进入衣柜。点 `Preview a Maker style`；若需装备，从 `Go to listing controls` 处理撤单。 | 进入即显示只读原因。Body/Gear 空、固定层仍渲染，钱包选款禁用；Maker 可以试穿，提交保持禁用。撤单后可选款，两个槽仍空。 | 原 `native-wardrobe.tsx` 的常驻挂牌说明，H5 的只读和撤单状态。 [只读衣柜](round-3-prototypes/12-listed.png) · [只读试穿](round-3-prototypes/12b-listed-preview.png) · [撤单恢复](round-3-prototypes/12c-delisted.png) |
| **分支 · 已穿戴件的准入撤销**。Maker 已撤销，持有人回衣柜查看，按 `Unequip Gear` 审核并确认。 | 当前仍可读到独立 Amber 及其 ID，撤销原因和选款禁用可见。卸下后 Gear 为空，原 ID 保留在钱包，选款仍禁用。 | 沿用发布版的撤销提示、来源/ID 和可卸下状态，建议把限制置于工作台顶部。 [撤销后仍穿戴](round-3-prototypes/13-revoked.png) · [释放后](round-3-prototypes/14-revoked-removed.png) |

![目标原型 · 当前和候选并排，操作栏保留目标槽位和 Item ID](round-3-prototypes/03-try-on.png)
