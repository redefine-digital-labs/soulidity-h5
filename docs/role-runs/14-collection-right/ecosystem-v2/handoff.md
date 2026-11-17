# 14 · 集成与独立验收交接

[角色旅程](journey.md) · [细分覆盖](coverage.md) · [可浏览原型](prototype/index.html) · [运行账本](run.json) · [2026-11-17 验收映射](acceptance-map-2026-11-17.md) · [成员衣柜交割与新持有人挂牌](continuation-2026-11-17.md)

台账基线为 `codex/ecosystem-role-atlas@0b3cfce9846f7b82834777f15490f33134bb15ab`。请在总控台账第 **14** 行保留 Q05、Q06、Q07，并把 [子编号和来源分层](coverage.md) 挂回对应行。路径是本角色分支 `codex/role-14-collection-right` 的 `docs/role-runs/14-collection-right/ecosystem-v2/`，含基线实拍、独立设计、精确运行指纹和请求编号。角色目录入口保持 `/journeys/index.html#14-collection-right`，起点是 `/?journey=14-collection-right#/so/collection/COLL-ARCHIVE`。

## 重启轮交接

依据产品决定 `6942c3c`。新增 [Q06.20 二次转让／Q07.05 零费率的冻结实拍](restart-2026-11-17/README.md)、[Q06.21 双边审核原型](prototype/index.html#r-right-target) 和 [复跑脚本](restart-2026-11-17/replay-right.mjs)。本轮发现已集成并独立复验的旧冻结为 `7ff640852ada1efd62ec36f37b5b1da9411e75ae`，两条新增复跑也取该归档。新规则仍需集成提交首轮证据及同包独立二审。旧冻结中的钱包 Pack Pass、挂牌清理样式和旧衣柜处理留作历史证据。

下一次收件请提供能同时定位 Collection、Right、成员 Soul、Maker Release 及其兼容付费 Pack 和三件指定装备的夹具。分两单核对。买 Right 只更新 Right 持有人与未来收益。买成员 Soul 才交付该 Soul 的衣柜、已购付费 Pack 和实际归入衣柜的装备及有效穿戴。若成员来源暂时无法取得兼容 Pack，采集实际阻断和对应版本，保留独立的 Right 交割与成员交割基线。集成与 07、09、13、18 对接，验收统一回填 Drive。

## 集成范围与验收差异

| 优先级 | 已复现的差异和原因 | 本轮目标与独立验收 |
| --- | --- | --- |
| I14-01 · 交易审核 | Right 报价显示本次 Collection 0.00，未来 5% 留在详情。成员报价列两条 0.60，缺 Collection/Right 与受益钱包。 | 使用已有审核组件，按对象和运行层展示本次付款、真实价基、未来费率、收款人与排除项。成员报价验证独立标的、准确成交时的受益钱包。 [Right 目标](prototype/index.html#d-right-quote) · [成员目标](prototype/index.html#d-member-fresh) |
| I14-02 · 收款人重审 | H5 `REQ-00107` 在 Right 换手前准备。换手后可原价确认，入账给当前 holder。拆包候选的 `collection::snapshot_hash` 已纳入成员报价，新 holder 会使旧报价过时。 | H5 如需与目标约束一致，保存报价时的 Collection 快照/代际和受益人，待确认前核对，变化时进入 **Review updated quote**，显示未扣款及变更，按同 Soul 重审后才签。独立重走先准备成员交易、再转 Right、再查旧请求。 [对照实跑和目标](prototype/index.html#22-member-old-review) |
| I14-03 · 交付入口 | Right 回执 **My Souls** 到默认 Owned，需多点 Collections。已发布基线有 **Acquired Soul Collection Rights**、费率和来源，收益入口在 Collection 详情。 | Right 回执增加/调整直达 **Collections**；可从已持 Right 找到同一个收益入口。沿用 Owned 卡 **Manage / Sell 或 Manage listing**，衣柜在同一 Soul 内。买家不得得到 Add member 或成员权限。 [目标和实拍](prototype/index.html#d-wallet) |
| I14-04 · 对账与提取 | H5 收益行可追溯成员和 Collection，但缺成交价/费率/成交时受益钱包。提取回执只显示阶段 0.00，320 宽的 **Withdrawn** 易断字。 | 从原成交凭据取字段，保留受益钱包的逐笔记录和提款链接。H5 提取回执分别显示手续费、到账和钱包结果，按钮在 320 保持完整。新旧持有人各自读回；资金一旦确认只记一次。 [当前收益](prototype/index.html#24-new-right-revenue) · [320 实拍](prototype/index.html#39a-bound-withdrawn-320) |
| I14-05 · 绑定与容量 | 绑定 H5 禁售和后续独立成员交易已走通。正确作者遇到满额时，直达新增路由仍出现通用「creator and capacity」及 Switch demo wallet。 | 分开显示永久绑定原因、非作者拒绝和正确作者满额。满额者回同系列仍能查收益。保持绑定 Right 不上市场，但合法成员买入可成功。 [满额实拍与目标](prototype/index.html#37a-bound-capacity-denied) |
| I14-06 · 真实结算适配 | H5 是总价内拆账与钱包聚合提款。拆包候选的 Right 与 Collection 成员报价均以卖家净价加费用，成员分成/卖款成交时直接发 Coin。 | 集成若连接拆包版本，展示准确 coin type、最小单位、价基、配置/修订、原交易和钱包 Coin 变化。直付行没有演示提款动作。协议金库提款留给真实 Admin（G04），不能复用成普通 holder 提款。 [候选目标入口](prototype/index.html#d-native-direct-paid) |
| I14-07 · 上传样式的挂牌审核 | 真实上传的样式在 Sell 审核显示内部 `part-… · style-…`。衣柜能用 **Signal overlay · Amber signal** 读回相同选择。 | 锁定原标的和款式后显示用户可读的槽名与样式名。继续保留原绑定 V1、底图和永久衣柜。失败重审和最终交割、买家再次实装按同一 Soul 核对。角色 07、09、18 与集成回归挂牌、撤单、买入和穿戴。 [原型与实拍](prototype/index.html#n-listing-scope) |

## 原始依据与待决边界

- H5 `05c0cea` 的 `src/creation.jsx`、`src/trade.jsx`、`src/soulidity.jsx`、`src/main.jsx`、`src/model.js`。基线已发布证明以 `cc5cf99:docs/role-runs/publication-05c0cea.json` 为准。本轮从发布对应本地只读包复跑，当前运行指纹见 [run.json](run.json)。
- 候选 `release/sprint-01/contract-source/move/soulidity_collection/sources/collection.move`，`create`、`add_soul`、`list`、`cancel`、`buy`、`delete_listing`。创建生成独立 Collection 与 Right，Right 锁在原 Kiosk。买入转移锁定的原 Right、更新 holder 和 epoch，作者和成员表保持。tradeable 和 Kiosk/Account 约束独立。取消退还 PurchaseCap；订单终态清理并不移转资产。H5 的 `marketRev` 与模拟合并 ID 不能冒充独立对象证据。
- 候选 `soulidity_market/sources/market.move`，`collection_quote_hash`、`buy_soul_with_collection`；`soulidity_maker_terms/sources/maker_resale.move`，`quote_collection`、`component_fee`、`settle`。成员报价绑定 Collection 快照，旧受益人不能被静默替换；成员交割和版税支付在同单读回，卖家、作者、当前 Collection holder 可以同址，按费项分别结算。
- 候选 `soulidity_foundation/sources/economics.move`，`right_total`、`right_sale`、`withdraw_income`。Right 价格是净价，平台费按当前配置另加；用户所得直接进受益地址，`withdraw_income` 是协议管理员能力。现网版本、费率和金库适配由发布任务核对。白皮书 E06/E08/E12/E17/E21 对旧线路和版本差异作了记录。Collection 的 floor 在候选作为策略数据出现，当前只对 H5 的成员挂牌门禁下结论，不把 H5 的 floor 校验外推到生产。
- **待决**：是否同时支持旧协议结算、拆包直付与演示提款；是否需要迁移历史总额但无逐笔来源的余额；过期报价/暂停期间正确的用户退出和查单能力；真实托管的最小证明。先提供确切包/版本、配置/币种、对象、有效凭据、事件和 Coin 余额，才可对生产下结论。

## 第二轮独立验收

**第一轮已完成。** 本角色分别在 1440 与 390 实跑可转移和绑定分支，320 补验绑定收益回执，另用第三个干净的 1440 上下文实跑角色 13 → 14 同对象交接，并用同基线模型单独验证余额不足、竞买、提取金额变化和 0% 等分支。原型按钮、图源和文档链接另做了逐项核对。此轮不沿用 v1.4 或 `e272e25` 的通过记录。

**第二轮交给既有「验收｜角色目录、覆盖与独立复验」任务。** 旧冻结 `7ff6408` 和独立记录已就绪。按 `6942c3c` 实现的更新版仍在集成，新规则冻结包及独立验收入件待交付。需要集成提供 I14-01–07 的变更或延期声明、候选提交、包及入口/应用/目录指纹、角色入口和钱包夹具。冻结后请用新浏览器走以下验收卡，独立记录实际状态、截图、原对象和请求，不引用本轮作为新候选的通过结果。

1. 从角色目录实点 H5 起点。使用角色 13 的新 Collection 和已发行成员，交接时保留同 ID，核对右侧按钮不会把账本重置成种子。预置对照另跑 `COLL-ARCHIVE`。
2. 可转移 Right 的 holder 实做挂牌、改价和撤单。切不同买家，18.00 原报价失效，20.00 重审。实际报价以新候选数据为准，核对取消、拒签、已知失败、未知原请求查询、错误钱包、争抢和重复确认。
3. 先成交一次成员取得历史 0.60；准备第二个买家的同 Soul 报价；转让 Right 后校验是否要求重审。核对成员 1、成员 2、Right 三笔回执的同对象链，原 creator 仍有发行资格，新 holder 无该资格，成员 owner 单独变化。原 holder 的历史资金和新 holder 的未来资金逐笔对账。
4. 发行一个绑定 Right，验证持有者不能列卖、访客不能买、正确作者容量用尽也不能发。其独立成员成交并取得相应收益；若费率 0% 仍成功交付。用源对象回执核对绑定选择。
5. 分别试演示提款和任何新直付分支。只按该环境实付路径读回。覆盖刷新后的原请求、晚到索引与重复读取、320 的 Withdrawn，以及故障时保持原合法退出路径。
6. 若新候选接真实托管，另给 Kiosk/Account 不匹配、过期/暂停、正确账户可取消、终态清理与只读证据。需在已授权测试或生产验收环境核对网络与 Coin，未准备时记录阻断原因。

7. 补走 Q05.05、Q06.18–19。受让后再次挂牌 Right，卖出开启衣柜的同一成员，验原 owner、受让者、成员买家各自的权限。从审核页的卸装名称回查原槽，独立确认买家穿戴、刷新恢复、挂牌期间入账和撤单后原款提取。上游上传开通与装备规则交 02/07，成员买卖交 09/18。

角色 13 提供可转移和绑定 Collection 的发行回执与成员对象。角色 18 与 09 分别提供成员挂牌/转售和同 Soul 买入后使用证据。角色 07 提供已启用 Wardrobe 的成员转售时永久状态对照。角色 14 对账只使用收件钱包的权利、资产和资金，保留其原回执。
