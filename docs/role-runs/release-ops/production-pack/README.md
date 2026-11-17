# 正式 Pack 发布接续

2026-11-17 莫斯科时间约 20:09–20:29。本轮正式发布准备已完成现网与通道预检。配套前端、SDK 和合约正在各原责任任务实施，尚未收到可冻结的新候选，未切域名，未进行主网签名或提交。[范围与放行条件](SPEC.md) · [机器状态、来源与文件指纹](release-state.json)

## 实查结果

| 检查 | 本轮结果 |
| --- | --- |
| 正式官网 | `dpl_HDf7bk4wFT42ENC9cqkryWJ3mUow`，READY。正式域名 13 条路由及各路由资产全部匹配 11-10 冻结，入口 `index-CBtk3R9Y.js` / `d72e2baaa12d01872694c12e69d1ec7c5ec936d99008bc57419109ba3c87ade0`。当前不可变域名另行读回同一入口及 13 份路由资产。[官网指纹](official-assets-live.json) · [不可变部署指纹](immutable-current-browser-assets.json) |
| 回退 | 前驱 `dpl_6vyZnCpk52eYmJ3W1uXDDvChaa37` READY。其不可变域名 13 条路由返回原入口 `index-CzeQZB6I.js` / `a0be0856045e4e7abd8c1341678ef33170e0ef4abef1ce1e9b9d97f6309645a0`。这是可达及身份验证，本轮无生产 alias 回退操作。新候选切换后首选回到切换前的 `dpl_HDf7…`，旧前驱单独保留。[回退指纹](predecessor-browser-assets.json) |
| 基础界面 | 正式与前驱分别 18/18 个 1440/390 像素检查通过，覆盖首页、市场、Create、Import、Personal Join、Collection、My Souls、Resources、Community。均为隔离 Chromium 匿名检查。钱包登录后的资产加载、交易及动态索引尚需候选复验。[官网界面](baseline-current-browser.json) · [前驱界面](baseline-rollback-browser.json) |
| 发布通道 | 现有 Vercel CLI 会话在 `soulidity-ai` 团队为 OWNER。项目 `prj_TkRy8sVX44TBPB71sDfN03vF1A7S`，项目名 clawnews，root `web`，Vite，Node 22.x，构建 `npm run build:vercel`，输出 `dist-spa`。两份部署都归属此项目。[只读权限与配置](vercel-project-live.json) |
| 主网 Pack 能力 | 官方 GraphQL，checkpoint `346281400`，epoch `1314`。current Runtime `0x3756…102ca` 和 P1 Runtime `0x3c2d…83710` 均 v1。两份 `PackPassV8` 均有 holder、无 Soul/State 字段。`purchase_pack_pass_v8` 九参数不接收 Soul/State，真实的新规则需要配套合约实现。[精确 ABI 与字段](pack-pass-live.json) · [原查询](pack-pass-live-query.json) |
| 当前写配置 | 现网归档的两套 Native 配置中 `equipmentWritesEnabled=false`、`marketWritesEnabled=false`。P1 scoped 配置没有 `privateLoadouts`。官网整份入口字节与冻结一致，配置源 SHA 及包标识见机器状态。 |

独立验收提供的历史 P1 `create_equipment_v8` 严格模拟也已核指纹。精确 checkpoint `346280332`，未签名交易 SHA `159f59ba57da4428df8580a9d732dafa020a03583cdaf09f3ed0be52c665c9c4`，Gas 预算 50,000,000 MIST，模拟净 Gas 为 100,000 + 18,452,800 − 6,337,766 = **12,215,034 MIST**。该结果只证明旧 P1 装备创建可模拟成功。新 Pack、交割及升级费用按实际候选和真实对象重新组装，不沿用演示金额或此预算。原始证据路径与 SHA 记录在 [机器状态](release-state.json)。

后续独立只读核到 checkpoint `346285091`，A 有 2.046103396 SUI、原生 USDC 余额 0，reference Gas price 为 100 MIST。已准确找到与 P1 及当前 Runtime 对应的 UpgradeCap，所列五个特定 Cap 均 policy 0；这证明当时的链上权属，具体升级交易仍需持有人审核。钱包 Cap 分页尚未穷尽，不据此推断其他 Cap 不存在。[所选样例与精确 Cap](release-authority-selected.json)

