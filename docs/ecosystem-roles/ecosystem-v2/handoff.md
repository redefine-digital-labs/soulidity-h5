# 双产品迭代、验收与发布交接

2026-11-17 · 莫斯科时间。沿用[任务台账](../任务台账.md)、[53 项验收映射](coverage.md)和项目内《Soulidity 与 Animacraft 首发发布清单》。本轮排期接产品经理改稿、集成首轮、独立二审和发布评审。工程 J24 指官网直接创建，Drive J02 指自上传到养成，白皮书 J24 指装备替换、卸下与退出。

- **改稿入口。** 改现有交互稿和成熟组件，沿用 Maker、Player、Pack Studio 和素材。My Souls 卡外用 Manage 和 Sell／Manage listing，具体操作在同一个 Soul 内。界面文案统一 Pack。每屏标出角色、入口、动作、状态变化、失败反馈及下一步。 [产品经理交接 `d02c692`](https://github.com/redefine-digital-labs/soulidity-h5/blob/d02c6925a3e8fc4666407553e47e481622207b42/docs/ecosystem-roles/产品经理交接.md) · [已定规则 `6942c3c`](https://github.com/redefine-digital-labs/soulidity-h5/blob/6942c3c54d2c2b8a7663789d860715e2a1765962/docs/ecosystem-roles/Soul-Pack-衣柜与交割.md)
- **集成入口。** `codex/ecosystem-v2-integration` 本次读到 `d7345b14c284c4ea52817295fcef3f0bc0eea854`，工作树已有 Pack、衣柜和交易改动。集成交付新候选 SHA、归档和入口后，以该产物登记本轮首轮。 [现有集成交接](https://github.com/redefine-digital-labs/soulidity-h5/blob/d7345b14c284c4ea52817295fcef3f0bc0eea854/docs/role-runs/integration/ecosystem-v2/handoff.md)
- **验收入口。** `codex/ecosystem-v2-acceptance` 提供双钱包执行单和归档/HTTP 指纹校验。用例 01–06 对应新规则，直接复用原用例号和回归编号。Drive 验收栏由验收任务统一核对、追加版本和结果。 [双钱包执行单 `baa9ada`](https://github.com/redefine-digital-labs/soulidity-h5/blob/baa9ada8aa867a0227f11380144d83e309ae63cf/docs/role-runs/journey-entry/ecosystem-v2/soul-dlc-acceptance.md) · [Drive 清单](https://docs.google.com/spreadsheets/d/1ul4bwOFgcwEU5rnDq1Ayd5FIpKSHDsXXF3FWCCn-OHs/edit)
- **发布入口。** 发布任务从 `codex/role-release-ops` 接收范围、候选构建和回归证据，沿用原 Delivery／DEV／BUG 及生产回退、对账和真实钱包要求。 [发布交接 `23f262d`](https://github.com/redefine-digital-labs/soulidity-h5/blob/23f262da1b49bdd800756c8c934b55feabf07ce0/docs/role-runs/release-ops/ecosystem-v2/handoff.md)

## 本轮三条交付路径

改稿与夹具可并行。集成先完成各条入口与数据准备，再按下表接同对象到下一站。沿用两周组合评审和每周阻塞评审，进入下一阶段以交付物齐备为准。

| 顺序与责任 | 入口、改稿与交接数据 | 执行结果 |
| --- | --- | --- |
| 1 · 自上传到养成 · J02/R03 · 02、10 → 07，05/17 供装备样例 | 公开创建 → 完成回执 → My Souls → Manage → 同一 Soul 衣柜。补永久开启确认、取消/恢复、来源不兼容原因。交原 Soul ID、owner、封面、来源、Release/Part、实例和原回执。 | 同一 Soul 在开启后完成实际穿戴、保存和冷重开，卸空仍永久开启。集成先用有明确来源与兼容证据的装备。需要外部独立 Item 的自上传组合，由 02/05/07 和发布确认来源、发行资格、Release/Part，再由集成提供可实跑夹具。这里的阻塞只影响该组合。 |
| 2 · 创作到已持 Soul 使用 · J03/J04/J06、C02/C04 · 03/04/08、05/06 → 07/17 | Pack Studio 明示目标 Release 与条件，Item Studio 经适用准入发行并交实例。先经 Player Complete 创建或接收 Soul，再从该 Soul 选目标并独立付款。交 V1 Soul、V2 发布记录、两版 Pack/Item、两只同钱包兼容 Soul 及错版 Soul。 | 无兼容 Soul、错钱包、错 Release 分别有明确反馈与零扣款。购买回执绑定目标 Soul，另一只兼容 Soul 的资格独立。收件钱包能将实例转入衣柜、收纳和实际穿戴。V2 发布后旧 Soul 依原 Release 使用。 |
| 3 · 买 Pack 后换手 · J05/J07、C01/C03/C06/C07 · 07/17 → 18 → 09 → 07/10，15/16 回查旧授权 | A 为同一 Soul 买 Pack 并实际使用。逐件准备钱包库存/试穿、衣柜收纳、当前穿戴、挂牌前取回。挂牌核清单 → 撤单 → 取回一件 → 再挂牌。B 从市场核对同一报价及交付清单，成交后进 Manage。06 提供历史撤销的原实例和政策回执。 | B 接手同一 Soul，在衣柜读回已购 Pack、实际装备与当前穿戴并继续使用原 Pack。两份确认逐件一致。钱包库存及取回件留 A，A 可查原付款和成交回执。旧撤销件的原穿戴延续到 B，主动卸下后重新查准入，单独验旧商品发行限制。 |

设计先用两个演示钱包走纸面或可点击流程，注明实拍和目标稿。每轮浏览器执行以同一演示账本内 A/B 的同一 Soul、同一报价和实际生成 ID 为准。单列两轮的浏览器、日期及参与角色。相邻路径如 Collection、Physical、内容授权、外部 SDK 可沿原卡继续。

## 交付和阶段门禁

| 阶段 | 交出 → 接收 | 签收所需 |
| --- | --- | --- |
| 改稿可集成 | 产品经理与对应角色 → 集成 | 标注过的原稿或可点击入口、原子情境及 Drive 行、按屏说明、实际与目标差异、两钱包脚本和样例数据。关键改稿覆盖目标 Soul 选择、转入/试穿/收纳/取回、挂牌与买方同清单、成交后 Manage 和卸下告知。待决项写负责方与影响范围。 |
| 首轮实跑与冻结（A01/A05） | 集成 → 独立验收 | 一份确定的源码 commit、构建命令、归档路径与 SHA-256、部署或可重建的回环入口、app/theme/HTML/catalog/manifest 指纹、角色路由与清空方式。同一构建的两钱包执行记录包含实际 ID、报价、支付和交割回执、前后资产状态、截图、失败与恢复。为撤销案例附能复建的历史夹具和来源。 |
| 同包独立二审（A02–A05） | 独立验收 → 总控、发布 | 校验同一归档和 HTTP 指纹，在干净会话从真实入口切 A/B 完成各用例，复查较窄屏关键动作、旧报价、取消、签后待查、错钱包和刷新。如果修了行为或重做制品，固定新候选，保留前次失败，并重跑受影响的前后旅程。验收任务统一把结论与版本证据回填 Drive。 |
| 发布范围评审（A06） | 发布、总控 → 原发布记录 | 给出这次可开放的旅程、已证环境、回退锚点、未覆盖与接续 Owner。H5 的两个钱包使用演示账本。若纳入正式网站，仍走真实钱包、正式部署与链上证据要求。首发邀请批沿用官网工程 J24 真钱包同 ID、两份原文冷读和原交易恢复的门禁。 |

可直接附到原卡的单项记录：

> Drive 行／原子编号 · 用户目标 · 交出方 → 接收方 · 规则提交 · 产品 commit／制品 SHA · 环境和入口 · 角色、钱包、对象、Release、原请求 · 每屏动作与图 · 前后状态和费用 · 失败和恢复 · 首轮报告 · 同包二审报告或缺口 · 下一步及原 Owner

**当前可并行接续。** 产品经理与角色先改稿，验收可准备空会话运行、夹具检查和 Drive 增量。集成待交新冻结候选及两钱包首轮回执。存量钱包 Pass 如何关联 Soul、旧购回执如何映射和退款策略继续由产品与原支付/合约主责评估，R10 写明旧数据及影响。新购与换手可用明确的新规则样例先验。

## 已验历史版本与当前口径

| 版本 | 可复用证据 |
| --- | --- |
| `7ff640852ada1efd62ec36f37b5b1da9411e75ae` · 归档 SHA-256 `a3da3f8687fd4df6978df1bedf869e307644f21635953165efcde01891457181` | 旧 H5 的钱包 Pass、挂牌卸装和成交清附加；C01 的只购、已附加未穿戴、已穿戴均已做同包独立二审。C03 的历史撤销用例也有独立记录。本轮改用跟随 Soul 的已购 Pack 和衣柜交割，用新的冻结构建登记。 [历史 C01 实跑](https://github.com/redefine-digital-labs/soulidity-h5/blob/516f112b1f27deca32bcc2e241e2113d7ea8250e/docs/role-runs/journey-entry/ecosystem-v2/evidence/frozen-7ff6408/c01/README.md) · [历史冻结文件](https://github.com/redefine-digital-labs/soulidity-h5/blob/727ee8be79da2f73c45a7a89a9426c881ccb27be/docs/role-runs/integration/ecosystem-v2/freeze.json) |
| `e272e25`、`05c0cea` 与角色 17/18 旧版补验 | 入口、同 ID、恢复、已装保留、撤销及历史交易状态可作回归参照。 [11 月 15 日排期快照](https://github.com/redefine-digital-labs/soulidity-h5/blob/491435c4b3e7f0e8727b6ff29a0952cc25a76081/docs/ecosystem-roles/ecosystem-v2/handoff.md) |
