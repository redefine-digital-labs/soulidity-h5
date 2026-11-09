# 03 · Maker 作者 · 第一轮

2026-11-09（莫斯科时间）实测。H5 **v1.3.1**，`codex/role-03-maker` 的基线为 `4709aaa`。Python 静态服务器直接提供该提交的 `dist`。截图来自同一次完整运行的独立 Chrome 156 配置，视口 1440 × 1080。写入、钱包批准和资产收据均为本地原型模拟，通过页面操作产生。浏览器账本仅用于读取和比对。

- 线上入口为原私有 H5 的 Creator Studio。本次只读访问返回 HTTP 401，截图及运行结果均来自本地。 [原私有 H5](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/ac/studio)
- 本地入口为同一路由。首次进入时使用新浏览器配置，保存的 Maker、PNG、钱包权益及 Soul 需要在同一配置中继续操作。 [本地 Creator Studio](http://127.0.0.1:8763/#/ac/studio)

```sh
python3 -m http.server 8763 --bind 127.0.0.1 --directory dist
```

| 演示钱包 | 界面地址缩写 | 本轮用途 |
| --- | --- | --- |
| Maker Creator | `0xcacacaca…cacaca` | 新建草稿、配置、发布 V1 和 V2、检查历史与发布跳转 |
| OC Owner | `0xa1a1a1a1…a1a1a1` | 购买准确版本的 Maker access、生成 V1 Soul、重新打开衣柜和 Player |

右上角的钱包按钮可切换角色。文中的 ID 是这次从干净配置开始所得，重跑时用自己的结果 ID。

## 1. 用原 Creator 编辑器建 Maker 和保存检查点

1. 切到 **Maker Creator**。在 Creator Studio 点 **New OC Maker**，输入 `Signal Archive Maker`，保留 800 × 800，选择 **Blank canvas**，点 **Create OC Maker**。
2. 在 **Components** 中用 **Add Part** 建立 `Archive base` 和 `Signal`，两个 Part 都勾选 **Required**。每个 Part 用 **Add Item** 建 Item，填写 **Item name** 和 **Style name**，通过 **Style PNG** 上传下表素材。对 `Amber signal` 再点 **Add Style**，保留继承的 PNG，将新 Style 命名为 `Amber offset`，X 设为 14。
3. 保持两个 Part 的初始 Fixed 行为及未开启的衣柜，点 **Save**。这是历史里的 **Checkpoint 1**。

| Part | Item | Style | 800 × 800 PNG |
| --- | --- | --- | --- |
| Archive base | Wayfinder base | Original base | [oc-wayfinder.png](../../../dist/assets/oc/oc-wayfinder.png) |
| Signal | Teal signal | Teal overlay | [signal-teal.png](../../../dist/assets/wardrobe-demo/signal-teal.png) |
| Signal | Amber signal | Amber overlay | [signal-amber.png](../../../dist/assets/wardrobe-demo/signal-amber.png) |

**实际结果 · 通过。** 原 Creator 工作台的 Parts 列表、画布和样式检查器中均能读到已创建的内容。两个新 Part 在开启衣柜前均保存为 Fixed。 [编辑器截图](01-creator-editor.jpg)

## 2. 配置并发布 V1，创建以后用于回查的 Soul

1. 进入 **Composable Items**，打开 **Enable Soul wardrobe**。保留 `Archive base` 为 **Fixed in base**，把 `Signal` 改为 **Wardrobe Slot**，容量选 **2**。把 **Third-party Item admission** 设为 **Certified + open**，勾选 **Allow independently owned Item assets**。
2. 暂留 **Signal default** 为 **No default**。界面提示 `Signal needs an included unconditional default.`。点 **Publish**，检查 **Composable wardrobe configuration** 显示 **Needs attention**，且 **Continue to publish** 禁用。关闭预检，选择 `Teal signal` 为默认项。
3. 在 **Commerce** 把 **Access fee** 设为 2，点 **Save**。重新点 **Publish**，六项均为 **Ready**。在 **Continue to publish** 后分别批准 **Approve asset storage** 和 **Publish Maker version**。
4. 为复验发布跳转，在 **Maker Creator** 钱包下先点 V1 收据的 **Open in Player → Start making**，建立 V1 会话。回到 V1 发布收据，切 **OC Owner**，点 **Open in Player → Get Maker access**。确认 2.00 demo USDC，点 **Return to original page → Start making**。在 **Identity** 把 **OC Name** 改为 `Archive Scout V1`，保留默认外观，点 **Export & Complete → Player Complete**，批准两个阶段。
5. 从完成收据点 **Open in Soulidity → Wardrobe**，记录同一个 Soul 的绑定版本。

**实际结果 · 通过。** 缺默认项时预检拦截，补齐后 V1 发布收据为 `REQ-00102`（2/2），Maker 为 `MAKER-00101`。OC Owner 的 V1 access 收据为 `REQ-00103`，Player Complete 收据为 `REQ-00104`。生成 `SOUL-00105` / `OC-00105`，衣柜显示永久启用，绑定 `MAKER-00101 · V1`。 [缺默认项预检](02-v1-missing-default.jpg) · [V1 配置](03-v1-policy.jpg) · [V1 发布收据](04-v1-publish-receipt.jpg) · [V1 Soul](04b-v1-soul-created.jpg)

## 3. 发布 V2，核对历史和已发布的准入政策

1. 切回 **Maker Creator**，从 Creator Studio 编辑同一个 Maker。**Composable Items** 的衣柜开关保持打开并禁用，提示后续修改适用于以后发布的版本。
2. 把 `Signal` 容量改为 **1**，默认项改为 `Amber signal`，准入改为 **Certified only**，取消 **Allow independently owned Item assets**。在 **Components** 将 `Amber signal` 重命名为 `Amber beacon V2`。在 **Maker Info** 将公开描述改为 `V2 uses a single Signal position and a new included default.`，在 **Commerce** 把 **Access fee** 改为 3。
3. 点 **Save → Publish → Continue to publish**，批准相同的两阶段。核对收据上的 Maker ID 和发布版本 2。
4. 从收据点 **Manage Maker → History**。找到三个检查点和两条发布记录。**Checkpoint 1** 标为 **Fixed checkpoint · view only**，该行只显示编号、日期和只读标签，没有打开内容或恢复的按钮。点击 **Published V1** 行的 **Restore as draft**，回到 **Composable Items**，草稿读回容量 2 和 **Certified + open**。
5. 打开 **Item Studio** 的 `#/ac/items/<Maker ID>/v1`，读到 V1 的 **External admission** 为 `OPEN`。在 **Maker release** 切到 **V2 · Composable**，读到 `CERTIFIED`，Base Item 表单提示独立 Item 政策须启用。这里核对的是 Maker 发布政策，未为外部 Product 执行审批或发行。

**实际结果 · 通过。** V2 发布收据为 `REQ-00106`（2/2）。在 V2 发布前后比对 V1 快照和旧 Soul 记录，内容一致。将 V1 恢复为草稿后，两份发布记录和旧 Soul 记录仍与恢复前一致，Item Studio 也继续按发布版本读政策。固定检查点的界面证据限于列表元数据。 [V2 配置](05-v2-policy.jpg) · [V2 发布收据](06-v2-publish-receipt.jpg) · [版本历史](07-version-history.jpg) · [Item Studio 的 V2 政策](08-item-studio-v2.jpg)

## 4. 用旧 Soul 验证换装和 Player 版本隔离

1. 切回 **OC Owner**，打开 `#/so/soul/<Soul ID>/wardrobe`。同一 Soul 仍显示 **Bound Maker release** 为 V1，且页面提示 Maker 已发布 V2、该 Soul 继续使用 V1。
2. 点 **Open Wardrobe**。确认 `Archive base` 为固定层，**Equipment slot** 仍有 `Signal · 1` 和 `Signal · 2`，第一槽当前为 `Teal signal`。在第二槽选 `Amber signal · Amber overlay`，依次点 **Review & apply look → Review equipment request → Approve and continue**。
3. 返回衣柜并刷新页面，再选第二槽。确认 **Current · Amber signal**、版本 V1，装备修订号由 1 增至 2。Soul ID、OC ID、State ID 和原封面引用均与更新前一致，固定层及第一槽保留原选择。
4. 点衣柜的 **Source Maker** 链接，确认落到 `#/ac/player/<Maker ID>/v1`。已购 V1 可继续制作，**Maker license** 显示版本 1、2.00 demo USDC，`Signal` 中显示 `Amber signal`。
5. 从 V1 Player 点 **Open V2 Player**。先确认 V2 许可页显示 3.00 demo USDC 及 **Get Maker access**。购买并确认后回 Player 点 **Start making**，检查 V2 的 `Signal` 选择器中默认选中 `Amber beacon V2`。

**实际结果 · 通过。** 同一个旧 Soul 用 V1 的第二槽完成换装，收据 `REQ-00107`。两条 Player 路由分别读到各自的样式与价格。V1 的权益未解锁 V2，V2 单独购买的收据为 `REQ-00108`。购买后旧 Soul 仍绑定 V1。 [旧 Soul 绑定](09-old-soul-binding.jpg) · [V1 换装确认](10-v1-wardrobe-review.jpg) · [刷新后 V1 第二槽](11-v1-wardrobe-reload.jpg) · [V2 许可门槛](12-v2-license-gate.jpg) · [V2 Player 默认项](13-v2-player.jpg)

## 第二轮复验

**发现 · V2 发布收据的 Open in Player 可打开 V1。** 在 Maker Creator 钱包保留已开始的 V1 会话后，打开 V2 的成功收据 `#/request/REQ-00106`，核对 **Published version 2**，点击 **Open in Player**。实测进入无版本段的 `#/ac/player/MAKER-00101`，页眉显示 **V1**。同次运行中显式打开 `#/ac/player/MAKER-00101/v2` 可读到 V2。 [V2 发布收据](06-v2-publish-receipt.jpg) · [从收据跳入的 V1 Player](14-v2-receipt-opens-v1.jpg)

1. 从干净浏览器按第 1–3 节重跑。必须在 **Maker Creator** 先进入 V1 并点击 **Start making**，之后用同一钱包发布 V2。第二轮在 V2 成功收据上点击 **Open in Player**，预期直接打开 `#/ac/player/<Maker ID>/v2`，页眉显示 **V2**。再从旧 Soul 的 **Source Maker** 进入 Player，预期仍打开 `/v1`，V1 会话可继续制作。
2. 从 **History** 恢复 **Published V1** 为草稿，确认草稿恢复容量 2 和公开准入，Item Studio 仍读到 V2 为 `CERTIFIED`。从同一个旧 Soul 的衣柜第二槽确认换装并刷新，核对 V1、两个位置和收据。用 OC Owner 核对 V1 已付权益与 V2 的单独购买入口。

本地浏览器运行未捕获页面错误、控制台错误或外部资源请求。基线的 `npm test` 共 16 项通过。
