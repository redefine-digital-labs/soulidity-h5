# 装备持有人 · 汇总候选独立复跑 · 2026-11-09

**结论。** 1440 和 390 px 均从角色总览的实际启动按钮走到穿戴、替换、卸下、回执及刷新读回。320 px 可打开手机菜单和选款，审核可通过滚动到达。第三轮的三个功能问题均已复验：零变化不收费，整套 B 保留预设未指定的 Gear 2 Item，同名 Maker 样式与独立 Item 的差异会标出来源和回钱包去向。发行和撤销交接、转售后的永久衣柜及钱包归属均已核对。核心操作无阻断，仍有试穿布局和确认路径与目标图不同。

2026-11-09 莫斯科时间 20:01–20:10，Chrome 156.0.8078.80 / Playwright，桌面 1440 × 960、手机 390 × 844、关键屏 320 × 844 CSS px。使用全新隔离浏览器会话，角色入口启动时自动选中 `OC Owner`，空请求账本，`SOUL-DEMO-TINY` 绑定 `MAKER-TINY · V1`。所有操作走演示钱包，分场景会话之间允许重复出现同一请求 ID。

最初 `http://127.0.0.1:8759/journeys/index.html#07-wearer` 与应用均返回 HTTP 200，指纹匹配。启动自动化前，8759 的总览 HTML 变为 `4ac01a86cf7a8f0c070330648b143e97ad948037fd777b2b447598caf8d0ca08`。从 SHA-256 为 `d26eaf114500c55c7710cd5a1de05becfbcb96d468a1e12589af8c1cb2a08bf3` 的冻结归档解包到独立临时目录，在 8797 复验。最终用于操作的两个 HTTP 响应均为 200，均匹配冻结提交 `e272e25c77d5982c87e3b03c18e0b6afb172f670`。[实际角色入口](http://127.0.0.1:8797/journeys/index.html#07-wearer)

| 实跑 HTTP 文件 | SHA-256 |
| --- | --- |
| `/journeys/index.html` | `2d5c76e952445f9014d5066ed06f11e0513243f8f2f78d88c6a7820ae16683fb` |
| `/app.js` | `5bbd450ddd3c977b6ca2c5f067bf6ee0f89761112d4d7368f0c985441151b687` |
| `/theme.css` | `5d6a3eff0f99c62d626590ca358fa11565839be574debbec1ef57f0969427ff3` |

## 从入口到保存结果

原件对照以 `output/user-guide-confirmed-ui/` 为根。J35C–F 的原控件与原回执见 `screens/w03-original-ready-equip.png`、`screens/w05-original-result-top.png` 和 `baseline/so-exact/web/components/souls/native-wardrobe.tsx`。同一 OC 分槽的受控联调见 `releases/v3/oc-integration/` 和 `screens/v3-oc-body-b-current.png`。试穿并排和折叠未变项是建议设计，见 `bilingual/visual-steps.zh-CN.json` V05、V07 与 `screens/v03-compare-zh.png`。本轮对照使用已经提交的目标图。

| 入口、动作 | 1440 与 390 的结果 | 目标图／原件对照 |
| --- | --- | --- |
| 在总览打开角色，再通过 `Soul details → Wardrobe → Open Wardrobe` 回到同一衣柜 | 角色目录显示九步。启动实际到 `#/so/wardrobe/SOUL-DEMO-TINY` 并切为 OC Owner。详情显示永久开启、来源 V1，衣柜只有 Body 和 Gear 两个可选槽。原导出可单独查看。 [1440 总览](rerun-integrated-screens/d01-role-entry.jpg) · [390 总览](rerun-integrated-screens/m01-role-entry.jpg) · [Soul 详情](rerun-integrated-screens/d02-soul-entry.jpg) | [01 Soul 入口](round-3-prototypes/01-soul-entry.png) 的身份、能力与跳转对应；原同一 OC 受控补验的独立原导出仍可读。 |
| 买入 `ITEM-GEAR-C`，用 Maker Creator 发布并发行另一件 Gear，点 Item 作者回执步骤的装备持有人交接 | 两种视口都经总览的交接链接到 `receipt-wallet`，进入 `#/so/mine/components` 后切回发行回执上的 OC Owner。同一 Item 从 Components 点详情并进兼容 Starfarer，Gear 已选中。1440 另买入并穿戴 Body 的 `ITEM-BODY-B`，Gear 仍为 A。 [发行回执](rerun-integrated-screens/d03-issue-receipt.jpg) · [1440 钱包交接](rerun-integrated-screens/d04-wallet-handoff.jpg) · [390 钱包交接](rerun-integrated-screens/m04-wallet-handoff.jpg) | [01b 钱包入口](round-3-prototypes/01b-wallet-entry.png)、[02 槽与库存](round-3-prototypes/02-inventory.png) 和 J35C 的独立 Item／适配 Soul 路径对应。 |
| 从钱包 Item 进 Gear，`Select Style → Expedition Gear C / Original → Try component` | 当前和候选画布像素不同，试穿期间 Soul 和账本不变。桌面键盘 Enter 打开选款后按 Esc，焦点回到该 Item 的 `Select Style`。 [1440 试穿](rerun-integrated-screens/d05-try-on.jpg) · [390 试穿](rerun-integrated-screens/m05-try-on.jpg) | [03 选款](round-3-prototypes/03-style.png) 的身份和控件可辨；[03 并排试穿](round-3-prototypes/03-try-on.png) 的构图仍未实现，见 IW07-01。 |
| `Review & apply look → Review equipment request → Approve and continue`，从原回执返回并刷新 | 仅批准后才增加修订，已确认画布与先前候选逐像素一致。Gear 显示 `ITEM-GEAR-C`，钱包行 `Equipped here`；点击 `Query last equipment receipt` 读到同一确认 ID 和 Soul。 [首次穿戴审核](rerun-integrated-screens/d06-equip-review.jpg) | [04 审核](round-3-prototypes/04-review.png)、[04b 钱包审批](round-3-prototypes/04b-wallet-approval.png)、[05 穿戴](round-3-prototypes/05-equipped.png) 和原 J35D/E 的确认分界及可读回一致。差异摘要见 IW07-03。 |
| 从第二件 `Wearer Test Scope` 进入同槽，预览、审核、确认并刷新 | 审核列出前后 Item ID 和 `ITEM-GEAR-C returns to wallet`。刷新后新件上身，旧件 `In wallet`。在已穿独立 C 时另选同名 Maker C，审核把 `ITEM-GEAR-C` 与 `Maker style` 区分，取消后占用保持。 [1440 替换审核](rerun-integrated-screens/d07-replacement-review.jpg) · [390 替换审核](rerun-integrated-screens/m07-replacement-review.jpg) · [同名审核](rerun-integrated-screens/d12-same-name-difference.jpg) · [1440 替换后](rerun-integrated-screens/d08-replaced.jpg) · [390 替换后](rerun-integrated-screens/m08-replaced.jpg) | [06 替换审核](round-3-prototypes/06-replacement-review.png) 和 [07 替换结果](round-3-prototypes/07-replaced.png) 的来源、占用与资产去向已可核对。 |
| 点 `Unequip Gear`，查询原回执并刷新 | 原页直接保存，Gear 为空，两件 Gear 的 owner 均为 OC Owner，钱包均显示 `In wallet`。原封面保留，1440 的独立 Body 仍穿着。 [1440 卸下回执](rerun-integrated-screens/d09-unload-receipt.jpg) · [390 卸下回执](rerun-integrated-screens/m09-unload-receipt.jpg) · [1440 空槽](rerun-integrated-screens/d10-empty.jpg) · [390 空槽](rerun-integrated-screens/m10-empty.jpg) | [09 空槽](round-3-prototypes/09-empty.png) 和 J35F 的归属结果一致；[08 卸下审核](round-3-prototypes/08-unload.png) 的确认步骤仍有差异，见 IW07-02。 |

1440 主链的首次 Gear 穿戴、替换、卸下分别为 `REQ-00108`、`REQ-00109`、`REQ-00110`，最终修订 5。390 独立会话对应 `REQ-00106`、`REQ-00107`、`REQ-00108`，最终修订 4。前者包含额外的一次独立 Body 穿戴。

## 回归、权限和资产交接

| 检查 | 结果 |
| --- | --- |
| **W07-01 零变化** | 已穿 `ITEM-GEAR-C` 再选同一 Style／Original。试穿显示 `This selection already matches the equipped slot.`，`Matches current` 和 `Review & apply look` 禁用。随后直接从选款弹窗按 `Replace component`，账本前后完全相同，修订 6、余额 93.90、请求数 9 均未变化。320 同样按已穿的 `ITEM-00105` 重试确认禁用。 [1440 无变化](rerun-integrated-screens/d11-no-op.jpg) · [320 无变化](rerun-integrated-screens/n03-320-no-change.jpg) · [原目标](round-3-prototypes/10-no-change.png) |
| **W07-02 批量保留未指定槽** | 只在隔离账本预置 Gear 容量 2，之后通过市场实买并实装 `ITEM-GEAR-C` 到 Gear 2。Gear 1 的同件选款被禁用。点整套 B、审核、确认 `REQ-00103`。只有 Body 和 Gear 1 变 B，Gear 2 的审核不标 Changed，刷新后 `gear@2 → ITEM-GEAR-C` 仍在且显示 `Equipped here`，修订 2→3。 [审核](rerun-integrated-screens/d13-batch-diff.jpg) · [刷新](rerun-integrated-screens/d14-batch-gear2-reload.jpg) |
| **W07-03 同名差异** | 当前穿戴独立 C 时，同名 Maker 卡不再显示已选中。将 Maker C 试穿为替换项，审核把钱包 ID、Maker 来源及旧件回钱包一并显示；见上表同名审核。 |
| **320 px 触摸与可达性** | 320 × 844 文档宽 320，Gear 选中和当前名称可读。钱包选款弹窗能显示完整 ID、样式和按钮。菜单按钮宽高 36 px，右边界 x=288，实测打开、看到 My Souls 再关闭。[菜单展开](rerun-integrated-screens/n00-320-open-menu.jpg) · 另试穿不同 Item，能滚到审核并打开确认，再返回取消。 [当前槽](rerun-integrated-screens/n01-320-current.jpg) · [选款](rerun-integrated-screens/n02-320-picker.jpg) · [有效试穿的操作区](rerun-integrated-screens/n04-320-valid-preview.jpg) · [320 目标](round-3-prototypes/15-phone-320-try-on.png) |
| **审核者 → 持有人** | 390 实际发布待审 External Product，未准入时发行禁用。Maker 批准后由控制者发给 OC Owner，持有人穿戴。Maker 撤销后点击总览撤销交接，切回 OC Owner。原 Item 仍在 Gear，卸下后同 ID 留在钱包，`Select Style` 仍禁用。 [撤销后仍穿戴](rerun-integrated-screens/m15-revoked-retained.jpg) · [卸下后无法重装](rerun-integrated-screens/m16-revoked-released.jpg) · [目标](round-3-prototypes/13-revoked.png) |
| **挂牌只读与买家交接** | 390 挂牌 Starfarer 后槽空、Item 回原钱包，Maker 样式可试穿，审核与保存禁用。Market Buyer 在交割前直进衣柜被拦截，从真实购买回执进入同一 Soul 后获得永久 V1 衣柜，Gear 空，旧 Item 仍属卖家。总览转售交接正确标注 Market Buyer。 [挂牌试穿](rerun-integrated-screens/m17-listed-preview.jpg) · [买家读回](rerun-integrated-screens/m18-buyer-permanent.jpg) · [挂牌目标](round-3-prototypes/12-listed.png) |
| **Pack 与私有搭配** | 390 未购 Pack 时需取得访问权。付 4 demo USDC、另行附加后仍未穿；再试穿并确认，Gear 显示 Pack 样式，无独立 Item 引用，未消耗 Complete 配额。保存私有搭配走两次审批，装备修订维持 3，刷新重新解锁后卡片与当前穿戴都读回。 [Pack 与搭配](rerun-integrated-screens/m20-pack-and-saved-loadout.jpg) · 原件 J39A–Z。 |
| **Wayfinder 练习** | 390 切到 Market Buyer 后触摸选 Amber 并装备、以 Teal 替换、再卸下。刷新回到默认 Teal 试穿，练习前后演示账本一致。 [390 练习](rerun-integrated-screens/m19-wayfinder-practice.jpg) · [目标练习](round-3-prototypes/11-wayfinder.png) |

## 剩余差异及验收标准

| ID | 实测差异及验收 |
| --- | --- |
| **IW07-01 · 一般，试穿布局** | 1440 当前和候选各 450 × 450，页面纵坐标为 422 与 916，仍上下排列；390 两张图各 194 × 194，审核按钮的页面 y=1141；320 两张图各 137 × 137，审核 y=1185，和选中 Gear 的 y=745 相差 440 px。候选上方按钮位置比旧版更接近立绘，但与 [桌面并排目标](round-3-prototypes/03-try-on.png) 和 [320 CTA 目标](round-3-prototypes/15-phone-320-try-on.png) 仍有差异。验收时两端状态和下一步应可同时定位，320 无需滚过第二幅立绘才找到审核。 |
| **IW07-02 · 重要，动作与反馈** | 卸下在原页直接确认并写入一个收费请求，目标图则先核对 Gear → Empty、回钱包去向和费用。同款无变化的选款弹窗仍显示可点的紫色 `Replace component`；点击后原弹窗留在原位，账本没有动作，试穿区才提供无变化说明。验收时卸下先显示确认与费用；同款选款弹窗应给出明确的已穿戴状态并禁用直接保存。 [320 同款选款](rerun-integrated-screens/n02-320-picker.jpg) |
| **IW07-03 · 一般，审核密度** | 单 Gear 替换的审核仍展示全部 7 行，六行未改，实际变更排在最下；长的来源／ID 行还把 1440 的 `Changed` 徽标挤成两行。验收时默认突出唯一变化 Gear 和两端 ID，未变项可展开，徽标完整。 [实际审核](rerun-integrated-screens/d07-replacement-review.jpg) · [目标审核](round-3-prototypes/04-review.png) |
