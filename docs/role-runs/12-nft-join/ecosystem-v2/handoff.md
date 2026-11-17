# 角色 12 · 集成和独立验收交接

父项为 S05、S06、S07、S12、S13。台账建议挂接本目录的 [入口](README.md)、[逐屏旅程](journeys.md)、[覆盖表](coverage.md)。设计基线 0b3cfce9846f7b82834777f15490f33134bb15ab，本轮现状回放固定 05c0cea16454531ff5a633e914e33830e9aaf287 与发布记录 cc5cf99f71f1ae359f617a3e1f972f538744a93d。画面和证据由角色分支 codex/role-12-nft-join 提交。目录、图谱和 H5 产品实现由各自主责集成。

## 交给集成

| 请求 | 子情境 | 集成内容及完成标准 |
| --- | --- | --- |
| R12-H5-01 | S05.01–.04、S06.01、.04、.05 | 复用原创建壳和两段确认。补原对象/持有人摘要、选中态及即时清错、文件读入反馈。审核及回执原 NFT ID 已在 05c0cea，继续保留并核准备钱包。未知只给原查询，已有成功直接回原结果。详情回执链接按当前允许读取范围绑定原请求。 |
| R12-H5-02 | S06.02–.07 | 将未连、错钱包/链、无匹配、库存未读齐、不兼容、已有关系、当前控制变化及并发唯一性接入不同可操作结果。关系标记只证明存在，确切原 Soul ID 和读取权另核。无法解析时保留原对象与重查入口。 |
| R12-RCV-01 | S07.01–.07 | 复用受信的 Animacraft receiver，保持原 opener、origin、nonce、signer、Root 和原摘要，原交易及信封完全验明后才给同一 ID。通用接收按能力拆分，未知或缺证展示门禁。 |
| R12-CST-01 | S05.05–.07、S12.01–.07 | 按发布谱系显示源 NFT 的实际前后托管位置、锁、订单、控制与 State/实物关系。存入、取回、撤单、交割均查同对象和策略，采用对应原处理器。Owned 卡仅 Manage 与 Sell/Manage listing，其他操作走同一 Soul 内。 |
| R12-ACC-01 | S13.01–.08 | 当前 Account / Kiosk / Cap 配对读回，与旧谱系和旧收益分开。新建与复用分别读回，非空/未读齐拦重绑。旧 raw Cap 路径在原协议终结和回执证据齐前停在核验。 |
| R12-HO-01 | S05.01/08、S12.07 | 12 → 10 保留当前 NFT Holder 和刚关联的 Soul。12 → 18 → 09 用同一标的、原订单及双边真实托管，成交后读代际和能力。永久衣柜无关闭动作，当前是否能开通按来源和真实资格。 |
| R12-PACK-01 | S05.09、S12.08 | Browse 后走当前钱包和所选 Soul 的真实 Maker/Release/声明条件。报价按同一 Soul 写入 Pass，旧钱包和无兼容 Soul 各自拦截。交割后由 B 在同一 Soul 读回 Pack 和衣柜，A 回查原付款。原 NFT 与 Soul 分别读回真实托管和持有人。 [路径、截图、待验夹具](pack-owner-2026-11-17/README.md) |


## 各证据层与依赖

