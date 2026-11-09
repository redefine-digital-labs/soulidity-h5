# 05 · 装备作者 · 第一轮实走

2026-11-09 实测 **v1.3.1**，基线提交 `4709aaa`。使用独立 Chrome 156.0.8078.80 会话，从空白浏览器存储开始，先跑 Base Item，再在同一会话切换钱包跑 External Item。桌面视口为 1440 × 1000，另外用 390 × 844 视口核对外部 Item 详情。页面脚本及本地资源加载均无报错，`npm test` 通过 16 项。

- 原私有 H5 的固定入口需要站点权限，本轮未登录读取返回 HTTP 401。[线上 Item Studio · TINY man V1](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/ac/items/MAKER-TINY/v1)
- 从装备作者 worktree 根目录运行下列命令。所有模拟写入、收据和截图均来自本地 Chrome 会话。[本地 Item Studio · TINY man V1](http://127.0.0.1:8765/#/ac/items/MAKER-TINY/v1) · [本地收件钱包 Components](http://127.0.0.1:8765/#/so/mine/components)
- 本地 `dist/app.js` 的 SHA-256 为 `4cd0f938934419c9ea4d339761c8d7ed5ae94929074b19982d0660660adda6ab`，与 v1.3.1 基线记录一致。[基线记录](../../../qa/conflict-round-3.json)

```sh
python3 -m http.server 8765 --bind 127.0.0.1 --directory dist
```

## 演示钱包

用页头钱包按钮切换。发布、Maker 准入和签发都由当步的钱包发起，收件钱包在 Product 页单独选。

| 钱包 | 用途 |
| --- | --- |
| Maker Creator（`0xcacacaca…cacaca`） | 发布、发行自有样式。为同一 V1 审核外部 Product 的公开准入 |
| OC Owner（`0xa1a1a1a1…a1a1a1`） | 接收 Base Item。上传外部 PNG，发布、发行自己的 External Product |
| Market Buyer（`0xd4d4d4d4…d4d4d4`） | 接收 External Item |

## A · 发布 Maker 自有样式

1. 用 **Maker Creator** 打开固定入口。确认 `Published Maker` 为 `TINY man`，`Maker release` 为 `V1 · Composable`，`Source` 为 `MAKER-TINY · V1`。选择 `Base Item · from published Maker Style`、`Gear` 和 `Phantom Scope B`。把 `Product name` 改成 `R1 Phantom Scope Gear`。
2. 点 `Review Item Product`。核对 `MAKER-TINY · V1`、`Gear`、`PNG styles 1` 和 `Product definition only`。点 `Prepare storage and publication`，在原请求依次对 `Register and store the PNG sources`、`Certify the stored PNG styles`、`Publish Product definition` 点三次 `Approve and continue`。结果为 `Publish Item Product · Success`，`3 of 3 confirmed`。点 `Open Item Product`。Product 有独立 ID，显示 `Official`、`Active` 和 `Issued wallet Items 0`。[01 定义审核](01-base-definition-review.png) · [02 已发布且未发行](02-base-product-unissued.png)
3. 在 Product 页把 `Recipient demo wallet` 设为 **OC Owner**。点 `Review issuance`，在弹窗核对 Product ID、V1 和收件钱包。点 `Continue to wallet review`，保留 `Approve and confirm` 并点 `Approve and continue`。收据为 `Issue owned Item · Success`，`1 of 1 confirmed`，并列显示 Product ID 和新 Item ID。回到同一 Product，发行数为 1，`Issued Items` 的新条目链接到该 Item 并标明 OC Owner。[03 发行收据](03-base-issuance-receipt.png)
4. 到 `My Souls → Components`，Maker Creator 的持有列表没有该 Item。切到 **OC Owner** 并刷新，打开同名装备。核对 `Item ID`、`Slot gear`、`Holder OC Owner`、`Source MAKER-TINY · V1` 以及指回原 Product 的链接。[04 收件人 Item 详情](04-base-recipient-item.png)

## B · 发布外部 PNG

1. 用 **OC Owner** 回到同一个 Item Studio 入口，选 `External Item · upload your own PNG`、`TINY man · V1`、`Gear`。先填 `New Product style label` 为 `Amber trim`，再用 `Upload Component PNG` 上传样例。画布为 800 × 800，上传后样式卡显示 `Amber trim` 和文件名。将 `Product name` 填为 `R1 Amber Signal Gear`。[样例 signal-amber.png](../../../dist/assets/wardrobe-demo/signal-amber.png) · [05 上传表单](05-external-png-upload.png)
2. 点 `Review Item Product`，核对 `External Item`、V1、Gear、1 个样式和 `Product definition only`。按 A2 的三阶段确认发布。打开 Product，核对 `Pending`、`Active`、`Issued wallet Items 0`，且 `Review issuance` 禁用。OC Owner 这时没有 Maker 准入操作。[06 待准入与禁用的发行按钮](06-external-pending.png)
3. 留在同一 Product 页，切到 **Maker Creator**。点 `Review open admission`，确认弹窗是同一个 Product ID 及 `MAKER-TINY · V1`。点 `Continue to wallet review → Approve and continue`，确认 `Approve open admission · Success`。点 `Open Item Product`，核对状态从 `Pending` 变为 `Open`，Product 仍为 `Active`、发行数仍为 0、控制者仍为 OC Owner。切回 **OC Owner** 后，`Review issuance` 可用。[07 Maker 准入审核](07-external-maker-admission.png) · [08 已准入且未发行](08-external-open-unissued.png)
4. 选 **Market Buyer** 为 `Recipient demo wallet`，按 A3 另签一次发行请求。弹窗列出同一 Product ID、V1 和 Market Buyer。收据显示 `Issue owned Item · Success`、`1 of 1 confirmed` 以及新 Item ID。原 Product 的发行数变为 1，`Issued Items` 列出该 Item 和 Market Buyer。[09 签发前的收件人弹窗](09-external-recipient-review.png) · [10 发行签名页](10-external-wallet-review.png) · [14 发行后的 Product](14-external-product-issued.png)
5. 到 `My Souls → Components`，OC Owner 的持有列表没有这个外部 Item。切到 **Market Buyer** 并刷新，通过 Components 卡片进入 Item。核对 `Item ID`、`Slot gear`、`Holder Market Buyer`、`Source MAKER-TINY · V1`，再用 `Product` 链接返回原定义核对发行数。桌面和 390 px 视口均能读到相同的 Item 数据。[11 收件钱包 Components](11-external-recipient-components.png) · [12 收件人 Item 详情](12-external-recipient-item.png) · [13 窄屏 Item 详情](13-external-item-mobile.png)

## 实测结果

| 路径 | Product ID | Item ID | Maker 版本与 Part | 收件钱包 | 准入、Product 状态及发行数 |
| --- | --- | --- | --- | --- | --- |
| Maker 自有样式 | `PRODUCT-00102` | `ITEM-00104` | `MAKER-TINY · V1`，Gear（`gear`） | OC Owner | `Official / Active / 0` → `Official / Active / 1` |
| 外部 PNG | `PRODUCT-00106` | `ITEM-00109` | `MAKER-TINY · V1`，Gear（`gear`） | Market Buyer | `Pending / Active / 0` → `Open / Active / 0` → `Open / Active / 1` |

Base 的定义请求 `REQ-00101` 确认 3/3，发行请求 `REQ-00103` 确认 1/1。External 的定义请求 `REQ-00105` 确认 3/3，准入请求 `REQ-00107` 和发行请求 `REQ-00108` 各确认 1/1。发布及准入时浏览器账本未新增钱包 Item。签发后按 Product ID 反查 Item，再按 Item 的 Product 链接回查发行记录。上述 ID 来自这次独立会话，在不同操作历史下会重新编号。

## 待第二轮独立复验

1. **签名前缺少发行对象和收件信息。** `Review issuance` 弹窗显示 Product ID、Maker 版本和收件人，缺少 Part。点 `Continue to wallet review` 后，最后一屏只把装备名称作为 `Target`，Product ID、Maker 版本、Part 和收件钱包都缺失。签名页标题下的 OC Owner 是请求发起人，实际收件人是 Market Buyer。此轮账本和收件结果正确。[09 发行弹窗](09-external-recipient-review.png) · [10 最终签名页](10-external-wallet-review.png)
   - 在干净会话按 A、B 重跑。A 用 Maker Creator 发给 OC Owner，B 用 OC Owner 发给 Market Buyer。每次停在 `Review issuance` 弹窗，再点 `Continue to wallet review`，在按 `Approve and continue` 之前核对实际 Product ID、`MAKER-TINY · V1`、`gear` 和所选收件钱包。签完核对收据的两个 ID、Product 计数 0 → 1，以及切到收件钱包刷新 Components 后的 `Holder`。B 在 Maker 准入前额外检查 `Review issuance` 仍禁用，准入后计数仍为 0。
2. **390 px 视口的菜单右边缘裁切。** 用 Market Buyer 从 Components 打开外部 Item，视口设为 390 × 844。Item 字段完整可读，页头 `Open menu` 按钮的右边缘位于约 398 px。复验同一路径，确认菜单按钮完全落在视口内，并能展开。[13 窄屏实测](13-external-item-mobile.png)
