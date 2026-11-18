# 装备卡槽与供货权限 · 产品设计

2026-11-18 · [可点原型](index.html) · [设置](screens/01-slot-settings.png) · [发布确认](screens/02-release-review.png) · [Maker 自带](screens/05-maker-styles.png) · [Pack](screens/06-pack-studio.png) · [创作者追加](screens/07-creator-product.png) · [第三方供货](screens/03-external-product.png) · [买家收件](screens/04-buyer-receipt.png)

范围为 Maker 确认装备卡槽后，款式和 Item 怎样进入该版本，以及创作者与卖家怎样把装备交付给玩家。原型采用现有 Animacraft 与 Soulidity H5 的配色、TINY 素材、Studio 和 Components 入口。示例对象、发布与交易均为演示。

## 为什么先定卡槽

Animacraft 的 Maker 是可复用的角色模板；发布版本确定部位、画布、默认款及兼容条件。Soulidity 的 Soul 是玩家实际持有、养成与交易的角色，读取自己的来源版本。衣柜是这个 Soul 的状态。玩家选择 Maker 基础款、使用 Pack 款式，或穿戴钱包／衣柜内的独立 Item，最终都是向一个具体槽位提交。钱包里已持有的装备、可直接选用的款式和槽里正在穿的东西，各自有独立状态。[全局角色树](../README.md) · [Soul、Pack、衣柜与交割](../Soul-Pack-衣柜与交割.md)

**先选固定部位或装备卡槽，再设供货权限。卡槽开启就自动支持同版 Maker 款式和 Pack 款式。** 卡槽上的两个独立开关分别是「Maker 发行独立 Item」和「第三方发行独立 Item」。第三方仅有关闭和开放。权限会在 Maker 发布核对页与槽位一起确认，绑定该发布版本。

| 部位状态 | Maker 自带款式 | 同版本 Pack 款式 | Maker 的独立 Item | 第三方独立 Item |
| --- | --- | --- | --- | --- |
| 固定部位 | 保留原版固定图层 | 无 | 无 | 无 |
| 装备卡槽 | 自动支持 | 自动支持 | 按槽开启，默认关闭 | 按槽开放，默认关闭 |
| 未公开的私人衣柜 | 可使用自己的款式 | 先公开准确来源版本 | 先公开准确来源版本 | 先公开准确来源版本，再按槽开放 |

