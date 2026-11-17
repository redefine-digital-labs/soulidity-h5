# R07 / C03 · 历史撤销、衣柜与交割

产品口径来自 2026-11-17 的设计提交 `7e4d2be`。旧 Product 被撤销后继续保有已经有效的穿戴。衣柜随 Soul 交割，已装实例保持同一槽、样式和颜色。卸下后装备仍在衣柜。若持有人另行取回钱包，装备从交付清单移除。卸下或取回后再穿戴须通过当前准入，旧 Revoked Product 继续禁止新发行。 [产品规则](https://github.com/redefine-digital-labs/soulidity-h5/blob/7e4d2be/docs/ecosystem-roles/Soul-DLC-%E8%A1%A3%E6%9F%9C%E4%B8%8E%E4%BA%A4%E5%89%B2.md)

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
| I05.11 / C03.05 · 新发行禁旧撤销，兼容直发正常 | 切 Product 控制者，打开原 Product。原撤销确认仍可查，新发行通知具体说明撤销，按钮禁用，无新 Item。另从 Item Studio 发布兼容 V1/Gear Product，2 段确认后进入发行，收件人刷新 Components 看到新 Item；新建路径无需人工审核。 | 06 → 05 |

二审还需在 390/320 核对不可逆提示、确认取消不改变穿戴/归属、老 request 回执在错钱包隔离、原来保存的 loadout 不得复活撤销装备，以及相同 Product 名的不同 Release 门禁。卖方如需改已挂牌标的须先撤单。新购买及随 Soul 的付费 Pack 用 C01/J06 单独覆盖，C03 记录同一交易路径的装备条件。

## 浏览器复跑

在 06-reviewer 根目录执行。参数第一个地址使用新冻结包独立服务的回环地址。第二个参数为对应 freeze.json，第三个为证据目录。脚本核对清单中每项 HTTP 指纹、历史夹具摘要，并为每个分支输出截图和同对象账本断言。实际验收须使用新冻结清单，并核对卖家确认、买家确认和回执。

```sh
node docs/role-runs/06-reviewer/ecosystem-v2/c03/replay.mjs \
  http://127.0.0.1:PORT/ /absolute/path/to/freeze.json /absolute/path/to/evidence
```

旧冻结 `7ff6408` 的对照实跑记录在下面。旧版拦旧 Product 新发行，兼容新 Product 可以直发。旧版挂牌时清除 Gear，因此 I05.08 在挂牌结果产生预期差异。该记录用于对照旧规则和验证用例能发现差异。新冻结版首轮与独立二审分别收件。 [新 C03 交互原型](../prototype/index.html#I05.08/worn) · [历史对照 JSON](evidence/historical-control/results.json)

## 冻结前集成对照

以集成基线 `d7345b1` 工作中构建的只读副本在 `127.0.0.1:8976` 使用独立 Chrome 会话实跑。旧件已装随同一 Soul 交割，卸下时取消不收费也不改变原穿戴，确认卸下后仍在衣柜且拦新装。收纳件交给买方，取回件留卖家。原 Product 拦新发，兼容新 Product 可直发。将取回后的 V1 Item 放到同钱包新生成的 `SOUL-00112` V2，显示 `Different Maker or release` 并禁选。三笔 Soul 买入均为 14 demo USDC，卖家和买家报价的交付快照逐项相同。JSON 保存工作副本的 HTTP 摘要和准确回执。这份构建用于提前验证流程，两轮记录等待新冻结。 [实跑断言](evidence/working-tree-diagnostic.json)
