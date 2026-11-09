# 08 · Pack 作者 · 第三轮

## 汇总

2026-11-09（Europe/Moscow），本地复验发布标签 `h5-v1.4.0`，提交 `d92cd1b0267db7e8e4d000b69c21810f387918a8`。HTTP 返回的 `app.js` SHA-256 为 `d38d0d0370ec5e7774ccb7a6d3564b070b3d8b0f85256e7e734894f263d3582e`，与发布包一致。桌面 1440 × 1000、手机 390 × 844 分别使用新的 Chrome 演示钱包上下文，拥挤的 Artwork 和长名称审核补 320 × 720。所有写入均经本地 H5 页面控件。截图为本轮实跑。

- 正向已从 Maker 页签、三份独立草稿、两张 PNG 合成、价格与配额，跑到恢复发布、Maker 准入、买家取得 pass、Player 同时选中两处 Pack Style。桌面首次 Complete 免费、第二次 2.00 demo USDC、第三次禁用。390 另跑了取消第二阶段、继续原请求、购买后暂停与恢复。
- 新增 3 项重要问题。外部作者的 Maker 内入口被禁用，另一标签页能换掉已打开确认框里的草稿，暂停或恢复会把待签买家留在旧报价上。均已保留可复现路径。
- 已知 `/v999` 仍显示无效绑定并禁发，但下拉框显示 V1。H5 的既定编辑范围为父版既有 Wardrobe Slot 的 PNG Style。自建 Part、Item 及更完整的原 Studio 资产工具列在范围说明。
- 390 和 320 所测页面无整页横向溢出。窄屏的 Parts、画布、操作区隔得远，关闭审核后焦点丢到页尾。长名称审核正文正常换行，需在弹窗内向下滚到发布按钮。

在角色工作树启动 `python3 -m http.server 8788 --bind 127.0.0.1 --directory outputs/round-2-v1.4.0/dist`。发布站入口用于定位，审计走同路径的本地构建。后文的 `PACK-00103` 等为本轮演示钱包编号。[发布站 Pack 入口](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/ac/packs/MAKER-TINY) · [发布站 Maker 入口](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/ac/maker/MAKER-TINY)

## 参照来源与逐项对比

四种标签分别为 **沿用组件**、**合理改编**、**偏离**、**无可用参照**。下列原界面图是手册收录的**受控原前端**，对应原源码；真实链上结果另有条件。v3 视觉包中的互动衣柜参考属于**建议设计**，不作为 Pack Studio 的既定页面。桌面原件用于检验布局连续性，390/320 用实际测量，未找到对应的原 Pack Studio 手机图。[来源维护说明](../../../../../user-guide-confirmed-ui/SOURCE_MAINTENANCE.md) · [图和步骤映射](../../../../../user-guide-confirmed-ui/panel-manifest.json)

