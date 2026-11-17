# S01 / S02 覆盖与细分

继承全局 S01、S02。点号后的编号用于本任务新增子情境，老编号的含义和任务号保持不变。一次判断先定主体和目标，再定当前权属与对象状态，最后核资格、钱、版本和操作结果。会改变按钮、账本、退出或验收结果时才切分，屏幕共用时标出参数及差异。

| 状态轴 | 在本任务内的分界 | 交接范围 |
| --- | --- | --- |
| 主体与权限 | 未连接、能新建自己草稿的钱包、准备本次请求的钱包、已发行的持有人、无 grant 的对照钱包。另有真实网络及 Cap 校验。 | 已获 grant、付费读和受托执行走 C/E，现有资产操作者走 S08。 |
| 所有权 | 草稿和未发行请求暂无 Soul；首发确认后发起者是首次持有人；挂牌后仍持有。 | 转赠或买入是 S09/S10，原持有人退出是 S11。 |
| 对象生命周期 | 草稿、已准备、已确认存储、发行未决、成功、首次索引读回或已确认但暂不可见。 | Kiosk / Account 兼容接收和迁移交给 S12/S13。 |
| 资格与付费 | H5 钱包、内容和图层校验；存储 0.04 与发行 0.06 demo USDC 分次；装备变更按动作 0.02。真实网络、角色、Gate、费用或报价另验。 | 原件以实时 SUI/WAL/Relay 与已批准预算为准。演示金额只用于原型。 |
| 使用与锁定 | 普通 Soul 可读内容、衣柜未开；S02 启用后可试穿、保存、空槽、还原必选默认。挂牌后进入只读/交易管理。 | 常用搭配、已装备的独立物品和 Pack 是 W/I/B；现有 Soul 后补是 W01–W02。 |
| 来源与版本 | Direct create 不绑定 Maker；S02 私有上传 V1，封面与合成独立。 | Maker Complete、Import、Personal Join、Collection、外部接收分别交 P、S03–S07、Q。 |
| 交易与授权 | 未挂牌/创建时挂牌；持有人可读，非持有人公开面；旧付费和历史回执按原意图保留。 | 市场交割、分账、授予/撤销、历史访问另验，参照全局 M/C。 |
| 成功、失败与恢复 | 缺输入、取消、拒签、确认失败、签后未知、已付停止、同浏览器恢复、跨标签同步与接续。 | 真网索引、跨设备、加密和恢复签收交 G06/G07/G09/G10/G12/G13。 |

## 可区分情境

**H5 实跑**表示此版本、本轮实际点击或验证结果。**原件待验**表示生产有相应规格，画板为提案。本次不把打开或看到页面当成业务完成。

