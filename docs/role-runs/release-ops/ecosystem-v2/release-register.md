# 发布版本、门禁与对账台账

此台账服务于本轮角色原型集成。以冻结组合为验收单位，源码、真实钱包、候选构建与生产读回各有自己的凭据。首发体验范围采用原 J24 复跑执行单，正式生产放行由原审批人与实际执行者签收。

| 层次 | 固定的版本、对象或证据 | 目前结论及放行缺口 |
| --- | --- | --- |
| 角色管理 | `codex/ecosystem-role-atlas` · `0b3cfce9846f7b82834777f15490f33134bb15ab`；远端 `8c3f18190622fa3b1dc1b44128199d9f83f0e7a1` 增加第二版启动记录 | 主编号和分工基线。启动回读只证明工作已分派。 |
| 历史 H5 | 产品 `05c0cea16454531ff5a633e914e33830e9aaf287`；发布记录 `cc5cf99f71f1ae359f617a3e1f972f538744a93d`；私有 Sites 第 3 版 | 旧构建有 18 条角色和独立审计记录。原型视觉及历史截图可作参考，本轮设计、集成和生产需要自己的回执。[精确发布记录](../../publication-05c0cea.json) |
| 历史独立私有 H5 | `e272e25c77d5982c87e3b03c18e0b6afb172f670`，独立部署 `appgdep_6af2333946308191a3a858db4f920908`，原部署与此部署各有回执 | 799 个服务文件已逐一核对。发布时仅所有者可见。18 条角色、15 处产品交接的独立业务审计保留。 [私有发布历史](historical-e272e25-readback.json) |
| 发布角色原型 | `codex/role-release-ops` · 本文件所在提交；`docs/role-runs/release-ops/ecosystem-v2/index.html`；主题依赖 `dist/theme.css` | 本地原型自审、截图及 hash 见 [audit-round-1.json](audit-round-1.json)。 |
| H5 本轮集成与独立验收 | 产品 `fa692e894aa3e8ac562912f68478d678920de0a7`，首轮 `7acdf1668967932bc88de1d7343e464dc5f74af4`，独立二轮 `5945b4538034ec433ba64531729498d98b11fa52` | 同一模拟 H5 冻结包中，双钱包购买、交割、穿戴及 C03 业务通过。Pack 市场及购后样式提示冲突，待修正并复验。旧模型 H5 禁止在新版账本上可写回退。 [冻结交付](pack-freeze-fa692e8.json) · [放行与回退判定](pack-release-review.md) |
| H5 文案修正候选 | `fbdcff801efcc8541b2920d18d9de96fb2621c83`，冻结包 SHA-256 `c80ad439d646033bcd89a1625e3845216fc608f7e5c4cd6161402455d5ebc095` | 18 项业务、20 项模型检查和交割三态通过。已逐字节重建，手机市场首屏标签待修。 [冻结交付](pack-copy-candidate-fbdcff8.json) · [回退及对账](pack-copy-rollback-fbdcff8.json) |
| H5 橱窗候选 | `9b91ed4d299f472ee5dd73096046b599fa4b1bd4`，冻结包 SHA-256 `75bc8709c1b6fa58aa5f74f537915b941f70cbfe94f868064143f5edc55f3369` | 两轮 18 项同包通过。320 与 390 px 市场标签完整，购后样式文案待补。合并两项修正的隔离构建已验证，最终归档及放行待验收。 [阶段对照](pack-showcase-comparison-2026-11-17.json) |
| H5 Pack 与橱窗统一候选 | `0d5e420d8bfe4ea8b9a0705c27c4e17405c82a69`，冻结包 SHA-256 `b298745cc805b0495e6c9249b9d5573de4311987faef015f7676801fd0a051ab` | 集成 `ffe1b27` 与独立验收 `c1a0ab2` 各通过 18 项业务、20 项模型和 320、390 px 手机回归。原付款、交易及 13.37 demo USDC 已对账。演示放行证据齐备，回退目标 `9b91ed4`。 [冻结交付与签收](pack-showcase-candidate-0d5e420.json) · [回退对账](pack-showcase-rollback-0d5e420.json) |
| 官网 J24 历史正路径 | Sui mainnet chain `35834a8a`，ed4/v8 release `89e782848b918038e4056d017bc4b1a7e4017c8e49f35a563926e86ee4410f61`，callable/type origin `0x5c931c4db6e00bbf8e979a2e5dd86894146e71a6882338700f513d3e60b2027e`；历史 mint `DW2gsT4PcpNo9bqDf4ZS823fA9t3YGiQVr1gf7iZei1S`，checkpoint `342942754` | 旧官网真钱包创建、原交易恢复、同 ID 与双原文冷开有证。当前候选重跑另记。 |
| 11-09 官网 P1 只读与当时回退 | `dpl_4JFFQmzS2xemXRGwPpgA7brVWbMp`，入口 SHA-256 `01c2e27a1bbaebdc0140060ee7db91bde1d2469cad9bd49f74564b419dbdfabb`；回退 `dpl_D5zmkehvJajbQURbbPNX6RGxf629`，入口 `9102f46c0fa6b7ac9af89855f64652479d16acaffb0f589833f44436b8787b2a` | 官网原 Soul 可只读打开。P1 正式 Gate 和写入、命名保存、冷重开待验。这对部署保留为历史对照。当前首选回退目标见下行。 |
| 11-10 官网发布与指定回退 | 正式 `dpl_HDf7bk4wFT42ENC9cqkryWJ3mUow`，指定回退 `dpl_6vyZnCpk52eYmJ3W1uXDDvChaa37`。11-17 从正式域名、当前不可变域名和回退域名读取版本与路由。 | 三处入口、Create Gas、Create Success、My Souls 的脚本与各自发布回执指纹相符。权限、未决请求续接、真实资金和切换须单验。[回退读回](rollback-readback-2026-11-17.json) |
| J24 本轮原操作 | 本地 `J24-R1-READINESS.json` · `2b14540e65c2d6c067eeefa8bf07a6437441bb3bf5f41f05cd36dfdae4285332`；浏览器恢复及链上查询见下表 | 11-17 工程在 epoch 1314 核原包已过有效期 1307。gRPC 从执行 checkpoint `346097295` 后查询原摘要未见交易，GraphQL 独立查无回执。原操作仍待官网连接原钱包和退役，新的无签名包、CERTIFY_MINT、同 ID 与两份原文冷重开待工程接续并提供审批单。 |
| Animacraft Pack 与 Commerce | Wardrobe QA 免费 Pack 清单认证 checkpoint `343398597`，双聚合器及路径哈希一致。Commerce 配对 CI `42551963001` | 已认证清单仍需 Pack 发布/ACTIVE 及使用回执。双钱包真实 0/4，成交交付、分账和提款均按原场景验。 |
| 拆包 Custody v2 | 主网终态 `3b55Qkwk8sbgAtXX3Qo9JSRwDMLPUjQGBTh8sGaLK94h` @ `343397111`；callable `0x21585f4d679e4a75192e76ad8584109331a8bcaaa711710917adb5883cf9d3c4` v2；原类型 `0x08094b4b28af68646831c2c4bb969d558865c59a483bd23ccc67aa7f88c74a0e` | 只证明该 Custody 升级。Application 与 Equipment 分别验 linkage、Registry/配置及同原对象业务效果。 |

