# 08 · 交给集成、06/04/07/18 与独立验收

角色分支 `codex/role-08-pack-author`，目录 `docs/role-runs/08-pack-author/ecosystem-v2/`。本包给出 [原型](index.html#B02.01/1)、[覆盖与不可达](coverage.md)、[版本及同对象台账](README.md)，保留第一轮可复跑证据。共享 H5、全局台账和旧轮次不随本包修改。

## 集成改动单

| 优先 | 依据 | 目标和完成条件 |
|---|---|---|
| P1 · 发布文案 | [B02.01](index.html#B02.01/2)，`src/animacraft.jsx` 的 Pack Studio | 候选外部草稿仍显示 “The Maker author reviews this release before players can acquire it.”，与同钱包两阶段完成后可买矛盾。把候选说明改为发布公开、兼容的确切版本与 Slot 即可独立发布。旧发布版准入说明留在历史轨，不把 Native 准入一并删掉。 |
| P1 · 交接入口 | [B02.01 回执](index.html#B02.01/4)，`src/main.jsx` 的 `resultLinks` 和 Request 完成态 | 作者回执同屏展示发布 ID、Maker ID / 精确版本、买家可打开的入口。保留 Open Pack release 到作者详情；加明确买家出口 `#/so/pack/<packId>`，并检查 Player 带 `/v<version>/<packId>`。作者任务止于核对该入口可买，不把角色 04 的实际结算算作 08 的主验收。 |
| P1 · Included 结算门槛 | [B03.03](index.html#B03.03/1) · [模型负例](evidence/model-replay.json)，`src/model.js:packAccess` | UI 没有 Included 的独立领取，正常通过精确 Maker access 派生。合成请求：收费 V1、NFT Holder 无 V1 access，直接发 0 元 `packAccess` 后仍结算并生成 Pass。提交层也应拒绝该路线（或产品明确要求发行时实施精确 Maker pass 校验）；负例无 Pass/收费，已具 V1 access 的派生使用仍正常，V2 access 不替代。仅在 demo 账本复现，未声称有远程交易利用。 |
| P2 · 暂停/恢复 | [B06.01](index.html#B06.01/1)–[B06.05](index.html#B06.05/1) | 保留候选明确的“暂停新领取/购买”与 0.02 模拟费，不把它译作原 Runtime PAUSED。详情区分原持有人、新买家、旧报价、派生资格；过期恢复重走报价，无重复扣费。若要改 Included 的暂停含义，先决定免费母版派生与新 Pass 发行的目标政策。 |
| 待定范围 · Native | [归档](index.html#B06.06/1) · [转出](index.html#B07.01/1) · [接手](index.html#B09.01/1) | 拆开 Offer、准入、Pack release lifecycle、PackAdminCap、Treasury；接入时分别验证前置、交易、对象读回。原 v5 与 v8 的母版控制 / 准入规则需明确目标版本；J27 的付费控制交易需独立市场对象与结算契约。没有同一 ABI / 对象读回前保持待验。 |

**给台账汇总的增量：** 08 行加本目录的原型、覆盖表、交接链接。B01 子项 B01.01–02；B02 B02.01–05；B03 B03.01–11；B05 B05.01–10；B06 B06.01–07；B07 B07.01–03；B09 B09.01–03。B02 父项保留旧“待准入”的历史语义，在候选证据列新增“兼容公开发布直接生效”；B05 增补可恢复请求、旧审批迁移与原 Runtime 撤销；B06 将 offer pause 与 Native pause / archive 分列；B07/B09 标 N/S。B04、B08 保留原归属；其余父编号不变。待冻结复验前，第一轮标「角色已审 / 冻结复验待执行」。

## 同对象交给哪个角色

| 接手 | 同一对象或入口 | 独立验收要继续的事 |
|---|---|---|
| 03 · Maker 来源 | `MAKER-TINY` V1、V2 | 发布 V2 后，旧 Pack、旧 Soul 与原母版绑定不漂移；固定、未公开、未定位各自有门槛。 |
| 06 · 准入 | 历史版 `b01/b02` 的同一外部 Pack；Native exact Registry / release | 在有准入的目标版本验证仅当前 Root Admin 可执行、过期 revision 与撤销；候选 H5 只核对旧请求迁移/退役。 |
| 04 / B08 · Pack 权益 | 桌面候选 `PACK-00102` / `MAKER-TINY V1` / `#/so/pack/PACK-00102` / `PASS-00104` | 用此入口实际买/领、核对使用前后的 Pack 配方和额度；多钱包、Included、cap 过期、同 Pass 续用以及 Native policy 由其主验。 |
| 07 · 同 Soul 与锁 | `SOUL-00108`，`#/so/wardrobe/SOUL-00108/PACK-00102`，同 Market Buyer | 已验证同 Soul 移除再装备。另选已存在、未附加的兼容 Soul，分别验证 Attach、Equip、错误 wallet、挂牌/转手、原样式与 Pass 的读回，不用另一 Pack 冒充。 |
| 18 · 收据与收入 | 原购买、Complete、装备请求；原 Runtime exact Treasury | 分别显示领取和 Complete 费、未提/已提、原收件钱包与当前管理者；H5 模拟余额不等于生产金库。 |

## 第二轮冻结条件与复跑顺序

1. 集成提供**新的冻结提交和归档**、站内角色入口、两站启动方式，以及 app、theme、目录/导航与资产摘要。保存初始对象与导出结果，并指出是否包含 P1 改动。当前 `ffcd748` 只是本轮角色对照快照；旧发布和过往复验结果不能沿用。独立验收 chat 为「验收｜角色目录、覆盖与独立复验」（`01a1c121-d3ac-71a1-9bc6-8015e3a4ea39`），不预先盖章。
2. 用新浏览器资料分别走 1440 和 390 px：官方、外部、已发布 V1/V2；错/断钱包、坏素材/额度、同草稿标签冲突、取消/拒签/失败/未知/原请求刷新。随后从**同一**发布回执进入买家端：记录三个交接字段，已购/未购、暂停/恢复、旧报价、实际选样和 Complete，再核同一个 Soul 的装备和 Pass。错误场景要记无付款/无对象或只保留已成功段，拒绝截屏替代提交后的读回。
3. 04/07/18 用同一组可复现对象补齐领取/收费/额度、Attach/锁、收入；06 用实际目标版本验证准入或退役。逐条记录点击路径、签名前后读回、错误钱包、资产 ID、原始回执、截图及判定。生产另跑授权的对象集；独立 H5 通过不替代生产。
4. Native 实机目前还缺 **目标链/Package 与 ABI、正式 Maker Root ID/版本、Registry revision、可操作测试 Pack release、当前 Cap/epoch、同 Pack Treasury、两个明确授权的控制钱包与独立 Pass 钱包**。归档是终态，应有可归档测试发行，不能随手用现存生产 Pack。还需对应 Walrus 报价、内容承诺核对与可追踪交易回执；付费路线需合规的试验支付余额及结算计划。没有这些只做只读源审和交互说明。
5. 以同一 Pack/Cap/Pass/Soul/Loadout/Treasury 执行原生正反：ACTIVE 正常发放/选择/证明；暂停阻断新用、恢复且准入仍有效；撤销后错误 resume；归档后拒绝恢复、历史读回；移交后 owner 和 Cap ownership 同时切换且 epoch +1；旧钱包/旧请求拒绝，原 Pass 与既有引用不漂移；当前未提余额与历史已提现分开。签后未知用原 tx digest 查询，核对 effects 和对象所有权，未读回前不重签或宣布成功。浏览器设计补图不当作链上截图。

**生产参考的限度。** 白皮书 E14 索引中的 `p1-wallet-player-complete-live.json` 本地读回 SHA-256 与索引一致（`b3a7e0ebe713a3c04a6de395bff5639689b5ed2b43a47c81922225c8051aee65`）。同目录 `production-management-handoff.json` 本地副本更新为 2026-11-09 11:56 UTC，SHA-256 `14441ca576183a740aeb33872f4305c433b8bbcde06c71e26e765b5c6a6684af`，与 E14 记录的 `bc176f8a…` 快照不同。后者不能当作这一副本的摘要。该副本 pending 明确记录 Free Pack REGISTER 旧交易未上链、最新为隔离模拟且 Walrus 报价曾变、Violet 与普通 Player 已有证据但 active Pack Style 待验、正式 Pack 编译器承诺修复及真实付费获取/Pack Soul 待验；待验 PR #123–#126 分别涉及 Pass 库存、生命周期/金库、Pack 版本、编译承诺。这些都是当时记录，不断言今天的部署状态。交接需重新读目标配置和交易，不用本地模拟对象替代。

## 2026-11-17 续审接续

[本轮实跑与版本](continuation-2026-11-17.md) · [清单映射](coverage.md#drive-验收清单的-08-映射) · [精确回执](evidence/sale-handoff-2026-11-17.json)

- **08 → 04／07／09／18。** 用 `7ec8ccf` 新账本重现同一个 `SOUL-DEMO-TINY`、`PACK-ARCHIVE`、`MAKER-TINY V1`。把 B01.03、B03.12、B06.08 收进角色目录。买卖评审按 C01 增加交付说明，明确挂牌卸下的是当前槽选择，成交清掉旧持有期附加，Pass 留购买钱包。买家在成交前应清楚 10.00 的交付与另行使用 Pack 的条件。验收查数字、钱包、实际装备和原 Soul，保持 Owned 卡的 Manage / Sell 层级。
- **06／07／17 与 08。** C03 的 External Product / Item 用角色 17 已装备→撤销→卸下→买回仍禁装轨迹。B05.11 独立核 Pack Registry、当前 Pass、Loadout holder 与 revision，按部署逐项读旧选择、清除、重选与证明。在冻结候选单列首次准入规则和已撤销历史对象状态。需要目标 Pack release 与相符的 Registry、Root、Pass、Loadout，以及可执行清除的实际入口。
- **集成 → 验收。** `7ec8ccf` 已通过本轮浏览器专项。工作树上还存在针对外部 Pack 文案和旧装备撤销的后续修改。本轮以归档校验的提交为准。冻结包到手后，复查两项 P1 的用户可见结果和 Included 提交门槛，接着复跑 J06、C01、C02、C03、C04 与 C08 的相关上下游，记录 A02–A06。Drive 由验收任务统一核对回填。

## 付费 Pack 新规则接续

角色实现 `f53147bd72c1cf2e6b9425e093a1e00fa5424d95` 以旧冻结 H5 `7ff640852ada1efd62ec36f37b5b1da9411e75ae` 为起点。[规则与实跑](paid-pack-2026-11-17.md) · [首次回执和摘要](evidence/paid-pack-2026-11-17.json)

- **08 → 集成。** 两个实现均按 `soul.packPasses[packId]` 持有权益。角色实现的 Pack Studio 评审明确列当前持有资格、适用 Parts、每 Soul 价格和继承结果。购买回执显示目标 Soul，商品可回读当前 Pass，同一钱包多 Soul 不共用。集成分支也在独立修改相关文件，按已选实现逐项合入，避免整包覆盖。角色版在购买后沿既有独立附加动作，集成工作区当前在购买时附加定义。以冻结版确认页与实收费用为准，验收锁定这一差异。
- **集成 → 04／07／09／18。** J06 与 C01 按新规则保留付费 Pack、其附加和目前实际穿戴。角色代码覆盖付费 Pack。独立 Item 收纳、取回、旧准入撤销和随衣柜交割由相邻角色做合并后的同对象测试。挂牌与购买确认应使用同一交付清单。
- **验收。** A01 已在角色候选跑两视口。下一轮需新全站冻结 SHA、入口及脚本标识，独立用两个交易钱包回放：购买、实际穿戴、挂牌、报价、交割、两边回执刷新。另跑已撤销 Item 的已装、收纳、取回、发行与新装。设计规定旧钱包 Pass 的归属及金额迁移单独评估，先保留原账本与回执。共享 Drive 由验收统一回填。

角色构建补跑已经关闭购买取消、原请求恢复和买家重新保存同一 Pack 样式的证据缺口。A02 仍需全站冻结。验收分支已有集成工作区的购买门槛、同钱包隔离、取消与购后实装预检。预检使用 390 px 的开发样本，按其 app 指纹单独记录。[08 角色构建补跑](paid-pack-2026-11-17.md#补跑购买取消和新主人重新穿戴) · [独立验收开发预检](https://github.com/redefine-digital-labs/soulidity-h5/blob/3b76ac7440c89cd3feb08ae536b30489f4a33986/docs/role-runs/journey-entry/ecosystem-v2/evidence/paid-pack-development-501b389/README.md)

集成暂存源码仍只有 Open Pack release，发布回执也仅显示 Pack ID。可从集成工作树运行 `git apply --check <patch>` 核对，再合入这两处变化。该补丁已对当前集成工作树做过适用性检查。它使用现有 `resultLinks` 与回执字段，避免带入角色实现的其他文件。发布后应从同一回执打开买家页，核对 Maker、版本和 Pack 路由，再切钱包验证购买门槛。[发布回执补丁](pack-publication-receipt.patch)

## 两轮冻结验收读回

集成与独立验收已在同一 `fa692e8` 冻结归档完成两轮。08 的发布、买家精确 Soul 购买及实际穿戴均通过，两份报告同读 `PACK-00102 → PASS-00106 → SOUL-00104`。C01、C02、C03、C04 的双钱包同对象、错版和撤销结果在对方分支可复查。[独立验收报告](https://github.com/redefine-digital-labs/soulidity-h5/blob/5945b4538034ec433ba64531729498d98b11fa52/docs/role-runs/journey-entry/ecosystem-v2/evidence/frozen-fa692e8/README.md)

发布回执同屏 Maker / 版本与买家直达动作已在 `fa692e8` 加角色补丁的独立构建验证。集成冻结包通过的是已有 **Open Pack release** 的交接路径。合并额外回执改动时复用补丁和断言，并登记新应用响应指纹。[额外回归与适用补丁](evidence/pack-publication-fa692e8/README.md)
