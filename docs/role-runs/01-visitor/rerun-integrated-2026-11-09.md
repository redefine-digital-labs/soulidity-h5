# 已连接钱包的访客 · 集成候选重跑

2026-11-09。冻结候选 `e272e25c77d5982c87e3b03c18e0b6afb172f670` 的访客主线在 1440 和 390 px **通过**。从角色目录进入 Market Buyer，试穿不改账本，买入后同一 `SOUL-WAYFINDER` 才能开启永久衣柜。替换为 Amber 后刷新读回修订 2，卸下叠层后刷新仍保留衣柜。此前的私有 Sprite 跨标签断开阻断项 **已通过复验**。本轮未发现阻断。市场搜索/筛选在连接时丢失，手机购买入口仍在首屏以下，目录尚缺从默认 Teal 到目标 Amber 的明确操作。

## 候选与隔离方式

- 开始时 `http://127.0.0.1:8759/journeys/index.html#01-visitor` 返回 HTTP 200，HTML 和 app.js 均匹配。浏览器重跑前再次检查，8759 的入口 HTML 已变为 `4ac01a86cf7a8f0c070330648b143e97ad948037fd777b2b447598caf8d0ca08`。因此从只读 `site-coordination/outputs/h5-18-candidate/soulidity-h5-preview.tar.gz` 解包到临时目录，独立绑定 `127.0.0.1:8781`。实际走查从同一路径的 `#01-visitor` 开始。
- 8781 的入口 HTML 与 app.js 均返回 HTTP 200。实际响应的 app.js SHA-256 为 `5bbd450ddd3c977b6ca2c5f067bf6ee0f89761112d4d7368f0c985441151b687`，入口 HTML SHA-256 为 `2d5c76e952445f9014d5066ed06f11e0513243f8f2f78d88c6a7820ae16683fb`。压缩包 SHA-256 为 `d26eaf114500c55c7710cd5a1de05becfbcb96d468a1e12589af8c1cb2a08bf3`。页脚仍显示 v1.4，版本以冻结指纹为准。
- Chrome 全新独立会话分别跑 1440 × 1024、390 × 844 和关键屏 320 × 720。手机使用触摸和移动视口。另用两个新会话分别做目录交接及 Sprite 权限测试。角色目录入口、七张目标图和原角色报告均可从冻结包读取。原件路径以 `output/user-guide-confirmed-ui/` 为根，图号沿用原手册。

## 七步实走与现有目标对照

