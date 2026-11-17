# 12 · 用现有 NFT 持有并使用关联 Soul

**角色目标。** 我持有 **TINY Starfarer Original**，希望给它加一个可以继续使用的 Soul。完成后，我能从回执打开同一个 Soul，在 `Overview` 核对关联，在 `Soul Character` 和 `Memory` 读回自己的内容。原 NFT 继续留在原持有人钱包，Personal Join 只为它登记 Soul 层及生活内容。

从 [发布 H5 的 Personal Join](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/so/create/join) 或 [本地发布构建](http://127.0.0.1:8802/#/so/create/join) 开始。桌面从 **Soulidity → + New → Personal Join** 进入，手机从 **Open menu → Expand to Soul** 进入。公开站在本次会话要求登录。以下实测来自本地发布构建 **v1.4.0（d92cd1b）**，`app.js` 返回 HTTP 200，SHA-256 为 `d38d0d0370ec5e7774ccb7a6d3564b070b3d8b0f85256e7e734894f263d3582e`。

## 开始状态和权限

| 要核对 | 本次开始状态 |
| --- | --- |
| 角色与钱包 | 隔离浏览器默认连接 Maker Creator。断开后切到 OC Owner 验证门槛，再切到 **NFT Holder**。演示地址为 `0xb2b2b2b2…b2b2b2`，钱包选择器地址悬停可核对完整值。 |
| 原 NFT | **TINY Starfarer Original**，对象 ID `NFT-STARFARER-001`。初始样例归 NFT Holder，尚无关联 Soul。预置同名的 Animacraft Soul `SOUL-DEMO-TINY` 是另一对象。 |
| 准备钱包的权限 | NFT Holder 可以选择样例 NFT、保存内容、确认两段审核、恢复自己的请求，并管理结果 Soul 的内容。其他钱包可看到可公开的来源与身份信息。实测 OC Owner 无法选此 NFT、打开其保存请求或读取私有 Memory。 |
| 钱包交接 | 用户从当前钱包切到 NFT Holder，钱包选择器关闭后回到 Join 原页。两次审批和签后恢复都由这个准备钱包执行。回执把操作交回 Soulidity 的同一个详情页，原 NFT 继续留在 NFT Holder。 |

图中 **实测** 指未改动的发布 H5。**目标** 指从同次实测的 DOM 副本生成的页面建议。图下链接可跳到下一屏。目标图沿用 H5 的导航、卡片、费用面板和 Starfarer 原图。手册 P01–P08 对照入口到结果，P09–P18 对照阶段审核与恢复。 [来源说明](../../../SOURCES.md) · [角色旅程基线](../../../ROLE-JOURNEYS.md) · [v3 手册索引](../../../v3-index.json)

## 逐屏走法

### T01

**从原导航开始。** 目标图保留桌面 `+ New → Personal Join`，只加宽菜单并用实底让原菜单项易读。手机沿用实测导航 `Open menu → Expand to Soul`。 [手机原导航实测](screens/01-mobile-menu.png)

![目标 T01：桌面 New 菜单中的 Personal Join](prototypes/01-entry.png)

点 **Personal Join** 或 **Expand to Soul** 到 [T02](#t02)，看到 `Select your NFT`。误进 Import 时回 Soulidity 首页，重新打开同一导航并选 Personal Join。

### T02

**连钱包，再选原 NFT。** 两个画面依次发生。左侧是沿用的演示钱包选择器。右侧在原搜索框和 NFT 卡上补显示已连接钱包地址及持有提示。H5 实测会按角色拦截，并显示对象 ID。先点过 Continue 再选 NFT 时，旧的必选提示会暂留，重新点 Continue 仍能继续。目标图在选中后清掉该提示。 [错钱包门槛实测](screens/02-wrong-wallet.png) · [原 NFT 选择实测](screens/03-original-nft.png)

![目标 T02：先连接 NFT Holder，再确认其持有的 Starfarer 原 NFT](prototypes/02-wallet-and-nft.png)

在门槛页点 **Switch demo wallet**，选择 **NFT Holder**。核对地址，用 **Search NFTs** 输入 `NFT-STARFARER-001`，点卡片看到选中勾，再点 **Continue** 到 [T03](#t03)。未选时实测留在原屏并提示 `Select an NFT to continue.`。搜不到先清搜索，再核对钱包。**Cancel** 回 [T01](#t01)。此时只保存所选对象，未生成收费请求。

### T03

**把 Living Content 加到同一 NFT。** 保留现有文本框、文件输入及原图模式，在顶部补目标 NFT 和钱包，并在内容输入下明确文件已读取。原 H5 读完文件后，文件控件会清空，已读内容留在文本框。实测直接填写 `Soul Character`，上传 `memory.md` 到 `Founding Memory`，保持原图，跳过可选的 Skill ZIP。

![目标 T03：在同一 Starfarer 原 NFT 上填写人格和创始记忆](prototypes/03-living-content.png)

核对两栏实际文字后点 **Continue** 到 [T04](#t04)。任一必填项为空时留在本屏补全。**Back** 回 [T02](#t02)，再次继续可读回原选项和两段内容。这里的文件输入只提供生活内容文本。

### T04

**预览关联关系。** 沿用 `Ready to Join` 和原图，补原 NFT 持有人和后续两段审核提示。展开现有 `Soul Character` 和 `Founding Memory`，同时核对内容与对象 ID。

![目标 T04：同时看到待关联 Soul、原 NFT、原持有人和内容](prototypes/04-review-relation.png)

检查 `Path = Personal Join`、`Owner = NFT Holder`、`Original NFT = NFT-STARFARER-001`。内容有误点 **Back** 回 [T03](#t03)。都正确后点 **Review fees & continue** 到 [T05](#t05)，生成一个待确认请求，余额仍为 100.00 demo USDC。

### T05

**用原钱包分段审核。** 两个画面按顺序出现，沿用实际费用页和审批控件。在每段补原 NFT 与持有人，第二段补上已完成的存储回执。 [发行审核实测](screens/04-issuance-review.png)

![目标 T05：先审核内容存储，再单独审核 Soul 层发行](prototypes/05-two-phase-review.png)

1. 左屏 **Review storage cost** 核对 0.04 demo USDC，点 **Approve and continue**。同一请求转到右屏，显示 **1 of 2 confirmed**，余额 99.96，尚无 Soul。
2. 右屏 **Issue Soul layer** 核对 0.06 demo USDC、同一个原 NFT 和准备钱包，再点 **Approve and continue**。确认后到 [T07](#t07)，余额 99.90。
3. **Cancel review** 或拒签保留原请求。拒签页点 **Resume original request** 回未完成的那一段。**Return to original page** 回 [T04](#t04)，再点 **Resume saved request** 进入原请求。已确认段不重复收费。若签后显示结果未知，走 [T06](#t06)。 [拒签实测](screens/07-signature-declined.png)

### T06

**签后结果未知，查询原交易。** 目标图保留原请求号、签名引用和已确认的存储回执，把 **Query original transaction** 设为本状态唯一的主要动作。发布 H5 同时显示 `Retry same request` 和停止重试，前者实测无状态变化，后者会要求先查询。 [未知状态实测](screens/08-unknown.png)

![目标 T06：签名未知时用原钱包查询同一交易](prototypes/06-query-original.png)

确认仍连接 **NFT Holder**，点 **Query original transaction**。本次模拟查询取回同一笔发行的回执，进入 [T07](#t07)。目标流程中，若查询仍未决，可从 **Saved requests** 按原请求号再查。离开后也从这里回本屏。错钱包打开原请求会遇到门槛，点 **Switch to the preparing demo wallet** 后选 **NFT Holder**。确认失败后才允许恢复该阶段的审核，已确认的存储段沿用。

### T07

**从回执打开已经关联的 Soul。** 沿用 `Personal Join · Success`、两段回执和现有动作，在回执中补原 NFT ID 及其持有人，让用户打开详情前就能核对两端。

![目标 T07：两段完成的 Personal Join 回执同时显示 Soul 和原 NFT](prototypes/07-join-receipt.png)

看到 **2 of 2 confirmed** 和 `SOUL-00102` 后点 **View Soul** 到 [T08](#t08)。也可以用 **My Souls → Manage** 到同一详情。若回执不可见，切回 NFT Holder，从 **Saved requests** 打开原请求。完成后再次进入 Personal Join 会显示 **Last completed Personal Join**，点 **Open latest result** 回到此回执。 [重复进入实测](screens/06-duplicate-blocked.png)

### T08

**刷新并使用同一个关联 Soul。** 沿用原图、详情和标签页，将原 NFT ID 与原持有人一起补到详情顶部，便于和上屏回执比对。实测现有 H5 在 `Overview → Origin and identity` 显示原 NFT。 [刷新后详情实测](screens/05-soul-after-refresh.png)

![目标 T08：同一个 Soul 的原图、原 NFT ID、原持有人和内容标签页](prototypes/08-linked-soul.png)

刷新 `#/so/soul/SOUL-00102` 后核对 Soul ID、`Personal Join` 来源、原 NFT 和当前持有人。点 **Soul Character** 读回填写的人格，点 **Memory** 展开 **Founding memory** 读回上传的内容。点 **Overview** 回到关联信息。需要回 [T07](#t07) 时用原 Join 回执链接，现有 H5 可从 **Saved requests** 或 Join 的 **Open latest result** 返回。内容被锁时，切回准备钱包再重开同一详情。

## 实测验收

| 场景 | 观察结果 |
| --- | --- |
| 桌面正常完成 | `REQ-00101` 先确认存储 `REQ-00101/1/1`，后确认发行 `REQ-00101/2/1`。余额依次为 100.00、99.96、99.90 demo USDC，最后仅新增一个关联 Soul。 |
| 详情与使用 | 回执 **View Soul**、刷新和 **My Souls → Manage** 都是 `SOUL-00102`，对应 `STATE-00102`、`OC-00102`。原 NFT 为 `NFT-STARFARER-001`，来源为 Personal Join，持有人为 NFT Holder。人格与创始记忆实际读回。结果未挂牌。 |
| 手机 390 × 844 | 从原 **Expand to Soul** 进入，连 NFT Holder，选相同 ID，**Continue** 到 Living Content。所查两屏无横向溢出。 |
| 错钱包、返回、重复 | 断开钱包及 OC Owner 都看不到选择卡。内容页和预览的 **Back** 保留选项及文本。再次进入已完成的 Join 打开同一请求，新增请求、费用和 Soul 均为 0。 |
| 取消、拒签、结果未知 | 取消存储为 0/2，可从原页返回同一请求。发行拒签为 1/2，存储回执保留。签后未知刷新仍为 1/2，用原钱包从 **Saved requests** 找回并查询，沿用原签名引用结算到 2/2。回详情刷新再次读到同一 NFT 和记忆。 |
| 请求和内容权限 | OC Owner 的 **Saved requests** 看不到 NFT Holder 的请求，直达原请求需切回准备钱包。在结果的 Memory 页切到 OC Owner，私有正文和追加按钮均不可用。 |

桌面主线、手机和恢复分别使用独立浏览器上下文。样例编号在各账本独立起算。原 NFT 及钱包归属是 H5 的固定演示数据，余额、签名回执及 Soul 状态来自本地账本。这里验收的是浏览器流程与持久化。生产链上的持有人查询、真实签名、转手后的归属规则及到期处理需要另行验证。目标图的持有人提示应从生产持有查询取值。

[实测记录 JSON](run-result.json) · [Playwright 操作脚本](run.mjs) · [目标图生成脚本](render-targets.mjs)

在角色工作树根目录运行下列命令可复验。后两条使用现有发布构建和本机 Chrome。目标图脚本只加载临时 HTML 副本，复用发布版样式与资产。

```sh
python3 -m http.server 8802 --bind 127.0.0.1 --directory outputs/round-2-v1.4.0/dist
# 在另一个终端运行
ROLE12_SNAPSHOTS=1 node docs/role-runs/12-nft-join/run.mjs
node docs/role-runs/12-nft-join/render-targets.mjs
```
