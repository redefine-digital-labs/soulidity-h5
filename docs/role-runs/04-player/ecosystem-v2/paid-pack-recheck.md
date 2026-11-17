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

## 集成开发快照的双钱包交接

在另一份只读开发快照上，从独立 Chrome 上下文重跑集成的 `04-player`、`18-soul-seller` 和 `C03`。8881 应用指纹 `a4a12da9bf2d2fd6bcd71b1a57866d6e004443b872f85de2e26fa6e15c879001`，执行器 SHA-256 `6cfa864397b0c75e71bd98bdd183f831cea598557525bcabe312cad0f89f130a`。 [入口、对象、回执和五项构建指纹](screens/paid-pack-handoff-diagnostic/readback.json)

- **C01。** OC Owner 为 `SOUL-DEMO-TINY` 买 `PACK-ARCHIVE`（`REQ-00103`、`PASS-00104`）。第二只 V1 Soul 无资格。撤单、取回 `ITEM-00113` 后重新挂牌 `REQ-00119`，旧买价申请拦截。Market Buyer 通过 `REQ-00120` 获同一 Soul，进入衣柜读回原 Pass、穿戴中的 `ITEM-BODY-B` 和收纳的 `ITEM-GEAR-C`。买家能使用收纳实例和原 Pack。卖家查到取回的实例和原 Pack 购买回执。 [卖家交付](screens/paid-pack-handoff-diagnostic/C01-seller-delivery.jpg) · [买家交付](screens/paid-pack-handoff-diagnostic/C01-buyer-delivery.jpg) · [成交后衣柜](screens/paid-pack-handoff-diagnostic/C01-buyer-wardrobe-readback.jpg) · [卖家取回结果](screens/paid-pack-handoff-diagnostic/C01-seller-returned-item.jpg)
- **C03。** 使用 `05c0cea` 真实浏览器账本生成的撤销历史夹具，SHA-256 `cbd72300bba24f5cd4e9ea6f7b61bfed3ea958b6b3367ba1207cbe34aa4349f9`。买家通过 `REQ-00110` 接手 `SOUL-DEMO-TINY`，刷新后仍穿着已撤销 Product 的同一 `ITEM-00105`。主动卸下后不能再装，也核了历史撤销商品的新发行门槛。 [买家同实例](screens/paid-pack-handoff-diagnostic/C03-buyer-inherited-original-worn-item.jpg) · [卸下审核](screens/paid-pack-handoff-diagnostic/C03-removal-confirmation.jpg) · [再装门槛](screens/paid-pack-handoff-diagnostic/C03-removed-and-reinstall-blocked.jpg)

这次为开发快照诊断。登记为独立二审还需要集成发布冻结 commit、归档 SHA-256 和统一入口。

## 冻结包复跑交接

已在集成归档 `fa692e894aa3e8ac562912f68478d678920de0a7` 上做独立本地浏览器复跑，桌面与手机均验证无兼容 Soul、先创建后购买、精确 Soul 绑定、同钱包第二只 Soul、错钱包和错版本。另用同一归档完成 C01 和 C03。Player 导出、双页 Complete 和 Personal Join 的完整结果见第二轮报告。 [第二轮报告](../round-2.md) · [归档及 HTTP 校验](../round-2-frozen-fa692e8/freeze-readback.json) · [Pack 读回](../round-2-frozen-fa692e8/pack/results.json) · [C01 与 C03 读回](../round-2-frozen-fa692e8/handoff/results.json) · [独立验收回执](https://github.com/redefine-digital-labs/soulidity-h5/blob/5945b45/docs/role-runs/journey-entry/ecosystem-v2/evidence/frozen-fa692e8/README.md)
