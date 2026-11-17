# 第一阶段 Runtime 升级审核稿

2026-11-17。状态：**准确未签名报文与编译输入已复核，已收到合约最终交接，待配套发布准备齐备及持有人确认；未签名、未提交。** 合约冻结提交 `0a26128dd4432e7cd334bd88829dd2cb007cc971`。本单仅覆盖第一阶段 Runtime 升级，后续 Native、Release、Registry 迁移、Pack 发行及业务交易另行按真实上游回执准备，不预批未来包 ID 或总支出。

| 审核项 | 精确值 |
| --- | --- |
| 网络 / 有效期 | Sui mainnet，chain `4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S`；ValidDuring 仅 epoch `1314`。过期或输入变化时重新组装、模拟与审核。 |
| sender / Gas owner | 已确认 A：`0xadea1910ac0e738dc020247bc5408b57b15f3701026a96098b716a35c3a6c52f` |
| 旧 Runtime | `0x3c2dede0657ddbfba3a7dc39db5782530e4ea9dab666ec4f7bbeb99c09a83710`，package version 1，预期成功后取实际 version 2 新 callable。 |
| UpgradeCap | `0xc5d9248832ab8e633fec7a14ea4437d391285b1492a9dfca565ebd1b8cf7cbbf`，object version 1，digest `3zcU3FTKNKR535CRqEBFk3JqwhcoBq6g2W1qinK8i2VR`，policy 0。 |
| 三条实际命令 | `0x2::package::authorize_upgrade`（policy 0、精确包 digest）→ 升级同一旧包的 3 modules / 6 dependencies → 同一 Cap `commit_upgrade`。无额外业务付款或资产交割命令。 |
| 原交易 digest | `3abybBsxmMa9yrmCnPkoakoH3wm6mXzcufgqjyiaeSL8` |
| 未签名 BCS SHA-256 | `0f1c05eeaeeb32f2dd38481995519986f3bb1f4d572f4794b638f091a66eeaa4` |
| 原报文 | 合约候选 `evidence/pack-soul/runtime-upgrade-900m-unsigned-review.json` 中的准确 BCS；不使用更早的 1.5 SUI 草稿。 |
| 编译产物 SHA-256 | `d32ca33de2a839d790e03ba09ba7173f3fe8308eee425cdf63052af5293a4efd` |
| 编译器 | 官方 Sui `1.83.1-6a567faf6de1`，实际 binary SHA `4010e6dad09115bf2562bbb9626c538462a33c11adbc61d4ce0351d562045b31`。 |
| Gas 支付方式 | A 的 SUI address balance，Gas payment Coin 列表为空；Gas price 100 MIST。组装时余额 2.046103396 SUI，签前重新读取。 |
| **硬支出上限** | **900,000,000 MIST = 0.9 SUI**，本单只覆盖该笔 Gas 预算。 |
| 严格模拟净 Gas | `768,000 + 780,428,800 − 1,633,837 = 779,562,963 MIST = 0.779562963 SUI`。模拟成功，checksEnabled=true；实际费用以最终 effects 为准。 |
| 模拟时间 | `2026-11-17T18:18:33.445Z`，原证据 `runtime-upgrade-900m-simulation.json`。 |
| 责任 / 独立复核 | 合约准备 `01a1b4f4-0471-76d1-b68a-cfe68f5b69e5`；发布复核 `01a1c0dc-6642-7c71-899c-2b12c919a245`；具名持有人批准及现场时间待记录。 |

## 来源核验

发布线独立解析准确 BCS，核 sender、Gas owner、Cap version/digest、3 条命令及其参数、3 个 inputs、精确模块/依赖、包摘要与 ValidDuring，和模拟 digest / BCS SHA / build SHA 对应。实际编译输入的 17 个文件、编译器 binary、fresh compile 原日志均核 SHA；从 fresh compile 日志解析的 modules/dependencies/digest 与待签产物逐字节一致。bytecode 确含 `enable_soul_pack_registry_v1`。[独立复核回执](runtime-upgrade-900m-independent-review.json)

Pack 生产基线 Runtime SHA 为 `89ce3337fe5f434f6c431eb455133c5adbea909d2d0d5bd298b4a1c8c00921ea`；合约最终输入 SHA `7e116bf9a52da12bb1b092566293a44517b4c2c98ad0c76531c9e50ba5d15cca` 追加 3 个 test-only 售后 Maker Pass 用例。实际重新编译已证明生产模块、依赖和包摘要相同。早期 `runtime-mainnet-source-map.json` 的中间值不能作为此最终来源证明，以本单准确 compiler input manifest 与 fresh compile 为准。

## 执行与签收

1. 合约最终交接已收；配套发布准备齐备后，持有人确认本单准确报文和 0.9 SUI 硬上限，签前再次核 epoch、Cap 引用、网络及余额。尚未获得该确认。
2. 仅由持有人签名；遇未知结果，查询上述原 digest，保留已有费用与恢复点，不为补证重签不同报文。
3. 成功回执必须含最终 effects/status/events/checkpoint、实际 Gas、真实新包 ID/version/digest/type origins/linkage，以及 Cap 仍归 A、内容 package/version 已更新的链上读回。模拟中的新包 ID 不得填作真实部署配置。
4. 真实新 Runtime ID 确认后，才能固定 Native 新 ABI 的精确链接并做相应升级模拟；Release/Seal 依其实际 Native ABI 继续。Registry 显式 8→9 迁移成功读回前，相关发布/购买写入口保持关闭。

本文没有记录用户批准、钱包签名或提交；本轮官网真钱包旅程与 P1 冷重开仍待配套部署后独立验收。
