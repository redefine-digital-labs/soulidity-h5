# 角色 15 · 获邀追加记忆的人

当前 Soul 持有人 Maker Creator 给 Market Buyer 授予 `Append Memory`。Market Buyer 向同一个 TINY Wayfinder 写入一条记忆，在自己的钱包确认并取得回执。Maker Creator 切回自己的钱包后，能展开新增的 `Memory 1` 并读回正文。该角色由持有人授权进入旅程，当前 H5 没有独立的 Living Content 授权者角色。

**真实入口** · [公开 H5 · Wayfinder Access](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/so/soul/SOUL-WAYFINDER/access) · [本地发布版 · Wayfinder Access](http://127.0.0.1:8805/#/so/soul/SOUL-WAYFINDER/access) · [同一 Soul 的 Memory](http://127.0.0.1:8805/#/so/soul/SOUL-WAYFINDER/memory)

2026-11-09 使用独立 Chrome 浏览器上下文跑 v1.4.0（`d92cd1b`）。公开入口对未登录请求返回 401，浏览器验证使用本地发布目录 `outputs/round-2-v1.4.0/dist`。首页和 `app.js` 均返回 HTTP 200，响应文件 SHA-256 为 `d38d0d0370ec5e7774ccb7a6d3564b070b3d8b0f85256e7e734894f263d3582e`。授权、确认和余额均为同一浏览器账本内的演示行为。手机验证使用 Chrome 的 iPhone 13 模拟，关键页 CSS 视口为 390 × 664。 [验证日志](verification.json)

## 开始状态与权限

打开 Access，检查页首钱包、`Current owner` 和 Soul ID。新浏览器账本默认连接 Maker Creator，`SOUL-WAYFINDER` 由该钱包持有，已有一条 `Founding memory`，`Current grants` 为空，Memory 没有付费读取报价。两个钱包的初始余额各为 100.00 demo USDC。页面上的 12.00 demo USDC 是 Soul 挂牌价，本次授权与追加可直接在挂牌状态完成。

| 在同一 Soul 上的身份 | 发放或撤销授权 | 读取 Memory 历史 | 追加新记忆 |
| --- | --- | --- | --- |
| 当前持有人 Maker Creator | 可 | 可 | 可 |
| Market Buyer · 仅获 `Append Memory` | 无 | 无，连自己刚提交的正文也不能从 Memory 读回 | 可 |
| Market Buyer · 独立对照，仅获 `Memory` | 无 | 可，实测打开 `Founding memory` | 无 |
| Market Buyer · 无授权，或追加授权已撤销、到期 | 无 | 主线始终受限。若另有有效的 `Memory` 授权，则按该项判断 | 无 |

成功授权与撤销各从 Maker Creator 扣 0.02 demo USDC。成功追加从 Market Buyer 扣 0.02 demo USDC。授权本身没有向受邀钱包收取访问价，追加费也没有给持有人增加收入。仅获读取授权的对照钱包直接读到历史，余额保持 100.00。Access 上的 `Paid reading` 是另一项设置，只提供读取类目。

## 逐屏操作

从 [P01](#p01) 开始，跟随每屏的按钮去向。P01、P06、P07 沿用已实测画面。其他 P 图用同版 H5 的导航、素材和控件渲染，在临时页面补充范围核对、交接或权限提示。原手册 J33 的 Grants 对应这里的 Access，J32B 对应同一 Soul 的 Memory；界面结构可对照原手册的 `so05-grants.png` 和 `so07-memory-expanded.png`。

### P01

**持有人 · 配置追加权限（沿用）**

![P01 持有人 Access 表单，Market Buyer 地址已填入，只勾选 Append Memory](prototypes/p01-owner-access.png)

点击 `Use Market Buyer address`，用完整接收地址 `0x` 后跟 32 组 `d4`。只勾选 `Append Memory`，保持 `Memory` 未选，`Expiry` 留空。点 **Authorize** → [P02](#p02)。此时只创建请求，授权尚未生效。钱包或地址不对就留在 P01 修正。若看不到 `Grant access` 表单，从右上钱包菜单切回持有人再打开 Access。

### P02

**持有人 · 核对对象、范围与费用（目标）**

![P02 授权确认，显示 Soul ID、持有人、完整接收地址、读写范围、有效期和费用](prototypes/p02-grant-review.png)

确认目标为 `SOUL-WAYFINDER`，接收者为 Market Buyer，范围为允许追加且未授予读取，无到期时间，费用为 0.02 demo USDC。**Approve and continue** → [P03](#p03)。**Cancel review** 保留请求。回 [P01](#p01) 前，若需改接收者或范围，在原请求停止重试再建立新请求。H5 的确认页已有目标名称、钱包和费用，图中补了 Soul ID、地址、范围和到期。

### P03

**持有人 → 受邀人 · 用授权回执完成交接（目标）**

![P03 授权成功回执，显示 Market Buyer、允许追加、读取受限及 Copy Memory link](prototypes/p03-grant-receipt-and-handoff.png)

实测成功请求为 `REQ-00101`。**Return to original page** 回 [P01 的 Access 页面](#p01)，在 `Current grants` 看到 [Market Buyer · append-memory · No expiry](screens/02-owner-grant-active.png)。目标稿的 **Copy Memory link** 复制同一 Soul 的 Memory 路由，当前画面保留；受邀人用获授地址打开该路由进入 [P04](#p04)。实测用右上角切换至 **Market Buyer**，在同一 Soul 点 **Memory**，保持同一个浏览器账本。当前 H5 需手动共享路由和切换演示钱包，复制入口为交互建议。授权没有显示在列表里时，先用 Maker Creator 的 `Saved requests` 找回该请求，再交接。

### P04

**受邀人 · 写新记忆并独立检查读取权限（目标）**

![P04 Market Buyer 的 Memory，明确显示允许追加、读取受限、写入费用和编辑框](prototypes/p04-buyer-compose.png)

先在买家的 Access 核对 `Memory · Restricted`，再点 **Memory**。实测 Access 的受邀者视图只列读取项，判断能否追加须看 Memory 是否出现编辑器。填写 `New memory`。本次正文为 `Wayfinder log: the east relay is back online. Follow the amber beacons to Dock 7.` 点 **Append memory** → [P05](#p05)。空白时按钮禁用。编辑器消失就核对钱包及授权有效期，并按 [P08](#p08) 恢复。 [手机实测](screens/03-buyer-mobile-append-only.png)

### P05

**受邀人 · 确认向同一 Soul 写入正文（目标）**

![P05 追加确认，显示 Market Buyer、SOUL-WAYFINDER、待写正文和 0.02 demo USDC](prototypes/p05-append-review.png)

核对 Market Buyer、`SOUL-WAYFINDER`、正文和 0.02 demo USDC。**Approve and continue** → [P06](#p06)。当前 H5 确认页已有费用和目标名称，目标图补上确切的 Soul ID、当前权限和提交正文。**Cancel review** 保留原请求，可原样恢复；要改正文，先停止原请求再回 [P04](#p04) 重填。未知结果在当前请求查询，撤销或到期导致失败时按 [P08](#p08) 处理。

### P06

**受邀人 · 确认回执与签名钱包（沿用）**

![P06 Append memory Success，显示 Market Buyer、同一 Soul ID、确认阶段和回执](prototypes/p06-append-receipt.png)

看到 **Append memory · Success** 与 **1 of 1 confirmed**。展开 **Review phases and receipts** 看到 `REQ-00103/1/1` 和 0.02 demo USDC。**Return to original page** 回 [P04 的 Memory 页面](#p04)，显示空白编辑器，历史读取仍受限。右上钱包切至 Maker Creator，展开 **Memory 1** → [P07](#p07)。找不到回执时用 Market Buyer 在 `Saved requests` 查询 `REQ-00103`。

### P07

**持有人 · 读回同一 Soul 的新记忆（沿用）**

![P07 Maker Creator 在 SOUL-WAYFINDER 的 Memory 展开创始记忆和新增正文](prototypes/p07-owner-readback.png)

点 **Memory 1** 展开正文，与 P04 输入逐字比对。列表从一条变成两条，创始记忆内容与原来一致。刷新后重新展开，仍能读到。提交者在 P06 的回执上核对，H5 历史项本身只显示 `Memory 1` 和正文。若只见创始记忆，先核对 Soul ID 和当前钱包，再回 [P06](#p06) 查原请求。继续做撤权验收时，保持 Maker Creator，点 **Access** → [当前授权列表](screens/02-owner-grant-active.png)，点 **Revoke all** 并确认，再切 Market Buyer 回 Memory → [P08](#p08)。

### P08

**受邀人 · 权限失效后的 Memory（目标）**

![P08 Market Buyer 的 Memory，明确显示追加权限失效，读取受限，建议检查已保存请求](prototypes/p08-append-blocked.png)

现状为编辑器和 **Append memory** 消失。目标稿把原因和恢复路径写在 Memory 面板。**Saved requests** 打开当前钱包的请求列表；打开撤权前的请求，恢复后尝试确认，会进入 [实测失败页](screens/08-buyer-stale-request-rejected.png)。该页 **Return to original page** 回 P08。需要继续写时，请当前持有人从 [P01](#p01) 重新授权，受邀钱包再打开 Memory。

## 验收与恢复

| 场景 | 实测结果 |
| --- | --- |
| 授权确认和最小范围 | `REQ-00101` 确认后只新增 Market Buyer 的 `append-memory` 授权。Maker Creator 余额 99.98，Market Buyer 仍为 100.00。买家的 Access 显示 Memory 受限，Memory 页编辑器可用。 |
| 确认追加和回读 | 签名前历史为 1 条。Market Buyer 确认 `REQ-00103` 后新增 `MEMORY-00104`，余额 99.98。持有人读到新增内容，刷新后仍是 2 条。 |
| 撤销和旧请求 | 持有人确认 `REQ-00106` 后授权行移除，余额 99.96。买家页面没有写入控件。撤销前准备的 `REQ-00105` 在正确钱包下恢复并尝试确认，显示 `The append-memory grant has expired or changed.`，确认数为 0，无回执或额外扣款。持有人回到 Memory 仍能读两条。 |
| 到期和旧请求 | 独立场景使用 Playwright 固定时钟，以 Moscow 本地时间设置 18:05 到期，18:06 提交此前准备的请求时被拦截。刷新后编辑器消失，持有人 Access 仍列到期时间和授权行。该场景的创始记忆保留，买家余额 100.00。 |
| 已签但结果未知 | 另一隔离场景选 `Sign · result unknown` 后刷新。以 Market Buyer 点 `Query original transaction`，原请求和签名引用 `REQ-00103/1/1` 读回一张回执。刷新后仍只追加一次、扣一次。 |
| 用错钱包或请求取消 | 持有人打开买家准备的请求时，只见切回准备钱包的提示，确认不可用。取消确认后，在原钱包的 `Saved requests` 找同一个请求，点 `Resume original request`。若要更换范围或正文，先结束旧请求再建新的。 |

到期用例证明在写入确认时会重新核验权限。历史保留的完整回读来自实际写入后撤销的主线。此旅程的结论适用于 v1.4.0 的浏览器模拟。

| 实证截图 | 可核对的状态 |
| --- | --- |
| [E01 持有人授权表单](screens/01-owner-grant-form.png) | 当前持有人、地址、只勾 `Append Memory` |
| [E02 生效的授权行](screens/02-owner-grant-active.png) | Market Buyer、追加范围、无到期及撤销入口 |
| [E03 买家手机端](screens/03-buyer-mobile-append-only.png) | 历史锁定和可用编辑器同时出现 |
| [E04 买家追加确认](screens/04-buyer-append-review.png) | 确认钱包、目标和费用 |
| [E05 买家成功回执](screens/05-buyer-append-receipt.png) | 同一 Soul、1/1 已确认、原回执 |
| [E06 持有人读回](screens/06-owner-memory-readback.png) | 创始记录和 Memory 1 正文 |
| [E07 撤权后买家 Memory](screens/07-buyer-memory-after-revoke.png) | 读取提示仍在，写入编辑器消失 |
| [E08 撤权前准备的请求被拦截](screens/08-buyer-stale-request-rejected.png) | 权限变更错误和 0/1 确认 |
