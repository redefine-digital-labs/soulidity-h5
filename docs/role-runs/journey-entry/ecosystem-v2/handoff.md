# 第二版角色目录与独立复验交接

Pack 与橱窗统一候选 `0d5e420` 独立第二轮通过。首轮和独立轮使用同一份 368 文件归档，核对八项 HTTP 指纹，17 条角色旅程和 C03 的读回一致。 [独立二轮与原回执](evidence/unified-0d5e420/README.md)

**基线和 53 项映射已核。7ff6408 的浏览器范围已独立复跑，剩余分支在对应项继续验。** 本目录是验收工作树的交接件，既有角色编号和导航顺序均可追溯。集成可按子编号增补状态并关联旧编号。审核结果不应向旧角色报告回写为本轮通过。

- [浏览角色和画面](index.html) · [机器覆盖表](coverage.json) · [新增子情境与逐屏动作](cases.md)
- [管理基线](../../../ecosystem-roles/角色原型清单.md) · [角色树与 Player 矩阵](../../../ecosystem-roles/README.md) · [角色任务台账](../../../ecosystem-roles/任务台账.md)

## 基线证据与现有覆盖

| 范围 | 精确版本与实际核对 |
| --- | --- |
| 管理目录 | `0b3cfce9846f7b82834777f15490f33134bb15ab`。168 条角色情境的原编号、主责、进入条件和边界已导入。H、S、D 分别为 85、70、13 条。按实际动作关联旧目录画面，89 条有参考图，另外 79 条在旧目录里没有对应图的关联。各条目的新版证明都待接收。 |
| 已发布的历史模拟 H5 | 产品 `05c0cea16454531ff5a633e914e33830e9aaf287`，发布记录 `cc5cf99`。归档 SHA-256 `b88458f09be2d331278cecaecd66d6a3b997cb26259f5569c9baf8d2ecdc1856`。与本地 8771 的应用、样式、目录、目录数据和清单文件字节相符。 |
| 本轮对历史导航的读回 | Chrome 读取 18 个角色、141 屏、47 个产品入口和 22 条目录交接。各图字节核对包清单，目录链接、角色起点、交接目标、钱包文案和图载入通过。320 与 390 宽度复查目录。画面保持实拍、目标画面、历史实跑的原标签。 |
| 本轮对历史恢复的读回 | 新浏览器上下文分别用 1440×980、390×844。Market Buyer 在 SOUL-WAYFINDER 买单上取消、拒签、再签但结果未知。切错钱包屏蔽查询。切回原钱包，在重新加载本地账本的浏览器上下文查询同一签名引用。演示余额从 100 降至 88，只生成一份回执，Soul owner epoch 0 → 1，刷新后仍为同一对象和回执。跨设备导入、真实 RPC、钱包签名与支付独立待验。 |
| 正式产品规格与手册 | 白皮书第 4、6、7、11 章和原旅程 J11–J30、J35–J37。恢复还查 v3 手册 I15–I22、P09–P18、C30–C37、J39F/J39Q–J39Z，区分原画面与本地受控的回执状态。v8 Runtime 原码在 Animacraft 基线 `65b4218012b54c37966a5ad88e803a9d66185ff4`，用于识别准入、部位和旧权益的谱系差异。 |

[历史发布记录](../../publication-05c0cea.json) · [本轮导航结果](evidence/legacy-navigation/entry-checks.json) · [桌面目录](evidence/legacy-navigation/entry-desktop.png) · [320 目录](evidence/legacy-navigation/entry-mobile-320.png) · [390 目录](evidence/legacy-navigation/entry-mobile-390.png) · [历史恢复实跑](evidence/legacy-recovery/recovery-readback.json) · [390 拒签](evidence/legacy-recovery/rejected-390.png) · [390 结果未知](evidence/legacy-recovery/unknown-390.png) · [390 错钱包](evidence/legacy-recovery/wrong-wallet-390.png) · [390 原回执](evidence/legacy-recovery/receipt-390.png)

## 本地原型复跑与首件收件

