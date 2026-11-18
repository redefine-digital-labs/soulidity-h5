# 装备工坊与单件首发

2026-11-18，Chrome 157 在本机集成 H5 完成页面实测。构建指纹为 `d5ffba56b3848fd469149c7dd9878082afc4e17ee112074161ca9bec6abc79c3`。

| 用户操作 | 实际结果 |
| --- | --- |
| Creator Studio → New Item，选择 TINY V1 的 Gear | New Maker 与 New Item 为并列入口。使用已有的 Phantom Scope 与 Expedition Gear 两张素材，预览两种 Style，将发行总量设为 3。[入口](01-creator-studio.png) · [Style 与试穿](02-product-styles.png) |
| Maker 工作台 → Mint bonus | 为已发布 V1 选择同版本的 Product 与 Expedition visor Style。刷新后仍显示这一赠品。供应量由实际发行共享。[赠品配置](03-maker-bonus.png) |
| 选择一个 Style，分别定向、公开免费、定价发行 | ITEM-00104 直接交给 OC Owner，ITEM-00106 由 Market Buyer 免费认领，ITEM-00108 以 6 demo USDC 上架。每件均只包含选定的一种 Style。[定价发行确认](04-fixed-listing-review.png) |
| 再尝试发行同一 Product | 已发行 3 件，达到上限，发行按钮停用。[用尽的供应量](05-edition-complete.png) |
| Market Buyer 买下 ITEM-00108，再次以 4 demo USDC 挂牌；OC Owner 接手 | 两次交易均沿用同一 Item ID、相同 PNG 与 Phantom scope Style。接手后刷新，持有人为 OC Owner，挂牌价清空，产品发行数量仍为 3。[转售后详情](06-resold-instance.png) |

本次浏览器测试使用站内演示钱包。实际供应扣减、回读与浏览器错误记录见[测试结果](result.json)，重跑命令为 `node docs/item-custody/workshop/replay.cjs http://127.0.0.1:8979/ /tmp/workshop-evidence`。另外三项模型回归覆盖旧多样式实例的迁移、库存不足以及两次申请争用最后一件。[模型回归](../../../qa/workshop-issuance.test.mjs)