原 Soul 的准确谱系是 monolith `0x5e3e…09bb9`、Core `0xe1e6…645b5f`、Runtime `0x3c2d…83710`、Output `0x4a10…b80d7`。另一组 `3756/b59/5c931` 不可代替所选 Soul 组装。独立读回 checkpoint `346287418` 还闭合了实际托管链：Soul → 动态字段 `0x1576…472a9` → 根 Kiosk `0x8ccc…e92` → A；根 Kiosk 与 State 的 current_kiosk_id 一致，中间字段的 name/value 均为同一 Soul。[父链原始证据](p1-kiosk-chain-live.json)

## 候选与接续

唯一正式前端整合目录为 `/Users/naoernue/Documents/ChatGPT/soulidity minimac/local-refactor/user-journey-delivery-20261017/j24-pack-production-20261117/source`，分支 `codex/pack-wardrobe-production-20261117`，来源基线 `e8afd0a`。本轮观察 CHECKPOINT 为 `IMPLEMENTING`。正式工程独占此目录，配套责任线在各自隔离分支提供 SDK/Move 增量。[已验 H5 到正式工程映射](https://github.com/redefine-digital-labs/soulidity-h5/blob/a3e060fd5873f7db1f61827d3ab43a4a6bbe9baf/docs/role-runs/integration/ecosystem-v2/production-0d5e420/README.md)

正式工程已提交 `0b9b5a888317051c46de628f5088141176230ec6`，报告 158 项回归及 web 类型检查通过，生产构建、Commerce funding、新托管 reader 和橱窗仍在整合。此提交只作可审阅增量，等待最终 HANDOFF 再 stage。Pack 线已提交 `a27e9aca44b423013f2b3050f8b3eccd7cee964a`，Runtime 后续仍在对齐；不以此代替整组冻结、主网升级或业务验收。

后续收到 Pack／衣柜联合冻结 `feb7b614792ad6990d2147aad47575b856067a9e`，接续整合应使用此 HEAD，保留前述提交作为历史。责任线报告完整检查 4593 通过/0 失败/10 跳过、Native VM 202/202、Runtime VM 251/251 和 36 场景界面矩阵。发布线已从该 Git 提交核 Runtime/SDK SHA，并校验两份 VM 原日志指纹、39 个实际配套 Native 快照文件及其清单哈希；当前共同合约候选的同范围文件一致。[冻结独立读回](pack-feb7-freeze-readback.json) · [责任线验证单](pack-feb7-verification.json)。这些是本地证据，尚无本轮新主网业务回执，官网整合构建和其最终 HANDOFF 仍待交接。

后继 `75ad075643e5857b90980374bebdef04f30f3c26` 增加受保护 SoulPack 的 Release 批准入口，Runtime/SDK 生产散列不变，准确 23 参数见 [ABI](pack-seal-75ad-abi.json)。最终 Release 还须串行保留衣柜/Receiving 读取入口，并做真实部署后的受保护解密和换手验收。管理线另提供四个原 Blob 的两 aggregator / 八次 HTTP200、原字节哈希匹配证据；这证明公开素材仍可读取，不能代替受保护解密或真钱包冷开。[原素材读回](original-four-blobs-management-readback.json)

第一阶段 Runtime 的最新待签审核稿已具体化：严格模拟净 Gas `0.779562963 SUI`、硬预算 `0.9 SUI`。发布线独立核实际 17 个编译输入、编译器、fresh compile 产物与未签名 BCS 三命令；新报文 SHA `0f1c05eeaeeb32f2dd38481995519986f3bb1f4d572f4794b638f091a66eeaa4`。它替代更早 `1.5 SUI` 草稿，仍等合约最终交接与持有人确认，未签名提交。[逐项审核稿](runtime-upgrade-approval.md)

合约最终交接随后冻结为 `0a26128dd4432e7cd334bd88829dd2cb007cc971`，候选树干净。上层 VM 202/202、Runtime 254/254、运行器/Seal 专项 28/28；Native 旧 ABI 的 14 modules / 412 functions / 127 layouts 对比无错误，Release 编译退出 0（自身无 unit cases）。0.9 SUI 报文随该交接固定。管理线也冻结 `a4e7b45957d2bc441ee41f33ec58830c81cc3aea`，patch SHA `af41f960b6312ca614faf084227eef6c8e526c8fbd4f484089153c7ed07bc57e`，2184 项定向检查通过。官网最终整合构建和完整回归仍待；不能据两个局部冻结登记生产验收完成。[合约交接副本](contract-0a26128-handoff.json) · [管理线交接副本](management-a4e7b45-handoff.json)

用户最新要求已发给「Soulidity 合约拆包与发布验证长期工程」和「Soulidity 用户旅程工程」，分别负责合约准备与唯一官网候选联调。Create／原交易恢复／两份原文冷重开，与历史 P1 同 Soul 换装保存冷重开分开记证，详见 [首轮执行单](first-round-execution.md)。P1 本轮仍缺配套正式部署的真钱包冷重开验收。

合约线另报告具体升级兼容问题：历史 Soul 的 `grant::issue` 为六参数，官网源码对应入口增加 ProtocolGate 后为七参数，不能直接作为该谱系的兼容升级。合约线已将增量移植到保留旧 ABI 的 11-09 P1 基线，本发布线读到候选 `grant::issue` 已恢复六参数；修正后的完整 VM、升级预检和最终封存仍待交接。最终 Native 产物只采用该精确合约候选。

新 Runtime 的开写前置条件还包括显式迁移现有 PackRegistry，不能等首次新付费发行顺带迁移。本发布线在 checkpoint `346291437` 重新读到 P1 Registry 仍为 schema 8 / revision 1，Maker owner、MakerAdminCap 和 PackAdmissionAuthority 均对应 A，五个实际对象的身份与关联已核对。未签名迁移规格及读回条件见 [Registry 迁移](registry-migration.md)；先取得迁移真实成功回执并读到 schema 9，再开放相关写入。

收到 CHECKPOINT / HANDOFF 后，发布线依 [SPEC](SPEC.md) 固定源归档、配置和整组包图，核存量对象兼容与明确迁移、独立回归及准确模拟，沿既有通道先建候选并读回不可变域名。主网升级、注册及 Gate 激活须取得持有人对精确交易的确认和实际回执，随后才开放依赖这些能力的正式写入口。原现网旧制品若不兼容新对象或请求，先冻结并验证同一新 SDK/reader 配套闭写的回退制品。公开橱窗若能独立放行，同样需真实权限、owner epoch 变化关闭及无副作用试穿的测试与制品证据。

独立验收已建立 P00–P19 矩阵和逐笔执行单。用户后续明确登记 A 为 `0xadea1910ac0e738dc020247bc5408b57b15f3701026a96098b716a35c3a6c52f`，并同意使用历史 Soul `0x4faab55b4c56fb59a384b5cb52c6a0fa838eaa03f3570ecb0f26252ffa54ee59`。B 的完整地址仍待候选就绪后补充。用户要求先等相邻实施依赖齐备，再开展独立验收。A 和 Soul 无需重问，具体有价交易仍需逐笔审核。本轮买 Pack、挂牌、同一 Soul 交割及撤销的新规则真钱包结果仍待验。

## 复跑与现场边界

`verify-deployment.mjs` 用匿名 curl GET 对照预期制品，成功退出才算全部匹配。`read-browser-fingerprints.mjs` 在隔离 Chromium 中使用 `credentials:omit` 执行同样的 GET，用于本机 TLS 传输不稳定时读回。例：

```sh
node verify-deployment.mjs www.soulidity.ai current-expected.json official-readback.json
node read-browser-fingerprints.mjs clawnews-r2xdwzvfq-soulidity-ai.vercel.app current-expected.json immutable-readback.json
node read-browser-fingerprints.mjs clawnews-1wbxo29cv-soulidity-ai.vercel.app predecessor-expected.json predecessor-readback.json
```

本机直接 gRPC 及部分 curl TLS 曾超时，相关日志保留在本任务 `outputs/pack-production-2026-11-17`；官方 GraphQL、Vercel 既有会话和隔离 Chromium 已完成所列成功读回。旧前驱首页没有新官网新增的六个旅程入口，初次套用新版首页断言失败后按前驱实际范围修正，18 项均通过。集成侧 Chrome 157 的市场超时与 My Souls Loading 是另一环境观察，候选须保留原场景复验；本表中的匿名成功不能替代登录后的完整验收。
