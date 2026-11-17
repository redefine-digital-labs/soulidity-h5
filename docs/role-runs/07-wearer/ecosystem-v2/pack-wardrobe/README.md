# 07 · Pack 规则重启后的衣柜与双钱包交割

2026-11-17。对照产品规则 `6942c3c` 与产品经理交接 `d02c692`。本轮从 07 分支的现有衣柜改动延续，交付实装、收纳、取回和交割的角色候选与证据。原发布及旧冻结 `7ff6408` 的结果保留。[逐屏原型](../index.html#W08.02/1) · [验收与交接](../handoff.md#2026-11-17--pack-规则重启)

## 构建与两钱包

| 用途 | 精确 Git | 入口 | 实际 HTTP app.js SHA-256 |
| --- | --- | --- | --- |
| 07 角色候选 | `ccfc45dd4b6a670513c2226d5207b00a4a39758c` | `http://127.0.0.1:8949/#/so/mine` | `46692dd22b3eab41f11cf553d98e598dd9c7db491d360f2bfe08a4eadd7bc3ce` |
| 保留历史准入和撤销入口的 H5 | `05c0cea16454531ff5a633e914e33830e9aaf287` | `http://127.0.0.1:8948/#/ac/items/MAKER-TINY/v1` | `7fffc3ae87fc4492d6b918b9573d908a128b7a6d795853acf499ec94b69873ca` |

Chrome 157.0.8103.79 / Playwright。1440、390、320 各用空 Cookie 与站点存储的新浏览器上下文。每轮从 Git 归档原 `dist` 运行。A 为 OC Owner，B 为 Market Buyer，二者先后操作同一演示账本。Maker Creator 只负责历史准入和撤销。浏览器先在旧端实际发行，然后把同一测试账本交给候选操作衣柜，与旧端接续完成真实模拟撤销后，再回到候选。迁移仅把上传样式的 IndexedDB 引用对齐为两端随包提供的同一 PNG。角色与请求 ID 随各独立运行。[1440 读回](1440/readback.json) · [390 读回](390/readback.json) · [320 读回](320/readback.json)

## 同一 Soul 的衣柜与交易

`SOUL-DEMO-TINY`，`MAKER-TINY · V1`，永久开启。卖家与买家的确认页逐字比对了交付区域。

| 实例 | A 挂牌前的操作 | B 成交后的结果 |
| --- | --- | --- |
| `ITEM-00109` | 从钱包试穿。预览可见，应用被挡，实例未转入。 | 留在 A 钱包，报价不包含。 |
| `ITEM-00105` | 转入请求 `REQ-00110` 先取消，归属与修订保持，恢复原请求后收纳。从衣柜选款实装同一实例。 | Gear 保留该实例与原装配，成交后刷新读回。 |
| `ITEM-BODY-B` | 从市场购入，再转入收纳 `REQ-00116`。 | 作为收纳物随 Soul 交付。B 实际穿戴并刷新看到原 ID。 |
| `ITEM-00107` | 同已装实例来自 `PRODUCT-00102`，在撤销前转入收纳 `REQ-00111`。 | 随 Soul 交付，留在衣柜，因已撤销不能新装。 |
| `ITEM-GEAR-C` | 从市场购入、转入。首次挂牌时在清单内。A 撤单后取回钱包 `REQ-00120`。 | 重新挂牌和成交清单均无该实例。留在 A 钱包。 |

A 通过 Owned → Manage → Open Wardrobe 进入。钱包试穿、转入确认、收纳和实装均在同一 Soul 完成。转入和取回各 0.02 demo USDC。首挂 `REQ-00118` 时仍穿戴，衣柜取回按钮禁用。撤单 `REQ-00119` 后取回并重挂 `REQ-00121`。B 对照清单付 10.00（`REQ-00122`），从自己的 Owned 管理同一 Soul。穿戴、颜色、样式和装备修订未因交割重置，所有权代际加一。切回 A，旧衣柜直接入口拒绝管理。[试穿](1440/wallet-preview-without-transfer.jpg) · [转入审核](1440/transfer-confirmation.jpg) · [收纳](1440/transferred-but-not-equipped.jpg) · [首次挂牌](1440/seller-original-delivery.jpg) · [取回](1440/returned-item-in-wallet.jpg)

[卖家重挂清单](1440/seller-reviewed-delivery.jpg) · [买家确认清单](1440/buyer-same-delivery.jpg) · [成交后保持穿戴](1440/buyer-wears-inherited-instance.jpg) · [买家实装原收纳件](1440/buyer-equips-stored-component.jpg) · [原卖家取回读回](1440/seller-keeps-returned-item.jpg)

## 撤销准入

历史 Product 为 `PRODUCT-00102`，准入请求 `REQ-00103`。Maker Creator 在旧管理入口执行撤销 `REQ-00113`。随后候选中的旧 Product 控制者无法点击 Review issuance。A 与 B 刷新仍能读到历史合法穿戴的 `ITEM-00105`。B 点击 Store in Wardrobe 时先看不可再装的提示，确认后该实例留在衣柜，Gear 解除占用。已先收纳的 `ITEM-00107` 同样不能新装。B 另行取回 `ITEM-00105`（`REQ-00125`）后原实例归 B 钱包，重新转入按钮仍禁用。[新发禁用](1440/revoked-issuance-blocked.jpg) · [卸下确认](1440/confirm-removal-keeps-storage.jpg) · [收纳禁装](1440/stored-revoked-reequip-blocked.jpg)

## 可复跑验证

在仓库根目录使用归档构建，分别启动旧端 8948 和角色端 8949，然后运行以下脚本。将宽度换为 390 或 320 可复跑窄屏。账本由真实模拟 UI 创建，检查画面、同对象账本和浏览器错误。

```sh
node qa/wardrobe-custody-browser.mjs http://127.0.0.1:8949 http://127.0.0.1:8948 /tmp/wardrobe-readback 1440
npm test
```

模型 20 项通过。包含签后未知占用、归属锁、要求先转入、旧挂牌报价失败不扣款、撤单后同实例取回和交割保留装配。390 和 320 已实跑到账，另核对弹窗和库存宽度。[390 买家清单](390/buyer-same-delivery.jpg) · [320 取回结果](320/returned-item-in-wallet.jpg) · [320 卸下确认](320/confirm-removal-keeps-storage.jpg)

本角色候选的结果覆盖装备归属及交易。付费 Pack 准确 Soul 购买和随行使用由集成候选与 04／08 验证。首次集成与同包独立二审在新冻结 H5 登记。[冻结接续条件](../handoff.md#2026-11-17--pack-规则重启)

更新后的原型共有 25 个情境、64 个画面。1440、390 和 320 均从目录逐步点击验证全部按钮去向，检查截图加载及页面宽度。[原型检查](prototype-check/readback.json)

最新集成冻结包 `fa692e8` 已独立复跑，正式结果与接续见[同包复验](frozen-fa692e8/README.md)。本页仅保留角色候选 `ccfc45d` 的行为及证据。
