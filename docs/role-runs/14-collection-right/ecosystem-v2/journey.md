# 14 · Collection Right 交易与收益 · 生态角色第二版

[打开逐屏原型](prototype/index.html) · [情境拆分与不可达条件](coverage.md) · [集成与独立验收交接](handoff.md) · [本轮运行账本](run.json) · [11 月 17 日续审](continuation-2026-11-17.md)

在完整工作树里用浏览器打开 `prototype/index.html`。从图下的同名控件进入下一屏，点图查看原尺寸。

**首轮基线验证通过。** 本轮用同一个 `COLL-ARCHIVE` 和同一个 `SOUL-WAYFINDER` 完成三笔成交。Right 换手前后的两笔 Collection 分成各为 **0.60 demo USDC**，分别留给当时的 Right 持有人，两个钱包都实际提取。另在 390 宽发行永久绑定 Right，再出售它的成员并提取收益。两条路都分别核对 Right、作者发行权和成员所有权。

## 入口与证据口径

| 层级 | 版本与入口 | 结论适用范围 |
| --- | --- | --- |
| 已发布 H5 基线 | `05c0cea16454531ff5a633e914e33830e9aaf287`，发布记录 `cc5cf99`。从 [隔离的角色入口](http://127.0.0.1:8815/journeys/index.html#14-collection-right) 实点 **打开 H5 起点**，默认 Market Buyer，进入 `COLL-ARCHIVE`。对应 [私有 H5 发布入口](https://soulidity-18-role-journeys-h5.hixiaopai.chatgpt.site/journeys/index.html#14-collection-right)。 | 8815 读取发布包对应的只读 `h5-18-owned-trade-05c0cea/preview`。应用、样式、入口、目录和 manifest 的 HTTP 200 与 SHA-256 均按发布记录核对。浏览器交易和账户是本地演示。 |
| 本轮目标设计 | 原型复用原画面、原控件名称和同一路由。蓝本截图为实拍；目标补图带「既有设计」或「本轮设计」标签。 | 目标图用图上对应控件和指向展示操作，不代表候选已实现。旧 v1.4 和 `e272e25` 的记录作为历史参考。 |
| 拆包候选 | 本机 `release/sprint-01/contract-source/move` 的 Collection、Market、Foundation 和 Maker Terms 源码。 | 源码可证明约束与结算方向。未执行链上交易，未验收生产部署。 |
| 新集成与生产 | [交接中的冻结与现网门禁](handoff.md) | 新集成 H5 候选等独立回归。真实网络需要精确包、配置、资产、钱包和原交易读回。 |

## 可转移 Right 的完整旅程

在 1440 × 1000 的隔离 Chrome 上下文中开始。Market Buyer、Maker Creator、OC Owner 与 NFT Holder 起始各 **100.00**。Maker Creator 同时持有 Right 和初始成员，Collection 费率 **5%**。以下金额均为 demo USDC。

| 步骤 | 钱包、站内入口、动作与下一屏 | 结果、反向操作与验收 |
| --- | --- | --- |
| 1 · 确认对象和当前价 | Market Buyer 从角色启动页开 Collection。走 **Market → Collections → Search market**，输入 `COLL-ARCHIVE`，点 **View → Buy Collection Right**。核对 **Tradable**、**Right holder / Creator**、**5%**、**1 / 6** 和买入标的。 | 18.00 为初始买家支付，当前 Right 交易的 Collection 项为 0.00，未来成员 5% 在详情。**Cancel** 回同一详情，未生成请求。 [市场 → 原报价](prototype/index.html#01-market) |
| 2 · 撤单、重新挂牌、改价 | 切 Maker Creator，点 **Delist → Continue to wallet review → Approve and continue → View asset**。从详情 **Collections market** 搜索同 ID，无挂牌。回原详情 **List Collection Right**，填 18.00 并批准。Market Buyer 准备 18.00 的请求，切回卖家 **Change price** 为 20.00 并批准。 | 三次确认各扣卖家阶段费 0.02。撤单不变更持有人或成员。改价前签名可取消。旧请求 `REQ-00103` 仅显示 **Review updated quote**，原付款未确认。点该按钮归档旧请求并回同一 Right，新报价 20.00。 [撤单、挂牌及过期报价](prototype/index.html#04-delist-quote) |
| 3 · 建立转让前收入 | 切 OC Owner，从 Collection 的成员列表打开 `SOUL-WAYFINDER`，**Buy Soul → Prepare purchase request → Approve and continue → View asset**。在 **My Souls → Owned** 看到同一成员，卡片只有 **Manage / Sell**。点 **Sell**，按 12.00 再挂牌。切 NFT Holder 准备下一笔成员买入，暂留原签名页。 | `REQ-00105` 交付 Wayfinder 给 OC Owner，Right 仍归 Maker Creator。卖家 10.50、Soul 作者 0.60、Collection 0.60 同归 Maker Creator，分开列。OC Owner 再挂牌支付 0.02，`REQ-00107` 为 NFT Holder 的待确认请求。 [第一笔成员成交与同一成员再次挂牌](prototype/index.html#08a-before-sale-quote) |
| 4 · 买入并查回同一 Right | 切 Market Buyer 回 `COLL-ARCHIVE`，**Buy Collection Right**，买家付 20.00，平台 0.50，卖家实收 19.50。准备 `REQ-00108`。依次演练 **Cancel review**、切错钱包、**Resume original request**、**Decline signature**、**Simulate confirmed failure**、**Sign · result unknown**。刷新后从 **Saved requests** 找原请求并 **Query original transaction**。 | 未确认时买家仍为 100.00，Right 仍由 Maker Creator 持有。错钱包无法续签，三种未成功状态均可识别。查询后原回执 `REQ-00108/1/2` 完成一次交割，Market Buyer 余额 80.00，挂牌退出。 [新报价及各类恢复](prototype/index.html#08e-right-fresh-quote) |
| 5 · 在钱包使用 Right，分离权限和历史 | 回执点 **My Souls → Collections → View**。从 **View royalty activity** 查新钱包。直接尝试新增成员页 `#/so/create/member/COLL-ARCHIVE`。回详情，切 Maker Creator，实点 **Add member** 打开原表单，返回后看原钱包的 **Activity**。 | 买家有一个 Right、零个 Soul，**Available 0.00**。同一成员仍由 OC Owner 持有和挂牌。买家不能新增，原作者能新增。Maker Creator 活动中第一笔 Collection 0.60 与历史卖款仍可查。此时原钱包待提 31.20。 [同对象三种权限](prototype/index.html#17-right-wallet) |
| 6 · 交割同一成员的第二笔交易 | 切 NFT Holder，从 **Saved requests** 回 `REQ-00107`。当前 H5 仍可按原 12.00 报价 **Approve and continue → View asset**。切 Market Buyer 访问原成员购买请求，确认错钱包门禁。 | 第二次仅交付 `SOUL-WAYFINDER` 给 NFT Holder。作者仍为 Maker Creator，Right 归 Market Buyer。第二笔 0.60 归 Market Buyer，Soul 作者 0.60 仍归 Maker Creator，成员卖家所得 10.50 归 OC Owner。Right 换手没有使 H5 的成员请求失效，拆包候选有不同门禁。 [成员换手与候选差异](prototype/index.html#22-member-old-review) |
| 7 · 提取两边各自的收入 | Market Buyer **My Souls → Activity**，看到 Collection 0.60、两种对象 ID 和 **Available**，可点 **View asset** 查公开成员。点 **Withdraw earnings**，演练未知，刷新后查原 `REQ-00109`。回 Activity 再刷新并点 **Withdrawn**。切 Maker Creator，按自己钱包提款 31.80。 | Market Buyer **80.00 → 80.60**，待提 0.00，已提 0.60。Maker Creator 的 `REQ-00110` 含第一笔 Collection 0.60 和自己其他收入，**99.94 → 131.74**，待提 0.00。两个提款回执和收入来源分别归原钱包。 [收益追溯与提款](prototype/index.html#24-new-right-revenue) |

## 永久绑定 Right 的完整旅程

从 390 × 844 的全新隔离上下文开始，补测 320 × 740 的提款来源和回执。用发布 H5 原素材发行真实演示对象。两条旅程使用不同浏览器账本，重复出现的请求序号各自独立。

| 步骤 | 钱包、入口与操作 | 结果、反向操作与验收 |
| --- | --- | --- |
| 1 · 发行绑定 Right | OC Owner 从 **My Souls → Collections → Create Collection → Use Collection sample**，取消 **Collection rights are tradable**，容量 1、费率 5%、启动为空。**Continue → Continue → Review fees & continue**，分别确认存储 0.04 和发行 0.06，点 **View Collection**。 | 创建请求 `REQ-00101` 交付 `COLL-00102`。签名前可退回修改权利类型，确认的绑定类型没有转换入口。预览没有 **List Collection Right at launch**。 [创建到确认](prototype/index.html#30-bound-policy) |
| 2 · 持有人禁售，旁观者不可买 | OC Owner 详情看到 **Permanently bound right**，可 **View royalty activity** 和 **Add member**。切 Market Buyer，详情无 **Buy Collection Right** 和收益入口。从 **Collections market** 搜同 ID。 | 市场无挂牌。持有人无 **List / Change price / Delist**，不会生成报价、转让请求或交易费用。模型另外验证发起绑定挂牌时被拒，余额不变。 [持有人与旁观者](prototype/index.html#32-bound-holder) |
| 3 · 发行成员并独立成交 | OC Owner 在同一 Collection **Add member → Use Wayfinder sample**，填发行资料并 **List this Soul at launch** 为 12.00。批准两阶段 0.10，回执 `REQ-00103` 开 `SOUL-00104`。切 Market Buyer，**Buy Soul → Prepare purchase request → Approve and continue**，查成员详情。 | `REQ-00105` 只交付成员给 Market Buyer，Right 仍归 OC Owner。作者、卖家和 Right 分成为 0.60、10.50、0.60，各自列账。**1 / 1** 时原作者也无法新增。直达新增页目前共用资格提示。 [成员报价和满额结果](prototype/index.html#35-bound-member-launch) |
| 4 · 读回收益并提款 | 切 OC Owner，**View royalty activity → Withdraw earnings → Approve and continue**，返回并刷新，点已提来源 **Withdrawn**。 | 待提从 11.70 归零，已提 11.70，余额 **99.80 → 111.50**。来源 0.60 关联 `REQ-00106`。在 320 宽仍可点同一入口；标签易断字。 [绑定 Right 的到账](prototype/index.html#38-bound-royalty) |

## 角色 13 → 14 · 新发行对象交接

用第三个干净的 1440 上下文，从角色 13 的 **打开 H5 起点** 实际发行可转移的 TINY Handoff Archive。OC Owner 在 `REQ-00101` 批准存储、Collection/Right 和两个成员阶段，取得 `COLL-00102`，成员为 `SOUL-00103` 与 `SOUL-00104`。发行时 Right 挂价 18.00。

回到角色 13 的 Right 交接步骤，点角色 14，选择 **打开此步的 H5 入口**。同浏览器打开 Collections 市场，切 Market Buyer 搜索回执的 **COLL-00102**，点 **View → Buy Collection Right → Prepare purchase request → Approve and continue → View Collection Right**。买入回执 `REQ-00105` 交付同一 Right。余额 82.00，Creator 与两个成员的 owner 均仍为 OC Owner，Market Buyer 无新增按钮。买入之前可关闭报价回原市场。此链路保留作者的发行回执和同一 ID，种子 `COLL-ARCHIVE` 另走主线。 [发行、交接与同一对象的交割图](prototype/index.html#40-new-collection-receipt)

## 同单的资产边界

- H5 用 `COLL-ARCHIVE` 同时表示 Collection 和可交易 Right，成员为独立 Soul ID。拆包候选的 Collection ID、Right 对象 ID、订单 ID、Kiosk 与成员 ID 均需分别核对。
- Right 买家只取得 Right 与未来成交时对应的 Collection 收益。创建者身份、成员发行资格、已发行成员的 owner、成员内容访问、独立 Item、Pack 钱包凭证与原钱包历史收入有各自的记录和门禁。
- 本轮 Wayfinder 的衣柜在两次交易前后均未开启。成员售出后由新 owner 进入同一 Soul 的 **Manage**。既有永久衣柜开启规则沿用 H5 与角色 07/09，不作为本轮新开启或真实生产证明。Owned 卡只出现 **Manage** 和 **Sell / Manage listing**。
- 对照拆包源码，Right 为独立 Kiosk 锁定对象。成员成交报价绑定 Collection 快照，快照变化需重报价。候选的 Right 挂牌价是卖家净收，平台费额外计入总额。候选 Collection 成员交易也采用卖家净价加各项费用，逐项向上取整。H5 的总价内部分配数值只用于演示。
- 候选的成员版税和卖款在成交时直接转 Coin，协议部分进入配置收入金库。H5 的用户 **Withdraw earnings** 属演示台账。现网如要提供同名功能，需确定真实账户、资产和授权入口，不能把候选的协议管理员提款呈现为普通 Right 持有人的提款。 [集成交接与源码定位](handoff.md)
