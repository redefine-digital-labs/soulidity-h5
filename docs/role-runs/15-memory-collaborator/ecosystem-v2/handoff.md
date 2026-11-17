# 角色 15 → 集成、独立验收与发布

管理基线 `0b3cfce9846f7b82834777f15490f33134bb15ab`。产品 H5 基线 `05c0cea16454531ff5a633e914e33830e9aaf287`，私有 Sites 发布记录 `cc5cf99`。新材料在角色独立分支 `codex/role-15-memory-collaborator` 的 `docs/role-runs/15-memory-collaborator/ecosystem-v2/`。本目录提交可用 `git log -1 -- <目录>` 读取，交付消息给出精确 Git 提交。

## 台账增量建议

保持主责和父编号 C03、C05、C06、C09、C11、X07，台账任务 15 的「已有证据」新增 [新旅程](journey.md)、[交互原型](prototype/index.html)、[覆盖与不可达](coverage.md)。各父编号通过旅程下对应小节挂稳定子编号。状态栏记录「第一轮：角色自审，已实测 H5 范围；代理和生产映射待验；第二轮：新冻结集成候选待验」。共享台账由总控汇总。

- 10 → 15 传 `network / Soul ID / source` 和预期当前钱包，Access 读回实际控制与代际。角色 10 的原目录跳到预置对象是演示路径，动态接续要复验原 ID。Owned 卡入口保持 **Manage** 与 **Sell / Manage listing**。内容交互放进同一 Soul，永久衣柜沿其现有规则。
- 15 → 16 传同 Soul ID、具体 Kind、受邀地址、原授权/报价；读取购买、续期、付费资格以角色 16 为主。读取不会默认交付追加能力。
- 18 → 15 传同一成交回执、前后 owner、代际和对象 ID。确认旧授权失效、历史原文和版本按当前权利读回；记忆权限与旧收入、挂牌或装备退出分别记账。
- 15 → Agent / X06 交同 ID、实际网络、Kind/版本、当前代际、真实 Agent 地址与权限证据。独立客户端回传可审计动作与实际结果。授权来源、认证、运行状态、日志和退出分开。

## 集成需求与待决规则

| 项 | 可先落地的 H5 验收 | 生产/候选门禁 |
| --- | --- | --- |
| 读写分离与撤一留一 | Access、审核及回执分别显示读、追加和剩余权限，避免 `Revoke Docs` 被误读。可从分行场景先接通真实可用的现控件。 | 原一体包和已查拆包默认 Memory 位同时用于读取和追加。拆包 `delete_content_as_delegate` 也复用版本 scope。协议与内容负责人先确定独立动作位/受限入口、旧 Grant 迁移及删除能力，证明不能绕开 UI。 |
| 同地址扩/窄授权与到期 | 表单预览现有范围、待提交范围和剩余；输入过期时不要生成成功授权回执。H5 现可为已过去的有效期确认并收费 0.02 demo USDC，却无有效能力。 | 原产品同地址单槽覆盖，扩大时需读回现有 mask 并按真实版本做合并/冲突核验。拆包 `authorization.move` 有容量、slot hash、generation、expiry 约束。H5 多行不直接迁移为生产规则。 |
| 授权交接、失效和错对象 | 授权成功显示收件地址、范围、期限，提供复制原 Memory 路由。编辑页展示费用；失效页区分撤销、到期、换 owner 与未读回，回原请求或当前 owner。 | 权限与链接分离。按真实对象、客户端和当前钱包核能力；传播失效时要丢弃迟到的正文和过时会话结果。 |
| 付费读取 | H5 角色 16 的有效阅读资格可与追加 Grant 并存。报价、支付结果、权限期限与追加费分别显示。 | 原和候选的默认 Memory Kind 没有 `READ_PAID` 或公开模式。保留该场景作 H5 示范；生产只能在已证允许的 Kind 与规则下接通。 |
| Agent 可见能力与日志 | 目标图可用于评审。真实控制标明范围、版本、对象、代际、主体、原请求、结果和费用，权限不足显示拒绝。 | 需要冻结支持的客户端和代码、实际 API/Seal/存储/签名矩阵、合法测试人和专用钱包、去密日志、可验证退出。内容追加、自动补授权、轮换 key、解绑/撤销的真实效果需各自验证。 |
| Agent 停止与解绑 | 先停止新任务，查询未决操作，核合法撤销，再验证新访问被拒。历史结果继续按当前权限可查。 | 原 `/account/pets` 的 `Revoke sprite downloads` 是特定资产场景，检查未完成时不当作已撤。Memory 的解绑覆盖、已签任务处理和本地缓存/副本策略另证。 |

## 第二轮独立验收交付包

第一轮是角色作者对锁定的 05c0cea H5 和本目录交互图的逐场景核对，覆盖资产交割、两种范围、原请求恢复和端口/哈希。下一轮交已有「验收｜角色目录、覆盖与独立复验」任务，在**新冻结集成候选**复跑。当前尚无这轮集成候选的可核对指纹及 Agent 可用环境，验收仍待执行。

