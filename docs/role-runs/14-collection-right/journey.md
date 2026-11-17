# 14 · Collection Right 经营者

Market Buyer 用 **18.00 demo USDC** 买入 `COLL-ARCHIVE`。OC Owner 随后用 **12.00 demo USDC** 独立买入成员 TINY Wayfinder。Market Buyer 收到 **0.60 demo USDC** 的 Collection 分成，用同一提取请求查回回执后，钱包余额从 **82.00** 增至 **82.60**。刷新后金额和回执保持一致。

[点击走完目标旅程](prototypes/index.html) · [查看实测账本](run.json) · [打开发布 H5 的 Collection 详情](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/so/collection/COLL-ARCHIVE)

## 开始状态与权限

| 钱包 | 开始状态 | 本轮动作与权限 |
| --- | --- | --- |
| Market Buyer · `0xd4d4…d4d4` | 余额 100.00，0 个 Soul、0 个 Collection Right，待提 0.00 | 购买和持有 Right，接收成交时归当前 Right 持有人的 Collection 版税，查看并提取自己钱包的收益。实测无法新增成员，买入 Right 前后均持有 0 个 Soul。 |
| Maker Creator · `0xcaca…caca` | Collection 创建者、Right 卖家，也是 Wayfinder 作者和挂牌卖家 | 转让 Right 后仍是 Collection 创建者。容量允许时可打开 **Add member** 表单。Wayfinder 的作者版税归 Maker Creator。 |
| OC Owner · `0xa1a1…a1a1` | 余额 100.00，尚未持有 Wayfinder | 独立购买 `SOUL-WAYFINDER`，收到该 Soul。可从自己钱包读该笔购买回执。 |

`COLL-ARCHIVE` 初始挂牌 **18.00**，可交易，成员 **1 / 6**，成员底价 **4.00**，Collection 版税率 **5%**。唯一成员 `SOUL-WAYFINDER` 单独挂牌 **12.00**。分成随实际成员成交产生，本轮没有其他待提收益。

