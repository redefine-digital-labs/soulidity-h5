# 配套升级、样例和正式放行顺序

本页按所选历史 P1 Soul 的真实谱系准备接续，所有升级、注册、首次 Pack 发布及有价交易仍待最终精确候选和持有人逐笔确认。当前没有新主网业务回执。

| 依赖 | 准备与执行 | 必须留下的精确证据 |
| --- | --- | --- |
| 1. 冻结配套实现 | 正式前端整合各责任线的 SDK、Runtime、衣柜与市场增量，先通过编译和相关 Move/SDK/UI 回归。分开登记 current 与 P1 tuple，不把同名类型当成同一来源。 | 所有源 commits、source/archive/BCS SHA、编译器、module digest、dependencies、type origins、公开配置 SHA、测试及旧对象兼容。 |
| 2. 升级准备与持有人签名 | 从准确旧谱系及实际 UpgradeCap 组装无签名升级包，做 compatible 升级核对和原字节模拟。若下游链接依赖上游升级产生的新 callable ID，先审批上游并取其实际 effects，再冻结下游准确依赖，不预填假 ID。 | Cap ID/version/digest/policy、当前持有人、交易 BCS SHA/digest、最大 Gas、模拟净额、费用/收款对象、有效期、用户批准及原最终回执。 |
| 3. 配置、注册和激活 | 根据新包图配置 Runtime/Output/Native 的真实绑定、Registry、Gate 和写开关。需要链写的每一步独立准备、模拟和审批，先读回父步骤结果再继续。 | 精确对象及修订、parent tx、预期/实际事件和 checkpoint、旧请求恢复及退出能力。 |
| 3a. 关闭旧准入路径 | Runtime 升级真实回执后，A 以当前 Maker admin / authority 调用 `enable_soul_pack_registry_v1`，对同一 P1 Registry 显式迁移 8→9；准确规格见 [迁移单](registry-migration.md)。这一步必须早于相关发布/购买写开关，不等待首次新 paid 准入顺带迁移。 | 原交易、实际新 Runtime callable、准确五对象/version/digest、迁移前 revision、Gas 硬预算与模拟；成功事件及 schema9 / 新 revision 读回。缺少真实成功回执不放行。 |
| 4. 首个真实 Pack | 已选 Maker 的 PackRegistry `0x79f4f053d12c0ea4e9378382148cf23301f8474bf9190abea1dcacff1ea12023` 在 cp `346286882` 为 schema 8 / revision 1 / release_count 0。原素材清单认证回执保留，首次 Pack 发布尚未执行，须准备对应新规则的实际发行。 | 发布对象、来源版本、Blob/manifest/commitment、作者权限、paid coin type/decimals/price、发行/准入参数、逐笔费用、签名与实际 Release ID/事件。 |
| 5. 托管候选与回退 | 先关闭新写构建不可变候选及可读回退制品，核真实主网对象与页面状态。默认缺失 `soulPackWritesEnabled` 为关闭。原 J24/P1 journal 按原 schema 查原摘要。 | 实际部署 ID、不可变域名、入口和各路由 SHA、配置、旧请求读回、Pack/衣柜新对象兼容。旧制品可达不代表兼容新数据。 |
| 6. 正式放行 | 新 ABI、绑定、Pack 和相关实际回执齐备后，按确切能力打开写入口。比较切换前正式部署身份，切换后从 `www.soulidity.ai` 读回同一制品与配置。 | 正式 deployment/alias、入口指纹、实际写开关及主网配置读回、回退制品身份和旧路线回归。 |
| 7. 双钱包业务验收 | 依用户顺序待配套完成后再接独立验收。A 与原 Soul 已定，不重复询问；B 地址及剩余测试物件在候选就绪时补齐。按实际 Pack 报价准备购买、挂牌、撤单取回、重挂、交割、接手续用和撤销的逐笔签名单。 | 同一 Soul、State、Pass、Item、库存及穿戴修订，实际金额与分账、tx/checkpoint、A/B 全新会话读回和原请求恢复。业务报价币余额按准备时刷新，当前 USDC 余额 0 只作准备记录。 |

