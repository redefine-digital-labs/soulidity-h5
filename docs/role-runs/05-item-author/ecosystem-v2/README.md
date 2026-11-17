# 05 · 装备商品、发行与收件 · 角色旅程 v2

2026-11-17 的交付集中在第三方装备从发行、收件进入同一 Soul 衣柜。按新规则区分试穿、收纳、穿戴和取回，延续原编号并保留历史截图。[本轮实跑与集成输入](wardrobe-handoff-2026-11-17.md) · [新版原型 I08.09](prototype.html#I08.09/1)

在独立浏览器复跑了已发布 H5 的 Open、仅 Certified 路径，以及候选的官方 Base、外部作者直发、跨钱包到账、实际穿戴、暂停／恢复／归档。**候选主线已通过。** Product 控制权交接另有原 v8 源码支持，现有 H5 无控制权转让入口。暂停后的 Base 重装与 Product 页通用提示冲突，旧撤销记录迁入候选也有独立待决项。两项都不能直接当作产品规则。

- [打开可点击原型](prototype.html) · [覆盖、不可达与证据来源](coverage.md) · [交接、集成需求与独立复验](handoff.md)
- [HTTP 指纹与浏览器结果](browser-results.json) · [复跑脚本](replay.mjs) · [真实浏览器截图](screens) · [第三轮历史记录](../round-3.md)

2026-11-15 补齐三段交接。自上传 Soul 开衣柜、发布准确来源、从发行走到实装和卸下后复查；发布 V2 后继续为同一旧 V1 Soul 换装；在旧准入构建从已装撤销走到卸下、禁重装与买方到账。相关清单行和证据可逐项定位。[新增实跑记录](continuation-2026-11-15.md) · [清单映射](coverage.md#53-项清单的-05-映射)

原型使用冻结候选的样式表、原 Maker Gear PNG 与 Teal PNG。所有原型画面都是按实际状态或规格编排的示意，点按钮切换对应画面；场景内的签名、金额和地址是演示。左侧情境与步骤可以直接跳到分支，画面注明实际 H5 路由或原入口，证据链接单独显示。本包没有发起真实付款、链上签名或发布。

| 使用层级 | 精确来源 | 本轮如何核对 |
| --- | --- | --- |
| 角色管理基线 | `codex/ecosystem-role-atlas` · `0b3cfce9846f7b82834777f15490f33134bb15ab` | 读 `docs/ecosystem-roles/README.md`、`角色原型清单.md`、`任务台账.md`，原 I01/I02/I03/I06/I07/I08/I11 保留，子情境以小数编号挂回。 |
| 已发布 H5 | `05c0cea16454531ff5a633e914e33830e9aaf287`，发布记录 `cc5cf99:docs/role-runs/publication-05c0cea.json` | 本地 `127.0.0.1:8795` 从该提交的 `dist` 启动。两条旧准入路径实际操作和验证。 |
| 无审批 H5 候选 | `ffcd748dfe6721bc7f5cddc31fbca86c6624b7b5`，分支 `codex/permissionless-equipment` | 本地 `127.0.0.1:8796` 从该提交的 `dist` 启动。在候选 Chrome 新会话走正反路径。 |
| 原产品 / 合约 | `user-guide-confirmed-ui/baseline/ac-exact` 的原前端与 Runtime v8 源码，白皮书和首发规格 | I07/I11、原生 Base Claim、原生认证、旧输出证明按所列源码逐项检查。生产写入、协议开关及钱包回执未复验。 |

**正向及异常实跑**

| 旅程 | 同一对象与当前钱包 | 实际结果 |
| --- | --- | --- |
| [I01.01 · Base](prototype.html#I01.01/1) | Maker Creator → OC Owner。V1 Gear 的 `Phantom Scope B` → `PRODUCT-00102` → `ITEM-00104`。 | 两段发布后发行数 0。发行后回执写 OC Owner，收件人从 Components 开兼容衣柜，Gear 实装及刷新通过。OC Owner 切到官方 Base 发布时禁用，V2 关闭独立 Base 后即使 Maker Creator 也禁用。 [官方 Base 实装](screens/candidate/02-base-in-use.jpg) · [错钱包](screens/candidate/01-wrong-wallet-base.jpg) · [V2 禁用 Base](screens/candidate/19-base-policy-disabled.jpg) |
| [I02.01 · External](prototype.html#I02.01/1) | Market Buyer → OC Owner。V1 Gear，真实 800 × 800 Teal PNG → `PRODUCT-00110` → `ITEM-00112`。 | 32 px PNG 拒绝，匹配 PNG 刷新可读回。先确认存储和发布，Product 直接 Active、发行数 0。Maker Creator 查同一 Product 时只有读权限。作者直接发行；收件钱包从 Item 到同一 Soul，Teal 替换 Base 后刷新仍是原 Soul、原 Item。 [尺寸错误](screens/candidate/04-wrong-canvas.jpg) · [Active](screens/candidate/06-external-active.jpg) · [最终 Gear](screens/candidate/12-external-in-use.jpg) |
| [I02.02 · Open 旧 H5](prototype.html#I02.02/1) / [I03.01 · Certified 旧 H5](prototype.html#I03.01/1) | 已发布 H5 先在 V1 跑 `PRODUCT-00102` 的 Open。再由 Maker 发布 Certified V2，由 OC Owner 提交 `PRODUCT-00108`。 | 旧 H5 有存储、认证、发布三段。两个定义先 Pending，只有 Maker 对准确版本进行准入；Certified V2 不提供 Open。切回控制者各发独立 Item。V2 Gear 到账仍不能打开 V1 Starfarer 衣柜。 [Open Pending](screens/baseline/02-open-pending.jpg) · [Certified only](screens/baseline/03-certified-only-v2.jpg) |
| [I08.04 · 保存请求](prototype.html#I08.04/1) | 候选 Market Buyer 的 `REQ-00111`，精确收件人为 OC Owner。 | 390 × 844 下依次取消并刷新、恢复拒签、模拟失败、设为未知后刷新，查询原请求。最后只有 `ITEM-00112` 一件到账，Product 发行数为 1，收据刷新仍为 1。 [签前](screens/candidate/07-mobile-sign-review.jpg) · [确认失败](screens/candidate/08-mobile-confirmed-failure.jpg) · [未知查询](screens/candidate/09-mobile-unknown-recovery.jpg) · [收件回执](screens/candidate/10-mobile-issued-to.jpg) |
| [I06.01–03 · 生命周期](prototype.html#I06.01/1) | 同一 External Product。Market Buyer 管 Product，OC Owner 持有并穿戴 `ITEM-00112`。 | 暂停 `REQ-00114` 挡新发，Gear 保留。卸下后仍是 OC Owner 的 Item，暂停期间不能新装。恢复 `REQ-00116` 后可重新装。归档 `REQ-00118` 后无恢复/发行，已装可卸，卸下仍持有且列表入口存在。 [暂停新发](screens/candidate/13-external-paused-issuance.jpg) · [暂停仍已装](screens/candidate/14-external-paused-existing-use.jpg) · [阻止新装](screens/candidate/15-external-paused-reentry-blocked.jpg) · [归档仍持有](screens/candidate/16-archived-item-still-held.jpg) |
| [I06.05 · Base 暂停分歧](prototype.html#I06.05/1) | 候选 Base Product `PRODUCT-00102` 暂停后，OC Owner 卸下旧 `ITEM-00104`。 | 新发行禁用，旧 Base 仍能再次装备。当前通用提示说会阻止新放置，待定规则后收口。 [重装读回](screens/candidate/03-paused-base-still-newly-equipped.jpg) |
| [I02.03 · 错误目标](prototype.html#I02.03/1) | 候选 Maker 发布 V2，Gear 固定、仅 Body 是 Slot，关闭 V2 独立 Base。Market Buyer 发布 External Body 给 OC Owner。 | 只能选 Body，准确来源 `MAKER-TINY · V2` 的 `ITEM-00124` 到账，但 V1 Starfarer 不出现在兼容穿戴入口。持有与使用独立。 [固定 Gear](screens/candidate/17-v2-gear-fixed.jpg) · [错误版本](screens/candidate/18-candidate-wrong-version.jpg) |
| [I03.04 · 旧撤销迁移](prototype.html#I03.04/1) | 旧 H5 的 `PRODUCT-00102`、撤销请求 `REQ-00114`、`ITEM-00113`。 | 旧页选样禁用。将同一隔离浏览器账本导入候选，候选 `Review issuance` 和该 Item 的 `Select Style` 可用。使用同字节静态 PNG 替代旧 blob，只验证资格展示；没有在迁入态签发或装备。 [旧限制](screens/baseline/05-legacy-revoked-item.jpg) · [候选发行入口](screens/baseline/06-migrated-candidate-issuance-enabled.jpg) · [候选放置入口](screens/baseline/07-migrated-candidate-placement-enabled.jpg) |
| [I07 / I11 · 控制交割](prototype.html#I07.01/1) | 原 Product 当前 owner、准确 AdminCap、受让钱包与 control epoch。 | **设计和源码核对。** H5 Product 页不提供控制交接按钮。原 v8 交接改变 Product owner 与同一 Cap 的 address owner，双方 epoch 同步递增。creator、已发实例持有、穿戴锁不随控制移动。正式钱包、cap 持有读回和市场收入归属由工程单独查。 |

**角色交接**。05 在发行回执提供准确 `Delivered asset` 和 `Issued to`，Product ID 作为关联字段。07 连接该收件钱包，从 Components 打开同一 Item，并查兼容且未挂牌的同版本 Soul。替换后核对当前槽、同一 Soul、原 Item 去向和立绘。17 只接独立 Item 的持有、占用与挂牌资格；Product 控制权与交易支付不由实例成交隐含交割。原 v8 的审核线只在已确认采用该准入模型时转给 06；候选新 External 的两段发布、发行和持有路径均无该交接。

**本地复跑**。在角色 worktree 根目录，从精确 Git 快照解包 `dist` 到临时目录。两个本地服务需同时运行，脚本按 HTTP 指纹拒绝错误构建。脚本只写指定输出目录和新 Chrome 会话的本地演示账本。

```sh
atlas_tmp="$(mktemp -d)"
mkdir -p "$atlas_tmp/old" "$atlas_tmp/candidate"
git archive 05c0cea16454531ff5a633e914e33830e9aaf287 dist | tar -xf - -C "$atlas_tmp/old"
git archive ffcd748dfe6721bc7f5cddc31fbca86c6624b7b5 dist | tar -xf - -C "$atlas_tmp/candidate"
python3 -m http.server 8795 --bind 127.0.0.1 --directory "$atlas_tmp/old/dist" &
python3 -m http.server 8796 --bind 127.0.0.1 --directory "$atlas_tmp/candidate/dist" &
node docs/role-runs/05-item-author/ecosystem-v2/replay.mjs baseline "$atlas_tmp/old-screens"
node docs/role-runs/05-item-author/ecosystem-v2/replay.mjs candidate "$atlas_tmp/candidate-screens"
```