1. 集成提供 Git、构建/HTML/Catalog 指纹、角色入口和清空账本方式；重新打开场景，从持有人实际进入 Access。
2. 以 A（现 owner）、B（受邀）、C（买方新 owner）逐项复测 C03.01、C05.01–05、C06.01–04、C09.01–04。对照两条 Grant 与组合行、金额、原请求、同 ID、独立读权、旧代际拒绝和新代际成功。
3. 重新跑 1440、390、320，角色 10 的自建对象交给 15，再由 15 交给 16，记下目标 ID 与实际钱包。切钱包、取消、拒签、已签未知、确认失败、失效、刷新和恢复分别留图。
4. Agent 另用明确冻结的客户端/API/合约候选。验证同一 Soul 读取和追加，带原回执、费用及内容哈希；再核错对象、无权转让/花费、撤销、退出、未决原操作与旧凭证。记录已获能力和未授能力，不能用本原型的设计日志当证据。
5. 未接通分支写明具体阻塞和责任方，保留旧审计。H5 与真实候选各自记录结果，成功/拒绝/失败/未运行单列。

## 查证路径

- 原手册 `output/user-guide-confirmed-ui` J32B / J33 / J34；`screens/so07-memory-expanded.png`、`screens/so05-grants.png`。原一体包快照 `0cfb60a29b2b378dd9fbf31970b324b2ef2e301e` 的 `move/soulidity/sources/{content,grant,kind_registry}.move` 和 `packages/soulidity-sdk/src/grant-scopes.ts`。
- 同快照 `web/app/resources/{memory-architecture,agent-integration,desktop-companion}/page.tsx`，`web/app/account/pets/_components/{PetCard,PetGrantDialog}.tsx`，`desktop/apps/desktop/src/main/{agent-runtime,agent-unlink,agent-reset-identity}.ts`。这些是原入口、Agent 作用域、接口与退出的依据。未在本轮执行相应部署。
- 拆包候选 `release/sprint-01/contract-source/move/soulidity_content/{sources/authorization.move,sources/permissions.move,sources/paid_access.move}`，`soulidity_content_kinds/sources/content_kind_registry.move` 和 `soulidity_v1/sources/access.move`。核对同一默认 scope 对 `seal_approve_delegate`、`append_content_as_delegate`、`delete_content_as_delegate` 的关系。
- 原生产就绪边界见设计项目《Soulidity 与 Animacraft 首发发布清单》及《第一轮 J24 真钱包复跑执行单与工程评估》。现有真钱包证据覆盖直接创建和持有人原文读回，没有作为本轮委托、追加或 Agent 的生产放行凭据。

## 11 月 17 日交接

清单主责为 **R08、J14、J15、J18、C07**。共用审计行和相邻角色依赖见 [验收清单映射](coverage.md#验收清单映射)。新证据在 [续验报告](continuation-2026-11-17.md)，其中 C03.07 和 C09.08 保持角色的原父编号。Drive 状态由独立验收任务处理。

| 缺口 | 集成动作与验收 |
| --- | --- |
| 10 → 15 → 16 的自建对象丢失 | 05c0cea 目录两个产品入口打开 `SOUL-WAYFINDER`，而本轮实际创建的是 `SOUL-00102`。集成入口传递实际 Soul ID、当前账本和预期操作；沿 10 的 Owned **Manage** → 15 的 Access → 16 的读取做双向核对。先核对象和当前持有人，角色目录的标签不切换实际钱包。 |
| 原已付回执显示 **Read unlocked content** | 05c0cea 中原付款回执仍是成功，但交割后入口落回同 ID 的受限 Memory。由 15／16 提供状态，18／09 接交割。目标回执保留历史支付，按当前权限显示结果并提供中性的 **Open Memory**。独立复验用当前 owner、前 owner、原付费／追加钱包分别冷重开，确认原请求唯一且余额无新增扣费。 |
| 第二轮新冻结候选与真实 Agent | 集成工作树当前有角色目录工作文件，未找到供本角色验收的新冻结版本清单。需提供 Git 和构建/入口/目录哈希、动态产品入口及同一账本夹具。C11／X07 还需真实客户端/API/合约版本、合法身份、可验证权限和退出回执。 |

## 重启轮冻结证据与接续

本轮沿用产品经理交接 `d02c692` 与产品规则 `6942c3c`。上一版冻结包 `7ff640852ada1efd62ec36f37b5b1da9411e75ae` 已在桌面与手机补验内容分支。清单 R08、J14、J15、C07、U05、U06 对应 C06.02／.05 和 C09.01／.02／.08／.09。读、追加、旧回执及当前持有期的证据见 [重启轮报告](restart-2026-11-17.md) 和 [C09.09](prototype/index.html#C09.09/1)。

- **集成 → 15／16 → 验收**。新冻结版本给精确 Git、包哈希、入口和同一 Soul 夹具。沿 18／09 的同一成交结果进入 Manage，核已确认 Memory 跟同 ID 可读回，核前 owner 和旧受邀／付款钱包受限。原付款和签名引用仍可按原钱包查。新 Grant 可启动新请求，旧持有期的请求仍按原引用自查。若支持未来时效用例，独立确认到期与撤销触发同样的追加门禁，却保留仍有效的读取。
- **旧回执文案**。集成核对点是历史付款金额、原交易主体、同一 Memory 入口、当前范围和有效期同时准确。若目的页受限，按钮应称 **Open Memory**。原付费不产生重复扣款。用旧付款钱包、前 owner 和当前 owner 都重开同一入口。
- **新版 Pack 与衣柜依赖**。集成工作树有进行中的实现，尚无新版冻结包供本轮复验。买卖主责提供合格双钱包样例及同一交割回执，角色 15 额外用受邀人分辨权限。新的 Pack 绑定和衣柜交付按已定产品规则复验。内容规则中对正式作用域、真实代理及退款的待决项仍按现有门禁。