受限回执由原任务保管。版本索引只记可复核的文件名与指纹。

| 证据文件 | SHA-256 | 用途 |
| --- | --- | --- |
| `j24-journey-root-20261107-v81/checkpoint.json` | `bb122956218a7586b8e7abdb95bcf3ee4c0ac401e0d18f2e2ded2db7e634a628` | 工程汇总，正式整体验收仍 false |
| `p1-formal-wardrobe-release-handoff.json` | `5987bd3d52eefbae201e25cc7d5a30d5661208c8d840c341706006156535f03e` | P1 只读、回退、实际 Gate 缺口 |
| `custody-v2-journey-mainnet-receipt.json` | `20cc196d4bcb77128a033ac823bb72a94828b450aca48e4db24db9fd86657f11` | 原升级终态和下游边界 |
| `r1-current-website-recovery-evidence.json` | `959189b4b54babf65c0be0093d80eabdc1de2d49e3a402983ab4f63e5a6697b1` | 官网本轮原操作状态，避免误判拒签或重发 |
| `r1-expiry-graph-final.json` | `06b7bf44797c266a0ba7ec8358cd809a91d11bb888b89115f352e120b0845aeb` | 原摘要只读查询时点、checkpoint 与 epoch |
| `r1-expired-mainnet-20261117.json` | `14655b9a8343792b996e682b0bca580f29d96eb9220ecf89bd25f630d6a62111` | 原 REGISTER 过期、两端查无原回执及官网钱包会话阻塞 |

11-17 重开后的制品和两轮证据见 [Pack 发布审查](pack-release-review.md)。历史 H5 `7ff6408` 两轮和新版 `fa692e8` 两轮按各自归档核对。正式官网 P1 写入、搭配保存与冷重开由 Soulidity 用户旅程工程核实。

## 新冻结候选需要的字段

