# 03｜新版 Pack 规则交接给 04、05、07

2026-11-17（莫斯科时间）。规则固定在 `6942c3c54d2c2b8a7663789d860715e2a1765962`，产品经理交接为 `d02c6925a3e8fc4666407553e47e481622207b42`。实跑用 Pack 作者的独立候选 `2cb28ef7a169e3d638ba0b4db187837d908f6d87`，从 Git 解包既有构建，以 `127.0.0.1:8973` 只读提供。Chrome 157 分别开 1440×1000、390×844 空上下文，320×760 检查发布预检。两次 Maker 主线和付费 Pack 通过，Item 双向实装在桌面通过。模型 22 项通过。 [实跑读回](evidence/pack-restart-readback.json) · [模型测试](evidence/pack-restart-model.tap) · [当前原型 A07.06–08](prototype/index.html#A07.06)

## 精确 Release 交付

从 **Creator Studio → New OC Maker → Save → Publish** 建 800×800 的 `MAKER-00101`。Archive base 是固定层，Signal 的 Part key 为 `part-2`。先发布 V1，作者从回执进入 V1 Player 并 Start making，再由 OC Owner 完成旧 Soul。回 Maker 用 **History → Published V1 → Restore as draft** 接 V2，继续走原发布工具和两阶段审批。V2 回执精确到 /v2，旧 Soul 的 Source Maker 保持 /v1。旧 Soul V1 的第二槽换 Amber offset 后整页刷新读回。 [V2 回执](screens/pack-restart/390-receipt-v2.jpg) · [旧 V1 第二槽](screens/pack-restart/390-old-slot-reload.jpg)

| 对象 | V1 | V2 |
| --- | --- | --- |
| Maker 发布回执及入口 | `REQ-00102`，`#/ac/player/MAKER-00101/v1` | `REQ-00106`，`#/ac/player/MAKER-00101/v2` |
| Signal 定义 | 两位置，默认 Teal。本轮目标 `part-2@2`，显示 **Signal · 2**。 | 一位置，默认 Amber。目标 `part-2`，显示 **Signal**。 |
| OC Owner 持有 | `SOUL-00105`，第二只同版 `SOUL-00113` | `SOUL-00109` |
| 同名付费 Pack（桌面） | `PACK-00115`，`#/so/pack/PACK-00115`，`REQ-00116` 给 `SOUL-00105` 生成 `PASS-00117` | `PACK-00125`，`#/so/pack/PACK-00125`，`REQ-00126` 给 `SOUL-00109` 生成 `PASS-00127` |
| 同名 Product / Item（桌面） | `PRODUCT-00121` / `ITEM-00123`，`REQ-00122` 发行给 OC Owner | `PRODUCT-00131` / `ITEM-00133`，`REQ-00132` 发行给 OC Owner |

手机流程在两版付费 Pack 上同样通过。其 V2 Pack、付款和 Pass 分别为 `PACK-00121`、`REQ-00122`、`PASS-00123`。每次新浏览器账本都从实际收据取 ID。

## 接手和回归

| 接手 | 已核对的正反例 | 新候选继续查 |
| --- | --- | --- |
| **04 · Player 到具体 Soul** | 精确版本的 Player 可预览付费 Pack，不能选进 Complete，导出确认无该笔 Pack 费用。**View compatible Souls** 去公开买家页。V1 只列两只 V1，V2 只列 V2。错版深链清空选择，缺兼容 Soul 的 Market Buyer 看不到支付按钮；两种情况均无成功请求、扣款或 Pass。目标确认收 4 demo USDC。 同钱包第二只 V1 仍独立待购。 [预览](screens/pack-restart/390-paid-player-preview.jpg) · [付款](screens/pack-restart/390-paid-target-review.jpg) · [同版第二只](screens/pack-restart/390-paid-other-v1-soul.jpg) | 从目录及完整新用户入口跑 Create/Complete → 精确 Soul 单独买 Pack。换钱包验证原请求、取消、签后未知、过期报价，保留实际费用和成功回执。 |
| **05 · 原 Item Studio 与发行** | Market Buyer 从 `#/ac/items/MAKER-00101/v1` 与 /v2 发布同名 External Product，各发同名实例给 OC Owner。按实际 Product ID、实例 ID、Maker ID、版本与 Slot 读回。 [V1 错版实例](screens/pack-restart/1440-v1-wrong-item.jpg) · [V2 错版实例](screens/pack-restart/1440-v2-wrong-item.jpg) | 继续沿用发布及签名界面，收件人从 Components 找自己的实例。新 H5 逐项区分 Product 控制、钱包持有、衣柜归属及当前槽。 |
| **07 · 同一 Soul 的衣柜** | 付费 Pass 只属于目标 Soul，分别附加同版 Pack 并实际穿 Signal flare，刷新保持。桌面用同版实例换入，旧 V1 revision 6、新 V2 revision 5，错版按钮显示 **Different Maker or release**。 [旧 V1 Pack](screens/pack-restart/390-v1-paid-reload.jpg) · [新 V2 Pack](screens/pack-restart/390-v2-paid-reload.jpg) · [旧 V1 实例](screens/pack-restart/1440-v1-item-reload.jpg) · [新 V2 实例](screens/pack-restart/1440-v2-item-reload.jpg) | 从 Owned 的 Manage 同一 Soul 验试穿、转入、收纳、实装、取回。错版转入／新装不能变更任一方持仓与槽。双钱包成交读回同一 Soul、Pass、实际穿戴和收纳。保留真实回执与买家可继续使用的结果。 |

**可见缺口。** 从 V1 Pack 打开自己持有的 V2 Soul 深链，候选在选择器排除了 V2，却仅显示未选目标，缺少“此 Soul 绑 V2、Pack 需要 V1”的具体说明。没有兼容 Soul 的错钱包只见通用门槛。集成回归核对精确入口能说明版本或持有原因，兼容部位用目标 Release 的 **Signal** 名称展示。目前买家页显示 Part key `part-2`。C02 的实例匹配现有提示明确。 [错版 Pack](screens/pack-restart/390-paid-wrong-release.jpg) · [换钱包门槛](screens/pack-restart/390-paid-wrong-wallet.jpg) · [目标画面](screens/pack-restart/390-prototype-wrong-release.jpg) · [原型验收](evidence/pack-restart-prototype.json)

**登记范围。** Drive 对应 R04/R05/R06、J03/J04/J06、C02/C04、U03/U04/U06 及 A01–A05。C01/R07 仅提供精确 Maker Release 和交接数据。原冻结 `7ff6408` 的证据仍归前一规则。集成首轮使用合并后的新候选，独立二审使用同一份冻结归档。当前角色候选验证了新付费 Pack 和版本门槛，真实衣柜归属与换手链需合并 07/17/18 后一起跑。需要交付 Git、归档 SHA、入口及实际 HTTP 指纹，带可复跑双钱包样本和历史撤销夹具。旧钱包 Pack 权益如何分配给旧 Soul 仍由产品确认。 [验收执行单](https://github.com/redefine-digital-labs/soulidity-h5/blob/baa9ada/docs/role-runs/journey-entry/ecosystem-v2/soul-dlc-acceptance.md)

复跑时用 `git archive 2cb28ef dist` 展开到临时目录并在 8973 提供 `dist`，链接本仓库的 `node_modules`。复制 [主脚本](replay-h5.mjs) 和 [付费 Pack 步骤](replay-paid-pack-c02.mjs) 到该目录，运行：

```sh
MAKER_PAID_PACK=1 MAKER_ORIGIN=http://127.0.0.1:8973/ \
  MAKER_APP_SHA256=5334438581b6435df555f693853c6df2d88d8ee74e928a25f829b413d9b7fdc8 \
  node replay-h5.mjs 1440 390
```
