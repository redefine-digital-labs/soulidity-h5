# 首轮真钱包体验执行单

2026-11-17。**准备中，待配套候选和逐笔模拟，尚不具备签名条件。** 用户指定合约项目核实准备，由「Soulidity 用户旅程工程」牵头唯一官网候选联调。主网签名和提交等用户确认。

## 钱包、版本与责任

| 项目 | 当前记录 |
| --- | --- |
| 钱包 A | `0xadea1910ac0e738dc020247bc5408b57b15f3701026a96098b716a35c3a6c52f`，用户已确认，不重复询问。 |
| 钱包 B | 待配套候选就绪后集中补齐完整公开地址；第一条自持旅程先准备 A 的交易。 |
| 当前官网 / 回退 | `www.soulidity.ai` 当前 `dpl_HDf7bk4wFT42ENC9cqkryWJ3mUow`；候选切换前以此为首选回退。更早 `dpl_6vyZnCpk52eYmJ3W1uXDDvChaa37` 单列。新 schema 产生前须验证新 reader 的闭写可读回退制品。 |
| 官网联调负责人 | 「Soulidity 用户旅程工程」`01a148ad-a1f7-7c90-972e-73f22405bb81`；当前增量 `0b9b5a888317051c46de628f5088141176230ec6`，待最终 HANDOFF。 |
| 合约准备负责人 | 「Soulidity 合约拆包与发布验证长期工程」`01a1b4f4-0471-76d1-b68a-cfe68f5b69e5`；核包图、type origins、ABI、权限、升级兼容与未签名模拟。 |
| 发布负责人 | 「发布｜首发门禁、运维与对账」`01a1c0dc-6642-7c71-899c-2b12c919a245`；核构建、部署与回退。 |
| 独立验收 | 「验收｜角色目录、覆盖与独立复验」`01a1c121-d3ac-71a1-9bc6-8015e3a4ea39`；依用户要求待前置依赖完成再启动。具名操作人、验收人、签收时间现场登记。 |
| 签名审批 | 用户/钱包持有人按精确 payload、币种、金额、收款对象及硬预算确认；工程负责人不能代替持有人批准。 |

## 两条记录与操作顺序

J1 创建将产生一个新 Soul ID，须从原成功交易 effects 提取，此后各步始终使用这个新 ID。不能预填历史 P1 Soul ID，也不能互相代替验收。

| 步骤 | 操作与验收 |
| --- | --- |
| 0 | 冻结前端/SDK/Move commits、产物/config SHA、精确包图和对象修订。托管候选匹配实际 ABI；错谱系、未部署依赖、未知费用保持待准备。 |
| J1-1 Create | A 上传两份原文，固定 Character/Memory 来源、bytes、SHA-256、权限及存储引用；逐项审阅真实费用、未签名交易和取消结果。私有原文不写公开日志。 |
| J1-2 原交易恢复 | 持有人确认后执行。遇未知结果，保留并查询原摘要，不为补证重签。成功 effects 中提取唯一 Soul/State ID；失败/未知保留原状态。 |
| J1-3 My Souls 与冷开 | 从 My Souls 打开同一成功 Soul；关闭页面/客户端后新会话重开。Character 和 Memory 分别读回原文字节，bytes/SHA 与原件一致。只见摘要或预览不通过。 |
| P1-1 原 Soul | 使用已确认历史 Soul `0x4faab55b4c56fb59a384b5cb52c6a0fa838eaa03f3570ecb0f26252ffa54ee59`、State `0xe0c48e62bead5e9f5bd4032a3350ab9421bfc579ec6d29247cc00d70da4addb6`。根 Kiosk 为 `0x8ccce3a01f91385b7578d0fa5899b0b6cfe36ed3cb1e58324f57c09fd7834e92`；中间动态字段不得代作 Kiosk 输入。 |
| P1-2 正式换装保存 | 核 loadout/Item/槽位与归属；必要托管迁移单列。原 Base 仍锁原 Player，须先由 A 解除并实际读回；准确状态见 [原对象预检](original-item-and-baseline-review.md)。确认真实交易后正式换装并保存具名搭配，记录原摘要、修订和持久化来源。历史已付请求沿原摘要恢复。 |
| P1-3 同 Soul 冷开 | 完全关闭后重开上述同一 Soul，对照回执读回同一具名搭配、槽位和修订，并继续使用。预览、localStorage 和组件测试不能签收为正式保存。 |

## 逐笔费用审核

| 交易 | 币种与金额 | 硬上限及模拟 |
| --- | --- | --- |
| 所需配套升级、注册、激活 | 待冻结 payload，按笔列实际 SUI Gas 及其他支出 | 待准确字节模拟；未签名、未批准。 |
| 第一阶段 P1 Runtime 升级 | SUI Gas；严格模拟净额 0.779562963 SUI，三命令无其他业务付款 | 硬上限 **0.9 SUI**，准确 900m BCS 已独立复核，见 [审核稿](runtime-upgrade-approval.md)；待合约最终交接及持有人确认，未签名、未提交。旧 1.5 SUI 草稿作废于本轮接续。 |
| P1 Registry 8→9 显式迁移 | A 管理员调用；USDC 是 Maker 的泛型币种，本调用无 Coin 参数，仍有 SUI Gas | 五个真实对象与权限已只读核实，见 [迁移单](registry-migration.md)；待准确新 Runtime callable、模拟和 Gas 硬预算，未签名、未批准。 |
| J1 上传、存储、创建 | 按真实文件和报价分别列费用、币种、原子金额及收款对象 | 待真实报价及模拟；未签名、未批准。 |
| P1 必要创建/托管迁移 | 按实际存量对象重新组装 | 待模拟；历史旧创建净费 0.012215034 SUI、budget 0.05 SUI 只作历史证据，不沿用为本轮上限。 |
| 原 Player 解除 Base | A 对原 Player / 同一 Base 执行准确解除，先读回无锁，再按新鲜修订准备入柜；不能假定已入柜 | 入口/ABI、未签名 BCS、SUI Gas 上限与严格模拟待准备，签名及提交仍等持有人确认。 |
| P1 换装、保存、应用 | 按实现需要分列真实链费、服务费及资产支付 | 待真实报价及模拟；未签名、未批准。 |

费用数值、币种、收款对象、有效期、硬预算和模拟缺一项，该笔不提交为可签名审批。余额快照不授予支出授权。查询/读取留实际请求回执，不添加虚构收费交易。

## 必填回执

- 执行单版本、操作人、独立验收人、审批人及时间；source/build/config SHA、deployment ID、精确 URL、客户端和新会话条件。
- 链/genesis、checkpoint/epoch、sender/gas owner、包图/type origins；Soul/State/Kiosk/Item/loadout/搭配 ID 与前后修订。
- 原 transaction digest、未签名 BCS SHA、request/journal ID；模拟 checkpoint/status/Gas；币种/decimals/原子金额、费用项、收款对象、硬预算与有效期；批准、effects/events/最终 checkpoint。
- Character/Memory 来源指纹、bytes/SHA、存储引用及两次读取时间/匹配结果；不公开私密明文、签名或访问凭证。
- P1 前后槽位/选择/Item 与搭配指纹、持久化来源、冷开截图及结论；失败保留原摘要、费用及恢复点。

当前待补：最终配套构建与主网依赖、两份原文来源、P1 实际对象及保存机制、逐笔真实费用、现场具名签收及冷开证据。准备继续，主网签名和提交仍等用户确认。
