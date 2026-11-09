# 14 · Collection Right 经营者 · 冻结候选复验

**主线通过，无交易或权限阻断。** 1440 × 1000 和 390 × 844 各用全新 Chrome 浏览器上下文，从角色入口走到提取和回执读回。两次均由 Market Buyer 以 **18.00 demo USDC** 买入 `COLL-ARCHIVE`，再由 OC Owner 以 **12.00** 买入 Wayfinder。Market Buyer 收到并提取 **0.60**，余额为 **82.60**，已提 **0.60**，待提 **0.00**。320 × 740 补验了 Right 报价提交和从收益来源打开原提取回执。金额、签名与资产均使用浏览器本地演示账本。

## 本轮入口与版本

- 冻结提交 `e272e25c77d5982c87e3b03c18e0b6afb172f670`。
- 原指定 [8759 角色入口](http://127.0.0.1:8759/journeys/index.html#14-collection-right) 首次校验两项均匹配。复验开始前二次校验发现入口 HTML 已变为 `4ac01a86cf7a8f0c070330648b143e97ad948037fd777b2b447598caf8d0ca08`，应用指纹仍匹配。为避免混用，改从只读冻结副本 `preview-reviewed-e272e25-frozen` 启动隔离服务，在 [8814 角色入口](http://127.0.0.1:8814/journeys/index.html#14-collection-right) 完整重跑。
- 8814 的 `/journeys/index.html` 返回 HTTP 200，SHA-256 为 `2d5c76e952445f9014d5066ed06f11e0513243f8f2f78d88c6a7820ae16683fb`。其 `/app.js` 返回 HTTP 200，SHA-256 为 `5bbd450ddd3c977b6ca2c5f067bf6ee0f89761112d4d7368f0c985441151b687`。
- 从角色目录实点 **打开 H5 起点**，跳入 `/?journey=14-collection-right#/so/collection/COLL-ARCHIVE`。H5 自动选中 Market Buyer 并去掉启动参数。起始钱包余额 100.00，无 Soul、Right 或待提收益。Maker Creator 同时是 Collection 创建者、Right 原持有人、Wayfinder 作者和挂牌卖家。

![冻结目录的角色 14 入口](rerun-integrated-2026-11-09-screens/01-role-entry-1440.jpg)

## 逐屏实跑与目标对照

角色目录 8 个步骤在 1440、390 和 320 宽度下都能用前后按钮走通，8 张图均正常解码，文件指纹与本角色原目标图一致。原手册的市场 **Collections** 页签、钱包 **Collections** 页签和 Right 审核区域与本轮路径对照，参考图为 `so25-market-collections.png`、`so45-my-collections.png`、`co30-purchase-full-review.png`。 [原手册 Right 审核图](../../role-images/C25.jpg)

| 既有目标 | 冻结候选实跑 | 证据或差异 |
| --- | --- | --- |
| [P01 市场入口](prototypes/01-market.png) | 从详情回 **Market → Collections**，用 **Search market** 输入 `COLL-ARCHIVE`，点挂牌卡 **View**。价格 18.00。390 宽使用 **Open menu → Market**。 | 通过。实际页签名为 **Collections**，卡片标签为 **Collection Right**。 |
| [P02 详情](prototypes/02-right-detail.png) | 核对 **Tradable**、**Collection royalty 5%**、**Right holder / Creator**、成员 **1 / 6**。点 **Buy Collection Right**。 | 通过。预置 Right 可交易。永久绑定 Right 不是本场景资产，本轮未另行发行测试。 |
| [P03 Right 报价](prototypes/03-right-quote.png) | **Review purchase** 报价 18.00，协议费 0.45，卖家所得 17.55。本次交易的 **Collection royalty 0.00**，弹窗文字说明取得未来收益权益。**Prepare purchase request** 可到签名页，目标编号正确。 | 通过，报价信息仍有缺口。签名前要回详情确认未来 **5%**，详见 F1。[桌面报价](rerun-integrated-2026-11-09-screens/02-right-quote-1440.jpg) · [320 提交按钮](rerun-integrated-2026-11-09-screens/09-right-quote-320.jpg) |
| [P04 Right 回执](prototypes/04-right-receipt.png) | **Approve and continue** 后交付 `COLL-ARCHIVE`，回执 `REQ-00101/1/1`。**View Collection Right** 指向资产详情。实点 **My Souls** 进入默认 Souls，再点 **Collections**。 | 通过，多一步。没有目标图中的钱包 Right 直达按钮，详见 F2。[Right 回执](rerun-integrated-2026-11-09-screens/03-right-receipt-1440.jpg) |
| [P05 钱包里的 Right](prototypes/05-wallet-right.png) | Market Buyer 的 **Collections** 有 `COLL-ARCHIVE`，标为 **Right holder**，钱包 1 个 Right、0 个 Soul，余额 82.00。点 **View** 回详情，使用持有人才有的 **View royalty activity** 核对待提 0.00，再返回。 | 通过，入口在详情而非钱包卡。详情隐藏 **Add member**，直达新增页也被拦截。切 Maker Creator 后从详情点 **Add member** 可进入表单，未提交发行。[新增成员拦截](rerun-integrated-2026-11-09-screens/04-add-member-denied-1440.jpg) |
| [P06 Wayfinder 报价](prototypes/06-member-quote.png) | 在同一 Collection 切 OC Owner，从成员卡打开 `SOUL-WAYFINDER`，点 **Buy Soul**。报价 12.00，其中 Collection 版税 0.60、Soul 作者版税 0.60、协议费 0.30、卖家所得 10.50。确认 `REQ-00102/1/1`，点 **View asset** 读到 **Current owner · OC Owner**。 | 通过。报价未列该笔 Collection 受益钱包，详见 F3。[390 成员报价](rerun-integrated-2026-11-09-screens/05-member-quote-390.jpg) |
| [P07 追溯收益](prototypes/07-earnings.png) | 切回 Market Buyer，经 **My Souls → Activity** 看到 **Available 0.60**。**Sale proceeds and royalty sources** 显示 `Collection royalty · 0.60 demo USDC`、`SOUL-WAYFINDER`、`COLL-ARCHIVE` 和 **Available**。实点行内 **View asset** 打开同一成员的公开详情。 | 核心追溯已可用。现有来源行能定位对象和金额，缺成交价、费率与受益人明细，详见 F4。[收益来源](rerun-integrated-2026-11-09-screens/06-royalty-source-1440.jpg) |
| [P08 提取后](prototypes/08-withdraw-result.png) | **Withdraw earnings** → **Target 0.60** → 确认。返回 Activity 核对 **82.60** 余额、**Available 0.00**、**Previously withdrawn 0.60**，提取按钮禁用。刷新后点同一来源行的 **Withdrawn**，打开 `REQ-00103`，再次刷新仍确认且余额不变。 | 通过。成功回执未单列到账金额，详见 F5。[提取回执](rerun-integrated-2026-11-09-screens/07-withdraw-receipt-1440.jpg) · [390 到账](rerun-integrated-2026-11-09-screens/08-withdraw-result-390.jpg) · [320 来源与回执入口](rerun-integrated-2026-11-09-screens/10-withdraw-source-320.jpg) |

![冻结候选已显示 Wayfinder 的 0.60 来源行](rerun-integrated-2026-11-09-screens/06-royalty-source-1440.jpg)

## 资产、权限与恢复验收

- **Right 与作者权限。** `COLL-ARCHIVE` 由 Maker Creator 转给 Market Buyer，作者和成员列表保持原值。买入 Right 后，Wayfinder 仍由 Maker Creator 持有且挂牌 12.00。Market Buyer 的钱包始终为 0 个 Soul。直达 `#/so/create/member/COLL-ARCHIVE` 显示 **Only the Collection creator can add members while there is capacity.**，无可提交表单。Maker Creator 可以打开同一 Collection 的新增表单。
- **成员与收入。** Wayfinder 独立交付 OC Owner，余额 100.00 → 88.00。对象仍是 `SOUL-WAYFINDER`，保持 Collection 归属和原作者。该种子成员在交易前后均未永久开启 Wardrobe。交付后只有 OC Owner 看见 **Set up wardrobe**，本轮未开启。该笔卖家所得 10.50 和 Soul 作者版税 0.60 归 Maker Creator。Collection 版税 0.60 归成交时 Right 持有人 Market Buyer。Maker Creator 的待提总计 28.65，包含此前出售 Right 的 17.55。Market Buyer 打开 OC Owner 的购买请求只看到 **Switch to the preparing demo wallet**。
- **取消购买与未知结果。** 1440 走 **Cancel review**，取消期间 Market Buyer 的余额仍为 100.00。OC Owner 看不到该待确认请求。切回 Market Buyer 从 **Saved requests** 选择原 `REQ-00101`，点 **Resume original request** 后确认。提取时选 **Sign · result unknown**，余额暂为 82.00、待提仍为 0.60。刷新后从 **Saved requests** 打开同一 `REQ-00103`，点 **Query original transaction** 查回 `REQ-00103/1/1`，只入账一次。390 另跑直接批准分支，结果相同。
- **角色 13 → 14 入口。** 从角色 13 的 Right 交接步骤实点角色 14，落到报价步骤，提示切 Market Buyer 并保留新发行的 Collection ID。此步 H5 按钮实开 **Market → Collections**，继续当前账本。新发行资产的发行和成交属于角色 13 的链路，本报告只验该交接入口和预置 `COLL-ARCHIVE` 的交易。
- **窄屏。** 测量的主线和关键屏无页面横向溢出。320 的 Right 报价弹窗可纵向滚动，实点 **Prepare purchase request** 成功生成签名请求。320 Activity 的 **Withdrawn** 可打开原回执，按钮文案发生断字，见 F6。两次主线浏览器未记录页面异常或 HTTP 错误。

## 可复现缺口与验收标准

以下差异均能在原链路绕行或查证，未阻断成交或提取。

| 编号 | 画面与复现 | 达到既有目标的验收标准 |
| --- | --- | --- |
| F1 · 签名前的未来费率 | 在候选详情点 **Buy Collection Right**。弹窗只列本次 **Collection royalty 0.00**，未来权益为笼统文字，费率仍在背后详情。对照 P03 与原手册 **ROYALTY RATE** 区域。[报价证据](rerun-integrated-2026-11-09-screens/02-right-quote-1440.jpg) | 在同一报价屏同时核对 **18.00** 本次付款、**0.00** 本次 Collection 版税、未来成员销售 **5%** 以及确认后受益的钱包。 |
| F2 · Right 到账后的钱包导航 | 打开 `REQ-00101` 成功页。**My Souls** 打开默认 Souls，需再点 **Collections**。钱包 Right 卡也只有 **View**。详情中的 **View royalty activity** 可用。[回执证据](rerun-integrated-2026-11-09-screens/03-right-receipt-1440.jpg) | P04 的钱包入口直接打开当前钱包的 **Collections**，看见同一 Right。P05 中可从对应的 Right 卡进入收益。 |
| F3 · 成员报价的分账对象 | OC Owner 在 Wayfinder 详情点 **Buy Soul**。报价上两个 **0.60** 分别有版税类型，未列 Collection 和预计受益钱包。附文还通用提到 bound Maker release，而本成员报价没有该绑定行。[报价证据](rerun-integrated-2026-11-09-screens/05-member-quote-390.jpg) | P06 可从报价读出 **COLL-ARCHIVE · 5%**、预览的 Right 受益钱包 **Market Buyer** 和该笔 **0.60**。交割以成交时持有人为准。仅在成员确有 Maker 绑定时显示对应说明。 |
| F4 · 逐笔来源深度 | Market Buyer 在 **Activity** 找到 **Sale proceeds and royalty sources**。该行显示成员和 Collection 编号，**View asset** 打开公共详情。行内未显示形成该笔收益的成交价、费率及受益钱包。[Activity 证据](rerun-integrated-2026-11-09-screens/06-royalty-source-1440.jpg) | P07 在受益钱包内提供该笔确认价 **12.00**、费率 **5%**、金额 **0.60** 和钱包身份，可从同一行读回，购买回执仍由 OC Owner 私下读取。 |
| F5 · 提取回执的到账金额 | 打开 `REQ-00103` 成功页，展开 **Review phases and receipts**。该阶段显示 **0.00 demo USDC**，是手续费。到账金额只能返回 Activity 核对。[回执证据](rerun-integrated-2026-11-09-screens/07-withdraw-receipt-1440.jpg) | P08 的回执分别标清手续费 **0.00** 与到账 **0.60**，显示到账后的 **82.60** 余额。已提款来源行仍可追溯同一回执。 |
| F6 · 320 的提取回执入口断字 | 320 宽打开已提取的 **Activity → Sale proceeds and royalty sources**。同一来源行的 **Withdrawn** 被拆成 **Withdraw / n**，仍可点击并到达原回执。[320 截图](rerun-integrated-2026-11-09-screens/10-withdraw-source-320.jpg) | 320 宽时 **Withdrawn** 保持完整且可点击，卡片和页面无横向溢出，仍打开同一 `REQ-00103`。 |

[历史 v1.4 角色旅程](journey.md) · [历史目标交互原型](prototypes/index.html) · [本轮截图目录](rerun-integrated-2026-11-09-screens/)
