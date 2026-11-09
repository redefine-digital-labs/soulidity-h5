# 装备持有人 · 第一轮实跑

2026-11-09（莫斯科时间）用独立 Chrome 156.0.8078.80 / Playwright 浏览器会话实跑 H5 **v1.3.1**。工作树为 `codex/role-07-wearer`，基线 `4709aaa97cb7dee0f0c2dd90f5c3ed057ef1e770`。本地 Python 静态服务直接提供该提交的 `dist`，返回的 `app.js` SHA-256 为 `4cd0f938934419c9ea4d339761c8d7ed5ae94929074b19982d0660660adda6ab`。截图均来自本轮浏览器实操。

- 原私有站点是 Sites 版本 5，匿名访问返回 HTTP 401。线上链接供已有权限的账号打开，本文的装备、购买和挂牌操作均在本地演示账本完成。[线上 Starfarer 衣柜](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/so/wardrobe/SOUL-DEMO-TINY)
- 本地在工作树根目录运行 `python3 -m http.server 8767 --bind 127.0.0.1 --directory dist`，用新浏览器会话打开衣柜。初始钱包是 `Maker Creator`，衣柜显示持有人限制。点 `Switch demo wallet → OC Owner`（`0xa1a1a1a1…a1a1a1`）后进入。目标是 `TINY Starfarer`，Soul `SOUL-DEMO-TINY`，OC `OC-DEMO-TINY`，绑定 `MAKER-TINY · V1`。[本地 Starfarer 衣柜](http://127.0.0.1:8767/#/so/wardrobe/SOUL-DEMO-TINY)

## 1. 从装备槽选择 Maker 样式

1. 在 `Equipment slots → Equipment slot` 选 `Gear`，初始为 `Current · Archive Visor A`，修订 1。点 `Maker and attached Pack Styles → Phantom Scope B`，上方并排显示 `Current` 和 `Try-on · Unsaved preview`。点页顶 `Refresh` 后试穿消失，Gear 仍是 A，修订仍为 1。
2. 再选 `Phantom Scope B`。如需回到上方对照，点 `See try-on preview`。按 `Review & apply look → Review equipment request → Approve and continue`。看到 `Apply equipment · Success` 后回原页，刷新浏览器并重选 `Gear`，读回 `Current · Phantom Scope B`。
3. 点 `Unequip Gear`，走同一确认链，回衣柜读到 `Current · Empty`。再从空槽选择 `Archive Visor A` 并确认，读到 `Current · Archive Visor A`。

**实测**　Gear 依次为 A → B → Empty → A，修订 1 → 2 → 3 → 4，请求 `REQ-00101` 至 `REQ-00103`。这三次写入的是 Maker 样式，Gear 没有独立 Item 引用。提交钱包审核时仍保留旧值，审批成功后修订才增加。

![槽位试穿保留修订 1 的当前造型](01-slot-try-on.png)

## 2. 从钱包装备库穿戴、替换和卸下

### 准备两件同槽 Item

1. 用 `OC Owner` 打开 `Expedition Gear C`，走 `Buy Component → Prepare purchase request → Approve and continue`。收到市场自带的 `ITEM-GEAR-C`，成交价为 2.50 demo USDC，请求 `REQ-00104`。[本地 Item 详情](http://127.0.0.1:8767/#/so/item/ITEM-GEAR-C)
2. 临时切到 `Maker Creator`，在 Item Studio 选择 `MAKER-TINY · V1`、`Base Item`、`Target wardrobe Part → Gear`、`Published Maker Item → Phantom Scope B`，填 `Product name` 为 `Wearer Test Scope`。点 `Review Item Product → Prepare storage and publication`，按三次 `Approve and continue`，打开 `Open Item Product`。本次发布请求为 `REQ-00105`，Product 为 `PRODUCT-00106`。[本地 Item Studio](http://127.0.0.1:8767/#/ac/items/MAKER-TINY/v1)
3. 在 Product 的 `Recipient demo wallet` 选 `OC Owner`。点 `Review issuance → Continue to wallet review → Approve and continue → Open issued Item`。发行请求为 `REQ-00107`，本轮生成 `ITEM-00108`。切回 `OC Owner`。两件 Gear 都在钱包中。

### 操作和验收

每次从 `My Souls → Components` 打开对应的 Item 详情，再点 `TINY Starfarer · Wardrobe`。链接带 Item ID 并预选 Gear。向下滚到 `Wallet components`，用 Item ID 识别目标行。内置样式区也有一个叫 `Expedition Gear C` 的卡片。

| 操作 | 本轮浏览器读回 | 请求 |
| --- | --- | --- |
| 从 `ITEM-GEAR-C` 进衣柜，在对应行点 `Select Style`，选 `Expedition Gear C → Original → Try component`，走同一装备确认链 | 审批前 Gear 仍是 A，审批后显示 `Current · Expedition Gear C`、`ITEM-GEAR-C` 和 `Equipped here`。浏览器刷新读回修订 5 | `REQ-00109` |
| 从 `ITEM-00108` 进衣柜，选该行的 `Select Style → Default → Original → Try component`，审核 Gear 的替换并确认 | 修订 6。刷新后 Gear 是 `Wearer Test Scope`，只引用 `ITEM-00108`。`ITEM-GEAR-C` 变为 `In wallet`，仍归 `OC Owner`，可再次选择 | `REQ-00110` |
| 再从 `ITEM-00108` 详情进入同一衣柜，在 Gear 当前装备行点 `Unequip Gear` 并确认 | 修订 7。刷新后 Gear 为空，两个原 ID 都显示 `In wallet`，钱包持有人仍是 `OC Owner` | `REQ-00111` |

[钱包 Item 详情与衣柜入口](13-wallet-item-entry.png) · [装备成功回执](02-wallet-equip-receipt.png) · [替换审核](03-wallet-replacement-review.png) · [卸下后两件 Item 可用](14-wallet-unequipped.png)

![替换并刷新后旧 Item 在钱包，新 Item 占据 Gear](04-wallet-old-item-returned.png)

## 3. 挂牌和撤单

| 操作 | 本轮结果 |
| --- | --- |
| 重新装备 `ITEM-GEAR-C`（`REQ-00112`），到该 Item 详情点 `Review unequip and list`，保留默认报价 10，继续到钱包审核 | 报价显示同一 Item 和 Starfarer 的 Gear。审批前 Gear 仍引用该 Item。确认 `List Component`（`REQ-00113`）后，Gear 为空，Body 仍是 A，修订 9。Item 仍归 `OC Owner`，在 Gear 列表标为 `Listed`，`Select Style` 禁用 |
| 在 Item 详情点 `Delist → Continue to wallet review → Approve and continue` | `REQ-00114` 后 Item 回到 `In wallet`，Gear 保持空槽，款式选择恢复 |
| 重装 `ITEM-GEAR-C`（`REQ-00115`），到 Starfarer 详情点 `List Soul`，核对修订 10 和移除清单，再用默认价 10 确认 | 审批前 Gear 仍引用 Item。确认 `REQ-00116` 后，Body 和 Gear 清空，修订 11。原封面、固定层和绑定 V1 保留。旧 Item 标为 `In wallet` |
| Starfarer 保持挂牌时，从直接衣柜入口选 Gear，再从 Item 详情检查兼容入口 | 衣柜提示 `This Soul is listed. Delist it before changing equipment.`。钱包 Item 的 `Select Style` 禁用，Item 详情也隐藏该 Soul 的衣柜入口。点 Maker 卡片 `Phantom Scope B` 仍可看未保存预览，`Review & apply look` 禁用。刷新回到空槽和修订 11 |
| 到 Starfarer 详情撤单（`REQ-00117`），回衣柜 | Gear 保持空槽，`Select Style` 恢复 |

[Item 的卸下并挂牌审核](05-item-unequip-and-list.png) · [挂牌 Item 的选择按钮禁用](06-listed-item.png) · [本地 Starfarer 详情](http://127.0.0.1:8767/#/so/soul/SOUL-DEMO-TINY)

![挂牌 Soul 可看 Maker 样式预览，应用按钮禁用](07-listed-soul-blocked.png)

## 4. 窄屏与 Wayfinder 对照

- **390 × 844**。Starfarer 撤单后，从钱包装备库再次打开 `ITEM-00108`，进衣柜并选 `Default → Original → Try component`。审核弹窗可纵向滚到提交按钮，`REQ-00118` 确认成功。浏览器刷新后 Gear 仍是 `ITEM-00108`，修订 12。核对了衣柜、审核弹窗和刷新读回，无页面横向溢出。[窄屏装备审核](08-narrow-review.png) · [窄屏刷新后的 Gear 和两件 Item](09-narrow-reload.png)
- **320 × 844**。从钱包再次打开 Item 详情和衣柜，刷新后重新选 Gear，读回同一 Item。能打开并取消款式选择弹窗。衣柜和弹窗均无页面横向溢出。[320 px 槽位](10-narrow-320-slots.png)
- **Wayfinder 练习**。切到 `Maker Creator`，保持 Wayfinder 挂牌。在详情的 `Wardrobe` 页签点 `Amber signal`，看到选中状态和合成画布变化，再点 `Remove overlay`。刷新后回到 `Teal signal`，价格仍为 12，`equipment` 仍为空，前后演示账本一致。Starfarer 的 `Apply equipment · Success` 才会写入当前装备修订，刷新后可读回。[线上 Wayfinder 试穿](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/so/soul/SOUL-WAYFINDER/wardrobe) · [本地 Wayfinder 试穿](http://127.0.0.1:8767/#/so/soul/SOUL-WAYFINDER/wardrobe)

![挂牌 Wayfinder 的 Amber 叠层练习](11-wayfinder-practice.png)

## 5. 同件 Item 不重复占槽

Starfarer 基线只有一个 Gear 位置。另开隔离会话预置双格 Gear，并放入同一发布版本的第二个 Soul。测试用的预置只影响此会话的本地演示账本，以下占用、审核和移动均通过实际页面操作。

1. 用 `OC Owner` 打开 Starfarer 衣柜，在 `Gear · 1` 通过钱包行穿戴 `ITEM-GEAR-C` 并确认。修订 2，Item 只在第一格。
2. 选 `Gear · 2`。同件 Item 标为 `Equipped here`，`Select Style` 仍可点。选 `Expedition Gear C → Original → Try component → Review & apply look`。审核显示 `This Item already occupies another slot.`，`Review equipment request` 禁用，账本和修订保持原值。
3. 到 `#/so/wardrobe/SOUL-AUDIT-OTHER`，选第一格。同件 Item 标为 `Equipped on another Soul`，`Select Style` 禁用。
4. 回 Starfarer，点 `Unequip Gear · 1` 形成草稿，切到 `Gear · 2` 并选同一 Item。一次确认后刷新，第一格为空，第二格是 `ITEM-GEAR-C`。修订 3，账本只有 `gear@2` 一个 Item 引用。

![双格样例在审核时拦截同一 Item 的第二个引用](12-duplicate-blocked.png)

<details>
<summary>双格样例复现</summary>

在**新的本地隔离会话**打开初始衣柜并切到 `OC Owner`，在开发者工具 Console 执行以下初始化，再按上述步骤操作。直接预置 Item 持有状态只用于本节，主流程的 Item 均经 UI 买入或发行。

```js
const key = 'ac-so-journey-v1'
const ledger = JSON.parse(localStorage.getItem(key))
const first = ledger.souls.find(soul => soul.id === 'SOUL-DEMO-TINY')
first.tracks.find(part => part.key === 'gear').capacity = 2
first.wardrobeDefinition.parts.find(part => part.key === 'gear').capacity = 2
const item = ledger.items.find(item => item.id === 'ITEM-GEAR-C')
Object.assign(item, { owner: 'player', price: null })
ledger.souls.push({
  ...structuredClone(first),
  id: 'SOUL-AUDIT-OTHER',
  ocId: 'OC-AUDIT-OTHER',
  stateId: 'STATE-AUDIT-OTHER',
  name: 'Audit spare Starfarer',
})
localStorage.setItem(key, JSON.stringify(ledger))
location.reload()
```

</details>

## 第二轮待复验

1. 新会话从钱包的两件 Gear Item 分别进衣柜，用第二件替换第一件，再卸下。两次审批后各刷新一次，按 Item ID 核对旧件 `In wallet`、新件 `Equipped here`、卸下后 `Current · Empty`，同时核对修订只在确认后增加。
2. 在双格样例把同件 Item 先放第一格，再从第二格打开 `Select Style` 直至审核，记录拦截发生的位置。随后在同一草稿清空第一格并移到第二格，确认刷新后只有一个引用。到第二个 Soul 确认该 Item 仍不可选。
3. 先在 Item 详情走 `Review unequip and list`，确认挂牌 Item 不可选且撤单后恢复。再装备该 Item 并挂牌 Soul，核对装备清单、钱包 Item 禁用、Maker 预览可见但提交禁用。撤单后验证空槽和可选状态。
4. 用 390 px 从钱包入口走到确认回执，320 px 回读 Gear 并打开款式选择。到仍挂牌的 Wayfinder 点 `Amber signal → Remove overlay`，刷新核对恢复默认且没有新装备修订或请求。
