# 17 · 集成与独立验收交接

角色分支 `codex/role-17-component-trader`，目录 `docs/role-runs/17-component-trader/ecosystem-v2/`。管理台账归总控维护，本目录提供可挂回 17 的条目和证据。产品现状基线 `05c0cea16454531ff5a633e914e33830e9aaf287`，发布记录 `cc5cf99`。

- 台账 17 的「已有图／记录」追加 [旅程](journey.md)、[可点击原型](index.html)、[覆盖与子编号](coverage.md)。M07、M08、M09、M16、M17 关联 05（发同 Item）、06（审同 Product）、07（同一 Item / Soul / Gear）、18（同一原 Soul）。H01–H10 归 17，H01 交 03，H02 交 08 与 06，H03–H05 接 04，H06/H09 接市场与钱包，H08/H10 等服务与券 Owner。
- 跳转锚点使用 `index.html#子号/画面/条件`，可用浏览器冷开。不带子号从 M16.01 开始。当前目录原型自带原素材，所需静态文件为 `index.html`、`prototype.css`、`prototype.js`、`catalog.js`、`assets/`，报告和对照证据由相对链接读取。
- 本轮一审由角色任务执行。冻结 H5 1440/390 复跑组件市场、真实穿戴与撤销分支，320 核挂牌。交互补图按来源、权限和资产去向分开标注。独立二审交给「验收」任务，须绑定下一冻结集成候选。该候选和对应 Physical 实现目前待集成。

## H5 集成需求

| 问题 | 目标与验收 | 所需输入 |
| --- | --- | --- |
| 17 的 V2 入口需人工准备 | 保留 V1 默认种子或明确标为 V1。另给干净 V2 场景入口/同源续接，从起点即能进入买家的准备条件。错钱包重开读回正确角色而不覆盖原操作历史 | V2 外部 Product、准确 V2 Soul 和旧 V1 不兼容 Soul 的小型样例。需能实跑准入撤销、交易和使用 |
| Item、Product 与装备资格散在不同屏 | Item 详情并排展示实例、Product、精确 Root/Release、Part、准入及持有/占用。持有人才出现可用衣柜入口，已买且仅一个匹配时可直达 Gear。旧装、暂停和撤销各有读回状态 | 原路由与真实门禁，复用 Components、Item Studio、Product 与 Wardrobe。Maker access、版本、Part、占用、挂牌和当前 Product 状态以模型为准 |
| 买入、卸装与挂牌审核不够明确 | 收件钱包及交付位置放在最终审核；挂牌审具体 Item、Soul ID、槽、修订、挂牌持有、成交交付和独立费用。失败时清楚说明什么未发生。保持 Owned Soul 卡 Manage 和 Sell/Manage listing | `trade.jsx`、请求页、精确报价数据和当前 Gear 数据。集成需用新冻结候选验 stale quote、错钱包、未知、刷新 |
| Base 资格领取与两类转移门禁 | 领取与持有/市场买入独立可见。v8 Base 定义 per-holder 记录冲突时有原持有入口。External 的 transferability、精确来源、Product 状态和合法解锁各自读回 | 角色 05/06/07 的有效样例，同一 Root/Release、实例 ID、登记与锁。H5 现有发行与 v8 Base claim 能力分开 |
| Physical H01–H07、H09 | 从原 Maker/Pack Studio 添加精确策略入口，从 Player 或同一 Soul 的 Manage 进入资格/证物化，从钱包/市场进入原对象。签前显示币种、准确对象、持有/托管、消费影响，读回原回执、epoch 与对象去向 | 集成指定部署环境、候选包/Root/Registry/Treasury 绑定、签名适配、索引读回、测试币种与带两个钱包的受控资产样例。v8 和拆包 Native 不可混跑同一对象 |
| H10 券 | 先保留资格预检和待证。正式入口要能证明券的类型、发行者、网络/策略/Style、持有人、时间/数量、消费与原子发行，或明确归链外订单 | 真实规范版本、ABI/实现、原回执、可复验券与失效样例。两套候选已查到的发行分支不足以确认独立 voucher |
| H08 履约 | Physical 详情只读展示可核实的服务接续。链上凭证与订单、物流、退款各自查询，服务未开时给明确状态。合格订单按原 ID 去重和保护个人数据 | 商业 Owner、服务与条款、地区、顺序（链上消耗在订单哪一阶段）、核验权限、退款及异常政策、真实订单/签收证据 |

## 需要明确的版本或规则

- **Base Physical 策略登记。** v8 在 DRAFT Root 基于 sealed Base rows 追加并封存；拆包候选按已发布 Product 版本 terms 建一个实际 Registry。集成按实际选择的绑定策略出图及验收。
- **Pack Physical 控制。** v8 源码同时检查当前 Root owner/Admin 与 Pack owner/Admin。分处两个钱包的联签或运营代签路径尚待合约/签名编排证明，不能用旧作者资格代替。
- **证物化接管。** v8 Output 要求原 Complete receipt、Output record、Canonical Soul、Loadout 等对象及 holder/epoch 一起成立。买入 Soul 后是否能接续原证物化，要以真实部署和接管接口给证据。拆包候选的 Soul 版本及原 Artifact 检查独立核。
- **Physical 旧报价和源停用。** 拆包版本有明确 listing/主发行报价过期；v8 已核类型化托管、当前门禁、精确 quote 和取消/恢复。两条路径在 UI 中分别出原因。Pack 停用后普通取消与受条件约束的恢复各自校验。
- **原子性。** H5 本轮实测同请求卸装挂牌。v8 Market 接受已解锁钱包实例，解锁与挂牌的组合交易须另验适配签名及错误回滚。禁止用 H5 结论填候选或生产。
- **消耗与履约。** v8 销毁实例，consumed 增加，issued 不回补。链外补发、退款或退货独立走原订单，是否需要先消耗由服务条款确定。
- **生产范围。** 首发文档保留 Physical 原任务，若上线入口依赖必须先验。发布方提供确切能力、Gate 与真实运行/退出证据后，才调整生产状态。

## 交给独立验收

1. 读取新冻结 H5 与候选的产品提交、app / HTML / catalog 指纹和部署/包 ID。验证角色入口、默认钱包、读回对象和连接正确网络。新候选的原型与操作逐屏比对，不引用旧测试作放行。
2. 新隔离钱包从角色 05 发 Item，06 审 Product，17 买入，07 同对象穿戴和解锁，17 再卖。双钱包按 Item ID、原 Soul/epoch、Product 权限、钱包持有、Gear 修订和收益对账。核错误钱包、取消/拒签、失败、未知查询、刷新、变更报价、stale 装备修订以及 1440/390/320 的关键控件。
3. 对 v8 Base/Pack 各准备策略、领取/付费、证明及两钱包 resale/transfer 样本。验证 exact Style、registry、authority、Pass、quote、Treasury、serial、supply 和 Proof replay。对同资产跑正常取消、Root 暂停/归档或协议降级恢复、持有人消费、重复提交拒绝。保存精确交易、余额、持有、epoch、供给和实际退出结果。
4. H08/H10 要服务及券的真实版本证据。条件未满足时核门禁和既有读回，记录具体缺口。达到条件后验证重复核销、错券、服务失败、退款及终态与原对象关联。
5. 每个情境用稳定子号登记「实跑、候选验证、设计、待证或阻断」与实际截图。按相同对象 ID 完成接续，原型状态不算生产通过。