| 屏幕 | 原设计事实 | H5 实际与视觉判断 |
| --- | --- | --- |
| Maker Expansion Pack 入口与项目选择 | J13D 的弹窗直接展示独立子项目、空态、创建和项目身份。原 Pack Studio 的返回动作 `Back to Packs` 回项目列表。J13D 是原前端在受控 Maker 上的入口截图，不能推出原生产站允许外部作者走相同路径。 | **沿用组件** Maker 编辑器工具页签。**合理改编** Published V1 才进入 Pack Studio。**偏离** H5 把入口放到 Creator 只读检查器内，项目选择移到右侧下拉框，返回落回 `Components`。已发布 Maker 对 OC Owner 禁用独立创作入口，虽然后者直链有权限。空白项目还显示 `Saved locally`。[J13D 原入口](../../../../../user-guide-confirmed-ui/screens/ac07-expansions.png) · [原流程自动化](../../../../../user-guide-confirmed-ui/baseline/ac-exact/test/approved-product-browser.test.js#L2835) |
| Artwork、Assets 与画布 | 原 Maker 有左 Parts 行、中画布与尺寸/状态、下方 Items/Styles 和右检查器。原 Pack Studio 复用外壳和 Parts，用项目 ID、保存状态、可选新增 Part、Item/Style、上传/替换 PNG 及指定 Style 的合并预览。原合并画布有坐标标尺、视口、`Refresh merged preview` 和状态反馈。 | **沿用组件** 同一 `renderMakerEditorShell` 与 `renderMakerPartList`，序号、缩略图、选中态、只读态可辨认。**合理改编** 仍能用眼睛临时隐藏父图层。中间真实画布保持 1:1，桌面画面完整。H5 增量只挂既有 Slot，预览当前一张 Pack Style，默认图层填其余位置；资产管理是上传和卡片，省略原资产替换、坐标和增量 Part/Item。**偏离** 390 的三栏纵排把上传放在画布之后很远；缺同屏原件，数值为本轮实测。[原 Maker 工作区](../../../../../user-guide-confirmed-ui/screens/ac02-workspace-full.png) · [原 Pack Studio 实现](../../../../../user-guide-confirmed-ui/baseline/ac-exact/original-product-app.js#L6070) |
| Commerce、审核与权限 | J13E/J13F 的 Commerce & Rights 有独立的 `Pack access & Complete OC` 分段，描述钱包、精确母版、修订核对。原 Studio 源码将访问价格、单次 Complete、每钱包额度及总 cap 分开，校验非零总 cap 不小于每钱包额度。原快照在绑定后提示发布未启用，正式发布协议另外描述 Root、release、manifest 与准入。 | **合理改编** `Access & completion` 在 H5 独立页签，demo USDC 取代 atomic 单位，确认摘要保留全部金额和额度。**偏离** 390 进 Commerce 仍需穿过 7 行 Parts 和整个画布。另一标签页选 B 会直接改变 A 的审核内容，和原保存/资产的修订核对边界不同。**无可用参照** 本轮 H5 两阶段假签名、待准入及已确认收据没有等价生产截图，按本地行为记录。[原 Commerce](../../../../../user-guide-confirmed-ui/screens/ac09-commerce.png) · [原额度校验](../../../../../user-guide-confirmed-ui/baseline/ac-exact/maker-v8-pack-controller.js#L332) · [原协议说明](../../../../../user-guide-confirmed-ui/baseline/ac-exact/docs-center-content.js#L398) |
| Release、访问和使用 | 原手册 J36/J36B 从持有者衣柜区分 Pack pass、Pack 内容、附加定义和已选样式。原 Player 的 Parts & Styles 画面可作试用布局参照。 | **合理改编** H5 发布详情给出 release、母版、价格、额度、待准入和内容预览，准入和购买后进 V1 Player 单独选样。**无可用参照** 原衣柜图是已持权限后的管理页，不能用来证明 H5 待审发布、暂停报价的页面样式。**偏离** 当前暂停状态仍出现 `Resume Pack access` 指向旧报价。[原 Pack access](../../../../../user-guide-confirmed-ui/screens/so31-pack-access.png) · [原 Pack 内容](../../../../../user-guide-confirmed-ui/screens/so32-pack-content.png) · [原 Player](../../../../../user-guide-confirmed-ui/screens/ac28-player-components.png) |

## 桌面实走 · 1440 × 1000

| 屏幕、身份与路由 | 实际操作与结果 | 参照分类和截图 |
| --- | --- | --- |
| 入口、空态 · Maker Creator → OC Owner · `#/ac/maker/MAKER-TINY`、`#/ac/packs/MAKER-TINY` | Maker Creator 在 Published V1 的 `Expansion Pack` 页签点 `Open Expansion Pack Studio`。切 OC Owner 后未建任何 Pack，默认 Gear 无 Style、审核禁用，却已有绿色 `Saved locally`。浏览器返回 Maker 落在 `Components`；重开 `Expansion Pack`，OC Owner 的入口禁用。直开 Studio 可继续。 | J13D **沿用组件／偏离**。[Maker 入口](round-3-screens/d01-maker-entry.jpg) · [空工作区](round-3-screens/d02-empty-workspace.jpg) · [外部作者按钮禁用](round-3-screens/d02b-external-entry-disabled.jpg) |
| Artwork · OC Owner · `#/ac/packs/MAKER-TINY` | 选 Background，点眼睛隐藏/恢复，画布可逆变化，无上传。新建 A `Signal Expedition R3`。Gear 上传损坏 `broken.png` 被拒绝解码，再试 256 × 256 PNG 被拒绝尺寸，草稿仍空。随后用 `layers/gear-c.png`、`layers/body-c.png` 在 Gear/Body 建 `R3 Expedition Visor`、`R3 Archive Armor`。选卡片确认像素改变，母数据、余额和请求数未变。 | 原 Maker ac02 / 原 Pack Studio **沿用组件／合理改编**。[错误 PNG](round-3-screens/d03-bad-png.jpg) · [Gear 合并](round-3-screens/d04-merged-preview.jpg) |
| 多草稿、母版本 · OC Owner / Maker Creator · `#/ac/packs/MAKER-TINY[/v1]` | A 设 7.50 / 2.00 / 1 / 2；B `Teal Survey R3` 用 `wardrobe-demo/signal-teal.png`、价格 5，保存后刷新。换钱包再换回，A 和 B 各自回读。Maker Creator 发 V2（`REQ-00101`）；OC Owner 给 V2 建 C `V2 Scout R3`（`layers/gear-b.png`、价格 6），往返 V1/V2 并刷新。带后缀 /v1 与无后缀可回到 A，直接 /v1 选择器锁定。/v999 禁发、无预览却显示禁用的 V1 下拉。 | J13D / 原 Pack Studio **合理改编／偏离**。[V1 恢复 Body](round-3-screens/d05-v1-draft-restored.jpg) · [V999](round-3-screens/d06-invalid-version.jpg) |
| 未发布母版 · Maker Creator · `#/ac/maker/MAKER-00114`、`#/ac/packs/MAKER-00114` | 从 Creator Studio 新建 `Unpublished Pack parent R3`，留在 Draft，页签入口禁用。直开 Pack 仍无母版画布、无法新建或审核，出现 `Choose a published Maker release with equipment Parts.`。 | J13D **合理改编**，原原型快照还支持本地父草稿编辑，H5 要求先发布。[母版未发布](round-3-screens/d15-unpublished-parent.jpg) |
| 条款、审核 · OC Owner · `#/ac/packs/MAKER-TINY/v1` | A 免费次数改 3、总 cap 2，审核禁用，刷新仍禁用；改回 1 出审核。确认列出两张 Style、V1 和四项条款。Escape 无请求写入，焦点落到 BODY。另开两个同源标签页，A 开审核，B 标签切到另一草稿，A 审核随之换包；按原位置确认实际发布了另一包。 | 原 Commerce ac09 / 原修订边界 **合理改编／偏离**。[额度拦截](round-3-screens/d07-quota-rejected.jpg) · [审核](round-3-screens/d08-publication-review.jpg) · [换包前](round-3-screens/d16-review-tab-a-before.jpg) · [换包后](round-3-screens/d17-review-tab-a-after-tab-b.jpg) |
| 假签名、恢复、发布 · OC Owner → Maker Creator · `#/request/REQ-00102`、`#/ac/pack/PACK-00103`、`#/request/REQ-00104` | 确认存储；切 Maker Creator 验证作者请求只显示切钱包提示，切回。在发布阶段选结果未知，刷新查同一请求。两阶段各一张回执且仅生成一个 `PACK-00103`，母 Maker 草稿和 V1 不变。详情刷新读回两张 PNG、V1、金额、额度，等待 Maker 准入。准入请求有精确 Pack ID 和母 Maker · V1。 | H5 请求 **无可用参照**，只读母版与准入职责对应原协议 **合理改编**。[未知状态](round-3-screens/d09-publication-unknown.jpg) · [发布回读](round-3-screens/d10-release-readback.jpg) · [准入目标](round-3-screens/d11-admission-target.jpg) |
| 购买、使用与暂停 · Market Buyer / OC Owner / NFT Holder · `#/so/pack/PACK-00103`、`#/ac/player/MAKER-TINY/v1`、`#/request/REQ-00111` | 买家付 7.50 得 `PASS-00106`，V1 Player 进入 `Expansion Packs → Show Pack Styles`，装备 Gear、Body。两次 Complete 的 Pack 费 0 / 2，第三次禁用，V2 无该 Pack。另让 NFT Holder 预建购买但不签，OC Owner 暂停。已购钱包仍持原 pass；NFT Holder 看见 `New claims paused` 和 `Resume Pack access`，继续原请求时安全拒绝，恢复报价后仍只能先归档旧请求，再发新报价。 | J36/J36B / 原 Player **合理改编／偏离**。[Player 最终合成与达到上限](round-3-screens/d12-player-cap.jpg) · [暂停和继续并存](round-3-screens/d13-paused-resume-stale.jpg) · [旧报价失败](round-3-screens/d14-stale-quote-failed.jpg) |

## 手机实走 · 390 × 844，拥挤屏补 320 × 720

| 屏幕、身份与路由 | 实际结果与可测布局 | 参照分类和截图 |
| --- | --- | --- |
| Maker 入口和 Artwork · Maker Creator → OC Owner · `#/ac/maker/MAKER-TINY`、`#/ac/packs/MAKER-TINY` | Maker Creator 点原页签入口。OC Owner 新建 `Pocket Signal R3`，在 Gear/Body 上传两张 PNG，错尺寸能提示并以正确 PNG 恢复。390 空工作区页签 y=562，Parts y=677、高 502，画布 y=1240、330 × 330，上传 y=1973。页面宽 390。画布和文件控件都在首屏之后。从页首到上传位置约 2.34 个视口高。 | ac02 **沿用组件**，无手机对照图；移动布局为 **偏离** 的实测。[390 入口](round-3-screens/m01-maker-entry-390.jpg) · [390 纵向全页](round-3-screens/m02-parts-canvas-upload-390.jpg) |
| 草稿、母版及 Commerce · OC Owner / Maker Creator · `#/ac/packs/MAKER-TINY[/v999]` | 390 保存再刷新恢复两张 Style 及策略，另发 V2 往返 V1，样式仍在；/v999 禁发且仍显示 V1，未发布 Maker 同样禁入。390 在 Artwork 焦点按 → 选中 `Access & completion`，再按 Tab 落到 `Select Background`。访问价 y=2105、总 cap y=2401，改为 3/2 能在页尾看到警告，需返回上方查看审核禁用。 | ac09 **合理改编／偏离**。[390 额度与警告](round-3-screens/m03-quota-390.jpg) |
| 审核、长名称、焦点 · OC Owner · `#/ac/packs/MAKER-TINY` | 390 确认框 362 × 477，正常可见；按 Escape 后 `activeElement=BODY`，再 Tab 到页脚 `Demo guide`。320 输入 147 字符无空格 Pack 名及 99 字符无空格 Style 名。无整页或审核字段横向溢出，320 画布 260 × 260，上传 y=2377。弹窗视口内高 632、内容高 797，发布按钮初始 y=783 在屏外；弹窗滚动 165 px 后按钮 y=618 且可点。 | 原发布没有相同 Pack 审核图，**无可用参照**；焦点 **偏离**。[390 审核](round-3-screens/m04-review-390.jpg) · [320 长名称 Artwork](round-3-screens/m05-long-artwork-320.jpg) · [320 审核开头](round-3-screens/m06-long-review-320.jpg) · [320 滚动后按钮](round-3-screens/m06b-long-review-footer-320.jpg) |
| 请求、回读与暂停 · OC Owner / Maker Creator / Market Buyer · `#/request/REQ-00101`、`#/ac/pack/PACK-00102`、`#/so/pack/PACK-00102` | 390 第一阶段确认后取消第二阶段，返回原 Studio，再走 `Resume Pack publication → Resume original request`，只继续第二阶段。读回 V1 与两张 PNG。Maker Creator 准入后买家购买，作者暂停，买家 `Access held` 与 `New claims paused` 同显，恢复后只剩已持状态。编号属于独立手机钱包。恢复后进入 V1 Player，选中两处 Pack Style，在 Final OC preview 核对叠层和免费额度。首次 Complete 免费（`REQ-00108`），得到 `SOUL-00109`。第二次收费及第三次上限另在桌面实跑。 | 原权限模型 **合理改编**，H5 请求 **无可用参照**。[390 续办](round-3-screens/m07-resumed-request-390.jpg) · [390 发布回读](round-3-screens/m08-release-390.jpg) · [390 暂停时持有](round-3-screens/m09-held-while-paused-390.jpg) · [390 成品合成](round-3-screens/m10-player-using-pack-390.jpg) |

## 本轮新增问题

阻断级为全旅程无法继续；本轮有直链或手动恢复，未发现该级问题。重要级影响入口、发布目标或付款恢复；一般级影响可达性或键盘；润色级影响状态表达。

| ID / 级别 | 可见结果与用户影响 | 可沿用的组件、复验标准 |
| --- | --- | --- |
| **PA3-01 · 重要** | OC Owner 在已发布 Maker 的 `Expansion Pack` 页签看到禁用按钮和「切到 Maker Creator」提示。当前角色本可发布外部 Pack，却需事先知道直链或让 Maker Creator 代为导航。浏览器返回还丢失 Pack 页签。 | 复用原 Expansion Packs 项目入口和 H5 按钮样式，把外部创作入口放在母版只读编辑限制之外。用 OC Owner 从已发布 V1 页签打开，返回仍在 Pack 入口，未发布母版仍显示明确禁用原因。 |
| **PA3-02 · 重要** | 同钱包同版本两标签页。A 标签为 `Aurora Receipt A`（7.50、Aurora Gear）打开审核；B 标签只切到 `Night Survey B`（5.00、Survey Gear）。A 的弹窗不关闭，包名、样式、价格在原位置切到 B；点原 `Publish Pack`，`REQ-00101` 实际发布 B 为 `PACK-00102`。这是另一个本地上下文。 | 沿用原 Pack 草稿/资产按项目与修订核对的边界，并复用现有审核弹窗。确认对象应固定为打开时的项目、母版本和策略，或出现明确变化提示并要求重新审核。重复两标签步骤验证 B 不能从 A 的确认直接发布。[原修订检查](../../../../../user-guide-confirmed-ui/baseline/ac-exact/maker-v8-pack-adapters.js#L309) |
| **PA3-03 · 重要** | NFT Holder 提前开买单 `REQ-00111` 后作者暂停；发布页同时显示 `New claims paused` 和 `Resume Pack access`。签前金额仍显示旧价，确认安全失败且未扣款；恢复报价后详情仍只有旧请求入口，必须经 `Stop retrying request → Confirm stop retrying` 才能重新报价。失败文案叫用户回 Pack 准备新请求，回去仍进旧请求。 | 复用 H5 已有 `Refresh listing review` 的陈旧报价分支与暂停徽章。暂停期间显示阻止新访问的状态；恢复后旧未签报价应显式失效并可重新审核。已持 pass 仍回读同一 ID，失败无付款或凭证。 |
| **PA3-04 · 一般** | 390 下 Parts 独占 502 px，空稿上传 y=1973，Commerce 首价 y=2105。按 → 切 Commerce 后 Tab 进入 Background，读价、改 cap 和回到顶部审核需往返两屏左右。320 长名还能再增加纵向距离。控件可滚到，无横向遮挡。 | 复用原 Parts 行和 Player 已有的 Part 选择控件。窄屏让当前 Slot 与上传、画布相邻，切 Commerce 后先露出条款并把键盘路径接到条款。用 390/320 逐屏复验可从工具页签到对应控件，长内容仍能滚到按钮。 |
| **PA3-05 · 一般** | 审核由键盘 Escape 关闭后，1440 和 390 焦点都落到 BODY，390 下一次 Tab 到页脚 `Demo guide`。用户失去审核入口的键盘位置。 | 复用现有弹窗的关闭语义并保留触发按钮引用。通过 Escape 或 Back 退出后，焦点回到原审核按钮，Tab 顺序从该处继续。 |
| **PA3-06 · 润色** | 新钱包尚无任何 Pack draft key 时，默认空表单仍显示绿色 `Saved locally`。点保存前后外壳文字相同，空稿与真正保存的项目状态难区分。 | 复用原外壳的未保存、保存中、已保存/修订反馈。新会话进空态先给创建动作，有真实保存后再显示成功状态，刷新能核对所示项目。 |

## 已知限制与复验记录

- **PA3-K01 · 一般，已知。** `/v999` 的实际发布拦截仍有效，但 disabled select 显示 V1，顶部只提示选择已发布母版，另有 `Add your first Part` 空态文案。应复用只读绑定提示，直接写出 V999 不存在，给出明确回到可用版本的动作。1440/390 复现。
- **PA3-K02 · 范围。** 现版在父版既有 Slot 上增加 PNG Style，原 Studio 的新增 Part/Item、项目级修订历史、素材替换与完整坐标检查器属于更广的原实现。预览验证当前一张 Pack Style 加其余母版默认图层；同时使用多个 Slot 的效果实证在 Player。正式 Root、manifest、钱包签名和链上准入均属于原协议条件。

## 目标原型 · 从外部作者入口到 Player Complete

以下是建议画板。以本地 v1.4.0 界面为底，临时调整 DOM 和布局后截图，保留原 Parts、H5 按钮样式、演示钱包及真实合成素材。画板中的 `PACK-00102`、`PASS-00105`、`SOUL-00107` 来自原型专用的另一个演示钱包上下文。上文的实跑截图单独保留发布版的实际行为。

| 画板与入口 | 操作、用户看到的状态、完成判据 | 沿用与建议 |
| --- | --- | --- |
| **01 · 外部作者入口** · OC Owner，从已发布 Maker 或 V1 Player 打开 `MAKER-TINY · V1` 的 `Expansion Pack` 页签 | 只读快照保留已发布 Parts 和画布。点 `Open Expansion Pack Studio` 进入绑定 V1 的项目选择，`Back to V1 Player` 返回同版本。草稿状态、历史、管理和编辑动作仅在作者工作区出现。 | 沿用 Maker 外壳、Parts、画布和按钮；已发布快照与外部创作入口的权限分离为建议，回应 PA3-01。[画板 01](round-3-prototypes/p01-maker-entry.jpg) |
| **02 · 选母版与项目** · 从 Maker 页签打开项目选择 | 选 `V1 · TINY man`，看到 Maker ID、版本、只读和 800 × 800。点已有草稿或 `New Pack draft`；恢复时能凭项目 ID 和样式数确认目标。返回应回到 Pack 页签。 | 沿用 J13D 的独立项目列表、原 Pack Studio 的项目身份；V1 选择和 H5 弹窗组合为建议。[画板 02](round-3-prototypes/p02-parent-project.jpg) |
| **03 / 03M · 上传和预览** · `#/ac/packs/MAKER-TINY/v1` 的 `Artwork` | 选 Gear 后上传 800 × 800 PNG，预览区显示 `Expedition Visor` 和母版其余默认层；换 Body 增加第二张。右侧能看出父版只读与 Pack 自有素材归属，手机端用紧凑 Slot 选择和折叠父 Parts，上传与合并画布相邻。错误 PNG 仍在上传处提示。保存并刷新后，重选同一 Style 得到相同画面。 | 沿用 Parts 行、现有上传与真实合并画布。素材归属说明、390 布局和折叠为建议；范围限既有 Slot。[桌面画板 03](round-3-prototypes/p03-artwork-preview.jpg) · [390 画板 03M](round-3-prototypes/p03m-artwork-390.jpg) |
| **04 / 04M · 两种费用与额度** · 同一草稿的 `Access & completion` | 两卡分别显示一次性访问价 7.50 和 Complete 2.00、每钱包 1、总 2。390 切页签就到条款，不必穿过 Parts 和画布。把免费次数改 3 时，仍用现有规则提示并禁审；改回 1 后可以查看审核。 | 借用原 Commerce & Rights 分段及 H5 条款控件。移动端条款优先、相邻审核为建议，回应 PA3-04。[桌面画板 04](round-3-prototypes/p04-commerce.jpg) · [390 画板 04M](round-3-prototypes/p04m-commerce-390.jpg) |
| **05 · 审核与发布** · OC Owner 点 `Review Pack publication` | 摘要固定草稿 ID、V1、两张 Style 和四项条款，点 `Publish Pack` 进入资产存储和发布两阶段。取消时回同一个草稿，焦点回审核按钮；签后未知时查原回执。完成判据为同一请求只创建一条精确 V1 release。 | 沿用 v1.4 审核、回执与恢复；快照身份和准入提醒为建议。原发布回执没有可用生产参照。[画板 05](round-3-prototypes/p05-publication-review.jpg) |
| **06 / 06B / 06C · 作者回读、准入及买家报价** · `#/ac/pack/PACK-00102`、`#/so/pack/PACK-00102` | 作者看到发布编号、两张 PNG、精确版本及下一位 Maker Creator，待准入时购买不可用。切 Maker Creator，核对编号和素材并准入。Market Buyer 看到精确 V1 的一次性报价和自己的无凭证状态，购买后同钱包拿到一条 pass。 | 沿用 v1.4 release 卡、审批按钮、素材和购买动作；三阶段状态、角色提示及报价区为建议。[作者待准入 06](round-3-prototypes/p06-author-pending.jpg) · [Maker 准入 06B](round-3-prototypes/p06b-maker-admission.jpg) · [买家报价 06C](round-3-prototypes/p06c-buyer-acquire.jpg) |
| **07 / 08 / 08B · Player 选样与成果** · 买家点 `Open compatible Player` 进入 `#/ac/player/MAKER-TINY/v1` | 从 `Expansion Packs → Show Pack Styles` 选 Gear 的 Visor 和 Body 的 Armor。画布同时出现两处叠层，右栏标出来源与 pass。Body 只有当前生效的 Archive Armor 高亮，Archive Courier A 以中性的 Base 标记区分。点 `Export & Complete`，看到首用免费；确认后回执显示 `SOUL-00107`、两处 Style 和消耗的 1 次免费额度。 | 沿用原 Player 的 Parts & Styles、v1.4 成品画布和请求结果；样式来源与额度回读摘要为建议。对应 H5 中实际完成的 OC。[Player 画板 07](round-3-prototypes/p07-player-use.jpg) · [成品画板 08](round-3-prototypes/p08-player-complete.jpg) · [完成回执 08B](round-3-prototypes/p08b-completed-soul.jpg) |

### 权限和状态分支

| 画板与入口 | 用户操作和完成判据 | 来源 |
| --- | --- | --- |
| **05B · 审核期间切换草稿** · 同钱包两标签页 | 另一页切换项目后，当前审核保留原包的条款，显示变化提示并禁用旧发布按钮。点 `Review current draft` 后须重新核对；旧弹窗不会发布另一项目。 | 沿用 v1.4 审核与原修订检查思想；分支与提示为建议，回应 PA3-02。[画板 05B](round-3-prototypes/p05b-changed-draft.jpg) |
| **09 · 暂停报价** · 有未确认旧请求的 NFT Holder 打开 Pack 报价 | 显示报价暂停、旧报价已过期，`New purchases paused` 为禁用状态。恢复时才可看新报价。Market Buyer 现有 pass 继续有效，V1 仍可使用。 | 沿用 v1.4 暂停及持有状态；禁用过期入口和新报价提示为建议，回应 PA3-03。[画板 09](round-3-prototypes/p09-paused-quote.jpg) |
| **10 · 无效母版本** · OC Owner 直开 `/v999` | 显式显示 V999 不可用，没有默认为 V1 的选择器。点 `Open published V1` 才进入 V1 绑定；未发布父版沿用入口禁用和先发布的提示。 | 沿用 H5 禁发条件和现有页面按钮；错误专页与安全返回为建议，回应 PA3-K01。[画板 10](round-3-prototypes/p10-invalid-parent.jpg) |
