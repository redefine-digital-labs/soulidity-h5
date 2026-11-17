# 九个角色 · 从入口到使用结果的目标原型

每条主线画出用户从哪里开始、该看到什么、做完后在哪里确认。原型以现有 H5 界面、原组件及角色素材为底，只对需要补齐的状态做设计。角色报告中分别列出现状截图和目标图，以及两者的差异。打开 H5 后用页头切换表中的演示钱包。当前 H5 空会话默认进入 Maker Creator。复现访客连接时可先从这个预置钱包断开，再用 Connect demo wallet 选择 Market Buyer。

| 角色 | 真实 H5 入口与钱包 | 完成时用户看到什么 | 原型与实测 |
| --- | --- | --- | --- |
| 01 · 访客 | [打开 H5](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/so/market) · 连接 Market Buyer | 已连接的非持有人可以浏览、公开试穿及核价购买。私有内容仍按授权检查，管理在成为持有人后开放。成交后可为同一个 Soul 开启衣柜、装备并刷新读回。 | [本角色全部图与逐步验收](01-visitor/round-3.md) |
| 02 · 上传者 | [打开 H5](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/so/create/create) · OC Owner | 创建时配置衣柜，或给已有 Soul 后补。确认永久开启后实际穿上一件，刷新仍是同一个 Soul 和已保存外观。 | [本角色全部图与逐步验收](02-uploader/round-3.md) |
| 03 · Maker 作者 | [打开 H5](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/ac/studio) · Maker Creator → OC Owner | 用原 Maker 编辑器完成配置并发布可用版本。玩家可从回执进入 V2，已有 Soul 仍可用 V1 换装。 | [本角色全部图与逐步验收](03-maker/round-3.md) |
| 04 · Player | [打开 H5](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/ac/player/MAKER-TINY/v1) · OC Owner | 看懂使用许可和 Pack 权益，完成可用组合并导出，然后在 Soulidity 找到同一 OC 和衣柜。 | [本角色全部图与逐步验收](04-player/round-3.md) |
| 05 · 装备作者 | [打开 H5](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/ac/items/MAKER-TINY/v1) · Maker Creator／外部作者 → OC Owner | 官方 Base 或外部作者从现有 Maker 发出独立 Item，收件人从自己的钱包找到同一件并穿上。 | [本角色全部图与逐步验收](05-item-author/round-3.md) |
| 06 · Maker 准入审核者 | [打开 H5](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/ac/items/MAKER-TINY/v1) · Maker Creator → OC Owner | 用审核钱包确认对象、版本和素材，处理准入、暂停和撤销，并从持有人衣柜验证规则生效。 | [本角色全部图与逐步验收](06-reviewer/round-3.md) |
| 07 · 装备持有人 | [打开 H5](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/so/wardrobe/SOUL-DEMO-TINY) · OC Owner | 从资产详情或钱包进入衣柜，能看到当前槽、库存和立绘，实际替换、卸下并核对回执。 | [本角色全部图与逐步验收](07-wearer/round-3.md) |
| 08 · Pack 作者 | [打开 H5](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/ac/packs/MAKER-TINY) · Maker Creator／OC Owner → Player | 在母版的既有 Parts 上加样式，设定费用和配额，发布后由 Player 实际选用并完成角色。 | [本角色全部图与逐步验收](08-pack-author/round-3.md) |
| 09 · 二手 Soul 买家 | [打开 H5](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/so/pack/PACK-ARCHIVE) · OC Owner → Market Buyer | 卖家买过 Pack 后挂牌，买家完成交割并打开同一个 Soul 的衣柜。双方都能确认资产、凭证与私有搭配的归属。 | [本角色全部图与逐步验收](09-resale/round-3.md) |

[跨角色审计与复验](round-3-summary.md)

## 按顺序看目标画面

每组先看入口和关键决策，最后看使用结果。角色报告包含完整分支、现状截图和逐屏验收。

### 01 · 访客 · 连接钱包与浏览

1. 从市场或 Wayfinder 详情点 Connect demo wallet，选一个没有持有该 Soul 的钱包。连接后回到原页面，确认页头钱包与购买入口。
2. 在详情读挂牌状态，进入 Wardrobe 试穿。试穿不保存到挂牌资产。确认需要买入时，核对报价并签名。
3. 同一 Soul 出现在买家钱包。需要换装时开启永久衣柜，实装后刷新读回。内容授权独立核对，未获权或撤权后无法继续读取。

[连接钱包](01-visitor/round-3-prototypes/01a-connect-wallet.jpg) → [已连接非持有人详情](01-visitor/round-3-prototypes/02-connected-listing-detail.jpg) → [公开试穿](01-visitor/round-3-prototypes/03-amber-practice.jpg) → [买家保存后读回](01-visitor/round-3-prototypes/06c-owner-current-equipment.jpg)

