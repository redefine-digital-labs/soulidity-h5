# 角色 14 · fa692e8 冻结 H5 验收

[角色目录](http://127.0.0.1:8933/journeys/index.html#14-collection-right) · [Wayfinder 专项运行账本](run-fa692e8.json) · [Right 转移与绑定回归账本](right-regression/run-fa692e8.json) · [交割界面原型](../prototype/index.html#r-right-target)

依据产品决定 `6942c3c54d2c2b8a7663789d860715e2a1765962`。产品提交 `fa692e894aa3e8ac562912f68478d678920de0a7`，冻结归档 SHA-256 为 `f3c874086a654c85add32692402f0603e16638cb7681260b6c750a99bcdc452c`，共 352 个制品文件。本角色从真实目录入口进入，在干净 Chrome 上下文内用 H5 建立样本，回执及资产归属从同一演示账本读回。脚本校验原归档和七项 HTTP 内容指纹。金额均为 demo USDC。 [冻结清单](https://github.com/redefine-digital-labs/soulidity-h5/blob/7acdf1668967932bc88de1d7343e464dc5f74af4/docs/role-runs/integration/ecosystem-v2/soul-pack/freeze.json)

## 两轮证据

| 执行 | 核对范围 |
| --- | --- |
| 集成首轮 | 角色 14 从目录进入，买 `COLL-ARCHIVE`、成交成员、提取 0.60。C01 由两个钱包完成 Pack 和衣柜交割，验证照原样交付、错期报价门禁及买家实际使用。 [首轮报告](https://github.com/redefine-digital-labs/soulidity-h5/blob/7acdf1668967932bc88de1d7343e464dc5f74af4/docs/role-runs/integration/ecosystem-v2/soul-pack/round-1/product.json) |
| 验收分支独立第二轮 | 对原归档另解包、另启回环端口和 Chrome 上下文。七项指纹相符。角色 14 仍提取 0.60。C01 的 A（OC Owner）与 B（Market Buyer）核对同一清单，分别读回库存和原付款。独立轮另复验 C03 已撤销 Item 的穿戴和收纳交割，以及不同 Soul 的购买门禁。 [独立复验报告](https://github.com/redefine-digital-labs/soulidity-h5/blob/ca3bbb2a2c9ff64dac4d1cf339b42d0bc785cc1d/docs/role-runs/journey-entry/ecosystem-v2/evidence/frozen-fa692e8/README.md) · [独立运行明细](https://github.com/redefine-digital-labs/soulidity-h5/blob/ca3bbb2a2c9ff64dac4d1cf339b42d0bc785cc1d/docs/role-runs/journey-entry/ecosystem-v2/evidence/frozen-fa692e8/product/results.json) |
| 角色 14 专项 | Q06.21 把两单放在同一个 Wayfinder 的账本里，先交割 Right，再由成员原 owner 独立挂牌并卖出。Q06.20 和 Q07.05 也在本冻结上新建账本重跑。独立轮的 C01 用 Starfarer，Wayfinder 专项由角色 14 执行。 |

## Q06.21 · Wayfinder 的两笔交割

| 步骤 | 角色、对象与结果 |
| --- | --- |
| 配置成员 | Maker Creator 撤下 `SOUL-WAYFINDER` 的种子挂牌并开通永久衣柜，发布原来源 `MAKER-00104 V1`。Market Buyer 发布兼容 `PACK-00107`。Maker Creator 支付 4.00（`REQ-00108`），获得 `PASS-00109` 并实穿 Pack 样式。另发行三件独立装备。穿戴 `ITEM-00114`，收纳 `ITEM-00116`，把此前转入的 `ITEM-00118` 取回钱包（`REQ-00122`）。 [Pack 付款回执](screens/01-paid-pack-for-member.jpg) |
| Right 单独转手 | NFT Holder 从 Market Buyer 买 `COLL-ARCHIVE`（`REQ-00124`）。付款 25.00，其中卖款 24.375、协议费 0.625。回执交付 Right，成员记录及两件衣柜库存归属读回一致。NFT Holder 初始可提款 0.00，无 Add member 且直接进入衣柜会被拦截。Maker Creator 仍有 Add member。 [Right 买家审核](screens/02-right-only-review.jpg) |
| 成员独立成交 | Maker Creator 经 **Owned → Sell** 挂同一 Soul（`REQ-00125`），OC Owner 买入（`REQ-00126`）。卖家审核、买家确认和成交回执都列同一永久衣柜、已购 Pass、原穿戴和原收纳。原穿戴在挂牌期间和成交后保留。已取回件留在 Maker Creator 钱包。12.00 的付款拆为卖家 10.50、Soul 作者 0.60、Right holder 0.60 和协议 0.30。 [卖家审核](screens/03-member-seller-manifest.jpg) · [买家审核](screens/04-member-buyer-manifest.jpg) |
| 交付后使用与查账 | OC Owner 从 **Owned → Manage → Open Wardrobe** 进入同一成员。390px 刷新读回原穿戴与收纳，实际换上既有 Pack 的 Relay overlay 并再次刷新，账本只有原付费 Pack 请求。原 owner 的衣柜直达入口被拦截，仍能用原钱包查看付款回执。NFT Holder 从活动页找到 `REQ-00126` 对应 0.60，在 `REQ-00128` 提取。 [买家衣柜](screens/05-member-buyer-inherited.jpg) · [买家实穿 Pack](screens/06-buyer-used-existing-pack.jpg) · [新持有人收益](screens/07-right-holder-member-royalty.jpg) |

## Right 权限及逐笔收益回归

- **Q06.20 可转让**。同一个 `COLL-ARCHIVE` 经 Market Buyer 再卖给 NFT Holder。更换持有人前后各成交一次 `SOUL-WAYFINDER`。先前 0.60 留在 Market Buyer 钱包，和其 Right 卖款 24.375 一起提取。NFT Holder 只提取后笔 0.70。逐条证据可追溯到对应成交和提款回执。 [旧钱包账单](right-regression/screens/05-former-holder-royalty-and-sale.jpg) · [新钱包账单](right-regression/screens/04-second-holder-royalty.jpg)
- **Q07.05 永久绑定**。390px 发行 0% 的 `COLL-00102`，Right 禁止买卖，成员 `SOUL-00104` 仍可独立成交。Soul 作者收入 0.60，成员卖款 11.10，集合收益账本无零额流水。 [绑定详情](right-regression/screens/06-bound-zero.jpg) · [成员报价](right-regression/screens/07-bound-zero-member-quote.jpg) · [成交收益](right-regression/screens/08-bound-zero-payout.jpg)

验收分支另登记了付费 Pack 市场页沿用钱包访问说明的问题 **PACK-UI-01**。正式版提示修复待集成回归。角色 14 的旧报价持有人变更重审、真实链上结算及已有界面差异继续按交接单跟踪。 [验收问题](https://github.com/redefine-digital-labs/soulidity-h5/blob/ca3bbb2a2c9ff64dac4d1cf339b42d0bc785cc1d/docs/role-runs/journey-entry/ecosystem-v2/evidence/frozen-fa692e8/pack-market-copy/README.md) · [角色交接](../handoff.md)

## 复跑

在角色分支根目录执行。集成服务默认地址为 8933。也可解包后在独立本地端口提供同一 H5，通过 `ROLE14_SITE` 和 `ROLE14_ORIGIN` 指定解包目录和服务地址。两次运行分别生成独立账本与实拍。

```sh
export ROLE14_FREEZE=../ecosystem-v2-integration/outputs/soul-pack-fa692e894aa3e8ac562912f68478d678920de0a7
node docs/role-runs/14-collection-right/ecosystem-v2/frozen-fa692e8/replay.mjs

ROLE14_ORIGIN=http://127.0.0.1:8933 \
ROLE14_EXPECTED_COMMIT=fa692e894aa3e8ac562912f68478d678920de0a7 \
ROLE14_OUTPUT=docs/role-runs/14-collection-right/ecosystem-v2/frozen-fa692e8/right-regression \
  node docs/role-runs/14-collection-right/ecosystem-v2/restart-2026-11-17/replay-right.mjs
```
