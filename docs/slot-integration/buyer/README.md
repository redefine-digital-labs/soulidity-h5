# 装备买家 · 完整 H5 两轮实跑

2026-11-18，在独立空白 Chrome 会话完成。两轮使用同一完整 H5 构建，app.js SHA-256 为 `3c0954a07c9c8abf46226d748f6fd9dbfb7e87c4ea5dace75f34ae7e73e03dbb`，脚本在每轮开始与结束核对脚本指纹。原有市场、原 My Souls、衣柜、交易钱包与 Pack 使用同一浏览器演示账本。余额、所有权、Item ID、穿戴槽和图层像素均有实际读回。

| 轮次 | 购买和交接 | 付款前到实装 |
| --- | --- | --- |
| 1440 × 940 桌面 | Market Buyer 没有兼容 Soul 时保留收藏购买。切 OC Owner，从市场 Components 打开 `ITEM-GEAR-C`，预览、支付 2.50 demo USDC，收到原实例。购买 `REQ-00101`，实装 `REQ-00102`。 | 从 My Souls 的 Manage 打开 Wardrobe，Gear 中试穿；取消钱包前复核后状态原样，随后确认 Wear and save。刷新仍穿戴该件，钱包预览与刷新后的当前穿戴图像 SHA-256 相同。 |
| 390 × 844 手机 | Market Buyer 发布第三方 `PRODUCT-00102` `REQ-00101`，发行 `ITEM-00104` `REQ-00103` 并以 5.50 挂牌 `REQ-00105`。OC Owner 在原市场选择同一件，合成预览后购买 `REQ-00106`。 | 从 My Souls 打开同一 Soul，Wallet items 中试穿并实装 `REQ-00107`。重开衣柜获得同一 Item、持有人及托管 Soul ID，图像像素与购买前预览完全一致。 |

两轮同时验证 Components → Equipment slots、Item → 精确 Gear 规格、Market → Packs → Archive Expedition Pack → TINY V1 Gear。试穿前后比较完整账本，确认预览独立于交易操作。未出现浏览器页面错误或横向溢出。

**桌面实拍**　[购买前试穿](round-1/01-before-buy-try-on.jpg) · [成交回执](round-1/02-purchase-receipt.jpg) · [刷新后的衣柜](round-1/03-equipped-after-refresh.jpg) · [Pack 进入 Gear 规格](round-1/04-pack-to-gear-spec.jpg) · [逐项读回](round-1/readback.json)

**手机实拍**　[第三方装备购买前试穿](round-2/01-before-buy-try-on.jpg) · [买家成交回执](round-2/02-purchase-receipt.jpg) · [同一实例实装](round-2/03-equipped-after-refresh.jpg) · [Pack 进入 Gear 规格](round-2/04-pack-to-gear-spec.jpg) · [逐项读回](round-2/readback.json)

在已安装 Playwright 与 Chromium 的仓库根目录运行 `node docs/slot-integration/buyer/replay.cjs <完整H5地址> <输出目录>`，可通过 `SLOT_CHROME` 指定 Chrome。脚本经页面控件创建状态；读取浏览器账本用于断言。
