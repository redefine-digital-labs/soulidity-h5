# 11 · OC 导入、来源映射与恢复

本轮把三种意图区分到入口：迁入本地文件并生成新 Soul，按能力使用已有 Soul，找回原请求。新铸、接续、读回各有自己的对象和费用。适用主体、反例及编号映射见覆盖表。[打开交互原型](prototype/index.html) · [覆盖表](coverage.md) · [集成与独立验收交接](handoff.md)

## 基线与证据

| 范围 | 依据 |
| --- | --- |
| 角色管理 | `codex/ecosystem-role-atlas@0b3cfce9846f7b82834777f15490f33134bb15ab` 的角色总图、原型清单和任务台账，角色 11 主责 S03、S04。 |
| 旧 H5 发布基线 | `05c0cea16454531ff5a633e914e33830e9aaf287`，发布记录 `cc5cf99`。本轮从该提交解包 dist 到独立服务，入口使用正式记录的场景链接 `/?journey=11-oc-import#/so/create/import`，端口 18821。HTTP 200，`app.js` SHA-256 为 `7fffc3ae87fc4492d6b918b9573d908a128b7a6d795853acf499ec94b69873ca`，应用 HTML 为 `10d414dcb00bf8a1008474f53d15d5ef1d1f3ca96e672000d74e688d34d36020`。该应用哈希与发布记录一致。[本地 H5 场景](http://127.0.0.1:18821/?journey=11-oc-import#/so/create/import) |
| 原件与生产证据 | 原版站内 `/import` 本地归档 UI（`0cfb60a29b2b378dd9fbf31970b324b2ef2e301e`）另开 18822，Markdown 和嵌套 JSON 的 `.character` 各解析 2 个字段并进入映射。生产只引用《首发发布清单》U1B/DEV-006、V1-05/12 和《Soulidity生态白皮书》E08–E12、E15–E17。已有真钱包直接创建、特定 SDK/CLI 读取和受控 Native V2 同 ID 证据覆盖各自样本。本轮无生产签名、链上迁移或兼容接续执行。 |
| 当前设计候选 | 本目录的可浏览原型、设计图和交接需求。灰色动作和示例按钮表示目标交互，模拟对象和操作不触达产品。下一轮冻结的 H5 集成候选另行验收。 |

`screens/` 是本轮旧 H5 的实际浏览器画面。`prototype/` 是角色设计，复用工作树中的 H5 样式、按钮语义、原 Wayfinder 素材与实际画面。旧旅程报告只作历史参考，本轮没有复用其测试结论。[历史旅程](../journey.md) · [旧冻结候选报告](../rerun-integrated-2026-11-09.md)

## S03 文件导入与读回

准备自有文件和 OC Owner。两组独立 Chrome 156.0.8078.80 会话从发布基线的角色场景进入，分别为 1440 × 960 和 390 × 844。开始各有 1 个预置持仓、100.00 demo USDC、空导入草稿和空请求。另在 320 检查错误上传、来源和映射读回，未见页面横向溢出或主按钮超宽。文件输入包括有效 JSON、故意截断的坏替换、不同旧候选、原 Wayfinder 封面和两份本地 Markdown。[输入文件](../fixtures/lantern-keeper-oc.json) · [人格](../fixtures/soul.md) · [记忆](../fixtures/memory.md)

| 屏与按钮 | 前后变化及验收 |
| --- | --- |
| [Source → Upload](prototype/index.html#upload) · **Continue → Source file** | JSON 和 CSV 分开。选坏替换后旧解析状态、姓名、简介、封面和 Living Content 清除。当前 Continue 仍可点但不能进映射。目标在未解析成功时禁用；恢复用 **Select valid file** 返回映射，Back 回来源。[320 坏替换实证](screens/01-bad-replacement-320.png) |
| [Field Mapping](prototype/index.html#mapping) · Destination、**Change source**、**Continue** | 有效新档的 3 个非标准键最初都是 Skip，旧名和旧简介为空。继续会要求补齐资料。故意把简介映射为 Name，再把 Name 指向角色名，原简介的目标回 Skip。最终 `character_title → Name`、`short_bio → Description`、`world_note → Skip`。目标明确手填和映射来源。错映射回本页修正，换源重新读文件。[映射实证](screens/02-mapping-corrected-1440.png) |
| 封面与 [Living Content](prototype/index.html#mapping) · **Use this crop**、**Upload soul.md**、**Upload memory.md** | 上传并裁切真实原图，取消裁切回选图。两份内容分别进草稿。选择封面模式、保留 5% 版税、不挂牌。提交前无请求和收费。[390 裁切实证](screens/03-crop-390.png) |
| [Ready to Import](prototype/index.html#preview) · **Back** 或 **Review fees & continue** | 读到 Lantern Keeper、文件名、封面、钱包和两份正文。当前预览缺少可核的源键与目标摘要。目标补齐后检查 Name、Description、Skip 和最终值，再准备存储请求。Back 回同草稿。[预览实证](screens/04-corrected-preview-1440.png) |
| [Review storage cost](prototype/index.html#storage) → [Create Soul](prototype/index.html#issue) | 0.04 demo USDC 确认存储，钱包变 99.96，进度 1/2，持仓不增。0.06 demo USDC 的发行单独审批。新对象由本次确认创建，不从来源文件推断原 ID。 |
| [Import Soul · Success](prototype/index.html#success) → **My Souls** → [Manage](prototype/index.html#manage) | 原请求 `REQ-00101`，存储 `REQ-00101/1/1`，恢复后发行 `REQ-00101/2/2`，余额 99.90。唯一新增 `SOUL-00102 / OC-00102 / STATE-00102` 归 OC Owner。Owned 只有 Manage 和 Sell。**Overview → Imported field mapping** 读回文件名和三个映射；**Soul Character** 下载逐字一致；**Memory** 刷新读到创始记忆。[回执](screens/06-success-receipt-1440.png) · [Owned](screens/06a-owned-actions-1440.png) · [390 读回](screens/07-imported-mapping-390.png) |

### CSV、恢复与失败分支

- **S03.02 单行 / 多行。** 选择 CSV row，实际上传两个数据行时，H5 只解析首行的角色，画面没有第二行或行数提示。改传单行 `lantern-keeper.csv`，实际完成映射、封面、内容、两段请求和 My Souls 读回。目标多行明确选择一个角色，或拆成单行文件再上传。JSON/CSV 复用映射和批准组件，CSV 独立记录行号是目标需求。[单行输入](fixtures/lantern-keeper.csv) · [多行输入](fixtures/two-characters.csv) · [多行实证](screens/09-csv-first-row-only-1440.png) · [CSV 原型](prototype/index.html#csv)
- **S03.05 钱包 / 网络。** 同一请求链接切 Market Buyer，查询和续签不可用，Saved requests 没有 OC Owner 的请求。切回原钱包重新打开原请求。网络不符、未连接等用明确原因和正确返回入口；H5 仅模拟钱包，不以此验真网络。[原型门禁](prototype/index.html#wrong-wallet) · [错网络](prototype/index.html#wrong-network)
- **S03.06 / 07 取消、拒签、确认失败。** 两种宽度都从 1/2 顺序取消、拒签、模拟确认失败，再刷新。保留同一存储回执、99.96 余额和原请求，无新 Soul。**Resume original request** 回待发行，已确认阶段不重跑。0/2 的界面在原型另有状态，待独立候选验证零付款。真实失败费用按原 effects 查。[失败实证](screens/05a-confirmed-failure-1440.png) · [原型](prototype/index.html#issue)
- **S03.08 原签名未知。** 同一发行选择 **Sign · result unknown**，刷新保留原引用。基线的 **Retry same request** 没有推进；切回 OC Owner，从 **Saved requests → Query original transaction** 才按该签名形成发行回执。目标明确区分已失败、仍未知、成功已知但未索引和完整成功。仍未知保持原摘要；成功待索引用回执打开原 ID。[原请求实证](screens/05-original-request-1440.png) · [未知原型](prototype/index.html#unknown)
- **S03.09 冷重开。** CSV 在 1/2 且结果未知时导出含演示账本及附件的加密备份。另开干净会话，Market Buyer 恢复被拒；切 OC Owner，重开恢复面板并选择同一备份。恢复后验证 `REQ-00101`、存储 `REQ-00101/1/1`、签名 `REQ-00101/2/1` 原样保留。查询后从 My Souls 的 Manage 读到 CSV 来源、Skip 和原人格。这个备份是 H5 的本地模拟机制。真实恢复由生产版本、签名原件和授权策略单独核验。[恢复实证](screens/10-csv-original-request-restored-1440.png) · [冷重开后的实际使用](screens/11-csv-persona-after-restore-1440.png) · [原型](prototype/index.html#backup)

### S03.10 / S03.11 同对象交接

1440 会话通过 **My Souls → Manage → Set up wardrobe** 把同一 Soul 交给角色 10/07。Market Buyer 打开同一设置路由被拒，切回持有人，实际上传同尺寸底图及 Teal signal，设一个 Lantern signal 槽。审阅永久启用，独立存储 0.04 和启用 0.06，首段确认后尚未开启。第二段 `REQ-00103` 完成后刷新仍显示 **Permanently enabled**，衣柜能显示原封面和槽，分层私有来源 `MAKER-00104 · V1` 属于当前 OC Owner。原 Soul、State、原内容、映射和持仓总数不变。没有关闭路径。挂牌时只读、撤单后再核能力由 07/18 接续；Owned 上保持 **Manage** 与 **Sell / Manage listing** 两个出口。[同对象衣柜实证](screens/08-same-soul-wardrobe-1440.png) · [交接原型](prototype/index.html#wardrobe)

Market Buyer 在本轮无 Grant。其公开详情可见，但源文件名、映射和私人人格均不可见，设置路由也受当前持有人门禁。这个行为已与早期冻结候选区分。已换手、有效 Grant、过期或撤销另按当前 owner、代际和内容范围复核；已合法复制的明文不追溯收回。素材许可、独立物件、Pack 凭证和历史收款按各自对象保留，由对应任务核查。[其他钱包原型](prototype/index.html#public)

## S04 旧文件和既有谱系

这组原型以 `LEGACY-42`、`SOUL-NEW-42` 等虚构对象演练。验证原 ID 的证据包、可调用能力、合格托管和真实交易尚需集成侧提供。

| 子情境 / 入口与动作 | 审核、结果与失败出口 |
| --- | --- |
| **S04.01** [Import → Check legacy export](prototype/index.html#format) → 原版 **Local File / Review Fields** 或显式转换 → **Map fields** | 原件可解析 Markdown 与嵌套 `.character`；H5 现有选择器只接 JSON/CSV。保留文件和来源证据，解析只进入映射。取消回来源，未知许可停在门禁。[Markdown](fixtures/keeper-original.md) · [.character](fixtures/keeper-original.character) |
| **S04.02** [原回执 / My Souls → Verify original asset](prototype/index.html#legacy) → **Open original Soul** → [Manage original Soul](prototype/index.html#legacy-use) | 有同一网络、原 ID、真实 type origin、对应读端/ABI、当前归属或合法 scope 才读所允许版本。原 ID 保持，无新发行费。找不到持仓时查原回执或同 ID。 |
| **S04.03** [Continue authorized action](prototype/index.html#legacy-write) → 同对象的动作审核 → **按原对象接续** | 除读回证据外，还查当前 holder/cap、实际 Registry/Gate、Kind 与版本、费用和审阅对象。成功回同 ID，读回该动作对应新版本。拒签或失败回原操作；中途能力变化退到只读或具体门禁。 |
| **S04.04** [Original continuation unavailable](prototype/index.html#legacy-block) → 具体原因 → 重新核验 / 历史 | 错网络、type origin/ABI 不合、托管未证、暂停/撤销/退役分别显示。按当前可证明策略查看历史和退出；缺许可先验证。 |
| **S04.05** [Review separate issuance](prototype/index.html#fork) → **确认另铸** → 新请求的存储与发行 → [新 Soul 的 Manage](prototype/index.html#fork-manage) | 有素材权利且用户明确选择时，才在当前合法谱系下以新报价生成新 ID。源引用标成用户声明或可证来源。旧 Soul、订单、托管、Grant、Pass、收入及装备锁独立。新结果真正使用的是本次合法上传内容。取消回原核验；失败和未知按新请求原摘要恢复。 |
| **S04.06** [Find original transaction](prototype/index.html#old-request) → 原摘要与覆盖 → 原对象或状态 | 已知失败或未广播：查实际收费和适用能力，允许时在原操作下审阅。仍未知：保存原摘要，补归档覆盖。确认成功但持仓迟延：按回执打开原 ID，刷新列表。 |
| **S04.07** [Source permission unavailable](prototype/index.html#rights-blocked) → 补证或改用自有材料 | 文件、截图、对象 ID 和旧回执各自只有相应证明范围。没有新请求、费用或新资产。 |

原始依据为本地《Soulidity生态白皮书》§4–§11、E08–E12/15–17，《首发发布清单》U1B/DEV-006，以及 `soulidity minimac/local-refactor/mainnet-v1-product-spec-20261017/SPEC.md` 的 V1-05/V1-12。原版 `web/app/import/{upload,map,preview,gas}` 与 `packages/soulidity-sdk/src/legacy-mint-bridge.ts` 分别支撑文件、来源与兼容旧输入的实现边界。后者仅负责将旧 mint 输入转换成统一内容载荷。

## 设计预览与首轮自审

独立区分交互原型与旧 H5 实证。原型在 1440、390、320 逐屏核对标题、按钮指向、禁用和横向布局，实际点通 JSON 恢复、另铸和内容结果，刷新保留当前演练画面。旧 H5 两种宽度的 JSON 主线和 CSV 冷重开均重新执行。本轮在原型内使用虚构对象演练 S04，独立验收按新候选和真实证据包执行。

[映射审阅设计](prototype/design-preview-390.png) · [原请求仍未知设计](prototype/design-unknown-no-coverage-390.png) · [原对象接续设计](prototype/design-legacy-read-390.png) · [另铸确认设计](prototype/design-fork-390.png)
