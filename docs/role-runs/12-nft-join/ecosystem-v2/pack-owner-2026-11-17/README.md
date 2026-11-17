# 角色 12 · 原 NFT、托管与付费 Pack

产品口径为 2026-11-17 的 [Soul、Pack、衣柜与交割](https://github.com/redefine-digital-labs/soulidity-h5/blob/6942c3c/docs/ecosystem-roles/Soul-Pack-%E8%A1%A3%E6%9F%9C%E4%B8%8E%E4%BA%A4%E5%89%B2.md)。跨角色测试跟随 [新规则验收用例](https://github.com/redefine-digital-labs/soulidity-h5/blob/baa9ada/docs/role-runs/journey-entry/ecosystem-v2/soul-dlc-acceptance.md)。以下 S1、S2、P1、N1、K-A、K-B 是目标画面样例。现有的 `SOUL-00102` 原型沿用已实跑的关联和私有衣柜例子，购买与交割画面通过单独的兼容样例表达。

## 目标路径

| 从哪里进入 | 核对与预期 | 目标画面 |
| --- | --- | --- |
| Personal Join 回执 → 同一 Soul → Overview 或 Wardrobe | 保留原 NFT ID、关联来源与当前 Soul ID。展示 Soul 的直接持有钱包或已证实的 Kiosk 条目和有效控制，再显示当前持有人。原 NFT 另显示其实际托管。若归属读回不齐，保留同对象和重查入口。 | [刚关联的 Soul 查 Pack](../prototype/index.html#S05.09/08) · [托管与控制](../prototype/index.html#S12.08/01) · [待核验](../prototype/index.html#S12.08/02) |
| Market → Pack 或 Wardrobe 内查看兼容性 | 浏览公开商品。仅在购买时筛选当前钱包持有的已存在兼容 Soul，逐个核单独的 Maker、Release 和声明条件。已开通的私有来源衣柜可使用自身图层。它缺少 P1 指定的 Maker、Release 和目标槽。无合格对象时，给按指定 Maker 创建或从 Market 取得再回选的路径。 | [私有上传结果 · 1440](screens/design-incompatible.png) · [无可用 Soul](../prototype/index.html#S05.09/06) |
| A 选 S1 → 审核 → 购买读回；单验 S2 | 报价附 Pack、具体 Soul、付款人、金额和币种。确认前再核当前归属、精确资格、商品报价和已有权益。需要重审时保留标的；签名结果未知查原请求。S1 上已有 Pass 则进衣柜。S2 即使同钱包同版本也仍单独选购。Player 的 Complete 先创建或接收，再对具体 Soul 购买。 | [选择 S1 · 390](screens/design-select-s1-390.png) · [S1 结果](../prototype/index.html#S05.09/04) · [S2](../prototype/index.html#S05.09/05) |
| A 通过受支持路径交割 S1 → B 用同一成交回执打开 S1 | 读回真实买方托管、S1 当前持有人、状态与衣柜，P1 无需重买；已有实装款式和已实际交给衣柜的库存跟随 S1，包含仍有效显示的历史已装款。原 NFT 以它自身的交付效果确定去向。A 原付款回执可查。A 只有原 NFT、旧签名或旧记录时，当前 S1 写权限由实际持有人判定。 | [买家 B · 390](screens/design-buyer-390.png) · [卖家 A · 320](screens/design-seller-320.png) |

已实际转入衣柜的实例要区分穿戴与收纳。钱包内、仅预览、交割前已取回的实例仍由原持有人保留。新装或撤销后重新装备时查当前准入，卸下确认可提前显示是否无法再装。免费 Pack、Maker 资格和旧钱包 Pass 待定处理继续走各自规则。

## 冻结 H5 对照记录

旧候选 `7ff640852ada1efd62ec36f37b5b1da9411e75ae` 的归档 SHA-256 为 `a3da3f8687fd4df6978df1bedf869e307644f21635953165efcde01891457181`。脚本先校验实际 HTTP 入口和应用指纹。全新桌面浏览器从角色 12 打开 Personal Join，NFT Holder 关联 `NFT-STARFARER-001` 得到 `SOUL-00102`。此时该 Soul 还没有衣柜，NFT Holder 没有符合 `PACK-ARCHIVE` 所要求的 `MAKER-TINY · V1 · gear` 的 Soul。Market → 历史商品页仍允许审核并扣 4 demo USDC。`REQ-00103` 生成钱包 Pass `PASS-00104`，原 Soul 记录完全相同。刷新后 NFT Holder 可见该 Pass 且商品页无对应 Wardrobe 入口。切到 Market Buyer 后，商品页恢复购买动作且原 Pass 消失。这个复跑定位旧版钱包模型的行为，未发生 Soul 销售与链上托管。

[实际审核](screens/7ff6408-wallet-review.png) · [刷新后的钱包 Pass](screens/7ff6408-wallet-pass.png) · [原始运行结果](7ff6408-result.json) · [历史复跑脚本](replay-7ff6408.mjs) · [05c0cea 私有衣柜实跑](../follow-up-2026-11-15/README.md)

## 新冻结候选实跑

同一归档 `fa692e894aa3e8ac562912f68478d678920de0a7`，SHA-256 `f3c874086a654c85add32692402f0603e16638cb7681260b6c750a99bcdc452c`。本地归档指纹与集成冻结清单一致，脚本核对 HTTP 应用和入口指纹。1440、390、320 三个全新上下文从角色 12 起点分别完成 Personal Join。NFT Holder 关联同一个原 NFT，得到同一案例 ID `SOUL-00102`，随后上传 PNG 并开启私有 V1 衣柜。先从 Market 浏览 `PACK-ARCHIVE`，再用同一商品的指定 Soul 路由验证以下状态。

| 试验 | 实际结果 |
| --- | --- |
| 新关联的 Soul 无衣柜 | 商品可浏览，提示需先取得或完成一个兼容 Soul。指定 `SOUL-00102` 时，商品页给出版本或衣柜门禁。 |
| 同一 Soul 开启私有衣柜后 | `MAKER-00104 · V1` 的上传衣柜保持开启，商品明确要求 `MAKER-TINY · V1 · gear`。刷新商品目标页后保持阻断。 |
| 同一商品目标页切换到 Market Buyer | 提示所选 Soul 对当前钱包不可用。未生成 Pack 请求、扣款或 Pass。 |

本次角色复验使用浏览器模拟账本，覆盖关联与购买门禁。买家成交、Pack 随同一 Soul 和装备交付的正向首轮由集成报告登记，独立验收保留同一冻结包的复跑责任。

[新版运行记录](fa692e8-result.json) · [新版复跑脚本](replay-fa692e8.mjs) · [桌面私有衣柜门禁](screens/fa692e8-1440-private-wardrobe-blocked.png) · [390 私有衣柜门禁](screens/fa692e8-390-private-wardrobe-blocked.png) · [320 错钱包门禁](screens/fa692e8-320-wrong-wallet-blocked.png) · [集成首轮](https://github.com/redefine-digital-labs/soulidity-h5/blob/fa692e894aa3e8ac562912f68478d678920de0a7/docs/role-runs/integration/ecosystem-v2/soul-pack/README.md)

## 后续接续条件

1. 记录唯一候选的完整 commit、包/应用/入口指纹、实际入口和两个钱包。角色 12 使用新候选从 Join 或已支持接收进入同一 ID。读原 NFT 自身的托管/关联记录和 Soul 当前持有人。模拟版能证明浏览器状态；生产托管还需对象、Kiosk 实际条目、配对和有效控制、成交 effects 或托管读回。
2. 负向保留原关联、私有 V1、显示名称或原图相同、同 Maker 错 Release、缺声明槽、旧签名/错钱包和无兼容 Soul。每个阻断记录当前证据和文案，核对无新 Pass 与无扣款。已确定所有者变更的旧报价和托管读回暂缺各保存一条结果。
3. 正向引用同一版真实兼容夹具，记录 S1、S2 的 Maker/Release/声明条件，及 A 的购买请求、Pass 的 Soul ID、S2 初始无 Pass。角色 18/09 交割同一 S1，B 在成交回执打开后刷新仍可使用已购 Pack，A 可查旧回执。若同一关联 Soul 没有可证明的兼容来源，保留关联负例，正例使用当前版本另一个可证明的兼容 Soul，明确两个对象的真实来源。
4. 同一候选收存买家确认的交付清单、买卖双方刷新、已转入且穿戴/收纳实例、已取回和仅预览的实例，以及撤销后旧穿戴保留与新装阻断。记录每个实际路由、对象/订单/回执、钱包及动作结果，桌面和 390/320 像素各查关键入口。集成登记新候选首轮，独立验收任务在同一冻结包复跑双钱包。
