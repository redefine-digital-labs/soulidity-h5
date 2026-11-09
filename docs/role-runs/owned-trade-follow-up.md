# My Souls Owned 的管理与交易入口 · 05c0cea

[8771 冻结入口](http://127.0.0.1:8771/journeys/index.html) · [冻结清单](owned-trade-follow-up.json)

Owned 的 Soul 持仓行沿用缩略图、身份、永久衣柜状态、挂牌状态与价格。未挂牌行显示 **Manage / Sell**，已挂牌行显示 **Manage / Manage listing**。

- **Manage** 打开同一 Soul 的详情。衣柜设置、打开、试穿、内容与授权由详情承接。挂牌的永久衣柜仍按原权限只读。
- **Sell** 打开同一 Soul 的现有挂牌准备弹窗。打开时账本无变化。只有继续钱包审核并批准后才挂牌。若已有同钱包交易请求，交易区显示 **Resume market request**，沿用原请求。
- **Manage listing** 定位并聚焦同一 Soul 的交易区。改价和撤单仍使用原表单及签名流程。旧的 Sell 或 Manage listing 地址按当前挂牌状态显示可用操作，未连接或非持有人直达时显示钱包门禁。

目录同步了从 Owned 进入衣柜和交易的步骤。导入者和二手买家的持仓画面已换成当前 H5 实拍。详情内既有回执、衣柜和 Components 路径继续使用原操作。

## 第一轮

在 1440、390、320 实测空、一、多持仓，以及未挂牌、已挂牌、衣柜开启前后。逐行断言只有当前应有的两个动作。实测从旧交易恢复同一请求，经新入口挂牌、改价、撤单和成交，买卖双方读回同一 Soul。撤单后从 Manage 进入配置或恢复装备操作。旧卖家直达 Sell 被拦，买家在同一 Soul 的 Sell 弹窗显示新的持有人。17 个模型测试、18 条角色主线、141 个入口步骤、22 处目录交接和 47 条 H5 路径通过。

[持仓与交易测试](../../outputs/h5-18-owned-trade-05c0cea/evidence/portfolio/portfolio-result.json) · [角色结果](../../outputs/h5-18-owned-trade-05c0cea/evidence/product-journeys.json) · [指纹读回](../../outputs/h5-18-owned-trade-05c0cea/evidence/fingerprint-readback.json) · [320px 已挂牌持仓](../../outputs/h5-18-owned-trade-05c0cea/evidence/portfolio/revised-listed-wardrobe-320.png)

## 独立第二轮

入口任务在 `9056615` 对同一归档完成独立复验。18 条角色主线、15 处产品交接、目录回归和 Owned 专项通过。两份冻结包的归档与 HTTP 指纹在复验前后匹配。独立报告记录了 11/readback 的既有「待复验」提示，实际已经从同一 Soul 的 Manage 路径读回字段映射。 [独立报告及截图](../../../entry-coordination/docs/role-runs/owned-trade-follow-up-round-2.md)
