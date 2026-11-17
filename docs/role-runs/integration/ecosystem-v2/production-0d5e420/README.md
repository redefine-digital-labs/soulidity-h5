# Pack、衣柜、撤销与公开橱窗的正式工程交接

2026-11-17 已接到前端、SDK 和合约配套实现及正式域名上线授权。集成负责已验 H5 对照、实际差异和候选复验。正式工程分别由 Soulidity 用户旅程、管理装备、交易结算、Animacraft 发布与 Player 负责，发布任务负责原正式工程的部署和回退。已接收正式工程隔离源码，当前交接基于下表记录的源码及官网 HTTP 字节，新规则的配套构建与链上候选仍在实现。

| 可复验对象 | 固定输入 |
| --- | --- |
| 产品规则 | `6942c3c54d2c2b8a7663789d860715e2a1765962` 的「Soul、Pack、衣柜与交割」。 |
| H5 产品参考 | `0d5e420d8bfe4ea8b9a0705c27c4e17405c82a69`，父提交 `9b91ed4d299f472ee5dd73096046b599fa4b1bd4`。原归档 368 文件，SHA-256 `b298745cc805b0495e6c9249b9d5573de4311987faef015f7676801fd0a051ab`。 |
| H5 两轮 | 首轮 `ffe1b2767c81cb03dde69295f699215480f565de`、独立第二轮 `c1a0ab2`，发布准备 `ce73db24568f70fb8bb3a66ae8f9e0da7bcad5cc`。两轮为 Chrome 157 和浏览器本地演示账本。 |
| 官网现状 | `https://www.soulidity.ai/` 与 /market、/my-souls、/integrations/animacraft 返回同一入口 `/assets/index-CBtk3R9Y.js`，SHA-256 `d72e2baaa12d01872694c12e69d1ec7c5ec936d99008bc57419109ba3c87ade0`。原发布回执标记部署 `dpl_HDf7bk4wFT42ENC9cqkryWJ3mUow`，本次只读 HTTP 未重新验证 Vercel 部署 ID。 |
| 正式工程源码基线 | 用户旅程工程提供的本轮隔离目录为 `/Users/naoernue/Documents/ChatGPT/soulidity minimac/local-refactor/user-journey-delivery-20261017/j24-pack-production-20261117/source`，新冻结提交 `e8afd0a2193cf2c7c0a8a23c23f5f4db2a4b3bc2`。责任方确认复制自现网 `j24-h5-website-journeys-20261110.ZbGx7SYt/source`。17 个相关文件已读取并记录散列、HEAD 是否一致，新的构建与部署对应关系由正式工程提供。verified-product `ed4da60c` 和 canonical `e3cd2e05` 的先前对照另外留在源码读回中。 |

