# 04 · 集成交接与独立复验

## 付费 Pack 新规则接续

按产品经理交接新增 P07.h–P07.k。集成可以直接复用 `qa/player-paid-pack.mjs`，角色 H5 和开发快照已经通过双视口检查。角色实现提交 `63e5df630747c734a799c2a0c23fa19b2ec04262` 和当前集成实现有重叠，优先核实际构建和步骤，不整笔套用代码。Pass 模型字段与集成同为 `soul.packPasses[packId]`。 [当前规则、脚本、角色证据和待验条件](paid-pack-recheck.md)

R04、J06、C01、C04 使用 P07.h–P07.k 和新版交割规则。旧冻结的 P07.a、P12.c 及旧轮 Pass 留钱包结果保留原版本标签。完整第二轮须在集成登记的新冻结包，用同两钱包核挂牌、成交、接手和原回执。

## 既有记录

把这份资料登记到台账 04 项及 J14–J21、V1-03，沿用 P01–P12、B08 与 PK/EQ 原编号。稳定子编号、画面、原站路由和下一屏在 [coverage.json](coverage.json)。台账可在原“待补重点”后挂 [Player 旅程](README.md)、[浏览器原型](prototype/index.html#P02.a)、[本轮证据](screens/h5/readback.json)，标为“角色设计 + 旧 H5 冻结基线已复跑；新候选独立验收待接”。本提交只包含角色目录，供总控选取，无公共 H5 源码变更。

## 2026-11-17 接续

- **18 / 09 / 07 · R04、C01、A03。** 新增 P12.c。历史冻结 `e272e25` 已从 Player 买 Pack、手选并发行同一 V1 Soul，再用两个模拟钱包交易和换装。请在生态 v2 新候选复跑 Pack Pass、原配方、挂牌时的当前装备、成交时的附加和买家可用结果。挂牌与交割审核应把两个生效时点分别写清。旧版 Owned 卡仍有 Wardrobe，U02 按新候选复验。 [逐屏与账本](continuation-2026-11-17.md)
- **03 / 08 / 07 · R06、C02。** 新增 P05.b。在旧 Soul 发行后发布 V2 和 V2 Pack，旧衣柜只列 V1 Pack，买家仍能配置 V1 Gear。同槽 V2 实例受限和 V1 实例实际穿戴已在同一旧账本对照。新候选复跑时记录 Item ID、Root/Release 和拒绝原因。 [旧 Soul 版本原型](prototype/index.html#P05.b)
- **05 / 06 / 07 / 17 · J04、C03、C05。** `e272e25` 同一 Item 的准入、发行、装备、撤销、卸下与新装禁用已跑。旧冻结同一实例还完成了转手，新持有人在匹配 V1 Soul 仍不能新装。新候选若退休主动准入操作，使用集成 C03 历史账本夹具，核撤销状态、旧装备、同 Item 和新持有人门槛。C05 需要提供 Player 内可选独立 Item 的客户端和两个真实锁目标。 [清单映射](acceptance-map.md)
- **集成 / 验收 · U05、A02、A04。** `e272e25` 双页 Complete 仍产生一份未引用 PNG。修复后核正常单页、同 draft 并发、错钱包、重连和未知结果恢复的请求及附件数量。等待生态 v2 新冻结 commit、构建指纹及入口，独立验收据此更新清单。 [并发和恢复读回](screens/2026-11-17/recovery/readback.json)

| 交接人 | 带入同一对象的字段和动作 | 缺口与集成验收 |
| --- | --- | --- |
| 03 Maker → 04 Player | Root、精确版本、内容承诺、许可、发布/可用状态、访问价与 Complete 费；先买精确资格再回同版草稿 | 给两个明确不同的发布版和有访问费的试验 Maker，验证错版、错钱包、错网和旧版停止新 Complete |
| 08 Pack / 06 准入 → 04 | Pack 真实 Release、语义 ID、父 Root/版本/承诺、控制者、当前准入、策略修订、购买回执/Pass | 合并 `7ec8ccf` 的独立包详情、可预览样式、原版回跳和明确选用；在冻结候选用一免费、一付费、一内含的 Pack，并提供已买但未选、停售、Runtime 暂停/撤销三种对照 |
| 05 实例 / 06 准入 → 04 与 07 | Product ID、Item ID、持有人、槽、Loadout/Soul ID、修订、锁与交易托管。传入未装、原目标已装、撤销后三种真实读回 | H5 Player 独立 Item 选择仍是设计，需要明确冻结目标 Runtime、部署 ID、客户端入口和实例证明。06→07 撤销后的旧 H5 卸下已复验，不能替代 04 原生 Player 新装验收 |
| 04 Complete → 10 / 07 | 原请求及两阶段回执、同一 Soul/OC/State、精确来源、原封面、当前 owner、设备和授权能力 | 从成功页进入 Owned 卡 Manage，再进入同一 Soul 衣柜。永久开启不提供关回入口。挂牌只读、成交同 Soul ID 由当前 owner 管理。交割清单明确独立 Item、Pack Pass 和私有记录的各自归属 |
| 18 / 09 / 17 交易与交付 | 卖方、买方、同一 Soul 或独立 Item ID、挂牌/托管、锁、交割排除、费用与确认事件 | 卡片只有 Manage 和 Sell/Manage listing；保留同一 Soul 的来源和原画。v8 Player Complete 后独立实例是否迁移锁、是否随 Soul 交割，按目标谱系的实际合约和回执确认 |

## 证据口径及待决

- 旧 H5 `05c0cea` 在 `src/equipment.js` 的 `packOwned` 校验 Published 与钱包资格，`src/model.js` 的 `packOffer` 仅改 `offerPaused` 和修订。既有 Pass 继续有效，购买请求按当前报价拦截。 `createSoul` 从实际选配重新核对 Pack 版本、用量与金额，只有成功发行时增加使用次数。H5 作者快捷、布尔 Maker 权限、样式 ID 都不等同原生 Proof。 [旧 H5 源码](https://github.com/redefine-digital-labs/soulidity-h5/tree/05c0cea16454531ff5a633e914e33830e9aaf287/src)
- 本地 v8 Runtime README 指纹 `f416af3c91109b831607cd0dd53ac7a6ac15e1199fa2bf9e3fd3c49f129c00be`，`runtime_v8.move` 指纹 `3f4dc15af214f6777cfd42306e596ef5a9e64c07db9535fab842bbb21e6745dd`。 `select_pack_style_v8`、`prove_pack_selection_v8` 和 Complete 附加定义证明检查当前 ACTIVE、准入及准确来源。 `revoke_pack_admission_v8` 修改准入，`pause_pack_release_v8` 修改生命周期，旧 Pass 和回执不会随之重写。 `equip_external_style_v8` 检查当前产品和准入，锁绑实例和 Loadout；`unequip_external_style_v8` 从原 Loadout 同时解除选择和锁。钱包持实例、持 Pack Pass、控制 Cap 和当前 Soul owner 是四个不同依据。 [Runtime 说明](</Users/naoernue/Documents/ChatGPT/soulidity 合约/output/user-guide-confirmed-ui/baseline/ac-exact/move/animacraft_v8_runtime/README.md>) · [Runtime 源码](</Users/naoernue/Documents/ChatGPT/soulidity 合约/output/user-guide-confirmed-ui/baseline/ac-exact/move/animacraft_v8_runtime/sources/runtime_v8.move>)
- 受保护旧图层的可见性、暂停后的只读显示和重新解密分别验。已合法取得的原始成图按原产物权限读回。当前读取不到源层时应显示具体缺项，不能静默合成另一套。已附 Pack 定义仍需证明；在本轮检视的 Runtime 中未定位到现成的公开 detach，失效附加须等待明确的恢复或重建路径。装备专用 proof 和 Complete proof 不能互换。撤销后的重新准入、旧钱包退场、同一对象锁迁移和真实协议费归属由 06/07/08 及部署规格裁定。 [原旅程索引](</Users/naoernue/Documents/ChatGPT/soulidity 合约/output/soulidity-ecosystem-whitepaper-20261109/原旅程索引.md>) · [生产与候选证据索引](</Users/naoernue/Documents/ChatGPT/soulidity 合约/output/soulidity-ecosystem-whitepaper-20261109/证据索引.md>)
- 并发 Complete 的孤立附件在本轮旧 H5 重现。验收要求相同草稿并发进入原请求只保留一份被引用封面，钱包切换、取消、确认失败和重复点击都要核 IndexedDB 与请求账本。本次故障在本地文件写入与请求创建之间，不能只数 Soul 来判通过。 [本轮并发计数](screens/h5/readback.json)

## 第二轮给独立验收

等待集成给出新的冻结 commit、HTTP app/主题/目录指纹、可访问入口和样本初始化说明；当前没有可登记为第二轮的冻结产物。接收后从空浏览器配置重走，并记录动作、原始状态和同对象回执。若只能提供 H5，则把 Item 锁、部署态撤销、真实托管和费用标作设计或待验。

1. 桌面和 390px 都从 Templates 打开指定 V1。完成基础 Maker，核 0 个 Pack 使用和同 Soul 衣柜；另试付费 Maker、错误 V2/网络/钱包，以及原版本草稿能否恢复。
2. 两个钱包先看 Pack 内容，再验证取消、拒签、已广播未知、刷新查原请求、成功回跳。对照已买未选、已选后还原、同包多 Style、两个包组合、免费转付费、免费用尽停止、总量封顶、过期报价及余额不足。核每段金额、去重、使用增量、一次性访问是否单列。
3. 有真实 Runtime 入口时，同一实例贯穿 05→06→04→07 或 17。检查 Base Included、Open、Certified、他锁、错部位、错 Root/版本/承诺、挂牌/托管、暂停/撤销/归档、合法卸下与再次装备。把 `PK06/EQ04`、`PK07/EQ03`、`PK11/EQ10` 分别跑成独立证据；同槽非法组合不得提交。
4. Complete 先冻结后改配方，核确认页用原快照。验证两段确认、错误钱包、失败、未知、已发行待索引、跨设备、双页重复，以及断开前后 PNG 与 JSON。确认成功后核同 Soul、原始封面、真实交易归属和永久 Wardrobe；另跑独立 Personal Join 防混入口。

发布前仅接受新的截图、账本或链上读回和指纹。产品能力未具备的情境，验收应记录具体断点和证据而非沿用本轮通过标记。
