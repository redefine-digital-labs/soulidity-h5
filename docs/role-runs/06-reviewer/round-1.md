# Maker 准入审核者 · 第一轮

2026-11-09（莫斯科时间）实测 v1.3.1，基线 `4709aaa97cb7dee0f0c2dd90f5c3ed057ef1e770`。本地 HTTP 实际返回的 `app.js` SHA-256 为 `4cd0f938934419c9ea4d339761c8d7ed5ae94929074b19982d0660660adda6ab`。

- [原私有 H5 入口](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/ac/items/MAKER-TINY/v1)已用登录会话只读打开，确认 `MAKER-TINY · V1`、`OPEN` 和页脚 `v1.3.1`。
- [本地复验入口](http://127.0.0.1:8766/#/ac/items/MAKER-TINY/v1)。在本工作树运行 `python3 -m http.server 8766 --bind 127.0.0.1 --directory dist`。用新的 Chrome 浏览器配置或无痕会话，同一会话内通过页头切钱包，以保留同一套演示账本。
- 截图来自独立 Chrome 156.0.8078.80 会话（1440 × 1050，部分为整页截图）。发布、签名、购买和装备均通过本地 H5 操作，使用模拟余额。账本只读核对 ID、归属和版本。主流程无页面错误，`npm test` 的 16 项模型测试通过。

| 页头演示钱包 | 地址缩写 | 本轮用途 |
| --- | --- | --- |
| Maker Creator | `0xcacacaca…cacaca` | 控制 `MAKER-TINY`，审核 Product 和 Pack，发布 V2 |
| Market Buyer | `0xd4d4d4d4…d4d4d4` | 外部 Product 发布者及发行控制者，也用于观察 Pack 暂停时的新买家视角 |
| NFT Holder | `0xb2b2b2b2…b2b2b2` | 外部 Pack 发布者和报价控制者 |
| OC Owner | `0xa1a1a1a1…a1a1a1` | V1 Soul `SOUL-DEMO-TINY` 持有人、Item 收件人和 Pack 买家 |

所有请求均保留默认模拟结果 `Approve and confirm`，按页面阶段点 `Approve and continue`。下文 ID 为本轮实际生成值，复验时以当前结果页为准。

## 1. 外部 Product 交给 Maker 审核

1. 打开 Item Studio V1，切到 **Market Buyer**。选择 `External Item` 和 `Gear`，填写 Product 名 `Reviewer Signal Component`、Style 名 `Reviewer Amber Signal`，上传 `dist/assets/wardrobe-demo/signal-amber.png`（800 × 800）。依次点 `Review Item Product`、`Prepare storage and publication`，确认三阶段并打开 Product。
2. Product `PRODUCT-00102` 为 `Pending · Active`。发布者能看到 PNG，`Review issuance` 禁用，页面无开放和认证准入按钮。切到 **Maker Creator**，从 V1 Item Studio 的 `Wallet Item Products` 打开该记录。核对 PNG、`MAKER-TINY · V1`、Gear 和 Product ID，点 `Review open admission` → `Continue to wallet review`。
3. 在 `REQ-00103` 切回 **Market Buyer** 并刷新同一请求页。页面显示 `Switch to the preparing demo wallet`，没有确认按钮，Product 仍为 `Pending`。切回 **Maker Creator** 确认，请求成功，Product 变为 `Open`。
4. 切回 **Market Buyer**，在 Product 详情选择 **OC Owner** 为收件人，点 `Review issuance` → `Continue to wallet review` 并确认。请求 `REQ-00104` 交付 `ITEM-00105`，Item 详情显示持有人为 **OC Owner**、来源 `MAKER-TINY · V1`。

验收通过。外部发布者无法代替 Maker 控制者审批或抢先发行，Maker 控制者也没有该 Product 的发行入口。[V1 入口](01-v1-entry.png) · [发布者待审](02-product-publisher-pending.png) · [Maker 审核弹窗](03-product-review.png) · [发布者打开审核请求](04-product-request-wallet-lock.png)

## 2. 外部 Pack 交给 Maker 审核

1. 切到 **NFT Holder**，打开 `#/ac/packs/MAKER-TINY/v1`。确认 `Compatible Maker release` 为 V1，目标 Part 选 Gear。填写 `Reviewer Signal Pack V1` 和 Style `Reviewer Teal Signal`，上传 `dist/assets/wardrobe-demo/signal-teal.png`（800 × 800），把一次性访问价设为 4.50，保留 `Unlimited free` 的 Complete 政策。
2. 点 `Review Pack publication` → `Publish Pack`，确认两阶段后打开 `PACK-00107`。发布者能看到 PNG，但没有准入和购买按钮。切 **OC Owner** 去 `#/so/market/packs`，待审 Pack 没有上架。
3. 切到 **Maker Creator**，从 Pack Studio 的 `Published Packs` 打开该 Pack。详情显示 Pack ID、V1、发布者、费用和 Style 名。审核者的 Style 卡只显示 `Preview unlocked with access`，没有 PNG。点 `Review Pack admission`，签名页 `REQ-00108` 的 `Target` 仅显示 Pack 名称。
4. 在签名页切回 **NFT Holder** 并刷新同一请求页。只显示 `Switch to the preparing demo wallet`，无法确认，状态仍为 `Awaiting Maker admission`。切回 **Maker Creator** 确认后，**OC Owner** 可以在 Pack 市场打开并购买。签名 `REQ-00109` 后得到 V1 凭证 `PASS-00110`，账本费用为 4.50 demo USDC。

权限及上架验收通过。待审素材预览和签名目标核对存在缺口。[发布者看到 PNG](05-pack-publisher-pending.png) · [审核者详情](06-pack-review-no-preview.png) · [签名目标](07-pack-signing-target.png) · [发布者打开审核请求](08-pack-request-wallet-lock.png)

## 3. V1 和 V2 隔离

1. **Maker Creator** 打开 `#/ac/maker/MAKER-TINY/composable`，将 `Third-party Item admission` 改为 `Certified only`，保留 Gear 为 Wardrobe Slot。点 `Publish` → `Continue to publish` 并确认两阶段。`REQ-00111` 发布 V2，V1 保持 `OPEN`。
2. **Market Buyer** 从 `#/ac/items/MAKER-TINY/v2` 重做第 1 节发布步骤。使用同名 Product、Style `Reviewer V2 Teal Signal` 和 `signal-teal.png`。V2 的 `PRODUCT-00113` 独立待审。**Maker Creator** 打开 V2 Product 只看到 `Review certified admission`；V1 已有的 `Open` 未迁移。回到 `#/ac/items/MAKER-TINY/v1`，选择器仍为 V1，但右栏同时显示 V1 和 V2 的同名记录。
3. **OC Owner** 从 `#/ac/player/MAKER-TINY/v2` 点 `Start making` → `Identity`，将 OC Name 设为 `Reviewer V2 OC`，再点 `Export & Complete` → `Player Complete` 并确认两阶段。`REQ-00114` 交付 `SOUL-00115`。在 V2 Wardrobe 选 Gear，V1 Item 行显示 `Different Maker or release`，`Select Style` 禁用。
4. 直接打开 `#/so/wardrobe/SOUL-00115/PACK-00107`。V2 的 `Choose Expansion Pack` 无此 Pack，页面显示 `No Packs target this exact Maker version`。返回 `#/so/pack/PACK-00107` 可见同一钱包 `Access held`，其 Wardrobe 入口只有 V1 TINY Starfarer，`Open compatible Player` 也进入 `#/ac/player/MAKER-TINY/v1`。

写入和资产兼容性验收通过。V1 入口的 Product 列表混排了两个版本，卡片底部有版本标注。[V1 列表混排](09-v1-list-mixed-releases.png) · [V2 衣柜拒绝 V1 Item 和 Pack](10-v2-wardrobe-isolation.png)

## 4. 暂停发行、永久撤销和重装

1. **OC Owner** 打开 `#/so/wardrobe/SOUL-DEMO-TINY` 并选择 Gear。对 `ITEM-00105` 点 `Select Style`，选择 `Reviewer Amber Signal`、颜色 `Original`，点 `Try component`。依次点 `Review & apply look`、`Review equipment request` 并确认。`REQ-00116` 成功后返回 Wardrobe，点 `Unlock private loadouts`，保存 `Reviewer Gear Before Revoke` 并确认两阶段。
2. **Market Buyer** 打开 V1 Product，点 `Pause issuance` → `Continue to wallet review` 并确认。请求 `REQ-00119` 后显示 `Paused`，`Review issuance` 禁用。切 **OC Owner** 重开 V1 Gear，当前 Item 保留，`Select Style` 禁用并提示暂停。回到 **Market Buyer** 的 Product 页恢复发行，`REQ-00120` 后发行与新选择入口均恢复。
3. **Maker Creator** 打开 V1 Product，点 `Review revocation`，核对永久提示、ID 和 Maker 版本，再确认 `REQ-00121`。详情变为 `Revoked`，没有重新准入按钮。切到 **Market Buyer**，`Review issuance` 禁用。
4. **OC Owner** 刷新 V1 Wardrobe，Gear 仍显示原 Item 和撤销提示。改 Body 为 `Arctic Vanguard B` 并确认 `REQ-00122`，Gear 保留。回到 Gear 点 `Unequip Gear`，按步骤 1 的换装流程确认 `REQ-00123`。刷新后 Gear 为 `Current · Empty`，原 Item 仍在 **OC Owner** 钱包，`Select Style` 禁用。
5. 解锁私人 loadout，点该套装的 `View` → `Apply to Soul`。复核弹窗提示 `External Product admission was revoked for this release`，`Review equipment request` 禁用。最后以 **Maker Creator** 打开同名 V2 Product，确认它仍为 `Pending`，用认证准入确认 `REQ-00124` 后 V2 变为 `Certified`，V1 仍为 `Revoked`。

验收通过。暂停可恢复，撤销后已装备层保留到持有人主动卸下。直接重装和从 loadout 重装均被阻止。[暂停发行](11-product-paused.png) · [撤销确认](12-product-revoke-review.png) · [刷新后保留](13-wardrobe-revoked-retained.png) · [卸下后直接重装被拦](14-wardrobe-revoked-reinstall-blocked.png) · [从 loadout 重装被拦](15-loadout-reapply-blocked.png)

## 5. Pack 暂停购买

1. 打开 `#/ac/pack/PACK-00107`。**Maker Creator** 没有暂停报价入口。切到发布者 **NFT Holder**，点 `Pause new purchases` 并确认 `REQ-00125`。**Market Buyer** 打开该 Pack，显示 `New claims paused`，购买入口消失。
2. 切 **OC Owner**，核对同一张 `PASS-00110` 和 `Access held`。点 `Open Wardrobe · TINY Starfarer` → `Attach Pack definition`，确认 `REQ-00126`。返回后点 `Choose slot for this Style` → `Reviewer Teal Signal` 并提交换装，`REQ-00127` 成功。切回 **NFT Holder** 恢复购买，`REQ-00128` 后 **Market Buyer** 重新看到 `Review Pack purchase`。

验收通过。暂停期间无法购买新凭证，原凭证可用于附加和换装。[暂停与原凭证同屏](16-pack-paused-access-held.png)

## 6. 同一钱包兼任发布者和控制者

另开干净会话。在 `#/ac/items/MAKER-TINY/v1` 保持 **Maker Creator**，将默认 Product type 改为 `External Item`，目标选 Gear，上传 `signal-teal.png`，使用 Product 名 `Reviewer Same-Wallet External` 和 Style 名 `Reviewer Own Signal`，按第 1 节确认发布。生成的 External Product 进入 `Pending`，同一钱包随即能点 `Review open admission` 并签名，状态变为 `Open`。账本的发布者与审核请求签名者均为 `creator`。此会话从初始序号开始，截图 ID 与主流程重复。

外部钱包代审被拦截。同一钱包同时是 Maker 控制者时，基线允许自审标为 External 的 Product。按「发布者不得代审」的严格验收口径，此边界失败。[同钱包待审](17-same-wallet-external-review.png) · [同钱包准入成功](18-same-wallet-external-approved.png)

## 第二轮独立复验

| 操作 | 复验时核对 |
| --- | --- |
| 在干净会话以不同于 Maker 控制者的钱包发布 V1 Product 和 Pack。由 Maker Creator 发起准入，再分别切回发布者并刷新同一 `#/request/<ID>`。 | 发布者仍无法确认，记录保持待审。切回 Maker Creator 后仅可签原请求。 |
| 以 NFT Holder 上传待审 Pack 的 PNG。以 Maker Creator 打开详情并点击 `Review Pack admission`。 | 核对审核者能否在购买前看到实际 PNG，以及签名前能否核对 Pack ID、Maker ID 和精确版本。第一轮分别只有占位提示和 Pack 名。 |
| 保持 V1 为 `OPEN`，发 V2 `Certified only`。两个版本各发同名 Product，打开固定 V1 Item Studio，并尝试给 V2 Soul 使用 V1 Item 和 Pack。 | 核对列表是否按版本区分。核对 V1 只接受原版本资产，V2 无法选 V1 Item 或附加 V1 Pack。撤销 V1 后，V2 仍能独立认证。 |
| 先装备 Item 并保存 loadout。暂停后检查发行、已装备层和 `Select Style`，恢复后撤销，刷新、更改 Body、卸下 Gear，再分别尝试直接选择和应用 loadout。 | 暂停和撤销期间均禁止新发行及新装，现有 Gear 可保留并卸下。撤销后两个重装入口均被拦截，钱包仍持有 Item。 |
| OC Owner 先购 Pack，再由 NFT Holder 暂停。分别以 Market Buyer 和 OC Owner 打开详情。 | 新买家无法发起购买，原凭证 ID 保留且可在 V1 Soul 附加和换装。恢复后购买入口出现。 |
| 用 Maker Creator 发布类型为 `External Item` 的 V1 Product，直接尝试审核该 Product。 | 严格验收要求同一钱包不能完成发布与外部准入两步。第一轮同一钱包可签名并得到 `Open`。 |