| 目录步骤及目标图 | 实测动作和结果 | 对照与证据 |
| --- | --- | --- |
| **1 · 从市场连接买家钱包** · `01a-connect-wallet.jpg` | 从目录的「打开 H5 起点」进 `/?journey=01-visitor#/so/market`。起点自动选中 Market Buyer 并移除 URL 的 `journey` 参数。此时不持有 Wayfinder、无授权、无请求。断开仅作前置对照；再从页头 Connect demo wallet 选 Market Buyer，仍在 `#/so/market`。390 从详情及 Wardrobe 也分别留在原路由。桌面和 390 的钱包弹窗 Esc 关闭后，焦点回到原钱包按钮。 | 原 J03 `screens/so22-login.png` 的连接后回到当前任务与实际路由一致。目录启动已经连好钱包，目标图和手动连接说明适用于尚未连接时。搜索及筛选丢失见 I01。 [角色入口](rerun-integrated-2026-11-09-screens/01-entry-1440.jpg) · [手动连接](rerun-integrated-2026-11-09-screens/02-connect-1440.jpg) |
| **2 · 打开 Wayfinder 挂牌** · `02-connected-listing-detail.jpg` | 从 Market 点 TINY Wayfinder。页头 Market Buyer，当前持有人 Maker Creator，资产 `SOUL-WAYFINDER`，价格 12.00 demo USDC。Buy Soul / Try Wardrobe 可用，隐藏改价、撤单、持有人配置和实际衣柜入口。直达 Wayfinder 设置或 Starfarer 实际衣柜会要求当前持有人。Character、Memory、Skills、Sprite 未出正文及下载，Access 六项 Restricted。 | 原 J29/J30 `screens/so01-detail-info.png` 与 H5 都可读资产及身份。目标图把价格和操作放在同一区域，另有权限摘要，候选要进 Access 才见权限状态。手机首屏差异见 I02。 [1440 详情](rerun-integrated-2026-11-09-screens/03-connected-detail-1440.jpg) · [390 首屏](rerun-integrated-2026-11-09-screens/08-connected-detail-390.jpg) · [权限](rerun-integrated-2026-11-09-screens/04-private-access-1440.jpg) |
| **3 · 练习穿戴** · `03-amber-practice.jpg` | Try Wardrobe → Amber signal → Equip。槽位、背包和实际画布变为 Amber。整份浏览器账本前后逐字节一致。刷新仍在相同 Wardrobe 路由和 Market Buyer，练习复位为 Teal。公开练习与私有正文及实际装备读取分别受控。 | 目标和候选画布及可用动作相符。与 J35B `screens/so30-wardrobe.png` 的持久装备分开。候选仍用 Equip、Replace、Remove overlay，目标措辞更明确。 [1440 练习](rerun-integrated-2026-11-09-screens/05-practice-1440.jpg) · [390 练习](rerun-integrated-2026-11-09-screens/09-practice-390.jpg) · [320 练习](rerun-integrated-2026-11-09-screens/14-practice-320.jpg) |
| **4 · 核对买家报价** · `05-review-purchase.jpg` | Go to purchase 聚焦 Buy Soul。打开 Review purchase，确认同一 Soul、卖家、买家总额 12.00 和卖家净收 10.50。Cancel 返回原 Wardrobe，账本一致。重新打开后点 Prepare purchase request，才进入待确认请求。 | 费用、交付和返回与 J43 `screens/so42-buy-review.png` 的审核顺序一致。目标图把 Buyer total 独立放在提交前，候选在费用表首行显示 Buyer pays。 [1440 报价](rerun-integrated-2026-11-09-screens/06-quote-1440.jpg) · [390 报价](rerun-integrated-2026-11-09-screens/10-quote-390.jpg) |
| **5 · 确认同一 Soul 交付** · `06a-purchase-confirmed.jpg` | 两档均确认原 `REQ-00101`，结果 1 阶段、1 收据，`View asset` 回到同一 Soul。另从目录本步链接打开 `#/requests`，选回同一笔零确认请求并完成。买家余额 100.00 → 88.00。Soul 转入 Market Buyer，原封面保留，持有期增至 1，挂牌清除，练习状态未写入装备，独立 Item 记录不变。 | 与目标图的同对象交付一致，候选按钮名为 View asset。My Souls 在买家钱包列出 Wayfinder，原卖家钱包不再列出，原卖家直达衣柜受限。 [购买回执](rerun-integrated-2026-11-09-screens/07-receipt-1440.jpg) |
| **6 · 确认永久开启衣柜** · `06b-confirm-permanent-setup.jpg` | 买入后详情才出现 Set up wardrobe。点 Use Wayfinder layer example → Review wardrobe setup → Create Soul equipment，两步确认 `REQ-00102`。另从目录本步直达已买 Soul 的 Wardrobe，用 Use demo layers to set up 跳到同一配置，未先点 Amber 时默认 Teal。 | 保留原封面、800 × 800 和同一 Soul。J35/J35B 的衣柜入口与确认结果可读。目标审核图显示默认 Amber，候选审核只列 Signal overlay，未列默认样式。见 I03。 [永久开启审核](rerun-integrated-2026-11-09-screens/07b-setup-1440.jpg) |
| **7 · 刷新读回实际装扮** · `06c-owner-current-equipment.jpg` | 两档初始读到 Current · Teal signal。买家点 Amber signal → Replace selected，刷新后仍是 Amber、修订 2、原封面不变，当前外观与原导出可切换。目录最后一步直达同一衣柜。另卸下 Signal overlay 并刷新，空槽、底图与已开启衣柜仍在，修订 3。 | 与 J35B 的当前装扮、原始图片分开展示一致。目标 Amber 在候选需要选择后保存，目录只写确认默认装扮，见 I03。 [默认 Teal](rerun-integrated-2026-11-09-screens/17-catalog-default-teal.jpg) · [1440 持久 Amber](rerun-integrated-2026-11-09-screens/07c-wardrobe-current-1440.jpg) · [390 持久 Amber](rerun-integrated-2026-11-09-screens/11-wardrobe-current-390.jpg) · [卸下后仍可用](rerun-integrated-2026-11-09-screens/18-wardrobe-empty-permanent.jpg) |

