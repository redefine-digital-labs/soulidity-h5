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

### 从 Soul 再次打开已购 Pack

My Souls → Manage → Packs → Open Pack Maker。已解锁的 Pack 随 Soul 转让，当前持有人可随时打开、试穿并从衣柜保存。原支付钱包的历史回执仅作为交易记录。挂牌锁定衣柜修改，持有人仍可打开内容。

浏览器重放先关闭原标签，再从自己的 Soul 打开同一个 Pack。核对余额、赠品实例和交易请求数，验证重复打开没有二次购买或二次发行。再验证 Maker 归档后仍能打开已解锁的原版本。转售重放检查新持有人可重复使用同一个付费 Pack，原钱包退出该 Soul 的内容权限。

[桌面实测](desktop-soul-packs.jpg) · [手机实测](mobile-soul-packs.jpg)
