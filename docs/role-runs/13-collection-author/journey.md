# 13 · Collection 系列发行者

从 OC Owner 的空草稿导入 Starfarer 和 Wayfinder，完成原批次，再转让 Collection Right、补第三位成员并查看实际版税入账。正文可逐步点图，交互版可直接点画面里的按钮，也可用画面上方的动作链接走分支。[打开交互走查](prototypes/index.html) · [H5 创建入口](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/so/create/collection)

实测使用 Soulidity H5 v1.4.0 发布包（源码提交 d92cd1b）。本机 Chrome 使用隔离的演示账本。app.js 返回 HTTP 200，SHA-256 为 d38d0d0370ec5e7774ccb7a6d3564b070b3d8b0f85256e7e734894f263d3582e。公开站点在本次未登录访问返回 HTTP 401。文中 ID、回执和金额来自浏览器本地模拟。[本地同版入口](http://127.0.0.1:8803/#/so/create/collection) · [逐阶段账本读回](run.json)

| 身份 | 能做什么 | 去哪里核对 |
| --- | --- | --- |
| Collection 创建者 · OC Owner | 准备并恢复发行。集合有余量时可点 **Add member**，即使 Right 已转手。 | 集合详情的 **Creator**，**My Souls → Collections** |
| Collection Right 持有人 · 最初 OC Owner，交接后 Market Buyer | 收取成员后续成交的 Collection royalty；Right 可交易时由当前持有人挂牌。 | **Right holder**，**My Souls → Collections / Activity** |
| 单个成员 Soul 的持有人 · 最初 OC Owner，Starfarer 后转给 NFT Holder | 持有并管理自己的 Soul。每个成员独立挂牌、成交与交付。 | 成员详情的 **Soul ID / Current owner**，**My Souls → Souls** |

## 01 · 设定系列

从 H5 顶栏 **New → Create Collection** 进入。手机在折叠菜单中选 **Create Collection**。新账本默认 Maker Creator，先切 **OC Owner**。点 **Use Collection sample** 带入原封面和说明，改名为 **Neon Archive Couriers · Role 13**，便于区分预置集合 COLL-ARCHIVE。设置容量 **4**、成员底价 **4 demo USDC**、集合版税 **5%**，保留 **Collection rights are tradable**。点 **Continue** 到 [02 导入](#02--导入两位成员)。缺名称或封面时在本屏补齐。此时只有草稿。

[![T01 Collection Info，设置容量、底价、版税和 Right 策略](prototypes/t01-collection-info.png)](prototypes/index.html#t01)

## 02 · 导入两位成员

在 **Add Souls** 选 **Bulk create from a folder**。可先点 **Download CSV template** 核对表头。在 **Choose member folder** 选中包含 template.csv、1/ 和 2/ 的整个目录。CSV 第一行成员数据对应目录 1，第二行对应目录 2。各目录都有 image.png、soul.md、memory.md，封面、角色描述和创始记忆均为各自素材。实测把发布包 assets/members 作为目录上传，并逐文件和原 v3 collection-input 核对哈希。界面的 **Load Starfarer and Wayfinder batch** 是演示快捷入口，本次使用目录选择器。

| CSV 数据行 | 成员卡 | 在预览确认的内容 |
| --- | --- | --- |
| 1 | TINY Starfarer · Ready | 1/ 的封面、保留同一身份的角色设定、Starfarer 的创始记忆 |
| 2 | TINY Wayfinder · Ready | 2/ 的独立封面、路线引导者设定、Wayfinder 的创始记忆 |

**Continue** 到 [03 审核](#03--逐卡审核和费用确认)。**Back** 回 [01](#01--设定系列)。实测缺 2/memory.md 时页面指出 Row 2，旧的两张 Ready 卡仍留在页上。准备换批时先用 **Replace batch** 清空，修好目录再重选，确认两张卡重新出现；清空后直接继续会被拦截。目标图沿用原选择器和成员卡，补齐来源路径和已就绪行数。[E01 实测导入](screens/01-bulk-folder.png)

[![T02 原批量入口，两行成员及对应的素材路径](prototypes/t02-upload-members.png)](prototypes/index.html#t02)

## 03 · 逐卡审核和费用确认

在 **Ready to Launch** 核对 OC Owner、容量 4、底价 4、集合版税 5%、Tradable、成员 2。分别展开 Starfarer 和 Wayfinder 看原图、Persona 和 Founding Memory。点击 **Back** 可回目录选择。为验证交接，勾选 **List Collection Right at launch** 并填写 **10 demo USDC**。这个 10 是 Right 的挂牌价。成员各自未挂牌。原目录入口、两张 Ready 卡、逐张展开的审核与 v3 原手册对应。[E02 展开两张卡](screens/02-member-preview.png)

点 **Review fees & continue** 进入原请求 REQ-00101。以 OC Owner 逐次 **Approve and continue**，核对存储 0.04、集合及 Right 发行 0.06、Starfarer 发行 0.03。接下来才轮到 Wayfinder 的 0.03。审核取消后可回同一请求，已确认阶段可从 **Review phases and receipts** 核对。本次在第四阶段模拟失败，转 [04 恢复](#04--失败后继续同一批次)。

[![T03 集合审核，展开两个成员并核对 Right 挂牌价](prototypes/t03-review-launch.png)](prototypes/index.html#t03)

## 04 · 失败后继续同一批次

Wayfinder 审核选择 **Simulate confirmed failure → Approve and continue**。原请求显示 **Confirmed failure**、**3 of 4 confirmed**，集合 COLL-00102 已存在，Starfarer SOUL-00103 已发行，Wayfinder 仍在剩余列表。OC Owner 余额 **99.87**。刷新后从 **Choose Creation Recovery** 重开原请求，再用 **Query original transaction** 复核仍为 3/4。接着点 **Resume original request**，回到同一 ID 下的 Wayfinder 审核。成功批准可直接完成；本次再验证 [05 签名结果未知](#05--结果未知时查询原交易)。

390 × 844 CSS 像素的 iPhone 13 触控模拟中，从创建页重开同一条已保存请求，确认失败、剩余成员和续办按钮都可读，页面无横向溢出。当前页还提供 **Stop retrying request**，但部分发行的集合会被账本拦住。T04 沿用请求页，显示已保留成员 ID，并把续办的对象写进主按钮。[E03 手机实测](screens/03-partial-failure-mobile.png)

[![T04 原请求 3/4，保留 Starfarer，续办 Wayfinder](prototypes/t04-resume-same-batch.png)](prototypes/index.html#t04)

## 05 · 结果未知时查询原交易

在同一 Wayfinder 阶段选择 **Sign · result unknown → Approve and continue**。出现 **Result unknown**，签名引用为 REQ-00101/4/2，仍是 3/4。刷新后该引用可读。Market Buyer 打开原请求会看到切换钱包提示，其 **Saved requests** 列表也不显示该请求。切回 OC Owner，从 **Saved requests → REQ-00101** 重开，点 **Query original transaction**。本次查询读回第四份回执并进入 [06](#06--读回集合和实际成员)。若后续查询仍待定，停留在同一请求继续查。

v1.4.0 的 **Retry same request** 在已签未知时保持原状态和引用。T05 将查询设为唯一主动作，补显示已保留的 Soul ID，避免把未知当作确认失败。[E04 未知状态及签名引用](screens/04-unknown-wayfinder.png)

[![T05 结果未知，使用原签名引用查询 Wayfinder](prototypes/t05-query-signed-result.png)](prototypes/index.html#t05)

## 06 · 读回集合和实际成员

**Create Collection · Success** 显示 COLL-00102、4/4、2/2。展开 **Review phases and receipts** 核对四条阶段和费用，合计 **0.16 demo USDC**，余额 **99.84**。最后的成功回执复用 REQ-00101/4/2。**View Collection** 打开集合详情，已占用容量 **2 / 4**。逐张点成员卡，进入各自 Soul 详情并核对 **Current owner = OC Owner**，再点 **Collection member** 返回同一集合。**My Souls** 打开 Collections 标签，也可以按集合 ID 找回同一详情。

实测成功页给出集合 ID 和计数，成员 ID 从详情卡片和各 Soul 页读回。T06 将这两个已读回的 ID 补成直接链接。两位成员各自保留已上传的角色和记忆。[E05 原回执](screens/05-batch-receipts.png)

[![T06 同一发行回执，集合 ID 及两位成员的独立 Soul ID](prototypes/t06-issued-members.png)](prototypes/index.html#t06)

## 07 · 交接 Collection Right

在同一集合详情切到 **Market Buyer → Buy Collection Right**。审核对象为 COLL-00102、Asset type = Collection Right、卖方 OC Owner，总价 **10.00**，协议费 **0.25**，卖方所得 **9.75 demo USDC**。购买回执为 REQ-00105。**Cancel** 回集合页。**Prepare purchase request → Approve and continue → View Collection Right** 返回同一集合，显示 **Right holder = Market Buyer**、**Creator = OC Owner**、成员 **2 / 4**。Market Buyer 在 **My Souls → Collections** 看到 **Right holder**，在 **Souls** 找不到这两位成员；两位成员各自仍由 OC Owner 持有。买家看不到 **Add member**，直接打开添加路由也会显示创建者门槛。转 [08](#08--补第三位并核对使用结果)。[E06 Right 买方读回](screens/06-right-holder-after-handoff.png)

[![T07 原 Right 报价，审核交付对象和金额](prototypes/t07-right-purchase.png)](prototypes/index.html#t07)

## 08 · 补第三位并核对使用结果

切回 **OC Owner**，从同一集合的 **Add member** 进入集合专属创建。基础信息填 **TINY Relaykeeper**，选择原素材库 oc-look-c.png，经 **Use this crop** 确认封面；在 **Living Content** 填写 Relaykeeper 独立的角色和创始记忆。**Continue → Ready to Mint → Review fees & continue**，确认存储 0.04 和创建 0.06。独立回执 REQ-00106 可点 **View member Soul** 看新 Soul，或 **View Collection** 看 **3 / 4**。回执上的 **Completed member batches 0 of 0** 来自通用批次面板，补员成功以 **Soul ID** 与集合里的第三张卡为准。余额和成员列表来自各自的钱包与集合详情。[E07 后补成员回执](screens/07-add-third-receipt.png)

继续验证实际权益。OC Owner 单独给 Starfarer **List Soul**，以 12 demo USDC 挂牌。切 **NFT Holder**，核对 **Buy Soul** 报价含 **0.60 Collection royalty** 后确认。读回同一个 Starfarer Soul ID，Current owner 变为 NFT Holder。切 **Market Buyer → My Souls → Activity**，看到可提现的 **0.60 demo USDC**。再用 OC Owner 刷新集合详情，确认同一个 COLL-00102、容量 3/4、Right holder 仍是 Market Buyer、Creator 仍是 OC Owner，且 **Add member** 可用。T08 沿用原详情骨架，把各 Soul 详情已核对的持有人带到成员卡；点卡打开对应 Soul，点 **Add member** 开独立补员流程。[E08 版税到账](screens/08-right-royalty-activity.png)

| 最终读回 | ID | 钱包 |
| --- | --- | --- |
| Collection Right | COLL-00102 | Market Buyer |
| 创建与补员权限（还余 1 席） | COLL-00102 | OC Owner |
| TINY Starfarer | SOUL-00103 | NFT Holder |
| TINY Wayfinder | SOUL-00104 | OC Owner |
| TINY Relaykeeper | SOUL-00107 | OC Owner |

[![T08 交接后的集合，三位成员、各持有人及 Add member](prototypes/t08-collection-in-use.png)](prototypes/index.html#t08)

## 空系列分支与验收

另开隔离账本，在 **Collection Info** 关闭 **Collection rights are tradable**，在 **Add Souls** 保留 **Launch empty · add members later**。审核显示 **0** 位成员和 **Permanently bound**，不出现启动挂牌选项。存储和集合发行两阶段共 **0.10 demo USDC**。详情显示空列表并保留创建者的 **Add member**。隔离账本从同一序号起步，所以空集合的 ID 可能与主线样本相同。

- 发行验收。原目录输入两套文件，审批前展开两卡，审批后能打开两份不同的 Soul，成员计数与集合容量吻合。
- 恢复验收。失败和未知均通过 REQ-00101，已确认的前三阶段与 Starfarer ID 可复核；查询读回第四阶段。最终只有一个新集合、两次初始成员发行和四条回执。
- 交接验收。Right 买方持有收益权，补员路由仅创建者可用，成员交易只变更对应的 Soul 持有人。第三次发行走独立补员回执，市场成交产生的 0.60 在 Right 买方钱包读回。

目标画面中 T01、T03、T07 沿用 H5；T02、T04、T05、T06、T08 在本地页面的临时 DOM 上呈现补充信息或动作。对照使用 v3 手册 co04/co09/co10 的模式与批量入口、co11 的成员预览、C29–C31 的失败与未知恢复、co19/co20 的集合与补员、co30 的 Right 报价。v3 的 C29 使用分组批次，v1.4.0 演示在同一请求里按成员逐次确认。[原界面索引](../../role-images/sources.json) · [原件来源](../../../SOURCES.md) · [既有 Collection 旅程](../../../ROLE-JOURNEYS.md)
