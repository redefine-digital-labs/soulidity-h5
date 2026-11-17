# 角色 10 · 按 Soul 购买 Pack、衣柜交割与内容接续

规则版本 [6942c3c](https://github.com/redefine-digital-labs/soulidity-h5/commit/6942c3c)，产品经理交接 [d02c692](https://github.com/redefine-digital-labs/soulidity-h5/commit/d02c692)。付费 Pack 的购买目标和 Pass 都是准确 Soul ID。实际归入衣柜的穿戴与收纳项随 Soul 交付。买卖确认共用一份交付清单。前一轮 `7ff6408` 的钱包权益、附加引用和成交卸装继续作为历史对照。[前轮运行、指纹及实拍](continuation-2026-11-17.md)

## 本轮原型入口

在角色分支根目录执行 `python3 -m http.server 8861 --bind 127.0.0.1 --directory docs/role-runs/10-oc-grow/ecosystem-v2`，从 `/prototype/index.html` 打开。标题行明确区分目标稿、政策待定和历史对照。样例 ID 供同屏比较，以实际 H5 回执为验收依据。

| 清单 | 原型入口 | 关键画面与检查 |
| --- | --- | --- |
| R02、R03、J02、U02、U04 | [S08.08 自上传](prototype/index.html#S08.08/1) | 原创建回执 → Owned 卡 → Manage → 两阶段永久开启 → 原衣柜。已确认图层存储时可回原请求。对照同一 Soul、State、原图、V1 私有来源与当前钱包。查看真实发布来源时走既有同源实例对照。 |
| R04、R06、J06、C02、C04、U05 | [W13.11 付费 Pack](prototype/index.html#W13.11/1) | 购前明确 Soul ID、版本、付款钱包与费用。取消、未知查询、第二只兼容 Soul 和错钱包／版本各有状态。回已购目标打开原衣柜。 |
| R02、R04、R05、J04、J05、J07、C01、C06、U06 | [S08.09 双钱包交割](prototype/index.html#S08.09/1) | 试穿、转入并穿戴、收纳、带清单挂牌、撤单、取回、重新挂牌。旧买方报价失效，刷新核同一清单再买。B 由原回执 → Owned → Manage → 同一衣柜，重新使用 Pack。A 查回钱包实例和旧回执，再打开旧深链核对门禁。 |
| R07、J05、J07、C03 | [W13.12 历史已撤销](prototype/index.html#W13.12/1) | 历史账本中已装实例随 Soul，买家刷新仍可读。同一实例卸下后收纳；提前说明新装会受阻。若可取回，合法退出后从钱包再验。 |
| R08、J13–J15、C07 | [S08.10 内容](prototype/index.html#S08.10/1) · [W14.05 展示](prototype/index.html#W14.05/1) | 从同一 Soul 的买家 Manage 进入。创始原文、Memory、Sprite、Skills 与 Grant 依各自 Kind 和作用域。公开 Showcase 素材许可、控制继承与发布／撤回仍待政策和服务。原 [W14 发布](prototype/index.html#W14.01/1)、[撤回](prototype/index.html#W14.03/1)及 [Memory](prototype/index.html#C01.02/1)保持可操作。 |
| U07、U08、A01–A05 | [原型与 H5 证据](#证据) · [独立执行单](https://github.com/redefine-digital-labs/soulidity-h5/blob/baa9ada/docs/role-runs/journey-entry/ecosystem-v2/soul-dlc-acceptance.md) | 同一检查保留期、钱包与准确实例。验收按集成首轮和独立二审分别记录，不覆盖前一轮。 |

## 双钱包复跑

使用来自同一候选、两个演示钱包可切换的空白浏览器上下文。以下是运行步骤及对照项。原生上传、C01 成交和 C03 历史夹具分开初始化。

1. **J02 上传接续。** 用 OC Owner 从 `/?journey=10-oc-grow#/so/create/create` 自建，记录创建回执的 Soul ID。到 `#/so/mine/souls`，原卡只有 Manage 和 Sell。点 Manage 确认封面、State、持有人和未开衣柜。用同尺寸图层完成永久开启，先存储后确认装备状态。已付第一阶段时取消并从原请求继续。实际换成 Amber、命名保存并刷新。再比较 `02-uploader` 路径是否从原回执到同一自上传 Release 的独立组件并在该 Soul 穿戴。私有来源在发布状态未允许前，工作台仍可自用。
2. **C01 卖家。** A = OC Owner，B = Market Buyer，S1 = `SOUL-DEMO-TINY` / `STATE-DEMO-TINY` / `MAKER-TINY V1`。在 `#/so/pack/PACK-ARCHIVE/SOUL-DEMO-TINY` 核示例 4 demo USDC 与正确目标。先用错钱包查看，确认无法发起付款。A 选 S1 成功付款并在衣柜实际应用。另建 S2 检查资格隔离。用原请求恢复一次取消及一次签后未知，成功后只记同一笔付款。
3. **C01 交付清单。** 对仍在钱包的实例做试穿。把 `ITEM-BODY-B` 转入 S1 并穿戴，把 `ITEM-GEAR-C` 和预备取回件转入收纳。A 从 Owned 的 Sell 核当前清单并挂牌，B 先准备旧报价。A 从 Manage listing 撤单、回原 Wardrobe 取回预备件、重新挂牌。确认留在 S1 的两件、永久衣柜和付费 Pack 不受撤单影响。B 验旧报价不可支付，再对照新版买前清单和卖家确认，复核原 Item ID、槽、Pack 和报价后成交。
4. **C01 买家与卖家读回。** B 抄成交回执，从 My Souls → Owned → Manage 打开同一 S1，确认 ID、State、V1、原成图、持有期，以及 `ITEM-BODY-B` 穿戴、`ITEM-GEAR-C` 收纳。刷新后从本 Soul 的已购 Pack 入口选其他兼容样式，再换回 Archive Expedition Pack，观察当前与账本无第二次购买。检查当前钱包可用的内容入口，追加和保存使用各自确认。切 A 后查原付款、双方该有的交易历史以及取回件；旧 Manage 深链的衣柜与内容受保护。
5. **C03 历史夹具。** 从冻结包对应夹具读取 `ITEM-00105` / `PRODUCT-00102` 和历史撤销 `REQ-00108`，原 Soul 同为 `SOUL-DEMO-TINY`。在独立上下文确认 A 原穿戴、报价包含该件、B 成交刷新原 Gear 仍在。B 点卸下看新装限制，先取消保留，再确认收纳，核对 Select Style 灰置和理由。可取回后查买家钱包仍持同一 ID。单验旧 Product 的新发行门禁及旧钱包失权。

## 证据

### 目标稿

- [上传后的 Manage · 1440](pack-restart/design-uploaded-manage-1440.jpg) · [买家交付审阅 · 390](pack-restart/design-buyer-delivery-390.jpg) · [买家衣柜 · 390](pack-restart/design-buyer-wardrobe-390.jpg) · [撤销件卸下确认 · 320](pack-restart/design-revoked-removal-320.jpg)
- [浏览器校验记录](pack-restart/prototype-browser.json)。检查 6 条情境、48 屏及三档宽度、原签后查询路径、两方同清单、买家原 ID 和刷新、原 Memory 追加以及原 Showcase 发布和撤回模拟。

### 冻结 H5 `fa692e8` 的角色复跑

冻结源为 [`fa692e894aa3e8ac562912f68478d678920de0a7`](https://github.com/redefine-digital-labs/soulidity-h5/commit/fa692e894aa3e8ac562912f68478d678920de0a7)，归档 SHA-256 为 `f3c874086a654c85add32692402f0603e16638cb7681260b6c750a99bcdc452c`。另解包到角色回环服务 `http://127.0.0.1:64402/`。实际 HTTP 读回的应用、主题、角色目录、catalog、manifest、生态目录与其 catalog 共七项指纹均匹配，历史夹具指纹另核。归档入口为 `/journeys/index.html`。六个角色从目录点真实起点，以同一提交的 `qa/journey-integrated.mjs` 实跑，每条用独立浏览器上下文。C03 单独载入旧夹具。[冻结清单](pack-restart/freeze-fa692e8.json) · [七条业务会话与精确入口](pack-restart/h5-fa692e8.json)

```sh
PREVIEW_URL=http://127.0.0.1:64402/ JOURNEY_QA_OUTPUT=outputs/role-10-soul-pack \
  node qa/journey-integrated.mjs 02-uploader 03-maker 10-oc-grow 15-memory-collaborator 16-content-reader 18-soul-seller C03
```

| 冻结包实测 | 对象与结果 |
| --- | --- |
| J02 角色 10 | `SOUL-00102` 从上传、永久衣柜和当前持有人进入私有来源 `MAKER-00109`，保存 `LOOK-00112`。上传交接会话用其自己的 `SOUL-00102` 和 `MAKER-00104 V1`，发布 `REQ-00106` 后精确匹配，独立 `ITEM-00110` 实际转入并穿戴后刷新。[私有 Amber](pack-restart/J02-uploaded-current-amber.jpg) · [同源实例穿戴](pack-restart/J02-uploaded-same-soul-worn-component.jpg) |
| C01 两钱包 | A 为 `SOUL-DEMO-TINY` 支付 4 demo USDC，`REQ-00103` 得 `PASS-00104`。A 的第二只兼容 Soul 仍无此资格。首次挂牌 `REQ-00117`，B 的旧报价 `REQ-00118` 失效。A 撤单取回 `ITEM-00113` 后重挂 `REQ-00121`；B 以 14 demo USDC 成交 `REQ-00122`。两方清单一致，`ITEM-BODY-B` 原穿戴、`ITEM-GEAR-C` 收纳随 Soul。B 实际穿戴 Gear 后换回 Pack，只存在一笔付费 Pack 购买。A 保留试穿件 `ITEM-00115`、取回件及原付款回执，成交收入 13.37 demo USDC。[卖方](pack-restart/C01-seller-delivery.jpg) · [买方](pack-restart/C01-buyer-delivery.jpg) · [390 衣柜](pack-restart/C01-buyer-wardrobe-390.jpg) · [收纳件实穿](pack-restart/C01-buyer-used-stored-item.jpg) · [卖家保留件](pack-restart/C01-seller-returned-item.jpg) |
| 买家内容接续 | 另在同一冻结包重跑 C01。B 从成交进入同一 `SOUL-DEMO-TINY / STATE-DEMO-TINY`。封面和原成图与卖方一致，持有期进到 1。B 在 Soul Character 可下载原文，从 Memory 追加 `REQ-00125`，刷新后打开折叠的 Memory 1 读回。切 OC Owner 再打开同一 Memory 深链，原买家条目和追加按钮均不可见。卖家仍能打开自己的原 Pack 回执。15 和 16 的独立样例也通过。[补测结果](pack-restart/h5-fa692e8-buyer-content.json) · [买家 Manage](pack-restart/role10-buyer-manage.jpg) · [Memory 读回](pack-restart/role10-buyer-memory.jpg) · [旧钱包受限](pack-restart/role10-former-holder-memory.jpg) |
| C02 版本 | Maker 发布 V2 后旧 Soul 维持 `MAKER-TINY V1`。另建 V2 Soul 并分别检查两版 Pack 和独立 Item，旧 Soul 下错版本付费 Pack 不能购买。 |
| C03 历史撤销 | `ITEM-00105` 原 Gear 随 `SOUL-DEMO-TINY`，`REQ-00109` 挂牌，买家成交 `REQ-00110` 后刷新仍在。买家确认卸下前看到不能再装的原因。确认后留在同一衣柜收纳，Select Style 禁用，可取回本人钱包。旧 Product 新发行仍禁用。[继承](pack-restart/C03-buyer-inherited-original-worn-item.jpg) · [卸下确认](pack-restart/C03-removal-confirmation.jpg) · [再装受限](pack-restart/C03-removed-and-reinstall-blocked.jpg) |

Drive 由独立验收按冻结包回填。本交付含角色分镜、同冻结制品上的复跑与买家内容补测。Showcase 的实际发布、撤回和原展示控制继承仍需可执行服务与素材政策。旧钱包 Pass 的人工迁移与退款仍按产品交接单列。[Drive 验收清单](https://docs.google.com/spreadsheets/d/1ul4bwOFgcwEU5rnDq1Ayd5FIpKSHDsXXF3FWCCn-OHs/edit)

集成首轮和独立二审已用相同的 `fa692e8` 冻结归档各通过 17 条角色旅程及 C03。独立二审还补了 390px 的精确付费购买，以及 320px 的历史撤销件先收纳再成交。后者交付同一收纳实例，买家新装仍受限。两轮结果与历史发布证据均有固定提交。[集成汇总](https://github.com/redefine-digital-labs/soulidity-h5/blob/7acdf1668967932bc88de1d7343e464dc5f74af4/docs/role-runs/integration/ecosystem-v2/soul-pack/README.md) · [独立二审](https://github.com/redefine-digital-labs/soulidity-h5/blob/5945b4538034ec433ba64531729498d98b11fa52/docs/role-runs/journey-entry/ecosystem-v2/evidence/frozen-fa692e8/README.md)
