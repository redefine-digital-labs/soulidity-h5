# 09 · 付费 Pack 与衣柜交割

2026-11-17。工作树 `09-resale`，分支 `codex/role-09-resale`。产品提交 `5105ff79f33a6f8886a01cdc15fac691dbecdc05`。按设计 `6942c3c` 的《Soul、Pack、衣柜与交割》和产品经理交接 `d02c692` 执行。实现沿用已有 H5 导航、原素材、Wardrobe、确认弹窗和现有回执。历史版本在原报告中可查。[产品规则](https://github.com/redefine-digital-labs/soulidity-h5/blob/6942c3c/docs/ecosystem-roles/Soul-Pack-%E8%A1%A3%E6%9F%9C%E4%B8%8E%E4%BA%A4%E5%89%B2.md) · [本分支冻结记录](freeze.json) · [新版原型](../index.html#M03.08/1)

## 两个钱包从确认走到可用

| 步骤 | H5 结果 | 证据 |
| --- | --- | --- |
| A 购买和准备 | OC Owner 给已存在的 `SOUL-DEMO-TINY` 单独支付 4.00 demo USDC 购买 `PACK-ARCHIVE`。普通分支得到 `PASS-00102`。转入并穿戴 `ITEM-BODY-B`，另将 `ITEM-GEAR-C` 放入衣柜收纳。历史分支的 Gear 由旧撤销实例占用，Body 放入收纳。 | [卖家挂牌清单](evidence/desktop/paid-pack-seller-delivery.jpg) |
| A 撤单、取回、重新挂牌 | 初次挂牌保留装配并锁住衣柜。A 撤单后取回 `ITEM-GEAR-C`，再以 11.25 挂牌。该件不在新交付清单。B 的旧购买请求提示挂牌已变，无付款和回执，返回同一 Soul 重新报价。 | [卖家确认](evidence/mobile/revoked-seller-delivery.jpg) · [原钱包中的取回件](evidence/mobile/revoked-seller-wallet.jpg) |
| B 核对并成交 | Market Buyer 审核与 A 相同的交付清单，包括永久衣柜、付费 Pack、实例 ID、收纳、实装和版本。钱包审核再次显示同一内容。B 签后未知，刷新查原交易，仅一次扣款 11.25。交易前后的 Soul ID、OC ID、封面、衣柜定义和现装对得上，回执保留交付快照。 | [买家报价](evidence/desktop/paid-pack-buyer-delivery.jpg) · [成交回执](evidence/desktop/paid-pack-buyer-receipt.jpg) |
| B 真正用起来 | 回执 → My Souls → Owned → Manage → Open Wardrobe。在普通分支看到 Body 原实例和原 Pack Gear。主动卸下 Gear 后，选已有 Pack 样式重新穿戴并刷新。原 Pass 未变，也没有新购买。历史分支另外读回 Body 收纳及 Gear 旧装。 | [实际使用原 Pack](evidence/desktop/paid-pack-buyer-pack-in-use.jpg) · [历史分支收纳](evidence/mobile/revoked-buyer-wardrobe-body.jpg) |
| B 对历史撤销实例继续使用与退出 | C03 原 `PRODUCT-00102 / ITEM-00105 / REQ-00108`。旧账本的实际穿戴原属钱包，A 在挂牌前明确将实例转入衣柜，原槽不变。B 收件刷新后同一实例仍穿在 Gear。B 主动卸下前看到提示，随后在收纳中看到同一实例、Select Style 禁用。旧 Product 新发行仍被拦截。B 可以换用同一 Soul 的 Pack。 | [旧穿戴延续](evidence/mobile/revoked-buyer-revoked-still-worn.jpg) · [卸下提示](evidence/mobile/revoked-buyer-revocation-warning.jpg) · [禁再装](evidence/mobile/revoked-buyer-revoked-reinstall-blocked.jpg) · [禁新发行](evidence/mobile/revoked-revoked-issuance-blocked.jpg) |
| A 复核剩余和回执 | A 的 Components 有取回的 Gear，没有已经随 Soul 交付的 Body。A 能打开自己的 Pack 买入回执，访问 B 的收件请求或旧衣柜写入入口时要求相应钱包。 | [卖家钱包](evidence/desktop/paid-pack-seller-wallet.jpg) |

| 场景 | Pack 买入 / Pass | 原挂牌 → 撤单 → 新挂牌 | B 的旧请求 → 成交 |
| --- | --- | --- | --- |
| 空账本 | `REQ-00101 / PASS-00102` | `REQ-00109 → REQ-00111 → REQ-00113` | `REQ-00110 → REQ-00114/1/1` |
| C03 历史账本 | `REQ-00109 / PASS-00110` | `REQ-00116 → REQ-00118 → REQ-00120` | `REQ-00117 → REQ-00121/1/1` |

角色首审在 1440 × 1000 运行。另将同一提交归档、解到新目录，以相同 HTTP 指纹再开全新浏览器上下文，390 × 844 和 320 × 844 均走完两条主线。H5 的历史分支从 05c0cea 保存的指定夹具载入，其余交易由界面实际确认；普通场景从空账本开始。两条都验了错钱包、旧报价、签后未知和刷新。本分支模型测试 18 项通过。全站集成候选的正式独立二审由验收任务使用其冻结包登记。[桌面记录](evidence/desktop/result.json) · [390 记录](evidence/mobile/result.json) · [320 记录](evidence/narrow/result.json)

## 全站冻结复跑

集成提交 `fa692e894aa3e8ac562912f68478d678920de0a7` 的新冻结归档已单独解包，SHA-256 为 `f3c874086a654c85add32692402f0603e16638cb7681260b6c750a99bcdc452c`。从回环 18912 读回七项 HTTP 指纹，使用该提交的 `qa/journey-integrated.mjs` 启动全新浏览器上下文，独立于集成首轮的环境和数据。角色 09、18 与 C03 均通过本次专项复跑。Drive 的 A02/A03 汇总由验收任务签收。[全站冻结清单](evidence/integrated/freeze.json) · [三项复跑原始结果](evidence/integrated/results.json)

- **C01 / J07**。A 为 `SOUL-DEMO-TINY` 买 `PASS-00104`（`REQ-00103`），其同钱包另一只兼容 Soul `SOUL-00102` 不能使用此 Pass。撤单后，A 取回 `ITEM-00113`，并保留仅试穿的 `ITEM-00115`。新挂牌 `REQ-00121`，B 的旧请求 `REQ-00118` 失效。本次交付用 `REQ-00122`，回执与挂牌清单保持一致。B 从 Manage 读回原 Body `ITEM-BODY-B` 和收纳 `ITEM-GEAR-C`，实际穿戴该收纳件后用原 Pack 恢复 Gear。A 保留原 Pack 回执并提取 13.37 demo USDC。[卖家确认](evidence/integrated/C01-seller-delivery.jpg) · [买家确认](evidence/integrated/C01-buyer-delivery.jpg) · [实穿收纳件](evidence/integrated/C01-buyer-used-stored-item.jpg) · [买家衣柜](evidence/integrated/C01-buyer-wardrobe-readback.jpg)
- **C03 / R07**。`ITEM-00105` 保留原已撤销的穿戴，B 用 `REQ-00110` 收件。卸下后回到衣柜并被禁止再装，后来可取回至当前钱包，原 Product 的新发行保持禁用。集成版对符合唯一对象、同持有人判定的旧穿戴做迁移，本分支 `5105ff7` 采用原持有人显式转入流程。两次测试分别使用对应构建和迁移路径，普通旧钱包 Pack 资格的迁移仍待产品决定。[集成后旧穿戴](evidence/integrated/C03-buyer-inherited-original-worn-item.jpg) · [禁再装](evidence/integrated/C03-removed-and-reinstall-blocked.jpg)
- **原请求恢复**。09 的 Wayfinder 原买入请求 `REQ-00101` 随改价失效。B 刷新后查询新签的 `REQ-00103`，同一对象签收。角色 09 入口复核 1440、390、320 布局，并按角色脚本宽度运行主线。[复跑原始结果](evidence/integrated/results.json)

新增原型画面在 1440、390、320 实际检查导航、按钮去向、图片加载和横向宽度。[页面确认稿](evidence/prototype/M03.08-3-1440.png) · [买家衣柜稿](evidence/prototype/S10.06-2-390.png) · [撤销门禁稿](evidence/prototype/S10.07-2-320.png) · [原型检查](evidence/prototype/result.json)

## 接续与复跑

从仓库根运行，归档内入口 `/#/so/mine`，买家可从 `/#/so/market` 打开同一标的。浏览器脚本启动独立上下文，读回 HTTP 指纹、报价、装备、原请求以及钱包余额。

```sh
git -c tar.umask=0022 archive --format=tar.gz 5105ff79f33a6f8886a01cdc15fac691dbecdc05 dist > /tmp/role09-preview.tar.gz
mkdir -p /tmp/role09-preview
tar -xf /tmp/role09-preview.tar.gz -C /tmp/role09-preview
python3 -m http.server 18910 --bind 127.0.0.1 --directory /tmp/role09-preview/dist
```

```sh
PREVIEW_URL=http://127.0.0.1:18910/ VIEWPORT_WIDTH=390 \
APP_SHA=267201fa6d1682ecc1a3339cb8cfe8f770aa310c1bc843006aa0f11e28df2f32 \
JOURNEY_QA_OUTPUT=/tmp/role09-replay node qa/soul-pack-buyer.mjs
```

集成优先核对契约。付费 Pack 通过 `soul.packPasses[packId]` 绑定精确 Soul；装备通过 `item.wardrobeSoulId` 记录实际归属；Seller Sell、Buyer 审核、签名及交割回执使用 `deliveryManifest` 的同一份快照，撤单解锁后才可修改。旧钱包 Pack 购买回执继续可读，付款与具体 Soul 的历史迁移或补偿待产品决定。仍处于钱包的旧实例要由原持有人确认转入或先卸下，避免卖家在旧账本里无意交付钱包物件。新买家的仓库可用原付费 Pack，无需重新购买。独立 Maker/免费 Pack 权益按当前资格校验。

与 04/08 的 Pack 购买、07 的衣柜操作、17 的独立交易、18 的挂牌实现有共享代码。合并时保留一套账本和同一交付快照。按 R04、R05、R07、J05–J07、C01、C03、U02、U05、U06 和 A01–A05 复验。正式验收可以在全站归档上使用已实际运行的集成脚本和相同断言，统一核对后回填 Drive。[与历史覆盖的索引](../coverage.md) · [操作入口与验收边界](../handoff.md)
