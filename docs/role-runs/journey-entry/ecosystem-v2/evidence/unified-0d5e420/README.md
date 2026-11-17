# Pack 与公开橱窗统一候选 · 独立第二轮

产品提交 `0d5e420d8bfe4ea8b9a0705c27c4e17405c82a69`，归档 SHA-256 `b298745cc805b0495e6c9249b9d5573de4311987faef015f7676801fd0a051ab`，共 368 个文件。从发布归档复制到验收目录并独立解包，核对七项核心文件与历史橱窗验收页的归档及 HTTP 指纹。原 C03 夹具 SHA-256 为 `cbd72300bba24f5cd4e9ea6f7b61bfed3ea958b6b3367ba1207cbe34aa4349f9`。[冻结清单](freeze.json) · [独立解包与 HTTP 核对](archive-http.json) · [发布冻结回执](https://github.com/redefine-digital-labs/soulidity-h5/blob/eb663619f7b91392f844c1a12c95a95d1247f153/docs/role-runs/release-ops/ecosystem-v2/pack-showcase-candidate-0d5e420.json)

集成首轮先在 `52905` 端口确认归档及八项指纹，独立轮在 `8972` 端口另起 Chrome。两轮报告的五项运行指纹一致（含应用），17 条角色旅程与 C03 的业务读回一致。[首轮同包核对](first-round-match.json) · [集成首轮记录](https://github.com/redefine-digital-labs/soulidity-h5/blob/ffe1b2767c81cb03dde69295f699215480f565de/docs/role-runs/integration/ecosystem-v2/pack-showcase/round-1/README.md)

2026-11-17 使用 macOS 15.6 arm64、Chrome `157.0.8103.79` 与 Playwright `1.56.1`。每条旅程使用空浏览器上下文，以演示钱包走页面操作。金额单位是 **demo USDC**。C03 从原历史夹具导入旧账本，再通过浏览器继续挂牌、买入、卸下与取回。[独立 H5](http://127.0.0.1:8972/journeys/index.html)

| 复验 | 双钱包、对象与原请求 |
| --- | --- |
| 付费 Pack 门槛及购后提示 | Market Buyer 没有兼容 Soul 时无法付款，指定 OC Owner 的 Soul 同样受限，均无请求或扣费。创建两只同版 Soul 后，仅为 `SOUL-00102` 买 `PACK-ARCHIVE`。取消并续办同一 `REQ-00105`，回执 `REQ-00105/1/1` 扣 4，插入 `PASS-00106`。目标样式显示 **Available for this Soul**，点衣柜换装并刷新。另一只 `SOUL-00104` 和切回的 OC Owner 均无该目标权限。[原回执与两只 Soul](paid-pack/results.json) · [购后样式](paid-pack/04-pack-available-for-this-soul.png) |
| 手机市场 | 在 320 和 390 px，四个标签的按钮与文字均完整可见，顺序为 Souls、Collections、Components、Expansion Packs。市场说明付费 Pack 随指定 Soul 交割。[320 px](paid-pack/00-pack-market-320.png) · [390 px](paid-pack/00-pack-market-390.png) |
| C01 · 同一只 Soul 带 Pass 和开窗成交 | OC Owner 给 `SOUL-DEMO-TINY` 买 `PACK-ARCHIVE`，签后未知用原钱包查询 `REQ-00103`，回执 `REQ-00103/1/1` 只扣 4，Pass 为 `PASS-00104`。开窗后挂牌，Market Buyer 试穿公开 Maker 样式，刷新还原，账本不变。旧 13 的报价 `REQ-00118` 归档且无扣款。卖家重新挂牌 `REQ-00121` 后，买家以 14 成交 `REQ-00122/1/1`。橱窗随成交关闭，买家打开该 Soul 的衣柜，用原 Pass 切回 Pack，刷新保留。账本共一笔付费 Pack 付款。[原请求与回执](handoff-browser/18-soul-seller-receipts.json) · [试穿](handoff-browser/combined-public-preview-with-pass.jpg) · [成交后关窗](handoff-browser/combined-buyer-showcase-closed.jpg) · [买家原 Pass](handoff-browser/combined-buyer-original-pass.jpg) |
| C01 · 装备归属及卖家取回 | `ITEM-BODY-B` 实穿，`ITEM-GEAR-C` 收纳，随上述 Soul 一起交割。卖家先撤单 `REQ-00119`，再用 `REQ-00120/1/1` 取回 `ITEM-00113`，金额 0。只试穿的 `ITEM-00115` 同样留在卖家钱包。买家用 `REQ-00123` 穿收纳件，再用 `REQ-00124` 切回 Pack；两次更换各 0.02。该次 14 的成交里协议费 0.35，卖家出售价分账 12.67，另有创作者版税 0.70，钱包共读回 13.37。[双方交付清单](handoff-browser/C01-buyer-delivery.jpg) · [买家衣柜](handoff-browser/C01-buyer-wardrobe-390.jpg) · [卖家保留件](handoff-browser/C01-seller-returned-item.jpg) |
| C03 · 历史撤销 | 原 `REQ-00108` 撤销 `PRODUCT-00102`，原回执金额 0.04；补发行入口禁用。OC Owner 挂牌收到 `REQ-00109/1/1`，费用 0.02，Market Buyer 在 `REQ-00110/1/1` 支付 14。买家刷回 `SOUL-DEMO-TINY` 的原穿戴 `ITEM-00105`。卸下前提示无法重新穿戴，`REQ-00111` 卸下后只入收纳，随后 `REQ-00112` 取回到买家钱包。另演练卖家先卸下再以收纳状态交割，320 px 重装仍禁用。[旧撤销与现回执](handoff-browser/C03-receipts.json) · [原发行限制](handoff-browser/C03-revoked-issuance-blocked.jpg) · [先收纳再交割](c03-stored/results.json) |
| 橱窗对照 | Maker Creator 与 Market Buyer 检查 Wayfinder 的单图挂牌、买后开启衣柜（`REQ-00102`，两段 0.04/0.06）以及 Trail Scout 的公开试穿、原持有人关窗、成交后沿用衣柜。Trail Scout 以 14 买入（`REQ-00105`），新持有人再次挂牌（`REQ-00106`）且未开窗，访客直链仍不能试穿。[买家回执](handoff-browser/01-visitor-receipts.json) · [关闭时的访客页](handoff-browser/wardrobe-showcase-visitor-relisted-320.jpg) |

独立二轮通过 17 条角色旅程和 C03；129 步、18 处交接、47 个 H5 路由和 61 个生态目录情境通过检查，20 项模型测试通过。本轮业务复验范围内没有失败或未完成项。候选总入口保留冻结时的「当前候选待独立复验」，橱窗记录带 `9b91ed4` 的版本标记。[业务结果](product/results.json) · [专项实跑](handoff-browser/results.json) · [总入口检查](entry/entry-checks.json) · [生态目录](ecosystem/results.json) · [模型测试](model.tap) · [证据 SHA-256](sha256.json)

可从同一归档重新解包核对散列，按产品提交运行角色脚本。专项复跑使用本验收路径的浏览器脚本。 [归档检查](../../verify-dlc-freeze.py) · [Pack 门槛及手机市场](../../replay-paid-pack-access.mjs) · [同一 Soul 联跑及回执](../../replay-unified-handoff.py)

[9b91ed4 历史橱窗两轮记录](https://github.com/redefine-digital-labs/soulidity-h5/blob/c47a1ee5864d17917483bc42825fc03e7699fba8/docs/role-runs/integration/ecosystem-v2/showcase-9b91ed4/README.md) · [fa692e8 历史 Pack 两轮及市场提示问题](../frozen-fa692e8/README.md)
