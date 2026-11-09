# 13 · Collection 系列发行者 · 汇总候选复跑

**2026-11-09 · 主线通过，批量换档安全验收未通过。** 1440 和 390 两套新隔离浏览器各自从角色 13 入口跑完创建、同批恢复、Right 交接、补员和成员成交，并分别验证永久绑定的空系列。320 补查目录、未知请求、Right 报价和最终集合。问题集中在无效换档仍可审核旧批次，以及实测页和既有目标图之间的几处差异。

## 冻结与入口

- 候选提交 e272e25c77d5982c87e3b03c18e0b6afb172f670。8759 最初两个端点均为 HTTP 200 且指纹匹配；正式开跑前再查，应用指纹相同，入口 HTML 已变为 4ac01a86cf7a8f0c070330648b143e97ad948037fd777b2b447598caf8d0ca08。磁盘上的 preview-final 应用指纹也不匹配本轮。改用冻结归档 soulidity-h5-preview.tar.gz（SHA-256 d26eaf114500c55c7710cd5a1de05becfbcb96d468a1e12589af8c1cb2a08bf3）解包到独立端口 8813，保持共享候选原样。[原定角色入口](http://127.0.0.1:8759/journeys/index.html#13-collection-author) · [本轮实跑角色入口](http://127.0.0.1:8813/journeys/index.html#13-collection-author)
- 8813 的 app.js 和 journeys/index.html 均返回 HTTP 200。SHA-256 分别为 5bbd450ddd3c977b6ca2c5f067bf6ee0f89761112d4d7368f0c985441151b687 和 2d5c76e952445f9014d5066ed06f11e0513243f8f2f78d88c6a7820ae16683fb。两轮各自校验，截图均取自此归档。
- 从角色目录点 **打开 H5 起点**，实际进入带 journey=13-collection-author 的 /so/create/collection，并由入口选中 **OC Owner**。新账本的请求数为 0。沿 **下一步** 验证了八张目标图均加载成功，字节与本角色已交付的 T01–T08 一致。前三步入口回创建页，恢复与回执入口到 Saved requests，交接入口到 Market → Collections，补员入口到 My Souls → Collections。实测还点了角色 14 的交接链接，从它的市场入口按新 Collection ID 找到同一条挂牌。

## 实际跑到的结果

| 阶段 | 操作和读回 |
| --- | --- |
| 系列和成员审核 | 名称 **Neon Archive Couriers · Rerun 13**，容量 4，成员底价 4 demo USDC，系列版税 5%，Right 可交易。用 **Choose member folder** 选原目录，template.csv 与 1/、2/ 的 image.png、soul.md、memory.md 逐文件对照 v3 原件哈希。两张卡各自展开，核对两套封面、角色与创始记忆，启动挂牌只选 Right，价为 10。 |
| 确认失败 | 批量请求 **REQ-00101**。确认存储 0.04、系列及 Right 0.06、Starfarer 0.03 后，在 Wayfinder 阶段选 **Simulate confirmed failure**。画面为 **3 of 4 confirmed**、**1 of 2**、剩余 TINY Wayfinder、余额 99.87。实际已存在 **COLL-00102** 和 **SOUL-00103**，没有第二位。 |
| 签后未知和恢复 | 刷新，从 **Return to original page → Choose Creation Recovery** 找回同一条请求。查询仍为三阶段。**Stop retrying request** 被拒绝，已发行部分仍在。点 **Resume original request** 只回 Wayfinder；选 **Sign · result unknown**，原签名引用为 **REQ-00101/4/2**。切 Market Buyer 既看不到其 Saved requests 条目，也不能在请求页查询。切回 OC Owner，从 Saved requests 重开并点 **Query original transaction**，得第四份回执，复用同一签名引用。 |
| 发行回执和使用去向 | 请求 **4/4**，成员 **2/2**，合计扣 0.16，余额 **99.84**。**View Collection** 打开同一 **COLL-00102**，容量 **2/4**。分别点卡看 **SOUL-00103 Starfarer**、**SOUL-00104 Wayfinder** 及当前持有人 OC Owner，再由 **Collection member** 返回同一系列。没有重复 Collection 或 Soul。 |
| Right 交接 | 从角色 13 的 Right 步骤点到角色 14 的报价，再从市场按 **COLL-00102** 找新挂牌。以 Market Buyer 审核 **Collection Right**，支付 10，协议 0.25，卖方 9.75。**REQ-00105 → View Collection Right** 回到原系列，Right holder 变成 **Market Buyer**，Creator 为 **OC Owner**。两位 Soul 仍在 OC Owner 名下，买家 My Souls → Collections 有 Right，Souls 没有这两位；买家无 **Add member**，直达路由也会被拦。 |
| 原作者补员 | OC Owner 从同一系列点 **Add member**，提交 Relaykeeper 自己的名称、裁切封面、角色和记忆。**REQ-00106** 确认存储和创建共 0.10，**View member Soul** 打开 **SOUL-00107**。回系列见 **3/4**，Right 仍由 Market Buyer 持有，OC Owner 仍有余量和补员入口。 |
| 成员成交与版税 | OC Owner 仅把 Starfarer 挂牌 12，NFT Holder 以 **REQ-00109** 买同一个 **SOUL-00103**。报价分账为 Soul 作者 0.60、集合 Right 持有人 0.60、协议 0.30、卖方 10.50。Market Buyer 从同一系列的 **View royalty activity** 看到可提现 0.60，来源行同时显示 **SOUL-00103** 与 **COLL-00102**。最终逐张打开三位成员，持有人依次为 NFT Holder、OC Owner、OC Owner。 |
| 永久空系列 | 单独新账本从同一角色入口关闭 **Collection rights are tradable**，选择 **Launch empty · add members later**。审核为 **0 位 / Permanently bound**，没有启动挂牌选项。两阶段共 0.10，刷新后仍为 **0/8** 和永久绑定。只有创建者可 Add member，Right 不能挂牌，切换买家也无购买入口。此账本独立，序号与批量账本重合。 |

1440 和 390 两轮的 ID、确认阶段、金额与权限读回一致，浏览器无页面错误、无失败的 HTTP 响应。文档宽度均等于视口宽度。390 的资产页标签条是组件内横滚，版税还可以从 **View royalty activity** 直达。320 补查了目录步骤选择、未知请求的查询按钮、Right 报价的确认按钮和最终集合的补员按钮。这里验证的是 Chrome 视口与设备模拟，使用的资产、钱包、签名和金额均属于本地演示账本。

## 八屏对照与验收差异

| 既有目标图 / 原件 | 冻结候选实测 | 验收 |
| --- | --- | --- |
| [T01 系列信息](prototypes/t01-collection-info.png) · C02/C03（co03-info-policy、co03c-tradeable-right） | 容量、底价、版税和 Right 策略可填写并进入成员；空系列可永久绑定。 | 通过。 |
| [T02 批量导入](prototypes/t02-upload-members.png) · C08/C08A（co09-folder-review、co10-members-accepted） | 原目录入口、两个不同封面和两张 Ready 卡均可见。卡片只列通用素材类型；未显示 T02 的当前目录和逐行文件路径。新目录报错时旧卡仍能继续。 | **安全验收未通过**，见 A。 |
| [T03 发行审核](prototypes/t03-review-launch.png) · C09/C10（co12-preview-launch-actions、co11-preview-members） | 两张卡各自展开核对，Right 挂牌条件独立，能按四阶段批准。 | 通过。 |
| [T04 失败续办](prototypes/t04-resume-same-batch.png) · C29/C30（v3-collection-partial-failed） | 能保留原请求继续 Wayfinder。画面显示已完成计数和剩余姓名，缺已发行 Starfarer 的姓名与 ID；继续按钮仍为通用文案。 | 功能通过，见 B。 |
| [T05 查询未知](prototypes/t05-query-signed-result.png) · C31（v3-collection-partial-unknown） | 原签名可查询。仍展示 **Retry same request**，点击后既不查询也不改变状态或原签名。 | 查询通过，重试控件未达目标，见 C。 |
| [T06 发行结果](prototypes/t06-issued-members.png) · C11/C37（co13-result-top、v3-collection-recovered-result） | 回执给 Collection ID、阶段和计数。两个成员 ID 要经 View Collection 和成员卡读回；缺 T06 的回执直达链接。单独补员回执还显示 Completed member batches 0 of 0。 | 资产结果通过，见 D。 |
| [T07 Right 报价](prototypes/t07-right-purchase.png) · C25（co30-purchase-full-review） | 报价按 Collection Right 审核，交付与成员 Soul、补员权限分别核对。 | 通过。 |
| [T08 集合使用](prototypes/t08-collection-in-use.png) · C14/C15（co19-detail-members、co20-add-later-entry） | 原详情可见三张卡及各 Soul ID，能分别打开。卡面没有 T08 的 Soul holder 标签；候选已新增 Right 持有人专用的 View royalty activity，能看到来源。 | 功能通过，卡面归属信息未达目标，见 E。 |

原件编号可从 [v3 索引](../../../v3-index.json) 查找。v3 的 C29–C31 以成员分组作为恢复单位，冻结 H5 对这两位成员逐个记阶段。

## 复现、证据与通过标准

| 项 | 精确复现和影响 | 通过标准 |
| --- | --- | --- |
| **A · 无效换档仍可提交旧批次到审核** | **Add Souls → Bulk create from a folder**，先选完整目录，再选缺少 2/memory.md 的目录。出现 Row 2 缺项提示，两张旧卡仍 Ready，**Continue** 可用。实际点击进入 **Ready to Launch**，两张旧卡均保留。操作绕行是 **Back → Replace batch → 重选完整目录**；清空后直接继续会被拦。此项两轮均复现。 [E01 错误、旧卡及 Continue](screens/rerun-integrated-2026-11-09/1440-invalid-replacement-keeps-ready-cards.png) · [E02 正确重选后的审核](screens/rerun-integrated-2026-11-09/1440-two-member-review.png) | 上传失败后拦住 Continue，直到重新导入成功；若保留旧批次供回退，先清楚标为旧批次，并要求用户明确选择沿用。选中批次、卡片和实际待审输入一致。 |
| **B · 部分发行缺已完成成员明细** | 在 Wayfinder 阶段确认失败。请求页显示 1 of 2、剩余 Wayfinder 和通用 **Resume original request**。它能正确续办，但本屏无法直接核对已发行的是哪个 Soul。另有 **Stop retrying request**，进入确认后才被拒绝。 [E03 390 部分失败](screens/rerun-integrated-2026-11-09/390-partial-failure.png) | 部分发行页显示已确认成员名及 Soul ID、待续办成员及当前阶段。主按钮明确续办 Wayfinder，入口与部分发行可执行操作一致。 |
| **C · 已签未知的 Retry 按钮无反馈** | 选择 **Sign · result unknown**，点 **Retry same request**。同一 REQ、签名引用和 3/4 进度均未变，也未出现查询结果。**Query original transaction** 能补第四份回执。 [E04 320 未知状态和两按钮](screens/rerun-integrated-2026-11-09/320-unknown-request.png) | 已签未知时主操作为查询原签名，明确展示等待或查询回读状态。任何重试动作都有可理解的反馈，并且不会创建第二个签名或重复发行。 |
| **D · 结果页缺成员直达，单补显示 0 of 0** | 初始发行 4/4 的回执只有 Collection ID 和计数，成员 ID 要通过 **View Collection** 查。**Add Collection member · Success** 有实际 SOUL-00107 和 View member Soul，但下方仍出现 **Completed member batches 0 of 0**。 [E05 批量回执](screens/rerun-integrated-2026-11-09/1440-batch-receipt.png) · [E06 单次补员回执](screens/rerun-integrated-2026-11-09/1440-third-member-receipt.png) | 批量完成回执列各成员名和 Soul ID，并可打开对应 Soul。单次补员回执以交付成员和关联系列为主体，省略不适用的批量计数。 |
| **E · 集合卡未显示成员持有人** | Right 交接后按 **3/4** 刷新集合，三张卡显示 Soul ID，必须逐张进入详情才能区分 NFT Holder 和 OC Owner。Right holder 和 Creator 已在同一页分列。 [E07 Right 报价](screens/rerun-integrated-2026-11-09/1440-right-quote.png) · [E08 390 交接后买方详情](screens/rerun-integrated-2026-11-09/390-right-holder.png) · [E09 390 最终三位成员](screens/rerun-integrated-2026-11-09/390-three-members.png) · [E10 版税来源](screens/rerun-integrated-2026-11-09/1440-royalty-from-member.png) | 同一集合页上区分 Right holder、Creator、各 Soul holder；卡片持有人与对应 Soul 详情一致。只有创建者且有余量时显示 Add member。 |

本轮主线与空系列均能完成。发布验收应优先处理 A，因为页面会把一次失败的替换悄悄带回旧批次审核。B–E 的具体差异已在上表列出，供继续对照既有目标图。
