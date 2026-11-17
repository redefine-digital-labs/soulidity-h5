# Soulidity DSR · 付费 Pack、衣柜与交割

2026-11-17 · 产品设计评审稿 · 规则基线 `6942c3c`

这轮要让用户能为**已有的兼容 Soul**购买并使用付费 Pack，能分清哪些装备归自己钱包、哪些已经交给 Soul，也能在出售或买入时看清同一份交付清单。现有 H5 已有 Create、Manage、衣柜和买卖入口。新规则把付费 Pass、衣柜里的装备及当前穿戴随 Soul 交付，买家接手后能继续使用。评审聚焦自上传到养成、发布到使用、买 Pack 后转售三条旅程。[产品经理交接](产品经理交接.md) · [产品决定](Soul-Pack-衣柜与交割.md)

## 版本与证据

| 基线 | 当前状态 |
| --- | --- |
| 已发布角色 H5 | 私有 Sites v3，产品提交 `05c0cea16454531ff5a633e914e33830e9aaf287`，部署源 `a26b1ad260d0482260127ba95b636757f3aef5ae`。已验 Manage 与交易分流、同 Soul 回执和手机入口。站点需项目权限，匿名请求返回 401。画面基线采用同产品提交的独立 Chrome 实拍。[My Souls](https://soulidity-18-role-journeys-h5.hixiaopai.chatgpt.site/#/so/mine) · [角色目录](https://soulidity-18-role-journeys-h5.hixiaopai.chatgpt.site/journeys/index.html) · [部署回执][published] · [独立实拍][published-qa] |
| 历史冻结 H5 | `7ff640852ada1efd62ec36f37b5b1da9411e75ae`，归档 SHA-256 `a3da3f8687fd4df6978df1bedf869e307644f21635953165efcde01891457181`。C01 三态已独立复跑：只购、附加未穿戴、实际穿戴。旧版挂牌卸下可拆装配，成交清理旧附加，Pass 与独立 Item 留卖方钱包。C03 已验旧装可读、合法卸下、拦新装及新发。[历史冻结记录][old-freeze] · [C01 二审][old-c01] · [C03 二审][old-c03] |
| 新规则 | 付费 Pass 绑定精确 Soul。钱包装备实际转入衣柜后才随 Soul 交付，当前穿戴在挂牌和成交时保留。Drive「付费 Pack 新规则」A5:K22 的首轮、二轮状态为「待首轮实跑／待冻结」；原「验收清单」C01、C03 的二审通过继续对应历史冻结版。[规则](Soul-Pack-衣柜与交割.md) · [新规则 Drive][drive-new] · [历史 Drive][drive-history] |

产品规则、角色实现与线上放行各有版本。H5 的资产、签名和费用使用浏览器演示账本。主网 Pack 发行、装备写入及交易仍需沿各工程线独立确认部署、谱系、配置、真实钱包和回执。

## 首轮画面改动

下表沿用已发布 H5 的角色目录锚点。每行标记在原画面上应改的动作和确认后应能看到的结果。素材、导航和现有 Maker、Pack Studio、Item Studio 继续复用。

| 原画面与清单 | 按新规则改稿 | 确认后与异常分支 |
| --- | --- | --- |
| [02 创建回执][uploader-receipt]、[已有 Soul 后开衣柜][uploader] · 02/07/10 · R03、J02、U02 | 从创建回执和 My Souls → Manage 打开原 Soul。沿用固定底图和分层 PNG 配置。永久开启前展示原封面、兼容来源、可换槽及默认款。保存时显示本次目标槽与实例。 | 同 Soul ID 与 OC ID，刷新能读回实际穿戴及原封面。取消保持未开启。来源缺少兼容装备时显示原因和仍可做的操作。覆盖已挂牌须先撤单、错误图层和空槽。 |
| [08 Pack Studio 条款][pack-terms]、[04 Player 资格与回执][player] · 03/04/06/08 · R04、R06、J06、C02、C04 | 发布审核显示 Maker、Release、适配条件、可用样式及费用。Player 可浏览锁定内容并使用已有权限内的选项完成创建或接收。回执给出原 Soul 的 Manage 入口。付费 Pack 的独立购买确认显示目标 Soul、当前持有人、版本和费用。 | 无 Soul 时引导先创建或取得，错钱包及错版本分别解释。两只都兼容时明确选定 ID。付款后同 Soul 显示「使用」，另一只 Soul 资格独立。用户实际选样、保存后才更新穿戴。 |
| [05 发行回执][issue]、[07 衣柜库存][wearer] · 05/06/07/17 · R05、J04、J05 | 权限和收件页区分 Product 控制、Item ID、收件钱包、Release 与槽位。收件人从 Components 找同一 Item。衣柜显示钱包库存、衣柜收纳、当前穿戴。试穿后分别提供转入、保存穿戴、卸下到收纳与取回钱包。 | 试穿只改预览。转入改变装备归属，卸下后仍可在衣柜找到该件，取回后钱包可读同一 ID。已归衣柜的实例先取回才可单独挂牌。永久绑定标明无法取回。 |
| [18 挂牌确认][sell]、[09 买家报价][buy] · 07/09/17/18 · R02、R04、R05、J07、C01 | 未挂牌卡保留 Manage 与 Sell，已挂牌卡保留 Manage 与 Manage listing。卖方和买方使用同一份交付清单，显示 Soul ID、版本、永久衣柜、已购付费 Pack、衣柜实例及当前穿戴。买方另查价格和分账。 | 挂牌保留穿戴。变更交付内容须先撤单、回 Manage 修改、重新挂牌。旧报价失效且零扣款。成交后 B 从回执或 Owned → Manage 重开原 Soul；A 回查已取回装备与历史回执，旧管理链接按当前持有人校验。 |
| [07 已撤销装备][revoked]、[09 成交后衣柜][buyer-wardrobe] · 06/07/09/17/18 · R07、C03 | 保留有效穿戴的撤销状态，在卸下确认明确「卸下后无法重新装备」。已收纳件显示当前禁装原因。审核历史 Product 的新发行和新装门禁。 | 已装件随原 Soul 并保留同一装配。取消卸下保留状态。确认卸下后，新装按当前准入检查，旧搭配也要经过同样的检查。收纳件随 Soul、已取回件留 A。 |

## 两个钱包复跑

冻结后从 [独立执行单][replay] 启动。每条组合使用干净浏览器账本，案例内切换钱包 A（原持有人）和 B（买家或外部发行者）。准备 S1、S2 两只同一 Maker V1 的兼容 Soul、一只错版本 Soul、一份适配 V1 的付费 Pack，以及具有可见独立 ID 的钱包试穿件、收纳件、穿戴件、取回件及历史已装撤销件。历史夹具单独核对来源与指纹。

1. **自上传到养成。** A 上传、创建后从 Owned → Manage 确认永久开启。保留源图和 ID，对合格素材执行试穿、实装、保存及刷新。覆盖私有上传来源、已发布 Maker 来源和错版实例。记录原 Soul、来源、Release、Part、Item、两次确认及最终槽状态。
2. **发布到使用。** 用测试角色发布 Pack 和装备 Product，分别把 Pack ID 与发行的 Item ID 交给 A。先验无兼容 Soul、错钱包和错版，再让 A 完成创建或接收。为 S1 单独付款，检查 S2 没有该 Pass，回 S1 选样、保存并刷新。装备从收件钱包转入衣柜再实装。截取付款审核、收件与保存后的实际画面。同一报价测试取消和签后未知，确认原请求续办只有一笔扣款。
3. **交割与准入。** A 试穿钱包件、转入收纳件并穿上另一件。初次挂牌后撤单，取回拟保留件再挂。B 比对旧报价失效和新清单，成交后打开同一 S1，核对收纳与原穿戴，使用原付费 Pack 并保存刷新。切回 A，查钱包留存件、原购买与成交回执。另用历史撤销夹具复跑同一装配换手、取消卸下、确认卸下、拒绝重装及拒绝新发。

桌面与 390px 跑主线，320px 抽验目标 Soul 选择、交割清单、卸下提示和确认按钮。每轮记录版本、归档 SHA-256、HTTP 指纹、实际入口、操作者、钱包、对象及回执 ID。关键点保留买卖两边的清单与成交后的账本读回。

## 当前实现与接手事项

| 条目 | 可用证据 | 交付与验收条件 |
| --- | --- | --- |
| J02 自上传到养成 | 02 已在发布基线上复跑后开衣柜、装卸与同 ID 接续。05 有私有上传来源和同来源独立装备的局部演示。集成工作副本已有上传、开启和独立发行读回。[02 交接][uploader-dev] · [05 交接][item-dev] | 02/05/07/10 在新候选确认私有上传来源可用的发布资格、Release 与 Part，并给出兼容与不兼容两套样例。经由回执和 Manage 实际穿戴、保存、退出再重进。 |
| J04/J06／C02/C04 发布和使用 | 08 分支已加入精确 Soul 的付费 Pack 购买逻辑，07 已加入收纳、试穿和钱包取回的交互，17 已加入独立组件的托管门禁。集成早期构建的 08 未读到期望 Pack 样式。更新后的全量浏览器复跑读回 `PACK-00102 → PASS-00106 → SOUL-00104`，04 Player、05 装备发行和 07 衣柜也通过对应脚本。[08 实现][pack-dev] · [07 实现][wardrobe-dev] · [17 实现][trade-dev] | 04/05/06/07/08 在同一新冻结包串通发布、正确收件或购买、实际使用和刷新读回。补无 Soul、错钱包、错版、两只兼容 Soul、只买未选样和费用分开读取。 |
| J07／C01 交割 | 集成工作副本以 `SOUL-DEMO-TINY`、`PACK-ARCHIVE` 和 `PASS-00104` 跑到 `REQ-00120` 成交，保留 `ITEM-BODY-B` 穿戴和 `ITEM-GEAR-C` 收纳，`ITEM-00113` 取回卖家。在同轮保留旧价失败和双边交割清单。 | 18/09/07/17 给出定版的两方回执、逐件归属、Pack 实际可用及 A 的付款历史。用同一冻结包覆盖只购、已选样未应用及已穿戴的差异，并验证改变报价和撤单。 |
| C03 撤销 | 06 的浏览器诊断覆盖工作副本的原穿戴换手、卸下取消、同版禁重装、收纳交割、取回保留及新发门禁。集成实跑从历史 `05c0cea` 夹具读回 `PRODUCT-00102` 和 `ITEM-00105`。[06 诊断与夹具][revoked-dev] | 06/07/09/17/18 用同一带来源指纹的历史账本在冻结版重放，补手机卸下提示、旧搭配门禁及正确钱包的历史回执读取。 |

**集成诊断版本。** 集成工作副本以 `d7345b14c284c4ea52817295fcef3f0bc0eea854` 为基线，回环入口为 `http://127.0.0.1:8932/journeys/index.html`。后续全量浏览器运行通过 17 条可执行角色主线和 C03，`app.js` SHA-256 为 `a4a12da9bf2d2fd6bcd71b1a57866d6e004443b872f85de2e26fa6e15c879001`。集成工作树 `outputs/soul-pack-first/full/results.json` 记载指纹、入口和原回执，早期运行见同目录树的 `current/results.json`。ID 只在各案例的演示账本内有效。

**正式收件。** 集成在 A01 汇总单一产品提交、首轮双钱包实跑、失败证据与角色入口，冻结可复跑归档并登记归档和 HTTP 指纹。验收在 A02 用同一制品独立冷启动，按 A03–A05 收齐双向读回、修复回归和版本证据后更新 Drive 新规则页。旧版记录保留原版本。[集成分支][integration] · [双钱包执行单][replay] · [Drive 新规则][drive-new]

**产品待决。** 存量钱包 Pass 如何对应具体 Soul、原付款回执怎样保留与关联、旧费用与退款如何处理。发布前还需确认原生合约对付费 Pass 的绑定与转让、衣柜托管和历史撤销各自使用的谱系与权限，按真实配置另做买卖双方回执。Collection、内容授权及外部客户端沿 [全局角色台账](任务台账.md) 后续评审。

[published]: https://github.com/redefine-digital-labs/soulidity-h5/blob/cc5cf99f71f1ae359f617a3e1f972f538744a93d/docs/role-runs/publication-05c0cea.json
[published-qa]: https://github.com/redefine-digital-labs/soulidity-h5/blob/371c8d4f9a5ed3097ced85f75feb7dffc80d2911/docs/role-runs/owned-trade-follow-up-round-2.md
[old-freeze]: https://github.com/redefine-digital-labs/soulidity-h5/blob/baa9ada8aa867a0227f11380144d83e309ae63cf/docs/role-runs/journey-entry/ecosystem-v2/evidence/frozen-7ff6408/freeze.json
[old-c01]: https://github.com/redefine-digital-labs/soulidity-h5/blob/516f112b1f27deca32bcc2e241e2113d7ea8250e/docs/role-runs/journey-entry/ecosystem-v2/evidence/frozen-7ff6408/c01/README.md
[old-c03]: https://github.com/redefine-digital-labs/soulidity-h5/blob/baa9ada8aa867a0227f11380144d83e309ae63cf/docs/role-runs/journey-entry/ecosystem-v2/evidence/frozen-7ff6408/product/results.json
[drive-new]: https://docs.google.com/spreadsheets/d/1ul4bwOFgcwEU5rnDq1Ayd5FIpKSHDsXXF3FWCCn-OHs/edit#gid=1974111704
[drive-history]: https://docs.google.com/spreadsheets/d/1ul4bwOFgcwEU5rnDq1Ayd5FIpKSHDsXXF3FWCCn-OHs/edit#gid=1200377591
[uploader-receipt]: https://soulidity-18-role-journeys-h5.hixiaopai.chatgpt.site/journeys/index.html#02-uploader/receipt
[uploader]: https://soulidity-18-role-journeys-h5.hixiaopai.chatgpt.site/journeys/index.html#02-uploader/existing
[pack-terms]: https://soulidity-18-role-journeys-h5.hixiaopai.chatgpt.site/journeys/index.html#08-pack-author/terms
[player]: https://soulidity-18-role-journeys-h5.hixiaopai.chatgpt.site/journeys/index.html#04-player/receipt
[issue]: https://soulidity-18-role-journeys-h5.hixiaopai.chatgpt.site/journeys/index.html#05-item-author/receipt
[wearer]: https://soulidity-18-role-journeys-h5.hixiaopai.chatgpt.site/journeys/index.html#07-wearer/inventory
[sell]: https://soulidity-18-role-journeys-h5.hixiaopai.chatgpt.site/journeys/index.html#18-soul-seller/listing
[buy]: https://soulidity-18-role-journeys-h5.hixiaopai.chatgpt.site/journeys/index.html#09-resale/fresh-quote
[revoked]: https://soulidity-18-role-journeys-h5.hixiaopai.chatgpt.site/journeys/index.html#07-wearer/revoked
[buyer-wardrobe]: https://soulidity-18-role-journeys-h5.hixiaopai.chatgpt.site/journeys/index.html#09-resale/wardrobe
[replay]: https://github.com/redefine-digital-labs/soulidity-h5/blob/baa9ada8aa867a0227f11380144d83e309ae63cf/docs/role-runs/journey-entry/ecosystem-v2/soul-dlc-acceptance.md
[uploader-dev]: https://github.com/redefine-digital-labs/soulidity-h5/blob/ebf7bb695ae41f667a316e64a9a2ffb6cf481763/docs/role-runs/02-uploader/ecosystem-v2/handoff.md
[item-dev]: https://github.com/redefine-digital-labs/soulidity-h5/blob/0b97ee716a008b42137776ac20f272f03641ab49/docs/role-runs/05-item-author/ecosystem-v2/handoff.md
[pack-dev]: https://github.com/redefine-digital-labs/soulidity-h5/commit/2cb28ef7a169e3d638ba0b4db187837d908f6d87
[wardrobe-dev]: https://github.com/redefine-digital-labs/soulidity-h5/commit/c4900ee819699ebc6c72a239bf972aea410d074b
[trade-dev]: https://github.com/redefine-digital-labs/soulidity-h5/commit/764111a9ec1509a4adc26ced6f2ce8da870edd4d
[revoked-dev]: https://github.com/redefine-digital-labs/soulidity-h5/blob/8a854ad2fd4f8b42c642aeeae8af2b8323196b83/docs/role-runs/06-reviewer/ecosystem-v2/c03/README.md
[integration]: https://github.com/redefine-digital-labs/soulidity-h5/tree/codex/ecosystem-v2-integration
