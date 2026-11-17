# R07 / C03 · 历史撤销、衣柜与交割

产品口径来自 2026-11-17 的设计提交 `6942c3c`。旧 Product 被撤销后继续保有已经有效的穿戴。衣柜随 Soul 交割，已装实例保持同一槽、样式和颜色。卸下后装备仍在衣柜。若持有人另行取回钱包，装备从交付清单移除。卸下或取回后再穿戴须通过当前准入，旧 Revoked Product 继续禁止新发行。 [产品规则](https://github.com/redefine-digital-labs/soulidity-h5/blob/6942c3c/docs/ecosystem-roles/Soul-Pack-%E8%A1%A3%E6%9F%9C%E4%B8%8E%E4%BA%A4%E5%89%B2.md)

## 冻结 fa692e8 的两轮

2026-11-17 核对集成提交 `fa692e894aa3e8ac562912f68478d678920de0a7`。归档 SHA-256 `f3c874086a654c85add32692402f0603e16638cb7681260b6c750a99bcdc452c`，352 个文件。集成、独立验收与 06 的 HTTP 应用和入口指纹一致，夹具仍是原历史账本。 [冻结清单](evidence/frozen-fa692e8/freeze.json) · [06 归档及 HTTP 校验](evidence/frozen-fa692e8/role-freeze-readback.json)

| 执行阶段 | 同一冻结包上的结果 |
| --- | --- |
| 集成首轮 · 8933 | C03 原件随 Soul 交割，买家保有穿戴，卸下后仍归衣柜且拦再装，可合法取回，Product 拦新发行。J04 兼容直发交付通过。 [首轮 C03 与 J04 摘录](evidence/frozen-fa692e8/integration-round-one.json) |
| 独立二审 · 63105 和 50797 | 新解包使用两钱包复跑 C03 与 J04。挂牌 `REQ-00109`，成交 `REQ-00110`，买家读回同一 `SOUL-DEMO-TINY/ITEM-00105`。另以 320 测先卸下收纳再成交，`REQ-00111` 后同 Item 归买家衣柜。两次归档校验通过。 [独立验收结果摘录](evidence/frozen-fa692e8/independent-round-two.json) · [验收分支签收 5945b45](https://github.com/redefine-digital-labs/soulidity-h5/blob/5945b4538034ec433ba64531729498d98b11fa52/docs/role-runs/journey-entry/ecosystem-v2/evidence/frozen-fa692e8/README.md) |
| 06 专项复跑 · 8980 | 独立解包实测三种交付状态、原持有人权限、保存搭配和错版重装阻断、原撤销回执及发行限制、新直发装备实际穿戴。320 查发行，390 复跑七条，1440 补跑已装换手。现场未记录页面异常。 [七条结果](evidence/frozen-fa692e8/role-mobile.json) · [桌面结果](evidence/frozen-fa692e8/role-desktop.json) |

[买家确认交付](evidence/frozen-fa692e8/390-buyer-exact-delivery.jpg) · [买家保留旧 Gear](evidence/frozen-fa692e8/1440-buyer-retains-gear.jpg) · [收纳后禁装](evidence/frozen-fa692e8/390-stored-item-blocked.jpg) · [卖家钱包保留取回件](evidence/frozen-fa692e8/390-returned-item-in-seller-wallet.jpg) · [旧撤销发行禁止](evidence/frozen-fa692e8/320-revoked-issuance-blocked.jpg) · [兼容新装备实装](evidence/frozen-fa692e8/390-new-item-worn.jpg)

06 的交割脚本以每个分支独立账本运行，生成的回执编号会重复。结果由独立验收任务核对后统一登记 Drive。

## 历史夹具

`legacy-fixture.json` 从 `7ff640852ada1efd62ec36f37b5b1da9411e75ae` 的集成 C03 夹具按字节复制。SHA-256 为 `cbd72300bba24f5cd4e9ea6f7b61bfed3ea958b6b3367ba1207cbe34aa4349f9`。原始账本由 `05c0cea16454531ff5a633e914e33830e9aaf287` 的真实浏览器操作产生，使用随包 Teal PNG。新试验从各分支独立会话重放同一旧实物，历史 JSON 不预填衣柜归属，也不替换已装状态。应用自身负责读入和迁移。

| 对象 | 准确值 |
| --- | --- |
| 卖家和原持有人 | OC Owner，账本 `player` |
| 买家与原 Product 控制者 | Market Buyer，账本 `buyer` |
| Maker 与版本 | `MAKER-TINY` V1 Gear，账本另有 V2，原 Soul 未改绑 |
| Soul、旧装备及样式 | `SOUL-DEMO-TINY` / `ITEM-00105` / Gear Style `ec333eb4` |
| Product 与历史撤销确认 | `PRODUCT-00102` / `REQ-00108`，Maker Creator 已确认 |
| 旧发行、旧实装确认 | `REQ-00104` / `REQ-00107` |
| 交易夹具 | 卖家以 14 demo USDC 挂同一 Soul，买家从挂牌页查看交付，再签买入；买家余额差为 14 |

## 逐屏验收与接手

| 子情境 | 逐屏与验收 | 接手 |
| --- | --- | --- |
| I05.08 / C03.02 · 已装随 Soul | 卖家 Owned → Manage → Wardrobe Gear，确认旧实例仍装 → Owned Sell，卖家清单显示同 Item 正在 Gear → 确认挂牌后 Gear/Style/Tint 不变 → 买家在同一标的看到相同清单和报价 → 签买入 → 买家 Owned → Manage → Wardrobe。同一 Soul、Item、Gear 与准确 V1 刷新后读回，卖家 Owned 不再有 Soul 或归衣柜的 Item。 | 18 → 09 → 07 |
| I05.09 / C03.03 · 卸下仅收纳 | 对未挂牌 Soul 点 Unequip Gear。确认页在操作前提示撤销后无法再装。确认后槽位不再用原 Item，但实例仍归同一衣柜。挂牌和购买清单列为收纳。买家衣柜仍能查同实例，尝试选 Gear 显示撤销原因，不能重新应用。 | 07 → 18 → 09 |
| I05.10 / C03.04 · 取回钱包 | 已卸下后执行从衣柜取回，核对旧 Item 回原钱包，原 Soul 再选时显示撤销原因。然后挂牌并成交同一个 Soul。买卖双方清单与买家衣柜均排除该 Item，卖家 Components 刷新仍有同 Item。尚在衣柜或仍已装的实例走各自前项。 | 07 → 17 → 18 → 09 |
| I05.11 / C03.05 · 新发行禁旧撤销，兼容直发正常 | 切 Product 控制者，打开原 Product。原撤销确认仍可查，新发行通知具体说明撤销，按钮禁用，无新 Item。另从 Item Studio 发布兼容 V1/Gear Product，2 段确认后进入发行，收件人从 Components 打开精确 Item，转入同一 V1 Soul 并实际替换 Gear。原 Revoked Item 进入收纳。新建路径无需人工审核，Fixed Parts 排除在可选目标外。 | 06 → 05 |

冻结复验需覆盖不可逆提示、取消、旧回执的钱包隔离、保存搭配新装和精确版本门禁。默认在 320 复跑发行门禁，其余用 390；设置 C03_WIDTH=1440 可补桌面。卖方如需改已挂牌标的须先撤单。新购买及随 Soul 的付费 Pack 用 C01/J06 单独覆盖，C03 记录同一交易路径的装备条件。

## 浏览器复跑

在 06-reviewer 根目录执行。参数第一个地址使用新冻结包独立服务的回环地址。第二个参数为对应 freeze.json，第三个为证据目录。脚本核对清单中每项 HTTP 指纹、历史夹具摘要，并为每个分支输出截图和同对象账本断言。先核对集成归档的 SHA-256，再从独立目录启动服务。集成和二审保存各自的结果目录。实际验收须使用新冻结清单，并核对卖家确认、买家确认和回执。

```sh
node docs/role-runs/06-reviewer/ecosystem-v2/c03/replay.mjs \
  http://127.0.0.1:PORT/ /absolute/path/to/freeze.json /absolute/path/to/evidence
```

旧冻结 `7ff6408` 的对照实跑记录在下面。旧版拦旧 Product 新发行，兼容新 Product 可以直发。旧版挂牌时清除 Gear，因此 I05.08 在挂牌结果产生预期差异。该记录用于对照旧规则和验证用例能发现差异。新版两轮见本页冻结记录。 [新 C03 交互原型](../prototype/index.html#I05.08/worn) · [历史对照 JSON](evidence/historical-control/results.json)

## 冻结前集成对照

以集成基线 `d7345b1` 工作中构建的只读副本在 `127.0.0.1:8976` 使用独立 Chrome 会话实跑。旧件已装随同一 Soul 交割，卸下时取消不收费也不改变原穿戴，确认卸下后仍在衣柜且拦新装。收纳件交给买方，取回件留卖家。原 Product 拦新发，兼容新 Product 可直发。将取回后的 V1 Item 放到同钱包新生成的 `SOUL-00112` V2，显示 `Different Maker or release` 并禁选。三笔 Soul 买入均为 14 demo USDC，卖家和买家报价的交付快照逐项相同。JSON 保存工作副本的 HTTP 摘要和准确回执。这份构建用于冻结前的对照试验。 [实跑断言](evidence/working-tree-diagnostic.json)


## 重启补验

以工作副本 app SHA-256 `501b3891f381f45264e9d405d0291fb75505d683bf108721557759b9332ae0d5` 在 `127.0.0.1:8977` 完成七条浏览器诊断。买家与卖家清单使用 Paid Packs；旧穿戴在挂牌、成交、从 Owned 进入后的刷新均保留。三档原型核对了新加的搭配门禁画面。此处为冻结前的工作副本证据。

- **I05.08** 在 390 和 1440 跑同一历史夹具。卖家挂牌 `REQ-00109`，买家购入 `REQ-00110`。买家收到同一 `SOUL-DEMO-TINY`、`ITEM-00105` 和 Gear 样式，买卖清单一致。 [1440 买家刷新](evidence/restart-diagnostic/1440-buyer-inherited-gear.jpg)
- **I05.09** 保存当前仍有效的穿戴为 `LOOK-00110`，卸下后尝试应用。复核页说明撤销，提交按钮禁用。关闭并刷新，费用、请求和装备均维持卸下后的值。 [390 保存搭配阻断](evidence/restart-diagnostic/390-loadout-blocked.jpg)
- **I05.11** Market Buyer 可核 Product 发行限制，无法看 Maker Creator 签过的撤销回执。切回 Maker Creator 可查看原 `REQ-00108`，原回执对象和余额不变。新直发只列 Body/Gear，`ITEM-00112` 经收件钱包转入同一 V1 Soul，刷新后 Gear 生效，旧 `ITEM-00105` 只在衣柜收纳且不可选。 [320 发行门禁](evidence/restart-diagnostic/320-revoked-issuance.jpg) · [390 新装备实装](evidence/restart-diagnostic/390-eligible-item-worn.jpg)

[七条诊断 JSON](evidence/restart-diagnostic/results.json) · [桌面诊断 JSON](evidence/restart-diagnostic/desktop-results.json) · [产品经理交接](https://github.com/redefine-digital-labs/soulidity-h5/blob/d02c692/docs/ecosystem-roles/%E4%BA%A7%E5%93%81%E7%BB%8F%E7%90%86%E4%BA%A4%E6%8E%A5.md)


## 成交后的两侧权限补验

集成工作副本 app SHA-256 为 `482a2ed6ac58f8efa0bafdcbc307a460b489266dafdcfa87d8a2cfaee501ec0b`，由独立回环 `127.0.0.1:8978` 提供。三个成交分支均检查卖家重开旧衣柜链接时看不到编辑入口，原资产与余额保持成交后的状态。I05.08 另在买家刷新后更换 Body 为 Arctic Vanguard B，原 Gear 的 Item、Style 与精确 V1 仍在。买家主动卸下后，Gear 移入收纳，撤销理由和禁选仍可复查。正式两轮结果见本页的新冻结记录。 [最新版工作副本读回](evidence/transfer-permissions-diagnostic/results.json) · [卖家访问提示](evidence/transfer-permissions-diagnostic/390-former-owner.jpg) · [买家换装读回](evidence/transfer-permissions-diagnostic/390-buyer-body-edit.jpg)
