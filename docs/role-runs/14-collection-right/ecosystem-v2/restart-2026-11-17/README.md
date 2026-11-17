# 角色 14 · 重启轮：Right 与成员 Soul 分开交割

[原型入口](../prototype/index.html#r-right-target) · [浏览器账本、版本和散列](run-7ff6408.json) · [复跑脚本](replay-right.mjs) · [验收清单映射](../acceptance-map-2026-11-17.md)

本轮补齐了两条旧冻结版证据。受让者把同一 Right 再卖给第三方，两笔成员分成各自留在成交时的持有人钱包。另发行 **0% 的永久绑定 Right**，从手机实测成员可独立成交，卖款和 Soul 作者版税正常入账。两条增量在 `7ff640852ada1efd62ec36f37b5b1da9411e75ae` 上各用全新 Chrome 账本。待验证的新 Pack 与衣柜规则按产品决定 `6942c3c`，目标稿和两轮条件见下文。

新版冻结 `fa692e8` 已有集成首轮及同包双钱包独立复验。本文保留当时执行的基线与接收卡。 [新冻结验收记录](../frozen-fa692e8/README.md)

## 旧冻结版的新增实测

从 [角色目录](http://127.0.0.1:8931/journeys/index.html#14-collection-right) 点 **打开 H5 起点**。HTTP 读回 app、theme、两套目录入口/目录及 manifest 的 7 个散列。归档 SHA-256 为 `a3da3f8687fd4df6978df1bedf869e307644f21635953165efcde01891457181`。本轮旧冻结证据和新规则候选的验收记录分开保存。所有金额为 demo USDC。

| 子情境 | 实点路径和钱包 | 可用结果 |
| --- | --- | --- |
| **Q06.20 · 受让者再次出售 Right，已入账的收益仍可提** | 1440 × 1000。Market Buyer 以 18.00 买 `COLL-ARCHIVE`（`REQ-00101`）。切 OC Owner，从成员卡买同一 `SOUL-WAYFINDER`（`REQ-00102`，12.00）。切 Market Buyer **List Collection Right**（`REQ-00103`，费用 0.02）。切 NFT Holder 以 25.00 买同一 Right（`REQ-00104`）。 | 新 Right holder 是 NFT Holder，Creator 仍是 Maker Creator，成员仍由 OC Owner 持有。NFT Holder 无 **Add member**，待提 0.00，历史 0.60 在 Market Buyer 钱包。旧订单和收入可按原钱包回查。[二次交割](screens/01-right-second-transfer.jpg) · [新钱包无历史收益](screens/02-new-holder-no-history.jpg) |
| **Q06.20 · 二次交割后的逐笔入账** | OC Owner 经 **Owned → Sell** 以 14.00 重挂同一成员（`REQ-00105`，费用 0.02）。Maker Creator 买回成员（`REQ-00106`）。NFT Holder **View royalty activity → Withdraw earnings**，确认 `REQ-00107`。切 Market Buyer 提取旧分成与 Right 卖款，`REQ-00108`。 | 最新成员 owner 回到 Maker Creator。NFT Holder 只获后笔 **0.70**，余额 75.70。Market Buyer 提取 **24.975**，由旧成员分成 **0.60** 和 Right 卖款 **24.375** 组成，余额 106.955。刷新后点原成员收入的 **Withdrawn**，仍开其原提款回执。[同一成员](screens/03-same-member-returned.jpg) · [新持有人收入](screens/04-second-holder-royalty.jpg) · [原持有人两笔收入](screens/05-former-holder-royalty-and-sale.jpg) |
| **Q07.05 · 永久绑定且费率明确为 0%** | 390 × 844 的独立账本。OC Owner **Collections → Create Collection**，设 0% 并关闭 **Collection rights are tradable**，批准存储及发行的 `REQ-00101`。从 `COLL-00102` **Add member**，发行并单独挂牌 `SOUL-00104`（`REQ-00103`）。Market Buyer 以 12.00 买成员（`REQ-00105`）。 | Right 禁售且仍归 OC Owner。新成员归 Market Buyer。成员报价 Collection 0.00、作者 0.60、卖家 11.10、协议 0.30。OC Owner 的 Activity 有实际作者款及卖款合计 11.70，没有零额 Collection 行。原编号还保留 5% 绑定对照。[绑定详情](screens/06-bound-zero.jpg) · [0% 路径报价](screens/07-bound-zero-member-quote.jpg) · [收入](screens/08-bound-zero-payout.jpg) |

失败和恢复沿用 [Q06.02–07、Q06.12–14](../coverage.md) 的历史证据。此次复位从三个角色对应的同一资产分开查账，对应原成员交易和各自提款引用。旧冻结的全站独立记录已有角色 14 入口，以上新增案例是角色侧补证，交给验收任务登记适用范围。 [旧冻结独立记录](https://github.com/redefine-digital-labs/soulidity-h5/blob/ae70f47/docs/role-runs/journey-entry/ecosystem-v2/evidence/frozen-7ff6408/product/results.json)

## 已定产品规则对应的交割目标

| 操作 | 交付清单和费用 | 权限与真正使用结果 |
| --- | --- | --- |
| **卖 Collection Right** | 审核明确同一 Right、买卖钱包、本次实际价款和未来 Collection 费率。集合成员、成员的永久衣柜、已购付费 Pack、穿戴与收纳装备、作者发行权限和旧钱包已记账收入都各自留在原处。 | Right 买家在 Collections 核对同一 Right，并从 Activity 核对新的逐笔收益。对成员衣柜仍按原 owner 判权。作者可继续新增，已发成员照原 owner 操作。 [Right 报价目标](../prototype/index.html#r-right-target) |
| **卖集合中的成员 Soul** | 卖家和买家确认页共用同一交付清单。现有兼容样本中的永久衣柜、绑定该 Soul 的已购付费 Pack、衣柜内穿戴及收纳实例随同一个 Soul，保留当时有效的穿戴。仍在或已取回卖家钱包的实例留卖家。付款前逐项校验对象与费用，Collection 分成单列。 | 买家从 Owned **Manage** 打开同一个成员和衣柜，能使用已购付费 Pack。原钱包可查原 Pack 付款和销售回执。成交时的 Right holder 收 Collection 分成。Collection Right 与作者发行资格保持原归属。 [卖家审核目标](../prototype/index.html#r-sell-target) · [买家审核目标](../prototype/index.html#r-buy-target) |

目标图借用冻结版 UI 审核组件和 Wayfinder 数据，新增块用于评审信息结构。实际付费 Pack 适配、实例编号与版本须由新候选夹具提供。已开衣柜保留，**Q06.18** 历史测试中的「挂牌清空上传样式、买后再穿」仅记录 `05c0cea` 的行为。对于新规则下已穿戴的装备实例，验收要观察交割后继续穿戴。上传样式与独立装备实例有不同来源，新版本若仍在挂牌时清空上传样式，应单独核对当前搭配承诺，不用「独立实例已交割」替代。

## 接收新版候选后怎么验

1. 用三个演示钱包同账本接续。A 为带兼容 Collection 成员的卖家，B 为该成员买家，C 为 Right 持有人。第二次交易把 C 的可转移 Right 交给 A 或另一个钱包，原作者和成员 owner 保持。用一个绑定 Right 作禁售对照。同一测试内两侧读回分别用原钱包完成。
2. 集成提供可复跑入口及已定规则的样本。样本应含 **Collection ID／Right ID／成员 Soul ID**、目标 Maker 与 Release、该成员专属的已购付费 Pack、三件装备（穿戴、收纳、已取回钱包）及过去已穿戴后撤销的独立对照。由 13 衔接原发行回执，07/09/18 和集成给出衣柜、挂牌及接管样本，04/08 给出兼容付费 Pack 的购买来源。若产品还不能让相应 Maker 来源成为 Collection 成员，Right 旅程和兼容 Soul 的现有 Pack 旅程分别执行，组合用例记录具体缺口。
3. 先准备成员报价，模拟 Right 换手后回原请求。H5 和候选合约的报价快照规则仍需按 I14-02 核对。遇到取消、错钱包、过期、未知或未索引，查原请求和余额后再决定重审。交割完成后逐笔核对两个对象、实际收款人和回执，确认同一余额不会重复增加。
4. 集成登记新候选提交、冻结归档与 SHA-256、入口/应用/目录指纹和首轮结果。独立验收在 **同一冻结包** 新建浏览器，复点目录并切换买卖钱包、持有人和作者，核对原 Pack、当前穿戴、收纳、已取回物和收益。标记 1440/390/320 的可读性及失败回归，统一更新 Drive 的 R01/R04/R05/R07/R09、J12/J07、C01/C03/C09 和 A01–A05。未提供该新冻结包时继续保留待验状态。 [独立双钱包执行单](https://github.com/redefine-digital-labs/soulidity-h5/blob/baa9ada/docs/role-runs/journey-entry/ecosystem-v2/soul-dlc-acceptance.md)

复跑旧冻结增量。在角色工作树根目录执行下列命令。HTTP 服务由集成在 8931 提供，也可在本地用原归档解包后的 site 并通过 `ROLE14_ORIGIN` 指定地址。脚本会刷新本目录的旧冻结截图和账本。

```sh
ROLE14_FREEZE=../ecosystem-v2-integration/outputs/ecosystem-v2-7ff640852ada1efd62ec36f37b5b1da9411e75ae \
  node docs/role-runs/14-collection-right/ecosystem-v2/restart-2026-11-17/replay-right.mjs
```
