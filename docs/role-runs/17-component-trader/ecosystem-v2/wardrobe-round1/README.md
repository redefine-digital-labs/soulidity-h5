# 角色 17 · 付费 Pack、装备归属与交割首跑

| 项目 | 记录 |
| --- | --- |
| 测试构建 | 2026-11-17 从 `codex/ecosystem-v2-integration` 复制的预冻结 `dist`。复制时集成工作树基点为 `d7345b1`，构建含当时的实现改动。 |
| 入口 | 本次实跑 `http://127.0.0.1:8967/#/so/mine/souls`。角色 17 专项脚本会在独立浏览器加载同源历史场景，从 Soul 详情起跑。 |
| 指纹 | `app.js` SHA-256 `ef3d5d462029801818ca4319efa83f011d96abf9b68aa42036078cf9a9c5c6a2` |
| 钱包 | A 为 OC Owner，B 为 Market Buyer。演示账本的签名、付款、成交、失败和回执可读回。 |
| 结果 | [390 像素](mobile.json)与 [1440 像素](desktop.json)双钱包实跑均通过。正式归档已完成集成首轮和独立二审，记录见下。 |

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

## 集成提交专项复跑

从集成源码提交 `fa692e894aa3e8ac562912f68478d678920de0a7` 单独检出并构建，`app.js` 与该提交所记录的产物逐字节一致。角色 17 在独立 Chromium 会话验证了 [320](fa692e8/320.json)、[390](fa692e8/390.json)、[1440](fa692e8/1440.json) 三种宽度。卖家从 Owned 的 Sell 和 Manage listing 操作。买家成交后从 Owned 的 Manage 进入同一 Soul，刷新读回。原持有人访问衣柜深链时要求切换到当前持有人。

两边交割清单文字一致，卖家请求、买家请求和成交回执的结构化清单也一致。付费 Pack `PASS-00116` 到买家后实际应用于 Gear。历史撤销装备取回后另售的回执为 `REQ-00130`。截图中的页面没有横向溢出，320 像素的支付按钮随审核弹窗滚动可达。

| 文件 | SHA-256 |
| --- | --- |
| `app.js` | `d46ba3e3a9fda10750becf9acf6043ffb57df8dab7919bfe00f0cfd2fabb23e0` |
| `theme.css` | `ce8ed98bf032387711eb2cae32766eb33f4821af6ede5f6358364d52b02e73ae` |
| `index.html` | `10d414dcb00bf8a1008474f53d15d5ef1d1f3ca96e672000d74e688d34d36020` |
| `journeys/index.html` | `e21547526e0767270f974cf9eefa207e351cb257aa7f00d2d88ac2b2f3a00a63` |
| `journeys/catalog.json` | `15277862bd06484d06ec2199daba42617ada30baae942e1d51b0b87d32e45df6` |
| `journeys/manifest.json` | `a0ae4f7d7071a86bae624fdecb20aa7984a75d4491e73f8e07aa08c6634cb2da` |

[320 宽度挂牌确认](fa692e8/seller-320.jpg) · [C03 卸下前提示](fa692e8/c03-removal-confirmation.jpg) · [集成首轮入口](https://github.com/redefine-digital-labs/soulidity-h5/blob/fa692e894aa3e8ac562912f68478d678920de0a7/docs/role-runs/integration/ecosystem-v2/soul-pack/README.md)

## 两轮正式验收

产品 Git 为 `fa692e894aa3e8ac562912f68478d678920de0a7`，正式归档 SHA-256 为 `f3c874086a654c85add32692402f0603e16638cb7681260b6c750a99bcdc452c`。集成首轮和独立二审在同一归档上通过。独立验收另补测 320 像素下历史撤销实例处在收纳时的交割与新装门禁。[两轮验收记录](https://github.com/redefine-digital-labs/soulidity-h5/blob/5945b4538034ec433ba64531729498d98b11fa52/docs/role-runs/journey-entry/ecosystem-v2/evidence/frozen-fa692e8/README.md)

角色 17 另用同归档回环入口复跑 390 像素，售后取回独立成交 `REQ-00130`。[冻结 H5 入口](http://127.0.0.1:8933/journeys/index.html#17-component-trader) · [正式归档专项结果](fa692e8/official-archive-390.json)
