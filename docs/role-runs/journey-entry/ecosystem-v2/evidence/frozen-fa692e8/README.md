# 付费 Pack、衣柜与交割 · 两轮冻结验收

**`fa692e8` 的模拟 H5 业务实跑通过，Pack 市场提示需修正。** 第一轮由集成执行，第二轮从原冻结归档独立解包、另开回环端口和 Chrome 157.0.8103.79 的干净上下文。两轮浏览器业务报告的五项文件指纹一致，各通过 17 条角色旅程和 C03。独立轮复核了 352 个制品文件的数量、原归档 SHA-256、七项关键文件及 HTTP 指纹。在同一份制品上再跑付费 Pack 精确购买和 320px 的历史撤销收纳交割。旧版 `7ff6408` 的结论和原记录保留。

| 项目 | 版本与可复查输入 |
| --- | --- |
| 产品与执行脚本 | Git `fa692e894aa3e8ac562912f68478d678920de0a7`。使用同提交的 qa/journey-integrated.mjs、qa/journey-entry.mjs、qa/ecosystem-entry.mjs 和 qa/model.test.mjs。 |
| 规则 | `6942c3c54d2c2b8a7663789d860715e2a1765962` 与产品经理交接 `d02c6925a3e8fc4666407553e47e481622207b42`。 |
| 冻结归档 | `f3c874086a654c85add32692402f0603e16638cb7681260b6c750a99bcdc452c`。C03 历史夹具从产品 Git 提取，SHA-256 `cbd72300bba24f5cd4e9ea6f7b61bfed3ea958b6b3367ba1207cbe34aa4349f9`。 |
| 两轮证据 | [集成业务实跑](round-1/product.json) · [集成角色目录](round-1/entry.json) · [独立归档校验](readback.json) · [独立实跑](product/results.json) · [退出状态](status.json) |

[同一冻结 H5 入口](http://127.0.0.1:8933/journeys/index.html) · [冻结清单](freeze.json)

| 规则与用户旅程 | 独立实跑读回 |
| --- | --- |
| R04/J06/C04 · 先持有后买 | 无兼容 Soul、错钱包和错版均受限。在独立 390px 用例中 Market Buyer 由 Player 完成两只兼容 Soul，给 `SOUL-00102` 单独购买 `PACK-ARCHIVE`。取消并续办原 `REQ-00105`，只扣 4.00 demo USDC，得到 `PASS-00106`。同钱包的 `SOUL-00104` 仍需独立购买。购后从同一 Soul 的衣柜实装且刷新读回。主线另实跑已签未知、错钱包被挡，原钱包查询一次后只生成原收据。 [独立购买](paid-pack/results.json) · [错版](product/C02-wrong-version-pack-purchase-blocked.jpg) |
| R05/J05/J07/C01 · 衣柜与买卖 | OC Owner A 给 `SOUL-DEMO-TINY` 购买 `PASS-00104`。实穿 `ITEM-BODY-B`、收纳 `ITEM-GEAR-C`、只试穿 `ITEM-00115`，另将 `ITEM-00113` 先收纳再从衣柜取回。A 先挂、撤单并取回后重新挂牌，B 的旧报价 `REQ-00118` 拒绝。最新挂牌 `REQ-00121` 与成交 `REQ-00122` 的交付清单一致。Market Buyer B 接手原 Soul、原穿戴、原收纳和原 Pass。B 实穿收纳的 Item，再切回原 Pack 样式并刷新，没有第二笔 Pack 购买。原卖家保留已取回的 Item 和只试穿的 Item，可查原 `REQ-00103`。卖家所持钱包共入账 13.37 demo USDC，包含 12.67 卖方收益和 0.70 Soul 创作者版税。 [卖家报价](product/C01-seller-delivery.jpg) · [买家报价](product/C01-buyer-delivery.jpg) · [买家衣柜 390](product/C01-buyer-wardrobe-390.jpg) · [买家穿戴收纳件](product/C01-buyer-used-stored-item.jpg) |
| R07/C03 · 历史撤销 | 原撤销 `REQ-00108` 的 `PRODUCT-00102` 禁新发行。`ITEM-00105` 保留原 Gear 随 `SOUL-DEMO-TINY` 成交 `REQ-00110`。B 看到卸下警告，主动卸下后不能重新装，随后可取回钱包。另用新账本在 320px 先卸下并留在 A 的衣柜收纳，再挂牌与成交 `REQ-00111`。B 收到同一个收纳 Item，新装受限；A 的原管理入口被挡。 [原穿戴交割](product/C03-buyer-inherited-original-worn-item.jpg) · [卸下提示](product/C03-removal-confirmation.jpg) · [注册产品发行门禁](product/C03-revoked-issuance-blocked.jpg) · [320 买家收纳与门禁](c03-stored/C03-stored-buyer-wardrobe-320.jpg) |
| R06/C02、J02、J04 | V1 Soul 在 V2 发布后继续使用 V1 的装备，错版 Pack 和物品被挡。上传者从原 Soul 永久开衣柜，发布准确来源，另一个演示钱包发行匹配装备，原持有人实穿后刷新仍为同 ID。 [旧 Soul 保留 V1](product/C02-v1-soul-equipped-after-v2.jpg) · [上传同一 Soul 实装](product/J02-uploaded-same-soul-worn-component.jpg) · [装备发行](product/05-item-author-issued.jpg) |

目录另独立核对 126 屏、47 个 H5 入口、14 处目录交接、61 个生态情境。桌面、390px 和 320px 的目录均通过，C01 留 390px 买家衣柜实拍，C03 另实走 320px 卖家报价、买家确认与衣柜。20 项模型测试通过。 [目录与尺寸](navigation/entry-checks.json) · [生态目录](ecosystem/results.json) · [模型检查](model.tap)

冻结前工作构建 app `b5d5e7a3` 的 C01 在「只试穿」的预览状态查找中超时。冻结版已重新通过该状态及后续归属检查。上一轮独立预检的「购后衣柜」超时源于脚本把按钮按链接查找，现按实际按钮复跑通过。 [冻结前 C01 失败](round-1/pre-freeze-c01-failure.json) · [只试穿回归](product/C01-wallet-only-try-on.jpg) · [购后按钮及实穿回归](paid-pack/04-pack-used-after-refresh.png)

独立主线从冻结包所在目录启动只读 HTTP，使用相应 Git 的 qa 脚本按其参数执行。收纳变体把 [脚本扩展](c03-stored/runner-extension.mjs) 接在同一 Git 的 qa/journey-integrated.mjs 中 `async function runLegacyRevocation()` 之前的代码之后，保存到同一个 qa 目录并传 `PREVIEW_URL` 和 `JOURNEY_QA_OUTPUT`。付费 Pack 门禁另用 [独立脚本](../../replay-paid-pack-access.mjs)。市场入口发现 PACK-UI-01，关联 R04、J06、U08、A04、A06。已验证候选正文与商品实际门禁冲突，并交付一行补丁及隔离回归。生产发布、旧钱包 Pass 指派、退款仍为独立策略。 [市场提示复现与补丁](pack-market-copy/README.md)
