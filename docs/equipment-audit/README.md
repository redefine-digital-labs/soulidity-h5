# 游戏式装备与 Pack Studio 的两轮审计

| 版本 | 执行与记录 |
| --- | --- |
| v1.3.1 · Git `4709aaa` | 复现试穿无槽位写入、单件操作需离开衣柜、Pack 表单无合成画布。九个独立任务同时记录角色旅程、截图和待复验点。 [第一轮](round-1.json) · [九个角色](../role-runs/README.md) |
| v1.4.0 | 完成修复后，用独立浏览器账本重跑装备、Pack 工作台、跨钱包、刷新和转售。 [第二轮](round-2.json) · [冲突测试](../../qa/conflict-round-4.json) · [装备回归](../../qa/equipment-result.json) · [其余旅程回归](../../qa/browser-result.json) |

| 场景 | 第二轮看到的行为 |
| --- | --- |
| Wayfinder 尚在挂牌 | 任何角色可在同一界面练习点槽位、装备、替换和卸下，练习不会改写挂牌资产。持有人开启衣柜后可保存真实装备。 |
| TINY Starfarer 已开启衣柜 | OC Owner 点 Body 或 Gear，从对应装备库选择样式或钱包 Item。保存后立绘、槽位、装备库和回执同步。替换或卸下时，原 Item 留在持有人钱包并释放占用。 |
| 权限和状态 | 跨钱包不可见别人的待签请求。挂牌期间禁止保存装备。撤销准入后原装备可保留和卸下，不能新装或通过旧搭配恢复。 |
| Pack Studio | 使用原 Maker 编辑器外壳和 Parts 组件。父版本只读，可对新增 Style 合并预览。草稿独立保存和恢复；精确版本发布；免费额度不能高于非零总上限。 |
| 转售 | 买家保留同一个 Soul 和绑定版本，卖家保留 Pack pass 及独立 Item。先买入 Collection Right 再发生成员转售时，版税归当前 Right 持有人。 |

发布许可遵循原角色归属。Maker 控制者持有准入权，单独的外部作者无权批准自己的待审资产。同一钱包兼任 Maker 控制者时仍具有该控制权。Pack Studio 在本 H5 模型内向父 Maker 的既有装备 Slot 添加样式。测试中的交易、签名和文件均属浏览器内演示数据。

![OC Owner 实际装备钱包 Item 后的槽位、立绘和装备库](owned-equipment-slots.jpg)

![Pack Studio 原编辑器外壳与合并预览](native-pack-workspace.jpg)

![360 px Wayfinder 练习中的装备槽和装备库](wayfinder-mobile-practice.jpg)
