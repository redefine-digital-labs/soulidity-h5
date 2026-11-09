# 08 · Pack 作者 · 集成候选独立复跑

2026-11-09（Europe/Moscow）。**1440 和 390 的主链路通过，外部钱包的草稿保密验收有一处阻断。** OC Owner 能从已发布 Maker 的 Expansion Pack 页签进入并发布。两个独立会话都跑到 Market Buyer 实际选用两处 Pack Style、Complete 出 Soul，并在该 Soul 的 Wardrobe 回读装备。双标签更改不再悄悄替换已打开的发布审核。外部钱包打开 `/v999` 时仍能看到父 Maker 未发布的草稿名称。

候选提交 `e272e25c77d5982c87e3b03c18e0b6afb172f670`。开始时 8759 的目录和应用均返回 200 并匹配；浏览器复跑前再次校验，目录 HTML 已变为 `4ac01a86cf7a8f0c070330648b143e97ad948037fd777b2b447598caf8d0ca08`。按冻结归档另起 8789，实际从该端口的同一角色页进入。归档 SHA-256 为 `d26eaf114500c55c7710cd5a1de05becfbcb96d468a1e12589af8c1cb2a08bf3`。

| 8789 实跑前的 HTTP 响应 | 状态 | SHA-256 |
| --- | --- | --- |
| `/journeys/index.html` | 200 | `2d5c76e952445f9014d5066ed06f11e0513243f8f2f78d88c6a7820ae16683fb` |
| `/app.js` | 200 | `5bbd450ddd3c977b6ca2c5f067bf6ee0f89761112d4d7368f0c985441151b687` |

使用 1440 × 1000 和 390 × 844 两个全新 Chrome 上下文；320 × 720 抽查额度和确认控件。复跑时将 `site-coordination/outputs/h5-18-candidate/soulidity-h5-preview.tar.gz` 解包到临时目录，用 `python3 -m http.server 8789 --bind 127.0.0.1 --directory <解包目录>` 提供静态内容。从 `/journeys/index.html#08-pack-author` 点击 **打开 H5 起点**，由角色入口设置 OC Owner。截图来自候选实际界面；创建、切钱包、审核和购买都用页面控件，账本读取只用于核对记录和权限。[角色入口实拍](rerun-integrated-2026-11-09-screens/d01-role-index.jpg)

## 实跑步骤和结果

