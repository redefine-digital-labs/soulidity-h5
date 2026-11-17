# 05 · 子情境覆盖与证据边界

按实际会改变画面、权限、费用、交付或恢复的状态拆分。每个编号打开对应可点击场景，可逐屏核对操作和结果。用原 I 编号挂接；同一钱包处于多个情境时逐对象核验，不能按钱包名称推导权限。

| 原编号与子情境 | 决策与可达性 | 已验证 / 待查 |
| --- | --- | --- |
| I01 · [.01 官方 Base](prototype.html#I01.01/1)、[.02 错钱包](prototype.html#I01.02/1)、[.03 版本关独立 Base](prototype.html#I01.03/1)、[.04 原生 holder claim](prototype.html#I01.04/1)、[.05 Base 取消](prototype.html#I01.05/1) | H5 的 Maker 控制者以精确版本的公开样式创建 Product，再独立发给目标钱包。两段发布费用 0.04 + 0.06、发行 0.04 demo USDC。原 v8 的 Base 由当前 holder 持精确 MakerAccessPass 领取；读取注册表的去重约束，不类推 H5 Base Product。 | 候选正向、错误钱包与关闭 Base 已实跑。原 v8 claim、Base 取消专门重放待验；取消 UI 与 I08.04 共用，请求类型和费用必须核对。 |
| I02 · [.01 候选直接](prototype.html#I02.01/1)、[.02 旧 Open](prototype.html#I02.02/1)、[.03 错目标](prototype.html#I02.03/1)、[.04 错 PNG](prototype.html#I02.04/1)、[.05 部分发布恢复](prototype.html#I02.05/1)、[.06 切槽草稿](prototype.html#I02.06/1) | 候选公开发布 V1＋兼容 Slot＋对齐 PNG＋作者钱包。旧 H5 Open 另有认证阶段及 Maker 审核；不同产品版本选择不同路径。错误来源、错误 Part、固定部位、未发布和 PNG 错误的出口分别查。 | 两版主线、候选 V2 Gear 固定、V2 Body 到账不匹配 V1 Soul、32 px PNG 已实跑。不可发现目标与损坏 PNG 仅静态核对；新候选切槽清图及发布续办需专门重放。 |
| I03 · [.01 旧 Certified](prototype.html#I03.01/1)、[.02 原生证明缺失](prototype.html#I03.02/1)、[.03 旧审批记录迁移](prototype.html#I03.03/1)、[.04 旧 Revoked](prototype.html#I03.04/1) | 旧 H5 仅 Certified 的 V2 无 Open，Pending 禁止发。原 v8 对产品承诺、catalog 和 attestation 有确切绑定；其新发函数独立于选用证明，不套用旧 H5 的 Pending 禁发结论。候选无新的 Maker 认证/准入/撤销入口。 | 旧 H5 已复现；原生生产证书未采集。用旧 H5 实际撤销，再跨隔离会话迁移同一演示账本。旧 Revoked 的 `ITEM-00113` 在候选新发、选样按钮恢复可用。旧已签未知审批的归档/展示仍需独立回归。 |
| I06 · [.01 控制者暂停](prototype.html#I06.01/1)、[.02 已穿戴和恢复](prototype.html#I06.02/1)、[.03 归档](prototype.html#I06.03/1)、[.04 非控制者](prototype.html#I06.04/1)、[.05 Base 分歧](prototype.html#I06.05/1)、[.06 陈旧请求](prototype.html#I06.06/1) | 生命周期由 Product 当前控制者操作，每次 H5 管理费 0.04 demo USDC。已发实例的 holder 不变。External 暂停/归档禁止新放置，已装能读与卸下。Base 当前实现与通用提示不一致。 | 候选两类暂停、新发、External 卸下／恢复／归档和 Maker 非控制查看已实跑。控制纪元漂移、跨标签生命周期与旧报价共测列待验。 |
| I07 · [.01 控制转让人](prototype.html#I07.01/1)、[.02 错地址或过期纪元](prototype.html#I07.02/1)、[.03 取消和签名未知](prototype.html#I07.03/1) | Product owner 和同一 AdminCap 交接，核精确 recipient、绑定和 control epoch。签名前独立审阅，拒签保持原控制，未知查询原交易。 | 原前端与 Runtime v8 源码对应。H5 无写入口，图为设计。生产需原钱包和 RPC 确认，费用以实际报价为准。 |
| I08 · [.01 跨钱包收件](prototype.html#I08.01/1)、[.02 错钱包／同钱包](prototype.html#I08.02/1)、[.03 无合格 Soul](prototype.html#I08.03/1)、[.04 取消／拒签／失败／未知](prototype.html#I08.04/1)、[.05 成功待列表](prototype.html#I08.05/1)、[.06 占用／挂牌](prototype.html#I08.06/1) | 从发行回执带 `Item ID + Issued to` 到 07。收件人与请求准备人可不同。当前 held 实例查适用 Soul、锁、挂牌和版本。已签未知先查原请求；列表延迟只补读，不能触发重复发行。 | 跨钱包实际持有、Teal 实装/刷新、错版本、四种请求状态和同一 ID 查询均实跑。链上索引滞后、托管/锁及市场再交易未重跑。 |
| I11 · [.01 受让资格](prototype.html#I11.01/1)、[.02 只收到实例或 Cap](prototype.html#I11.02/1)、[.03 暂停或归档后接手](prototype.html#I11.03/1) | 收到 Cap 和 Product owner/epoch 对齐才是控制者。实例 ownership epoch 和锁属于该 Item。转让不会改变 Product lifecycle。归档的转让入口是否开放由产品确认。 | 原生设计，不计 H5 或生产通过。I08 实测的 holder 与 Product controller 两侧用于界面交叉验收。 |

**八轴和同屏判定**

| 轴 | 同屏可共用 | 必须显示的差异 |
| --- | --- | --- |
| 主体／权限 | Product 的公开素材、精确版本、Part、发行数 | 当前 Product controller 可发行/暂停/恢复/归档；Maker 控制者、只持 Item 或访客在候选为只读。官方 Base 要 Maker 控制。原生 Cap 转让在另一条证据轨。 |
| 所有权 | 定义与实例互链，统一精确 ID | 回执的 `Issued to` 是当次交付，当前 `Holder` 会随实际转移变化。Cap owner、原 creator、Product owner、实例 holder、Soul owner 是不同字段。Product 卡发行行展示的是当前 Item owner，历史收件看原回执。 |
| 对象生命周期 | Active/Paused/Archived 共用 Product 状态板 | Active 能新发；Paused 禁发且可恢复；Archived 禁发且无恢复。已装 External 与未装的权限不同。Base 暂停冲突另保留可实测分支。 |
| 资格／付费 | 候选 Base/External 都使用两段发布、独立发行的模拟请求布局 | Base 有 Maker 控制和独立资产策略；External 看精确公开 Slot 和文件校验。Maker Access、Pack、市场价及合约 gas 是独立费用，不叠加成 H5 发放价格。 |
| 使用／锁定 | 同一实例在 Components 和衣柜显示一致 | 已装（读/卸）与未装（新装）分流，挂牌或他处锁按目标回读。原 v8 有专门 EquipLockV8，转移要解锁；不要把 H5 的模拟页面当作真实托管。 |
| 来源／版本 | 同版本 Part 下可用同一套上传与审核组件 | Base 取发布样式，External 上传对齐 PNG。版本/Part/Source 各自匹配，固定部位不给槽；旧、新版回执不混用。 |
| 交易／授权 | 发放和控制交割都用签前、签后双核对 | 发放创建 Item；转控制移动 Cap/owner；实例交易变 Item holder，三者回执、签名权限与历史不同。市场收益归属须按准确结算版本另验。 |
| 成功／失败／恢复 | 原请求列表和续办控件共用 | 未签、拒签、已确认失败、已签未知、成功待读回的操作不可混用。恢复已完成阶段不重复收款。原 v8 确认失败仍可能付 gas，候选模拟结果不构成生产费用结论。 |

## 53 项清单的 05 映射

2026-11-15 以清单本地构建数据的 53 行及原通过标准为索引。Drive 连接未返回工作表，行号和标题来自 `drive-acceptance/data.json`。以下只标 05 的证据、缺口和接续，不代填共享验收状态。[验收清单](https://docs.google.com/spreadsheets/d/1ul4bwOFgcwEU5rnDq1Ayd5FIpKSHDsXXF3FWCCn-OHs/edit)

| 清单 ID | 05 子情境和已得到的结果 | 剩余验收 |
| --- | --- | --- |
| R01、R05 | I01.01、I08.01、I08.06、I03.05。H5 Maker Style 是选用来源，发行才产生独立 Item。持有人可卸下并转售该实例，Product 控制者保持原钱包。Reference 的选择、Soul-bound 对同一 Soul 的绑定、Free 的钱包持有按原生证据分开。 | 07 和 17 在相同目标谱系分别读三类对象、槽位、脱卸和交易限制。H5 独立 Item 实跑只覆盖 Free 类行为，不能给原生 Soul-bound 或 Reference 的转移结论。 |
| R03、J02、U02、U04 | [I08.07](prototype.html#I08.07/1)。OC Owner 从 Owned 的 Manage 进入原自上传 Soul，取消开启后可续办，确认后原 ID、封面和持有人保持。发布精确来源后由另一钱包发行，实际戴上并卸下；再次从 Manage 进入仍有衣柜。 | 02 → 07/10 提供同一新上传 Soul 和准确来源。观察 05 的发放回执，再反向确认同一槽、Item 和钱包。核对独立冻结版费用与不可逆提示。 |
| R06、C02 | [I02.03](prototype.html#I02.03/1)、[I08.08](prototype.html#I08.08/1)。V2 发布后，V2 Body 可以持有但同一旧 V1 Soul 禁装。V1 Gear 从收件钱包走到实装，刷新仍在原 Soul。 | 03、04、07、08 补同一旧 Soul 的 V1/V2 Pack 附加和使用，合测 Pack 与 Item。 |
| R07、J16、C03 | [I03.05](prototype.html#I03.05/1)、I06.02、I08.06。旧版同一 External Item 在撤销后保持已装，卸下后禁新装但可出售。买方持有原实例，Product 沿用原控制者。候选迁移的重新开放仍为 I03.04。 | 06、07、17 在冻结政策下复跑已持有、已装、已卸和成交双方。17 查有兼容 Soul 的买家是否实挡再装，当前旧版实跑买家能看到禁装提示。 |
| R09、C09 | I07.01–.03、I11.01–.03。原生源码与原型明确 Cap、控制地址、epoch、持有人和历史读回。 | 当前 H5 缺交接入口。03、08、14、18 按对象和市场结算分别读当前控制、未来收益和历史/未提余额。 |
| R10、C10 | I03.04、I06.05 与上表八轴。分别登记旧撤销迁入后的新操作入口、Base 暂停行为和通用提示冲突。 | 集成与总控确定规则，保留版本证据；验收复跑两边动作，判断覆盖按实际状态差异。 |
| J04、J05 | I01.01、I02.01/.02、I03.01、I06.02、I08.01/.07/.08。定义、发行、收件、实装、替换和卸下已在标注构建复跑。 | 06 仅在目标策略要求准入时介入；07 验重复占用和实装，17 验挂牌、买方持有和可用性。 |
| R04、J06、J07、C01 | 05 提供独立 Item 的定义、发行回执、holder 和当前占用供 07/18 查交付。付费 Pack 由 04/08 查 Pass、选样及应用。18 已单列买过 Pack 又穿戴独立 Item 的售前与售后证据。 | 09、18 与 04、07、08 在共同冻结版交割同一 Soul，逐项读 Pass、附加状态、成品、独立 Item 和买家实际重用资格。08 的发行与 05 的 Item 实装各用独立回执。 |
| U01、U03、U07、U08 | I01.01、I02.01、I08.01/.07/.08、I03.05。可点原型复用候选样式与原 PNG，独立附浏览器证据。J02 从 Owned 卡实际进入，C03 买方从组件市场打开同一 Item；签名和回执有 390 px 证据。 | 综合目录起点与 320 px 关键确认仍由新冻结版复验。原型状态与实际按钮动作需逐步比对。 |
| U05、U06 | I01.05、I06.06、I08.02/.04/.05。保留原请求、签前收件人、二次换钱包、已签未知及查回，取消永久开启后续同一单。 | 新冻结版补共用请求冲突、错钱包和刷新，以及重复点击后的计数、余额和结果。 |
| A01、A05 | 首轮规则与体验证据、11-15 新增样本、构建哈希、钱包和对象齐备。 | 由验收任务复核登记，保留两项 P1 的待决范围。 |
| A02、A03、A04、A06 | A02/A03 独立全站复验、A04 修复后前后旅程、A06 收口均待完成。 | 集成给新冻结提交、HTTP 指纹、角色目录入口及 P1 选择。验收者走 05 → 07 → 17/09，复核 R03、J04、C01/C02/C03 的相关对象和双方结果。 |

2026-11-17 的 J04／R05／J05、U03–U06 使用 [I08.09](prototype.html#I08.09/1)。精确 V1 Gear 的第三方实例从钱包转入未挂牌的同一 Soul。试穿和取消转入均保留原归属。已转入的 Item 卸下后留在衣柜，另确认取回才回钱包。07、09、17、18 接同一实例查挂牌与买方接手，A02 在新冻结包独立复验。C03 的历史撤销实例实装和收纳门禁继续按目标版本分开回读。[实跑与确认页缺口](wardrobe-handoff-2026-11-17.md)

**不可达与边界**

- 候选没有新 Maker 审批、认证或对别人 Product 的撤销路径。I02.02／I03.01 仅在旧 H5，I03.02 原生政策以目标生产配置为准。不能把同名的 Active、Open、Certified、Revoked 合并成跨版本通用状态。
- 钱包仅收到 Product 定义时没有 Item、装备或交易资格。Item holder 不能管理 Product；候选无 Cap 转让、真实跨设备读回或生产索引滞后控件。确认已领取 Base 不代表可以再次原生领取相同 Base。
- 固定部位、缺少精确 Release、非公开草稿、错 Holder、无匹配未挂牌 Soul 都会阻止对应发布或穿戴；可合法查看和持有的资产仍显示。没有在本地模拟真实冻结/监管限制。
- Paused 不能签新发；Archived 无恢复。H5 External 已装可卸、新装禁用。原 v8 允许持有人在暂停、撤销、归档等条件下原子卸下解锁；它另要求当前合法来源证明用于新的受保护输出或 Complete，不能把旧可读立绘当作可重新生成或提交。旧撤销迁入候选、Base 暂停/归档规则见交接。
- 已开启衣柜永久保存能力，清空槽或卸装备不能关衣柜或删除 Soul。候选换装从同一 Soul 内进入；不改变 Owned 卡现有 Manage 与 Sell / Manage listing 的职责。

**依据索引**

| 依据 | 核对位置 |
| --- | --- |
| 已发布 H5 与候选 | `05c0cea:src/equipment-ui.jsx`、`ffcd748:src/equipment-ui.jsx` 的 ItemStudio/ItemProduct；`src/model.js` 的 publishItemProduct、issueItem、itemProductLifecycle、upgradeState；`src/equipment.js` 的 itemCompatibility 与 externalPlacementIssue；`src/main.jsx` RequestPage；`src/soulidity.jsx` ComponentHolding、ItemDetail 和 WardrobeControls。两版精确应用与请求编号见 [实跑结果](browser-results.json)。 |
| 原 Animacraft | `output/user-guide-confirmed-ui/baseline/ac-exact/maker-workspace-v8-view.js` 中的 composableMakerTargets、composableUploadHistory、itemControls 和控制交接；`maker-v8-composable-controller.js` 的 TRANSFER_CONTROL/MINT_ITEM 及 post-effect readback。 |
| 原 v8 证据 | `baseline/ac-exact/move/animacraft_v8_runtime/README.md` 的 Part、Canonical loadouts、Output proof；`sources/runtime_v8.move` 的 ExternalItemProductV8 / ExternalItemAdminCapV8 / OwnedExternalItemV8、`claim_owned_base_item_v8`、`transfer_external_item_control_v8`、`mint_owned_external_item_v8`、`admit_certified_external_product_v8`、`assert_external_access` 和 `assert_product_control`。此版有 FIXED、SOUL_LOCAL、OPEN、HYBRID profile，与候选两类槽并不一一相同。 |
| 恢复、内容和历史 | `output/soulidity-ecosystem-whitepaper-20261109/Soulidity生态白皮书.md` §5 WAL/未知签名、§6 已有扩展与限制、§7 结算；`soulidity minimac/local-refactor/mainnet-v1-product-spec-20261017/SPEC.md` V1-08、V1-11。历史已确认账目按原摘要和实际币种复核。控制交接 Move 调用未移动 Item 或历史收入，未来收益取决于采用的实际合约和渠道，不能从控制地址变更自动推出。 |
