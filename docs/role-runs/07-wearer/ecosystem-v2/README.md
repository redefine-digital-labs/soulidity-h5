# 07｜衣柜、组件权属与装备状态

2026-11-17 角色首轮增量。[逐屏可点原型](index.html#catalog) · [清单映射和状态覆盖](coverage.md) · [集成与独立验收交接](handoff.md) · [结构化读回](readback.json)

承接 `eaf018f72f8a9fbff09b4cad4e26c1bbe0aa12e2` 的[替换、重复占槽、挂牌和窄屏证据](../round-2.md)与[既有集成回归](../rerun-integrated-2026-11-09.md)。角色工作树上没有 11 月 15 日的新提交。从 02、05、17、18 的同期交接恢复上下游，本轮重点验证同一对象最终能用、能退出，以及换钱包后的读回。新冻结的全站二审待验。

| 运行来源 | Git commit | 静态 HTTP 指纹 |
| --- | --- | --- |
| 已发布 H5 v1.4.0，8917 | `05c0cea16454531ff5a633e914e33830e9aaf287`，发布记录 `cc5cf99` | `app.js` `7fffc3ae87fc4492d6b918b9573d908a128b7a6d795853acf499ec94b69873ca`，`theme.css` `abd7f55eee5c826bb9deb99ea711d56691e7c78c75e1e81ef43573265f3245b3` |
| 无审批装备候选，8918 | `ffcd748dfe6721bc7f5cddc31fbca86c6624b7b5` | `app.js` `baa621bac658a587326671a79878098cb67354c1b0baa445c1cf2c024c9186a2`，`theme.css` `734d1e09169d080a4c8257116003ffcaa1bf64820fa728dd061ad3f92b614d46` |

两端的 `index.html` SHA-256 均为 `10d414dcb00bf8a1008474f53d15d5ef1d1f3ca96e672000d74e688d34d36020`。由对应 Git 提交解包 `dist`，各旅程从无 Cookie、无站点数据的 Chrome 157.0.8103.78（390 px 转售补验为 157.0.8103.79）/ Playwright 会话开始。使用演示钱包、素材和款项。对象与请求编号在各旅程的独立账本内有效。05 的脚本来自 `0b97ee716a008b42137776ac20f272f03641ab49`，本轮延伸到同版买方衣柜，另沿 18 的已购/附加流程实跑实际应用与买家重购。

### W01.01 → W08.01 · 原自上传 Soul 开衣柜、收件、使用与退出

OC Owner 在 Owned 创建 `SOUL-00102`（`REQ-00101`），从同一 Soul 的 Manage 打开 Set up wardrobe，上传固定底图和对齐 Signal PNG，给 Signal 选 Wardrobe Slot。审核页列准确 Soul 和开启后永久保留的说明。创建装备请求 `REQ-00103` 后先取消，账本仍未开启。恢复同一请求并确认，刷新后出现永久衣柜，原 ID、封面和 owner 保持。来源 `MAKER-00104 · V1` 初为私有，再由 OC Owner 发布准确来源（`REQ-00105`）。此段可分别复核 [确认页](screens/uploaded-handoff/01-permanent-wardrobe-review.jpg) 和 [私有来源准备发布](screens/uploaded-handoff/02-private-source.jpg)。

Market Buyer 在该版本的 Item Studio 发布 Signal Product `PRODUCT-00107`，按无审批候选发行给 OC Owner（`REQ-00108`）。收件人从 Components 查 `ITEM-00109`、源版本和 Part，点该 Item 的 Wardrobe 入口，在 Signal 保存后刷新读同一实例（修订 2）。卸下并刷新后修订 3、槽空，原实例回 OC Owner，Owned → Manage → Open Wardrobe 仍可走通。旧发布版的 External 审核步骤应接 06。[收件](screens/uploaded-handoff/03-exact-uploaded-source-item.jpg) · [刷新后的实装](screens/uploaded-handoff/04-issued-item-equipped-after-reload.jpg) · [卸下后重入](screens/uploaded-handoff/05-empty-slot-wardrobe-still-enabled.jpg)

### W05.01 → W12.02 · 付费 Pack 成品换手

在已发布 H5，OC Owner 从 Starfarer 衣柜找到 Archive Expedition Pack，付 4.00 demo USDC（`REQ-00101`，`PASS-00102`），付 0.02 附加（`REQ-00103`），Gear 此时仍为原选款。换成该 Pack 样式并保存 0.02，刷新读到 Pack Gear。再从 Owned → Sell 查报价，范围含 `body · a` 和 `gear · PACK-ARCHIVE`。挂牌 `REQ-00105` 付 0.02，装备清空，附加仍在。买入 `REQ-00106` 才清掉旧附加，原 `SOUL-DEMO-TINY` 交给 Market Buyer，持有期 0 → 1，原封面、V1 及永久衣柜保留。挂牌报价有 Gear 的具体卸装项，缺少区分挂牌保留附加与成交清除附加的文案。[卖家已装](screens/sale/01-seller-pack-equipped.png) · [报价](screens/sale/02-gear-listed-in-quote.png)

Market Buyer 进入同一 Soul 管理页。Pack 显示 Access required，可保存 V1 Maker 的 Phantom Scope B 并刷新读回。另付 4.00 获自己的 `PASS-00109`（`REQ-00108`），再附加（`REQ-00110`）并装备同样 Pack Gear，刷新读回修订 6。两边的附加费和装备保存费各 0.02，两个钱包均未消耗该 Pack 的 Player Complete 配额。卖家原 Pass 仍在其钱包，旧挂牌入口要求当前持有人，Activity 合计可提 9.55。买家装备 Maker 后余额 89.98，自己的 Pack 使用后 85.94。独立 Item 同售组合另查 18 的 M01.03，本次 C01 账本集中核对 Pass、附加、样式和接管。[买方缺旧资格](screens/sale/03-buyer-pack-required.png) · [买方保存 Maker 样式](screens/sale/04-buyer-uses-v1.png) · [买方启用新购 Pack](screens/sale/05-buyer-uses-own-pack.png) · [卖家保留原 Pass](screens/sale/07-seller-keeps-own-pass.png)

390 × 844 独立触屏会话重跑同一 C01 顺序，买方可从钱包内管理同一新资产。两次保存均可触达，刷新得到相同 Gear 与余额，检查到的页面没有横向溢出。[390 px 买家使用 V1](screens/sale390/04-buyer-uses-v1.png) · [390 px 买家重购后使用](screens/sale390/05-buyer-uses-own-pack.png)

### W15.01 · 新版 Maker 与旧 Soul

在无审批候选，Market Buyer 向 OC Owner 交付 V1 Gear `ITEM-00104`。Maker Creator 发布 V2（`REQ-00105`，Gear Fixed），Market Buyer 在 V2 Body 发布并发行 `ITEM-00109`。OC Owner 可持有 V2 Body，但从钱包 Item 详情没有去 V1 Starfarer 的装备入口。用 Owned 管理进入旧 Soul，Body 行显示 Different Maker or release，Select Style 禁用。V1 Item 仍可从钱包入口装入并刷新读回，旧 Soul 一直绑定 `MAKER-TINY · V1`，修订 1 → 2。[V2 Item 受限](screens/version-pack/02-v2-body-blocked-on-v1.jpg) · [V1 实装](screens/version-pack/03-v1-gear-equipped-after-v2-release.jpg)

同一账本再由 Maker Creator 从原 Pack Studio 发布 V2 Body Pack `PACK-00112`（`REQ-00111`）。该 Pack 详情不给旧 Starfarer 衣柜入口，旧衣柜的 Pack 选择仅列准确 V1，V2 Pack 不在其中。OC Owner 购买 V1 `PACK-ARCHIVE`（`REQ-00113`），附加（`REQ-00115`）并替换 Gear。刷新读到 V1 Pack Style、修订 4，旧 V1 Gear Item 的槽位引用被清除，Complete 配额仍未增加。[V1 衣柜过滤 Pack](screens/version-pack/04-v1-wardrobe-excludes-v2-pack.jpg) · [V1 Pack 实装](screens/version-pack/05-v1-pack-applied-after-v2.jpg)

### W11.01 · 撤销后已装读回、退出与同版转卖

已发布 H5：OC Owner 先发布，Maker Creator 准入 `PRODUCT-00102`（`REQ-00103`）。OC Owner 发行并在 `SOUL-DEMO-TINY` 装上 `ITEM-00105`，修订 2。Maker Creator 撤销准入（`REQ-00107`）。回到 OC Owner 刷新时保留原实例和修订。卸下后修订 3，同一个 Item 回库存，Select Style 因撤销禁用。通过 Item 详情挂牌（`REQ-00109`），售价 10.00 demo USDC。[撤销读回](screens/revocation-compatible/01-maker-revoked-product.jpg) · [旧装保留](screens/revocation-compatible/02-revoked-item-still-equipped.jpg) · [卸下后禁装](screens/revocation-compatible/03-revoked-item-reequip-blocked.jpg)

Market Buyer 从 V1 Player Complete 创建 `SOUL-00111`（`REQ-00110`），经 Components 市场看到新装受限告知后买入同一 `ITEM-00105`（`REQ-00112`）。买家从 Owned → Manage → Open Wardrobe → Gear 复核，目标同 Maker、V1 和 Gear，仍因准入撤销而禁止 Select Style。卖家原库存无该实例，仍持有 Product 控制。旧 H5 的买卖能力与准入及实装能力各自更新。[价格与限制](screens/revocation-compatible/04-buyer-warned-at-review.jpg) · [买家持同一 Item](screens/revocation-compatible/05-buyer-holds-same-revoked-item.jpg) · [同版买家禁装](screens/revocation-compatible/06-matching-buyer-cannot-reequip.jpg)

### 第一轮状态

[逐屏原型](index.html#catalog)沿用成熟 H5 的素材与画面，以各场景的产品动作串联真实截图和设计画面。可点击原型中的按钮切换步骤。原型首轮独立于产品交易，实际可用结论以上述浏览器、请求及对象读回为证。R05 原生 Soul-bound、C05 同一 Player 配方的占用、C08 生命周期矩阵及新冻结全站的 A02/A03 待执行。[相关冲突和接续条件](handoff.md)

原型在 Chrome 1440、390、320 三种宽度逐屏验证，21 个情境的 51 屏均可通过按钮到达，截图加载正常，未见页面横向溢出。[1440 转手](prototype-screens/W12.02-1440.jpg) · [390 穿戴读回](prototype-screens/W08.01-390.jpg) · [320 Soul-bound 设计画面](prototype-screens/W07.01-320.jpg) · [原型读回](prototype-screens/readback.json)

2026-11-17 Pack 规则重启后的角色候选与三种屏宽证据见[衣柜与双钱包交割](pack-wardrobe/README.md)。以上历史 H5、历史原型及旧结论继续按各自记录的构建查阅。
