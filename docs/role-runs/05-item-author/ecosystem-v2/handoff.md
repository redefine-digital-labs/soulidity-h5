# 05 → 集成与独立验收

## 2026-11-17 新规则接续

- **05 → 07。** 在集成冻结 `fa692e8` 实跑的同一对象为 `PRODUCT-00102 / ITEM-00104 / MAKER-TINY V1 gear / SOUL-DEMO-TINY`，Market Buyer 发给 OC Owner。发行请求 `REQ-00103`，取回后再转入并实装为 `REQ-00109`。试穿、收纳、穿戴、卸下和取回各有证据。[实际请求与画面](wardrobe-handoff-2026-11-17.md) · [I08.09](prototype.html#I08.09/1)
- **集成确认页。** `Transfer & equip` 选样应列准确目标 Soul 和 Release；收纳／取回下一步最终钱包页应带 Item ID。保留 Item 与 Product 回链、发行回执及准确 Part。为同钱包两只合格 Soul 验证不会把旧选定目标带入新请求。[缺口与证据](wardrobe-handoff-2026-11-17.md#确认页缺口)
- **07 → 09 / 17 / 18。** 在同一试验账本继续用原 Product 和 Item 测在钱包、已收纳、已穿戴和已取回各自交付。新规则的付费 Pack 绑定准确 Soul，衣柜内实例随该 Soul，钱包实例不随交割。保留原历史准入样例，由 06/07/09 验旧 Revoked 的已装可读、主动卸下后按当前规则禁新装，原 Product 新发行单验。
- **A01–A05。** 可将 `fa692e894aa3e8ac562912f68478d678920de0a7` 与归档 SHA-256 `f3c874086a654c85add32692402f0603e16638cb7681260b6c750a99bcdc452c` 交独立验收。用相同包重新从空白会话切两钱包，登记实际 ID 及双方回执。C03 夹具摘要见冻结清单；原 `7ff6408` 历史结果保留。[冻结清单](screens/nov17-wardrobe-handoff/integration-freeze.json)

角色范围和原型已落在本角色分支。管理基线为 `0b3cfce9846f7b82834777f15490f33134bb15ab`，已发布 H5 产品参照为 `05c0cea16454531ff5a633e914e33830e9aaf287`，第一轮无审批候选实跑为 `ffcd748dfe6721bc7f5cddc31fbca86c6624b7b5`。本补丁用于更新角色与原型链接，不直接编辑共享 H5、Atlas 或线上站点。

- [角色步骤与首轮结果](README.md) · [覆盖表和源文件定位](coverage.md) · [可浏览原型](prototype.html) · [浏览器结果与 HTTP 指纹](browser-results.json)。
- 交给 07 的稳定输入为 `Item ID + Issued to`，辅助字段是 Product、Maker Release、Part。实际验收候选为 `ITEM-00112 / OC Owner / PRODUCT-00110 / MAKER-TINY · V1 / gear`。先切收件钱包，再从 Components 或 Item 详情进入同一个兼容 Soul。未挂牌及当前槽、实装和旧 Item 是否仍在钱包要分别查。
- 交给 17 的是独立 Item 及当前 holder、是否占用或挂牌、原 Product 和版本；交易不转移 Product 控制。05 的已发实例在归档后仍可持有，交易入口可见，真实买卖资格交 17。旧或原生准确政策需要 Maker 审核的才接给 06；候选的新 External 直发不经 06。

| 台账条目 | 集成使用的增量 |
| --- | --- |
| I01 | 保留官方 H5 Base 作者定义和发放，挂 .01–.05，区分错钱包和版本政策。原 v8 的 holder claim 是 .04；别把 H5 的 Base Product 交易当 native ABI。 |
| I02 / I03 | I02.01 是候选直发，I02.02 和 I03.01 是旧版 Open/Certified，I03.02 是原 v8 凭证。历史编号都保留，不把旧等待、认证或 Maker 撤销放回候选主线。I03.04 单列旧撤销迁移风险。 |
| I06 | 补暂停、持有/已装/新装、恢复、归档、非控制者和过时报价。P1 先定 Base 文案/行为与旧撤销迁移，再冻结。 |
| I07 / I11 | 改为“原 v8 源码＋设计原型，未跑 H5/生产”。I07 为转让人，I11 为受让读回、只收 Item 与只收 Cap、暂停/归档边界。不要给现有 H5 补一个虚假的可签入口。 |
| I08 | 发行回执、错钱包、无合格 Soul、失败与未知查询、列表未读回、占用与挂牌。目录文案先选择 Recipient，再 Review issuance。把回执和 07 手动切钱包写清。 |

| 集成问题 | 证据 / 建议验收 |
| --- | --- |
| **P1 · 旧 Revoked 进入候选后恢复操作入口** | 旧 H5 `PRODUCT-00102 / ITEM-00113` 撤销后禁新装。受控移入 ffcd748 后原 holder/编号保持，新发和选样按钮均可用。需要确定旧撤销是否保留，以及既有合法装备和旧请求的展示。如果采用全量迁移，要明确写在迁移规则与 UI；如果保留限制，须在同一旧 ledger 重放见实际拦截。上线决定前同时提供旧、候选和生产三套证据。 |
| **P1 · Base 暂停文案与新放置不符** | 暂停挡新发行，已发 Base 可卸可再装。External 暂停则挡新发和新装。应明确 Base 是否只停新发，若是则改提示；若要同时挡新装，保留既有装配和卸下出口。归档 Base 同类分支应单独验。 |
| **P2 · 版本、草稿与状态显示** | Maker 工作台 Item Studio 入口保留准确版本，公开已发布版本给外部作者直达。上传处紧邻显示期望尺寸和已存文件；切槽前确认或按 Part 保留。旧 Pending/Revoked 与新 Active 的显示不要暗示生产审批已生效或历史撤销消失。 |
| **P2 · 安全反馈与恢复** | 不同 recipient 的在途请求拦截需要当前弹窗内可见。旧修订、错钱包、已签未知、新失败分别保留精确对象和正确动作。已签未知先查，查询成功后刷新不会重发。上个 H5 审计的通过结论不代替新候选复验。 |
| **I07 / I11 原生依赖** | 需要当前可调用 Runtime/Controller、有效 Product Cap、网络/钱包、历史效果读取、转让政策（含归档入口）、交易及历史/未来收益的独立规格或真实读回。当前 H5 无控制交接写入口。设计保持源对象和旧历史，暂不写推断的市场价格或收款权限。 |

**交独立验收的第二轮**。依赖为新集成 SHA、HTTP build 及测试入口、候选对 P1 两项的明确决议。第一轮由本角色作者实跑及逐屏核对，第二轮须由独立验收任务在新冻结构建、新浏览器储存上从实际角色目录开始。尚未取得该冻结构建。

1. 开 05 实际入口，1440 与 390 各跑至少一条独立 Base/External 主线，另用 320 查签名前字段与控件。先用非 Maker 尝试 Base，再切 Maker 完成；公开外部路径用另一钱包发到有合格 Soul 的收件钱包。
2. 用 V2 Gear Fixed 和 V2 Body 实例、旧 V1 Soul、坏 PNG、错钱包验收阻断与状态保持。并发准备不同收件人、同一原请求取消／拒签／确认失败／签名未知；刷新与查询同一 ID，计数只加一。验证回执、Components、Item、Wardrobe 的准确 ID 和钱包。
3. External 已发未装与已装各保留一件。暂停时新发/新装受阻，原穿戴可读可卸；恢复同一 Product，再装同一 Item；归档后无恢复/新发/新装，历史 holder 不变。独立复验 Base 暂停/归档已确定口径。
4. 迁移一份旧 Pending、已签未知、已完成、Revoked 的独立演示 ledger，确认旧审批写入口、合法历史读回和新发/新装各按冻结政策。记录旧和新 Hash、对照 ID。样式引用或历史存储迁移另验。
5. 原生交割进入工程验收时分别用 A、B、C。A 转 Product Cap 给 C，B 持已有 Item 且已装；C 管理同一 Product，A 失去旧 control epoch 写权，B 的 Item/装备/交易限制保持。另测仅实例出售、暂停后交接、归档边界及原请求失败/未知，历史回执和收入按原交易读回。无真实 Cap/环境时保留为设计待验，禁止记通过。

## 2026-11-15 补验与角色接续

本轮用两个已知构建加做三个缺失分支。每个分支使用全新 Chrome 存储和独立账本。对象编号在各账本内有效。[实跑证据与 HTTP 指纹](continuation-2026-11-15.md) · [清单逐行映射](coverage.md#53-项清单的-05-映射)

| 清单与子情境 | 交接输入、接续方和剩余动作 |
| --- | --- |
| R03、J02、J04、U02、U04 · I08.07 | 02、10 提供新上传的原 Soul。07 从该 Soul 开衣柜，回传建好的精确 `Maker/Release/Slot`。05 用 Market Buyer 发行同源 Item，回传 `Delivered asset / Issued to`；07 用 OC Owner 戴上、刷新、卸下、回 Owned → Manage 重入。新增样本是 `SOUL-00102 → MAKER-00104 V1 / Signal → PRODUCT-00107 → ITEM-00109`。 |
| R06、C02 · I02.03、I08.08 | 03 向 07 提供 V2 发布请求和不变的旧 V1 Soul。05 分别给 OC Owner 的 V1 Gear、V2 Body 已到账。07 核实 V2 Body 被挡且 V1 Gear 实装；04、08 追加两版 Pack，确认准入、附加和费用均匹配准确版本。 |
| R07、J16、C03 · I03.04、I03.05 | 06 撤销同一 Product，07 保留已装读回再卸下。05 给 17 Product、Item、原持有人和禁装原因。旧版买方成交后读回同一实例以及 Revoked 限制，卖方只保留 Product 控制。集成仍需确定旧撤销迁移与最终准入策略；冻结版用有合格 Soul 的买家验证购买后也不能新装。 |
| R04、J06、J07、C01 · I08.01、I08.06 | 05 提供原独立 Item 的 Product、持有人及占用。04/08 提供已付费 Pass、选用 Pack Style、实际应用到同一 Soul 的原回执。18 挂牌前逐项说明卸装哪些槽、Pass 及独立 Item 留在哪个钱包；09 从挂牌进入同一 Soul 买入；07 回查买方实际不会继承的资格以及仍可重用的装配。18 已有分支证据，需在新冻结版双向复验。 |
| R01、R05、R09、C09 · I08.06、I07、I11 | 07/17 核真对象的 Reference、Soul-bound、Free 行为。原生 Product Cap 团队给准确 ABI、控制钱包、旧 epoch 及收益读回。本地补验只更换独立实例 holder。 |
| R10、C10、A02–A06 | 当地集成分支仍是 `cc5cf99` 发布记录，产品为 `05c0cea`。无审批 `ffcd748` 是独立候选。集成需交付新版 SHA、可验证静态构建、冻结角色目录入口、Base 暂停决议以及撤销迁移决议。验收任务记录应测的钱包、对象、时间和证据，复核后统一回填 Drive。 |

17 已在旧版的另一条完整账本复跑同版本买家。OC Owner 买入 `ITEM-00108` 后，在自己的 V1 Starfarer Gear 槽仍因撤销而不能选款。独立验收可复用该买方准备方式，按当次的同一对象重复两边读回。[17 专项证据](https://github.com/redefine-digital-labs/soulidity-h5/blob/0ce36b0ef65d1146f53308b6ffb7e472f52511a9/docs/role-runs/17-component-trader/ecosystem-v2/diagnostics-2026-11-15.md)

18 的 `a2a97e7` 补验把只购 Pass、已附加未装备、实际已装备分开。旧版中买家持同一 Soul，可用原 V1 Maker 样式换装，Pass 留在卖方。挂牌说明还缺附加从挂牌到成交的去向。C01 由 18、09、07 在新冻结版复核，05 提供独立 Item 发行及持有证据。[18 原始装备与成交样本](https://github.com/redefine-digital-labs/soulidity-h5/blob/f1c375a977506fcbde6afc6463299b8cd6081d3e/docs/role-runs/18-soul-seller/ecosystem-v2/README.md)
