# 06 → 集成、相邻角色和独立验收

2026-11-17 补记。 设计提交 6942c3c 已确定 R07/C03。已装与收纳归 Soul，取回后归原钱包，历史撤销挡新装和新发。集成与 07/09/17/18 对齐 I05.08–I05.11 的 UI、交付快照和实际账本。旧 7ff6408 提供原规则对照及夹具。d7345b1 工作副本已通过七条诊断，包括旧搭配、回执钱包隔离及新版直接发行后实装。买家接手后更换其他槽与卖家重开旧衣柜的边界也已补验。正式两轮待新冻结。 [新 C03 标准与夹具](c03/README.md)

2026-11-15，分支 codex/role-06-reviewer。本次提交角色首审、可浏览逐屏原型和两个确切本地构建的对照证据。台账保留 B04、I04、I05、I10，挂接原有编号下的细分场景。 [原型](prototype/index.html#I04.08) · [操作与实跑](README.md) · [Drive 映射](coverage.md)

| 级别与 Drive 行 | 实际缺口及接续动作 |
| --- | --- |
| P1 · R07/C03/A03/A04 | **旧撤销记录与重装结果冲突。** 以 05c0cea 上由 UI 生成的 PRODUCT-00102 / ITEM-00105 / SOUL-DEMO-TINY / REQ-00108 对照。ffcd748 的演示迁移后记录仍为 Revoked，但能装回；Product 控制者以 REQ-00111 用该记录确认发行 ITEM-00112 给 OC Owner。总控确定保留历史限制或以明示迁移政策改变限制。集成同时检查 Product 发行门、Wardrobe/Player/loadout 选用和旧请求有效性，修复后复验成功和失败路径。 [证据](evidence/browser-results.json) |
| P1 · J04/J06/U03/U05 | **人工审批退役与旧对象读回。** ffcd748 的 src/model.js 用 retiredApproval 阻断旧动作，在 upgradeState 中归档旧进行中审核，并将 Awaiting Maker admission 的 Pack 改为 Published。新版 Pack Studio 外部作者仍看到审核提示。需要 05/08 和集成确认历史 Pending、拒签、已签未知、已成功的处理；未知须明确是否可查原签名、是否有费用或结果。直接发布后把准确 Release/Item 和买家入口交给接手钱包。 |
| P1 待同夹具 · C01/R04/R03 | **付费 Pack 后卖 Soul。** 08 交准确 Pack、母版与 Pass，07 给同一 Soul 的附加和实际 Gear，18/09 给交割与双方读回。规则区分附加定义、当前装备、钱包资格、旧选择、买家再装、退款或重买。需要自上传实例时先由 02/07/10 提供准确 Soul 和永久开启回执，再验来源兼容。 [交割原型](prototype/index.html#B04.13/seller) |
| 待补证 · R06/C02 | **Maker 新版与旧 Soul。** 历史正例与反向阻断已有证据。03/04/07/08 在同一新冻结夹具先 V1 实装，再发 V2，分别验 V1/V2 的 Pack 与 Item，保留准确 Root、版本和部位。用同名记录核列表和最终目标。 [版本原型](prototype/index.html#I10.03/old) |
| P2 · U01/U03/U07/U08 | 历史 390 px 长标题被裁切，已 Open 的种子标题带待审语义；历史 Pack 准入成功仍提供买家 My Pack access，签后未知中 Retry same request 的意图不清。把仍存在的问题对照新入口和按钮实跑，避免旧审核按钮进入新主线。 [长标题](screens/28-same-wallet-open-long-title-390.png) · [历史未知](screens/31-pack-unknown-390.png) |

## 跨角色输入

- **03 → 06/05/08 → 04/07。** 给 Maker Root/ID、精确 Release、Slot/尺寸和公开状态。Product/Pack 用明确 ID，从原 Studio 到回执再到站内买家入口。角色 06 只在对应历史或原生谱系核准入。
- **05 → 07/17。** Product Controller、Item holder、Item ID 和当前 Soul 的 Gear 分开。候选正向参考为 05 的 PRODUCT-00110 / ITEM-00112 / OC Owner / SOUL-DEMO-TINY。C03 当前对照用独立的 PRODUCT-00102 / ITEM-00105 / 同一旧 Soul。转手前后核锁、撤单、旧权限、继续穿戴与新装。夹具 ID 仅在各自账本内使用。
- **08 → 04/07 → 18/09。** 08 的本地候选交接为 PACK-00102 / PASS-00104 / MAKER-TINY V1 / SOUL-00108。18 对 05c0cea 补录 M01.03/.05/.06 与 M14.05，含购买未附加、已附加未装备、已装备及买家实际换装，可供冻结版对照。若要验证 C01，在一个冻结会话内从买入、实际穿戴、挂牌到成交保持同一 Soul，双方再刷新并试用。
- **02/07/10 → 06。** 上传来源须先完成永久开启，记录原 Soul、来源快照、Slot 和已开状态。发行与衣柜分别按准确来源校验。候选代码把没有 Maker 来源的独立 Item 与 Uploaded layers 的兼容门禁列出来；原型只开放有证据的出口。

## 原生源审与未决规则

原 Animacraft fresh v8 Runtime 中，Pack 准入/撤销使用精确母版和注册项 revision，要求封存内容并防重复。Pack 作者的报价、生命周期与 Maker 的准入是各自状态。候选源码在 External Open/Certified、原 Maker Cap 与证明、暂停/恢复/归档处各有约束。原生已装退出、下一次选用、Proof、旧保护素材可读性分别核对。原 v5 指南把换 owner epoch 后的新领取/使用挡在重审之前；fresh v8 的 epoch 约束授权写入。用目标链 Package/ABI、Root、Release、Cap/epoch、Registry/Payload 和真实对象读回选定实际规则。fresh v8 的 mint_owned_external_item_v8 检查 Product Cap、Active 状态和合法收件人，参数没有 Maker 准入注册表。原生铸造与后来在某个 Maker 使用须各自验收。业务退回/复提规则和真实签名费缺确认，原型保持相应待决状态。 证据定位为 Animacraft 基线 65b4218 的 sources/runtime_v8.move，Pack 准入 1909、External 准入 2614、铸造和转移 2745。

## 第二轮收件与复验顺序

1. 集成提供新冻结提交、归档及 SHA、站内入口、app/theme/导航/目录/清单指纹、准确夹具和 C03/旧审批迁移决议。目前集成工作树记录仍指历史发布 cc5cf99，ffcd748 是本地候选，第二轮输入缺失。
2. 独立验收从角色目录和实际站内入口以新浏览器会话跑 J04/J06。各走发布、发放或取权、明确费用、收件、同一 Soul 实装及刷新。分别切非法钱包、错版、错槽、暂停与占用，验证无成功回执；检查 1440/390，320 核费用、状态和按钮可达。
3. 用同一组历史账本分别留下待审、签后未知、已成功、Revoked。按决议迁移，验证正确钱包读回，旧审批可查询或正式退役，无重复付费和准入。用旧 Revoked 项重跑未发、已发未装、已装、卸下、直接与旧 loadout 重装，再交 17 查锁、转手和新持有人使用。本次发现故障的证据保留，并记录修复提交。
4. 重跑 C02 的两版同名正反与 C01 的卖方/买方同对象交割。查 Pack 钱包权益、旧和当前 Gear、已开衣柜、准确余额和报价，先完成再刷新。原型和现有证据对应表中 A01；A02、A03、A04、A06 等待冻结和实际复验。Drive 行由验收统一更新。