![买家保存后读回](01-visitor/round-3-prototypes/06c-owner-current-equipment.jpg)

[完整目标图与实测](01-visitor/round-3.md)

### 02 · 上传者 · 上传并开启衣柜

1. Create Soul 中先上传、裁切并确认封面，再填角色和记忆。已有 Soul 从详情 Wardrobe 进入后补，先核对资产 ID。
2. 用对齐的 PNG 配置固定层、槽、默认款。先预览合成和确认费用，再签存储和正式开启。已挂牌的持有人先撤单。
3. 从收据直接进入同一个 Soul 的 Wardrobe。点槽、试穿、确认替换，刷新仍显示已保存立绘。卸下后槽变空，固定图层和永久衣柜保留。

[分层与槽位](02-uploader/round-3-prototypes/02-layer-setup.jpg) → [预览、费用及存储](02-uploader/round-3-prototypes/02b-preview-and-storage.jpg) → [永久开启确认](02-uploader/round-3-prototypes/03-permanent-creation-review.jpg) → [刷新后读回 Amber](02-uploader/round-3-prototypes/06-mobile-refreshed-amber.jpg)

![刷新后读回 Amber](02-uploader/round-3-prototypes/06-mobile-refreshed-amber.jpg)

[完整目标图与实测](02-uploader/round-3.md)

### 03 · Maker 作者 · 制作并发布 Maker

1. 从 Creator Studio 新建或恢复 Maker，使用原 Parts、画布和检查器配置素材。为装备槽设置默认款、容量与准入策略。
2. 发布前检查默认组合、素材和价格，再确认两阶段发布。首版可用后从同一 Maker 开启下一版草稿，核对新旧发布的版本号。
3. 回执带精确版本进入 Player。V2 可用新增设置。已经绑定 V1 的 Soul 继续从自己的衣柜按 V1 换装。

[原 Parts 工作区](03-maker/round-3-prototypes/02-parts-workspace.jpg) → [发布 V1 后创建 V2 草稿](03-maker/round-3-prototypes/01a-v1-published-v2-draft.jpg) → [V2 回执](03-maker/round-3-prototypes/06-published-v2-receipt.jpg) → [旧 Soul 仍可用 V1 换装](03-maker/round-3-prototypes/08-old-soul-v1-wardrobe.jpg)

![旧 Soul 仍可用 V1 换装](03-maker/round-3-prototypes/08-old-soul-v1-wardrobe.jpg)

[完整目标图与实测](03-maker/round-3.md)

### 04 · Player · 完成一个可用的 OC

1. 选精确的 Maker 版本并确认许可。进入原 Player 画布选造型。需要付费 Pack 时核对一次性访问费和制作条款，再回同一版本及部件。
2. 选实际可用的 Pack 样式并看到画布变化。填写身份和内容，预览导出；单独审核 Complete，查看锁定的配方和两段费用。
3. 从原请求回执进入 My Souls，找到同一个 OC。换一个 Body，刷新后核对新外观、仍在的 Pack Gear 和独立的原成图。

[Gear 样式锁定](04-player/round-3-prototypes/03-gear-pack-locked.jpg) → [购买并返回同一 V1 Gear](04-player/round-3-prototypes/03b-pack-payment-and-return.jpg) → [Complete 回执](04-player/round-3-prototypes/06b-complete-receipt.jpg) → [同一 OC 进入衣柜并使用](04-player/round-3-prototypes/07-same-oc-in-wardrobe.jpg)

![同一 OC 进入衣柜并使用](04-player/round-3-prototypes/07-same-oc-in-wardrobe.jpg)

[完整目标图与实测](04-player/round-3.md)

### 05 · 装备作者 · 发出装备并让收件人穿上

1. Maker 控制者从自己的已发布工作台发布 Base。外部作者从可访问的已发布版本进入 Item Studio，选精确 V1 和目标 Part。
2. 检查 PNG、尺寸、样式与发行政策后发布 Product。外部 Product 等 Maker 准入。回到 Product 明确核对收件人并发行独立 Item。
3. 切到收件钱包，从 Components 找到和回执一致的 Item，进入兼容 Soul 的 Gear 槽选款并确认。刷新后核对 Item ID 和立绘。

[官方 Base 的作者工作台](05-item-author/round-3-prototypes/P01-maker-entry.jpg) 或 [外部作者的已发布入口](05-item-author/round-3-prototypes/P01B-published-external-entry.jpg) → [独立 Item 发行回执](05-item-author/round-3-prototypes/P06-delivery-receipt.jpg) → [收件人选择 Gear 与确认](05-item-author/round-3-prototypes/P07C-gear-select-and-confirm.jpg) → [实际穿戴效果](05-item-author/round-3-prototypes/P08-equipped-result.jpg)

