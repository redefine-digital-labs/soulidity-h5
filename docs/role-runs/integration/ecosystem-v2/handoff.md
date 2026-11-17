# 双站 H5 与生态接续

当前候选以正式 Pack 规则为准。逐屏、状态和本轮复验命令见 [付费 Pack、衣柜与 Soul 交割](soul-pack/README.md)。以下保留 7ff6408 的历史交接与首轮、二审来源。

[验收清单映射](coverage.md) · [19 个任务输入的 Git 固定版本](intake.json) · [冻结记录](freeze.json)

候选在独立分支 `codex/ecosystem-v2-integration`。代码以 `7ec8ccf` 为集成基线，继承已发布 Owned 管理与交易、开放第三方兼容装备、两种挂牌衣柜状态和可选 Player DLC。角色 06 保留历史准入原型和账本复验，现行 H5 目录的 17 条角色起点使用开放直发。已有原站链接可由发布记录追溯。

- 本轮回环预览入口 [角色目录](http://127.0.0.1:8931/journeys/index.html) · [生态与跨角色入口](http://127.0.0.1:8931/journeys/ecosystem/index.html)。
- 固定验收输入可在仓库根目录执行 `npm ci`、`npm run build`、`npm test`。验收优先使用冻结归档，在独立目录启动仅回环 HTTP 服务。执行 `PREVIEW_URL=http://127.0.0.1:8931/ JOURNEY_QA_OUTPUT=outputs/independent-v2 node qa/journey-integrated.mjs 02-uploader 03-maker 05-item-author 18-soul-seller C03`。不带角色参数可全跑。脚本各分支使用干净账本，C03 单独加载历史夹具。入口和生态索引分别用 qa/journey-entry.mjs、qa/ecosystem-entry.mjs。

| 行与入口 | 钱包与对象 | 同账本验证 |
| --- | --- | --- |
| J02.01 / R03 | OC Owner，上传结果 `SOUL-00102`，本地对齐 PNG | Owned → Manage → 永久开启 → Amber → 刷新读回。同一封面，生成私有来源 `MAKER-00104`。 [实拍](screens/02-uploader-outcome.png) |
| J04.01 / R05 | Market Buyer → OC Owner，`PRODUCT-00102` → `ITEM-00104` → `SOUL-DEMO-TINY` | 外部作者对 V1 Gear 发布、发行，切收件钱包去 Components，在 Gear 实装，控制权仍属作者。 [回执](screens/05-item-author-issued.jpg) · [装备](screens/05-item-author-equipped.jpg) |
| C01.01 / R04 / J07 | OC Owner → Market Buyer，`SOUL-DEMO-TINY`，`PACK-ARCHIVE`、`PASS-00102`、`ITEM-BODY-B` | 买入、附加、实穿。挂牌回执 `REQ-00109` 卸下可拆槽，定义留到成交。买方成交 `REQ-00110` 后清除旧附加及私有搭配，读取同 ID 的 V1 与永久衣柜，刷新后穿 Phantom Scope B。卖方保留钱包 Pass 和 Item，提取 13.37 demo USDC。 [卖方实际装备](screens/C01-pack-applied-seller.jpg) · [买方换装](screens/C01-buyer-reopened-and-equipped.jpg) |
| C02.01 / R06 | Maker Creator → OC Owner，旧 `SOUL-DEMO-TINY` V1，新 `SOUL-00104` V2。V1 `PACK-ARCHIVE`，V2 `PACK-00106`。V1 Item `ITEM-00110`，V2 Item `ITEM-00114` | V2 授权和 Complete 后，两版候选组件均由第三方发布及发行。旧衣柜仅列 V1 Pack，禁选 V2 Item，实际穿 V1 Item 后刷新可读。 [V2 回执](screens/03-maker-oc-owner-v2-complete-390.png) · [V1 衣柜](screens/C02-v1-soul-equipped-after-v2.jpg) |
| C03.01 / R07 | 旧 `PRODUCT-00102`、`ITEM-00105`、`SOUL-DEMO-TINY`、撤销回执 `REQ-00108`。新买家获取同 Item，在实际创建的 V1 `SOUL-00111` 上复验 | 旧装保留，卸下成功，槽对同 Item 禁新装，原控制者不能新发。成交 `REQ-00113` 后实例归买方，兼容 V1 Gear 仍明确显示撤销理由。 [原账本](c03-legacy-fixture.json) · [历史已装](screens/C03-old-equipment-preserved.jpg) · [卸下](screens/C03-removed-and-reinstall-blocked.jpg) · [发行拦截](screens/C03-revoked-issuance-blocked.jpg) · [新买方](screens/C03-compatible-new-holder-still-blocked.jpg) |

各场景 ID 由自己的演示账本产生。C03 夹具由角色 06 的旧版浏览器步骤在 `05c0cea` 重放生成，保留同一资产、审批、撤销、已装记录和精确基线 app.js 指纹。因两个测试 HTTP 地址的本地文件库各自隔离，夹具把本次上传的 Teal PNG 引用指向候选随包提供的同一 PNG。二审可从夹具复验，也可在旧冻结包从头生成同类型对象并带入候选。

### 规则与回归

- **C03 历史撤销。** `ffcd748` 实测保留了旧标记，却移除了放置判定与发行判定，导致旧 Revoked 能再次装备和发行。本候选保留已明确撤销的历史 H5 记录。新直发的兼容 Product 正常发行，旧 Revoked 可保留现有装配、退出、持有与转售。确认时也校验旧待办的发行。退役审批的签后未知如何提供历史查询，仍待 06/验收核准。 [角色 06 改前实跑](https://github.com/redefine-digital-labs/soulidity-h5/blob/17e7ff9e5bb6056adc127a081e8aaea4898116be/docs/role-runs/06-reviewer/ecosystem-v2/evidence/browser-results.json)
- **Base 和 External 暂停。** H5 已发 Base 装备仍可取用，暂停与归档阻止该 Product 新发，文案已对齐。External 暂停时阻止发行及新装，当前装备和卸下仍可用。目标部署的资格、状态和原生 v8 发行/准入边界归 05/06/17 以 ABI、Cap 与 Registry 读回。
- **C01 销售提示。** 卖方确认说明挂牌卸下、独立 Item 和 Pass 留钱包、当期附加保留到成交。买方确认说明会保留原成图、来源及永久衣柜，成交清旧附加。生产谱系、缓存、旧付费延续和退款仍由交易及内容主责确认。
- **J18 与 Q、X 旅程。** 目录收录社区与外部角色的分步操作、结果、恢复和现有入口。除 Q17 H5 私人书签及明确挂接的 H5 入口，渠道/社区实写、桌面、SDK、引擎与游戏能力按候选、设计或导览显示。下一步依赖精确部署和实际客户端权限、回执和退出证据，接角色 12、15、发布及各外部实现。Physical 接角色 17、发布。
- **角色输入。** 02、05、06、17、18 的本轮交接已纳入优先夹具和回归。03、07、09 的远端分支没有本轮独立 handoff，仍引用准确历史提交对应的角色报告。其他任务的最新 Git 证据见 intake。共享 Drive 仅供本轮读取。

### 冻结首轮证据

冻结源提交为 `7ff640852ada1efd62ec36f37b5b1da9411e75ae`。归档位于本工作树的 `outputs/ecosystem-v2-7ff640852ada1efd62ec36f37b5b1da9411e75ae/preview.tar.gz`，解包服务使用 8931。归档含 350 个文件，目录清单 307 项，7 个入口和构建指纹已通过 HTTP 读回。该文件与夹具的 SHA-256 见 [freeze.json](freeze.json)。

首轮 19 个模型测试通过，浏览器复跑 17 条角色主线和 C03 历史账本，目录另核 126 步、14 条交接跳转和 46 个唯一 H5 链接。生态目录 61 条情境已通过加载、关键搜索、深链、实拍与三档宽度检查。Q17 书签实走保存、刷新、换钱包隔离、移除。 [业务结果](round-1/product.json) · [角色目录](round-1/entry.json) · [生态目录](round-1/ecosystem.json) · [390 实拍](round-1/ecosystem-390.png) · [模型测试](round-1/model.tap)

独立二审使用同一归档 SHA 和固定源提交，在新的浏览器账本独立执行，按 53 项清单登记通过、失败与缺少实现的范围。集成首轮证据保留，独立任务返回前维持待验收。

### 冻结二审与 C01 补验

验收分支 `ae70f47` 的独立 Chrome 复验与 `1d9ce57` 的交接，确认 350 个文件和 7 个指纹与同一冻结归档匹配。17 条可执行主线及 C03 通过。角色 11 的独立复验首次缺少输入文件，补齐原提交的 fixtures 后在同一归档上通过。 [独立复验](https://github.com/redefine-digital-labs/soulidity-h5/blob/1d9ce573d98f506dd13ebe7c82c8eb4f0a009e69/docs/role-runs/journey-entry/ecosystem-v2/handoff.md#7ff6408-冻结-h5-第二轮结果)

C01 的「只购未附加」及「附加未穿戴」随后在同一归档上各用新账本补跑。只购场景的挂牌前、挂牌后均无附加。附加未穿戴的场景在挂牌时保留附加、成交清除。两场景中卖家均保留原 Pass 与独立 Item，买家均从 Owned 进入同一个 Soul 并实际穿戴兼容样式。补验命令为 `C01_PACK_STATE=purchased` 或 `C01_PACK_STATE=attached`，仅扩展测试脚本。 [只购](round-1/C01-purchased.json) · [附加未穿戴](round-1/C01-attached.json)

入口任务随后分别用独立 Chrome 账本复跑上述两种状态，C01 的三种状态均通过同一冻结 H5 的独立二审。验收任务已回填 C01。 [独立补验及实拍](https://github.com/redefine-digital-labs/soulidity-h5/blob/516f112b1f27deca32bcc2e241e2113d7ea8250e/docs/role-runs/journey-entry/ecosystem-v2/evidence/frozen-7ff6408/c01/README.md)

仍需接续自上传私有来源允许第三方发行兼容实例的规则与夹具、旧审批未知回执、撤销后的旧搭配应用、Physical、外部客户端和生产谱系。J02 的私有来源由 H5 衣柜设置创建，当前第三方 Item Studio 使用已发布 Maker 版本。由 02/05/07/发布提供实际可共用的来源、Release、Part 和权限策略后，才能补齐合并旅程。