- 本地模拟 H5 `ffcd748dfe6721bc7f5cddc31fbca86c6624b7b5`。用新会话重跑 01、03、04、05、07、08、09、18，起点查 1440、390、320。Wayfinder 的买后首次设置与 Trail Scout 的买后打开已有衣柜走通，外部装备作者直接发行，Player 基础完成和可选加购各有回执，Soul 买家从市场进入并以旧报价重审后买入同一 ID。应用和样式散列与该提交的构建文件相符，目录散列与本地发布目录一致。该分支作为集成输入。 [八条实跑](evidence/local-prototype/results.json) · [首次设置](evidence/local-prototype/wardrobe-off-owner.jpg) · [打开已有衣柜](evidence/local-prototype/wardrobe-on-buyer.jpg) · [装备发行](evidence/local-prototype/05-item-author-issued.jpg) · [买入后 Owned](evidence/local-prototype/09-resale-buyer-owned.jpg)
- 角色 11 已收私有 GitHub 提交 `bce932390fe21cc65094e449dc94fea53a1a5acb`。初审对照 S03/S04 的条件与分支，Chrome 1440、390、320 抽查原主题样式、未知→覆盖不足、同对象内容结果及两个示例文件。样式及示例文件可读，无横向溢出。原型使用旧角色目录下的 `fixtures/soul.md`、`fixtures/memory.md` 和根目录 `dist`；集成打包时须保留这些相对依赖。多行确认、旧谱系及真实凭证仍待集成。 [角色 11 交接](https://github.com/redefine-digital-labs/soulidity-h5/blob/bce932390fe21cc65094e449dc94fea53a1a5acb/docs/role-runs/11-oc-import/ecosystem-v2/handoff.md) · [独立抽查](evidence/prototype-audit/prototype-readback.json) · [390 内容结果](evidence/prototype-audit/11-content-390.png)
- 验收目录本身在 1440、390、320 核对了角色子编号深链、筛选、Player 格和历史图展开。 [验收目录 320](evidence/prototype-audit/acceptance-index-320.png) · [收件登记](intake.json)

## 待集成的分类与缺口

| 范围 | 同屏、拆分或不可达判定 | 交接 |
| --- | --- | --- |
| E05、S10、W01、M03 | 已开启并公开试穿、未开启、已开启但预览受限是三个挂牌状态。买入后「首次配置」「打开已有衣柜」「来源不支持」是三种持有人路径。两种已开启挂牌成交后都进入既有衣柜，素材权利各自验。未开启时公开试穿不可达，未兼容时首次配置不可达。 | 01 → 18 → 09 → 07，按实际状态标图，试穿、永久开启、当前装备分别读回。 |
| P07、P08、B02、B04、I02、I03–I05 | Pack 是 Player 可选加购 DLC。基础游玩、获取 Pass、主动选样、Complete 核价分开。用户已确定装备由作者在 Maker 设置允许的范围内直接提供，人工审核不可达。基线审核队列与新规则冲突，旧 ID 保留历史指针。旧 v8 Runtime 有精确 Pack 准入权限和撤销函数，当前本地 H5 的直接发布不能据此推断正式协议已迁移。 | 03/06 出精确 Maker 政策，05/08 提交 Product/Pack 发布图和旧状态迁移，04/07 接相同版本和实例。Pack 续用、暂停和撤销按谱系给证明。 |
| P09 与 144 格 | 每格并列检查 Pack 权限和独立 Item。错钱包、错版本、错 Part、占用和交易托管在当前选用上分别阻断。Pack 成功与 Item 阻断可以并存。具体组合可复用同一布局，仍需参数、费用、目标和结果证据。 | 04 补 J18 的原生装备与锁定证据，07 验现有 Soul；全部 144 格当前按设计检查格登记。 |
| W07、W10、W11、M03–M06、M15 | Soul 本体成交可走普通买卖。Pack 准备从买家旅程移除。独立 Item 锁、留存和卸下按实例；Soul-bound 和 bundle 要按确切谱系有可交付对象。已成功待索引与结果未知分别走读回与查询。旧 H5 没有原生 bundle 和 Soul-bound 覆盖证据。 | 07 → 18 → 09；新版 H5 入口用同一 Soul ID，分别给卖家与买家的持仓和余额。受赠、Kiosk、Account 单列。 |
| G06 目录文案 | 旧 11/readback 仍有「字段映射待复验」，上次独立实跑已读回过字段。新候选需让文案对应当前验收结果并复点入口。 | 11 → 集成 → 验收。 |
| G08、G09、G10 | 取消应用审核、钱包确定拒签、签后未知、确认失败、证实未执行、确认成功待索引是不同阶段。历史 H5 在未知状态的「Retry same request」只保留同一签名并提示查询。待查界面应明确动作是查询，避免用户理解为再次广播。 | 业务主责任务与验收共享子编号。分别核原回执、状态、费用、角色、对象和恢复入口。真实费用及安全退休证明由对应协议版本给出。 |

可共用一张画面的条件是组件布局、角色权限、可用动作和操作结果都相同。诸如同名 Item、视觉相同的 Soul 和不同 Maker 版本，证据仍须指向各自 ID。进入条件分别记录操作者与权限、所有权、生命周期、资格与费用、使用与锁、来源与版本、交易与授权、终态与恢复。无法在当前版本造出夹具的格子标出所需证据或待决规则。

## 跨任务恢复登记

| 交接 | 要对上的对象、状态与下一步 | 待接收子情境 |
| --- | --- | --- |
| 02、11、12 → 10 | 原操作 ID、原钱包、存储/发行阶段、同一 Soul 和来源。只重办未完成阶段。 | G08.01–02、G09.01–04、G10.01–02/04 |
| 03、08、05 → 04、07 | Maker 与 Pack 的准确 Release、Product/Item/Pass ID、受益钱包、发布与使用阶段。刷新和换钱包后读回真实资格。 | G08.01–02、G09.01–03、G10.01–03 |
| 13 → 14、18、09 | Collection ID、Right ID 和成员 Soul ID 分开。部分发行按成员确认；Right 受让和成员管理权限分别验。 | G09.05、G10.02–04 |
| 18 → 09 → 07、10、17 | 同挂牌和 Soul ID、旧/新钱包、报价版本、槽和已装快照。改价后重审，未知时阻断并行冲突，成功后仅补交付读回。 | G08.03、G09.01–03、G10.02–03、M06.01 |
| 10、15、16 → 18 | 内容授权的目标、scope、代际和到期。原文、追加、付费读取及已售后的合法历史证据分别核对。 | G08.01–02、G09.01–03、G10.01–03 |
| 集成、发布 → 验收 | 对象与回执归属明确，分别给模拟、候选、只读、生产签名环境的入口、凭证和构建号。 | G06.01–03 |

## 两轮收件与门禁

1. 角色任务提交精确 commit、相对路径和可打开入口。每条记录须有基线或子编号、覆盖状态、操作者和网络、目标 ID 或可复现夹具、逐屏图和动作、权限/费用/状态前后差、完成入口、失败和恢复。等价情况写清参数和证明。规格冲突、不可达和需人工决策分别保留。
2. 第一轮独立审每个角色交付。每屏核对原组件、图层、站点和按钮去向，实拍与设计图分标。桌面 1440、手机 390 与 320 检查导航、弹窗、键盘、错误和返回。证据不足的格保持待验。角色的旧版自测可作为历史参照。
3. 集成提供新的固定构建、版本/指纹、包 SHA、真实入口、夹具及角色到路由映射。第二轮从空 Chrome 会话执行适用的主线与负路径，检查同对象/版本、费用、权限、两钱包交割、浏览器冷重开和刷新；对照画面与证据。通过记录必须绑定这次候选的散列。冻结改变后复验受影响入口及相邻交接。
4. 发布任务分别验正式钱包/只读证据和回滚门禁。任何演示余额、签名、ID 或浏览器截图仍归模拟环境。

收件表登记了当前冻结候选。后续每条候选至少登记 `roleId`、`artifactCommit`、`prototypeEntry`、`imagePath` 与 `imageSha256`、`h5Route`、`h5Commit` 和 `auditEvidence`。组装规则使用 `pass1` 与 `pass2` 分别记录，生产验证另列。验收分支仅交接，台账更新由总控和集成汇总。

## 2026-11-17 · 冻结前就绪记录与五条重点链

[53 项清单映射](checklist-2026-11-17.md) · [Drive「验收清单」](https://docs.google.com/spreadsheets/d/1ul4bwOFgcwEU5rnDq1Ayd5FIpKSHDsXXF3FWCCn-OHs/edit#gid=1200377591)

| 集成要交的输入 | 当前就绪情况与位置 |
| --- | --- |
| 冻结入口 | 冻结入口待交。开发预览 `http://127.0.0.1:8929/journeys/index.html` 已返回 200。集成工作树 `role-audit-worktrees/ecosystem-v2-integration` 的本地入口文件在 `dist/journeys/index.html`，目录新增内容仍处于工作区。新冻结后由集成在本分支 `docs/role-runs/integration/ecosystem-v2/handoff.md` 登记 HTTP 地址和实际接续路由。18↔09 应从该入口依次到卖家挂牌、买家报价、原回执，再从 07/10 的 Manage 打开同一 Soul 并回 18 Activity。 |
| 构建与指纹 | 未冻结。可见检查基点是 `7ec8ccf563d8dc33e53a6f9ec73333f5277afd2f`，Git 中 `dist/app.js` SHA-256 为 `3670ab3fd4b2c5100cecf62dc1166dfb6ac9630b1bf8451e8b02e4ec3a2c17f7`。当日第二份独立工作区快照的 app 为 `43788c478b5b85365226571a8653b23f71d32d0a5e9597f06e147005f223a27f`。集成需登记可核对的 Git、归档位置及 SHA、app/theme/入口/catalog/manifest 五项指纹。 |
| 可执行夹具 | C03 可先用本分支 `replay-c03.mjs` 重建旧账本。02、05、17、18 已提交各自的演示步骤和回执，下表可定位。新候选还缺五条链统一的入口、可重置账本、角色钱包和对象策略。集成现有 `docs/role-runs/integration/ecosystem-v2/c03-legacy-fixture.json`，SHA-256 为 `cbd72300bba24f5cd4e9ea6f7b61bfed3ea958b6b3367ba1207cbe34aa4349f9`，以及 `handoffs.mjs` 的五条路径。两份仍位于该分支工作区。集成要在同一冻结归档登记其相对路径和完整执行方式。18 的原生整包、Channel、真实收入与暂停退出另缺已部署 callable、Coin、托管及合法测试钱包。 |

| 重点 | 一审读回与精确来源 | 冻结后接续 |
| --- | --- | --- |
| R03/J02 自上传 Soul 永久开启 | 02 在历史 `05c0cea` 以 OC Owner 创建 SOUL-00102 / OC-00102 / STATE-00102、从后开审核返回、保存并重新进入，然后执行 REQ-00103。0.04 存储成功后仍未开启，0.06 发行阶段后绑 MAKER-00104 V1，原 ID 和封面保持。旧版此 Release 不开放独立装备。 [02 实测与原型](https://github.com/redefine-digital-labs/soulidity-h5/blob/ebf7bb695ae41f667a316e64a9a2ffb6cf481763/docs/role-runs/02-uploader/ecosystem-v2/continuation-2026-11-15.md) | 02→10→02。从原创建回执到 Owned / Manage / Wardrobe，验取消与恢复、两段收费、卸空仍启用、重新打开以及原操作回执。 |
| J04/J16 装备发行到真正穿戴 | 05 在本地 `ffcd748` 从兼容自上传 Soul 的 V1 Signal 直发 PRODUCT-00107 → ITEM-00109 给 OC Owner，重载保持 Gear 结果，卸下仍持实例。17 的独立 Component 旧版证据单列。 [05 三组测试](https://github.com/redefine-digital-labs/soulidity-h5/blob/0b97ee716a008b42137776ac20f272f03641ab49/docs/role-runs/05-item-author/ecosystem-v2/continuation-2026-11-15.md) · [17 旧版链路](https://github.com/redefine-digital-labs/soulidity-h5/blob/0ce36b0ef65d1146f53308b6ffb7e472f52511a9/docs/role-runs/17-component-trader/ecosystem-v2/diagnostics-2026-11-15.md) | 02/10→05→07→17。新兼容 Release 装备由作者直接提供，校验 Maker 发布设置、槽、版本和收件钱包。拒签、错版与裁切失败按实际结果复验。 |
| R04/C01 付费 Pack 后卖 Soul | 18 旧 `05c0cea`。SOUL-DEMO-TINY 的三份独立账本分别只购、已附加未装备、实际已装。前两份买方付 10.00 获同一 Soul，PASS-00102 留 OC Owner。已附加分支挂牌时仍附加，成交时清理。现有报价未明确列两阶段的附加状态与买家可用范围。 [18 分支与回执](https://github.com/redefine-digital-labs/soulidity-h5/blob/a2a97e7ae1a865bb1c88098a278aa5786fb03c37/docs/role-runs/18-soul-seller/ecosystem-v2/continuation-2026-11-15.md) | 04/08→07→18→09→07/10→18。区分 Pass、定义附加、实际 Gear、独立 Item 与私有搭配，核双方报价、同 ID、余额、持有与实际使用。一般买卖可直接开始。 |
| R06/C02 Maker 新版下旧 Soul 换装 | 05 本地 `ffcd748` 实测 MAKER-TINY V2 Item 被旧 V1 Body 拦截，V1 Gear 仍可实际装。17 在历史 `05c0cea` 实测同版本 Gear 成功。 | 03/04/08→07。补同一 Maker 的 V1/V2 两个 Pack 和可用/不可用槽，核准确版本、源配置、新报价及旧对象不改绑。 |
| R07/C03 旧撤销后已装、卸下、再装 | 06 的 `17e7ff9` 已有复现。11 月 17 日实跑旧 V1 SOUL-DEMO-TINY、PRODUCT-00102、ITEM-00105、撤销 REQ-00108，旧版仍读旧装，卸下后禁装。迁入 ffcd748 与 7ec8ccf 的应用构建均实际重装，且用 REQ-00111 新发 ITEM-00112，Revoked 仍保留。独立取样的未冻结工作构建保留 Revoked，选样和新发按钮均禁用。 [06 原证据](https://github.com/redefine-digital-labs/soulidity-h5/blob/17e7ff9e5bb6056adc127a081e8aaea4898116be/docs/role-runs/06-reviewer/ecosystem-v2/evidence/browser-results.json) · [ffcd748 独立证据](evidence/c03-2026-11-17/ffcd748/browser-results.json) · [7ec8ccf 独立证据](evidence/c03-2026-11-17/7ec8ccf/browser-results.json) · [工作构建证据](evidence/c03-2026-11-17/integration-working/browser-results.json) | **待冻结复验。** 06/05/07/17 在同包验未发、已发未装、已装读回、卸下、重装、应用旧搭配、旧签名继续、合格买家转手。冻结结果须同时覆盖新作者直发与旧撤销。 |

C03 的模拟迁移先在旧版 UI 构造交易历史，只将测试 PNG 的地址换成两个版本中逐字节相同的内置 PNG。复验以各次 HTTP 应用指纹为准。7ec8ccf 比对使用 Git 中的 app 和 theme，沿用本地静态素材。工作构建检查到 UI 禁用，签名执行层和新冻结全站仍待复验。旧 05c0cea 的 App 与原封存指纹一致。原 Animacraft v8 Runtime 在源码 `runtime_v8.move` 中保留精确的 Pack 准入和撤销操作，适用该协议版本时另给门禁证据。

以 18 和 09 双向回查为例，卖家提供同一挂牌的 Soul ID、价格与所有权代际。买家从角色入口核价、成交，经原回执打开 Owned / Manage，读取衣柜状态，随后切回卖家读原回执与收益。若买前改价、撤单或已签未知，按 G08.03、G09.01–04 查原请求与下一步。有效证据包括环境、钱包、对象、截图、前后归属和报价，随候选冻结更新。

首轮独立抽查了 02 永久开启审核、05 同一上传 Soul 的穿戴、06 历史撤销→卸下→候选对照、17 同版本买家的限制和 18 Pack 附加状态。1440、390、320 三种宽度共 15 次打开，未见横向溢出或加载错误。原型用来核用户操作和画面。Drive 已回填 31 行，C03/R07 的第一轮与 A02 的第二轮标为阻塞。 [抽查结果](evidence/prototype-audit-2026-11-17/results.json) · [02 开启审核](evidence/prototype-audit-2026-11-17/02-uploader-390.png) · [18 附加状态](evidence/prototype-audit-2026-11-17/18-soul-seller-390.png)

### 7ff6408 冻结 H5 第二轮结果

归档 `a3da3f8687fd4df6978df1bedf869e307644f21635953165efcde01891457181` 的 350 个文件和集成预览逐项一致，七项文件指纹及 Git 内 C03 夹具 SHA-256 匹配。独立浏览器走完 17 条可执行角色旅程及 C03，核 126 屏、46 个 H5 入口、14 处目录交接和生态入口 61 个情境。320、390、1440 均检查。19 项模型测试通过。11 导入首次运行时独立验收目录缺该角色的输入文件，补齐同提交的相应 fixtures 后，用同一归档新会话复跑通过，保留两次结果。 [冻结记录](evidence/frozen-7ff6408/freeze.json) · [独立归档读回](evidence/frozen-7ff6408/archive-readback.json) · [产品实测](evidence/frozen-7ff6408/product/results.json) · [导入补验](evidence/frozen-7ff6408/import-retry/results.json) · [入口实测](evidence/frozen-7ff6408/navigation/entry-checks.json) · [生态目录](evidence/frozen-7ff6408/ecosystem/results.json)

- **C03 通过冻结 H5 验收。** 历史已装可读、可卸，原控制钱包禁新发行。转售后买方持原 ITEM-00105，在新建同源 V1 SOUL-00111 的匹配 Gear 槽仍禁止新装。新外部作者 J04 的正常发行与实穿同时通过。退役审批的未知回执、已有搭配应用以及生产谱系继续按 R07/U05 的细分条件取证。 [兼容买家](evidence/frozen-7ff6408/product/C03-compatible-new-holder-still-blocked.jpg) · [直接发行与装备](evidence/frozen-7ff6408/product/05-item-author-equipped.jpg)
- **C01、C02、J02、J04 的冻结主线已实跑。** C01 由卖方已买、附加并穿戴开始，核双方报价、同一 Soul、Pass 与原 Item，并由买家刷新后穿戴可用样式。只购及附加未装两种已用相同冻结包和独立账本补验，C01 的三条 H5 分支二审通过。C02 用同账本 V1/V2 精确对象，V2 Item 被拦，旧 V1 实装刷新成功。J02/J04 分别完成上传 Soul 后开与独立发行给兼容收件人，合并为一条自上传兼容来源的双向链仍需接续。 [C01 买家](evidence/frozen-7ff6408/product/C01-buyer-reopened-and-equipped.jpg) · [C02 V1 实装](evidence/frozen-7ff6408/product/C02-v1-soul-equipped-after-v2.jpg) · [J02 回执](evidence/frozen-7ff6408/product/02-uploader-outcome.png)

生态目录的 61 个情境含设计和候选路径。本轮独立浏览器另实际验证 Q17 书签的添加、刷新、换钱包隔离与移除。受赠、外部客户端、Physical、生产交易、全部恢复边界及未实走的交接仍有各自行。A06 继续待验。

C01 的补验用同一归档重跑「只购未附加」及「已附加未穿戴」。买方均收到 SOUL-DEMO-TINY 并实际换装，卖方保留原 Pass 与独立 Item，分别提取 13.37 demo USDC。生产权益按 R04 继续核验。 [两次实跑与截图](evidence/frozen-7ff6408/c01/README.md)

## Pack 与衣柜交割新规则

设计提交 `7e4d2be` 确定付费 Pack 绑定现有 Soul、衣柜内装备连同当前穿戴交割，以及历史撤销装备的换手与重装边界。历史 `7ff6408` 保留原规则、回执、两轮结论。首轮集成与第二轮独立 Chrome 实跑均待新制品。新的两钱包用例、拒绝分支、明确数据和签收要求已登记。 [独立执行单](soul-dlc-acceptance.md) · [Drive 新规则页](https://docs.google.com/spreadsheets/d/1ul4bwOFgcwEU5rnDq1Ayd5FIpKSHDsXXF3FWCCn-OHs/edit#gid=1974111704)

### 重启后的付费 Pack 预检

新执行单已对齐规则 `6942c3c` 与产品经理交接 `d02c692`。独立 390px 开发预检查到仅合格的自持 Soul 可购、另一个兼容 Soul 无法借用、取消恢复后同一请求只付一次、购后从同一入口穿戴并刷新，以及错钱包拒绝。之前的超时由独立脚本以链接查找实际按钮造成，已校正。集成工作版的 C01/C03 有试跑读回，正式第一轮和同一冻结包的独立第二轮待签收。 [开发预检与实拍](evidence/paid-pack-development-501b389/README.md) · [独立执行单](soul-dlc-acceptance.md)

### 新规则冻结版 fa692e8 两轮交付

产品规则 `6942c3c` 对应冻结 Git `fa692e8`。集成首轮与独立二轮用同一归档、精确指纹均执行 17 个角色和历史 C03。独立二轮补证 390px 付费购买后实际穿戴，以及先收纳的旧撤销 Item 在 320px 买家成交、收纳读回和禁重装。C01、C03、上传与发行主线及上轮购后入口超时回归已通过。 [两轮验收、版本及实拍](evidence/frozen-fa692e8/README.md) · [冻结 H5](http://127.0.0.1:8933/journeys/index.html)

冻结版业务实跑后在 Pack 市场发现 PACK-UI-01。市场仍把所有 Pack 写成钱包访问权，付费商品实际要求兼容的自持 Soul。已保留 390px 市场、商品画面和可应用的补丁，隔离构建回归通过。集成采纳并再冻结后，复点市场 → 商品 → 购买 → 衣柜。网关和 C01/C03 实跑证据继续归 fa692e8。 [问题、证据及补丁](evidence/frozen-fa692e8/pack-market-copy/README.md)
