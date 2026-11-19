# 原版换装、玩家内 Pack 与 Maker 管理验收

以独立的桌面和手机浏览器状态运行两个流程脚本。测试使用 H5 模拟钱包。

| 入口 | 实际操作与验收 | 桌面 | 手机 |
| --- | --- | --- | --- |
| Wayfinder → Wardrobe | 按真实卡槽切换原有分层款式。挂牌时只试穿，卖家撤单或买家接手后确认开启并穿戴。刷新核对装备与原始配方。 | [换装](desktop-try-on.jpg) | [换装](mobile-try-on.jpg) |
| TINY Maker → Packs | 查看简介、试穿公开样款并还原。比较钱包余额与 Soul 数据，试穿没有写入。 | [试穿](desktop-trial.jpg) | [试穿](mobile-trial.jpg) |
| Maker 内选择持有的同版本 Soul → Buy Pack → Open Pack Maker | 购买后查看完整款式，试装，重新载入；从市场检查同一 Soul 的权益。切换钱包再检查详情可见性。 | [购买后](desktop-pack-maker.jpg) | [购买后](mobile-pack-maker.jpg) |
| Creator Studio → Maker 卡片 → Manage | 未发布的本地草稿可取消或确认删除。已发布版本经过暂停、恢复、取消归档、确认归档和创建后续版本草稿。归档版本自身不可恢复，已购 Pack 仍在原 Soul。 | [归档后](desktop-archive.jpg) | [归档后](mobile-archive.jpg) |

Maker 状态截图：[草稿删除确认](desktop-draft-delete.jpg) · [已发布](desktop-active.jpg) · [已暂停](desktop-paused.jpg) · [已归档](desktop-archive.jpg)。已发布后可以删除本地工作副本，已发布的版本与历史资产继续保留。

运行脚本为 qa/workshop-entry-browser.mjs 和 qa/player-pack-maker-manage.mjs。