本地原生模拟和 H5 演示分别记证。旧 P1 装备创建模拟费用不能代替本表第 2–7 步的费用。

合约线当前可先独立构建和模拟 Runtime 升级。Native 新 ABI 的真实模拟/封存依赖 Runtime 实际升级后的 callable ID；Release 的 Receiving/Seal 读取再依赖 Native 新 ABI。按实际回执逐层冻结，不预填未来包 ID，也不以 VM 代替主网激活。

Runtime 第一阶段已有 [准确 0.9 SUI 审核稿](runtime-upgrade-approval.md)，模拟净费为 0.779562963 SUI，发布线独立核 BCS 与实际编译输入。该稿仍待最终交接及持有人确认，更早 1.5 SUI 报文不再作为当前接续输入。

## 已收到的实现增量

| 实现证据 | 已观察范围 | 发布前仍须验证 |
| --- | --- | --- |
| 集成 `d6cafbedf0e740c8600bac07c77179b9112c4a00` | 6 个文件前后 SHA 一致的 78 项 jsdom 组件回归。 | 最终 SDK/Move 配套候选、完整类型检查及构建、主网对象/钱包和 26 个正式业务例。 |
| 集成 `fdc4495489b0bd82d3381a4b98f4610662b9a63c` / M01 | 买方自身 Maker 资格刷新同步 Base selection 的 access_subject、pricing_commitment，并重算装备修订。 | 真实 VM 正反例、public/protected proof、持有人变化及原样式/槽位/资产保留。 |
| 同提交 / M02 | 原撤销 External 实穿证明的工作树修复已读回。 | 保留原实穿、新装仍校准入及买卖前后完整证明链。 |
| 同提交 / M03 | Base/External return 对父装备、同 Item selection、class、epoch 的工作树检查已读回。 | Receiving/proof/return/finish 的 VM 组合及跨普通 Player loadout 绕过反例。 |
| 正式前端 `0b9b5a888317051c46de628f5088141176230ec6` | 指定 Soul 的 Pack 购买、原摘要恢复、衣柜直链及双方交付审核增量；责任线报告 158 项回归与 web 类型检查通过。 | 最终 Commerce funding／托管 reader／橱窗整合、生产构建与 HANDOFF；不可据此报业务通过。 |
| Pack `a27e9aca44b423013f2b3050f8b3eccd7cee964a` | Soul-bound Pass、显式旧 Pass 迁移和 Registry 8→9 接口提交；Runtime 与原生衣柜后续增量仍在对齐。 | 冻结后的具体测试输出。旧 purchase/attach/proof/admit/resume 不得绕过新 Soul 资格；旧已付 Pass 和原已签请求按明确规则恢复；准入迁移需真实权限、参数和回执。 |
| 联合冻结 `feb7b614792ad6990d2147aad47575b856067a9e` | 后继整合输入替代上述中间提交。4593 本地检查通过/10 跳过、Native 202、Runtime 251；发布线核 Git Runtime/SDK、39 个配套 Native 文件和 VM 日志指纹。 | 官网最终配套构建与 HANDOFF、实际可升级包及精确模拟、持有人签名后的新包与 Registry 回执，仍未完成主网验收。 |
| Native 可升级基线 | 合约线核到原 `grant::issue` 六参数与官网源码七参数不一致，正在移植本轮增量至保留旧 ABI 的 11-09 P1 基线。 | 修正后的精确源、完整 VM、compatible 升级及原字节模拟；不能直接升级官网目录中的不兼容 Native 源。 |

这些是进度证据，尚无一组最终冻结 commits、最终配套 VM 结果或新规则生产回执。接续时覆盖本表中的 pending 状态，保留原失败及修复历史。