七张目录目标图逐一解码，并与本角色已有原型文件核对字节指纹。目录的购买回执、配置和实际衣柜入口打开时保留原钱包与账本。浏览器主线未记录页面异常或资源请求失败。本轮未给卖家预置已购 Pack 通行证，通行证去向未实测。

## 私有 Sprite 断开复验

在独立本地会话中以 Maker Creator 为 Wayfinder 上传一私一公两个 Sprite。A 标签先打开 `SPRITE-00102` 私有版本，图及两个下载动作可见。B 标签点 Disconnect，A 收到未连接状态后私有弹窗自动关闭，私有行、PNG 和配置下载入口都消失。公开 `SPRITE-00104` 仍能打开。再只向 Market Buyer 授予 Sprite，验证它能打开私有 Sprite 而 Soul Character 仍受限。从 B 断开后，A 的私有弹窗和下载入口同样消失，刷新仍只见公开版本。V03-02 的原复现通过，V03-09 的版本号差异见 I05。 [有权的私有弹窗](rerun-integrated-2026-11-09-screens/15-private-sprite-owner.jpg) · [断开后的公开历史](rerun-integrated-2026-11-09-screens/16-private-sprite-closed.jpg)

## 剩余差异与验收标准

| 编号 | 实测问题 | 验收标准 |
| --- | --- | --- |
| **I01 · 一般** | 1440 和 390 在 `#/so/market` 输入 Wayfinder、展开 Filters 后，从页头断开会清空搜索及收起筛选。再次输入并展开，再连接 Market Buyer，仍留在同一 Market 路由，但两项也重置。 [连接后市场](rerun-integrated-2026-11-09-screens/02b-market-after-connect-1440.jpg) | 同页连接保留公开市场的查询和筛选，私有内容继续按新钱包重新判权。 |
| **I02 · 一般 · 延续 V03-04** | 390 × 844 连接后 Try Wardrobe 的顶部为 y=666，Buy Soul 为 y=860；320 × 720 分别为 y=711、905。购买按钮在两档都低于首屏；320 的试穿按钮仅在首屏露出 9 px。目标 02 移动图把价格及两个动作放在首屏。 [390](rerun-integrated-2026-11-09-screens/08-connected-detail-390.jpg) · [320](rerun-integrated-2026-11-09-screens/13-connected-detail-320.jpg) | 已连接非持有人打开普通 Wayfinder 详情，390 与 320 的首屏均见价格、完整购买和试穿按钮。 |
| **I03 · 一般** | 目录设置步骤在默认试穿状态点 Use demo layers to set up 会保留 Teal。审核未显示选中的样式，最后一步只要求确认默认装扮，和 06B/06C 的 Amber 图不同。实际选 Amber 并 Replace selected 后可正确持久保存。 [默认 Teal](rerun-integrated-2026-11-09-screens/17-catalog-default-teal.jpg) | 审核明示当前默认样式，目录在设置前明确选择 Amber，或在已开启衣柜后明确 Amber → Replace selected。照目录操作后刷新读回图示样式。 |
| **I04 · 一般 · 前置对照** | 320 已连接时菜单右边界 x=292，按钮完整可见。断开后 Connect demo wallet 加宽，右边界变为 x=335，窗口裁掉约 15 px，整页宽度仍为 320。 [320 未连接](rerun-integrated-2026-11-09-screens/13b-disconnected-menu-320.jpg) | 320 下连接前后菜单都完整可见，左右内侧都能点到。 |
| **I05 · 一般 · 延续 V03-09** | 同一公开 `SPRITE-00104` 在持有人可见列表为 V2，在断开后仅公开可见的列表变成 V1。私有权限隔离本身通过。 [断开后的公开历史](rerun-integrated-2026-11-09-screens/16-private-sprite-closed.jpg) | 公共版本对各观看身份保留同一编号，隐去私有项时只变更可见条目。 |
