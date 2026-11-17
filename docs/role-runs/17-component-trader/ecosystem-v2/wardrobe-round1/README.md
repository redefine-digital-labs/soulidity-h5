# 角色 17 · 付费 Pack、装备归属与交割首跑

| 项目 | 记录 |
| --- | --- |
| 测试构建 | 2026-11-17 从 `codex/ecosystem-v2-integration` 复制的预冻结 `dist`。复制时集成工作树基点为 `d7345b1`，构建含当时的实现改动。 |
| 入口 | 本次实跑 `http://127.0.0.1:8967/#/so/mine/souls`。角色 17 专项脚本会在独立浏览器加载同源历史场景，从 Soul 详情起跑。 |
| 指纹 | `app.js` SHA-256 `ef3d5d462029801818ca4319efa83f011d96abf9b68aa42036078cf9a9c5c6a2` |
| 钱包 | A 为 OC Owner，B 为 Market Buyer。演示账本的签名、付款、成交、失败和回执可读回。 |
| 结果 | [390 像素](mobile.json)与 [1440 像素](desktop.json)双钱包实跑均通过。独立二审使用发布任务给出的正式冻结包与指纹。 |

## 对象和结果

| 验收项 | 已验证动作 |
| --- | --- |
| R05、J05 | A 买入 `ITEM-BODY-B` 后试穿，实例留在钱包。A 买入 `ITEM-GEAR-C` 并移入衣柜收纳，独立挂牌入口关闭。A 将 `ITEM-00114` 存入衣柜，首挂后撤单、取回钱包，再重新挂牌。 |
| J07、C01 | 卖家重挂回执 `REQ-00122`，买家成交 `REQ-00123`。两边确认画面与成交回执逐项一致。买家从同一 `SOUL-DEMO-TINY` 读回收纳中的 `ITEM-GEAR-C`、原穿戴的 `ITEM-00105`，以及付费 Pack `PACK-ARCHIVE` 的同一 `PASS-00116`。随后实际穿上该 Pack 样式。卖家钱包保留两件实例，可查询自己的挂牌回执。 |
| R07、C03 | 历史 Product `PRODUCT-00102` 与撤销回执 `REQ-00108` 源自历史版本 `05c0cea16454531ff5a633e914e33830e9aaf287`。原 `ITEM-00105` 随 Soul 交付且刷新后仍在 Gear。买家卸下前看到提示，卸下后同一件设备在衣柜中收纳，重装受当前准入限制。买家取回钱包后经独立市场卖回给 A。历史 Product 禁止新发行。 |
| C02 的 Item 边界 | B 另从 `MAKER-TINY` V2 完成一只 Soul，V1 的历史 Item 在其衣柜显示版本不匹配。V1 Soul 中卸下后的失败原因仍为准入撤销。 |

[衣柜设备独立交易门禁](02-bound-item-market-gate.jpg) · [卖家交割确认](03-seller-delivery.jpg) · [买家交割确认](04-buyer-matching-delivery.jpg) · [买家接收的穿戴与收纳](05-buyer-current-and-stored.jpg) · [撤销后新装失败](07-revoked-stored-reinstall-blocked.jpg) · [版本不匹配](09-wrong-release-blocked.jpg) · [卖家钱包](10-seller-wallet-items.jpg) · [买家实际使用付费 Pack](11-buyer-used-transferred-pack.jpg)

## 正式冻结包复跑

在包含历史样例和脚本的 H5 仓库根目录执行。令 `PREVIEW_URL` 指向发布方同一冻结包的静态预览地址，以脚本输出的 `appSha256` 和发布记录比对。

```sh
PREVIEW_URL=http://127.0.0.1:8967/ QA_WIDTH=390 JOURNEY_QA_OUTPUT=/tmp/role17-mobile node qa/component-custody-browser.mjs
PREVIEW_URL=http://127.0.0.1:8967/ QA_WIDTH=1440 JOURNEY_QA_OUTPUT=/tmp/role17-desktop node qa/component-custody-browser.mjs
```

脚本用历史账本建立初始撤销与已穿戴状态。此后的所有购买、收纳、撤单、取回、报价、成交和穿戴均从 H5 控件发起。向 [新规则验收表](https://docs.google.com/spreadsheets/d/1ul4bwOFgcwEU5rnDq1Ayd5FIpKSHDsXXF3FWCCn-OHs/edit#gid=1974111704) 交接 R05、R07、J05、J07、C03。J17 的 Physical 发行、链上消耗与链外履约另用对应部署及回执验收。
