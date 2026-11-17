# 访客旅程 · 第一轮

2026-11-09，Soulidity H5 v1.3.1，基线 `4709aaa97cb7dee0f0c2dd90f5c3ed057ef1e770`。使用工作树随附的 `dist`，本地截图来自独立 Chrome 156 浏览器上下文。桌面视口为 1440 × 1024，另用 390 × 844 复跑试穿及购买门槛。每组使用独立浏览器数据。

- [私有 H5 · Wayfinder Wardrobe](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/so/soul/SOUL-WAYFINDER/wardrobe) 在已有 Sites 授权的 Chrome 中只读打开，确认页脚 `Journey Preview · v1.3.1`、`SOUL-WAYFINDER` 和内嵌试穿。无 Sites 凭据访问返回 HTTP 401。下文的「公开」指 H5 内断开演示钱包时仍可浏览的界面。
- [本地 Wayfinder Wardrobe](http://127.0.0.1:8761/#/so/soul/SOUL-WAYFINDER/wardrobe) · [本地 Market](http://127.0.0.1:8761/#/so/market)。在 `01-visitor` 工作树根目录启动 `python3 -m http.server 8761 --bind 127.0.0.1 --directory dist`。
- 访客没有独立钱包角色。干净的本地浏览器首次打开会默认显示 `Maker Creator`，并提供 `Delist`。点页头 `Maker Creator` → `Disconnect`，看到 `Connect demo wallet` 后开始访客流程。主流程始终保持断开，不选择钱包。断开只变更本地演示会话。 [首次打开](01-cold-open-creator.png)

## 基线实走

| 操作 | 验收点与实测 | 截图 |
| --- | --- | --- |
| 页头 `Market` → `Souls` → 搜索 `Wayfinder` → 打开 `TINY Wayfinder` | **通过。** 搜索显示 1 个挂牌，价格为 12.00 demo USDC。访客可见原封面、Soul ID `SOUL-WAYFINDER`、OC ID `OC-WAYFINDER`、当前持有人 Maker Creator 和 `Overview` 来源信息。 | [搜索结果](02-market-wayfinder.png) · [详情](05-character-locked.png) |
| 详情 → `Try Wardrobe`，或直达 `#/so/soul/SOUL-WAYFINDER/wardrobe` → `Amber signal` → `Remove overlay` → `Teal signal` → 再选 Amber 后刷新 | **通过。** 默认青色，三种选择渲染出不同的画布，原封面与试穿并排。刷新恢复默认青色，钱包仍断开。390 像素视口也可选 Amber、滚动预览并进入购买门槛，页面无横向溢出。 | [桌面试穿](03-wayfinder-amber.png) · [移动端试穿](11-mobile-try-on.png) |
| 在 Wardrobe 点 `Go to purchase` → `Buy Soul` → 关闭弹窗。再点 `Bookmark` → 关闭弹窗 | **通过。** `Go to purchase` 将焦点移至 `Buy Soul`。两种动作均打开 `Demo wallet` 角色选择，四个钱包均未选中。未进入报价审核或请求路由。访客没有改价、撤单、配置或应用装备按钮。 | [购买钱包门槛](04-wallet-gate.png) |
| Market → `Collections` → `TINY Archive Couriers` → `Buy Collection Right`。Market → `Components` → `Arctic Vanguard B` → `Buy Component` | **通过。** Collection Right 标价 18.00 demo USDC，公开成员 Wayfinder 可打开，`Add member` 隐藏。Component `ITEM-BODY-B` 标价 3.50 demo USDC，兼容性信息可读。购买均只打开钱包选择。 | |
| Market → `Expansion Packs` → `Archive Expedition Pack` → `Review Pack purchase` | **通过。** `PACK-ARCHIVE` 显示 `TINY man · V1`、一次性访问 4.00 demo USDC、`Player Complete` 为 `Unlimited free`。样式显示 `Preview unlocked with access`，管理按钮隐藏。购买只打开钱包选择。原始市场只有这一个付费 Pack。 | |
| 直达 `#/so/wardrobe-setup/SOUL-WAYFINDER`、`#/so/soul/SOUL-DEMO-TINY/wardrobe`、`#/so/wardrobe/SOUL-DEMO-TINY` 和 `#/so/mine` | **通过。** Wayfinder 设置页提示连接当前持有人，不显示上传或审核表单。Starfarer 详情可读 `Permanently enabled`、`MAKER-TINY · V1` 和持有状态。实际管理页要求连接当前持有人，访客看不到当前装备画布和应用入口。My Souls 只提示连接钱包查看资产组合。 | [直达设置门槛](07-owner-setup-gate.png) |
| Wayfinder → `Soul Character`、`Memory`、`Skills`、`Sprite` → `Access` | **通过。** 四个内容页均提示仅持有人或具备匹配授权的钱包可读。访客看不到角色文档、记忆正文、下载或编辑控件。Access 的 Soul Character、Memory、Skills、Sprite、Audio 均显示 `Restricted`，没有授权、定价或撤销入口。 | [正文受限](05-character-locked.png) · [权限汇总](06-content-access.png) |

断开后记录 `localStorage['ac-so-journey-v1']`，主流程和刷新结束后逐字节相同（SHA-256 `0909d01fdc87a8e3ee8415b987da015a926156473a36fc332f9bd78f7b6d2ac0`）。Wayfinder 的持有人仍为 `creator`，挂牌价仍为 12，`epoch=0`、`revision=1`、`original=null`、`equipment=null`，请求和草稿为空。Saved requests 显示 `No saved requests for this wallet`，IndexedDB 无库。浏览器实测没有页面异常、控制台错误或外部请求。随附 `npm test` 通过 16 项。

## 补验领取和付费阅读

基线没有免费 Pack，也没有预置付费阅读报价。用第二个独立本地浏览器上下文准备两个测试条目。复跑时先断开默认钱包，再在同源页面的 DevTools Console 执行以下代码并刷新。代码只用于隔离的本地演示账本。

```js
const key = 'ac-so-journey-v1'
const state = JSON.parse(localStorage.getItem(key))
const seedPack = state.packs.find(pack => pack.id === 'PACK-ARCHIVE')
state.packs.push({
  ...seedPack,
  id: 'PACK-VISITOR-FREE',
  name: 'Visitor QA Free Pack',
  price: 0,
  accessKind: 'FREE',
})
const wayfinder = state.souls.find(soul => soul.id === 'SOUL-WAYFINDER')
wayfinder.accessPrices.character = { price: 2, hours: 24 }
localStorage.setItem(key, JSON.stringify(state))
```

- **免费领取通过。** `#/so/market/packs` → `Visitor QA Free Pack` → `Claim free Pack`。可读 `Free claim` 和 0.00 demo USDC，点击后只打开钱包选择。 [免费报价](08a-free-pack-offer.png) · [领取钱包门槛](08-free-pack-wallet-gate.png)
- **付费阅读通过。** `#/so/soul/SOUL-WAYFINDER/access` 的 Soul Character 变为 `Paid access available`，其余四项仍受限。点 `Soul Character` → `Buy reading access · 2.00 demo USDC`，只打开钱包选择，关闭后仍无 `Download soul.md`。两个动作结束后，补验用账本逐字节相同。 [付费提示](09a-paid-reading-offer.png) · [阅读钱包门槛](09-paid-reading-wallet-gate.png)

## 发现与第二轮复验

1. **首次打开默认带持有人权限。** 在新的浏览器上下文直接打开 Wayfinder Wardrobe，首次访问即显示 `Maker Creator`、`Change price` 和 `Delist`。这要求首次到访者主动断开才能进入访客旅程。第二轮用空白上下文直达同一链接，核对是否按修复后的预期显示 `Connect demo wallet`、`Go to purchase` 并允许试穿。再刷新，确认访客状态持续，最后重跑表中的购买、收藏、管理和内容门槛。 [首次打开](01-cold-open-creator.png)
2. **断开后仍能读上一钱包的待处理请求。** 用第三个独立本地上下文，从 Wayfinder 详情切到 `Market Buyer` → `Buy Soul` → `Prepare purchase request`。记录请求号（本轮 `REQ-00101`），保留在待审阶段。在页头断开钱包。Saved requests 列表为空，但返回 Wayfinder 详情后，`Resume market request` 仍替代 `Buy Soul`。打开后可读原请求号、准备钱包、100.00 demo USDC 模拟余额、费用拆分和阶段。页面提示切回准备钱包，签名和确认入口已隐藏。请求仍为零收据，Wayfinder 与余额均未发生变化。 [残留恢复入口](10a-visitor-resume-market-request.png) · [断开后的请求详情](10-visitor-can-see-pending-request.png)
3. **复验原请求隔离。** 重复上一步到断开。验收 Wayfinder 恢复普通购买入口，购买仅弹钱包选择。以访客和另一已连接的钱包分别直达记录的 `#/request/<ID>`，应仅显示权限提示，不呈现原请求金额、阶段、余额或收据。重新连接 Market Buyer 后，Saved requests 应能打开同一 ID，仍为 0 个确认阶段。全程保留未签名状态。
4. **复验权限提示与试穿无写入。** 在干净访客账本检查 Access 五项 `Restricted`，再按补验步骤准备免费 Pack 和付费阅读报价，重复点击两个 CTA 并关闭钱包弹窗。Wayfinder 切换 Amber、移除叠层、再选 Teal 后刷新。对比试验前后账本、当前持有人、挂牌价和装备修订。

本轮权限结果覆盖 H5 界面和浏览器本地模拟账本。两组补验条目及待审购买仅存在于隔离的本地上下文。