| 步骤 | 操作和验收结果 |
| --- | --- |
| **1. 角色入口与已发布父版** | 目录启动 `?journey=08-pack-author#/ac/packs/MAKER-TINY`，打开时显示 OC Owner。点 `Maker workspace → Expansion Pack → Open Expansion Pack Studio`，1440 和 390 都能进入。在 1440 先以 Maker Creator 改父版草稿名和描述、保存一个 Checkpoint，并保留已发布 V1。切回 OC Owner，在正常 Maker 和固定 `/v1` Pack Studio 只读到已发布的 `TINY man`。可打开 History，但只有 Published V1，且恢复禁用；直接进入 `/manage` 也不能下架。另新建一个从未发布的 Maker，外部钱包打开其 Pack Studio 得到 `Source Maker unavailable.`。已发布 Maker 的无效版本例外见 PA-INT-01。[1440 Maker 入口](rerun-integrated-2026-11-09-screens/d02-public-maker.jpg) · [公开历史](rerun-integrated-2026-11-09-screens/d02a-public-history.jpg) · [390 Maker 入口](rerun-integrated-2026-11-09-screens/m01-maker-entry.jpg) |
| **2. 独立草稿、Parts 和素材** | 在 Pack Studio 新建 A（`Signal Expedition Integrated 1440` 或 `390`）。选 Background 无上传；选 Gear，256 × 256 PNG 被拒，草稿仍无 Style。上传 `assets/layers/gear-c.png` 为 `Integration Visor`，在 Body 上传 `body-c.png` 为 `Integration Armor`，各自的合并画布有实际像素变化。保存后刷新，草稿 ID、图层及四项条款都回读；重新点 Body Style 得到与上传时相同的画布。切 Market Buyer 看不到 A 的项目、名称或 Style，切回 OC Owner 恢复 A。父 Maker 数据对比一致。[1440 Artwork](rerun-integrated-2026-11-09-screens/d04-artwork.jpg) · [390 Artwork](rerun-integrated-2026-11-09-screens/m02-artwork.jpg) |
| **3. 条款与双标签** | `Access & completion` 分别填一次性访问 7.50、单次 Complete 2.00 demo USDC、每钱包免费 1、全局上限 2。临时将免费次数改 3，审核禁用，显示总 cap 须覆盖每钱包额度；改回 1 恢复。1440 再新建草稿 B（`Night Survey Integrated`、不同 PNG、价格 5）。A 标签打开 A 的审核，B 标签选 B，A 审核保留 A 的名字、样式和 7.50，并警告、禁发。关闭重开 A 后，从第二标签改同一草稿价格到 8，也锁住旧审核。无提前写入的发布请求。关闭旧审核、恢复 7.50 后才重新提交。[320 额度错误](rerun-integrated-2026-11-09-screens/s01-quota-error.jpg) · [双标签冻结审核](rerun-integrated-2026-11-09-screens/d05-cross-tab-lock.jpg) · [1440 条款](rerun-integrated-2026-11-09-screens/d06-publication-review.jpg) · [390 审核](rerun-integrated-2026-11-09-screens/m03-review.jpg) · [320 审核](rerun-integrated-2026-11-09-screens/s02-publication-review.jpg) |
| **4. 发布、恢复和准入** | `Publish Pack` 后确认资产存储，第二阶段选 `Sign · result unknown`。刷新并查 `Query original transaction`，同一请求 `REQ-00101` 有两张回执且只创建一个 `PACK-00102`，母版 V1 和作者草稿不被改写。OC Owner 和 Market Buyer 都看不到准入按钮，准入前买家也看不到购买按钮。切 Maker Creator，从同一发布页点 `Review Pack admission`，申请明确列 `PACK-00102` 和 `MAKER-TINY · V1`，确认 `REQ-00103`。[作者待准入](rerun-integrated-2026-11-09-screens/d07-author-pending.jpg) · [390 准入申请](rerun-integrated-2026-11-09-screens/m04-review-admission.jpg) |
| **5. 买家接手和 pass 去向** | 从准入回执点 `Open Pack release`，切 Market Buyer，点 `Review Pack purchase`。请求 `REQ-00104` 显示 7.50、精确 V1、`One-time wallet access`，另提示 Complete 费用独立。确认后 `My Pack access` 中有 `PASS-00105`，归 Market Buyer；同一 Pack 详情显示 `Access held`。目录中的 Maker / Player 交接链接也跳到目标角色步骤，其按钮分别进入通用的 `/ac/packs/MAKER-TINY/v1` 和 `/ac/player/MAKER-TINY/v1`；本次实际继续的是原回执所指的动态 Pack ID。[买家钱包凭证](rerun-integrated-2026-11-09-screens/d08a-wallet-pass.jpg) |
| **6. Player 使用、收费和成品** | 点 `Open compatible Player → Start making → Expansion Packs → Show Pack Styles`，依次选 Gear 的 Visor 和 Body 的 Armor。两次选择分别改变画布，Body 只有当前 Pack Style 带选中状态。给角色命名 `Pack Pilot 1440` 或 `390`，`Export & Complete` 显示首次 Pack 费 0.00 和 1 次免费。确认 `REQ-00106`，打开同一 `SOUL-00107`，刷新仍显示 Market Buyer 和成品图。进入 Wardrobe，两槽分别回读 `Current · Integration Armor`、`Current · Integration Visor`；查看装备没有增加 Complete 用量。账本同时核对父版本 V1、两个 Pack 样式引用、Pack 附加定义和买家 pass。编号在两个独立会话内恰好相同。[1440 选用](rerun-integrated-2026-11-09-screens/d08-player-selected.jpg) · [390 成品确认](rerun-integrated-2026-11-09-screens/m05-complete-preview.jpg) · [320 Complete 操作](rerun-integrated-2026-11-09-screens/s03-complete-action.jpg) · [Complete 回执](rerun-integrated-2026-11-09-screens/d09-complete-receipt.jpg) · [1440 Soul](rerun-integrated-2026-11-09-screens/d10-soul.jpg) · [已生效装备](rerun-integrated-2026-11-09-screens/d10a-soul-wardrobe.jpg) · [390 Soul](rerun-integrated-2026-11-09-screens/m06-soul.jpg) |
| **7. 暂停、旧报价及收费上限** | 1440 以 NFT Holder 准备购买 `REQ-00108` 但先返回，以 OC Owner 暂停。NFT Holder 只看到 `View prior Pack quote`，点开会提示旧报价无已确认付款，仍可按 `Approve and continue`；确认后失败且无扣款、无 pass。Market Buyer 已有 pass 保持有效，暂停期间第二次 Complete 的 Pack 费 2.00，第三次被总上限拦截。作者恢复后，NFT Holder 用旧请求的 `Review updated quote` 回到可重新准备购买的报价。[旧报价仍有确认动作](rerun-integrated-2026-11-09-screens/d11-stale-quote.jpg) · [已持 pass 达到 cap](rerun-integrated-2026-11-09-screens/d12-cap-held-pass.jpg) |

