# 07 · 新冻结 H5 同包复验

2026-11-17 08:43 起（莫斯科时间）。在 07 的独立浏览器上下文复验集成首轮使用的同一份 `fa692e894aa3e8ac562912f68478d678920de0a7` 归档。角色候选 `ccfc45d` 的结果与收费留在原报告。验收台账由独立验收任务统一登记。[角色候选记录](../README.md) · [最新交接](../../handoff.md#fa692e8-冻结包复验)

| 证据 | 精确来源 |
| --- | --- |
| 产品规则 | `6942c3c`，使用 Pack / 付费 Pack |
| 冻结归档 | 集成工作树 `outputs/soul-pack-fa692e894aa3e8ac562912f68478d678920de0a7/preview.tar.gz`，SHA-256 `f3c874086a654c85add32692402f0603e16638cb7681260b6c750a99bcdc452c`，352 个文件 |
| 角色入口 | 独立解包后 `http://127.0.0.1:49435/journeys/index.html#07-wearer`，打开本角色按钮进入同一 Soul；浏览器 Chrome 157.0.8103.79 |
| HTTP 构建与历史样例 | app SHA-256 `d46ba3e3a9fda10750becf9acf6043ffb57df8dab7919bfe00f0cfd2fabb23e0`。文件数与七个 HTTP 指纹均与归档、冻结清单一致。C03 夹具 SHA-256 `cbd72300bba24f5cd4e9ea6f7b61bfed3ea958b6b3367ba1207cbe34aa4349f9`，原来源 `05c0cea`。[归档及 HTTP 读回](freeze-readback.json) |

## 两钱包交割与实际使用

C01 从 18 的角色目录进入。A 为 OC Owner，B 为 Market Buyer。A 从精确的兼容 Soul `SOUL-DEMO-TINY` 购买 `PACK-ARCHIVE`，经取消、恢复和签后未知查询，`REQ-00103` 仅确认一笔 4.00 demo USDC，得到 `PASS-00104`。同钱包另一只合格 `SOUL-00102` 未获该 Pass。A 试穿的钱包实例 `ITEM-00115` 仍在钱包。A 转入并穿戴 `ITEM-BODY-B`，收纳 `ITEM-GEAR-C`，再把另一实例 `ITEM-00113` 转入并在撤单后取回。前次挂牌 `REQ-00117` 被撤销，重挂 `REQ-00121`。B 打开的旧报价 `REQ-00118` 无法批准。新确认单包含永久衣柜、同一 Pass 和两件准确实例，卖家未交付钱包试穿件和取回件。[付款回执](screens/C01-purchase-receipt.jpg) · [卖家确认](screens/C01-seller-delivery.jpg) · [买家确认](screens/C01-buyer-delivery.jpg)

B 确认成交 `REQ-00122`，从 Owned → Manage 打开同一 Soul，刷新读到原 `ITEM-BODY-B` 和 Pack 穿戴及收纳 `ITEM-GEAR-C`。B 实际穿上原收纳 Gear，再选回原 Pack，刷新后仍使用 `PASS-00104`。A 可查原付款回执，仍持有 `ITEM-00113` 和 `ITEM-00115`，旧衣柜管理入口要求当前持有人。两钱包完成的 Pack 付款请求总数为 1。另用同一冻结包重新运行 C01，在 B 切回原 Pack 样式前后记录余额 85.80 → 85.78，只扣本次装备保存费。[买家 390 衣柜](screens/C01-buyer-wardrobe-390.jpg) · [卖家保留件](screens/C01-seller-returned-item.jpg) · [买家再次使用原 Pack](screens/C01-buyer-reapplies-original-paid-pack.jpg) · [余额读回](buyer-reuse.json)

## 试穿、穿戴、收纳和取回的门禁

在 390 和 320 的全新触屏会话中，A 购入 `ITEM-BODY-B`（`REQ-00101`）。从实际 Owned → Manage → Open Wardrobe 进入 Body。Try component 后直接保存按钮和通用装备审核提交均禁用，试穿前后钱包、Item 归属、槽引用、修订、请求及余额一致。关闭试穿后，显式选择 Transfer & equip，确认归入当前 Soul 并穿戴，收 0.02。Unequip Body 收 0.02，清槽但 `wardrobeSoulId` 仍指该 Soul。单独 Return to wallet（`REQ-00104`）才清除衣柜归属，原 ID 回钱包。其回执费为 0，余额在收纳和取回两个状态均为 96.46。[390 试穿门禁](390/01-wallet-preview-custody-gate.jpg) · [390 脱下留在衣柜](390/03-after-unequip-still-in-wardrobe.jpg) · [320 显式转入](320/02-explicit-transfer-and-equip.jpg) · [320 取回](320/04-returned-item-in-wallet.jpg) · [390 读回](390/readback.json) · [320 读回](320/readback.json)

## 历史撤销、保留及新装限制

C03 单独新建浏览器上下文，载入冻结清单指定的旧账本。A 的 `SOUL-DEMO-TINY` Gear 已合法穿上 `ITEM-00105`，对应 `PRODUCT-00102` 的历史撤销为 `REQ-00108`。A 挂牌 `REQ-00109`，B 买入 `REQ-00110`，刷新仍是原 Item 和同一 Soul。B 脱下前看到撤销与不可再装说明。脱下后 Item 留在衣柜，选款仍禁用，随后可取回 B 钱包。原 Product 控制钱包的新发入口保持禁用。此用例将历史撤销、既有穿戴、买家接手和新装资格分开验证。[买家继承](screens/C03-buyer-inherited-original-worn-item.jpg) · [卸下前](screens/C03-removal-confirmation.jpg) · [收纳禁装](screens/C03-removed-and-reinstall-blocked.jpg) · [新发禁用](screens/C03-revoked-issuance-blocked.jpg)

本轮 07、18、C03 结果及浏览器错误列表已归档。07 从角色入口预览现有造型，核对相同造型不产生装备更新，再保存更换并读取同一 Soul。相关验收为 R02、R04、R05、R07、J05、J06、J07、C01、C03、C06、U02、U04、U05、U06、U07。各样例按自己的独立账本读取 ID。[复跑结果](role-replay.json) · [角色入口实拍](screens/07-wearer-entry-390.png)

## 复跑方法

1. 使用同一归档，在独立的本地 HTTP 根目录解包。使用验收分支的 `verify-dlc-freeze.py` 核对归档和 HTTP 字节。
2. 在 `fa692e8` 源码目录使用相同制品的静态素材，确保脚本的 `dist/assets` 与独立 HTTP 归档一致。执行 `PREVIEW_URL=<归档的本地根地址> JOURNEY_QA_OUTPUT=<输出目录> node qa/journey-integrated.mjs 07-wearer 18-soul-seller C03`。本轮将解包目录链接为测试目录的 `dist`，以便脚本读取上传样例。
3. 针对角色的试穿门禁，从 07 分支运行 `node qa/wardrobe-preview-frozen.mjs <归档的本地根地址> <app SHA-256> <输出目录> 390`，再以 320 重复。脚本拒绝指纹不同的构建。

4. 对 B 重新使用原 Pack 时的余额做同样检查，可把 [附加断言补丁](c01-buyer-readback.patch) 用 `git apply --unidiff-zero -p0` 应用于独立的 `fa692e8` 测试脚本，单跑 `18-soul-seller`。
