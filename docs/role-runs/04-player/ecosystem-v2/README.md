# 04 · Player 资格、Pack、装备与 Complete

本轮以角色台账 `0b3cfce9846f7b82834777f15490f33134bb15ab` 为索引。P01–P12、B08 保留，点号后的字母标记会改变动作、费用、权限、交付或恢复的情境。全局已有 168 个情境是已知索引，同一钱包可能在多条旅程承担不同角色。

[可浏览原型](prototype/index.html#P02.a) · [Pack × Item 组合](prototype/index.html#PK06/EQ04) · [覆盖清单](coverage.json) · [集成交接与独立复验](handoff.md)

本轮付费 Pack 从已有兼容 Soul 购买，按精确 Soul ID 核权。P07.h–P07.k 展示无 Soul、同钱包两只 Soul、错钱包和错版本。下文旧版购买及转售记录对应各自历史构建。 [当前轮报告](paid-pack-recheck.md) · [从无 Soul 到先创建后购买](prototype/index.html#P07.h)

2026-11-17 补验了付费 Pack 生成 Soul 后的出售与买家换装，以及 Maker 发布 V2 后旧 Soul 的版本限制。 [补验证据](continuation-2026-11-17.md) · [Drive 清单映射](acceptance-map.md) · [出售同一 Soul](prototype/index.html#P12.c) · [旧 Soul 继续使用 V1](prototype/index.html#P05.b)

在角色工作树根目录运行 `python3 -m http.server 8794 --bind 127.0.0.1 --directory .`，然后打开 [本地旅程原型](http://127.0.0.1:8794/docs/role-runs/04-player/ecosystem-v2/prototype/)。每个可分享的原型地址标出情境和屏号，按钮进入下一屏，步骤列表允许跳看；带 “设计步骤” 的画面是可点击设计，使用现有 Player 的皮肤与实际图层。费用例子和对象图用于说明，实际余额、回执与结算看 H5 或目标部署。

| 旧编号 | 区分后的旅程入口 | 行为差异 |
| --- | --- | --- |
| P01 | [匿名发现](prototype/index.html#P01.a) · [发布版不可用](prototype/index.html#P01.b) | 看公开信息、连接、回正确 Release；未发布/归档不能进入选择与签名 |
| P02 | [免费 Maker 到同一 Soul](prototype/index.html#P02.a) | 基础配方可独立完成，免访问费不等于免 Complete |
| P03 | [购买精确 Maker 版](prototype/index.html#P03.a) · [购买恢复](prototype/index.html#P03.b) | 获权后回原版，原报价和回执属于准备钱包 |
| P04 | [有资格重开](prototype/index.html#P04.a) · [错钱包](prototype/index.html#P04.b) · [旧版停止新发行](prototype/index.html#P04.c) · [错网络](prototype/index.html#P04.d) | 精确钱包、版本和网络分别检查；停新发行后仍可定位历史产物 |
| P05 | [V1 与 V2 分开](prototype/index.html#P05.a) | 同一 Maker 的新版仍须独立校验；Root 和承诺相同与否也须验证 |
| P06 | [只下载](prototype/index.html#P06.a) · [断开、重连再下载](prototype/index.html#P06.b) | PNG、JSON 源于同配方；本地下载不写发行账本 |
| P07 | [付费](prototype/index.html#P07.a) · [免费](prototype/index.html#P07.b) · [内含](prototype/index.html#P07.c) · [取消/未知](prototype/index.html#P07.d) · [报价变更](prototype/index.html#P07.e) · [停售](prototype/index.html#P07.f) · [待准入](prototype/index.html#P07.g) | Pack 卡片、获取、回执、显式选用各自有独立动作 |
| P08 | [已买未选、选中和移除](prototype/index.html#P08.a) · [多 Pack](prototype/index.html#P08.b) | 当前选择决定用量和费用；同 Release 去重，两个合格 Pack 分开核价 |
| P09 | [Base 实例](prototype/index.html#P09.a) · [External + Pack](prototype/index.html#P09.b) · [锁在其他 Soul](prototype/index.html#P09.c) · [交易/托管](prototype/index.html#P09.d) · [不兼容](prototype/index.html#P09.e) · [他人/仅商品](prototype/index.html#P09.f) · [准入与历史](prototype/index.html#P09.g) · [锁在另一 Loadout](prototype/index.html#P09.h) · [新装受阻](prototype/index.html#P09.i) · [槽冲突](prototype/index.html#P09.j) | 先核归属和托管，再核精确来源、槽、锁、准入；从真实锁目标释放后才重验 |
| P10 | [可确认报价](prototype/index.html#P10.a) · [用尽/封顶](prototype/index.html#P10.b) · [过期/余额](prototype/index.html#P10.c) | 用量成功后写入，受阻保留原快照。按真实状态选择改配方、重审或继续 |
| P11 | [取消/拒签](prototype/index.html#P11.a) · [未知/刷新](prototype/index.html#P11.b) · [冻结后编辑](prototype/index.html#P11.c) · [跨设备](prototype/index.html#P11.d) · [确认失败](prototype/index.html#P11.e) · [已发行待读回](prototype/index.html#P11.f) | 继续原操作时保留已确认阶段。已签未知先查签名，已发行后按同一 ID 接续 |
| P12 | [接收并进入衣柜](prototype/index.html#P12.a) · [挂牌和换手](prototype/index.html#P12.b) | 原成图和当前穿搭分开；Owned 卡 Manage、Sell/Manage listing，衣柜永久启用 |
| B08 | [旧 H5 停售续用](prototype/index.html#B08.a) · [v8 生命周期和撤销](prototype/index.html#B08.b) · [转控制与新版本](prototype/index.html#B08.c) · [暂停后恢复](prototype/index.html#B08.d) | 买到的 Pass、当前能否新用、历史凭证与已完成产物按各自条件读回 |

## 组合归并与不可达

`PK00–PK11 × EQ00–EQ11` 逐格可打开。同一个工作台按两侧面板归并，只有操作、价格、权限或恢复改变时进一步切换。保留旧矩阵编号；各轴子编号只扩充该轴，另一个轴的行为仍照常。组合覆盖是设计检查，H5 只支持其中的基础、Pack 和已有 Soul 衣柜行为。

| 归并或区别 | 判断与代表画面 |
| --- | --- |
| 主体与归属 | 匿名、当前编辑钱包、控制者、旧持有人和交易托管分别判断。错误钱包的记录不能赋给当前钱包；控制者看商品和准入，持有人才操作实例。 [错钱包](prototype/index.html#P04.b) · [他人实例](prototype/index.html#PK06/EQ11/EQ11.a) |
| 获取与使用 | PK04/05/06 共用已可用未选的结构，资格来源分别为内含、免费 Pass、付费 Pass。都保留原配方，不计该 Pack 的 Complete。PK07 才进入用量与费用。 [已购未选与他锁](prototype/index.html#PK06/EQ04) · [已选与费用](prototype/index.html#PK07/EQ03) |
| 选择与占用 | EQ04、EQ05、EQ06 都阻止本配方新装，但原目标分别是 Soul、Player Loadout、挂牌/托管。其他轴可继续。 [另一 Loadout](prototype/index.html#PK06/EQ05) · [挂牌](prototype/index.html#PK06/EQ06/EQ06.a) |
| 准入与生命周期 | Pack 停售、Runtime 暂停、归档、准入撤销各有不同的继续方式。External Item 待审/暂停/归档/撤销共用阻断结构，原因和恢复入口不同；已装备的走历史与退出。 [Pack 准入撤销](prototype/index.html#PK11/EQ10/PK11.c) · [Item 撤销](prototype/index.html#PK00/EQ09/EQ09.d) |
| 来源与规则 | 错钱包、错 Maker、错 Release/承诺不共享资格。错误 Part、固定、容量、组合排斥分开指出可用下一步。 v8 目前每 Part 至多一个选择，容量示意须服从实际发布。 [错版本](prototype/index.html#PK09/EQ07/PK09.c) · [固定 Part](prototype/index.html#PK07/EQ08/EQ08.b) |
| 同一个槽不可同时为两个当前选择 | 同一个 v8 Part 的 PK07/PK08（或 PK11 历史仍占当前槽）与 EQ03（或 EQ10 仍占当前槽）不能同时占位。组合图以两个合格 Part 为前提，若同槽则先明确替换或释放。固定 Part 可以用符合 v8 专属规则的官方 Pack 样式，不能在此新装独立 Item。 [两来源组合](prototype/index.html#PK07/EQ03) |
| 同一对象状态互斥 | 同一 Pack 同一钱包同一时点不能既未买又持有效同版 Pass。同一独立实例不能同时锁在两个 Loadout，或既处交易托管又作为当前钱包的可用实例。签名未知不能假定已入账；已确认 Soul 不能从同一个请求再发行。 [原请求](prototype/index.html#P11.b/2) |
| 已附定义与实际选用 | v8 还会校验已附 Pack 定义，即使没有选用该包的款式。费用只计实际选用，缺失定义证明仍可阻断 Complete。旧 H5 以 `attachedPacks` 记录实际选用来源，不能据此推断原生附加/移除能力。 [失效处理](prototype/index.html#B08.b) |

## 本轮证据

**旧 H5，重新实跑。** 从 `05c0cea16454531ff5a633e914e33830e9aaf287` 导出，发布记录 `cc5cf99` 用于识别基线。本次 HTTP `app.js` 指纹为 `7fffc3ae87fc4492d6b918b9573d908a128b7a6d795853acf499ec94b69873ca`。本地 [04 Player 入口](http://127.0.0.1:8793/?journey=04-player#/ac/player/MAKER-TINY/v1)，使用新 Chrome 上下文，分别跑桌面和 390px。 [逐次读回](screens/h5/readback.json) · [复跑脚本](verify-h5.mjs)

- Archive Expedition Pack 审核取消后余额 100；原 `REQ-00101` 签名未知、刷新、查回 `PASS-00102`。回 Player V1 后 Gear 仍是 Phantom Scope B，明确点选才变成 `PACK-ARCHIVE`。旧 H5 的选用区会混入基础部件，设计与隔离样式候选用单独面板。 [旧 H5 包报价](screens/h5/1440-pack-offer.jpg) · [未知](screens/h5/1440-pack-unknown.jpg) · [390px 已买未选](screens/h5/390-pack-held-unused.jpg)
- 断开时下载和 Complete 受钱包门槛保护，无新增文件或请求。重连 **OC Owner** 后 PNG 和 JSON 各自逐字节一致。 `REQ-00103` 两段确认，取消、拒签、确认失败和签名未知均从原单续接，Market Buyer 没有确认按钮。实际扣 0.04 + 0.06 demo USDC，Pack 使用一次，打开 `SOUL-00104` 的衣柜，附件 1、孤立 0。 [断开](screens/h5/390-disconnected.jpg) · [错钱包](screens/h5/1440-wrong-wallet.jpg) · [确认失败](screens/h5/390-complete-failed.jpg) · [刷新未知](screens/h5/1440-complete-reload-unknown.jpg) · [同一 Soul](screens/h5/390-same-soul-wardrobe.jpg)
- 双页同时点同一草稿 Complete，两个标签页收敛为一个原请求、发行一只 Soul；IndexedDB 仍有两份附件、其中一份未被账本引用。 [并发回执](screens/h5/1440-concurrent-receipt.jpg) · [读回数量](screens/h5/readback.json)
- 另用新账本让 Maker Creator 暂停新购买，Market Buyer 无法新购，OC Owner 仍持原 Pass。已购未选时完成基础配方，仍为 0.04 + 0.06、没有附带 Pack 或增加用量；下一轮选中后能进入 Complete 费用确认。 [停售和原 Pass](screens/h5/1440-paused-offer-held-pass.jpg) · [未选用时的报价](screens/h5/1440-held-unused-complete.jpg) · [账本读回](screens/h5/readback.json)
- 同次冻结构建的目录复跑中，05 作者提交的 `PRODUCT-00102` 在 06 的 Maker Creator 会话中按原 ID 准入。另一个独立账本中，06→07 以 `PRODUCT-DEMO-SIGNAL` 发行 `ITEM-00103`，OC Owner 把它装入 `SOUL-DEMO-TINY`。撤销后仍读得到原装备，卸下后新选入口禁用。08 发布/准入 Pack `PACK-00102` 并由另一钱包购买后在 Player 完成。12 独立入口读回原 NFT 和 Soul。各测试账本独立，ID 不跨行拼接。 [目录复跑结果](screens/h5/integrated-results.json) · [同一 Item 撤销与退出](screens/h5/06-reviewer-outcome.png) · [Pack 跨角色结果](screens/h5/08-pack-author-outcome.png)

**设计补图，第一轮审计。** 逐一核对覆盖清单中的旅程、画面目标及分支链接。组合、分支和每屏 URL 在 1440px 检查；关键状态在 390px 检查布局与动作。手机补图截取面板全高，实际在手机上滚动查看。 [购买前详情](screens/design/1440-pack-details.jpg) · [已买未选与他锁](screens/design/390-owned-unused-and-other-soul-lock.jpg) · [同屏两来源](screens/design/1440-combined-selections.jpg) · [费用](screens/design/1440-combined-fees.jpg) · [撤销与历史](screens/design/390-revoked-and-historical.jpg) · [原请求恢复](screens/design/390-original-request-recovery.jpg)

**候选与生产。** 先前 DLC 隔离候选 `7ec8ccf` 可供集成重放。本轮没有把该候选的旧运行当作验收。原规格 J14–J21 和 v8 Runtime 解释独立 Item 选择、锁、准入、proof 和计数；H5 Player 不提供独立 Item 选择。白皮书 E13/E14 的既有主网 Complete 只证明对应样本，不能证明本轮的组合报价、撤销后解密、转让、跨设备或同 Soul 生产写入。 [集成和复验门槛](handoff.md)