1. **H5 本轮已验。** 来自匹配发布指纹的 8822，只读托管冻结文件。04 生产者场景、09/18 交易场景的演示结果和真实接收、托管分别验证。新截图与旧截图目录独立。 [记录](h5-run.json)
2. **原 UI/ed4 源码。** 本机「soulidity 合约」下 `release/sprint-01/verified-product`，Git `ed4da60c5d793bddb2dc29284966dd971ec2a13d`。Join 原界面 `web/app/wrap-link/personal`，钱包扫描 `web/lib/hooks/use-kiosk-nfts.ts`，放置 `packages/soulidity-sdk/src/tx/personal-join.ts`，读回 `web/lib/soulidity/soul-authoring-outputs.ts`。源码证明 ed4 将钱包直持原 NFT 放入同钱包的 Personal Kiosk，保留同源 ID 与内容，再登记独立的新 Soul。需要真实当前部署、精确 Kiosk 和政策及原 effects 才能确认生产执行。 [原流程索引](../../../../v3-index.json)
3. **接收器证据。** ed4 的 `web/app/integrations/animacraft/integration-client.tsx` 及 `web/lib/animacraft/{native-handoff,native-receive,browser-native-receive}.ts` 固定原会话、真实发行对象、效果、Kiosk Item、binding 及内容 envelope。既有测试为 `tests/new-web/{native-receiver-page,animacraft-native-receive,browser-native-receive}`，属于源码/受控证据。本轮缺生产用真实 Animacraft 交易与当前 owner、持久化信封和浏览器读回。第二生产者另缺精确适配器、发布与类型、实际物和原回执、托管证明与至少一种真正可使用的能力。
4. **Kiosk 与拆包 Account。** ed4 `web/lib/soulidity/browser-soul-custody.ts` 证实状态、实际条目、Listing、Registry 和 Cap 需分别读回。拆包证据在本机 `release/sprint-01/contract-source/move`，重点为 `soulidity_custody/sources/{custody,lifecycle}.move`、`soulidity_native/sources/{account_creation,registry,birth,sale}.move`、`soulidity_application/sources/character.move`、`soulidity_v1/tests/account_source_exit_tests.move`。锁定、placed 和专属挂单以框架及产品策略分别判定。已有受保护 Application 往返只证明其确切组合。 [Sui Kiosk 官方说明](https://docs.sui.io/onchain-finance/kiosk/kiosk-example)
5. **生产缺口。** 本机「soulidity minimac」的 `local-refactor/user-journey-delivery-20261017/engineering-current.json` 指向 `j24_personal_join_continuation`、`j24_personal_join_browser_mint`、`j24_personal_join_mainnet_qualification`、`j24_personal_join_native_rebuild`。已有原 REGISTER/支付/原 MINT 的受控浏览器和隔离账本证据。主网资格回执为 PRODUCTION_V2_TARGET_NOT_QUALIFIED，重建为编译等价，独立执行审计仍开。需要正式部署身份、来源处理器/协议、完整实际托管读写证明、真实 Gate/可用退出及真钱包付费闭环。首发范围按同项目 `local-refactor/mainnet-v1-product-spec-20261017/SPEC.md` 的 V1-05、V1-11、V1-12 与 G1–G7。
6. **待决规则。** Join 对原 NFT 后续换手的权限演化、跨谱系去重或解除关联仍待生产规格。旧 raw Cap 封装的实际终结/旧资产兼容需给出精确适配证明，旧 shared Account 不能当当前 owned Account。内容 Grant、已合法复制明文、独立 Item、钱包 Pack 权利及旧利润按现用规则分别追踪。缺有效退出时显示阻断并保留原历史。

## 两轮验收

**第一轮 · 角色自检。** 四个全新浏览器上下文在 05c0cea 上跑了桌面 1440、手机 390、320 关键屏及独立的取消、拒签、失败、未知恢复。核对唯一关联、两笔费用、错钱包、刷新和同对象交接。原型浏览器检查覆盖三种宽度下全部目标画面和按钮目的地，并点击选 NFT、清错、文本上传、刷新、原请求返回/查询和同一 Soul 交接。目标图只切换演练状态。 [脚本](audit-prototype.mjs) · [本轮截图与结果](README.md)

**第二轮 · 交独立验收任务，等待新冻结集成候选。** 需要新候选 commit、HTTP 包指纹、源对象夹具及操作证据。验收任务从集成目录的角色 12 进入，用空账本和实际按钮按 [覆盖表](coverage.md) 跑完，输出每项「通过 / 阻断 / 不适用」，保留截图、前后 ID/费用/权限和失败原因。以新冻结候选单独记账。

| 独立验收顺序 | 必收证据 |
| --- | --- |
| 先复验 H5 | 1440/390 完成到使用结果，320 复查钱包门禁、选择和审核。验证错钱包、取消、失败、未知、刷新、重复、12 → 10。 |
| 再复验接收 | 从真实生产者进入有效会话，分别测试错 signer、来源/对象不匹配、信封待终结、已完成当前控制。至少记录同一 Soul 的一种真实使用及限制。未接适配须标具体阻断。 |
| 再复验托管 | 真实 Kiosk/Account/Cap、placed/locked/listed/exclusive 夹具，原源/原 Soul 存取、错误 Cap/handler、同一订单撤单与交割。核 State/原物、费用和两侧 owner。 |
| 最后复验账户 | 无当前配对与已有配对、原 raw Cap 适配边界、旧空/非空重绑、错谱系、历史原请求和利润分别验。错钱包和同名旧 Account 保留拒绝证据。 |

生产验收另固定网络、原始/可调用/定义包、源对象、两侧钱包、原摘要及实际效果。独立验收报告把 H5、集成候选、生产三个结果分别记账。

## 2026-11-17 增量交接

- **可复验的现状**。S05.08 在已发布 05c0cea 上从角色 12 进入，同一个 `SOUL-00102` 由 NFT Holder 在 Manage 内配置两张实际 PNG。保存退出、存储确认后取消及重开都按原意图继续。成功后主动穿戴、卸下及刷新保持同一 Soul、原 NFT、内容和已开启的衣柜。 [截图与回放](follow-up-2026-11-15/README.md)
- **R03 / R10 / J05 / U04**。把「No default 仍初始化第一款」和「Unequip 直接扣 0.02 demo USDC」交 07、10、集成确认规格及界面。修复后复验当前/原始外观、可选与必选槽、费用、取消、重复点击，以及 12 → 10 同对象接续。
- **J10 / J18 / A02 缺口**。本轮集成任务工作树没有可识别的新全站冻结版本、应用/入口指纹或接收/托管真实夹具。S07 需受信原窗口或正式通用适配器、原交易和内容核验材料。S12/S13 需精确发布身份、两个合法测试钱包、当前匹配的 Account/Kiosk/Cap、可进出和锁定/挂单标的、原摘要与读回权限。请集成提供可审计的新构建与样例，再由验收独立执行。05c0cea 仅作为发布基线证据。
- **C01–C03 双向交接**。在能识别同一 Maker/Release 的样本上，由对应主责提供 Pass/Item/Product 与订单或修订。角色 12 的私有上传来源测试不替代这三项。 [验收编号与主责映射](coverage.md#验收清单映射)
