# 05c0cea 独立第二轮复验

2026-11-09 · **Owned 管理与交易专项通过。** 18 条角色主线、15 处产品内交接和入口回归全部通过。复验从 8771 目录启动角色，各组使用独立 Chrome 会话。资产、费用和签名均使用浏览器本地演示账本。 [8771 冻结入口](http://127.0.0.1:8771/journeys/index.html) · [逐角色和专项读回](owned-trade-05c0cea-round-2/product/product-round-2.json)

| 检查 | 独立实测 |
| --- | --- |
| Owned 的两项操作 | 在 1440、390、320px 检查空钱包、单笔、多笔和长名称。普通 Soul 和永久衣柜两种资产都实际挂牌。未挂牌行只有 Manage、Sell，已挂牌行只有 Manage、Manage listing。名称、缩略图、身份、来源、衣柜状态和挂牌价可读，长名称及两项操作都在行内。 [1440](owned-trade-05c0cea-round-2/product/portfolio-listed-ordinary-1440.png) · [390](owned-trade-05c0cea-round-2/product/portfolio-listed-ordinary-390.png) · [320](owned-trade-05c0cea-round-2/product/portfolio-listed-permanent-320.png) |
| Manage 与衣柜 | 点击 Manage 到同一 Soul。普通 Soul 撤单后从详情进入设置，完成后保持原 ID 和封面。永久衣柜挂牌时从详情 View Wardrobe 只能查看及试选，提交按钮禁用。撤单后从详情 Open Wardrobe，装备动作恢复。 [普通 Soul 撤单后](owned-trade-05c0cea-round-2/product/portfolio-ordinary-delisted-320.png) · [挂牌时只读](owned-trade-05c0cea-round-2/product/18-soul-seller-listed-wardrobe-read-only-320.png) · [撤单后可装备](owned-trade-05c0cea-round-2/product/18-soul-seller-delisted-wardrobe-can-equip-320.png) |
| Sell 与恢复请求 | 从目录 18 的挂牌步骤进入 Owned，点 Sell 直接显示同一资产的原挂牌准备表单。打开前后账本相同。取消保留原装备。用原详情流程准备 11.00 的请求 `REQ-00109`，进入钱包审核时仍无扣款或挂牌。从 Owned 再点 Sell 显示 Resume market request，返回同一请求。批准一次后产生一条收据并挂牌。 [直接准备](owned-trade-05c0cea-round-2/product/18-soul-seller-sell-before-wallet-review-320.png) · [恢复入口](owned-trade-05c0cea-round-2/product/18-soul-seller-sell-resumes-original-request-320.png) |
| Manage listing 与旧链接 | 从目录 18 的撤单和改价步骤进入 Owned。Manage listing 聚焦同一资产的交易区，实走撤单、再挂及改价为 12.25。已挂牌时旧 `/sell` 显示已挂牌及当前改价、撤单操作。撤单后旧 `/listing` 显示当前未挂牌，只提供挂牌操作。买方的旧报价零收据，按当前报价完成交易。 [交易区](owned-trade-05c0cea-round-2/product/18-soul-seller-manage-listing-controls-320.png) · [旧 Sell 地址](owned-trade-05c0cea-round-2/product/18-soul-seller-old-sell-route-listed-320.png) · [旧挂牌地址](owned-trade-05c0cea-round-2/product/18-soul-seller-old-listing-route-unlisted-320.png) |
| 钱包门禁和换手 | 实际切错钱包、断开钱包并直达两条交易地址，只看到切钱包和返回详情。断开钱包时 Owned 隐藏资产，320px 页头菜单仍在视口内。成交后卖家 Owned 移除同一 Soul，直达 `/sell`、`/listing` 仍受门禁。新持有人在 Sell 表单读到 Market Buyer，旧挂牌地址读到当前未挂牌。原封面、OC ID 和 Maker V1 随资产交付，独立 Item、Pack pass 和卖家回执仍在卖家钱包。 [断开门禁](owned-trade-05c0cea-round-2/product/02-uploader-disconnected-trade-gate-320.png) · [原持有人门禁](owned-trade-05c0cea-round-2/product/18-soul-seller-former-owner-trade-gate-320.png) · [新持有人 Sell](owned-trade-05c0cea-round-2/product/09-resale-new-owner-sell-preparation-320.png) |

目录 09/wallets 与 11/holding 均加载标为「当前 H5 实拍」的图，并从该步进入真实 Owned。买家在其中找到刚收到的 Starfarer，导入者从该行 Manage 回到原导入资产并读回来源映射。18/listing、18/delist、18/reprice 三步都点按进入 Owned。入口回归覆盖 18 个启动钱包、141 屏、22 处目录交接、47 条唯一 H5 链接和两档手机宽度。17 项模型测试通过。 [09 实拍标签](owned-trade-05c0cea-round-2/product/directory-09-resale-wallets.png) · [11 实拍标签](owned-trade-05c0cea-round-2/product/directory-11-oc-import-holding.png) · [入口读回](owned-trade-05c0cea-round-2/navigation/entry-checks.json) · [模型测试](owned-trade-05c0cea-round-2/model.tap)

补查目录画面。18 的挂牌、撤单和改价目标图分别展示 List Soul 表单、撤单成功回执、Update listing price 表单。三步文案和入口链接都已指向 Owned，目标图从进入后所见的画面开始。09/wallets 与 11/holding 的当前实拍直接显示 Owned 的 Manage 和 Sell。11/readback 仍写「逐项字段映射的详情展示待复验」。本轮已用同一导入 Soul 的 Manage 路径读回名称、说明及跳过字段，这一句属于目录文案滞后。 [18 挂牌](http://127.0.0.1:8771/journeys/index.html#18-soul-seller/listing) · [18 撤单](http://127.0.0.1:8771/journeys/index.html#18-soul-seller/delist) · [18 改价](http://127.0.0.1:8771/journeys/index.html#18-soul-seller/reprice) · [11 读回实拍](owned-trade-05c0cea-round-2/product/11-oc-import-mapped-fields-from-correct-source-320.png)

| 冻结项 | SHA-256 或 Git |
| --- | --- |
| 产品 Git | `05c0cea16454531ff5a633e914e33830e9aaf287` |
| 第一轮记录 Git | `9c5a64c` |
| 归档 | `b88458f09be2d331278cecaecd66d6a3b997cb26259f5569c9baf8d2ecdc1856` |
| `app.js` | `7fffc3ae87fc4492d6b918b9573d908a128b7a6d795853acf499ec94b69873ca` |
| `theme.css` | `abd7f55eee5c826bb9deb99ea711d56691e7c78c75e1e81ef43573265f3245b3` |
| `journeys/index.html` | `2d5c76e952445f9014d5066ed06f11e0513243f8f2f78d88c6a7820ae16683fb` |
| `journeys/catalog.json` | `917c3c878cd898932c4a013f4c25a80a9e3c07d95bb48a3db5796788a427c9b8` |
| `journeys/manifest.json` | `7218f9910ed9707dddd753e10bb81127a64cc46b4ff1d134d5b6a10cafa5a580` |

归档的 799 个文件与只读预览逐一匹配，756 项目录文件核对清单。8768 前版的归档与五项 HTTP 指纹也匹配各自的冻结清单。本次只读复验的提交包含独立脚本、结果和截图。 [8771 冻结清单](owned-trade-05c0cea-round-2/freeze.json) · [8771 指纹读回](owned-trade-05c0cea-round-2/fingerprint-readback.json) · [8768 指纹读回](owned-trade-05c0cea-round-2/prior-readback.json)

```sh
JOURNEY_OWNED_TRADE_CHECKS=1 node qa/journey-entry-round-2.mjs docs/role-runs/owned-trade-05c0cea-round-2/freeze.json
JOURNEY_URL=http://127.0.0.1:8771/ node qa/journey-entry.mjs
```
