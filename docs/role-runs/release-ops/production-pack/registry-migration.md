# P1 Registry 显式迁移准备

2026-11-17。**未签名、未提交、未批准；准确新 Runtime callable、原字节模拟和 Gas 硬预算仍待准备。** 迁移是相关写开关的必要前置条件。新建 Registry 使用 schema 9，现有 schema 8 在迁移前仍可能被旧准入入口接受，不能只等待首次新版 paid 准入顺带迁移。

## 已核实的链上输入

官方 GraphQL 主网 checkpoint `346291437`，时间 `2026-11-17T18:03:02.212Z`。本次只读五个对象、其版本/digest、类型和关联，原件见 [读回](registry-migration-live.json) 与 [原查询](registry-migration-query.json)。版本/digest 在组装时重新读，不能将此快照视为永远有效。

| 输入 | 精确 ID / 值 |
| --- | --- |
| sender / Maker owner | `0xadea1910ac0e738dc020247bc5408b57b15f3701026a96098b716a35c3a6c52f`（A） |
| root | `0x44bc74f617009dbab724f2f4f0853516e43319a95d6dece60b389df8beb33608` |
| registry | `0x79f4f053d12c0ea4e9378382148cf23301f8474bf9190abea1dcacff1ea12023` |
| authority | `0x823e6d6fee706378c14937081ef15c5f234f6cf0c7d89561dccf6164a40ebd42`，AddressOwner 为 A |
| definitions | `0x15b2ab00b04f042126f164efb04fb1be608feb5549c51387ee355db1e6186ffe` |
| maker_admin | `0xa6977d858997e4e47728312c10dbaaff88d11092f474fdc74ddd5a27235bba31`，AddressOwner 为 A，匹配 root.admin_cap_id |
| 泛型 PaymentCoin | `0xdba34672e30cb065b1f93e3ab55318768fd6fef66c15942c9f7cb846e2f900e7::usdc::USDC`，与 root 的实际币种一致 |
| expected_revision | 快照为 `1`；组装及签前按实际状态更新，不能静默改已批准的报文 |
| 当前状态 | registry schema `8`，revision `1`；五个对象的 root、definitions、authority 关联一致 |

## 源码与调用

责任线工作树 `animacraft-soul-bound-pack-20261117` 的 Runtime 源码 SHA-256 为 `89ce3337fe5f434f6c431eb455133c5adbea909d2d0d5bd298b4a1c8c00921ea`（观察快照，最终冻结待交）。源码中的 ABI 为：

```text
runtime_v8::enable_soul_pack_registry_v1<PaymentCoin>(
  registry: &mut PackRegistryV8,
  authority: &PackAdmissionAuthorityV8,
  definitions: &RuntimeDefinitionRegistryV8,
  root: &MakerRootV8<PaymentCoin>,
  maker_admin: &MakerAdminCapV8,
  expected_revision: u64,
  ctx: &TxContext
)
```

入口验证 Maker admin、root.owner == sender、三类关联和精确 revision。若 schema 已为 9，当前 revision 正确时无额外状态变化；若由 8 迁移，schema 设为 9、revision 加 1，并发出 `SoulPackRegistryEnabledV1`。本函数无 Coin 参数，USDC 是类型参数，不代表本笔扣款；SUI Gas 按准确报文模拟。

重试注意：首次使用 expected_revision 1 成功后，原报文再次执行会在 revision 校验失败；不能把原参数重复提交理解成无条件幂等。未知结果先查原 digest，核实际 schema/revision。只有新审阅的当前 revision 2 调用才进入无额外状态变化分支。已有测试覆盖 8→9、revision +1 和当前 revision 重入；最终配套 VM 回执仍待冻结。

## 放行与回执

1. 冻结准确 Runtime 源码、兼容升级模拟及持有人升级批准，拿到实际新包 ID、digest、type origins 和升级 effects。当前旧 callable 不能被填成已有新函数。
2. 用实际新 callable 和上述五个新鲜对象引用构建迁移未签名 BCS，登记 SHA、链、sender/gas owner、Gas 预算、模拟 checkpoint/费用、有效期和独立复核人。具体审批等持有人确认。
3. 持有人确认后才签名/提交。记录原 digest、effects/events/checkpoint、实际 Gas；从主网读回同一 Registry schema 9、revision 2（以执行前为 1 为条件），并核事件 root/registry/version。
4. 只有迁移实际成功并读回后，才按新 revision 准备首个 Pack 发行和购买；相关写开关在此之前保持关闭。前端 alias 回退不能撤销该 schema 迁移，闭写回退 reader 必须能读 schema 8/9 和原请求。

新付费 Release 的 active 5 / paused 6 配合旧入口 active 2 / paused 3 门禁，须在冻结后验证旧 purchase/attach/proof/resume 拒绝绕过。原已准入 Release、历史付款和旧 Pass 的读取、显式迁移及退出规则另行验证，不能因迁移 Registry 擦除旧回执。