在仓库根目录用 `python3 -m http.server 8804 --bind 127.0.0.1 --directory outputs/round-2-v1.4.0/dist` 启动本地发布副本。从 [本地 Collection 详情](http://127.0.0.1:8804/#/so/collection/COLL-ARCHIVE) 进入，打开右上角钱包，从默认 **Maker Creator** 切至 **Market Buyer**。后面的两个钱包在同一隔离浏览器会话中切换，共用该演示账本。公开入口匿名访问返回 401。本轮通过本地 H5 v1.4.0（`d92cd1b`）完成操作，HTTP `/app.js` 返回 200。金额来自浏览器内演示交易。

## 实测逐屏

### 1 · 从市场找到 Right 并复核报价

打开 **Market → Collections**。H5 页签实际叫 **Collections**，该页列出 Collection Right 挂牌。在 **Search market** 输入 `COLL-ARCHIVE`，打开 **TINY Archive Couriers → View**。详情核对对象编号、**Tradable**、**Collection royalty 5%** 和挂牌 **18.00**，点 **Buy Collection Right**。

![S01 · 市场 Collections 里的 COLL-ARCHIVE 挂牌](screens/01-market.jpg)

**Review purchase** 显示买方支付 **18.00**，协议费 **0.45**，卖家所得 **17.55**。这一单买的是 Right，所以报价中的本次 **Collection royalty** 为 **0.00**。未来成员销售的费率在详情页为 **5%**。弹窗已有文字说明买到未来版税权益，成员所有权与新增权限各自独立。确认对象是 Collection Right 后点 **Prepare purchase request**。

![S02 · 原报价里的 0.00 是本次 Right 交易的 Collection 版税](screens/02-right-quote.jpg)

### 2 · 用 Market Buyer 签名，回钱包核对 Right

核对请求 `REQ-00101` 的钱包与金额，点 **Approve and continue**。成功页显示 **Buy Collection Right · Success**，交付 `COLL-ARCHIVE`，回执 `REQ-00101/1/1`。发布 H5 的结果按钮走 **My Souls → Collections**。卡片出现 **Right holder**，钱包余额 **82.00**，**Collection Rights 1**、**Souls 0**、待提 **0.00**。

点卡片 **View** 回详情。**Right holder** 为 Market Buyer，**Creator** 为 Maker Creator，成员仍为 **1 / 6**。此时 Wayfinder 的 **Current owner** 仍为 Maker Creator，挂牌仍为 **12.00**。

![S03 · Market Buyer 钱包里有 1 个 Right 和 0 个 Soul](screens/03-wallet-right.jpg)

### 3 · 交给 OC Owner，独立买入 Wayfinder

在 Collection 详情点右上角 **Market Buyer**，选择 **OC Owner**。从 **Souls in this Collection** 点 **TINY Wayfinder**，打开 `SOUL-WAYFINDER` 详情并点 **Buy Soul**。确认报价的 **Collection royalty 0.60** 是 `12.00 × 5%`，与 **Soul creator royalty 0.60** 分开。Maker 版税 **0.00**、协议费 **0.30**、卖家所得 **10.50**，合计 **12.00**。

点 **Prepare purchase request → Approve and continue**。OC Owner 收到 `REQ-00102/1/1`，余额 **88.00**。从成功页点 **View asset**，Wayfinder 的 **Current owner** 已变为 **OC Owner**，挂牌结束。`COLL-ARCHIVE` 的 Right 继续归 Market Buyer。

![S04 · 成员交易显示单独的 0.60 Collection royalty](screens/04-wayfinder-quote.jpg)

### 4 · 切回 Market Buyer，核对收益并提取

用右上角钱包切回 **Market Buyer**，打开 **My Souls → Activity**。**Available** 和 **Withdrawable earnings** 都从 **0.00** 变成 **0.60**，余额仍是 **82.00**。在此空账本中，唯一新增收益可以和上一步成交报价及账本对应。原 Activity 只列本钱包发起的确认阶段，未显示单笔 Collection 入账。OC Owner 的购买回执只能由 OC Owner 查看。

![S05 · 成交后 Market Buyer 待提收益为 0.60，原活动列表没有来源明细](screens/05-wallet-earnings.jpg)

点 **Withdraw earnings**，原请求为 `REQ-00103`。确认页 **Target** 为 **0.60 demo USDC**，**Fee / payment** 为 **0.00**。本轮用 **Sign · result unknown → Approve and continue** 演练回执未知，刷新后经 **Saved requests → Withdraw demo earnings → Query original transaction** 查回同一笔，成功回执为 `REQ-00103/1/1`。结果页的原阶段金额仍显示 **0.00**，对应无手续费，到账金额在返回钱包后核对。

[查看实测提取回执](screens/08-withdraw-receipt.jpg)

点 **Return to original page** 返回 Activity。**Available 0.00**，**Previously withdrawn 0.60**，钱包余额 **82.60**，**Withdraw earnings** 已禁用。390 × 844 的手机视口刷新后可看到余额、待提与已提，没有横向溢出。从 Activity 重新打开提取回执并刷新，余额仍是 **82.60**，同一请求只有一条确认回执。

[查看手机实测结果](screens/06-mobile-withdrawn.jpg)

### 5 · 验收角色边界与恢复

| 情况 | 已核对的结果与返回方式 |
| --- | --- |
| Market Buyer 尝试新增成员 | Collection 详情没有 **Add member**。直达 [本地新增成员页](http://127.0.0.1:8804/#/so/create/member/COLL-ARCHIVE) 显示 **Only the Collection creator can add members while there is capacity.**，表单未开放。点 **Back to Collection** 返回。切换到 Maker Creator 可打开新增表单。 [拦截图](screens/07-add-denied.jpg) |
| Right 确认前取消 | **Cancel review** 后余额仍为 100.00。用 OC Owner 打开原链接只看到换回准备钱包的提示，Saved requests 也无此请求。切回 Market Buyer 后走 **Saved requests → Buy Collection Right → Resume original request**，用原 `REQ-00101` 确认。 |
| 提取结果未知 | 余额停在 82.00，待提仍为 0.60。用 Market Buyer 查询同一 `REQ-00103` 后确认并入账一次。以 **Previously withdrawn**、钱包余额和提取回执三处验收。 |
| 报价或收益金额在签名时变化 | 按原 H5 的失败提示返回来源页重新读取。报价失效时先查原请求，确认无成交后结束旧请求再取新报价。提取金额变化时回 Activity 核对最新 **Available**，查清旧请求再重新发起。这是恢复指引，本轮未制造并发变价。 |

## 目标交互图

[打开可点击原型](prototypes/index.html)。在完整工作树中直接用浏览器打开 `prototypes/index.html`。界面复用 v1.4 的页面、样式、素材与导航。顶部标出 **沿用** 或 **建议**。点击按钮可看到签名、换钱包、成交、提取与恢复等中间屏。截图覆盖八个评审节点。

| 图 | 点击与去向 | 成功状态与恢复 |
| --- | --- | --- |
| [P01 · 市场入口](prototypes/01-market.png) · 沿用 | **View** 或挂牌卡 → P02。搜索支持编号和名称。 | 显示 Right 价格 **18.00**。无匹配时清空搜索重新查找。 |
| [P02 · Right 详情](prototypes/02-right-detail.png) · 沿用 | **Buy Collection Right** → P03。 | 详情显示 **5%**、当前持有人和创建者。**Collections market** 回 P01。 |
| [P03 · Right 报价](prototypes/03-right-quote.png) · 建议 | **Prepare purchase request** → [Market Buyer 签名页](prototypes/index.html#03a-right-review)，**Approve and continue** → P04。 | 明列本次付款 **18.00**、本次 Right 交易的 Collection 版税 **0.00**、未来成员销售费率 **5%** 和确认后的受益人。报价 **Cancel** 回 P02。签名页 **Cancel review** 保留原请求。 |
| [P04 · Right 交付](prototypes/04-right-receipt.png) · 建议 | **View Collection Rights in wallet** → P05，**View Collection Right** → [已持有详情](prototypes/index.html#05a-held-collection)。 | 成功回执显示交付对象和确认引用。未见 **Confirmed** 时，从 **Saved requests** 查原请求。 |
| [P05 · 钱包里的 Right](prototypes/05-wallet-right.png) · 建议 | **View royalty activity** → [成交前 Activity](prototypes/index.html#05g-earnings-empty)。**View** → 已持有详情，右上钱包选 **OC Owner** → 点 Wayfinder → **Buy Soul** → P06。 | 卡片显示 **Right holder** 和 **5%**。待提为 0 时提取按钮禁用，点 **Collections** 返回；找不到 Right 时核对钱包和购买回执。 |
| [P06 · Wayfinder 报价](prototypes/06-member-quote.png) · 建议 | **Prepare purchase request** → [OC Owner 签名页](prototypes/index.html#06a-member-review) → **Approve and continue** → [成员回执](prototypes/index.html#06b-member-receipt)。**View asset** 查看新持有人，换回 **Market Buyer → My Souls → Activity** 到 P07。 | 报价标出 **Market Buyer · Right holder** 收到 **0.60**，该笔 Soul 交给 OC Owner。**Cancel** 回成员详情，未成交时检查报价与钱包。 |
| [P07 · 追溯收益](prototypes/07-earnings.png) · 建议 | 点 **Collection royalty · TINY Wayfinder** 打开来源明细，**Close details** 回 P07。**Withdraw earnings** → [提取确认](prototypes/index.html#07a-withdraw-review) → [到账回执](prototypes/index.html#07d-withdraw-receipt)。 | 来源明细显示 **COLL-ARCHIVE**、**SOUL-WAYFINDER**、成交价 **12.00** 和 **5% = 0.60**。签名结果未知时查原提取请求。 |
| [P08 · 提取后回看](prototypes/08-withdraw-result.png) · 建议 | 提取回执 **Return to original page** → P08。点提取行重开回执，也可从收益行点 **Open withdrawal receipt**。 | 确认 **82.60** 钱包余额、**0.00** 待提和 **0.60** 已提。来源行状态为 **Withdrawn**，仍可追溯，禁用再次提取。 |

[![P03 · 报价区分本次付款和未来成员分成](prototypes/03-right-quote.png)](prototypes/index.html#03-right-quote)

[![P07 · 收益行可追溯到 Wayfinder 成交](prototypes/07-earnings.png)](prototypes/index.html#07-earnings)

当前 H5 的余额与回执来自实测。目标界面的逐笔来源与提现金额是建议展示。收益来源要记录成交时的受益钱包、Collection 和 Soul 标识、成交价、费率、分账金额，以及确认后关联的提取请求。Right 持有人读取本人的分账记录，OC Owner 继续从自己的钱包读购买回执。

界面来源以本仓库 [SOURCES.md](../../../SOURCES.md)、[ROLE-JOURNEYS.md](../../../ROLE-JOURNEYS.md) 和 [C25 手册参考图](../../role-images/C25.jpg) 为准。市场、钱包页签与购买弹窗对照原手册的 `so25-market-collections`、`so45-my-collections` 和 `co30-purchase-full-review`。实测桌面视口为 1360 × 1000。实际下载到的 `app.js` SHA-256 为 `d38d0d0370ec5e7774ccb7a6d3564b070b3d8b0f85256e7e734894f263d3582e`。
