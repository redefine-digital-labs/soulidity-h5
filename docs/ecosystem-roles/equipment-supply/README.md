# 装备槽、OC 养成与开放市场

[打开交互原型](index.html) · [桌面槽位详情](screens/slot-spec-desktop.png) · [手机槽位详情](screens/slot-spec-mobile.png)

本页是产品设计原型。Animacraft 负责可复用的 Maker 版本和创作工具，Soulidity 负责持有人、衣柜及交易。槽位规格是两端的共同依据。一个公开规格可以被多个角色采用，任何作者都可按该规格制作、直接发布和发行装备。一次发行生成带唯一编号和一种确定款式的 Item with Style。上架时以实例为出售对象。

## 2026-11-19 衣柜存取与最终外观

在 [Wayfinder 衣柜](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/so/soul/SOUL-WAYFINDER/wardrobe) 选款后，Review outfit 会并排展示当前肖像和确认后的效果。试穿不改挂牌。持有人确认后，详情主图、My Souls、Collection 成员和市场卡片均读取同一套已穿装扮；历史成交回执保留交易时的外观。开启前可以查看个人钱包和衣柜状态，开启后可存入或取回独立 Item。存入不改变穿戴，卸下回到衣柜，直接从身上取回则同时移回钱包。

Maker 作者可在 Components 的 Item thumbnail PNG 区域设置或还原单独的 Item 图标。Player 使用 Part、Item、Style 缩略图选择。已发布版本按各自的图标和实际穿戴图层渲染。[桌面与手机验收和截图](https://github.com/redefine-digital-labs/soulidity-h5/tree/e5b57f8/docs/item-custody/wardrobe-appearance)

## 2026-11-19 H5 入口与状态验收

| 场景 | 入口和玩家可执行的动作 |
| --- | --- |
| 管理本地 Maker | [Creator Studio](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/ac/studio) → 选择 Maker Creator 钱包 → 自己的 Maker → Manage。未发布草稿可以继续编辑或确认删除，取消会保留草稿与检查点。 |
| 管理已发布 Maker | [TINY V1 管理](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/ac/maker/MAKER-TINY/manage)。选具体版本，Active 可暂停或归档，Paused 可恢复或归档。归档不可逆，停止该版本的新授权和 Mint。已有 Soul 和已解锁资产保留；作者可以用当前工作副本起草下一版，或单独删除本地修改。 |
| 在 Soul 上直接换装 | [Wayfinder 衣柜](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/so/soul/SOUL-WAYFINDER/wardrobe)。选身体、嘴、眼睛、头发或装备槽，在原角色上试穿。挂牌暂时锁住保存；撤单或接手后可将所选款式保存到该 Soul。 |
| 在 Maker 中加载 Pack | [TINY Player 的 Packs](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/ac/player/MAKER-TINY/v1/packs)。选 OC Owner 钱包，可看 Pack 简介、免费试看一个样款，再为持有的兼容 Soul 付款；回执中的 Open Pack Maker、卡片上的 Load Pack 均能打开完整款式与衣柜入口。[Soulidity 市场入口](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/so/market/packs)沿用同一份 Soul 权益。 |
| 再玩已买的 Pack | [Soul → Packs](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/so/soul/SOUL-DEMO-TINY/packs) → Open Pack Maker。一次解锁后可重复进入原版本。挂牌期间可看、可试穿，撤单后才能保存改装。Soul 换手后，新持有人从同一个入口打开；原钱包的付款回执保留，已售 Soul 的权益随之转走。[桌面与手机实测](https://github.com/redefine-digital-labs/soulidity-h5/tree/005f996/docs/item-custody/dressing-room) |

桌面和手机分别使用独立模拟钱包状态重放，包含草稿删除确认、历史版本、试穿还原、付费后的可见性，以及取出赠品后转卖 Soul。[实际截图与重放说明](https://github.com/redefine-digital-labs/soulidity-h5/tree/722f9bc/docs/item-custody/dressing-room)

## 当前设计基线 · 2026-11-18

**最小流通单位是 Item with Style。** 一个设计可以有蓝、金两款；发行蓝款得到的那一件只能以蓝款移入钱包、衣柜和市场。独立编号、槽规格、Style 和外观引用在发行时固定。单张素材、可反复切换的自带款式、槽规格均不构成一件独立装备。

| 从哪里开始 | 谁决定 | 对这一只 Soul 的影响 | 可以单独卖什么 |
| --- | --- | --- | --- |
| Creator Studio → New Maker | Maker 作者发布版本并声明基础／预留扩展槽 | Mint 按所选版本继承槽与自带款式，新版本不改旧角色。若另有具名实体赠品，需明确列出 | 实际发行且已取回钱包的那一件 |
| My Souls → 自传 OC → Manage | 当前持有人在未挂牌时确认开启；可采用兼容规格或只分享单槽 | 同一 Soul 永久开启衣柜；公开规格不会公开整套私有原画或取得他人再发行权 | 上传 PNG 自身不会生成交易实例 |
| Maker 版本 → Pack | 作者选择已定义的槽，Soul 持有人选择自己的兼容 Soul | 养成 Pack 无论价格均绑定所选 Soul；解锁权、款式随 Soul，附赠实例仅发一次 | 赠品可取回，Pack 权益不能拆出 |
| Creator Studio → New Item with Style | 任何作者可对公开规格供货；素材与渠道发行权另行验证 | 试穿免费且不改位置。持有者可穿到使用同一规格且已解锁的槽上 | 一个编号的一件具体款式 |
| 市场 → Soul／装备 | 持有人确认出售对象和价格 | 卖 Soul 时衣柜和身上合并按编号去重，含已解锁 Pack；卖独立装备时须先回钱包 | 商品和转售清单以挂牌快照为准 |

**位置与使用**　钱包 → 存入 Soul A 衣柜 → 穿在 A 身上 → 卸回 A 衣柜 → 取回钱包 → 装给兼容的 B。同一件在任一时刻只有一个位置。穿戴时也可直接取回钱包；替换不带走旧件，必需槽恢复默认款式。指定钱包直接收到的首次发行与 Pack 进入指定衣柜的首次发行分别展示去向。

**不得混用的条件**　① 只有当前 Soul 持有人能改穿戴，模板作者和旧卖家不保留这个权利。② 兼容判定看稳定规格和版本，名字相同或图片同尺寸不能自动通用。采用公开槽不赠送 Pack 权益。③ Pack 对同一 Soul 领取一次；取走赠品、下架、转售都不能重领。赠品曾领取与目前是否随售是两个独立事实。④ 数量上限在发行时扣减，多渠道共用；重试、余额不足、售罄不可部分收费或发件。⑤ 停止新品发售不剥夺已发行件；历史准入撤销另列明原有历史规则。⑥ 一次出售锁定清单；撤单后改衣柜再挂牌得到新清单。⑦ 私有槽的拥有权、公开参考的使用权与原作者的作品权分开；二手持有人不能据此重新发行原画。

![已有 H5 原型中的槽位参考画面](screens/slot-spec-mobile.png)

**验收**　跨 OC 转装分别测试「卸下再取回」和「直接取回」两条路径，核对同一编号、同一款式、两个角色与钱包的互斥位置。Pack 转售分别测试「取回后挂牌」和「带装挂牌、撤单、取回、重挂」，核对买卖双方、赠品领取记录、锁定清单，以及买方不能二次领取。下方旧版截图保留作流程对照，最新 H5 实拍另行标记。

## New Item 的两条创作路径

Creator Studio 一级保留 **New Maker** 与 **New Item**。从工作台点 New Item 时，二级询问「你想从哪里开始？」，并列展示两个入口。

| 二级入口 | 怎么走 | 进入工坊时看到什么 |
| --- | --- | --- |
| **为指定角色制作** | 选一只可查看的 Soul 或一个 Maker 预览，再点具体装备槽。已经从预览的槽点「为此槽制作」时直接进工坊。 | 已选角色、槽位、对齐参考和该角色的试穿画面。仅使用当前作者有权查看的参考素材。 |
| **按公开规格制作** | 浏览公开槽位规格，查看采用它的 Maker 和可公开展示的 OC，再选一个代表角色试穿。作者可以没有自己的 Soul。 | 已选规格、对齐参考和选定的试穿对象。尚无可展示角色时显示规格参考，并标明暂无公开试穿示例。 |

两条路径进入同一个 Item 工坊，作者都可以制作 Style、试穿和保存草稿。发布时再选发行数量与去向，包括自留、定向赠送或公开发售。兼容范围由所采用的槽规格决定。按某只 OC 起稿也可给其他兼容 OC 使用；从公开规格起稿也可只做一件送人。交易单位始终为一个具体编号的 **Item with Style**。

验收时分别从 Creator Studio、Soul 的槽、Maker 预览的槽进入。工作台能看到两个二级入口，两个槽位直达入口均保留来源和试穿对象，无须重选；没有 Soul 的作者也能从公开规格完成草稿。桌面与手机的 H5 已跑通两个入口、原槽位直达，以及 Wayfinder 挂牌期间试穿、撤单或买入后开启衣柜的流程。[实际截图和验收记录](https://github.com/redefine-digital-labs/soulidity-h5/tree/6abdbcd/docs/item-custody/entry)。

## 谁公开规格，谁发行装备

例如，自传 OC「A」的持有人公开背饰槽的画布、对齐参考及其摘要。插画师可以据此制作并发行一件有编号的蓝色背饰。另一只自传 OC「B」可在自己的槽上核对画布和容量、采用 A 的公开规格。玩家从 A 取回这件背饰后能把同一编号装到 B。两只 OC 各自的默认外观、原作者以及背饰的作者、发行总量都可分别核对。B 的采用记录显示规格来自 A。公开参考的授权范围只覆盖所选资料。

| 遇到的情况 | 玩家或作者看到的结果 |
| --- | --- |
| B 的槽与 A 同名，画布或容量不同 | B 无法采用；取回的装备仍在钱包，原编号继续有效。 |
| B 采用了 A 的个人槽或某个 Maker 的公开槽 | B 可以使用面向该规格的固定款。购买 Maker Pack 仍须持有来源、版本都符合的 Soul。 |
| 所需槽是 Maker 预留给 Pack 的扩展槽 | 相应 Pack 页面列出它会在当前 Soul 上开启的槽。普通开槽和安装购物流程均不能绕过这项条件。 |
| 卖家取回 Pack 赠品，再挂牌 Soul | 商品明细分别列出永久权益、已领取记录、本次随售的装备编号。买家得到已解锁的 Pack 和实际随售物，卖家留下已取回件。 |
| 已穿戴的历史装备遇到原有准入撤销 | 保留现有穿戴和随 Soul 转售；卸下前说明该件无法再装，取回钱包后仍可转售。新公开规格市场使用直接发行流程。 |

[原生用例与逐步结果](https://github.com/redefine-digital-labs/soulidity-h5/tree/codex/equipment-product-contract-review-20261118/integration/evidence/direct-upload) · [正式客户端候选](https://github.com/redefine-digital-labs/soulidity-h5/tree/codex/native-product-item-custody-20261118)

## 完整 H5 实拍

| 路线 | 桌面 | 手机视口 |
| --- | --- | --- |
| 同一件 Item 从 A 到 B | 付费取得停发后的固定款式，从 A 取回后装给 B。[实装](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/item-custody/cross-oc/desktop-on-B.jpg) | 领取零价挂牌的装备，先验证不兼容，再采用规格穿上同一件。[实装](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/item-custody/cross-oc/mobile-on-B.jpg) |
| 取走 Pack 赠品后卖 Soul | 买赠品、取回并单独转卖，Soul 最终清单列出原赠品已取走。[成交](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/item-custody/pack/round-1/06-buyer-delivery.jpg) | 免费 Pack 同样绑定 Soul。带装挂牌、撤回调整后重挂；卖家留下赠品，买家使用随 Soul 的款式。[买方核对](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/item-custody/pack/round-2/07-buyer-pass.jpg) |
| 工坊与发售 | 同一设计的不同 Style 可分别发行；定向赠送、免费认领、定价销售共用发行数量。[创作者工作台](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/item-custody/workshop/01-creator-studio.png) | [查看两轮与工坊的全部截图](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/item-custody/) |

除表内两轮外，手机还单独复跑了付费 Pack。卖家在挂牌前取出赠品并把它单卖，接手 Soul 的买家仍可使用 Pack、核对原领取记录。[手机付费转售实拍与操作回执](https://github.com/redefine-digital-labs/soulidity-h5/tree/codex/equipment-product-contract-review-20261118/integration/evidence/paid-pack-phone/round-1)

完整操作记录归档于 [H5 验收版本](https://github.com/redefine-digital-labs/soulidity-h5/tree/fe386d2a9629b6459ea20d34213e5c67f9b8b8ea/docs/item-custody)。这次 H5 使用演示钱包。真实前端、Move VM 验收及主网发布条件见[产品与合约候选](https://github.com/redefine-digital-labs/soulidity-h5/blob/codex/equipment-product-contract-review-20261118/integration/README.md)。

## 从角色的目的开始

| 我是谁／要做什么 | 从哪里开始 | 怎么操作与验收 |
| --- | --- | --- |
| 只想上传 OC | [My Souls](index.html#souls) | 上传一张完整立绘或选已有示例，创建后返回 My Souls。原 Soul 已存在，稍后从 Manage 再开衣柜。 |
| 想给原图加配件 | [上传 OC](index.html#upload) | 从同一 Soul 创建私人配饰槽，查看完整底图叠加效果，再永久开启衣柜。原图中画死的部分保留。 |
| 已有分层素材 | [上传 OC](index.html#upload) | 选底图和可替换图层，实装对齐 PNG 成为初始款，可再建槽。比较整图叠加和分层替换。 |
| 想用市场已有装备 | [My Souls](index.html#souls) | 在设槽时试装 TINY 公开 Gear 规格，确认采用。兼容按规格 ID 判定；这一步给 OC 增加该槽，不会购买 TINY Pack。 |
| 想让别人给 OC 做装备 | [My Souls](index.html#souls) | Manage → 公开此槽规格，可选附上试装底图。切换作者钱包能查看、下载对齐参考和制作装备，Maker 列表里仍没有该 OC 模板。 |
| 想让别人 mint 同款角色 | [Maker](index.html#maker) | OC 持有人另行确认公开底图、默认图层与槽并发布 Maker。另一钱包可从版本页 mint，得到新的 Soul ID，继承源版本的槽。 |
| 从已有 Maker 开始 | [Maker](index.html#maker) | 选 TINY V1 → Mint Soul。衣柜直接可用。用 OC Owner 发布示例 V2，再 mint 新 Soul，对照 V1／V2 的兼容标识。 |
| 自己做／第三方供货 | [装备槽](index.html#slots) | 选规格，看空槽、实际合成和独立图层，下载参考。Item Studio 上传同画布 PNG 或选示例，试装后发布 Product，选择发给自己或指定钱包。 |
| 卖装备／买来用 | [Components](index.html#market) | 卖家从自己的实例定价挂牌。买家切钱包，在兼容 Soul 上预览，核对实例、价格与收件钱包，成交后直接去对应衣柜试穿、收纳或实装。 |
| 买 Pack | [Pack](index.html#pack) | 明确选定自己的一只兼容 Soul。Archive 给现有 Gear 增加款式；Signal 示例新增 Back 槽和背饰。确认付费后在同一 Soul 应用。 |
| 卖 Soul、保留一件装备 | [My Souls](index.html#souls) | 卸下只进收纳，取回才回到钱包。挂牌时核对随 Soul 交付的实例和已购 Pack。切买家钱包接手同一 Soul 后打开衣柜核对。 |

## 规格、归属与购买

- 规格记录稳定 ID、画布、图层顺序、参考 PNG 与容量。TINY 的 Body 和 Gear 使用仓库原有的 800 × 800 素材与图层。上传的参考应保留整张画布。自传槽与 Maker 槽采用相同的匹配方式。
- 私人养成、公开某个槽、公开整套可 mint Maker 是三个明确的操作。共享的规格链接读取当前演示账本；作者可下载参考 PNG。私人立绘只有在持有人明确选择附作参考或公开整套 Maker 时对其他钱包展示。
- 对独立 Item，购买使实例进入钱包。试穿保留归属，确认存入或穿戴后归该 Soul 衣柜。持有人可同时持有多个同名实例，核对以 Item ID 为准。替换实装后，原实例进收纳。
- 对付费 Pack，判断准确来源版本、当前持有者和具体 Soul。购买绑定该 Soul，两只兼容 Soul 分别购买。示例 V2 与仅采用 TINY Gear 的自传 OC 均不满足 V1 Pack 的来源条件。
- 存量历史撤销沿既有谱系处理，详见[历史衣柜交割证据](https://github.com/redefine-digital-labs/soulidity-h5/blob/8523c95/docs/role-runs/06-reviewer/ecosystem-v2/c03/README.md)。新装备作者在本原型按公开规格直接发布。[既有归属与转售规则](../Soul-Pack-衣柜与交割.md)

## 演示与复验

右上角切换三个模拟钱包。页面在本浏览器保存演示对象，底部可重置。示例槽容量为 1，自传 OC 保留实际画布，每边接受 16–2048 px，单图最大 12 MB，独立配件和底图尺寸须与选定规格一致，价格单位为 demo USDC。正式合约、真钱包支付与外网发布另行验收。

[上一版原型与截图](https://github.com/redefine-digital-labs/soulidity-h5/tree/d7b9985da3e51a8a793ba61374c276512c56b8ab/docs/ecosystem-roles/equipment-supply)保留为版本记录。

## 逐屏证据与复跑

[自传分层 OC](screens/upload-layers-mobile.png) · [装备作者试装](screens/author-preview-mobile.png) · [发行到钱包](screens/author-mobile.png) · [买家实装](screens/buyer-equipped-desktop.png) · [扩展槽 Pack](screens/pack-extension-desktop.png) · [转售后买家衣柜](screens/resale-mobile.png)

两轮都从空浏览器账本开始，覆盖 1440 px 桌面和 390 px 手机。三个演示钱包分别以持有人、供货作者、接手买家的身份操作。首轮从完整立绘开始，第二轮从分层素材开始。两轮均核验定向发行、先发给自己再售、取回、Pack 购买、跨版本阻断、出售 Soul 后的衣柜和 Pack。另以 300 × 240 OC 验证自定义画布及禁止误用 800 × 800 规格。旧撤销件带装交割后可取消卸下，确认卸下后禁再装，取回钱包可出售，旧 Product 禁新发。

复验在仓库安装的 Playwright 环境运行 `node docs/ecosystem-roles/equipment-supply/replay.cjs`。可用 `SLOT_CHROME` 指定本机 Chrome，`SLOT_PLAYWRIGHT` 指定现有 Playwright。脚本输出两轮对象 ID、结果与截图。上述结果覆盖设计原型内的演示交易。

[既有 Maker 编辑器](../../../dist/index.html#/ac/maker/MAKER-TINY/composable) · [既有 Pack Studio](../../../dist/index.html#/ac/packs/MAKER-TINY/v1)。这两个入口使用原 H5 的演示账本。