| 子编号 | 区分条件与可见差异 | 终点和可重验断言 | 画板 |
| --- | --- | --- | --- |
| S01.01 | OC Owner、内容齐、普通封面、未挂牌 | 二阶段后唯一新 Soul，Owned → Manage，来源 Direct create、同一 ID、原封面、两文、无 Maker。H5 实跑。 | [入口](prototype.html#s01-entry) → [预览](prototype.html#s01-preview) → [回执](prototype.html#s01-receipt) → [Owned](prototype.html#s01-owned) |
| S01.02 | 缺封面或裁切还未确认，或替换取消 | 无封面时不能推进，替换取消保留原图。真实 1200 × 640 输入裁切，存为 1024 × 1024 并刷新核像素。H5 实跑。 | [封面](prototype.html#s01-cover) · [裁切](prototype.html#s01-crop) |
| S01.03 | 未连接或另一个合法新建钱包 | 断连无写表单；换 Market Buyer 看到自身空草稿，换回找回原草稿。不同合格发起人新建同屏，受保护请求按发起者隔离。H5 实跑钱包隔离。 | [断连](prototype.html#s01-disconnected) |
| S01.04 | 已有原准备请求，接错钱包 | 不能查看审批、续签；正确钱包可回同一个请求。H5 实跑。 | [错钱包](prototype.html#s01-wrong-wallet) |
| S01.05 | 首次存储审阅取消 | 0/2，无支出、无 Soul。Resume 回原存储。H5 实跑。 | [取消](prototype.html#s01-cancel) |
| S01.06 | 存储已确认，用户拒签发行 | 1/2，保留存储支出。恢复只走发行。H5 实跑。 | [拒签](prototype.html#s01-declined) |
| S01.07 | 存储已确认，发行确认失败 | 1/2，失败终态经重审只续发行，attempt 递增。H5 实跑。 | [失败](prototype.html#s01-failed) |
| S01.08 | 发行已模拟签名、结果未知 | 刷新保留原签名引用，重试无新提交、未知不能归档。Query 回同一 ID。H5 实跑，真实查询另验。 | [未知](prototype.html#s01-unknown) |
| S01.09 | 同一请求在两标签打开、成功后重开 My Souls | 一页查回成功，另一页同步结果，两条收据和一个 Soul。新标签从 Owned 自动发现，下载 `soul.md` 字节相等，Memory 页面原文相等。H5 实跑。 | [回执](prototype.html#s01-receipt) · [新标签](prototype.html#s01-cold) |
| S01.10 | 已付存储且状态已知，放弃后续发行 | Archived 保留原回执和已付金额，无新 Soul。自动退费或付费 Blob 的后继使用需另查正式规则。H5 实跑。 | [归档](prototype.html#s01-archive) |
| S01.11 | 普通创建、用户选择发行时挂牌 | 首次 Owned 的同一 Soul 仍在原钱包，外侧 Manage 与 Manage listing，后者进原 ID 交易区。H5 实跑。 | [挂牌选择](prototype.html#s01-launch) · [挂牌卡](prototype.html#s01-listed) |
| S01.12 | 看到已发行 Soul，但当前钱包不是持有人且无 grant | 公共封面可读；两份私有正文与下载受限，Owned 无目标。切回正确钱包恢复。H5 实跑。 | [非持有人](prototype.html#s01-nonowner) |
| S01.13 | 连接错误网络、构建/包谱系漂移 | 审核区明确要求正确网络或制品，保留草稿，不签名。原件待验。 | [网络门禁](prototype.html#p-network) |
| S01.14 | 网络正确，Cap / Gate / 余额 / 报价资格不成立或已过期 | 说明阻断原因，只在资格与报价重读通过后准备签名。原件待验。 | [资格](prototype.html#p-eligibility) · [存储](prototype.html#p-register) · [认证铸造](prototype.html#p-certify) |
| S01.15 | 已确认 mint，但 Owned 索引暂缺或依赖不可用 | 已确认与待读回分开；只查原摘要、同 ID 与真实托管，手输只算诊断。原件待验。 | [待索引](prototype.html#p-index) |
| S01.16 | 新配置文件/设备，没有旧 Seal 会话 | 正确持有人重新建立当前会话；分别核两文件 Kind/版本、字节与 SHA-256。错钱包、撤销/过期或错代际拒绝重新读取。原件待验。 | [Seal 冷读](prototype.html#p-seal) · [拒绝](prototype.html#p-denied) |
| S02.01 | Create + 真 PNG、固定层、一个可选槽 | 同一发行的最终阶段才永久开启；首次 Owned 先 Manage；独立私有 V1、原封面与合成可区分。H5 实跑。 | [图层](prototype.html#s02-layers) → [存储](prototype.html#s02-storage) → [确认](prototype.html#s02-mint) → [Owned](prototype.html#s02-owned) |
| S02.02 | 缺底图或槽，或图层与画布尺寸不符 | 空配置不能 Continue，错误尺寸不入草稿。重新选正确 PNG 后预览恢复。H5 实跑。 | [错尺寸](prototype.html#s02-size) |
| S02.03 | 必选槽缺内含默认 | 出现具体 Part 错误并阻止发行；选可用默认或改可选后重审。H5 实跑。 | [缺默认](prototype.html#s02-default) |
| S02.04 | 发行后必选的第一位置已有替换款 | Restore included default 回 Teal，不能卸空；已为默认时按钮禁用。H5 实跑。 | [必选槽](prototype.html#s02-required) · [已还原](prototype.html#s02-restored) |
| S02.05 | 同一 Part 有第二个可选位置 | 选第二槽，空槽可装可卸；第一位置独立保持 Teal。容量 2 夹具 H5 实跑。3 与 2 共用同一位置组件，容量 3 未单独跑。 | [第二位置](prototype.html#s02-position) |
| S02.06 | 当前未更改，选择新款或取消试穿 | 已装备和试穿分开，取消不写。确认变更与费用后才升修订。H5 实跑。 | [试穿](prototype.html#s02-try) · [已装](prototype.html#s02-equipped) |
| S02.07 | 可选槽最后一件卸下 | 空槽、固定层、原图和 V1 仍在，重开无关闭入口；可以再次装备。H5 实跑。 | [空槽](prototype.html#s02-empty) |
| S02.08 | 真实来源/版本、托管、部署 Gate 或装备写能力未达放行 | 给清楚原因和普通 Create 或原资产只读入口；先获得部署与同 Soul 实写回执。原件待验。 | [生产分层门禁](prototype.html#p-layers) |
| S02.09 | 用同钱包把已验证衣柜交给角色 10 | 角色目录接续同一对象，Owned → Manage → Wardrobe；原 ID 和修订 3 保留。H5 实跑。 | [交接](prototype.html#s02-handoff) · [接续 Owned](prototype.html#s02-handoff-owned) |
| S02.10 | 首次收到普通自上传 Soul，日后从同一对象开启衣柜 | Owned → Manage → Wardrobe → Set up wardrobe。退出保留草稿，第二段确认才绑定私有 V1，仍用同一 Soul、OC、State、原封面及内容。 | [开启前](prototype.html#s02-later-off) · [不可逆审核](prototype.html#s02-later-review) |
| S02.11 | 后开衣柜的自上传 Soul 需要独立装备 | 两版均可穿内含样式。私有来源缺已发布版本，独立 Base 还需该版允许实例化。旧 `05c0cea` 另拦该上传 V1 的 External。 `7ff6408` 发布精确 V1 后 External 可走 S02.12。 | [旧版](prototype.html#s02-later-item) · [私有](prototype.html#s02-external-private) · [Base 限制](prototype.html#s02-external-base) |
| S02.12 | 自愿公开准确的上传 V1；另一钱包为匹配槽发布并发行 External Item | `7ff6408` 的 Market Buyer 发布 Product 后向 OC Owner 发同一 Item。07 从 Components 切收件钱包，入口仅列精确兼容目标。试穿不写，穿戴保存后同一上传 Soul 读回实例，10 重开验证。新版实物归属另验。 | [发行](prototype.html#s02-external-product) · [兼容性](prototype.html#s02-external-match) · [实装](prototype.html#s02-external-worn) |

## 同屏、不可达与范围外

| 组合 | 处理理由 |
| --- | --- |
| S01/S02 的 0/2、1/2 及 2/2 回执 | 同一请求组件和按钮。S02 最终确认多出永久开启，成功后有 Open Wardrobe，Owned 卡片只在同一对象详情内提供实际管理。 |
| 拒签、确认失败、未知 | 共用请求屏。失败可重审、拒签无需当作已提交、未知只能沿原引用查询，按钮去向和后继权利不同。 |
| 截图内的第三方／未连接内容视图 | 公开/无 grant 的失败提示可共用；重新登录、恢复原 owner、处理授权过期/代际各自是不同下一步。H5 已核非持有人，生产目标另列。 |
| 层尺寸错误、不能解码、缺合格默认 | 可复用同一文件控件和错误提示区；校验位置与修复动作不同。实际覆盖尺寸与默认。 |
| 存储确认即拥有新 Soul、未知先发一份、错钱包代续签 | 在 05c0cea 此次路径中均无合法转换。付费凭证不授予持有权，原引用优先，审批绑定发起钱包。 |
| S02 创建设置同时发行即挂牌 | 当前 H5 分层模式隐藏立即挂牌。创建后 Owned 的 Sell 转入角色 18，以挂牌读写规则另验。 |
| 衣柜已经开启又关闭、必选第一槽无默认、空槽没有固定底图 | 当前 S02 没有关闭路径。必选槽无默认被拦，恢复默认与可选卸空分开，固定底图不作槽资产转出。 |
| 直接 Create 自动获得 Maker/Pack/Item 权益、以别的钱包内容顶替 | Native、私有上传版本、外部素材许可与钱包权益独立，Create 不能自动补权。现有授权与撤销走 C，历史已复制内容按 V1-07 和已定撤销规则处理。 |
| 已有 Soul、转赠、买入、兼容生产者、迁移 | 入口与首次资产接收意义不同。原对象持有人按 S08/W01–W02，受赠/买入按 S09/S10，外部来源按 S03–S07、托管按 S12/S13。 |
| 生产写入、真实报价变动、索引延迟、真设备冷开 | 此轮给原型和重验标准。真实 Gate/Cap/Walrus/Seal 与网络证据须来自新冻结版本。 |

## 53 项验收清单的角色 02 映射

编号取自 [Drive 验收清单](https://docs.google.com/spreadsheets/d/1ul4bwOFgcwEU5rnDq1Ayd5FIpKSHDsXXF3FWCCn-OHs/edit) 的原始构建数据 `drive-acceptance/data.json`。本表只给角色证据和下一位的验证输入。清单状态由验收统一回填。

| 清单编号 | 本角色证据与边界 |
| --- | --- |
| R01、R03、J02 | S01.01、S02.01、S02.04–.07、S02.09–.12。对照创建时开启与已有 Soul 后开。固定底图、Maker Style 与独立 Item 分开。 `7ff6408` 的 J02 已在自上传 Soul 读到准确版本及槽的实发实例，双钱包 05→07 与 02→10 可重走。新规则的转入、收纳与取回仍待候选。 |
| R02、U02、C06 | S01.01、S01.11、S02.09–.10。未挂牌卡只有 Manage / Sell，挂牌卡只有 Manage / Manage listing。挂牌后的只读、可改内容、撤单和恢复由 07、10、18 对同一 Soul 复验。 |
| R05、J04、J05、J16 | S02.07、S02.11–.12 提供准确 V1、Product、Item、发行和实际占槽回执。07 与 17 在新版分别核钱包持有、转入该 Soul、收纳、穿戴与取回。06 提供独立历史撤销夹具。 |
| R04、J06、J07、C01 | S01.11 与 S02.11 分别给挂牌入口与绑定来源。04/07/08/09/18 分别接续单持 Pass、已附加未用、实际已装三态，买方用同一 Soul 读回成品、可用性及权益。 |
| R06、C02、R07、C03 | S02.01、S02.08、S02.11 给准确绑定。03/04/07/08 确认 V2 发布后旧 Soul 仍绑定 V1，分别试 V1/V2 Pack 和 Item。06/07/17 对同一外部 Product 分别查撤销前、已装保留、卸下、同版再装及转手。私有上传 V1 的禁用只能证明其原策略。 |
| R08、J09、J13、C07 | S01.03–.10、S01.12、S01.16 与 S02.09 保留同钱包、原内容及请求。11 接坏档替换和导入来源，10 接原对象维护，09/15/16/18 接成交换代和原授权。角色 02 的原生创建文件上传不充当 OC 导入证据。 |
| R10、C10 | 上方状态轴、S01.01–.16、S02.01–.11 及不可达表。原规格、旧 H5 和目标画面保留各自证据。未定兼容或归属见交接。 |
| U01、U03、U07、U08 | 从角色目录到 Create、回执、Owned、Manage、Wardrobe、Item Studio。逐屏链接实拍与设计示意。旧原型检查涵盖 1440/390/320，本次专项在 1440/390 完整操作、320 检查永久开启确认。 |
| U04、U05、U06 | S01.03–.10、S01.12–.16、S02.01、S02.10。检查分段费、取消、未知查询、错钱包装载和永久开启。一审仍有总额展示及确认说明缺口。 |
| A01、A05 | [11-15 本角色补审](continuation-2026-11-15.md)与[前次证据](evidence.json)含构建、入口、模拟钱包、对象、回执、截图与复现。 |
| A02、A03、A04、A06 | [交接](handoff.md#2026-11-15-接续)记录新冻结制品、双向交接和差异复验所需输入。引用上下游专项运行作为复验夹具。第二轮与端到端收口均待验收签收。 |
