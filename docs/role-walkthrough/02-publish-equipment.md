# 02 · 创作者发布装备并发行到钱包

**固定入口**　[Maker 的 Composable Items](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/ac/maker/MAKER-TINY/composable) · [Item Studio · TINY man V1](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/ac/items/MAKER-TINY/v1) · [My Souls → Components](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/so/mine/components)

**目标**　发布一个可识别的 Product 定义，再发行有独立 Item ID 的钱包装备。既走 Maker 自有样式，也走外部作者上传和 Maker 准入。

## A. Maker 作者发布自有装备

### 1. 核对已发布的 Maker 和槽位

切到 **Maker Creator**，打开 `Composable Items`。本次用已发布的 `TINY man · V1`，其 `Gear` 为 Wardrobe Slot，已允许 `Allow independently owned Item assets`。自己的新 Maker 要先设置并发布相应版本，再到 Item Studio 选它。

**验收**　目标版本已经发布，目标 Part 可换装，独立 Item 策略已开启。Fixed Part 和关闭独立 Item 的版本无法按这条 Base Item 路径发行。

![B01 · TINY man 的现有装备策略](screens/b01-maker-policy.jpg)

### 2. 选用已有的 Maker Style

在 Item Studio 选择 `Published Maker: TINY man`、`Maker release: V1`、`Product type: Base Item`、`Target wardrobe Part: Gear`。从 `Published Maker Item` 选 `Phantom Scope B`，填写 `Product name`。点 `Review Item Product`。

**验收**　样式来自已发布的 Maker；审核中显示 V1、Gear、PNG 样式数和 `Product definition only`。

![B02 · 选择已发布的 Gear 样式](screens/b02-base-form.jpg)

![B03 · 确认只发布 Product 定义](screens/b03-definition-review.jpg)

### 3. 发布 Product，再单独发行

点 `Prepare storage and publication`。依次确认 `Register and store the PNG sources → Certify the stored PNG styles → Publish Product definition`。点 `Open Item Product`。从 Product 页选 `Recipient demo wallet: OC Owner`，点 `Review issuance → Continue to wallet review`，确认发行。结果可点 `Open issued Item`。

**验收**　发布后 Product 有自己的 ID，`Issued wallet Items` 初始为 0。发行后增加为 1，结果有独立 Item ID。切到 **OC Owner**，在 [My Souls → Components](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/so/mine/components) 找到同一件装备。本次 Product 为 `PRODUCT-00102`，Item 为 `ITEM-00104`。

![B04 · 发布完成后显示 Product ID 和尚未发行的计数](screens/b04-product-published.jpg)

![B05 · 收件钱包在 Components 看到已发行装备](screens/b05-recipient-components.jpg)

## B. 外部作者上传自己的装备

### 4. 外部作者提交定义

切到 **OC Owner**，打开同一 Item Studio。选择 `External Item`、`TINY man · V1` 和 `Gear`。填写样式名 `Amber trim`，上传与 Maker 画布同为 800 × 800 的 PNG。填 Product 名 `Trail Gear External`，按步骤 3 的三个阶段发布定义。 [Amber PNG 样例](../../dist/assets/wardrobe-demo/signal-amber.png)

**验收**　Product 已生成，准入状态为 `Pending`，发行按钮禁用。Product 控制者可查看进度。

![B06 · 外部作者上传自己的装备 PNG](screens/b06-external-form.jpg)

![B07 · 已发布的外部 Product 等待 Maker 准入](screens/b07-admission-pending.jpg)

### 5. Maker 审核准确版本与 Product

在同一个 Product 页切到 **Maker Creator**。本次 V1 接受公开准入，选择 `Review open admission → Continue to wallet review` 并确认。若发布版本只接受认证准入，则按对应的认证入口走。

**验收**　审核对象是同一个 Product，Maker 仍是 V1。回到 Product 后显示 `Open`。外部作者的发行权限随该次准入生效。

![B08 · Maker 审核指定 Product 的公开准入](screens/b08-maker-admission.jpg)

### 6. 外部作者发行，收件人装备

切回 **OC Owner**。选收件钱包并点 `Review issuance → Continue to wallet review`。确认后在收件钱包的 Components 打开 Item。本次发行给 OC Owner，使用同一钱包打开 [TINY Starfarer 衣柜](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/so/wardrobe/SOUL-DEMO-TINY)，选 `Gear → Wallet components → Select Style`，选 `Amber trim`、`Original`，试穿并审核应用。

**验收**　收件钱包持有独立 Item。换装结果指向该 Item，刷新仍显示 `Current · Trail Gear External`。本次外部 Product 为 `PRODUCT-00106`，Item 为 `ITEM-00109`，装备在 `SOUL-DEMO-TINY` 的 Gear。

![B09 · 外部作者确认发行的收件钱包](screens/b09-issue-wallet.jpg)

![B10 · 刷新后兼容 Soul 仍装备同一 Item](screens/b10-external-equipped.jpg)