| 检查 | 负责与签收 | 回填到原发布卡的证据 |
| --- | --- | --- |
| G1 候选身份 | HARBOR + 各产品 Owner | 每项角色分支和完整 SHA、实际 diff、集成 SHA/tree、lock、工具链、build 命令、制品与配置 hash、不可变入口、网络/genesis、callable/type origin 和各对象/版本。 |
| G2 业务闭环 | IRIS + 实际独立验收者 | 首发 V1 范围及原 J 编号，实际按钮、环境、起讫对象、原摘要、检查点、前后归属、费用及冷开。原 J24 换装与工程 J24 Create 单独标记。 |
| G3 权利与资金 | 具资格的独立验收者 + 实际收款与提款角色 | 正/错钱包、控制权前后、scope 与锁、实际币种金额、分账/提现/退出。Cap 和资金权限人、操作人分别列。 |
| G4 内容与存储 | LUQI + 合法钱包和服务 Owner | 原 Blob、certified/end epoch、大小、原/密文 hash、实际权限、双读回、Seal 策略/AAD/会话、续期责任与成本。 |
| G5 原操作恢复 | 主工程 + 验收 | 未签/拒签、未知、确认失败、成功待索引、刷新/跨设备、过期窗口覆盖和原交易终态。已付成本与待补投影分别记。 |
| G6 组合兼容 | CIPHER、FLUX + 消费方 | 实际 package linkage、旧 ABI、新旧状态、适用 Gate0/B0/CASE19/CASE25、退场。候选和线上使用相同 pin 才能复用对应证据。 |
| G7 运维与放量 | HARBOR/ECHO + 原批准人 | 当班人、告警触达、排他钱包窗口、影响面、放量/停写、原回退制品、当前链兼容、退出复验、实际批准与发布/切换回执。 |

两轮都绑定同一个冻结集成候选，角色独立原型自审可提前做。集成候选首轮由集成者确认组装与回归，第二轮由独立任务从冻结入口复跑，不复用历史判断。版本、配置、对象、权限或费率变动时重新验受影响门禁。G1–G7 是产品放行门禁，G01–G13 是角色树编号。

## 止写、回退和对账

1. 错资产、越权、重复扣费、报价不符、账差或制品漂移时冻结新增操作提案。值守保全意图、摘要、阶段、配置、已付 Blob、实际币种与受影响范围。前端止写、链 Gate 和公告分别审批。
2. 把原交易分为未广播、未知、确认失败、确认成功。未知先查原摘要和覆盖窗口，确认成功只补读回与对账。对账逐币种核原报价、买方实扣、收款人各自入账、余额变化及 gas/存储支出。成功待索引单列。
3. 前端或 SDK 回退前核原部署 ID 和 hash、当前链状态/ABI、旧签名或已付款请求恢复与退出。若兼容并获批，切换后复查正式域名、原请求与用户合法撤单、取物和提款。链上变更按实际可用的向前修复或合法退出。
4. 退场保留原对象、历史凭证、合法可取原件、支持入口、续期责任和待核余额。更换服务时重新证明授权与兼容。无法提供的出口列缺口和责任人。


## 11-17 回退门禁与检查结果

匿名读回验证了两份官网制品可达与字节身份。官网当前入口 `index-CBtk3R9Y.js`，回退入口 `index-CzeQZB6I.js`，对应各自部署。另从 Git 重新计算 `05c0cea` 与 `e272e25` 两个历史 H5 的 app 和 theme 共四项指纹并匹配。11 月 10 日官网源归档也匹配检查点。历史 H5 无本轮放行状态。 [机器回执](rollback-readback-2026-11-17.json)

| 场景 | 执行和验收条件 | 当前状态 |
| --- | --- | --- |
| 回退制品可达与身份 | 对照发布/回退部署 ID 和不可变地址。读取正式及两个不可变地址的入口与路由脚本，检查 SHA 和路径。 | 已在 11-17 匿名读回。下一窗切换前重复核对。 |
| 原操作兼容与止写 | 用隔离的测试夹具分别复现未签、未知、成功待索引。新旧端要能按同一原摘要继续查证。核网络、callable、type origin、Gate、钱包和费用。能力不足时指定合法只读或退出路径。 | 现有证据仅有原受控与匿名读回。真实钱包、当前合约状态及业务回归待主工程/独立验收。 |
| 可逆切换和不可逆链状态 | HARBOR 在已批准的环境演练前端/SDK 切换，回读域名与目标 hash。分别查链上原交易、同一对象、旧账与授权。回退端若缺合法退出或读回，走 G11.03 的只读止写或向前修复。 | `7ff6408` 已在 H5 模型复现新版数据不兼容，禁止可写回退。正式官网切换审批、当前部署业务兼容和合法退出待核。 [回退演练](pack-rollback-fa692e8.json) |
| J17 / J19 合格放行 | 真正可消耗/签收分别验证原序列、原订单、回执、收款和退出。交易回滚方案验证账差、合法提款及旧权限。 | 两钱包候选、服务条款/接口及真实收据待 17、18 和各服务 Owner。 [覆盖与子编号](coverage.md#2026-11-17-验收清单逐项映射) |