[首轮及原包](../pack-showcase/round-1/README.md) · [独立第二轮](https://github.com/redefine-digital-labs/soulidity-h5/blob/c1a0ab2/docs/role-runs/journey-entry/ecosystem-v2/evidence/unified-0d5e420/README.md) · [官网读回](official-readback.json) · [路由和组件映射](route-map.json) · [源码定位与散列](source-readback.json)

| 已验 H5 路径和行为 | 正式站现有入口、可复用组件和待配套实现 |
| --- | --- |
| 付费 Pack，`#/so/pack/{packId}/{soulId}`。指定当前持有的兼容 Soul，购后显示 Available for this Soul。另一只同钱包兼容 Soul 仍需购买。 | 正式站 /market 当前源码有 Souls、Collections、Components 三种市场，/souls/{id} 的 Wardrobe 中有 Browse Pack access，读取钱包已有 Pass。复用 NativeWardrobePanel、native-equipment-pack.ts、packSelectionEligibility 与已有 Maker 精确版本读回。工程需提供真实 Pack 商品入口和 Soul 绑定购买交易，再接入现有市场。最终 URL 由正式路由实现确认，当前尚无 Pack 路由可作为已上线入口。 |
| 衣柜与交割，`#/so/wardrobe/{soulId}`、`#/so/soul/{soulId}/sell`、`#/so/soul/{soulId}`。双方同一交付清单，保留原穿戴和收纳。 | 正式站 /my-souls、/souls/{id} 的 Wardrobe、/souls/{id}/sell、/souls/{id}/sell/authorize、/souls/{id}/buy。复用 NativeWardrobePanel、NativeListingQuote、NativeListingRecovery、NativePurchaseRecovery 和现有 operation adapter 的签前重查与恢复。当前 selectedSoulEquipmentPlan 会生成全卸装计划，SDK 的 buildSelectedAnimacraftSoulSaleV8Tx 使用 closeBinding:true，卖出页写 Equipment is not included。需由新合约和对应 adapter 支持同一 Soul 持续拥有衣柜、Pass、收纳和实穿，报价提交覆盖精确清单及版本。 |
| 撤销准入，`#/ac/product/{productId}`、同一 Soul 衣柜。已有有效穿戴可读、换手保留，卸下后按当前准入拦截重装和旧商品新发行。 | 正式站 /souls/{id} 的 Wardrobe 可复用 native-equipment read、equipment-eligibility 的当前 admission 校验、equip/unequip adapter 和原交易恢复。需合约区分保留历史穿戴与新装，交易及读取保留相同实例，卸下确认先提示将无法重新穿戴。正式撤销及发行控制入口由 Animacraft 工程确认。本轮尚无对应正式撤销入口及当前 mainnet ABI 读回。 |
| 公开橱窗，`#/so/soul/{soulId}/wardrobe`。当前主人开关，挂牌时访客只读试穿，刷新不改变搭配和账本，成交自动关闭。 | 正式站 /souls/{id} 已有 Wardrobe 标签及 NativeOriginalPreview、NativeEquipmentPreview、原图和当前外观读回。该基线在此处无 Public Showcase 开关和公开试穿能力。工程需在真实 owner/ownership epoch 和挂牌状态上持久化开关，成交原子关闭，保持公开内容权限。槽位选择、公开样式和渲染可复用已有组件，受保护样式继续按其已授权读取规则。 |

H5 的 `src/equipment-ui.jsx` PackOffer 和 `src/equipment.js` soulPackPass/soulPackCompatible 对照正式购买入口。H5 的 `src/model.js` packQuoteIssue 在准备和执行均核对 Soul、持有人、精确 Maker release、报价版本及价格。付费 Pass 使用资格直接归目标 Soul，买方使用该 Pass 不依赖卖方钱包原 Maker 资格。免费 Pack 和 Maker 权益维持各自既定规则。

正式基线的 PackPassV8 客户端 BCS 只有 release_id、root_id/root_version/root_content_commitment、holder、paid_atomic 等字段，当前发现方式为 AddressOwner 和 holder。这个 schema 尚未表达目标 Soul ID。工程需核对当前主网定义、选择可追溯的新绑定/迁移表示，并保持原钱包 Pass 和历史付款回执。存量钱包 Pass 不自动指定 Soul。兼容升级需要保持已有 struct 布局与 public 函数签名，新增表示须与对应 SDK、ABI 和已部署谱系一致。 [Sui 升级兼容规则](https://docs.sui.io/develop/publish-upgrade-packages/upgrade)

H5 的 wardrobeDelivery 覆盖永久衣柜、原 Pass、实穿位置和收纳 Item，`src/trade.jsx` 在挂牌和买入前展示，执行时比较完整清单。真实实现须在合约边界核对同一 Soul、对象版本或等效修订、持有人、报价、交付清单及对应资产实际归属。撤单后可取回卖家希望保留的 Item，再重新挂牌；旧报价与旧交易继续按原摘要查回。

H5 的 setShowcase 校验当前持有者和持有 epoch，执行 Soul 买入时设 showcaseOpen=false。公开预览只在合适的已挂牌、已开放及可读来源中出现。原图、当前穿戴、公共预览和保存的私有搭配对应不同数据读回，成交后买方进入自己的衣柜仍能使用其已随 Soul 交付的资产。

[逐条复验输入](acceptance-cases.json) 记录四条路径的成功及失败例。共同演示样例是 SOUL-DEMO-TINY、PACK-ARCHIVE、PASS-00104、ITEM-BODY-B、ITEM-GEAR-C、ITEM-00113、ITEM-00115。C03 为 PRODUCT-00102 与 ITEM-00105。这些 ID 均来自演示账本。正式验收应在同一份实际对象映射中固定 A/B 地址、Soul ID、Pack release/Pass ID、Item ID、交易摘要和更新前后版本，之后的各方沿用。

当前交接未取得已配套新规则的正式候选提交、部署地址、当前链上对象集合或 unsigned 交易。无法从演示的 4.00、13.00、14.00 和 0.02 推导真实交易价格与 gas。逐笔执行单应由真实候选生成，注明 mainnet、A/B 发起地址、币种类型及精度、准确原子金额、目标与版本、依赖对象、gas 报价与预算、有效期、交易摘要及 dry-run 结果，然后交授权持有人签名。成功后在正式域名用原摘要查询交易 effects、余额变动和 A/B 对同一对象的冷刷新读回。 [Sui 模拟发布与费用说明](https://docs.sui.io/develop/publish-upgrade-packages/deploy)

本次官网 HTTP 入口读回通过。Chrome 157 首次直接访问 /market 在 15 秒内未达到 DOMContentLoaded，重试收到 HTTP 200 后等待 main 超时；/my-souls 则读到页头和 Loading，实拍已人工核对，业务页尚未验证。现场留在 [浏览器读回](browser-readback.json) 与 [390px 实拍](my-souls-390.png)。正式候选浏览器验收继续实际验证渲染、四条业务和 320/390 px。 [当前工作状态](status.json)

正式前端第一次入口增量已独立复核：Soul 目标选择器、衣柜直链和详情回归共 **78/78** 通过，六个输入文件在运行前后散列一致。该源码仍在实施，组件测试采用读取与钱包替身，四路径链上验收仍等待配套候选。见 [增量复核记录](frontend-iteration-1/README.md)。

买方换用自身 Maker 资格后的非实例化 Base 穿戴读取已完成一次合约交叉核对。负责人确认原 selection 资格引用需要随之同步，工作树中已出现对应同步和 commitment 重算；正反 VM、protected witness 与 Receiving 组合验证尚待提交。该项继续遵守 Maker 资格独立规则，见 [实施中读回与待验证项](implementation-readback.json)。

同一记录还保留两项负责人已确认、工作树已修的联动：M02 将历史已穿戴 External 的读取与新装准入分开，同时保留原锁、实例、来源和托管身份校验；M03 在 Base/External 返回衣柜前强制核对原父装备、selection、class 与 epoch，阻止同钱包错父 loadout 的锁被带回原衣柜。当前仅完成源码交叉读回，两项实际 VM 正反例及最终冻结候选均待验证。
