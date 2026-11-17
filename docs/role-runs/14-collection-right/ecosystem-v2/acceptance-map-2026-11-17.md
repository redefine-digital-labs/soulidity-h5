# 角色 14 · 验收清单映射

从 53 条清单中定位角色 14 的主责、共用检查及跨角色边界。以 [Drive 验收清单](https://docs.google.com/spreadsheets/d/1ul4bwOFgcwEU5rnDq1Ayd5FIpKSHDsXXF3FWCCn-OHs/edit) 的本地构建数据 `outputs/01a1be38-2e58-77d3-8399-3f4b86bf525a/drive-acceptance/data.json` 对照，SHA-256 为 `afe964c56ff987f8107a3b68474326cbdee52e21d1da0280f19ca634559bea07`。Drive 连接未返回表格元数据。状态由验收任务在 Drive 合并。

重启后的增量继续对应 R01、R09、J12、C09、A01–A05。`fa692e8` 的首轮和同包双钱包独立轮已登记。角色 14 另保存 Wayfinder 两单交割及 Q06.20、Q07.05 的同包回归。 [新冻结记录](frozen-fa692e8/README.md) · [历史冻结记录](restart-2026-11-17/README.md)

以下「基线实测」限定为 H5 `05c0cea16454531ff5a633e914e33830e9aaf287`。本轮各凭据按钱包、同一对象和运行账本对应，旧 H5 不能代替新冻结集成候选的复验。

| 清单 | 角色 14 情境与证据 | 判定与接续 |
| --- | --- | --- |
| **R01** 对象与权利 | Q05.04–05、Q06.08、Q06.17–18、Q07.02–04。核对 Right、作者、成员与衣柜源版本控制。角色 13 → 14 新发行资产已实跑。 [原交接](prototype/index.html#43-handoff-same-object) · [新衣柜交割](prototype/index.html#n-member-after) | 角色 14 的对象边界有基线证据。独立对象 ID、Kiosk、来源证明和正式能力按实际候选或生产包核对。 |
| **R09** 控制权与收益权 | Q06.09 的历史成员分成归原钱包。Q06.10 的未来分成归成交时 Right holder。Q06.19 补证新 holder 自己挂牌期间形成的收益，撤单与提款分别完成。 [原持有人](prototype/index.html#29-former-owner-paid) · [挂牌期间收益](prototype/index.html#n-royalty-listed) | 基线实测。I14-02/I14-04/I14-06 的界面差异及真实直付条件待验证。 |
| **J12** Collection Right 转让收益 | Q05.01–05、Q06.01–10、Q06.17–19 与 Q07.01–06。既有主线完成两次同一成员成交、新旧钱包提款和永久绑定禁售。增量切分受让人实际列卖及带衣柜成员独立交割。 [原旅程](journey.md) · [本轮增量](continuation-2026-11-17.md) | 基线有最终可用结果。新冻结已重跑转移／绑定、发行人／成员 owner／受益钱包及使用结果。 [回归](frozen-fa692e8/README.md) |
| **C09** 身份切换与控制交接 | Q05.04–05、Q06.04、Q06.08–11、Q06.17–19。原作者继续负责发行，受让者取得 Right 的列卖与收益能力，成员旧 owner 退出衣柜编辑。 [发行动作](prototype/index.html#20-creator-after-transfer) · [买家穿戴及旧权限屏](prototype/index.html#n-buyer-equipped) | 基线实测。在拆包候选重验报价准备后权属变化时的重审与旧钱包保护。 |
| **C10** 差异及不可达 | Q05–Q07 的可达性、共用组件、版本和锁定轴。Q06.18–19 追加两个对结果有实质差异的组合。 [覆盖表](coverage.md) | 有目标路线的行单列。模型及源码探查各自标识。Q05.06–07、Q06.15–16、Q07.07 仍依赖候选/真实路线。 |
| **U01、U03** 原 UI 与可发现结果 | 角色入口 → Collection → 成员 → My Souls → Owned → Sell / Manage → 同一 Soul 的 Wardrobe。复用发布包 PNG 和原控件。 [新上传](prototype/index.html#n-upload) · [原市场](prototype/index.html#01-market) | 衣柜是成员的真正管理入口。I14-03 的 Right 回执直达 Collections 仍是集成项。 |
| **U05、U06** 恢复与钱包隔离 | Q06.02–07、Q06.10、Q06.12–14。既有基线覆盖取消、拒签、失效、未知后刷新与原请求查询。本轮补成员交割后，原 member owner 和当前 Right holder 均不可编辑同一衣柜。 [原请求恢复](prototype/index.html#14-right-unknown) · [旧钱包屏](prototype/index.html#n-former-member) | 竞买与提款金额变化保留模型标识。错网、跨设备和生产查单交给验收与实际环境。 |
| **U07、U08** 视口、截图与原型 | 既有基线和本轮 1440、390 实拍，320 沿用 Q07.04 的实拍差异。每屏链接对应真实或明确标名的设计画面。 [320 提取](prototype/index.html#39a-bound-withdrawn-320) · [本轮证据](continuation-2026-11-17.json) | 320 的收益行标签断字仍在 I14-04。候选独立复验要读实际按钮、字段和截图。 |
| **A01、A04、A05** 审计、回归与追溯 | 第一轮已有角色自审及 [旧基线账本](run.json)，本轮另存 [增量账本](continuation-2026-11-17.json)。I14-01–06 均有证据或候选适用条件。 | 只有拿到修复提交及入口指纹才登记 A04 回归。回归同一报价、Right 与成员交割、相邻钱包和收益引用。 |
| **A02、A06** 独立复验与最终验收 | 集成首轮及验收独立轮在同包执行角色 14 与 C01。 [同包双钱包记录](frozen-fa692e8/README.md#两轮证据) | A02 已取得证据。验收分支保留 PACK-UI-01 的 A04/A06，真实直付及协议提款按 I14-06 补证。 |

与角色 14 的跨角色接缝：

- **J02、R03、J07、C06、U02、U04**。角色 14 补证 Collection 成员独立开启、保存、挂牌只读、买家接手后实装。自上传新 Soul 的完整建立、既有 Soul 管理及其他挂牌案例由 02、07、09、10、18 主验。 [成员衣柜交割增量](continuation-2026-11-17.md)
- **J11、J19、R10**。13 提供发行和补员凭据。18 与发布负责资金路径和服务暂停等退出能力。总控与验收用 I14-02/I14-06 处理 H5 和拆包候选的报价、结算差异。 [交接单](handoff.md)
- **J04、C01、C02、C03、A03**。装备发行、付费 Pack 交割、旧 Maker 版本和撤销外部准入，分别由 05/06/07/17、04/07/08/09/18、03/04/07/08、06/07/17 主验。角色 14 本轮的上传样式没有独立 Item、Pack 凭证或外部准入。若集成接入这些对象，按交割前后原 Soul ID 与资金行重验 Q06.18。角色 18 在同一已发布基线上另有 Pack 状态和买家穿戴证据。 [角色 18 基线续审](https://github.com/redefine-digital-labs/soulidity-h5/blob/a2a97e7ae1a865bb1c88098a278aa5786fb03c37/docs/role-runs/18-soul-seller/ecosystem-v2/continuation-2026-11-15.md)
