# 04 Player · 第三轮实走与目标原型

2026-11-09 · 已发布基线 `h5-v1.4.0` / `d92cd1b0267db7e8e4d000b69c21810f387918a8`。本地 HTTP 返回的 `app.js` SHA-256 为 `d38d0d0370ec5e7774ccb7a6d3564b070b3d8b0f85256e7e734894f263d3582e`。Chrome 156 分别使用全新配置跑 **1440 × 1000、390 × 844、320 × 640**，手机为窄视口，未覆盖手机系统软键盘。所有购买、签名、资产和并发均在本地模拟钱包执行。下列新截图来自本轮，目标图单独标为设计建议。 [第一轮](round-1.md) · [第二轮](round-2.md)

**实跑结果。** 三个视口均完成发布版 V1 → 付费 Pack → PNG / Recipe JSON → 两段确认 → My Souls → 同一 Soul 衣柜。桌面和 390px 在该衣柜试穿、换装并刷新，Body 从 Arctic Vanguard B 变为 Archive Armor C，原成图与 Pack Gear 保留。NFT Holder 从独立 Personal Join 创建原 NFT 的 Soul 层，OC Owner 被入口拦截。两条路径的资产归各自钱包。

**发现。** 0 阻断、5 重要、6 一般、1 润色。优先处理可绕过 Maker 规则的 Reset、待审请求和编辑预览所指成品不同、双标签页 Complete 写入孤立 PNG，以及手机的选配反馈和导出按钮可达性。断开后阻止导出和 Complete 的第二轮修复仍有效。 [问题与复验标准](#发现与复验标准) · [目标原型](#目标原型)

## 入口与证据范围

在角色工作树运行以下命令。验收链接指向同一私有 H5，本轮实际操作全部在本地。主钱包 **OC Owner**，补验用 **NFT Holder**。**Market Buyer** 只用于测试原请求的隔离。测试 V2 由 **Maker Creator** 经本地 UI 发布，正式 v1.4.0 构建仍是同一份。

```sh
python3 -m http.server 8784 --bind 127.0.0.1 --directory outputs/round-2-v1.4.0/dist
```

[私有 Templates](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/ac/templates) · [私有 Player V1](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/ac/player/MAKER-TINY/v1) · [私有 Personal Join](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/so/create/join) · [本地 Player V1](http://127.0.0.1:8784/#/ac/player/MAKER-TINY/v1)

参照路径均相对 `output/user-guide-confirmed-ui/`。J18–J23 是原 Player 前端的受控本地截图，原例的生产购买和发行不可用。P01–P07 来自原 Personal Join 前端的受控例，P08 是同一原结果页的受控展示。v3 recovery 截图用于对照状态和文案。H5 的模拟费用、合成资产和结果 ID 属于原型数据。角色换装的 v3 参考是建议设计，实际衣柜以发布版 v1.4 的操作为准。 [手册来源说明](../../../../../user-guide-confirmed-ui/SOURCE_MAINTENANCE.md) · [证据口径](../../../../../user-guide-confirmed-ui/SPEC.md)

| 编号 | 原件与位置 |
| --- | --- |
| J18 | [原许可](../../../../../user-guide-confirmed-ui/screens/ac15-player.png)，`bilingual/steps.en.json` J18。 |
| J19 / J19B | [原部位选择与画布](../../../../../user-guide-confirmed-ui/screens/ac28-player-components.png)，[部位横向滚动](../../../../../user-guide-confirmed-ui/screens/ac29-player-part-scroll.png)。`baseline/ac-exact/maker-player-v8-view.js` 的 `renderApprovedMakerV8Player`、`v4-player-part-rail`、`controlAttributes`。 |
| J20 / J21 | [原角色身份](../../../../../user-guide-confirmed-ui/screens/ac20-player-edited.png)，[原 Soul Configuration](../../../../../user-guide-confirmed-ui/screens/ac18-player-soul.png)。同一源码的 `renderSoulConfiguration` 及 `saveStatus`。 |
| J22 / J23 | [原预览与导出](../../../../../user-guide-confirmed-ui/screens/ac19-export.png)。同一源码的 `renderExportModal`、`renderApprovedMakerV8Player`，恢复参考 `releases/v3/recovery-steps.en.json`。 |
| J28 / J29 / J35 | `bilingual/steps.en.json` 的 My Souls、Soul 详情与衣柜。衣柜原实现 `baseline/so-exact/web/components/souls/native-wardrobe.tsx`，v3 的素材与建议分别在 `releases/v3/oc-integration/` 和 `releases/v3/Soulidity_OC_and_Wardrobe_Visuals_v3/wardrobe-reference/`。 |
| P01–P08 | `bilingual/new-steps.en.json` 的 Personal Join。[原选 NFT](../../../../../user-guide-confirmed-ui/screens/pj10-select-actions.png) · [原加内容](../../../../../user-guide-confirmed-ui/screens/pj04-layers-top.png) · [原预览](../../../../../user-guide-confirmed-ui/screens/pj06-preview-top.png) · [原结果](../../../../../user-guide-confirmed-ui/screens/pj09-result-actions.png)。原实现 `baseline/so-exact/web/app/wrap-link/personal/{page,configure/page,preview/page,success/page}.tsx`。 |

下表的 **沿用组件** 表示能在源码确认复用，**合理改编** 表示相同任务在模拟环境里用可读的不同呈现，**偏离** 表示相对已定原件有实测差异，**无可用参照** 表示本轮材料没有可直接匹配的状态。

## 逐屏实跑

| 屏幕 / H5 路由 / 钱包 | 桌面 1440px 实测 | 手机 390px 实测 | 来源与判定 |
| --- | --- | --- | --- |
| Templates → 发布版或不可用版 · `#/ac/templates`、`#/ac/player/MAKER-TINY/v999` · OC Owner | 搜 `no-maker-audit-match` 有明确零结果提示。进 v999 显示不可用，能回 Templates。另实发 V2 核对版本入口。 [零结果](round-3-screens/d-00-template-empty.jpg) · [无效版](round-3-screens/d-00b-unavailable-version.jpg) | 两个空态也可读，能返回。手机主流程从 Templates 切换 OC Owner 后打开 V1。 | **合理改编** H5 模板检索。精确的多版本卡片无对应原截图，实测入口问题见 R3-P04-06。 |
| 许可 · `#/ac/player/MAKER-TINY/v1` · OC Owner | TINY man、Maker Creator、Personal use、V1、访问费 0。键盘 Enter 启动，Maker license 可重新打开，Esc 可关。 [许可](round-3-screens/d-01-license.jpg) | 首屏能看到 Start making，Enter 和点击均可进入。 [许可](round-3-screens/m-01-license.jpg) | J18 **合理改编**。保留版本、Creator、许可，补模拟费和返回，焦点问题见 R3-P04-12。 |
| 部件与撤回 · 同一 Player V1 · OC Owner | Body A → B → Undo 回 A，试 C 后 Reset 回 A，再选 B。Gear 尚无 Pack 项。画布显示 800 × 800，V1 Smart Color 只有 Original。 [桌面 picker](round-3-screens/d-01b-picker-initial.jpg) | 可滚动到 Part 和 Items。Body B 选中后，画布只剩底部一段可见。 [刚进入](round-3-screens/m-01b-picker-initial.jpg) · [选 Body 后](round-3-screens/m-01c-picker-after-selection.jpg) | J19/J19B **偏离**，下拉替代部位轨道，缺缩略 Style、Redo 和可见选配摘要。R3-P04-04、09、12。 |
| Pack 权益 · Player V1 的 Expansion Packs / Gear，`#/request/REQ-00101` · OC Owner | Access required。以 4.00 demo USDC 买入，回原 Player 显示 Eligible；Show Pack Styles → Archive Expedition Pack，Gear 画面立即变化，PASS-00102 归钱包。 | 可滚到付费入口并完成相同操作。使用同一版的 Pack Gear，在导出 PNG 也能见到。 [付费前](round-3-screens/m-01d-pack-locked-detail.jpg) · [选配后](round-3-screens/m-01e-pack-gear.jpg) | **合理改编** v1.4 的一次性 V1 访问权与单次 Complete 费分开。J19B 对照部位呈现。无一比一的原模拟 Pack 报价截图。 |
| Identity / Soul Content · Player V1 · OC Owner | 填名称、描述、Persona、Memory。刷新后内容与配方保留，Continue editing 可回原编辑。 [身份](round-3-screens/d-01f-identity.jpg) · [内容](round-3-screens/d-01g-persona.jpg) | 能在窄屏编辑两栏内容。画布上方，内容与画布要靠滚动切换。 [内容](round-3-screens/m-01g-persona.jpg) | J20/J21 **偏离**，本地保存工作正常，原姓名牌、保存状态与逐文档恢复未呈现。R3-P04-11。 |
| 导出与缺字段 · Player V1 的 Final OC preview · OC Owner | 空名时 Complete 灰掉，PNG / Recipe 仍可下载。普通名下用 Standard size、Transparent background，画布角点 alpha 为 0，下载文件尺寸 800 × 800。恢复 Original size、当前背景后，实下 PNG 与最终画布字节一致，Recipe 中 Body B、V1、Pack Gear 一致。下载没有创建 Soul。 [空名](round-3-screens/d-01h-blank-name-disabled.jpg) · [正常导出](round-3-screens/d-02-connected-export.jpg) | 三个按钮首屏在弹窗可见区之外。滚到末尾或用 Tab 可到达，点击 PNG、Recipe、Complete 各得预期行为。 [初开](round-3-screens/m-02-connected-export.jpg) · [滚到操作区](round-3-screens/m-02b-export-actions.jpg) | J22/J23 **偏离**于状态反馈与窄屏布局，**合理改编**模拟 Complete。R3-P04-05、07、08。 |
| 断开 → 重连 · Player V1 · OC Owner → 未连接 → OC Owner | 第一份对照 Soul 发行后，Start another OC，保留配方，断开后点导出只开钱包选择。附件 1→1、未引用 0→0、请求 2→2、Soul 3→3。重连后 Pack Gear 恢复，PNG SHA-256 仍为 `5ebf13ca67be728b43a2ac5ae102c931dd2e707004c3bf762cdca12110ce8006`，Recipe 选配一致。 [钱包选择](round-3-screens/d-05-wallet-required.jpg) | 同样无导出或 Complete 控件，无新增附件。重连继续原 V1。 [钱包选择](round-3-screens/m-05-wallet-required.jpg) | **无可用参照**用于直接比对 H5 模拟钱包选择器。第二轮已知行为保留。 |
| 两段确认与恢复 · `#/request/REQ-00105` · OC Owner / Market Buyer | 先模拟拒签，刷新仍为 0/2，Resume 原请求。存储 0.04 确认后 1/2、尚无新 Soul。切 Market Buyer 时看不到目标及审批。切回签名模拟结果未知，刷新仍待回查，Query 恢复原签名引用。发行 0.06，成功 2/2。 [存储](round-3-screens/d-06b-reconnected-storage.jpg) · [拒签](round-3-screens/d-06c-declined.jpg) · [待发行](round-3-screens/d-07-reconnected-issuance.jpg) · [错钱包](round-3-screens/d-07a-wrong-wallet.jpg) · [未知](round-3-screens/d-07c-unknown.jpg) | 存储、跨钱包隔离、未知后刷新回查及发行实走。两个审批都能点击。 [存储](round-3-screens/m-06b-reconnected-storage.jpg) · [发行](round-3-screens/m-07-reconnected-issuance.jpg) | J23、v3 recovery **合理改编**。模拟操作状态明确，发前预览、原稿冻结边界见 R3-P04-02、08。 |
| 回执 → 持有 → 实际换装 · `#/requests`、`#/so/mine`、`#/so/soul/SOUL-00106/wardrobe`、`#/so/wardrobe/SOUL-00106` · OC Owner | 重开原请求仍是 SOUL-00106 / OC-00106。My Souls → Manage → Wardrobe 打开同一 Soul。Body C 试穿时当前图和修订 1 保持。Replace selected 写入 REQ-00109（0.02），刷新读到修订 2，原成图仍是 Body B、Gear 仍为已购 Pack。 [回执](round-3-screens/d-07b-reconnected-receipt.jpg) · [衣柜来源](round-3-screens/d-08b-wardrobe-source.jpg) · [试穿](round-3-screens/d-13-wardrobe-try-on.jpg) · [换装实用结果](round-3-screens/d-14-wardrobe-in-use.jpg) | 同 ID 与衣柜来源，实际 Replace 后刷新仍是修订 2。 [回执](round-3-screens/m-07b-reconnected-receipt.jpg) · [当前衣柜](round-3-screens/m-14c-wardrobe-use-board.jpg) | J28/J29/J35。详情 / 衣柜页签 **沿用组件**（H5 `src/vendor/tab-strip.tsx`），v1.4 EquipmentBoard 是 **合理改编**。 |
| 独立 Personal Join · `#/so/home` → `#/so/create/join` → `#/request/REQ-00107` → `#/so/soul/SOUL-00108` · OC Owner / NFT Holder | + New → Personal Join。OC Owner 被挡，NFT Holder 空选提示后选 NFT-STARFARER-001。Load sample content；预览返回再前进并刷新，原 NFT 与内容保留。存储/发行成功，详情保留原 NFT ID，My Souls 隔离，再进入可读结果且无重复发行入口。 [钱包限制](round-3-screens/d-09-join-wallet-gate.jpg) · [预览](round-3-screens/d-10-join-nft-preview.jpg) · [结果](round-3-screens/d-11-join-soul-detail.jpg) · [重复进入](round-3-screens/d-12-join-duplicate-block.jpg) | Open menu → Expand to Soul 是同一路由。完成相同链路。另一独立配置实测存储后模拟发行失败，刷新恢复 REQ-00101、发行出 SOUL-00102，只留两笔阶段回执。 [手机入口](round-3-screens/m-09a-mobile-entry.jpg) · [预览](round-3-screens/m-10-join-nft-preview.jpg) · [结果](round-3-screens/m-11-join-soul-detail.jpg) · [失败](round-3-screens/x-P03-join-failed-issuance.jpg) · [恢复](round-3-screens/x-P04-join-recovered.jpg) | P01–P08。菜单和步骤条 **沿用组件**（原 `web/components/nav/navbar.tsx` 与 H5 `src/vendor/soulidity-navbar.tsx`、`flow-bar.tsx`）。原 NFT 上下文 **偏离**，见 R3-P04-10。 |

### 320px 最拥挤状态

320 × 640 的主链路也跑完，包含 Pack、断开重连、两段发行、衣柜打开、手机菜单 Personal Join。首屏 Part 控件从 y=906px 开始，Export & Complete 从 y=772px 开始，都要先滚页面。普通名导出弹窗可滚高度 1,128px，可见高 561px，滚到末尾后 Download PNG 与 Player Complete 均可点。128 字符无空格名称使弹窗产生横向溢出，正常名不溢出。390 和 320 的常规截图中页面根宽度分别为 390 和 320。 [首屏](round-3-screens/s-01b-picker-initial.jpg) · [导出首屏](round-3-screens/s-02-connected-export.jpg) · [滚到按钮](round-3-screens/s-02b-export-actions.jpg) · [长名](round-3-screens/s-01i-long-name.jpg)

## 原件逐项对照

| 关键屏 | 原件设计事实 | v1.4.0 实测与视觉判断 |
| --- | --- | --- |
| **许可** J18 | Before you make 在标题下说明 Maker 的用途，再列 Creator、Style、License、Version，最后单一主按钮 Start making。 | H5 使用较宽的通用元数据弹窗，额外列 Maker ID 和 Access。主按钮及许可层级清楚，个人使用范围可再用一句说明。Return / Close 的方向有用，关闭后的焦点不回原控件。 |
| **选配** J19/J19B | 左侧方形 OC 带名字、配方条和组合状态。右侧可横向切部位，明确 Current Part、选中卡、None / Remove、Style 缩略项。工具区包括 Undo / Redo 与 Palette 的可用性。 | H5 800×800 画布仍按 1:1 渲染，1440px 显示 578×578，390px 为 338×338。完整画布保留原构图。部位下拉与 Style 下拉需要额外展开，空白 None 独占一张卡，选中靠浅黄色与边框，缺已选文字。桌面可同时看画布和部件，390px 的正常选择动作让画布上半部滚出视口。 |
| **导出** J22/J23 | 预览图、带实际像素的尺寸选项、背景选项、Final image ready、完成报价和明确禁用理由分别呈现。原例的发布按钮因购买不可用而禁用。 | H5 保留方形图、背景与大小控制。桌面正常名时导出、Complete 同屏可区分，模拟存储/发行在下一屏才展开。预览图在桌面宽 463px，右侧有 Maker/Pack 的 0 附加费但缺两段费用总览。空名称和移动端的按钮状态不够清楚。 |
| **Personal Join 内容与预览** P04/P06 | 加内容页标题下保留原 NFT 缩略图和名称，预览分别呈现原 NFT、待附加内容与关联标识。原结果页呈现原 NFT 和新 Soul 两者。 | H5 原 NFT 卡在选中与 Ready to Join 预览有来源 ID，内容页完全无该卡。实际结果由独立详情读回正确原 NFT；内容页的上下文缺失使用户要回退或等到预览才能复核。 |

## 发现与复验标准

| ID / 优先级 | 实际问题与影响 | 建议沿用与复验 |
| --- | --- | --- |
| **R3-P04-01 · 重要** | 通过 UI 发本地 V2，规则排除 `body:a × gear:a`。先换 Gear B，再点 Gear A 会提示规则并保留 B。点 **Reset selection** 却回到 A/A，Recipe 可下载、Complete 可点击，两段确认最终发行含 A/A 的 SOUL-00103（REQ-00102）。普通选择提示与可发行规则不一致。 [手选被拦](round-3-screens/x-A07-rule-prevents-selection.jpg) · [Reset 后可完成](round-3-screens/x-A08-rule-bypassed-on-reset.jpg) · [回执](round-3-screens/x-A11-rule-bypass-receipt.jpg) | 用原 Player 的 `recipeValid`、完成禁用理由和 `maker-v8-player-recipe-constraints.js` 对照。初始值、Reset、加载草稿、下载和发行共用规则判定，默认冲突后能指出具体两项。保留有效配方的选配、导出和签署。 |
| **R3-P04-02 · 重要** | Complete 创建未签请求后，Return to original page → 改名 → Export。弹窗显示新名 **R3 Edited while pending**，点 **Resume Player Complete** 却打开旧名 **R3 Excluded Defaults** 的同一请求并发行旧名。冻结请求是合理的，弹窗没有指出所显示的稿件与要恢复的快照不同。 [新预览](round-3-screens/x-A09-pending-edited-preview.jpg) · [旧请求目标](round-3-screens/x-A10-pending-original-target.jpg) | 复用原 `renderExportModal` 的状态区和 `maker-v8-player-journey.js` 的确认步骤。应直接显示原快照名称、描述、配方与请求 ID，或明确区分 **Resume saved snapshot** 和继续编辑，变更不能默默影响原签名。 |
| **R3-P04-03 · 重要** | 同一配置开两个标签页、同一 OC 草稿，两边先打开 Final OC preview，再同时点 Complete。两边进入同一个 REQ-00101，仅收两段费用并发行一个 SOUL-00102；IndexedDB 从 0 增到 2 张 PNG，账本只引用一张。单次断开修复无法覆盖并发这一入口。 [去重后的请求](round-3-screens/x-C02-shared-original-request.jpg) · [唯一资产](round-3-screens/x-C03-single-soul-after-two-tabs.jpg) | 沿用现有 Saved requests / 原请求恢复。两个标签页重试后同一请求最多一个已引用封面；在首个请求审核前后数附件，请求 1、孤立 0，确认仍只发行一份。没有原并发界面可直接复用。 |
| **R3-P04-04 · 重要** | 390px 首屏画布 y=407–745，Part 下拉 y=936。选择 Body B 后页面滚到 y=587，画布可见段只有 158px。320px 选中后可见段为 86px。两个尺寸能操作，但需要反复上滚才能看眼睛、头发和 Gear 的反馈。桌面同时显示部件与完整画布。 | 恢复 J19B 的 `v4-player-part-rail`、Current Part 和配方条，用紧凑预览或固定局部保留脸部及 Gear。390/320 点任意部位和 Item 后，同一视口看得到选中项与关键画面，横向部件轨不遮挡按钮。 [390 首屏](round-3-screens/m-01b-picker-initial.jpg) · [390 选后](round-3-screens/m-01c-picker-after-selection.jpg) |
| **R3-P04-05 · 重要** | 390px 普通名导出弹窗可见 741px、内容 1,064px，需再滚 323px。320px 可见 561px、内容 1,128px，需再滚 567px。Complete 初开时位于 y≈1058 / 1109，随图与表单一起滚；看完画面不能立即区分并触达本地下载与创建 Soul。 | 沿用 J22/J23 的 `renderExportModal` 头、内容、底部操作区分层。390/320 进入即见下载与发行操作，只有内容区滚动；键盘和点按均能执行三项，320px 的发行单独一行，继续编辑或关闭可回原稿。 [390 操作](round-3-screens/m-02b-export-actions.jpg) · [320 初开](round-3-screens/s-02-connected-export.jpg) |
| **R3-P04-06 · 一般** | 先保存 V1 草稿，再由 Maker Creator 发 V2。发布回执的 Open in Player 正确进入 /v2。OC Owner 回 Templates，卡显示 **Published · V2**，通用 **Open Player** 却进入未固定路径并恢复 V1。须再点 **Open V2 Player** 才看到 V2 许可。V1 草稿保留，V2 正确无 V1 的 Pack。 [库卡](round-3-screens/x-A01-v2-library.jpg) · [首次落到 V1](round-3-screens/x-A02-library-opens-v1.jpg) · [V2 许可](round-3-screens/x-A03-v2-license.jpg) · [V2 空 Pack](round-3-screens/x-A04-v2-no-packs.jpg) | 沿用 J18 许可中的版本元数据。模板卡明确区分 **Open Player · V2** 与 **Continue V1 draft**；标签、URL、许可、草稿和 Pack 权益各自一致。版本入口拆分属于建议。 |
| **R3-P04-07 · 一般** | 用 128 个无空格字符的 OC 名称，Final OC preview 标题在右边裁断。桌面弹窗内部 `clientWidth=998`、`scrollWidth=1526`；390px 是 360 / 1034，320px 是 290 / 1034。页面整体未横向滚动，弹窗内名称却读不全。真实链上长 ID 本轮无可录入样本。 [桌面](round-3-screens/d-01i-long-name.jpg) · [320px](round-3-screens/s-01i-long-name.jpg) | 沿用原导出姓名牌的独立展示区，名称/标识可折行或可完整读回。复验 128 字符、CJK 混排与普通名，三个宽度下弹窗 `scrollWidth <= clientWidth`，CTA 不位移。 |
| **R3-P04-08 · 一般** | 清空 OC Name 后，预览显示 Untitled OC，Complete 变灰，附近没有缺字段提示。正常名进入请求时只以 Target 显示名称，未列描述/版本/关键选配供核对。用户需要猜测为什么不能发行或返回编辑自行核对。 [缺名称](round-3-screens/d-01h-blank-name-disabled.jpg) · [请求](round-3-screens/d-06b-reconnected-storage.jpg) | 沿用 J23 原完成状态与 `makerPlayerExportCompletionIssue`。在按钮旁显示可操作的缺项，指向 Identity 或 Soul Content。请求阶段列 Maker 版本与锁定的名称、描述、关键选配，存储与发行费用各自可读。 |
| **R3-P04-09 · 一般** | V1 只有 Original，Smart Color 下拉仍可交互。用 UI 加 Audit Violet 后发本地 V2，在 **Part = Hair** 选择颜色时 Body/Gear 变色；卸掉 Body/Gear 后再切色，两次画布数据相同，Hair 无变化。界面将色盘置于 Part 区，未说它只影响 Body/Gear。 [Hair 下有选项](round-3-screens/x-A05-smart-color-hair.jpg) · [无 Body/Gear 时](round-3-screens/x-A06-hair-swatch-no-effect.jpg) | 原 J19B Palette 依据当前 Item 的 linked color，并给不可用原因。恢复作用范围提示和选色对象；如保留全局 Body/Gear 调色，明确写明作用范围，在无目标的状态禁用并解释。 |
| **R3-P04-10 · 一般** | NFT Holder 先选 Starfarer，再把 Search 填为 `NFT-NOT-IN-WALLET`，卡片消失，页面既无空结果说明，也不提示仍保留所选。Continue 仍进入 Add a Soul layer，且该页无原 NFT 图、名称或 ID。原件 P04 在内容区上方显示已选 NFT。 [隐藏的选择](round-3-screens/x-P01-join-hidden-selection.jpg) · [下一步无上下文](round-3-screens/x-P02-join-next-no-nft-context.jpg) | 沿用 P02/P04 已选 NFT 摘要。零结果明确区分搜索无匹配与钱包无 NFT；可保留已选但要显示选择及清除操作，内容页与预览均固定读出同一 NFT、钱包和缩略图。 |
| **R3-P04-11 · 一般** | Player 可 Undo、Reset selection，刷新保留身份和文档，但没有 Redo、局部/全部恢复 Maker 文档默认值或可见的已保存状态。**Use TINY source documents** 导入固定示例，无法代替任意 Maker 的默认稿。 | 沿用 J19 的 `undoDepth/redoDepth` 与 J21 的 `renderSoulConfiguration` / `saveStatus`。复验撤回/重做、恢复单一文档时其他文档不变、恢复全部可确认，刷新时仍看到正确钱包的已保存稿。 [当前内容](round-3-screens/d-01g-persona.jpg) |
| **R3-P04-12 · 润色** | 390px 键盘聚焦 Maker license 后 Enter，焦点到 Close；Esc 关闭后焦点落到 BODY，下一次 Tab 到页尾 Demo guide。导出中 Tab 可循环到所有操作。选中部件按钮没有 `aria-pressed`，None 的可访问名称是 **Empty artwork None**。空白卡也占整行的一格，削弱了缩略图的可读性。 | 复用原部位 `aria-selected` 和分开的 None / Remove 控件。弹窗关闭返回触发按钮，读屏能区分当前 Item；不朗读装饰空图。 [部件屏](round-3-screens/d-01b-picker-initial.jpg) |

**已知边界。** 原 Player 截图的链上付款和发布不可用，本轮没有真实链上签名、WalletConnect、公开环境移动端或手机软键盘验收。Starter V1 原本没有第二个颜色，新增色和冲突规则只在本地 V2 探针里验证。断开时实时画布暂不显示 Pack 图层，保存的选配保留；本轮断开导出和并发写入是两个独立测试。

## 目标原型

下列是本地独立 HTML 画板截图。使用 v1.4 的主题、品牌、按钮样式、角色图和实际本地合成结果，按已定原件调整操作层级。顶部标记「设计建议」。操作文案和状态是目标呈现，前一节才是发布版的实际结果。

| 画板 | 操作入口、可见变化与完成判据 | 沿用来源 / 建议 |
| --- | --- | --- |
| [01 模板与版本](round-3-prototypes/01-template-release-choice.jpg) | Templates 搜 TINY。可继续 V1 草稿，也可直接开 V2。按钮版本、目标路由和下一个许可一致。 | v1.4 模板卡。双入口是建议。 |
| [02 V1 许可](round-3-prototypes/02-v1-license.jpg) | Continue V1 draft / 首次打开 V1 时展示创作者、版本、用途、价格。Start making 后打开同一 V1 的配方。 | J18 的 Before you make、元数据和主按钮。 |
| [03 无 Pack 权益](round-3-prototypes/03-gear-pack-locked.jpg) | 在 Gear 保持已选的 **Phantom Scope B**，查看 Pack 锁和一次性 4.00 报价，点 **Review Pack access** 进入付款审核。 | J19B 的部位轨道、Current Part、None / Remove。Pack 权益与部位联动是建议。 |
| [03b 付款审核、回执与返回](round-3-prototypes/03b-pack-payment-and-return.jpg) | 确认 `MAKER-TINY · V1`、当前 Gear 和一次性 4.00 demo USDC。该 Pack 的单次 Complete 附加费为 0，之后另审存储 0.04 与发行 0.06。批准后同一请求显示回执 `REQ-00101/1/1`、OC Owner 的 `PASS-00102`，**Return to V1 Gear** 回到原 V1 的 Gear 草稿，仍选 Phantom Scope B。 | 沿用 v1.4 的 PackOffer 报价字段与请求、回执组件。实际补验保留 V1 和 Gear 选配，返回时默认打开 Body。直接恢复到 Gear 是目标建议。 |
| [04 有权益并实际选配](round-3-prototypes/04-gear-pack-owned.jpg) · [手机选配](round-3-prototypes/04m-picker-mobile.jpg) | 回到 Gear 后手动选 **Archive Expedition Pack**。选配条、缩略选中和完整角色同时更新。手机缩紧画布周围空间，使角色脸部、当前部位和选中项同屏。 | J19B 的选配反馈。权益提示与手机布局是建议。 |
| [04b 身份和内容](round-3-prototypes/04b-identity-and-content.jpg) | Identity & Soul Content 与同一张预览并列。保存名称、描述、Persona 和 Memory，可恢复 Maker 默认值。刷新时仍是本钱包该配方。 | J20/J21 的身份、文档默认值和本地保存。布局是建议。 |
| [05 桌面导出](round-3-prototypes/05-export-separate-actions.jpg) · [390px](round-3-prototypes/05m-export-mobile.jpg) · [320px](round-3-prototypes/05s-export-320.jpg) | Preview & export 后读成品、名称、描述、版本、选配、尺寸与分段费用。Recipe JSON / Download PNG 为文件操作，Review Complete 进入审核。移动端底部操作始终可见，只有中间内容区滚动。 | J22/J23 的预览、状态和分组；窄屏底部布局是建议。 |
| [05 钱包断开](round-3-prototypes/05n-disconnected-mobile.jpg) · [规则冲突](round-3-prototypes/05r-rule-conflict.jpg) | 断开点击导出时，只要求重连对应钱包。检测到排除组合时，提示具体 Body/Gear 和 Change Gear，不能直接发行。 | 钱包选择沿用 v1.4；原 Player `recipeValid` 与禁用理由。具体提示是建议。 |
| [06 已存储待发行](round-3-prototypes/06-two-step-review.jpg) → [06b 原请求回执](round-3-prototypes/06b-complete-receipt.jpg) | Review Complete 锁定图与身份。确认存储后显示 1/2 和原回执，明确剩余发行金额。第二段成功后，原请求同时给出 SOUL-00106、OC-00106 与 My Souls 入口。 | J23 原步骤状态、v3 受控恢复和 v1.4 Saved requests。快照卡是建议。 |
| [07 同一 OC 实际使用](round-3-prototypes/07-same-oc-in-wardrobe.jpg) | My Souls → SOUL-00106 → Wardrobe。选 Body 后替换，修订 2 显示已换成 Archive Armor C，Pack Gear 仍在；原成图按钮可回看 Body B。 | v1.4 游戏式 EquipmentBoard 和实际换装画面；将来源与身份放在首屏是建议。 |
| [08 Personal Join 原 NFT](round-3-prototypes/08-personal-join-original-context.jpg) → [08b 关联结果](round-3-prototypes/08b-personal-join-result.jpg) | NFT Holder 从独立入口选择原 NFT，填 Living Content 时始终看到原 NFT 与钱包。完成后同屏校验 NFT-STARFARER-001 和新 Soul SOUL-00108，打开的是关联详情。 | P04/P06/P08 原 NFT 上下文。示例标识和回执来自 H5 本地演示。 |
