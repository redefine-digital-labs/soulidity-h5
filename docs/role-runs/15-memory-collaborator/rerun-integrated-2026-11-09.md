# 角色 15 · 获邀追加记忆的人 · 汇总候选复跑

2026-11-09（Europe/Moscow）。在冻结候选 `e272e25c77d5982c87e3b03c18e0b6afb172f670` 上，Maker Creator 为同一 Soul 授予追加，Market Buyer 提交一条记忆，Maker Creator 读回正文。1440、390、320 CSS px 均跑通主线和撤销。角色 15 的实际流程无阻断。目标图仍有几处交接和状态提示缺口，见下表。

[原角色入口](http://127.0.0.1:8759/journeys/index.html#15-memory-collaborator) · [本次固定副本入口](http://127.0.0.1:8815/journeys/index.html#15-memory-collaborator) · [旧版旅程与 P01–P08](journey.md)

## 冻结与运行

8759 首次检查两文件均 HTTP 200，指纹均匹配。点击角色页的「打开 H5 起点」进入 `/?journey=15-memory-collaborator#/so/soul/SOUL-WAYFINDER/access`，初始化后地址栏去掉 `journey` 参数。开始复跑时 8759 的入口 HTML 指纹已变为 `4ac01a86cf7a8f0c070330648b143e97ad948037fd777b2b447598caf8d0ca08`。同目录的 `preview-final/app.js` 也与指定应用指纹不同。本报告的操作实证在 8815 上由协调目录内只读的 `preview-reviewed-e272e25-frozen` 提供；浏览器每次从同一个角色锚点实际点入口，并核对收到的两个响应。

| 文件 | HTTP | SHA-256 |
| --- | --- | --- |
| `app.js` | 200 | `5bbd450ddd3c977b6ca2c5f067bf6ee0f89761112d4d7368f0c985441151b687` |
| `journeys/index.html` | 200 | `2d5c76e952445f9014d5066ed06f11e0513243f8f2f78d88c6a7820ae16683fb` |
| `theme.css` | 200 | `5d6a3eff0f99c62d626590ca358fa11565839be574debbec1ef57f0969427ff3` |
| `journeys/catalog.json` | 200 | `a2b53b5c21039ae7962ce8c3b611cb617201ec029f077b95e8a6026a435e7a9e` |

Chrome 的 1440×1000、390×844、320×700 三个浏览器上下文分别从空账本启动。390 和 320 使用移动触控模拟。角色页、Access、Memory、请求确认、回执和撤权失败页都能操作，检查时页面滚动宽度等于视口宽度；窄屏页签条可横向滚动。各窗口的钱包、授权和回执是浏览器内的模拟状态。八张候选目标图均 HTTP 200，逐张与本角色原 PNG 字节一致。 [实际角色入口](screens/rerun-2026-11-09/1440-00-role-entry.png)

## 从入口到使用结果

1. **Maker Creator 授予追加。** `SOUL-WAYFINDER` 初始由 Maker Creator 持有，处于挂牌状态，已有 `Founding memory`，无授权、无付费 Memory 读取报价。Access 点 **Use Market Buyer address**，只勾 **Append Memory**，留空有效期。**Authorize** 建立 `REQ-00101`；签名前账本无授权。**Approve and continue** 确认后，授权列表出现 `Market Buyer · append-memory · No expiry`。持有人余额 100.00 → 99.98，买家仍为 100.00。 [授权表单](screens/rerun-2026-11-09/1440-01-owner-grant-form.png) · [授权确认](screens/rerun-2026-11-09/1440-02a-grant-review.png) · [授权回执](screens/rerun-2026-11-09/1440-02b-grant-receipt.png)
2. **在同一账本切 Market Buyer。** 授权回执的 **Open Memory** 打开原 Soul，仍使用 Maker Creator；也可 **Return to original page** 回 Access。切换 Market Buyer 后，Access 同时显示 `Append Memory · Granted` 和 `Memory · Restricted`。Memory 可以填 `New memory`，创始正文不可见。编辑器清楚提示追加可用与读取需另授权，留空时提交禁用。 [受邀者权限](screens/rerun-2026-11-09/1440-02c-buyer-access.png) · [390 编辑页](screens/rerun-2026-11-09/390-03-buyer-compose.png) · [320 编辑页](screens/rerun-2026-11-09/320-03-buyer-compose.png)
3. **Market Buyer 追加并确认。** 填写 `Wayfinder field log: the west gate reopened after the storm. Meet at Beacon 15.`。点 **Append memory**，确认页显示 `SOUL-WAYFINDER`、原文和 0.02 demo USDC。确认前只有一条记忆；批准后 `REQ-00103/1/1` 成功，新增 `MEMORY-00104`。只扣买家 0.02，持有人收入没有增加。回执的 **Open Memory** 仍用 Market Buyer，历史保持锁定，新增正文不会在该钱包的 Memory 历史中展开。 [追加确认](screens/rerun-2026-11-09/1440-04-buyer-append-review.png) · [追加回执](screens/rerun-2026-11-09/1440-05-buyer-append-receipt.png)
4. **切回 Maker Creator 读回。** 展开 **Memory 1**，逐字读回上述正文；刷新后重新展开，仍有两条，创始记录内容与写入前一致。新增内容写进原 Soul，Soul ID、持有人、所有权纪元、12.00 demo USDC 挂牌价和原读取报价均相同；受邀钱包得到的是可撤销的追加授权和自己的提交回执。 [桌面回读](screens/rerun-2026-11-09/1440-06-owner-memory-readback.png) · [390 回读](screens/rerun-2026-11-09/390-06-owner-memory-readback.png)
5. **撤销并复查旧请求。** 先用买家准备第二条 `REQ-00105`，点 **Cancel review**。切持有人时原请求仅允许切回准备钱包；回到原 Soul 的 Access 执行 **Revoke all**，确认 `REQ-00106`。持有人再扣 0.02，余额 99.96。买家回 Memory 后编辑器消失。用买家在 **Saved requests** 恢复 `REQ-00105` 并确认，显示 `The append-memory grant has expired or changed.`，0/1 确认、无回执、无额外扣款。切持有人仍可读回两条原正文。 [撤销后买家画面](screens/rerun-2026-11-09/1440-07-buyer-memory-after-revoke.png) · [旧请求失败](screens/rerun-2026-11-09/1440-08-buyer-stale-request-rejected.png)

## 权限和恢复对照

| 独立用例 | 实际结果 |
| --- | --- |
| 只授予 `Memory` | Market Buyer 的 Access 显示读取已授权、追加受限。打开 Memory 可读创始记录，无追加编辑器，读者余额 100.00。 |
| 到期前写入、到期后确认旧请求 | 新上下文用 Playwright 固定本地时钟，18:00 授权，18:05 到期。买家在 18:00 成功写入一条，再准备第二条。18:06 时第二条确认失败，刷新后写入控件消失，买家仍为 99.98 且失败请求无回执。持有人可读回到期前追加的正文；Access 仍显示该授权行及其到期时间。 |
| 签名后结果未知 | 买家选 **Sign · result unknown**，刷新后在原请求点 **Query original transaction**。同一个请求和原签名引用恢复为一张成功回执，只有一次追加及一次扣款。 |
| 角色 15 自交接，角色 15 → 16 | 在角色查看器点击「获邀协作者」定位 15 的填写步骤，「打开此步的 H5 入口」到原 Memory；点击 16 的读者交接定位其 `owner-grant` 步，到原 Soul 的 Access。两个链接沿用账本和当前钱包。接收钱包需手动切换，读取授权需持有人单独勾选 `Memory`。 |
| 角色 10 → 15 | 从角色 10 的权限步骤点击交接，实际目标是 15 的授权步骤，H5 入口为预置 Wayfinder 的 Access。角色 10 的说明写明 15/16 使用预置 Wayfinder；若在 10 创建了另一 Soul，入口不会传递该 Soul ID，需从其详情手动进 Access。若按连续旅程验收，接续页应打开来源 Soul 的同一个 ID，并由当前实际持有人授权。 |

当前授权者由 Soul 持有人身份决定，没有独立 Living Content 作者或授权者入口。永久性的验证范围是这次成功追加在刷新、撤销和到期后仍由持有人读回；未执行转售或链上交易。

## 逐图对照与验收缺口

对照角色原件和原手册 J33 的 Grants、J32B 的 Memory、J34 的 Paid access。候选保留按地址勾选作用域、历史展开、读取与付费设置的分离。确认层和回执是当前候选的模拟请求页面。

| 已有目标图 | 冻结候选实测 | 尚缺的画面验收 |
| --- | --- | --- |
| [P01](prototypes/p01-owner-access.png) 持有人 Access | 原表单、钱包地址、只勾追加和 `Authorize` 路径均可复现。 | 通过。 |
| [P02](prototypes/p02-grant-review.png) 授权确认 | 能核对持有人钱包、对象 ID、完整地址、有效期、费用，范围显示为 `append-memory`。 | 确认前用用户可读标签区分「允许追加」和「未授予读取」，与 Access 两个独立作用域一致。 |
| [P03](prototypes/p03-grant-receipt-and-handoff.png) 授权回执交接 | 回执可确认 Soul 和 1/1，并能直接 **Open Memory**。收件地址及范围需回 Access 或从签前页确认，成功页没有复制链接。 | 让持有人在成功页核对收件地址、范围和到期，并可复制指向同一 Soul 的 Memory 链接。权限仍按接收钱包判断。 |
| [P04](prototypes/p04-buyer-compose.png) 买家编辑 | 显示追加可用、读取需另授权，手机能填写并进入确认。费用首次出现于下一屏。 | 若以目标图为验收，编辑页在提交入口旁提前展示追加费用，并与签前报价一致。 |
| [P05](prototypes/p05-append-review.png) 买家签前核对 | 对象 ID、Market Buyer、完整 `Memory to append` 及 0.02 demo USDC 已齐全。 | 主确认通过。签前没有目标图的读写权限摘要；其状态可在前一屏核对。 |
| [P06](prototypes/p06-append-receipt.png) 追加回执 | 可展开原回执、费用及确认阶段；候选的 **Open Memory** 实际打开同一 Soul。 | 通过。 |
| [P07](prototypes/p07-owner-readback.png) 持有人读回 | 切回 Maker Creator 展开 `Memory 1`，刷新后仍能读回，新增正文与签前预览一致。 | 通过。 |
| [P08](prototypes/p08-append-blocked.png) 失效 | 编辑器正确消失，Memory 只显示通用读取限制。Access 可查追加受限，旧请求失败页可定位权限已变更。 | 在 Memory 上单独显示追加不可用，告知联系当前持有人重新授权；已有请求通过 **Saved requests** 回原钱包核对。 |