## 与既有目标及原件对照

归档中的 16 张目标图与本角色分支上的对应文件逐字节一致。目标图是建议，J13D、原 Maker、Commerce 和 Player 为受控原界面参照；模拟签名与发布回执按 H5 实际行为验收。

| 目标图 | 候选实际对照 |
| --- | --- |
| **p01、p02 · 外部入口与选父版** | V1 外部入口已启用，正常页用已发布数据。p01 的精简只读外壳、返回 V1 Player 和 p02 的独立项目列表弹窗尚有差异：H5 保留部分作者外壳，Pack 项目在 Studio 内通过下拉切换，固定 `/v1` 可锁版本。原 J13D 是独立项目弹窗。[p01](round-3-prototypes/p01-maker-entry.jpg) · [p02](round-3-prototypes/p02-parent-project.jpg) · [J13D 原入口](../../../../../user-guide-confirmed-ui/screens/ac07-expansions.png) |
| **p03、p03m · Artwork** | 1440 沿用左 Parts、中画布和右侧上传检查器，Gear/Body 使用各自的已有 Slot。390 仍把父 Parts、画布、上传纵向排开，目标图中的就近选择和上传未实现。原 Maker 三栏与候选桌面同源，候选只在母版已有 Slot 加 PNG Style。[p03](round-3-prototypes/p03-artwork-preview.jpg) · [p03m](round-3-prototypes/p03m-artwork-390.jpg) · [原工作区](../../../../../user-guide-confirmed-ui/screens/ac02-workspace-full.png) |
| **p04、p04m、p05、p05b · 条款及冻结审核** | 两类金额、两类额度、精确 V1 和两张 Style 在审核中齐全。双标签冻结效果已达 p05b 的安全要求；当前提示关闭后重开，未显示目标里的草稿 ID 和快捷复审动作。Commerce 仍在右检查器，390 和 320 下需滚过画布才能改值。原 Commerce 的费用分组与校验是比对基准。[p04](round-3-prototypes/p04-commerce.jpg) · [p04m](round-3-prototypes/p04m-commerce-390.jpg) · [p05](round-3-prototypes/p05-publication-review.jpg) · [p05b](round-3-prototypes/p05b-changed-draft.jpg) · [原 Commerce](../../../../../user-guide-confirmed-ui/screens/ac09-commerce.png) |
| **p06、p06b、p06c · 等待准入、权限与报价** | 作者、Maker Creator、买家三种权限交接正确。实测用等待准入通知、素材和精确 ID 组合表达，目标图的分步状态条和分组报价视觉尚未呈现。原 J36/J36B 可对照钱包 access 与 Pack 内容的区分。[p06](round-3-prototypes/p06-author-pending.jpg) · [p06b](round-3-prototypes/p06b-maker-admission.jpg) · [p06c](round-3-prototypes/p06c-buyer-acquire.jpg) · [原 Pack access](../../../../../user-guide-confirmed-ui/screens/so31-pack-access.png) · [原 Pack 内容](../../../../../user-guide-confirmed-ui/screens/so32-pack-content.png) |
| **p07、p08、p08b · 选用与成品** | 同一 V1、两处样式和唯一当前 Body 的效果通过。目标中来源、pass 及用量同屏，候选分散在 Pack 详情、Player 预览、钱包和 Wardrobe。尤其 Complete 成功页只列 Soul ID、OC ID 和回链，无法像 p08b 在该页直接核对 Pack 样式与免费额度消耗。[p07](round-3-prototypes/p07-player-use.jpg) · [p08](round-3-prototypes/p08-player-complete.jpg) · [p08b](round-3-prototypes/p08b-completed-soul.jpg) · [原 Player](../../../../../user-guide-confirmed-ui/screens/ac28-player-components.png) |
| **p09、p10 · 暂停和无效父版** | 暂停后新报价入口隐藏，已持 pass 能使用，旧报价不会扣款。旧请求页依然给可用的确认按钮。无效父版确实禁发，却没有 p10 的明确错误和安全返回，且暴露了草稿名称。[p09](round-3-prototypes/p09-paused-quote.jpg) · [p10](round-3-prototypes/p10-invalid-parent.jpg) |