![实际穿戴效果](05-item-author/round-3-prototypes/P08-equipped-result.jpg)

[完整目标图与实测](05-item-author/round-3.md)

### 06 · Maker 准入审核者 · 审核并验证准入生效

1. Maker 控制者打开该版本的待审队列，先看 Product 或 Pack 的素材、作者、ID、版本和槽，再决定是否准入。
2. 签名前检查费用和作用范围，成功后回同一个发布对象。Product 控制者负责后续发行或暂停，Maker 审核者可撤销该条准入。
3. 切到持有人验证新选款。撤销前已装备的层保留。卸下后仍持有 Item，但不能重新装备。陈旧请求回当前对象重审。

[审核队列](06-reviewer/round-3-prototypes/01-review-queue-desktop.png) → [批准后 Product 与交接](06-reviewer/round-3-prototypes/03b-product-open-handoff-mobile.png) → [撤销签名](06-reviewer/round-3-prototypes/05-revoke-admission-mobile.png) → [持有人卸下后不可重装](06-reviewer/round-3-prototypes/07-unequipped-reinstall-blocked-desktop.png)

![持有人卸下后不可重装](06-reviewer/round-3-prototypes/07-unequipped-reinstall-blocked-desktop.png)

[完整目标图与实测](06-reviewer/round-3.md)

### 07 · 装备持有人 · 在衣柜完成一次装备变更

1. 从 Soul 详情或钱包的 Item 进入兼容衣柜。看清当前槽、立绘、Maker 样式与钱包库存的区别。
2. 选槽和来源、试穿，比较当前与候选。确认页列出变化、释放回钱包的 Item 和费用。无变化无需确认或付费。
3. 保存后从立绘、槽、库存、回执四处读回。再次替换或卸下时，只更改点名的槽。挂牌只读和撤销件各自给出可做的下一步。

[详情的衣柜入口](07-wearer/round-3-prototypes/01-soul-entry.png) → [当前与试穿并排](07-wearer/round-3-prototypes/03-try-on.png) → [确认差异](07-wearer/round-3-prototypes/04-review.png) → [实装读回](07-wearer/round-3-prototypes/05-equipped.png)

![实装读回](07-wearer/round-3-prototypes/05-equipped.png)

[完整目标图与实测](07-wearer/round-3.md)

### 08 · Pack 作者 · 发布 Pack 并让玩家实际用到

1. 从 Maker 的 Expansion Pack 进入。外部作者看到独立创作入口和准入要求，父 Maker 的已发布版本保持只读。
2. 在既有 Parts 添加样式，用合成画布看效果。分别设置访问价、Complete 价和配额。审核锁定项目、母版本、样式与条款。
3. 发布并在需要时完成 Maker 准入。买家在精确版本购买，回 Player 选到新增样式，完成后从回执打开成品 Soul。

[已发布版本的外部作者入口](08-pack-author/round-3-prototypes/p01-maker-entry.jpg) → [Part 和合成画布](08-pack-author/round-3-prototypes/p03-artwork-preview.jpg) → [Player 选用 Pack](08-pack-author/round-3-prototypes/p07-player-use.jpg) → [完成的 Soul](08-pack-author/round-3-prototypes/p08b-completed-soul.jpg)

![完成的 Soul](08-pack-author/round-3-prototypes/p08b-completed-soul.jpg)

[完整目标图与实测](08-pack-author/round-3.md)

### 09 · 二手 Soul 买家 · 买入 Soul 并核对交付

1. 卖家先买 Pack、附加并穿戴，可保存自己的搭配。挂牌审核逐槽列出要卸下的内容、资产去向和总价。
2. 买家确认同一 Soul、当前报价和交付范围。改价是独立分支，旧报价失效后重新核价。成交后回执用原成图辨认同一资产。
3. 买家拿到原 Soul、固定层和永久衣柜，使用自己的装备并可保存新搭配。卖家在原钱包找回 Pack pass、独立 Item 和历史记录。

[挂牌卸装与去向](09-resale/round-3-prototypes/p03-seller-authorize.jpg) → [改价与旧报价失效](09-resale/round-3-prototypes/p03b-seller-reprice.jpg) → [买家复核](09-resale/round-3-prototypes/p04-buyer-review.jpg) → [同一 Soul 交付](09-resale/round-3-prototypes/p05-delivery.jpg) → [新持有人使用衣柜](09-resale/round-3-prototypes/p09-buyer-uses-wardrobe.jpg)

![新持有人使用衣柜](09-resale/round-3-prototypes/p09-buyer-uses-wardrobe.jpg)

[完整目标图与实测](09-resale/round-3.md)
