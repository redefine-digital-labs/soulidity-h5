# 集成与独立验收交接

| 项 | 当前交付 |
| --- | --- |
| 分支与归属 | `codex/role-release-ops` · 发布任务 · G01/G02/G03/G04/G05/G07/G11/G12/G13 |
| 角色工作区内路径 | `docs/role-runs/release-ops/ecosystem-v2/` |
| 管理和产品锚点 | 管理 `0b3cfce9846f7b82834777f15490f33134bb15ab`。历史 H5 `05c0cea16454531ff5a633e914e33830e9aaf287`，发布记录 `cc5cf99f71f1ae359f617a3e1f972f538744a93d` |
| 可浏览入口与覆盖 | [index.html](index.html) · [coverage.md](coverage.md) · [桌面/手机设计图](screens/) |
| 第一轮角色自审 | [audit-round-1.json](audit-round-1.json) 固定原型与主题、图稿指纹和每种视口的用例。自审另对照[角色清单](../../../ecosystem-roles/角色原型清单.md)与[发布证据](release-register.md)。 |
| 第二轮独立复验 | 统一候选 `0d5e420` 的集成首轮 `ffe1b27` 与独立二轮 `c1a0ab2` 已通过同一归档，18 项业务、20 项模型及手机回归各自通过。 [集成首轮](https://github.com/redefine-digital-labs/soulidity-h5/blob/ffe1b2767c81cb03dde69295f699215480f565de/docs/role-runs/integration/ecosystem-v2/pack-showcase/round-1/README.md) · [独立二轮](https://github.com/redefine-digital-labs/soulidity-h5/blob/c1a0ab2bf8f07799c86e1b4548460ab7ea7fd16a/docs/role-runs/journey-entry/ecosystem-v2/evidence/unified-0d5e420/README.md) |
| 发布结论 | **统一候选 `0d5e420` 具备演示 H5 放行证据。** 八项指纹、双钱包回执与对账已签收。演示冷切回 `9b91ed4` 保留原付费、穿戴和橱窗状态。正式官网与主网按工程审批及实际回执接续。 [统一签收](pack-showcase-candidate-0d5e420.json) · [放行与回退审查](pack-release-review.md) |

## 台账补丁建议

总控/集成在原「发布｜首发门禁、运维与对账」一行增加本提交的 [交互原型](index.html)、[覆盖表](coverage.md)、[图](screens/)、[版本与门禁](release-register.md) 和第一轮报告。保留九个原主编号，在相应原型行挂点号子编号。第二轮字段由独立任务在其候选报告有证后回填。

## 交给集成的接线

- 在角色目录或受限运营设计区挂九组入口。公开产品的 Owned 卡仅保留 `Manage` 和 `Sell/Manage listing`。受保护读回与权利复核在同一个 Soul 的 Manage 内。永久开启衣柜按原规则保留。Maker、Pack 及 Product 变更接到现有 Studio 与准入入口。
- 用角色文件的 `REL-01`、`TX-01`、`SOUL-01`、`OFFER-01`、`VAULT-01`、`BLOB-01`、`DOC-01`、`REG-01`、`GATE-P1` 对照贯通交接。真实候选保存同一个原 ID、摘要、对象版本与签收角色。进入目标后继续原对象，不按名称重新造记录。
- 取本分支实际 SHA 和完整目录差异后冻结集成树、入口、主题与构建哈希。原型可作为独立设计页挂载；发布、暂停、配置、提款及退场按钮需要具体权限与后端实现后才可成为真实动作。
- 现网/候选证据口径以 [release-register.md](release-register.md) 为准。冲突标待决，包括暂停下各类合法退出、换控制者后旧余额和历史可读、P1 V1→V2 的旧操作兼容、下游拆包接入。各由对应合约或服务 Owner 提供 exact 证据。

## 给独立验收的重跑顺序

| 检查 | 直接走查 |
| --- | --- |
| 主线与对象交接 | 从 G02.01、G11.01 核冻结及权限。G01.02→G01.03→G04.05 核暂停与退出。G05.02→G07.01 复用同一 `TX-01/SOUL-01`。G12.01→G13.02 冷开核同 `BLOB-01/DOC-01`。 |
| 错误和恢复 | G01.04 分开跑错网、错 Cap、错谱系、旧 revision；G07.03 未知与覆盖不足；G12.02 认证已成而读失败；G13.04 旧钱包/代际与真实有权对照。刷新、返回、拒签、交易失败与成功待索引分别保留原身份。 |
| 资金与退场 | G04.01、G04.03、G04.04 核不同账本角色、币种、差额、真实提款能力和原摘要。G11.03/04 核旧制品兼容、未确认操作、原对象与可证退出。 |
| 屏幕 | 1440、390 主线和关键分支，320 看溢出、可操作按钮和原字段。逐屏对照差异，截图须标实际渲染、设计夹具或正式读回。 |
| 判定 | 记录精确候选、网络、原操作、钱包角色、前后对象和金额、检查点、图/日志 SHA、失败与剩余门禁。只读或原型通过对应自身范围。第二轮实际回归绑定新冻结候选。 |

已读 GitHub 私有仓库、角色总表、原型清单及任务台账。远端和本机角色分支见 [branches.json](branches.json)。同一文件所在 Git 提交由项目发布记录和最终交付固定，避免在该提交内部引用自身 SHA。

## 2026-11-17 接续

[53 项验收映射](coverage.md#2026-11-17-验收清单逐项映射)保留九个原主编号。J17 用 [G04.06](index.html#G04.06/1) 增补链上消耗与链外履约的四屏交接，J19 沿用对账与原交易恢复各子情境。A05 的 GitHub 实际远端及本地分支快照见 [branches.json](branches.json)。清单来源为任务指定本地 JSON，Drive 状态由验收任务统一回填。 [本轮浏览器自审](audit-round-1.json)

- **集成 → 发布 / 验收。** 初次观察从 `7ec8ccf` 继续编辑，现已收到并核对 `fa692e8` 的 Git、依赖锁、构建命令、入口、样式、目录、夹具、原归档和两轮报告。A02/A03 复跑使用该冻结归档。最新放行判断见下文。
- **02、05、07、10、17、18 → 验收。** 优先交自上传同 Soul 的开启/保存、同一 Item 从发行到穿戴、付费 Pack 后卖 Soul 双方读回、V1 Soul 在 V2 发布后继续使用、撤销后已装/卸下/再装的原对象及准确版本。状态冲突按 R10 送原主责确认。复跑同时核费用、缓存、原请求和合法退出。
- **17 / 18 → 发布。** J17 按同序列、原摘要和服务订单对账。请 17 和服务 Owner 提供生产或测试候选的合约/网络、Registry/Root/Treasury、实际币种、券依据、两钱包、签收和取消/退款规则。J19 请 18 提供实际报价与处分、买卖双方原对象、费用分项、正式提现/合法退出和失败记录。生产资格与用户授权单独签收。
- **主工程 / HARBOR → 发布。** 11-17 已用只读方式验证官网和指定回退构建的入口与关键路由指纹。接续需提供同网络、同原请求、链与权限现状、值守责任人及可证退出。对前端切换和已确认链上状态分别记录。 [回退门禁及待补项](release-register.md#11-17-回退门禁与检查结果) · [只读回执](rollback-readback-2026-11-17.json)

## 2026-11-17 Pack 规则重开

本轮发布口径、双钱包对账和回退检查均落在 [Pack 发布审查](pack-release-review.md)。保留历史 `05c0cea`、私有部署 `e272e25` 及 `7ff6408` 原规则两轮。新版 `fa692e8` 两轮查同一归档，入账 13.37 demo USDC 与发布侧逐笔模型复验一致。 [历史读回](pack-freeze-provenance-2026-11-17.json) · [私有部署留档](historical-e272e25-readback.json) · [新版两轮证据](pack-freeze-fa692e8.json)

- **集成 → 发布和独立验收。** 统一候选 `0d5e420` 已接收；首轮与独立二轮绑定同一归档。交付可从 [Git 源码包](pack-showcase-source-0d5e420.bundle) 恢复精确提交，归档、八项指纹及两轮证据按统一记录核对。 [统一冻结与签收](pack-showcase-candidate-0d5e420.json) · [重建工具](reproduce-pack-archive.py)
- **独立验收 → 发布。** 已签收 A 为指定 Soul 买 Pack、B 成交后同一 Soul 继续使用、A 留存装备和原付款、旧报价不扣费、C03 历史撤销、320px 收纳变体、两档手机市场和成交关窗。演示归档继续留档。后续若换包，重新登记实际归档和受影响用例。
- **发布 / HARBOR。** 保持旧模型 `7ff6408` 对新账本止写。统一候选 `0d5e420` 的演示回退目标为 `9b91ed4`，双向冷切保留原账与橱窗，另一只 Soul 的原请求只结算一次。正式官网可写切换依当前 ABI、原状态、原批准和证据。 [统一候选切换回执](pack-showcase-rollback-0d5e420.json) · [Pack 历史切换回执](pack-copy-rollback-fbdcff8.json)
