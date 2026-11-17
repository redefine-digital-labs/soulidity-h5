# 16 · 获权或付费的内容读者

**目标**　Market Buyer 从 TINY Wayfinder 的受限内容页确认当前钱包能读什么。付费路线购买 **Soul Character** 的 24 小时阅读权，回到同一页打开正文并下载 `soul.md`。持有人直接授权路线单独授予 **Memory**，读者在原 Memory 页展开 `Founding memory`。两项权限分别生效、撤销和验收。

[发布 H5 入口](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/so/soul/SOUL-WAYFINDER/character) · [本地实走入口](http://127.0.0.1:8806/#/so/soul/SOUL-WAYFINDER/character) · [目标交互逐屏](#目标交互逐屏)

## 开始状态和角色交接

| 身份 | 本轮职责 |
| --- | --- |
| **Market Buyer** · `0xd4d4…d4d4` | 普通读者。连接后从 `Soul Character` 看锁定状态和报价。签名及查原请求都用这个钱包。开始余额 100.00 demo USDC，钱包中有 0 个 Soul、0 个可用 Pack release。 |
| **Maker Creator** · `0xcaca…caca` | Wayfinder 当前持有人。用同一个浏览器切换到该钱包，在 `Access` 设置报价、签发单项授权和撤销。每次签完切回 Market Buyer，并在相同 Soul 页复验。 |
| **NFT Holder** | 对照钱包。用来验证读权和请求记录只对相应钱包开放。 |

本地发布包为 H5 v1.4.0（`d92cd1b`）。用 Playwright 驱动 Chrome，在新隔离浏览器会话实走；根文档和 `app.js` 均返回 HTTP 200。实际响应的 SHA-256 为 `d38d0d0370ec5e7774ccb7a6d3564b070b3d8b0f85256e7e734894f263d3582e`。公开链接在未登录的检查中返回 401，以下实测使用本地同版构建和浏览器模拟账本。时间采用莫斯科时区（MSK）。

在角色工作树运行以下命令可以复现本地入口。

```sh
python3 -m http.server 8806 --bind 127.0.0.1 --directory outputs/round-2-v1.4.0/dist
```

干净会话打开入口时默认显示 Maker Creator。先切 Market Buyer，确认 `Soul Character` 锁定且没有报价。准备报价时切回 Maker Creator → `Access → Paid reading`，`Content kind` 选 `Soul Character`，填写 **2.00 demo USDC、24 小时**，点 `Save pricing → Approve and continue`。配置请求为 `REQ-00101`，持有人承担 0.02 demo USDC 的模拟配置费。回到 Access 后切 **Market Buyer**，再点 `Soul Character`。以下主线从此开始。

## v1.4.0 实走

### A · 付费读 Soul Character

| 步骤 | 当屏动作 | 下一屏与账本变化 |
| --- | --- | --- |
| A1 · 受限入口 | 保持 **Market Buyer**，在 `SOUL-WAYFINDER → Soul Character` 点 **Buy reading access · 2.00 demo USDC**。 | 正文及下载按钮隐藏，进入阅读报价弹窗。页头的 `Buy Soul` 对应另一个 12.00 demo USDC 的挂牌。 [E01 受限页](screens/e01-character-offer.png) |
| A2 · 核价 | 在 **Review paid reading access** 核对 TINY Wayfinder、**Soul Character**、**2.00 demo USDC**、其中协议费 **0.05**，以及 **24 hours**。点 `Prepare access request`。 | 生成 `REQ-00102`，仍为 0/1 确认、零收据。实测 `Cancel` 关闭报价后账本一致；再打开报价可继续。 [E02 报价](screens/e02-paid-quote.png) |
| A3 · 钱包签名 | 最终钱包页显示 `REQ-00102 · Market Buyer`、TINY Wayfinder、支付额和分账。先试 `Cancel review`，再用 `Resume original request` 选择 `Decline signature`。再次恢复同一请求，选 **Sign · result unknown**，点 `Approve and continue`。 | 取消与拒签都留在原请求，余额仍为 100.00。签名结果未知时显示 `REQ-00102/1/1`，读权仍未生效。最终签名页缺少内容项和时长。 [E03 签名前](screens/e03-wallet-review.png) · [E04 结果未知](screens/e04-result-unknown.png) |
| A4 · 查原请求 | 回原内容页再次打开报价并准备，验证仍回到 `REQ-00102`。切 **NFT Holder** 后刷新原请求页，再打开 `Saved requests`。切回 **Market Buyer**，从 **Saved requests → Purchase content access** 打开原 ID，点 **Query original transaction**。 | NFT Holder 的列表没有该请求，直达只显示切回准备钱包的提示。原买家查询后显示 1/1 确认，收据沿用签名引用 `REQ-00102/1/1`。刷新并从 Saved requests 重开回执，快照一致。 [E04 原签名引用](screens/e04-result-unknown.png) · [E05 收据](screens/e05-purchase-receipt.png) |
| A5 · 使用结果 | 在回执点 **Return to original page**，回到 `#/so/soul/SOUL-WAYFINDER/character`。阅读 Wayfinder 的 Identity、Core Truths 等正文，点 **Download soul.md**。同屏的主按钮 `View Soul` 指向 Soul 概览，返回内容用 `Return to original page`。 | 浏览器实际下载 843 字节，文件与页面正文和账本原文一致。窄屏 **390 × 844** 下打开同一内容，向下滚动后再次下载，文件字节一致。 [E06 窄屏阅读](screens/e06-mobile-character.png) |

购买完成后点 `Access`，只有 Soul Character 显示 `Granted`，Memory、Skills、Sprite、Audio 均为 `Restricted`。分别进入 Memory、Skills、Sprite，仍显示受限提示。到 `My Souls → Souls` 读到 0 个持有 Soul，到 `Pack access` 读到 0 个可用 Pack release。

| 核对项 | 确认前或结果未知 | 查原请求后 |
| --- | --- | --- |
| 买家余额 | 100.00 demo USDC | **98.00 demo USDC** |
| 分账 | 持有人待提收益和协议入账均为 0.00 | Maker Creator 待提收益 **+1.95**，协议 **+0.05 demo USDC** |
| 同笔请求 | `REQ-00102` 仅一条，0 收据，已签引用 `REQ-00102/1/1` | 原 ID 同一引用，1 收据、1 条买家活动、1 次扣款 |
| 交付 | 0 条读权 | `GRANT-00103`，Market Buyer 地址，范围 `character`，于 **2026-11-10 19:17:33 MSK** 到期 |
| 资产 | Wayfinder 由 Maker Creator 持有，持有期 0，挂牌 12.00 | 持有者、持有期和挂牌读回原值。买家 Soul 和 Pack 均为 0。 |

### B · 持有人单独授权 Memory

1. 同一浏览器切到 **Maker Creator**，在 **TINY Wayfinder → Access → Grant access** 点 `Use Market Buyer address`，只勾 **Memory**，保留 Expiry 空白。点 **Authorize → Approve and continue**。原表单见 [P07](#p07)。
2. `REQ-00104` 确认后回到 Access。`Current grants` 有两条分别归同一地址的记录。付费 `character` 有到期时间，直接授予的 `memory` 为 `No expiry`。后者为 `GRANT-00105`，0.02 demo USDC 模拟操作费由 Maker Creator 支付，Market Buyer 余额仍为 **98.00**。 [E08 持有人授权列表](screens/e08-holder-grants.png)
3. 切回 **Market Buyer**，点 **Memory → Founding memory**，读取 Emerald Matrix 路线的起始记忆。此页提供展开和收起正文；买家界面上没有 Memory 下载按钮或追加编辑入口。 [E07 Memory 已可读](screens/e07-memory-after-grant.png)
4. 切 **Maker Creator**，在 Memory 那条记录上点 `Revoke all` 并签 `REQ-00106`。切回读者，Memory 重新锁定，付费 Character 仍可读。随后持有人在 Character 那条记录点 `Revoke purchaser access` 并签 `REQ-00107`，读者的 Character 也锁定，原报价重新显示。买家余额仍为 98.00，原收据仍只有一条。

### C · 权限与恢复验收

| 情况 | 实测结果和恢复动作 |
| --- | --- |
| 换钱包 | 在已解锁的 Character 页切 **NFT Holder**，正文和下载消失。切回 **Market Buyer**，有效期内恢复。原请求页也按钱包隔离。 |
| 到期 | 用浏览器时钟在到期前 1 秒打开 Character，仍可读。推进到过期后 1 秒，**停留在原页的正文和下载按钮仍可见**。刷新后锁定并显示仍可用的报价。目标 [P08](#p08) 要求到期时立即更新页面，在读取和下载前重查权限。 |
| 签后未知 | 买家从同一内容重进仍命中原请求。从 `Saved requests` 打开原 ID，使用 `Query original transaction` 回读。验收以同一签名引用、1 张收据、1 条活动、余额只减 2.00 为准。 |
| 报价变化 | 撤销后另备 `REQ-00108`，持有人把 2.00／24 小时改为 3.00／12 小时。旧请求在确认时显示 `The access quote changed.`，收据为 0，余额仍 98.00。直接回内容重开新报价仍会进入旧请求。实测先点 `Stop retrying request → Confirm stop retrying` 归档旧请求，再从原页重审，得到新 ID `REQ-00110`，金额和时长均更新，新请求保留待审。 |
| 下载后撤销 | 撤销后重读页面时隐藏正文和下载，已保存的文件由读者本地持有。到期和撤销的验证对象是 H5 页面权限与模拟账本。 |

## 目标交互逐屏

目标图沿用 H5 的 Wayfinder 原图、详情页、页签、原按钮样式、钱包页和回执骨架。P07 是原界面实测截图。其余图在临时浏览器 DOM 中补字段、状态和按钮文案，表示建议交互。图下的链接可沿主线或恢复分支逐屏跳转。持有人授权和定价对照 v3 手册 J33、J34 及原 `so05-grants.png`；报价撤销提示及原请求回查参照原站 `paid-access-controls.tsx`、`soul-access-recovery.tsx`。费用采用本轮 H5 模拟报价。 [J33 原界面](../../role-images/J33.jpg) · [H5 来源](../../../SOURCES.md)

**主线**　[P01 受限内容](#p01) → [P02 报价](#p02) → [P03 签名](#p03) → [P05 回执](#p05) → [P06 阅读与下载](#p06)

**分支**　[P04 签后查回](#p04) · [P07 直接授权](#p07) · [P08 到期](#p08)

<a name="p01" id="p01"></a>

### P01 · 受限内容与阅读报价

![P01 Market Buyer 在原 Soul Character 页看到锁定状态、24 小时与阅读报价按钮](prototypes/p01-locked-character-offer.png)

- 点 **Review reading access** → [P02 报价](#p02)。当前钱包、受限内容和有效期从同一区域核对。
- 已有未结请求时，优先显示 **Open saved request**，待签回 [P03](#p03)，已签待查回 [P04](#p04)。无报价时保留锁定状态和 Access 页签。获直接授权的读者由持有人完成 [P07](#p07) 后回指定内容。

<a name="p02" id="p02"></a>

### P02 · 确认买的内容、时长和总价

![P02 原报价弹窗补充精确 Soul ID、买家钱包、确认起算与撤销条款](prototypes/p02-review-reading-quote.png)

- **Prepare access request** → [P03 钱包签名](#p03)。应保留同一 Soul ID、内容项、确认起算的 24 小时和 2.00 demo USDC 总价。
- **Cancel** 或关闭弹窗 → [P01](#p01)，当前钱包和账本保持原值。报价已变更时回 P01 取当前报价，再打开 P02。

<a name="p03" id="p03"></a>

### P03 · 钱包签名前复核

![P03 最终签名页列出同一 Soul ID、内容项、时长、总额和分账](prototypes/p03-wallet-signature.png)

- **Approve and continue** → [P05 回执](#p05)。已签结果未知 → [P04 查原交易](#p04)。
- **Cancel review** 或拒签保留原 ID 与零收据，之后通过 **Resume original request** 回 P03。报价变更且已确认失败时，提供 **Archive failed request & review new offer**，归档旧请求后回 [P02](#p02) 重审。

<a name="p04" id="p04"></a>

### P04 · 已签结果未知，查询原交易

![P04 已签未回读的原请求只突出查询动作和返回原内容](prototypes/p04-recover-original-request.png)

- **Query original transaction** 查询屏上的原签名引用。读回已确认 → [P05](#p05)；仍未知 → 留在 P04 保留引用和查询入口。
- **Back to Soul Character** → [P01](#p01)，原内容页仍可回同一请求。钱包不符时显示切回准备钱包的提示，切回 **Market Buyer** 再从 **Saved requests** 打开原 ID。

<a name="p05" id="p05"></a>

### P05 · 付费回执直接打开同一内容

![P05 收据列出已解锁内容、付款钱包、到期时间和 Read Soul Character 主按钮](prototypes/p05-receipt-to-content.png)

- **Read Soul Character** → [P06](#p06)，准确进入 `SOUL-WAYFINDER/character`。回执包含阅读范围、已付金额、到期时间与原收据。
- 到达内容时重新校验当前钱包和授权。仍有效则显示正文，过期或撤销走 [P08](#p08)，切错钱包走 [P01](#p01) 的锁定状态。**Review phases and receipts** 在本屏展开原凭据。

<a name="p06" id="p06"></a>

### P06 · 阅读正文并下载

![P06 原 Soul Character 页展示有效期、正文、下载和回执入口](prototypes/p06-read-and-download.png)

- **Download soul.md** → 浏览器保存文件，页面留在 P06。下载遇到临时错误时保留正文并可重试；权利已失效时切到 [P08](#p08)。**View access receipt** → [P05](#p05)。
- 切 **Memory** 仍按 Memory 自己的权限判断。获单独授权时在原 Memory 页展开 `Founding memory`，如 [E07](screens/e07-memory-after-grant.png)。

<a name="p07" id="p07"></a>

### P07 · 持有人直接授予 Memory · 沿用原表单

![P07 Maker Creator 在 Access 中填 Market Buyer 地址并只选 Memory](prototypes/p07-holder-grants-memory.png)

- **Use Market Buyer address** 在本屏填入地址。只勾 **Memory** 后点 **Authorize** → 原钱包审核，签完回 Access 的 [Current grants](screens/e08-holder-grants.png)。
- 交回 **Market Buyer**，点 **Memory** → [E07 Founding memory](screens/e07-memory-after-grant.png)。签名取消或拒签时，从持有人钱包的 Saved requests 恢复原授权请求；读者页继续显示该项受限。

<a name="p08" id="p08"></a>

### P08 · 到期或撤销后回到受限内容

![P08 原内容页显示阅读权到期、新报价和原回执入口](prototypes/p08-expired-access.png)

- 到期或撤销后正文与下载退回受限状态。区分 `expired` 和 `revoked`，并按当前可用报价显示下一步。
- **Review new offer** → [P02](#p02)；报价撤下时留在受限状态。**View original receipt** → [P05](#p05) 的历史回执，仍可核对原付款。历史回执中读内容的按钮按当前权限更新。

## 窄屏验收

390 × 844 的 Chrome 视口内页面宽度为 390 px。Soul Character 页签与正文可读，滚动到文末可以点下载。实测文件名 `soul.md`，843 字节，SHA-256 为 `ab11f5912af5c3eea91c8520180e237a8a2e0ac20a2870e8af0967ed00523716`。

![E06 实测窄屏的 Wayfinder Soul Character 正文](screens/e06-mobile-character.png)