## 问题和验收标准

| 编号 | 实际偏差与复现 | 验收标准 |
| --- | --- | --- |
| **PA-INT-01 · 阻断权限验收** | Maker Creator 将已有 V1 的 `MAKER-TINY` 草稿名保存为 `Local unpublished Maker name 1440`，不发布；切 OC Owner，打开 `#/ac/packs/MAKER-TINY/v999`。副标题显示该草稿名，版本下拉显示 V1，页面同时没有画布并禁发。正常 `/v1` 仍显示已发布名。测试字符串来自本地浏览器中的 UI 操作。[外部钱包可见草稿名](rerun-integrated-2026-11-09-screens/d03-invalid-private-name.jpg) | 外部和游客路径的标题只取实际公开版本数据或通用 Maker ID；不存在的 V999 明确提示，并提供主动打开可用版本的入口。复测名称、描述和草稿项目均不会因异常路径暴露。 |
| **PA-INT-02 · 重要** | NFT Holder 的待确认 `REQ-00108` 在作者暂停后已被标为旧报价，进入请求仍可点 `Approve and continue`。实际点击收到失败，余额不变且无 pass，恢复后 `Review updated quote` 才能重开报价。[旧请求](rerun-integrated-2026-11-09-screens/d11-stale-quote.jpg) | 在确认前已知失效的请求应显示过期状态并禁用签名动作。暂停期间只能看旧信息，恢复后可进入新报价；已持凭证仍可用。 |
| **PA-INT-03 · 一般** | 正常已发布 Maker 已挡住草稿内容及本地历史，但外部用户仍看见 `History`、`Manage`、`Saved locally`、禁用的 Save/Publish 和创作工具。与 p01 的发布快照和返回 V1 Player 不一致。[发布版外部入口](rerun-integrated-2026-11-09-screens/d02-public-maker.jpg) | 外部只读页保留已发布 Parts、画布和 Pack 入口，作者专用状态与动作集中在作者工作区，能回到同版本 Player。 |
| **PA-INT-04 · 一般** | 在 390 中，上传位置从文档顶约 y=2192，Commerce 首价 y=2158，总 cap y=2454，而审核按钮约 y=518。320 首价 y=2155，审核按钮约 y=588。抽查页面无整页横向溢出，320 审核与 Complete 按钮均可滚到。[390 Artwork](rerun-integrated-2026-11-09-screens/m02-artwork.jpg) · [320 审核](rerun-integrated-2026-11-09-screens/s02-publication-review.jpg) | 对照 p03m/p04m，将移动端当前槽、上传与画布排在相邻区域；切条款能直接到金额、配额和审核。保留窄屏弹窗内滚动可达。 |
| **PA-INT-05 · 一般** | 目录完成步骤预期能从回执核对样式与配额。实际成功页能定位同一 Soul，但没有 Pack 样式名或免费额度消耗，需到成品 Wardrobe 核对款式，再用费用和用量读回确认。[当前回执](rerun-integrated-2026-11-09-screens/d09-complete-receipt.jpg) | 从成功页可核对用于此 Soul 的 Pack/V1、两个样式及本次费用或免费额度；链接仍进入同一 Soul。 |

两种完整流程都使用本地模拟资产和签名。第二次收费、总 cap、异常父版及双标签集中在桌面；320 只抽查关键控件。两种会话均无页面错误、控制台错误或外部资源请求。转售及链上交易不在本轮 Pack 作者验证范围。
