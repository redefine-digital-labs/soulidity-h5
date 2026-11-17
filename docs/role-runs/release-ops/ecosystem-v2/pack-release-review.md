# 付费 Pack 与 Soul 交割发布审查

2026-11-17 · [产品经理交接](https://github.com/redefine-digital-labs/soulidity-h5/blob/d02c6925a3e8fc4666407553e47e481622207b42/docs/ecosystem-roles/产品经理交接.md) · [已定规则](https://github.com/redefine-digital-labs/soulidity-h5/blob/6942c3c54d2c2b8a7663789d860715e2a1765962/docs/ecosystem-roles/Soul-Pack-衣柜与交割.md) · [Drive 验收](https://docs.google.com/spreadsheets/d/1ul4bwOFgcwEU5rnDq1Ayd5FIpKSHDsXXF3FWCCn-OHs/edit#gid=1974111704)

| 版本与环境 | 已具备的证据 | 签收状态 |
| --- | --- | --- |
| 已发布私有 H5 `05c0cea`，发布记录 `cc5cf99` | 历史 Owned、Manage 和交易路径。 | 保留原已发布结果。 [发布记录](../../publication-05c0cea.json) |
| 历史冻结 H5 `7ff640852ada1efd62ec36f37b5b1da9411e75ae` · 浏览器演示 | 集成首轮及独立二审绑定同一 SHA-256 `a3da3f8687fd4df6978df1bedf869e307644f21635953165efcde01891457181`。发布侧重新读回 350 个文件的归档、7 个制品指纹及实际回环响应，与独立验收原归档和 C01 补验匹配。 | 两轮结论归 7ff6408。C01 演示中卖家保留旧钱包 Pass 与独立 Item，成交清除附加。C03 保留历史装配、允许卸下并拒绝再装及新发。 [首轮](https://github.com/redefine-digital-labs/soulidity-h5/blob/d7345b14c284c4ea52817295fcef3f0bc0eea854/docs/role-runs/integration/ecosystem-v2/handoff.md) · [二审](https://github.com/redefine-digital-labs/soulidity-h5/blob/baa9ada8aa867a0227f11380144d83e309ae63cf/docs/role-runs/journey-entry/ecosystem-v2/handoff.md#7ff6408-冻结-h5-第二轮结果) · [发布侧读回](pack-freeze-provenance-2026-11-17.json) |
| 新规则 · 待冻结 H5 | 产品决定 `7e4d2be`，界面统一用 Pack 的版本 `6942c3c`，独立验收执行单 `baa9ada`。本地预跑按实际单次报告记录成功和失败。 | 新冻结包、绑定该包的集成首轮和独立双钱包二审待交付。预跑的角色 08、18 失败证据须保留并对照通过后的修复版本。 [独立执行单](https://github.com/redefine-digital-labs/soulidity-h5/blob/baa9ada8aa867a0227f11380144d83e309ae63cf/docs/role-runs/journey-entry/ecosystem-v2/soul-dlc-acceptance.md) |
| 正式官网与协议 | 沿 11-17 只读记录保留正式构建与其回退部署的路径及脚本指纹。新产品模型需要消费方绑定准确 ABI、对象、事件、权限与生产钱包实跑。 | 本轮候选按 H5 审查。正式交易、部署和运营放量依各自授权及回执。 [官网和回退只读回执](rollback-readback-2026-11-17.json) |

发布侧读取的预跑记录中，角色 08 的 Pack 作者实装断言失败，角色 18 的卖家检查先后停在装备 Product 样式输入和原请求重试按钮。随后 `revised` 在不同 app 指纹上复跑，Pack 作者与卖家均通过。C03 的通过记录来自较早的预跑，仍需在新版冻结包复验。报告按各自 app 指纹、入口和 SHA-256 留档。 [预跑索引](pack-freeze-provenance-2026-11-17.json)

## 同一冻结包的放行与对账

| 对应清单及长旅程 | 两轮都应留下的账本与操作证据 |
| --- | --- |
| R04、R06、J06、C04 · 付费 Pack 门槛 | 给出兼容 S1、同钱包兼容 S2 和错版 Soul。无 Soul、错钱包和错版各自保留拒绝原因与零扣款。当前钱包 A 只为 S1 付款，保存 Pack、Release、Pass、购买回执、付款钱包、目标 Soul ID 和币种。S2 没有 S1 的资格。Player Complete 与这笔单独付款分别留回执。 |
| R02–R05、J05–J07、C01、C06 · 衣柜和交割 | A 试穿一件留钱包、转入一件收纳、一件穿戴，另从衣柜取回一件。挂牌和买方报价用同一份含对象 ID 的清单及 revision。撤单修改后旧报价被拒。B 成交后接同一 S1、永久衣柜、已购付费 Pack、收纳件和当前穿戴。B 在衣柜实际使用 Pack、保存并刷新。A 保留已取回/未转入的对象和旧回执。 |
| R07、C03 · 历史撤销 | 保留同一旧实例、有效穿戴及撤销 Product。B 换手后读回同一穿戴，卸下前可见重新装备限制。卸下后新装按当前准入检查，另核收纳未装、取回再装、旧 Product 新发行、未付款失败。 |
| J19、U04–U06 · 对账与恢复 | 每个阶段记录原交易/请求、币种原子金额、费率来源、前后余额、收款方和对象状态。购买与成交逐笔核，已结算历史收益与新收入按收款资格。失败/未知按原请求查证。A 读回原交易与收益，B 实际使用已有 Pass 后核没有发生第二次 Pack 购买。应收金额以对应报价/合约或演示账本为准。 |
| A01–A05 · 两轮验收与证据 | 集成首轮、独立验收分别给候选完整 Git SHA、归档 SHA、7 个入口/制品指纹、夹具 hash、运行入口、A/B 钱包、实际 ID、报价及回执、逐屏截图和失败状态。两轮必须对上同一份归档与行为。后续只改运行器时核产品文件和归档一致。 |

历史钱包 Pass 对应哪只 Soul、旧付款如何承接，以及适用退款策略由产品与交易主责单独评估。迁移回执、授权和影响范围进入 R10，保留前代已确认的付款和权利记录。免费 Pack、Maker 资格及其他权益继续按各自协议。 [产品规则](https://github.com/redefine-digital-labs/soulidity-h5/blob/6942c3c54d2c2b8a7663789d860715e2a1765962/docs/ecosystem-roles/Soul-Pack-衣柜与交割.md)

## 回退审查

1. **回退候选的身份。** `7ff6408` 已核为旧模型的 H5 参考制品。实际回退须核目标归档及入口指纹、部署标识、支持的数据版本与引入的新写入。官网生产回退目标沿其精确部署和最新读回单独确认。
2. **回退端读已有的新状态。** 在模拟或受控环境用保存的新账本复验前代端。先查同一 S1、已付 Pass、收纳和当前穿戴、报价修订、原未决请求、卖家历史及合法退出。旧源码在购买时把 Pass 写给钱包，成交时清除附加，具备与新规则冲突的路径。凡前代端不能保留新权利或准确恢复付款，阻止把该端作为可写回退目标。 [旧购买逻辑](https://github.com/redefine-digital-labs/soulidity-h5/blob/7ff640852ada1efd62ec36f37b5b1da9411e75ae/src/model.js#L387-L397) · [旧成交处理](https://github.com/redefine-digital-labs/soulidity-h5/blob/7ff640852ada1efd62ec36f37b5b1da9411e75ae/src/model.js#L539-L553)
3. **止写后的恢复。** 记录故障时的配置、原对象、资金、收据与当前合法退出。需要时准备保留新状态的只读前端或向前修复。切换只针对经验证的前端/SDK，链上已确认归属、付款和授权按原回执读回。切换后让两钱包在干净会话核对同一资产的前后状态，再补完整签收。
