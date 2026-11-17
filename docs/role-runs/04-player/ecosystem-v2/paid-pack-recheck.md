# 04 · 付费 Pack 购买与 Player 回归

按产品经理交接更新 P07.h–P07.k。正式规则允许在拥有兼容 Soul 后为该 Soul 单独购买付费 Pack。Player 可浏览样式，Complete 负责创建 Soul。旧版的回执、截图和旧验收结果保留在各自版本。 [产品经理交接](https://github.com/redefine-digital-labs/soulidity-h5/blob/d02c692/docs/ecosystem-roles/%E4%BA%A7%E5%93%81%E7%BB%8F%E7%90%86%E4%BA%A4%E6%8E%A5.md) · [当前规则](https://github.com/redefine-digital-labs/soulidity-h5/blob/6942c3c/docs/ecosystem-roles/Soul-Pack-%E8%A1%A3%E6%9F%9C%E4%B8%8E%E4%BA%A4%E5%89%B2.md)

角色实现从 `d7345b1` 开独立分支，构建提交 `63e5df630747c734a799c2a0c23fa19b2ec04262`。桌面和 390px 各用全新 Chrome 上下文，分别从 8879 的 Pack 市场起跑。应用指纹 `ffb943fe8b5a749b0ef100db01073444d1640b8a545cc03e75f42b4288d25943`。同一脚本还通过了 8880 的集成开发快照，其应用指纹为 `501b3891f381f45264e9d405d0291fb75505d683bf108721557759b9332ae0d5`。开发快照来自 `d7345b1` 上的未提交集成产物，仅供首轮接线诊断。两个运行的模拟账本各自独立。 [角色实现、脚本和实拍](https://github.com/redefine-digital-labs/soulidity-h5/tree/63e5df630747c734a799c2a0c23fa19b2ec04262/docs/role-runs/04-player/paid-pack) · [角色构建读回](https://github.com/redefine-digital-labs/soulidity-h5/blob/63e5df630747c734a799c2a0c23fa19b2ec04262/docs/role-runs/04-player/paid-pack/role-build-readback.json) · [开发快照读回](https://github.com/redefine-digital-labs/soulidity-h5/blob/63e5df630747c734a799c2a0c23fa19b2ec04262/docs/role-runs/04-player/paid-pack/integration-diagnostic-readback.json)

| Drive / 原型 | 已走到的结果 |
| --- | --- |
| R04、J06 · [P07.h](prototype/index.html#P07.h) | Market Buyer 从 Packs 市场打开 `PACK-ARCHIVE`。无兼容 Soul 时没有付款动作，点入口到 `MAKER-TINY/v1`。Player 看得到付费 Pack 样式。Complete `REQ-00101` 收 0.04 + 0.06 demo USDC，创建 `SOUL-00102`。从该 Soul 衣柜回商品，目标已锁定。新购买 `REQ-00103` 收 4.00，发 `PASS-00104` 给该 Soul。显式应用 Gear，刷新显示 `PACK-ARCHIVE`。 |
| C04 · [P07.i](prototype/index.html#P07.i) | 同钱包创作第二只 V1 Soul。角色构建为 `SOUL-00108`，集成开发快照为 `SOUL-00107`。选 A 时进入衣柜，选 B 时显示独立购买动作，未把 A 的 Pass 写入 B。 |
| U05、U06 · [P07.j](prototype/index.html#P07.j) | 审核取消时余额仍为 99.90，切 OC Owner 时不能确认 Market Buyer 原请求。切回恢复，模拟结果未知后刷新查询原单，核一条购买回执。直接打开另一钱包目标 Soul 的商品链接看不到可用购买按钮。 |
| R06、J03 · [P07.k](prototype/index.html#P07.k) | Maker Creator 发布 V2。Market Buyer 在 V2 许可内单独买 Maker 资格 2.35，回同一 V2。V2 Complete 收 0.04 + 0.31，其中发行段含 0.25 Maker Complete 费。该 V2 Soul 显示不兼容，V1 Pack 列表只显示原两个 V1 Soul。 |
| C01、A02 | 角色模型核对 Pass 随同一 Soul 转移。完整挂牌、买家确认、保留当前穿戴和接手使用需要集成冻结构建。原有钱包 Pass 的迁移和退款仍待定。 |

角色分支的显式附加沿用旧衣柜控件。集成开发快照购买时完成附加，随后由玩家选择样式。两条运行都验证购买成功和实际应用是两个时点。复跑脚本读取 `packPasses[packId]`，接受这两种附加路径，并核对实际穿戴、原钱包与费用。

集成拿到冻结包后，在新浏览器执行以下命令。把角色检查接入 C01 双钱包场景，记录原请求、两个 Soul ID、Pack Pass、买家接手后的同一衣柜，以及卖家可打开的原付款回执。 `qa/journey-integrated.mjs` 的历史付费流程需要随集成规则更新。 [复跑脚本](https://github.com/redefine-digital-labs/soulidity-h5/blob/63e5df630747c734a799c2a0c23fa19b2ec04262/qa/player-paid-pack.mjs)

```sh
PREVIEW_URL=http://127.0.0.1:PORT/ JOURNEY_QA_OUTPUT=qa/screens/frozen-player-paid-pack node qa/player-paid-pack.mjs
```

冻结版本由集成登记完整 commit、归档和 HTTP 指纹，独立验收在同一包内记录第二轮。C05 的 Player 独立装备锁、C03 撤销历史实例和完整 C01 交割留给负责相邻操作的验收。Drive 行映射随报告提供，由独立验收统一回填。