- 每个可换槽保留现有容量设置，原型沿用 1–3 的 H5 上限。必需槽有已发布的可用默认款，可选槽可留空。兼容的几种来源共享该槽容量与配方规则。例子里 Gear 容量为 1，换上 Pack 头饰时按既有规则替换原来占位的装备。
- 开新槽只登记可用的供货来源。实际 Pack、Product 和 Item 分别通过各自的操作发布或发行。第三方开放后，任何钱包校验通过可直接发布该版本与槽位的独立 Item Product。第三方发布 Item 的权利与 Pack 激活权分别判断。
- Pack 首发建议由 Maker 控制钱包发布或激活，沿现有 Pack Studio 的配置。合作 Pack 作者可准备素材与草稿，来源 Maker 按既有激活授权接手。H5 现有 demo 的 Pack Studio 允许已连接钱包提交兼容版本草稿，生产候选的激活另验 Maker 权限。新版 H5 要清楚写出当前发布人和激活权限。[H5 Pack Studio 与落账](https://github.com/redefine-digital-labs/soulidity-h5/blob/c3d332e/src/animacraft.jsx#L315) · [候选合约](</Users/naoernue/Documents/ChatGPT/soulidity 合约/release/contract-journey/contract-verification/pack-soul-candidate-20261117/move/animacraft_v8_runtime/sources/runtime_v8.move:2473>)
- 确认开启衣柜后永久有效。修改槽结构、默认款、来源权限等进后续版本。V1 已绑定的 Soul 和已发布权益继续按 V1；同名的 V2 装备、新 Pack 和已有 V1 版本互相独立。旧版已有可用来源按其发布事实保留，默认关闭用于新增槽位／发布策略。私人 Soul 在 Manage 里完成养成后可保留私人用法，选择公开时从现有「Publish wardrobe source」入口确认原绑定版本和同一组权限。[H5 现有私人转公开入口](https://github.com/redefine-digital-labs/soulidity-h5/blob/c3d332e/src/soulidity.jsx#L855)

## 四条供货路径

| 来源与操作者 | 操作路径 | 最后交付给玩家什么 |
| --- | --- | --- |
| **Maker 自带** · Maker 创作者 | Creator Studio → Components 复用现有素材 → 选目标 Part 的款式与默认 → Composable Items 确认槽 → 发布 Maker | 玩家从同版 Soul 衣柜选择 Maker 款式；记录引用与选用状态。单独同名 Item 如有发行，另有实例 ID。[原型](index.html#included) |
| **Pack** · Maker 或合作作者 | 从已发布 Maker 的目标版本打开现有 Pack Studio → 选一个或多个自动兼容的槽 → 加入对齐 PNG 款式，沿用价格、访问和现有额度 → 有权钱包激活 → 发布结果链接回对应版本和 Pack | 玩家为自己持有的兼容 Soul 买付费 Pack，获得绑定该 Soul 的 Pass，从该衣柜选款。另一只 Soul 的资格独立，转售由买家继续使用该 Soul 的 Pass。[原型](index.html#pack) |
| **创作者追加** · Maker 控制钱包 | 从 Maker 的 Composable Items 打开 Item Studio，带入精确版本 → 只选打开 Maker 发行的槽 → 选用已有 Maker 款式发行 Base Item，或用新对齐 PNG 建官方来源的独立 Product → 发布定义 → 选钱包发行 | 发行回执有独立 Item ID。可发给玩家钱包，或先发给创作者钱包作为库存。当前 H5 Base 路径取既有样式，新 PNG 的官方归类和权限门禁是本设计待补项。[原型](index.html#creator) |
| **第三方** · 独立创作者 | Item Studio 发现公开 Maker 版本 → 查找开放的槽，显示画布、素材规范和默认样例 → 提交 PNG，验证精确 Maker／Release／Part、画布和安全的文件格式 → 直接发布 External Product → 选钱包发行 | 通过门禁后直接拿到 Product，作者从商品页独立发行。若目标关闭、是固定部位或素材不合格，页面说明原因并可换合适目标。Maker 仍控制目标的接入政策，发行者控制自己的 Product。[原型](index.html#external) |

**两个交付动作。** 发到指定钱包时，收件人从 My Souls → Components 打开相同 Item ID、来源、目标版本、槽与持有人。自营卖家发到自己钱包后，由该实例详情进入现有 Sell 流程，设价、确认、挂牌，买家在 Market → Components 成交，实例进入买方钱包。普通持有人出售已有 Item 与这条挂牌路径相同。成交和卖家收益沿用现有入口。商品定义页应有可发行的状态、发行记录和「查看已发行实例」，让卖家能从 Product 连到自己的库存。批量发行、预售和另一套商品交易工具留在现有独立规划。[发行到收件实拍](https://github.com/redefine-digital-labs/soulidity-h5/blob/b39958a6ad8b659cbdd0af178b77ef4171e5a148/docs/role-runs/05-item-author/ecosystem-v2/wardrobe-handoff-2026-11-17.md) · [独立组件交易证据](https://github.com/redefine-digital-labs/soulidity-h5/blob/9a4322fed690d55a353feeee7f7400cca3da7502/docs/role-runs/17-component-trader/ecosystem-v2/wardrobe-round1/README.md) · [上架原型](index.html#sale)

## 状态与归属

| 动作或状态 | 供给侧之后能做什么 | 玩家已有资产如何处理 |
| --- | --- | --- |
| 发布 Product | 控制者可发行 Item；发布完成时库存为零 | 玩家在真正发行或成交后收到独立 Item |
| 暂停或归档 Product | 暂停可恢复；归档终止后续发行。当前 H5 还会拦暂停／归档的 External Product 新装 | 已装保留，持有人可卸下。钱包里的独立 Item 按现有交易规则判断 |
| 历史准入已撤销 | 拦对应旧 Product 的新发行。开放新版本或另外发布兼容件有独立版本和 ID | 已装留在原槽，随 Soul 换手保持；卸下或取回后按当前准入判定新装。独立交易按实例状态判断 |
| 把 Item 转入 Soul | 当前钱包的独立挂牌入口关闭 | 进入该 Soul 后，无论收纳或穿戴均随 Soul 交付。要保留可取回装备，卖家挂牌前从衣柜取回钱包 |
| Maker 发新版 | 新供货选择目标版本与可用槽，用原版本校验存量 | 已有 Soul 和原 Pack、Item 继续读原版本。同钱包有两只 Soul 时也逐只判定 |

[撤销历史实跑](https://github.com/redefine-digital-labs/soulidity-h5/blob/8523c95/docs/role-runs/06-reviewer/ecosystem-v2/c03/README.md) · [最新 H5 放置门禁](https://github.com/redefine-digital-labs/soulidity-h5/blob/c3d332e/src/equipment.js#L65)

## 现有实现与下一轮原型的边界

- **已验证的 H5 路径。** Composable Items 已能设部位固定／可换。Pack Studio 已按已发布版本过滤可换 Part。Item Studio 已有从 Maker 款式发布 Base Product、上传 PNG 直发 External Product、单独发行至钱包。钱包 Components、独立挂牌、衣柜和交割均已有路径；本轮优先沿用这些入口。[H5 冻结版证据](https://github.com/redefine-digital-labs/soulidity-h5/blob/d2927064d4e127f7fafac23285d3a2f06d4e3b54/docs/role-runs/integration/clarity-20261117/final-entry/README.md)
- **待产品实现。** 同一 Maker 发布页显示四种来源、按槽设置新发行规则、发布确认固定权限、Item Studio 按入口预选版本和槽、官方新 PNG 来源、外部作者可见性与资格说明、发到自己后直接带到同一 Item 的挂牌入口。若实现进 H5 与正式产品，前端和发行／发布时都读同一版的策略。历史版本保持实际支持范围。候选合约已有按 Part Profile 判断 Pack 与外部供货的入口，正式发布前须单独映射与验收。[候选合约的部位策略](</Users/naoernue/Documents/ChatGPT/soulidity 合约/release/contract-journey/contract-verification/pack-soul-candidate-20261117/move/animacraft_v8_runtime/sources/runtime_v8.move:6702>)
- **对应产品角色。** Maker 设置和发布用 03；官方与第三方 Item 供货用 05；已有撤销和旧记录用 06；Pack 作者用 08；卖家与买家收件用 17，接 07 的衣柜与 04 的选用。此轮设计不需要另外为逐件审核画流程。现有角色树的认证项保留历史标记。[任务台账](../任务台账.md)

## 两轮验收清单

1. **设置与门禁。** 先把 Face 从固定改为可换，立即显示 Maker 自带和 Pack。再改回固定，Pack、官方 Item 和第三方路径均识别固定不可用。Body 关闭第三方但仍可用 Pack，Gear 可对第三方开放。把 Body 的官方发行关掉，Pack 仍可用。预览发布检查每槽的来源与容量，发布后示例 V2 权限只读。
2. **供货和交付。** 用另一个浏览器会话重新打开原型，从设置发布 V2。官方路径从已有款式建 Product，指定另一钱包发行，读回同一 ID。第三方路径先选已关闭的 Body，验证不能发，再选开放的 Gear，提交有效 PNG 后直接发布，发到自己钱包、挂牌、买家接手同一 ID。Pack 用独立草稿验证一个兼容的槽，确认生成 Pack 记录。正式 H5 实现再用两个钱包复验真实的权限、兼容、撤销、报价以及原 ID 回执。

原型已在两个新 Chrome 会话完成两轮。1440 像素验证开槽、来源权限、容量及发布确认。390 像素验证四条入口、有效和损坏 PNG、指定收件、先发后售与同一 Item ID，均无页面错误或横向溢出。截图来自本次演示，正式产品与合约验收另行记录。
