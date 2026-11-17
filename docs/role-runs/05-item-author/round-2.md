# 05 · 装备作者 · 第二轮复验

2026-11-09 18:38（莫斯科时间），在装备作者原 worktree 用全新的 Chrome 156.0.8078.80 会话复验 **v1.4.0**，候选提交为 `d92cd1b0267db7e8e4d000b69c21810f387918a8`。从空白浏览器存储开始，先跑 Maker 自有样式，再在同一会话内切换钱包跑外部 PNG。桌面视口为 1440 × 1000，窄屏视口为 390 × 844。两条发行路径及窄屏菜单均通过。浏览器无脚本或资源加载错误，`npm test` 通过 16 项。[第一轮记录](round-1.md)

从本 worktree 启动已解包的最终候选构建。通过 HTTP 读回 `app.js` 的 SHA-256 为 `d38d0d0370ec5e7774ccb7a6d3564b070b3d8b0f85256e7e734894f263d3582e`，`theme.css` 为 `dcb0c794f7a2e75bf2c77bc357582a846ab62a58a00a167e018fbca8e8924ea5`。两者与候选提交的 `dist` 一致。[本地 Item Studio](http://127.0.0.1:8775/#/ac/items/MAKER-TINY/v1) · [本地 My Souls → Components](http://127.0.0.1:8775/#/so/mine/components)

```sh
python3 -m http.server 8775 --bind 127.0.0.1 --directory outputs/round-2-v1.4.0/dist
```

## 签发与到账结果

| 路径 | 发起钱包 → 收件钱包 | 两次签前核对的 Product、Maker release、Target Part | 收据及到账 | Product 准入、状态及发行数 |
| --- | --- | --- | --- | --- |
| Maker 自有样式 | Maker Creator → OC Owner | `PRODUCT-00102` · `MAKER-TINY · V1` · `gear` | `REQ-00103` 确认 1/1，OC Owner 持有 `ITEM-00104` | `Official / Active / 0` → `Official / Active / 1` |
| 外部 PNG | OC Owner → Market Buyer | `PRODUCT-00106` · `MAKER-TINY · V1` · `gear` | `REQ-00108` 确认 1/1，Market Buyer 持有 `ITEM-00109` | `Pending / Active / 0` → `Open / Active / 0` → `Open / Active / 1` |

### A · Maker 自有样式

1. 用 **Maker Creator** 打开 Item Studio 的 `TINY man · V1`。选择 `Base Item`、`Gear`、`Phantom Scope B`，命名 `R2 Phantom Scope Gear`。点 `Review Item Product → Prepare storage and publication`，在原请求依次确认存储 PNG、认证样式、发布定义。定义请求 `REQ-00101` 确认 3/3，Product 的发行数为 0。
2. 将 `Recipient demo wallet` 选为 **OC Owner**，点 `Review issuance`。弹窗显示 `Product`、`Maker release`、`Target Part`、`Recipient`。点 `Continue to wallet review` 后，最终签名页在 `0 of 1 confirmed` 时显示同样四项，Product 字段标签为 `Item Product`。核对 Product `PRODUCT-00102`、版本 `MAKER-TINY · V1`、Part `gear`、收件钱包 `OC Owner`，再点 `Approve and continue`。[发行弹窗](r2-01-base-issuance-dialog.png) · [最终签名页](r2-02-base-wallet-review.png)
3. 收据列出原 Product 和新 Item `ITEM-00104`，`Open issued Item` 打开同一件装备。返回原 Product，确认发行数为 1，`Issued Items` 条目标明 OC Owner。发行者的 Components 没有该 Item。切到 **OC Owner**，刷新 Components 并打开 Item，核对 `Holder`、`Source`、`Slot` 及回链的 Product ID。[收据](r2-03-base-issuance-receipt.png) · [发行数及 Item 条目](r2-04-base-product-issued.png) · [收件人详情](r2-05-base-recipient-item.png)

### B · 外部 PNG

1. 用 **OC Owner** 回到同一个 Item Studio，选 `External Item`、`TINY man · V1`、`Gear`。先填样式名 `Amber trim`，再上传 800 × 800 的 `signal-amber.png`，命名 `R2 Amber Signal Gear`。按 A1 的三阶段发布定义，`REQ-00105` 确认 3/3。核对 Product 显示 `Pending / Active`、发行数 0，`Review issuance` 禁用。[PNG 样例](../../../dist/assets/wardrobe-demo/signal-amber.png) · [上传表单](r2-06-external-png-upload.png) · [待准入与禁用的发行按钮](r2-07-external-pending.png)
2. 留在同一 Product，切到 **Maker Creator**，点 `Review open admission → Continue to wallet review → Approve and continue`。准入请求 `REQ-00107` 确认 1/1，Product 变为 `Open / Active`，发行数仍为 0。切回 **OC Owner** 后，`Review issuance` 可用。
3. 将 `Recipient demo wallet` 选为 **Market Buyer**，按 A2 进入发行弹窗和最终签名页。两屏均显示 `PRODUCT-00106`、`MAKER-TINY · V1`、`gear`、`Market Buyer`。确认签名页标题下的发起人为 OC Owner，再签发。[发行弹窗](r2-08-external-issuance-dialog.png) · [最终签名页](r2-09-external-wallet-review.png)
4. 收据列出 `PRODUCT-00106` 和新 Item `ITEM-00109`。Product 的发行数为 1，`Issued Items` 标明 Market Buyer。OC Owner 的持有列表没有该 Item。切到 **Market Buyer** 并刷新 Components，打开同一件装备，核对 `Holder Market Buyer`、`Source MAKER-TINY · V1`、`Slot gear` 和 Product 链接。[收据](r2-10-external-issuance-receipt.png) · [发行数及 Item 条目](r2-11-external-product-issued.png) · [收件钱包 Components](r2-12-external-recipient-components.png)

两条路径在签名前的发行数均为 0，签发各新增一件 Item。此次重新生成的编号恰与第一轮相同，两轮各自使用独立浏览器存储。

## 390 × 844 窄屏菜单

保持 **Market Buyer**，将视口设为 390 × 844，从 `My Souls → Components` 卡片打开 `ITEM-00109`。Item 的 Product、Maker 版本、Part 和持有人字段完整可读。菜单按钮横坐标为 322–358 px，距视口右侧 32 px，左右两侧均可点击。点 `Open menu` 后显示 `Market`、`My Souls` 等导航项，按钮变为 `Close menu` 且仍完整可见。收起菜单后仍停在同一 Item 详情。[收起状态](r2-13-external-item-mobile-closed.png) · [展开状态](r2-14-external-item-mobile-open.png)
