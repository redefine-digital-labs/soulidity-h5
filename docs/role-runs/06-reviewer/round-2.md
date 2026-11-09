# Maker 准入审核者 · 第二轮独立复验

2026-11-09（莫斯科时间）。总任务最终候选为 **v1.4.0**，构建提交 `d92cd1b0267db7e8e4d000b69c21810f387918a8`，页面页脚显示 `Journey Preview · v1.4`。在 `06-reviewer` 工作树内将候选 `dist` 的独立快照用 Python 绑定至 `127.0.0.1:8766`。该快照与总任务解包的候选 `dist` 逐文件一致。下列 SHA-256 取自实际 HTTP 响应。

| 文件 | SHA-256 |
| --- | --- |
| `app.js` | `d38d0d0370ec5e7774ccb7a6d3564b070b3d8b0f85256e7e734894f263d3582e` |
| `theme.css` | `dcb0c794f7a2e75bf2c77bc357582a846ab62a58a00a167e018fbca8e8924ea5` |

[本地 Item Studio V1](http://127.0.0.1:8766/#/ac/items/MAKER-TINY/v1) · [第一轮基线与演示钱包](round-1.md) · [本轮入口与页脚](r2-01-v1-entry.png)

可在本工作树运行 `python3 -m http.server 8766 --bind 127.0.0.1 --directory outputs/round-2-v1.4.0/dist`，用新的 Chrome 浏览器配置或无痕会话复现。截图来自 Chrome 156.0.8078.80（1440 × 1050，部分为整页截图）。业务写入都通过本地 H5 操作，账本只读核对请求、归属和版本。主流程和同钱包场景各从干净会话开始，生成的 ID 可重复。

## 1. 同钱包自审仍可完成

在单独的干净会话保留 **Maker Creator**。打开 `#/ac/items/MAKER-TINY/v1`，把 Product type 改为 `External Item`，选 Gear，上传 `dist/assets/wardrobe-demo/signal-teal.png`（800 × 800），Product 名填 `Reviewer Same-Wallet External`，Style 名填 `Reviewer Own Signal`。点 `Review Item Product` → `Prepare storage and publication`，确认三阶段后打开 Product。

`PRODUCT-00102` 显示 `External Item · Pending · Active`，Product controller 为 **Maker Creator**。保持同一钱包，点 `Review open admission` → `Continue to wallet review` → `Approve and continue`。请求 `REQ-00103` 成功，Product 变为 `Open`，账本记录发布者和准入签名者均为 `creator`。

同钱包自审行为与第一轮相同。本轮按总任务明确的口径由 Maker 控制权决定准入权限，因此兼任允许。不同于 Maker 控制者的发布钱包仍应被拦截，见下节。[待审详情](r2-20-same-wallet-external-pending.png) · [同钱包签名](r2-21-same-wallet-external-signing.png) · [准入完成](r2-22-same-wallet-external-approved.png)

## 2. 不同钱包不能代审 Product 或 Pack

- **Product。** 在 V1 Item Studio 用 **Market Buyer** 发布外部 Gear Product `Reviewer Signal Component`。Style 为 `Reviewer Amber Signal`，素材为 `signal-amber.png`。三阶段确认后，`PRODUCT-00102` 为 `Pending`，发布者没有准入按钮，`Review issuance` 禁用。切 **Maker Creator** 从 V1 列表打开 Product，点 `Review open admission`，确认弹窗中的 Product ID、`MAKER-TINY · V1` 和 `gear`，再进入钱包审核。切回 **Market Buyer** 并刷新 `#/request/REQ-00103`，页面仅提示切换到准备请求的钱包，Product 仍待审。切回 **Maker Creator** 签名后变为 `Open`。此后 **Market Buyer** 才能发行 `ITEM-00105` 给 **OC Owner**（`REQ-00104`）。[发布者待审](r2-02-product-publisher-pending.png) · [准入弹窗](r2-03-product-review.png) · [发布者刷新同一请求](r2-04-product-request-wallet-lock.png)
- **Pack。** 用 **NFT Holder** 打开 `#/ac/packs/MAKER-TINY/v1`，在新版 `Expansion Pack Studio` 的 Artwork 中保留默认 Gear，填 Pack 名 `Reviewer Signal Pack V1`、Style 名 `Reviewer Teal Signal`，上传 `signal-teal.png`。进入 `Access & completion`，设一次性访问价为 4.50，保留 `Unlimited free`。点 `Review Pack publication` → `Publish Pack`，确认两阶段。发布者在 `PACK-00107` 能看到素材，无法发起准入。待审记录也未出现在 **OC Owner** 的 Pack 市场。直接打开详情时，OC Owner 只看到 `Preview unlocked with access`，无购买或准入按钮。[Pack 发布者视角](r2-05-pack-publisher-pending.png)
- **Pack 审核者可核对素材和签名目标。** 切 **Maker Creator**，从 Pack Studio 的 `Published Packs` 打开同一 Pack。详情中的 `Pending review` 卡片成功加载 800 × 800 的 PNG，审核钱包没有购买凭证。点 `Review Pack admission`，签名页 `REQ-00108` 显示 Pack 名、`PACK-00107` 和 `MAKER-TINY · V1`。切回 **NFT Holder** 并刷新同一请求，页面隐藏签名目标和确认操作，Pack 仍待审。切回 **Maker Creator** 确认后，**OC Owner** 才能购买，`REQ-00109` 交付 V1 凭证 `PASS-00110`。[待审 PNG](r2-06-pack-review-png.png) · [签名目标](r2-07-pack-signing-target.png) · [发布者刷新同一请求](r2-08-pack-request-wallet-lock.png)

## 3. 同名 Product 按版本筛选，资产按版本隔离

1. **Maker Creator** 在 `#/ac/maker/MAKER-TINY/composable` 将 `Third-party Item admission` 改为 `Certified only`，保留 Gear 槽，发布 V2（`REQ-00111`）。V1 政策仍为 `OPEN`。**Market Buyer** 在 `#/ac/items/MAKER-TINY/v2` 发布同名 `Reviewer Signal Component`，Style 用 `Reviewer V2 Teal Signal` 和 `signal-teal.png`，得到待审 `PRODUCT-00113`。
2. **Maker Creator** 分别打开固定 V1 和 V2 的 Item Studio。V1 右栏仅显示 `PRODUCT-00102`（`Open · Active`），V2 仅显示 `PRODUCT-00113`（`Pending · Active`）。V1 取消勾选 `Show my Products and Maker admission targets` 后仍只列 V1。V2 详情只提供认证准入。[V1 列表](r2-09-v1-queue-only-v1.png) · [V2 列表](r2-10-v2-queue-only-v2.png)
3. **OC Owner** 从 `#/ac/player/MAKER-TINY/v2` 完成 `Reviewer V2 OC`（`REQ-00114`），生成 `SOUL-00115`。直接访问 `#/so/wardrobe/SOUL-00115/PACK-00107`，点 Gear。V1 Item 的 `Select Style` 禁用并显示 `Different Maker or release`。V1 Pack 不在候选列表，也没有附加入口。返回 Pack 详情，凭证仍为 `Access held`，衣柜链接只指向 V1 Starfarer，Player 链接也仍指向 V1。[V2 衣柜](r2-11-v2-wardrobe-isolation.png)

## 4. Product 暂停、恢复与永久撤销

1. **OC Owner** 打开 `#/so/wardrobe/SOUL-DEMO-TINY`，点 Gear，在 `ITEM-00105` 行依次点 `Select Style`、选 `Reviewer Amber Signal` 和 `Original`、点 `Try component`，再点 `Review & apply look` → `Review equipment request` 并签名（`REQ-00116`）。返回 Wardrobe，解锁私人 loadout 并将当前装扮保存为 `Reviewer Gear Before Revoke`（`REQ-00117`）。
2. **Market Buyer** 从 V1 Product 详情点 `Pause issuance` → `Continue to wallet review` 并签名（`REQ-00119`）。详情显示 `Paused`，`Review issuance` 禁用。**OC Owner** 打开 Gear 时原 Item 仍在当前装备，`Select Style` 禁用并提示 `External Product is paused`。**Market Buyer** 签名恢复（`REQ-00120`）后，发行按钮和持有人的选款按钮重新启用。[发行暂停](r2-12-product-paused.png) · [暂停时保留已装备层](r2-13-paused-wardrobe-retained.png)
3. **Maker Creator** 在 V1 Product 详情点 `Review revocation`，核对 Product ID、版本和永久撤销提示，进入钱包审核并签名（`REQ-00121`）。Product 显示 `Revoked`，原记录的开放与认证准入入口消失，**Market Buyer** 无法发行。[撤销确认](r2-14-product-revoke-review.png)
4. **OC Owner** 刷新 V1 衣柜并点 Gear，修订 2 仍引用 `ITEM-00105`，画布保留外部层。切 Body 并按同一换装审核流程换成 `Arctic Vanguard B`（`REQ-00122`），Gear 仍保留。回 Gear 点 `Unequip Gear`，本版直接保存，从 `Query last equipment receipt` 可查已确认的 `REQ-00123`。再次刷新，Gear 为 `Current · Empty`、修订 4，Item 仍归 **OC Owner**，`Select Style` 禁用并显示撤销提示。[刷新后保留](r2-15-revoked-wardrobe-retained.png) · [卸下后直接重装被拦](r2-16-revoked-reinstall-blocked.png)
5. 解锁私人 loadout，对卸下前的记录点 `View` → `Apply to Soul`。弹窗显示 `External Product admission was revoked for this release`，`Review equipment request` 禁用。随后 **Maker Creator** 独立认证仍待审的同名 V2 Product（`REQ-00124`）。V2 变为 `Certified`，V1 维持 `Revoked`。[通过 loadout 重装被拦](r2-17-revoked-loadout-blocked.png)

## 5. Pack 暂停新增购买，原凭证可用

在 `#/ac/pack/PACK-00107`，**Maker Creator** 没有暂停报价入口。切到发布者 **NFT Holder** 点 `Pause new purchases` 并签名（`REQ-00125`）。**Market Buyer** 打开 `#/so/pack/PACK-00107`，显示 `New claims paused`，购买入口消失。切 **OC Owner**，同一页面显示 `Access held` 和原凭证 `PASS-00110`。通过 `Open Wardrobe · TINY Starfarer` 附加定义（`REQ-00126`），再选 `Reviewer Teal Signal` 并应用（`REQ-00127`），账本确认该 Pack 样式已进入 V1 Gear。**NFT Holder** 恢复购买（`REQ-00128`）后，**Market Buyer** 重新看到 `Review Pack purchase`。[持有人凭证保留](r2-18-pack-paused-access-held.png) · [新买家无法购买](r2-19-pack-paused-new-buyer.png)

两次独立会话均完成浏览器断言，未记录页面或控制台错误。提交内容为本报告与本轮截图。
