# 03｜交给集成、相邻角色和独立验收

`codex/role-03-maker` 的 [第一轮实跑](README.md)、[逐步原型](prototype/index.html#A01.01) 和 [Drive 验收映射](coverage.md) 同目录。角色 A01–A11 与 Drive 两轮审计 A01–A06 分别编号。

## 付费 Pack 规则更新后的交接

04、05、07 使用 [V1／V2 对象表、正反例和新冻结接续](pack-restart.md)。角色候选 `2cb28ef` 已走原 Creator/Pack/Item Studio；新原型从 [A07.06](prototype/index.html#A07.06) 继续。C02 交接时同时给 Maker / Release、Part key 和目标槽、实际 Soul、Pack 和 Pass、Product / Item、收件钱包。错版 Pack 仍缺直接说明，纳入集成回归。新规则测试以 Soul 的 Pack Pass、衣柜归属、实际穿戴及双钱包读回判定。下列 `7ff6408` 留作原轮次记录。

| 交接 | 同一对象和继续动作 |
| --- | --- |
| **03 → 04、10、集成** | 给可访问的 Maker ID、版本、公开 Player 路由及确切费用。用 `MAKER-00101` 和发布 `REQ-00102` / `REQ-00106` 从角色入口进入 /v1、/v2。接手钱包各买准入，Complete 后从收据进入新的同一 Soul Manage。记录 OC、State、原始导出和来源。 |
| **03 → 05、06、07、08** | 给准确 Release、Signal Slot、800×800。新冻结再测两版同名 Pack/Item 对照。在 V1 Soul 实装 V1、拦 V2，再在 V2 Soul 查反向。本轮桌面两侧各实装合格实例并刷新。保留版本、Pack Pass、Item 归属、槽、操作和刷新后结果。 [本轮 C02](evidence/c02-readback.json) |
| **02、07、10 → 05、06** | J02/R03 从原自上传 Soul 的永久开柜回执接续，传同一 Soul、来源和 Slot；从目标准确版本发行，并实际穿戴。 |
| **08、04、07 → 18、09** | C01 交同一付费 Pack、Pass、Soul、附件及已应用样式。从挂牌到成交用同一浏览器账本，刷新双方分别试资格、原输出、装备与重新使用。 |
| **06 → 07、17、集成** | C03 交确切 Product、Item、撤销前后及持有人。06 在 ffcd748 记录迁移后仍可重装/发行。新冻结 7ff6408 用原历史夹具复验了已装、卸下、禁止重装、禁止发行和转给买家后禁止新装。旧审批签后未知仍由 06 与验收核准。 [新冻结读回](frozen-replay.md) · [06 交接](https://github.com/redefine-digital-labs/soulidity-h5/blob/17e7ff9/docs/role-runs/06-reviewer/ecosystem-v2/handoff.md) |

不同浏览器账本的演示 ID 仅在各自证据内有效。

| 集成项 | 回归条件 |
| --- | --- |
| **IR-M03-01、02 · J03/A04** | 负 Access/Complete 在 ffcd748 拦截。05c0cea 的公开目录可交到玩家的 V2，作者收据仍按钱包隔离。新冻结复验两条。 |
| **IR-M03-03、04 · R06/C02/U03** | V2 草稿入口明确后继工作区。标“最新 V2”的动作固定 /v2，恢复作者旧会话时标明 V1。当前 Manage 无版本路由恢复 V1。 |
| **IR-M03-05、06 · U07/U08** | 320／390 复查 Parts/Composable/预检，测试默认隐式 Style、明确 Style、换件与刷新的单一 **Equipped** 标签。 |
| **A02/A05 角色场景 · J03** | 原 Creator ZIP + Draft Recovery 接目标版本。多图层含非空规则的工程从真实 UI 冷重开；验证坏包、同 ID 显式替换、保留原项目与权限。当前本地专测以两真实图层和一条 REQUIRE 规则，经原产品桥接读回。 |
| **A08–A11 角色场景 · R01/R09/C09** | 总控确认部署的 Runtime 和直接转让的未提余额政策。集成准备 Root/版/承诺、网络、包 ID/ABI、协议与市场证书、精确 AdminCap、同 Root Treasury、两个控制钱包及一个已有 Pass 钱包。历史作者、旧票、未提余额和新收入分别读回。 |

## 原版 v8 规则与待验

- `maker_v8.move` 的 `transition_lifecycle_from_core_v8` 支持 ACTIVE → PAUSED/ARCHIVED、PAUSED → ACTIVE/ARCHIVED，ARCHIVED 为终态。后继创建要求已 ARCHIVED 的前身、精确 Root/epoch 和一次性 successor authority。H5 允许两个已公开版本的 Player。原生核对历史公开范围、当前授权和既有装备引用。
- `treasury_v8.move` 的购买和 Pass 校验要求 ACTIVE，旧 Pass 对象仍可作为历史证明。暂停/归档后，同 Root 仍可由当前控制钱包持对应 Cap 合法提取。按钱包对账旧已提、当前未提和未来收入。
- `market_v8.move` 的控制挂牌要求同 Root **PAUSED**、金库余额为零、持当前 Cap。挂牌托管原 Cap；买家非卖家，使用当时精确的报价、版本、承诺、epoch。确认后买家取新 Cap、epoch +1，Root 保持 PAUSED，单独 Resume。取消退回原卖家，epoch 保持。归档或协议降级符合条件时允许回收，返还对象仍归原卖家。结算按真实报价显示协议、创作者和卖家份额。
- `transfer_maker_control_v8` 的直接转让用持有者的 Cap 轮换控制，无挂牌的金库清零检查。用非零余额的专用 Root 实测同一金库和提款授权由谁读回，产品政策待确认。既有 Pass、旧 Soul、历史作者署名和已经支付的历史收据分别核原对象。
- 任何签后未知用原 digest 查 effects，确认发生的对象写入后再开放下一步。测试数据需能安全归档，并提供可确认的报价、结算和原始回执。

## 第二轮入口

新全站冻结为 `7ff6408`，归档及七项指纹见 [专项核对](evidence/freeze-7ff6408.json)。03 已交 1440／390 的专项、C02 双向和优先五条业务的独立解包证据。验收任务可从同一归档起新 Chrome，按 53 行把角色结果和全站复验对齐，320 核关键确认和焦点。A04 保留失败与修复后证据。A06 最终关口及 Drive 状态由验收任务统一回填。 [角色专项实跑](frozen-replay.md)
