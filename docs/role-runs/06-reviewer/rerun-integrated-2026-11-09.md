# 06 · Maker 准入审核者 · 汇总候选独立复跑

2026-11-09（莫斯科时间）。冻结提交 `e272e25c77d5982c87e3b03c18e0b6afb172f670`。实际走完从角色目录到独立作者发行、另一钱包穿戴、发布者暂停和恢复、Maker 撤销、持有人卸下和重装拦截的链路。**Product 主链和 Pack 实际使用通过。** 本轮发现两个入口断点，均可通过明确的对象入口继续。Product 最终签名的对象和永久性信息已补齐。Pack 签名的 Gear 信息、暂停签名的影响提示和部分手机布局仍与目标图有差距。

## 基线和环境

首次核对 `8759` 时，两个目标文件均为 HTTP 200 且指纹匹配。运行脚本前再次核对时，该端口的入口 HTML 已变为 `4ac01a86cf7a8f0c070330648b143e97ad948037fd777b2b447598caf8d0ca08`，脚本在打开浏览器前停止。随后在本工作树用独立端口提供总任务的只读冻结快照 `../site-coordination/outputs/h5-18-candidate/preview-reviewed-e272e25-frozen`。本报告所有画面取自 [8796 的 06-reviewer 角色入口](http://127.0.0.1:8796/journeys/index.html#06-reviewer)，每个流程从新的隔离 Chrome 会话开始。两份 HTTP 文件均为 200，指纹与冻结记录匹配。

| 文件 | HTTP SHA-256 |
| --- | --- |
| `app.js` | `5bbd450ddd3c977b6ca2c5f067bf6ee0f89761112d4d7368f0c985441151b687` |
| `journeys/index.html` | `2d5c76e952445f9014d5066ed06f11e0513243f8f2f78d88c6a7820ae16683fb` |

Chrome 156.0.8078.80。桌面 1440 × 1050，手机 390 × 844，撤销签名和旧 loadout 审核补 320 × 844。所有业务动作通过本地 UI 执行，使用浏览器模拟签名；账本仅用于核对归属、版本、回执和读回。各隔离会话的请求号可重复。截图保留发布候选的实际 DOM。原件编号和证据边界见 [第三轮报告 A–E](round-3.md#参照及证据边界)。

## Product 主链与角色交接

| 实际步骤 | 核对结果 | 实际截图与参照 |
| --- | --- | --- |
| 从角色目录打开 H5 起点，`#/ac/items/MAKER-TINY/v1` | 在目录浏览七个步骤，七张目标图均成功解码。390 的「把已准入 Product 交回发布者」交接进入 05 的发行步骤。实际点「打开 H5 起点」从 `?journey=06-reviewer` 启动 Maker Creator，看到唯一待审样例 Expedition Signal，卡片指向 `PRODUCT-DEMO-SIGNAL`。390 需滚过作者表单才能见队列。 | [目录 1440](rerun-integrated-2026-11-09-screens/01-viewer-1440-launch.png) · [交接 390](rerun-integrated-2026-11-09-screens/02-viewer-390-handoff.png) · [队列 1440](rerun-integrated-2026-11-09-screens/03-queue-1440.png) · [队列 390](rerun-integrated-2026-11-09-screens/04-queue-390.png)。目标 01/12，原件 A/J13C。 |
| 核对待审 Product、尝试由作者代签 | 在 `#/ac/product/PRODUCT-DEMO-SIGNAL` 读到 PNG（解码 800 × 800）、V1、Gear、控制者 OC Owner、发行数 0。OC Owner 视角无法发起准入，发行按钮禁用。Maker Creator 打开 `Review open admission` 并进入 `REQ-00101`。在 390 取消、刷新、从 Product 恢复同一请求，仍待审。切到 OC Owner 并刷新请求，只见钱包门禁。 | [素材与范围 1440](rerun-integrated-2026-11-09-screens/05-pending-art-and-scope-1440.png) · [作者无法代签 390](rerun-integrated-2026-11-09-screens/08-author-cannot-sign-390.png)。目标 13，原件 A/B。 |
| Maker 准入 → Open → Product 控制者发行 → 持有人穿戴 | Maker Creator 最终签名页显示 `PRODUCT-DEMO-SIGNAL`、`MAKER-TINY · V1`、`gear`、revision 1 和 `Open`。确认后用回执的 `Open Item Product` 回原 Product，读到 Open、发行数 0，Maker 无发行或暂停按钮。切 **OC Owner** 选择 **Market Buyer** 并签发行 `REQ-00102`，交付 `ITEM-00103`。切 **Market Buyer** 在 V1 Player 完成 `SOUL-00105`（`REQ-00104`），在实际 Gear 库选择该 Item 并穿戴（`REQ-00106`）。刷新确认仍引用同一 Item，保存卸下前的 loadout（`REQ-00107`）。 | [最终准入 1440](rerun-integrated-2026-11-09-screens/06-approve-1440.png) · [最终准入 390](rerun-integrated-2026-11-09-screens/07-approve-390.png) · [Open 读回 390](rerun-integrated-2026-11-09-screens/09-open-handoff-390.png) · [持有人实际穿戴 1440](rerun-integrated-2026-11-09-screens/10-actual-wearer-gear-1440.png)。目标 03/03b，原件 A/B/C。 |
| 发布者的独立暂停分支 | **OC Owner** 从同一 Product 点 `Pause issuance`。最终页可核对 ID、版本、槽、revision 和费用。确认 `REQ-00109` 后发行与新选款禁用；持有人 Market Buyer 的旧 Gear 仍在。OC Owner 恢复（`REQ-00110`）后发行按钮重新启用。OC Owner 视角无 Maker 撤销入口。 | [暂停最终签名 390](rerun-integrated-2026-11-09-screens/11-pause-sign-390.png)。目标 04，原件 A/B；目标图的影响提示未带到最终签名页。 |
| Maker 永久撤销 | **Maker Creator** 点 `Review revocation` 后，预审弹窗与 `REQ-00111` 最终签名均明确永久性、保留当前装备及禁止新装。最终页还有 Product ID、V1、Gear、revision 5 和 `Revoked`。确认后撤销与重准入入口消失，发布者不能发行。1440 确认同屏；390 和 320 都可滚动到按钮。320 滚动后仍同屏可见 ID、版本、槽位、不可逆提示与按钮。 | [弹窗 390](rerun-integrated-2026-11-09-screens/12-revoke-dialog-390.png) · [签名 1440](rerun-integrated-2026-11-09-screens/13-revoke-final-1440.png) · [签名 390](rerun-integrated-2026-11-09-screens/14-revoke-final-390.png) · [320 滚到确认](rerun-integrated-2026-11-09-screens/15-revoke-final-320.png)。目标 05，原件 A/B。 |
| 持有人核对旧层、卸下和重装失败 | OC Owner 打开 Market Buyer 的衣柜时被当前持有人权限拦截。切 **Market Buyer** 并刷新 `#/so/wardrobe/SOUL-00105`，Gear 仍为 `ITEM-00103`，画布保留图层。390 点 `Unequip Gear`（`REQ-00112`）并刷新，Gear 为 Empty，Item 仍归 Market Buyer，直接 `Select Style` 禁用。旧 loadout 的确认同样禁用并解释已撤销。 | [保留旧层 1440](rerun-integrated-2026-11-09-screens/16-revoked-gear-retained-1440.png) · [卸下后仍在钱包 390](rerun-integrated-2026-11-09-screens/17-removed-reinstall-blocked-390.png) · [旧 loadout 320](rerun-integrated-2026-11-09-screens/18-loadout-blocked-320.png)。目标 06/07/11，原件 C/J35/J38。 |

## Pack、跨版本和恢复

- **Pack 从作者到实际装备。** 从目录 Pack 步骤打开精确 V1 Studio。NFT Holder 发布带 Teal Gear PNG 的 `PACK-00105`（`REQ-00104`）。待审时发布者不能审核，OC Owner 直达也不能看 PNG 或购买。Maker Creator 可在详情看 800 × 800 PNG、Gear 和 V1。签名 `REQ-00106` 显示 Pack ID 和 V1；切回 NFT Holder 刷新，无法代签。Maker 拒签后刷新保持待审；从详情进同一请求，改为模拟未知，刷新后查询原签名 `REQ-00106/1/1`，仅一条成功回执。Maker 无新增 pass。OC Owner 购买取得 `PASS-00108`；NFT Holder 暂停新增购买（`REQ-00109`），Market Buyer 不能买，OC Owner 保留原 pass，在 V1 Starfarer 附加并应用 Teal Gear（`REQ-00110`、`REQ-00111`），刷新读回。发布者恢复后可再买。参照目标 02/09/10 和原件 B/C/E。 [PNG 1440](rerun-integrated-2026-11-09-screens/19-pack-material-1440.png) · [PNG 390](rerun-integrated-2026-11-09-screens/20-pack-material-390.png) · [最终签名 390](rerun-integrated-2026-11-09-screens/21-pack-sign-390.png) · [暂停保留凭证 1440](rerun-integrated-2026-11-09-screens/22-pack-held-pass-paused-1440.png) · [实际使用 390](rerun-integrated-2026-11-09-screens/23-pack-style-applied-390.png)
- **同名隔离、陈旧请求。** 在另一流程中发布 TINY V2（Certified only，`REQ-00113`）和同名 V2 Product `PRODUCT-00115`，V1 和 V2 各只显示自己的 Product。Maker 预备认证 `REQ-00116` 后，OC Owner 暂停 V2 Product。Maker 返回原请求，页面显示对象版本变化，确认旧请求进入失败，无回执。此时有 `Review updated quote`，无原样重试；点击归档旧请求，回到已暂停 Product。控制者恢复后新建认证 `REQ-00119` 并完成。OC Owner 新建 V2 Soul `SOUL-00121`，Gear 拒 V1 Item；从携带 V1 Pack ID 的衣柜深链进入也无对应 Pack 及附加入口。参照目标 08、原件 B/C。 [陈旧请求恢复 390](rerun-integrated-2026-11-09-screens/24-stale-request-recovery-390.png) · [V2 隔离 1440](rerun-integrated-2026-11-09-screens/25-v2-item-excluded-1440.png)
- **同钱包例外与焦点。** Maker Creator 在另一干净会话上传并发布自己的 External Item `PRODUCT-00102`，同钱包成功确认 Open（`REQ-00103`），符合控制者兼任口径。390 下键盘 Enter 打开审核弹窗，Escape 后焦点回原按钮。使用 79 字符名称（含连续 `GEARADMISSION`）复查标题裁切。 [同钱包和长标题 390](rerun-integrated-2026-11-09-screens/28-same-wallet-open-long-title-390.png)

## 可复现问题与验收标准

| 编号 | 实际缺口 | 验收标准 |
| --- | --- | --- |
| **I06-01 · 阻断首步入口** | 在新会话的 06 队列步骤点「打开此步的 H5 入口」，进入同一 Item Studio 却没有待审对象。该链接缺 `journey=06-reviewer`，与「打开 H5 起点」的状态不同。 [390 空队列](rerun-integrated-2026-11-09-screens/26-step-entry-empty-390.png) | 两个首次入口都能到有明确审核对象的 V1 队列，或首步只显示正确的启动入口。已有账本继续使用原 Product ID。 |
| **I06-02 · 阻断非默认持有人的自动交接** | 目录的撤销步骤交接到 07 后固定显示 OC Owner，入口固定为 `#/so/wardrobe/SOUL-DEMO-TINY`。本轮合法收件人为 Market Buyer，其实际衣柜为 `SOUL-00105`。固定入口不是刚使用的对象，必须按实际回执返回。 [390 固定交接](rerun-integrated-2026-11-09-screens/27-wearer-handoff-default-390.png) | 对不同收件钱包和兼容 Soul，交接页以实际 Item 持有人和原 Soul 为准。没有运行时对象时，清楚标出样例入口并引导从自己的 Item 或 Soul 继续。 |
| **I06-03 · 重要** | 最终签名范围仍有两个缺口。Pack 最终页有 ID 和版本，Gear 留在上一步素材页；Product 暂停最终页有对象和 revision，缺少暂停时保留旧层、停止新装和恢复条件。与目标 09、04 对照。 | 待签 Pack 按 release 显示受影响的所有 Part；Product 暂停与永久撤销分别在最终按钮前展示各自后果。1440/390/320 可读到作用域与确认动作。 |
| **I06-04 · 一般** | 目标 01/12 的 Product 与 Pack 并列待审区尚未体现在当前 Item Studio。当前卡没有显示对象 ID 和作者，390 队列位于作者表单下方，Pack 需另走 Pack Studio。03b 的后续交接只在目录文字里明确，实际 Open 样例详情仍有静态 `awaiting TINY V1 admission` 描述。 | Maker Creator 进入指定 V1 即可定位待审对象与作者。Open 读回文字与实际状态一致，并明确 Product 控制钱包是下一位操作人。 |
| **I06-05 · 一般** | 旧 Product 请求可用 `Review updated quote` 恢复，原样重试已修复。发现旧版后首个 `Approve and continue` 仍启用，点击后才失败；失败页重复显示对象变化的提示。Pack 拒签后详情仍叫 `Review Pack admission` 并进入旧请求，未知状态的 `Retry same request` 无状态变化。Pack 审核成功还提供 `My Pack access`。 | 已知陈旧时直接提供刷新复核；合并重复提示。拒签详情明确恢复同一请求；未知突出查询原签名；审核结果指向已准入 Pack 或队列。 |
| **I06-06 · 一般** | 390 长 Product 名的标题区域可用 362 px，内容宽 940 px，肉眼可见被裁；文档宽仍为 390。320 的旧 loadout 弹窗可视高 741 px，内容高 1322 px，撤销原因在底部，Gear 的 Changed 徽标折成三行。与目标 11 对照，当前必须滚动才看到阻断原因。 | 长名折行、标识可辨、无裁切。320 首屏展示撤销拦截摘要，徽标完整，滚动可到返回与禁用提交。 |

入口断点均有上述本地绕行路径，实际的 Product、Pack、暂停、撤销和卸下链路没有阻断。没有执行链上操作、真实钱包扩展或真实设备触控。跨持有人本轮验证为独立发行到不同钱包、持有人读回和非持有人的衣柜门禁。撤销后的二次市场转手沿用第三轮证据。
