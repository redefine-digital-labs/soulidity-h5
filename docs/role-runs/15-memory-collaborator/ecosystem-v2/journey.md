# 15｜内容委托、记忆追加与代理接续

**目标。** 从持有人的同一 Soul 发出有限授权，让正确的钱包或受支持的代理用到该能力。区分读取、追加、撤销、到期、换手和代理退出。以同一对象、具体原文、权限读回及原请求作为完成条件。

[打开可点击原型](prototype/index.html) · [本机预览](http://127.0.0.1:8916/prototype/) · [覆盖与不可达](coverage.md) · [11 月 17 日新增实测](continuation-2026-11-17.md) · [集成交接与独立验收](handoff.md)

## 版本与入口

| 证据层 | 入口和实际范围 |
| --- | --- |
| 管理台账 | 私有 `codex/ecosystem-role-atlas@0b3cfce9846f7b82834777f15490f33134bb15ab`。保留 C03、C05、C06、C09、C11、X07；新情境按父编号分配。 |
| 本轮重新实跑 | `05c0cea16454531ff5a633e914e33830e9aaf287` 从 Git 提取的原构建。以新隔离浏览器点击角色 15 的「打开 H5 起点」。从发布记录核对 app、主题、入口、目录字节指纹。端口 8915。[角色入口](http://127.0.0.1:8915/journeys/index.html#15-memory-collaborator) · [私有 Sites 发布入口（cc5cf99）](https://soulidity-18-role-journeys-h5.hixiaopai.chatgpt.site/journeys/index.html#15-memory-collaborator) |
| 原产品与拆包候选 | 原手册 Grants、Memory 和 Account；一体包 `0cfb60a29b2b378dd9fbf31970b324b2ef2e301e` 与本地 sprint-01 拆包源码。只据源码区分读写、范围覆盖、Agent 连接和退出，未执行真钱包和真实客户端。[出处与待决](handoff.md#查证路径) |
| 目标设计 | 原型基于 H5 的原主题和 Wayfinder 封面，复用 Access、Memory、钱包确认、回执和 Saved requests。逐屏标注 H5 实测、有缺口的设计、源码依据或待验目标。Agent 控件、日志与退出均为设计。 |

复跑日期 2026-11-09，Europe/Moscow。桌面 1440×1000、手机 390×844、窄屏 320×700 用各自新账本。H5 收到的 `app.js` 为 `7fffc3ae87fc4492d6b918b9573d908a128b7a6d795853acf499ec94b69873ca`，角色入口 HTML 为 `2d5c76e952445f9014d5066ed06f11e0513243f8f2f78d88c6a7820ae16683fb`。主题 `abd7f55eee5c826bb9deb99ea711d56691e7c78c75e1e81ef43573265f3245b3`，目录 `917c3c878cd898932c4a013f4c25a80a9e3c07d95bb48a3db5796788a427c9b8`。均 HTTP 200。[1440 日志](evidence-1440.json) · [390 日志](evidence-390.json) · [320 日志](evidence-320.json) · [复跑脚本](audit-h5.cjs)

运行方式：从已装 Playwright 的角色工作树启动。将 `05c0cea` 的 `dist`、`journeys`、`docs/role-runs` 和 `src/journey-scenes.json` 提取到临时目录，执行 `node journeys/build.mjs` 生成原角色目录，再用 Python HTTP server 只服务 `dist`。在角色根目录运行 `ROLE15_VIEWPORT=1440 node docs/role-runs/15-memory-collaborator/ecosystem-v2/audit-h5.cjs`，可改 `ROLE15_H5_ORIGIN` 和视口为 390 或 320。原型可直接在浏览器打开文件，或在本目录运行 `python3 -m http.server 8916 --bind 127.0.0.1`。

## 第一轮实测结果

- **初始对象和真实用起来的结果。** Maker Creator 持有 `SOUL-WAYFINDER`，epoch 0，挂牌 12.00 demo USDC，已有一条创始记忆且无授权。点 `Use Market Buyer address`，勾 `Append Memory`，确认 `REQ-00101`。持有人付 0.02，受邀人余额仍为 100.00。切 Market Buyer，Access 分列追加已授权、读取受限。受邀人输入 “Wayfinder field log: the lantern at Meridian Dock was relit. Meet by the north gate.”，核对象、正文和费用后确认 `REQ-00103/1/1`。只扣该钱包 0.02。新增 `MEMORY-00104` 归原 Soul，切回 Maker Creator 展开 `Memory 1` 并刷新读回同一原文，创始记录仍在。[入口](screens/1440-00-role-entry.png) · [授权](screens/1440-01-owner-grant-form.png) · [授权确认](screens/1440-02a-grant-review.png) · [授权回执](screens/1440-02b-grant-receipt.png) · [读写状态](screens/1440-02c-buyer-access.png) · [追加确认](screens/1440-04-buyer-append-review.png) · [追加回执](screens/1440-05-buyer-append-receipt.png) · [桌面读回](screens/1440-06-owner-memory-readback.png)
- **手机。** 两种窄屏均实际打开同一对象、填写、确认、切钱包读回并撤销，未见整页溢出。两个回执的 `Open Memory` 都保留当前钱包；用 Market Buyer 从自己的回执返回时，历史依旧受限。[390 编辑](screens/390-03-buyer-compose.png) · [390 读回](screens/390-06-owner-memory-readback.png) · [320 编辑](screens/320-03-buyer-compose.png)
- **范围和费用。** 单独授予读取只开放历史。分两条 Grant 后，Market Buyer 可写并自己读回；撤追加留读取、撤读取留追加均已实跑。H5 双范围合在一条时，`Revoke Docs` 会一并撤掉两项。已有追加的受邀钱包另买 24 小时读取花费 2.50，读取与追加并存。格式无效地址不进确认；过去有效期在 H5 仍可签并收费，但收件人无法获得追加能力。[双权限读回](screens/1440-09-both-scope-readback.png) · [撤追加保留读取](screens/1440-10-read-remains.png) · [组合授权原控件](screens/1440-11-combined-scope-actions.png)
- **撤销、到期、原请求。** 撤销后旧编辑器消失，撤前准备的请求恢复后确认失败，买家余额不变，持有人仍能读回已经写入的内容。到期分支在 18:00 写入并准备下一条，18:05 到期，18:06 确认旧请求时拒绝，刷新后写入控件消失。测试取消、拒签、模拟失败和错钱包。已签结果未知先刷新再查同一签名引用，只追加及扣款一次。[撤销后](screens/1440-07-buyer-memory-after-revoke.png) · [旧请求拒绝](screens/1440-08-buyer-stale-request-rejected.png)
- **实际换 owner。** 第三个钱包 OC Owner 以 12.00 demo USDC 买入，`View asset` 打开原 Soul，epoch 0 → 1，双范围 Grant 清空。新 owner 展开两条原记录；Maker Creator 无法发 Grant 或读写旧私有正文，Market Buyer 也失去原两项权限。新 owner 再授权后，旧 epoch 的 `REQ-00105` 仍返回 `Soul ownership changed.`，无新写入或扣款。结束旧请求，重新创建 `REQ-00109` 才可写入第三条。旧读取报价清理由模型代码查证，本成交样例未设置价格报价。[成交](screens/1440-12-same-soul-bought.png) · [新 owner 读回](screens/1440-13-new-owner-history.png) · [重授后旧代际拒绝](screens/1440-14-stale-epoch-after-regrant.png)
- **跨角色。** 15 自交接进入同一 Memory；15 → 16 进入同一 Wayfinder 的 Access，保留账本和当前钱包。10 → 15 当前目录只接到预置 Wayfinder，其他原对象由其持有人在 **My Souls → Manage → Access** 打开。Owned 卡仅保留 **Manage** 和 **Sell / Manage listing**，内容在同一 Soul 内操作。衣柜永久开启沿现有规则，内容权限变化不属于衣柜设置。

## 原型怎么操作

每个小节逐屏链接可直接开指定情境。默认按该情境的主路径点击。钱包确认允许取消、拒签、未知和失败；原型的输入在同一页面会话内跟到确认预览。真正的刷新恢复用上节 H5 证据核对。以下每屏均是原型，实拍仅位于 `screens/`。[逐屏交互检查记录](prototype-proof.json)

[授权回执设计](prototype/screens/design-grant-handoff.png) · [撤一留一手机设计](prototype/screens/design-revoke-one-scope.png) · [旧代际失败设计](prototype/screens/design-stale-epoch.png) · [代理日志设计](prototype/screens/design-agent-log.png) · [代理退出手机设计](prototype/screens/design-agent-exit.png) · [先撤资产再解绑设计](prototype/screens/design-unlink-after-revoke.png) · [320 确认设计](prototype/screens/design-append-review-320.png)


## C03 · 持有人按范围授权

本组反向与恢复入口 · [错误钱包](prototype/index.html#C03.03/1) · [地址或时间校验](prototype/index.html#C03.04/1) · [授权快照变化](prototype/index.html#C03.06/1)

### C03.01 · 持有人授权指定地址和有效范围

H5 05c0cea 实测有对应行为。入口 `/so/soul/SOUL-WAYFINDER/access`。起点为 **Maker Creator**，核对原 Soul 与当前范围。

| 画面及操作者 | 操作与去向 | 当前状态、约束或结果 |
| --- | --- | --- |
| [1 · Grant access](prototype/index.html#C03.01/1)<br>Maker Creator | **Authorize** → 第 2 屏 | 在同一 Soul 的 Access 指定收件钱包。对照已有效范围，再核对新选择。<br>收件人 · Market Buyer；作用域 · Append Memory · 追加；有效期 · No expiry |
| [2 · Authorize scoped content access](prototype/index.html#C03.01/2)<br>Maker Creator | **Approve and continue** → 第 3 屏 | 核对当前钱包、同一对象及有效范围。<br>作用域 · Append Memory · 追加；费用 · 0.02 demo USDC |
| [3 · Authorize scoped content access · Success](prototype/index.html#C03.01/3)<br>Maker Creator | **Open Memory** → 第 4 屏 | 授权回执确认后，收件人使用获授权的钱包打开同一 Memory。<br>收件人 · Market Buyer；已授予 · Append Memory · 追加；付款钱包 · Maker Creator；费用 · 0.02 demo USDC |
| [4 · Memory](prototype/index.html#C03.01/4)<br>Market Buyer | **Append memory** → [C05.01 · 2](prototype/index.html#C05.01/2) | 读取与追加分别核对。提交只增加新的记录。<br>当前范围 · Append Memory · 追加；追加费用 · 0.02 demo USDC |

**验收** · 确认前没有 Grant，确认后可按对象、钱包、范围和期限读回。

### C03.02 · 同地址追加授权，处理原有作用域

源码依据；具体发行组合待验证。入口 `/so/soul/SOUL-WAYFINDER/access`。起点为 **Maker Creator**，核对原 Soul 与当前范围。

| 画面及操作者 | 操作与去向 | 当前状态、约束或结果 |
| --- | --- | --- |
| [1 · Current grants](prototype/index.html#C03.02/1)<br>Maker Creator | **Review scope change** → 第 2 屏 | 该钱包已有 Memory。H5 增发独立追加行；原产品单槽需核对替换策略。<br>当前 · Memory · 读取；请求新增 · Append Memory · 追加 |
| [2 · 核对当前授权和待提交范围](prototype/index.html#C03.02/2)<br>Maker Creator | **查看集成待验** → 第 3 屏 | 原产品 Memory 位目前不能表达两个独立动作。原版 Agent 拓宽还需读取现有 mask，避免误覆盖。<br>当前 · Memory · 读取；H5 预期 · Memory · 读取 + Append Memory · 追加；目标合约 · 待确认独立操作位 |
| [3 · Memory](prototype/index.html#C03.02/3)<br>Maker Creator | 到达结果，回本情境起点 | 生产范围映射尚待确认。<br>结果 · 保留现有合法授权和原回执。 |

**验收** · H5 两条 Grant 权限取并集；候选替换槽必须先核对原范围、期望合并范围和已确认结果。

### C03.03 · 旧 owner 或错钱包尝试授权

H5 05c0cea 实测有对应行为。入口 `/so/soul/SOUL-WAYFINDER/access`。起点为 **Market Buyer**，核对原 Soul 与当前范围。

| 画面及操作者 | 操作与去向 | 当前状态、约束或结果 |
| --- | --- | --- |
| [1 · Content access and pricing](prototype/index.html#C03.03/1)<br>Market Buyer | **切换到持有人** → 第 2 屏 | 当前钱包不是持有人。只能查自己的读取和追加状态。<br>当前持有人 · Maker Creator；Grant access · 不可用 |
| [2 · Grant access](prototype/index.html#C03.03/2)<br>Maker Creator | **Authorize** → 第 3 屏 | 在同一 Soul 的 Access 指定收件钱包。对照已有效范围，再核对新选择。<br>收件人 · Market Buyer；作用域 · Append Memory · 追加；有效期 · No expiry |
| [3 · Authorize scoped content access](prototype/index.html#C03.03/3)<br>Maker Creator | **Approve and continue** → 第 4 屏 | 核对当前钱包、同一对象及有效范围。<br>作用域 · Append Memory · 追加；费用 · 0.02 demo USDC |
| [4 · Authorize scoped content access · Success](prototype/index.html#C03.03/4)<br>Maker Creator | **Open Memory** → [C05.01 · 1](prototype/index.html#C05.01/1) | 授权回执确认后，收件人使用获授权的钱包打开同一 Memory。<br>收件人 · Market Buyer；已授予 · Append Memory · 追加；付款钱包 · Maker Creator；费用 · 0.02 demo USDC |

**验收** · 无当前管理权就没有 Authorize；误打开别的钱包的请求也不能批准。

### C03.04 · 收件地址无效或有效期已过去

H5 已核对；含待实现交互。入口 `/so/soul/SOUL-WAYFINDER/access`。起点为 **Maker Creator**，核对原 Soul 与当前范围。

| 画面及操作者 | 操作与去向 | 当前状态、约束或结果 |
| --- | --- | --- |
| [1 · Grant access](prototype/index.html#C03.04/1)<br>Maker Creator | **更正地址与有效期** → 第 2 屏 | 先核对完整地址和所在网络；有效期用明确时区核对。<br>地址 · 格式无效；授权 · 尚未创建 |
| [2 · Grant access](prototype/index.html#C03.04/2)<br>Maker Creator | **Authorize** → 第 3 屏 | 在同一 Soul 的 Access 指定收件钱包。对照已有效范围，再核对新选择。<br>收件人 · Market Buyer；作用域 · Append Memory · 追加；有效期 · 有效期晚于当前时间 |
| [3 · Authorize scoped content access](prototype/index.html#C03.04/3)<br>Maker Creator | **Approve and continue** → 第 4 屏 | 核对当前钱包、同一对象及有效范围。<br>作用域 · Append Memory · 追加；费用 · 0.02 demo USDC |
| [4 · Authorize scoped content access · Success](prototype/index.html#C03.04/4)<br>Maker Creator | **Open Memory** → [C05.01 · 1](prototype/index.html#C05.01/1) | 授权回执确认后，收件人使用获授权的钱包打开同一 Memory。<br>收件人 · Market Buyer；已授予 · Append Memory · 追加；付款钱包 · Maker Creator；费用 · 0.02 demo USDC |

**验收** · 无效地址应停在表单。H5 可保存已到期的行且不会生效；原 Grant 要求未来时刻。目标确认前应纠正时间。

### C03.05 · 目标 Soul 不同或来源不受支持

H5 已核对；含待实现交互。入口 `/so/soul/SOUL-WAYFINDER/access`。起点为 **Maker Creator**，核对原 Soul 与当前范围。

| 画面及操作者 | 操作与去向 | 当前状态、约束或结果 |
| --- | --- | --- |
| [1 · 核对目标 Soul](prototype/index.html#C03.05/1)<br>Maker Creator | **检查同对象 Access** → 第 2 屏 | 来自角色 10 的另一 Soul 尚未传递实际 ID。先在 My Souls 识别原对象。<br>导航原入口 · My Souls → Manage → Access；当前演示 · SOUL-WAYFINDER |
| [2 · Grant access](prototype/index.html#C03.05/2)<br>Maker Creator | **Authorize** → 第 3 屏 | 在同一 Soul 的 Access 指定收件钱包。对照已有效范围，再核对新选择。<br>收件人 · Market Buyer；作用域 · Append Memory · 追加；有效期 · No expiry |
| [3 · Authorize scoped content access](prototype/index.html#C03.05/3)<br>Maker Creator | **Approve and continue** → 第 4 屏 | 核对当前钱包、同一对象及有效范围。<br>作用域 · Append Memory · 追加；费用 · 0.02 demo USDC |
| [4 · Authorize scoped content access · Success](prototype/index.html#C03.05/4)<br>Maker Creator | **Open Memory** → [C05.01 · 1](prototype/index.html#C05.01/1) | 授权回执确认后，收件人使用获授权的钱包打开同一 Memory。<br>收件人 · Market Buyer；已授予 · Append Memory · 追加；付款钱包 · Maker Creator；费用 · 0.02 demo USDC |

**验收** · 持有人从源 Soul 的 Manage 进入同 ID 的 Access。不能用预置 Wayfinder 的回执证明另一对象已获授权。

### C03.06 · 槽位容量或同地址授权快照已变化

源码依据；具体发行组合待验证。入口 `/so/soul/SOUL-WAYFINDER/access`。起点为 **Maker Creator**，核对原 Soul 与当前范围。

| 画面及操作者 | 操作与去向 | 当前状态、约束或结果 |
| --- | --- | --- |
| [1 · Current grants](prototype/index.html#C03.06/1)<br>Maker Creator | **Refresh access** → 第 2 屏 | 准备扩大授权时，另一项操作已改变当前槽位或可用容量。<br>原快照 · 不再匹配；原作用域 · 从实际对象重新读取 |
| [2 · Review grant update](prototype/index.html#C03.06/2)<br>Maker Creator | **Review target outcome** → 第 3 屏 | 按当前授权和容量判断能否继续。真正增加容量需要独立交易核价。<br>确认前 · 重读当前 scope 与期望范围；交易 · 按实际候选确认 |
| [3 · Memory](prototype/index.html#C03.06/3)<br>Maker Creator | 到达结果，回本情境起点 | 新授权待当前候选验收。<br>结果 · 原有合法范围继续按链上快照判断。 |

**验收** · 候选要以原槽位、容量和控制代际校验更新。预检失效后重新读回并审查范围；禁止覆盖别人的并行授权。

### C03.07 · 自建 Soul 从持有人交给追加者和读者

H5 已核对；含待实现交互。入口 `/so/soul/SOUL-00102/access`。 [本轮实测和已知缺口](continuation-2026-11-17.md)

| 画面及操作者 | 操作与去向 | 当前状态、约束或结果 |
| --- | --- | --- |
| [1 · My Souls · Manage](prototype/index.html#C03.07/1)<br>OC Owner | **Manage → Access** → 第 2 屏 | 从创建回执进入 My Souls，认准自己上传创建的 Soul。<br>对象 · SOUL-00102；卡片动作 · Manage · Sell |
| [2 · Grant access](prototype/index.html#C03.07/2)<br>OC Owner | **Authorize** → 第 3 屏 | 在该 Soul 内给 Market Buyer 授权。站内接续也按原 ID 进入。<br>收件人 · Market Buyer；作用域 · Append Memory · 追加；费用 · 0.02 demo USDC |
| [3 · Authorize scoped content access](prototype/index.html#C03.07/3)<br>OC Owner | **Approve and continue** → 第 4 屏 | 核对当前钱包、同一对象及有效范围。<br>作用域 · Append Memory · 追加；费用 · 0.02 demo USDC |
| [4 · Memory](prototype/index.html#C03.07/4)<br>Market Buyer | **Append memory** → 第 5 屏 | 切 Market Buyer 后核对同一 Soul。只能追加，创始内容仍受限。<br>当前范围 · Append Memory · 追加；追加费用 · 0.02 demo USDC |
| [5 · Append memory](prototype/index.html#C03.07/5)<br>Market Buyer | **Approve and continue** → 第 6 屏 | 核对本次新正文。钱包确认后再从原回执打开同一 Soul。<br>当前范围 · Append Memory · 追加；费用 · 0.02 demo USDC |
| [6 · Append memory · Success](prototype/index.html#C03.07/6)<br>Market Buyer | **Open Memory → 切回持有人** → 第 7 屏 | 确认完成。原钱包可查回执，回到同一 Soul 后按当前读取权限显示历史。<br>结果 · 1 of 1 confirmed；付款钱包 · Market Buyer；费用 · 0.02 demo USDC；新增记录 · Memory 1 |
| [7 · Memory](prototype/index.html#C03.07/7)<br>OC Owner | **回 Access → Revoke all** → 第 8 屏 | 展开 Memory 1 读回原文。刷新后仍能在同一 Soul 找到新增版本。<br>读取 · Granted；追加 · Granted；条数 · Founding memory + Memory 1 |
| [8 · Revoke all access](prototype/index.html#C03.07/8)<br>OC Owner | **Approve and continue** → 第 9 屏 | 撤销原追加行。已有 Memory 1 保留在该 Soul。<br>作用域 · Append Memory · 追加；费用 · 0.02 demo USDC |
| [9 · Grant access](prototype/index.html#C03.07/9)<br>OC Owner | **Authorize** → 第 10 屏 | 在同一 Access 单独授予读取，再交给角色 16 的受邀读者。<br>收件人 · Market Buyer；当前新增 · Memory · 读取；追加 · 已撤销 |
| [10 · Authorize scoped content access](prototype/index.html#C03.07/10)<br>OC Owner | **Approve and continue** → 第 11 屏 | 核对当前钱包、同一对象及有效范围。<br>作用域 · Memory · 读取；费用 · 0.02 demo USDC |
| [11 · Memory](prototype/index.html#C03.07/11)<br>Market Buyer | 到达结果，回本情境起点 | 展开 Memory 1 读回原文。刷新后仍能在同一 Soul 找到新增版本。<br>读取 · Granted；追加 · Restricted；条数 · Founding memory + Memory 1 |

**验收** · 从 My Souls 手动接续已实测。集成目录交接须传递实际 Soul ID 和当前钱包，两个 Grant 及内容原文都归同一对象。


## C05 · 只追加与操作恢复

本组反向与恢复入口 · [取消／拒签](prototype/index.html#C05.02/1) · [原请求结果未知](prototype/index.html#C05.03/1) · [确认失败](prototype/index.html#C05.04/1) · [错钱包](prototype/index.html#C05.05/1)

### C05.01 · 仅追加并由持有人读回

H5 05c0cea 实测有对应行为。入口 `/so/soul/SOUL-WAYFINDER/memory`。起点为 **Market Buyer**，核对原 Soul 与当前范围。

| 画面及操作者 | 操作与去向 | 当前状态、约束或结果 |
| --- | --- | --- |
| [1 · Memory](prototype/index.html#C05.01/1)<br>Market Buyer | **Append memory** → 第 2 屏 | 允许追加；读取需另授权。旧记录和提交后的正文不会在此钱包的历史中显示。<br>当前范围 · Append Memory · 追加；追加费用 · 0.02 demo USDC |
| [2 · Append memory](prototype/index.html#C05.01/2)<br>Market Buyer | **Approve and continue** → 第 3 屏 | 核对本次新正文。钱包确认后再从原回执打开同一 Soul。<br>当前范围 · Append Memory · 追加；费用 · 0.02 demo USDC |
| [3 · Append memory · Success](prototype/index.html#C05.01/3)<br>Market Buyer | **Open Memory** → 第 4 屏 | 确认完成。原钱包可查回执，回到同一 Soul 后按当前读取权限显示历史。<br>结果 · 1 of 1 confirmed；付款钱包 · Market Buyer；费用 · 0.02 demo USDC；新增记录 · Memory 1 |
| [4 · Memory](prototype/index.html#C05.01/4)<br>Market Buyer | **切回 Maker Creator** → 第 5 屏 | 回到 Memory，历史仍需读取许可。<br>结果 · 追加记录已保存。 |
| [5 · Memory](prototype/index.html#C05.01/5)<br>Maker Creator | 到达结果，回本情境起点 | 展开 Memory 1 读回原文。刷新后仍能在同一 Soul 找到新增版本。<br>读取 · Granted；追加 · Granted；条数 · Founding memory + Memory 1 |

**验收** · 买家可写，Memory 历史保持锁定；Maker Creator 读取新增记录，持有人收入不变。

### C05.02 · 取消或拒签后恢复原正文

H5 05c0cea 实测有对应行为。入口 `/requests`。起点为 **Market Buyer**，核对原 Soul 与当前范围。

| 画面及操作者 | 操作与去向 | 当前状态、约束或结果 |
| --- | --- | --- |
| [1 · Append memory](prototype/index.html#C05.02/1)<br>Market Buyer | **Approve and continue** → 第 2 屏 | 核对本次新正文。钱包确认后再从原回执打开同一 Soul。<br>当前范围 · Append Memory · 追加；费用 · 0.02 demo USDC |
| [2 · Saved requests](prototype/index.html#C05.02/2)<br>Market Buyer | **Resume original request** → 第 3 屏 | 取消保留原请求。回 Saved requests 查同钱包同一请求。<br>请求 · 原请求 / 原操作；状态 · Review cancelled / Signature declined；资金 · 按原回执核对 |
| [3 · Append memory](prototype/index.html#C05.02/3)<br>Market Buyer | **Approve and continue** → 第 4 屏 | 核对本次新正文。钱包确认后再从原回执打开同一 Soul。<br>当前范围 · Append Memory · 追加；费用 · 0.02 demo USDC |
| [4 · Append memory · Success](prototype/index.html#C05.02/4)<br>Market Buyer | **Open Memory** → 第 5 屏 | 确认完成。原钱包可查回执，回到同一 Soul 后按当前读取权限显示历史。<br>结果 · 1 of 1 confirmed；付款钱包 · Market Buyer；费用 · 0.02 demo USDC；新增记录 · Memory 1 |
| [5 · Memory](prototype/index.html#C05.02/5)<br>Maker Creator | 到达结果，回本情境起点 | 展开 Memory 1 读回原文。刷新后仍能在同一 Soul 找到新增版本。<br>读取 · Granted；追加 · Granted；条数 · Founding memory + Memory 1 |

**验收** · 请求归准备钱包，取消或拒签无写入、无扣款。更改正文前结束原请求，再创建新请求。

### C05.03 · 广播或签名后结果未知

H5 05c0cea 实测有对应行为。入口 `/requests`。起点为 **Market Buyer**，核对原 Soul 与当前范围。

| 画面及操作者 | 操作与去向 | 当前状态、约束或结果 |
| --- | --- | --- |
| [1 · Append memory](prototype/index.html#C05.03/1)<br>Market Buyer | **Approve and continue** → 第 2 屏 | 核对本次新正文。钱包确认后再从原回执打开同一 Soul。<br>当前范围 · Append Memory · 追加；费用 · 0.02 demo USDC |
| [2 · Saved requests](prototype/index.html#C05.03/2)<br>Market Buyer | **Query original transaction** → 第 3 屏 | 先刷新，再由原钱包查询原签名引用。未知期间不另开同一追加。<br>请求 · 原请求 / 原操作；状态 · Result unknown；资金 · 按原回执核对 |
| [3 · Append memory · Success](prototype/index.html#C05.03/3)<br>Market Buyer | **Open Memory** → 第 4 屏 | 确认完成。原钱包可查回执，回到同一 Soul 后按当前读取权限显示历史。<br>结果 · 1 of 1 confirmed；付款钱包 · Market Buyer；费用 · 0.02 demo USDC；新增记录 · Memory 1 |
| [4 · Memory](prototype/index.html#C05.03/4)<br>Maker Creator | 到达结果，回本情境起点 | 展开 Memory 1 读回原文。刷新后仍能在同一 Soul 找到新增版本。<br>读取 · Granted；追加 · Granted；条数 · Founding memory + Memory 1 |

**验收** · H5 在原签名引用上查询后最多确认一次。目标客户端使用实际原摘要，不自动重签。

### C05.04 · 确认失败后停止或重审

H5 05c0cea 实测有对应行为。入口 `/requests`。起点为 **Market Buyer**，核对原 Soul 与当前范围。

| 画面及操作者 | 操作与去向 | 当前状态、约束或结果 |
| --- | --- | --- |
| [1 · Append memory](prototype/index.html#C05.04/1)<br>Market Buyer | **Approve and continue** → 第 2 屏 | 核对本次新正文。钱包确认后再从原回执打开同一 Soul。<br>当前范围 · Append Memory · 追加；费用 · 0.02 demo USDC |
| [2 · Saved requests](prototype/index.html#C05.04/2)<br>Market Buyer | **Stop retrying request** → 第 3 屏 | 原尝试无成功回执。重新审查当前授权，再决定重试或停止。<br>请求 · 原请求 / 原操作；状态 · Confirmed failure；资金 · 按原回执核对 |
| [3 · Memory](prototype/index.html#C05.04/3)<br>Market Buyer | **Append memory** → 第 4 屏 | 读取与追加分别核对。提交只增加新的记录。<br>当前范围 · Append Memory · 追加；追加费用 · 0.02 demo USDC |
| [4 · Append memory](prototype/index.html#C05.04/4)<br>Market Buyer | **Approve and continue** → 第 5 屏 | 核对本次新正文。钱包确认后再从原回执打开同一 Soul。<br>当前范围 · Append Memory · 追加；费用 · 0.02 demo USDC |
| [5 · Append memory · Success](prototype/index.html#C05.04/5)<br>Market Buyer | **Open Memory** → 第 6 屏 | 确认完成。原钱包可查回执，回到同一 Soul 后按当前读取权限显示历史。<br>结果 · 1 of 1 confirmed；付款钱包 · Market Buyer；费用 · 0.02 demo USDC；新增记录 · Memory 1 |
| [6 · Memory](prototype/index.html#C05.04/6)<br>Maker Creator | 到达结果，回本情境起点 | 展开 Memory 1 读回原文。刷新后仍能在同一 Soul 找到新增版本。<br>读取 · Granted；追加 · Granted；条数 · Founding memory + Memory 1 |

**验收** · 失败需显示回执状态和原因。停止旧操作后从原 Memory 按当前权利准备新请求。

### C05.05 · 错钱包、断开或错误网络时找回原请求

H5 已核对；含待实现交互。入口 `/requests`。起点为 **Maker Creator**，核对原 Soul 与当前范围。

| 画面及操作者 | 操作与去向 | 当前状态、约束或结果 |
| --- | --- | --- |
| [1 · Saved request](prototype/index.html#C05.05/1)<br>Maker Creator | **Switch to the preparing demo wallet** → 第 2 屏 | 这条请求由 Market Buyer 准备，当前无法确认。生产接续另核原网络。<br>请求归属 · Market Buyer；当前钱包 · Maker Creator；状态 · 等待正确的钱包 |
| [2 · Saved requests](prototype/index.html#C05.05/2)<br>Market Buyer | **Resume original request** → 第 3 屏 | 切回原钱包读原意图，当前权限需重新核对。<br>请求 · 原请求 / 原操作；状态 · Review saved；资金 · 按原回执核对 |
| [3 · Append memory](prototype/index.html#C05.05/3)<br>Market Buyer | **Approve and continue** → 第 4 屏 | 核对本次新正文。钱包确认后再从原回执打开同一 Soul。<br>当前范围 · Append Memory · 追加；费用 · 0.02 demo USDC |
| [4 · Append memory · Success](prototype/index.html#C05.05/4)<br>Market Buyer | **Open Memory** → 第 5 屏 | 确认完成。原钱包可查回执，回到同一 Soul 后按当前读取权限显示历史。<br>结果 · 1 of 1 confirmed；付款钱包 · Market Buyer；费用 · 0.02 demo USDC；新增记录 · Memory 1 |
| [5 · Memory](prototype/index.html#C05.05/5)<br>Maker Creator | 到达结果，回本情境起点 | 展开 Memory 1 读回原文。刷新后仍能在同一 Soul 找到新增版本。<br>读取 · Granted；追加 · Granted；条数 · Founding memory + Memory 1 |

**验收** · H5 可复现错钱包门禁。真网需额外核网络和协议谱系，正确的钱包和网络才能恢复原意图。

### C05.06 · 另一条追加已先完成，版本位置已变化

源码依据；具体发行组合待验证。入口 `/requests`。起点为 **Market Buyer**，核对原 Soul 与当前范围。

| 画面及操作者 | 操作与去向 | 当前状态、约束或结果 |
| --- | --- | --- |
| [1 · Append memory](prototype/index.html#C05.06/1)<br>Market Buyer | **Approve and continue** → 第 2 屏 | 核对本次新正文。钱包确认后再从原回执打开同一 Soul。<br>当前范围 · Append Memory · 追加；费用 · 0.02 demo USDC |
| [2 · Saved requests](prototype/index.html#C05.06/2)<br>Market Buyer | **Recheck current version** → 第 3 屏 | 读取当前版本，核对原尝试与存储阶段。H5 只演示顺序追加。<br>请求 · 原请求 / 原操作；状态 · Expected version changed；资金 · 按原回执核对 |
| [3 · Memory versions](prototype/index.html#C05.06/3)<br>Maker Creator | 到达结果，回本情境起点 | 在同一对象查看当前版本。补交只走受支持的恢复流程。<br>原意图 · 保留；当前版本 · 读取实际 Slot |

**验收** · 原合约核对期望版本。版本不匹配时先查原操作和已付存储，再按候选恢复规程重审新版本。

## C06 · 读写组合与分别撤销

本组反向与恢复入口 · [撤追加留读取](prototype/index.html#C06.02/1) · [撤读取留追加](prototype/index.html#C06.03/1) · [独立到期](prototype/index.html#C06.05/1)

### C06.01 · 同时获读与追加，受邀人自行读回

H5 05c0cea 实测有对应行为。入口 `/so/soul/SOUL-WAYFINDER/memory`。起点为 **Maker Creator**，核对原 Soul 与当前范围。

| 画面及操作者 | 操作与去向 | 当前状态、约束或结果 |
| --- | --- | --- |
| [1 · Grant access](prototype/index.html#C06.01/1)<br>Maker Creator | **Authorize** → 第 2 屏 | 在同一 Soul 的 Access 指定收件钱包。对照已有效范围，再核对新选择。<br>收件人 · Market Buyer；作用域 · Memory · 读取 + Append Memory · 追加；有效期 · No expiry |
| [2 · Authorize scoped content access](prototype/index.html#C06.01/2)<br>Maker Creator | **Approve and continue** → 第 3 屏 | 核对当前钱包、同一对象及有效范围。<br>作用域 · Memory · 读取 + Append Memory · 追加；费用 · 0.02 demo USDC |
| [3 · Authorize scoped content access · Success](prototype/index.html#C06.01/3)<br>Maker Creator | **Open Memory** → 第 4 屏 | 授权回执确认后，收件人使用获授权的钱包打开同一 Memory。<br>收件人 · Market Buyer；已授予 · Memory · 读取 + Append Memory · 追加；付款钱包 · Maker Creator；费用 · 0.02 demo USDC |
| [4 · Memory](prototype/index.html#C06.01/4)<br>Market Buyer | **Append memory** → 第 5 屏 | 读取与追加分别核对。提交只增加新的记录。<br>当前范围 · Memory · 读取 + Append Memory · 追加；追加费用 · 0.02 demo USDC |
| [5 · Append memory](prototype/index.html#C06.01/5)<br>Market Buyer | **Approve and continue** → 第 6 屏 | 核对本次新正文。钱包确认后再从原回执打开同一 Soul。<br>当前范围 · Memory · 读取 + Append Memory · 追加；费用 · 0.02 demo USDC |
| [6 · Append memory · Success](prototype/index.html#C06.01/6)<br>Market Buyer | **Open Memory** → 第 7 屏 | 确认完成。原钱包可查回执，回到同一 Soul 后按当前读取权限显示历史。<br>结果 · 1 of 1 confirmed；付款钱包 · Market Buyer；费用 · 0.02 demo USDC；新增记录 · Memory 1 |
| [7 · Memory](prototype/index.html#C06.01/7)<br>Market Buyer | 到达结果，回本情境起点 | 展开 Memory 1 读回原文。刷新后仍能在同一 Soul 找到新增版本。<br>读取 · Granted；追加 · Granted；条数 · Founding memory + Memory 1 |

**验收** · 两种能力均有效时显示历史和写入；读回新条目。范围不会衍生交易或管理权。

### C06.02 · 撤追加而保留读取

H5 已核对；含待实现交互。入口 `/so/soul/SOUL-WAYFINDER/access`。起点为 **Maker Creator**，核对原 Soul 与当前范围。

| 画面及操作者 | 操作与去向 | 当前状态、约束或结果 |
| --- | --- | --- |
| [1 · Current grants](prototype/index.html#C06.02/1)<br>Maker Creator | **Review revoke** → 第 2 屏 | H5 用两条授权。选追加行的 Revoke all；组合行的 Revoke Docs 会同时撤两项。<br>现有 · Memory · 读取 + Append Memory · 追加；撤销后 · Memory · 读取 |
| [2 · Revoke append access](prototype/index.html#C06.02/2)<br>Maker Creator | **Approve and continue** → 第 3 屏 | 核对本次只结束追加。既有记忆保留。<br>作用域 · Append Memory · 追加；费用 · 0.02 demo USDC |
| [3 · Revoke append access · Success](prototype/index.html#C06.02/3)<br>Maker Creator | **Open Memory as Market Buyer** → 第 4 屏 | 剩余读取仍有效。<br>当前范围 · Memory · 读取 |
| [4 · Memory](prototype/index.html#C06.02/4)<br>Market Buyer | 到达结果，回本情境起点 | 展开 Memory 1 读回原文。刷新后仍能在同一 Soul 找到新增版本。<br>读取 · Granted；追加 · Restricted；条数 · Founding memory + Memory 1 |

**验收** · H5 必须分两条 Grant 才能撤一条。目标确认应预览读保留、追加停止，确认后同一正文仍可读。

### C06.03 · 撤读取而保留追加

H5 已核对；含待实现交互。入口 `/so/soul/SOUL-WAYFINDER/access`。起点为 **Maker Creator**，核对原 Soul 与当前范围。

| 画面及操作者 | 操作与去向 | 当前状态、约束或结果 |
| --- | --- | --- |
| [1 · Current grants](prototype/index.html#C06.03/1)<br>Maker Creator | **Review revoke** → 第 2 屏 | 选择仅含 Memory 的授权行。组合行不支持这个单独撤销。<br>现有 · Memory · 读取 + Append Memory · 追加；撤销后 · Append Memory · 追加 |
| [2 · Revoke reading access](prototype/index.html#C06.03/2)<br>Maker Creator | **Approve and continue** → 第 3 屏 | 核对当前钱包、同一对象及有效范围。<br>作用域 · Memory · 读取；费用 · 0.02 demo USDC |
| [3 · Memory](prototype/index.html#C06.03/3)<br>Market Buyer | **Append memory** → 第 4 屏 | 读取与追加分别核对。提交只增加新的记录。<br>当前范围 · Append Memory · 追加；追加费用 · 0.02 demo USDC |
| [4 · Append memory](prototype/index.html#C06.03/4)<br>Market Buyer | **Approve and continue** → 第 5 屏 | 核对本次新正文。钱包确认后再从原回执打开同一 Soul。<br>当前范围 · Append Memory · 追加；费用 · 0.02 demo USDC |
| [5 · Append memory · Success](prototype/index.html#C06.03/5)<br>Market Buyer | **Open Memory** → 第 6 屏 | 确认完成。原钱包可查回执，回到同一 Soul 后按当前读取权限显示历史。<br>结果 · 1 of 1 confirmed；付款钱包 · Market Buyer；费用 · 0.02 demo USDC；新增记录 · Memory 1 |
| [6 · Memory](prototype/index.html#C06.03/6)<br>Maker Creator | 到达结果，回本情境起点 | 展开 Memory 1 读回原文。刷新后仍能在同一 Soul 找到新增版本。<br>读取 · Granted；追加 · Granted；条数 · Founding memory + Memory 1 |

**验收** · 分行撤读取后，原历史隐藏且编辑器仍可用。已有外部明文不在授权撤销范围。

### C06.04 · 已有追加，另从 16 购买读取

源码依据；具体发行组合待验证。入口 `/so/soul/SOUL-WAYFINDER/memory`。起点为 **Market Buyer**，核对原 Soul 与当前范围。

| 画面及操作者 | 操作与去向 | 当前状态、约束或结果 |
| --- | --- | --- |
| [1 · Memory](prototype/index.html#C06.04/1)<br>Market Buyer | **Append memory** → 第 2 屏 | 有追加资格。若 H5 展示 Memory 的独立读取报价，先按角色 16 核价。<br>当前范围 · Append Memory · 追加；追加费用 · 0.02 demo USDC |
| [2 · Review paid reading access](prototype/index.html#C06.04/2)<br>Market Buyer | **Prepare access request** → 第 3 屏 | 报价只赋予对应的读取。追加仍按旧 Grant 判断。<br>内容 · Memory · 读取；费用 · 2.50 demo USDC；期限 · 24 小时 |
| [3 · Purchase content access](prototype/index.html#C06.04/3)<br>Market Buyer | **Approve and continue** → 第 4 屏 | 钱包确认后读回同对象，原追加 Grant 保持有效。<br>作用域 · Memory · 读取；费用 · 2.50 demo USDC |
| [4 · Purchase content access · Success](prototype/index.html#C06.04/4)<br>Market Buyer | **Read unlocked content** → 第 5 屏 | 已有读取资格。打开同一 Memory，读取创始版本或继续追加。<br>新范围 · Memory · 读取；已有 · Append Memory · 追加；费用 · 2.50 demo USDC |
| [5 · Memory](prototype/index.html#C06.04/5)<br>Market Buyer | **Append memory** → 第 6 屏 | 读取与追加分别核对。提交只增加新的记录。<br>当前范围 · Memory · 读取 + Append Memory · 追加；追加费用 · 0.02 demo USDC |
| [6 · Append memory](prototype/index.html#C06.04/6)<br>Market Buyer | **Approve and continue** → 第 7 屏 | 核对本次新正文。钱包确认后再从原回执打开同一 Soul。<br>当前范围 · Memory · 读取 + Append Memory · 追加；费用 · 0.02 demo USDC |
| [7 · Append memory · Success](prototype/index.html#C06.04/7)<br>Market Buyer | **Open Memory** → 第 8 屏 | 确认完成。原钱包可查回执，回到同一 Soul 后按当前读取权限显示历史。<br>结果 · 1 of 1 confirmed；付款钱包 · Market Buyer；费用 · 0.02 demo USDC；新增记录 · Memory 1 |
| [8 · Memory](prototype/index.html#C06.04/8)<br>Market Buyer | 到达结果，回本情境起点 | 展开 Memory 1 读回原文。刷新后仍能在同一 Soul 找到新增版本。<br>读取 · Granted；追加 · Granted；条数 · Founding memory + Memory 1 |

**验收** · H5 可分别配置读取报价和 Grant。生产 Memory 是否允许付费按实际 Kind 注册确认；当前原产品规格不开放该模式。

### C06.05 · 两种权限的有效期不同

H5 已核对；含待实现交互。入口 `/so/soul/SOUL-WAYFINDER/access`。起点为 **Maker Creator**，核对原 Soul 与当前范围。

| 画面及操作者 | 操作与去向 | 当前状态、约束或结果 |
| --- | --- | --- |
| [1 · Current grants](prototype/index.html#C06.05/1)<br>Maker Creator | **Open Memory as Market Buyer** → 第 2 屏 | 例中读取先到期，追加仍有效。保留每条原期限。<br>读取 · 已到期；追加 · Granted |
| [2 · Memory](prototype/index.html#C06.05/2)<br>Market Buyer | **Append memory** → 第 3 屏 | 读取与追加分别核对。提交只增加新的记录。<br>当前范围 · Append Memory · 追加；追加费用 · 0.02 demo USDC |
| [3 · Append memory](prototype/index.html#C06.05/3)<br>Market Buyer | **Approve and continue** → 第 4 屏 | 核对本次新正文。钱包确认后再从原回执打开同一 Soul。<br>当前范围 · Append Memory · 追加；费用 · 0.02 demo USDC |
| [4 · Append memory · Success](prototype/index.html#C06.05/4)<br>Market Buyer | **Open Memory** → 第 5 屏 | 确认完成。原钱包可查回执，回到同一 Soul 后按当前读取权限显示历史。<br>结果 · 1 of 1 confirmed；付款钱包 · Market Buyer；费用 · 0.02 demo USDC；新增记录 · Memory 1 |
| [5 · Memory](prototype/index.html#C06.05/5)<br>Maker Creator | 到达结果，回本情境起点 | 展开 Memory 1 读回原文。刷新后仍能在同一 Soul 找到新增版本。<br>读取 · Granted；追加 · Granted；条数 · Founding memory + Memory 1 |

**验收** · 以同地址有效行和各自期限判断剩余动作，不能从最近一条授权推导另一项状态。生产分离待决。

## C09 · 撤销、到期、换手和历史

本组反向与恢复入口 · [完全撤销](prototype/index.html#C09.01/1) · [到期](prototype/index.html#C09.02/1) · [旧代际请求](prototype/index.html#C09.04/1) · [未核实状态](prototype/index.html#C09.06/1)

### C09.01 · 完全撤销并处理旧请求

H5 05c0cea 实测有对应行为。入口 `/so/soul/SOUL-WAYFINDER/access`。起点为 **Maker Creator**，核对原 Soul 与当前范围。

| 画面及操作者 | 操作与去向 | 当前状态、约束或结果 |
| --- | --- | --- |
| [1 · Current grants](prototype/index.html#C09.01/1)<br>Maker Creator | **Revoke all** → 第 2 屏 | 在授权行确认对象和收件钱包。<br>当前 · Append Memory · 追加；记录 · 已有 Memory 1 |
| [2 · Revoke all access](prototype/index.html#C09.01/2)<br>Maker Creator | **Approve and continue** → 第 3 屏 | 核对当前钱包、同一对象及有效范围。<br>作用域 · Append Memory · 追加；费用 · 0.02 demo USDC |
| [3 · Memory](prototype/index.html#C09.01/3)<br>Market Buyer | **Saved requests** → 第 4 屏 | 追加授权已撤销。可打开原钱包的已保存请求查看结果。<br>结果 · 读与写都受限。 |
| [4 · Saved requests](prototype/index.html#C09.01/4)<br>Market Buyer | **切回持有人读历史** → 第 5 屏 | 旧授权已变更。无回执或扣款。重新获授权后从新请求开始。<br>请求 · 原请求 / 原操作；状态 · Confirmed failure；资金 · 按原回执核对 |
| [5 · Memory](prototype/index.html#C09.01/5)<br>Maker Creator | 到达结果，回本情境起点 | 展开 Memory 1 读回原文。刷新后仍能在同一 Soul 找到新增版本。<br>读取 · Granted；追加 · Granted；条数 · Founding memory + Memory 1 |

**验收** · 新编辑器关闭，撤销前的旧请求确认失败，无扣款；持有人仍可读历史。

### C09.02 · 追加授权到期，旧请求被拒

H5 05c0cea 实测有对应行为。入口 `/requests`。起点为 **Market Buyer**，核对原 Soul 与当前范围。

| 画面及操作者 | 操作与去向 | 当前状态、约束或结果 |
| --- | --- | --- |
| [1 · Memory](prototype/index.html#C09.02/1)<br>Market Buyer | **Append memory** → 第 2 屏 | 当前编辑器来自到期前的读取；提交前重新核对有效期。<br>授权截止 · 18:05 Europe/Moscow；当前 · 18:00；当前范围 · Append Memory · 追加 |
| [2 · Append memory](prototype/index.html#C09.02/2)<br>Market Buyer | **Approve and continue** → 第 3 屏 | 时钟到 18:06。确认时核验已失效。<br>到期 · 18:05；费用 · 失败后无扣款 |
| [3 · Memory](prototype/index.html#C09.02/3)<br>Market Buyer | **读回已确认历史** → 第 4 屏 | The append-memory grant has expired or changed.<br>结果 · 当前不可追加；联系当前持有人。 |
| [4 · Memory](prototype/index.html#C09.02/4)<br>Maker Creator | 到达结果，回本情境起点 | 展开 Memory 1 读回原文。刷新后仍能在同一 Soul 找到新增版本。<br>读取 · Granted；追加 · Granted；条数 · Founding memory + Memory 1 |

**验收** · 到期前成功正文保留；到期后从旧页确认失败，刷新后编辑器消失。

### C09.03 · Soul 已交割，当前持有人读回

H5 05c0cea 实测有对应行为。入口 `/so/soul/SOUL-WAYFINDER/access`。起点为 **Maker Creator**，核对原 Soul 与当前范围。

| 画面及操作者 | 操作与去向 | 当前状态、约束或结果 |
| --- | --- | --- |
| [1 · Memory](prototype/index.html#C09.03/1)<br>Maker Creator | **查原 Soul 交割回执** → 第 2 屏 | 交易由角色 18 管理；记下原 Soul ID 和已写入历史。<br>当前 owner · Maker Creator；代际 · 0 |
| [2 · Buy Soul · Success](prototype/index.html#C09.03/2)<br>OC Owner | **View asset → Memory** → 第 3 屏 | 以买入钱包打开同一 Soul。交易示例价格 12.00 demo USDC。<br>原 Soul ID · SOUL-WAYFINDER；当前 owner · OC Owner；代际 · 1 |
| [3 · Memory](prototype/index.html#C09.03/3)<br>OC Owner | **核对前持有人** → 第 4 屏 | 展开 Memory 1 读回原文。刷新后仍能在同一 Soul 找到新增版本。<br>读取 · Granted；追加 · Granted；条数 · Founding memory + Memory 1 |
| [4 · Memory](prototype/index.html#C09.03/4)<br>Maker Creator | 到达结果，回本情境起点 | 已不再持有此 Soul。<br>结果 · 历史回执仍归原钱包；私有 Memory 需重新授权。 |

**验收** · 原 Soul ID 和记忆留在对象，H5 epoch 加一，旧 Grant/报价清理，旧 owner 和协作者失去旧权限。

### C09.04 · 新 owner 再授权，旧代际请求仍不可重放

H5 05c0cea 实测有对应行为。入口 `/requests`。起点为 **OC Owner**，核对原 Soul 与当前范围。

| 画面及操作者 | 操作与去向 | 当前状态、约束或结果 |
| --- | --- | --- |
| [1 · Current grants](prototype/index.html#C09.04/1)<br>OC Owner | **打开原准备钱包的 Saved requests** → 第 2 屏 | 新持有人已对原协作者发放新 Grant。<br>代际 · 1；新授予 · Append Memory · 追加 |
| [2 · Saved requests](prototype/index.html#C09.04/2)<br>Market Buyer | **Stop retrying request** → 第 3 屏 | 旧请求锁定代际 0。当前权限允许新操作。<br>请求 · 原请求 / 原操作；状态 · Confirmed failure · Soul ownership changed.；资金 · 按原回执核对 |
| [3 · Memory](prototype/index.html#C09.04/3)<br>Market Buyer | **Append memory** → 第 4 屏 | 读取与追加分别核对。提交只增加新的记录。<br>当前范围 · Append Memory · 追加；追加费用 · 0.02 demo USDC |
| [4 · Append memory](prototype/index.html#C09.04/4)<br>Market Buyer | **Approve and continue** → 第 5 屏 | 核对本次新正文。钱包确认后再从原回执打开同一 Soul。<br>当前范围 · Append Memory · 追加；费用 · 0.02 demo USDC |
| [5 · Append memory · Success](prototype/index.html#C09.04/5)<br>Market Buyer | **Open Memory** → 第 6 屏 | 确认完成。原钱包可查回执，回到同一 Soul 后按当前读取权限显示历史。<br>结果 · 1 of 1 confirmed；付款钱包 · Market Buyer；费用 · 0.02 demo USDC；新增记录 · Memory 1 |
| [6 · Memory](prototype/index.html#C09.04/6)<br>OC Owner | 到达结果，回本情境起点 | 展开 Memory 1 读回原文。刷新后仍能在同一 Soul 找到新增版本。<br>读取 · Granted；追加 · Granted；条数 · Founding memory + Memory 1 |

**验收** · 新 Grant 不复活旧 intent。旧请求失败且无扣款，停止后创建的新请求才能成功。

### C09.05 · 已合法导出内容与新访问分开

源码依据；具体发行组合待验证。入口 `/so/soul/SOUL-WAYFINDER/memory`。起点为 **Market Buyer**，核对原 Soul 与当前范围。

| 画面及操作者 | 操作与去向 | 当前状态、约束或结果 |
| --- | --- | --- |
| [1 · Memory](prototype/index.html#C09.05/1)<br>Market Buyer | **重新核验访问** → 第 2 屏 | 读取一次受保护版本，区分站内显示和用户已保存副本。<br>读取 · 曾有效；本地副本 · 运行环境管理 |
| [2 · Memory](prototype/index.html#C09.05/2)<br>Market Buyer | 到达结果，回本情境起点 | 授权已失效。新读取需使用当前合法权限。<br>结果 · 站内不再展示该正文；副本处理按所在客户端。 |

**验收** · 撤销后新解密应拒绝，切钱包时清空站内明文和迟到结果。不能把本地已下载副本承诺为远程擦除。

### C09.06 · 归属或授权读回未完成

设计补图；集成候选待验。入口 `/so/soul/SOUL-WAYFINDER/access`。起点为 **Market Buyer**，核对原 Soul 与当前范围。

| 画面及操作者 | 操作与去向 | 当前状态、约束或结果 |
| --- | --- | --- |
| [1 · Access](prototype/index.html#C09.06/1)<br>Market Buyer | **重新核对原 Soul** → 第 2 屏 | 当前归属或作用域读回不完整。新写入等待核验。<br>状态 · 未核实；已有请求 · 可查询原摘要 |
| [2 · Saved requests](prototype/index.html#C09.06/2)<br>Market Buyer | **查原请求** → 第 3 屏 | 核对同一网络、对象、当前 owner 与授权代际。<br>请求 · 原请求 / 原操作；状态 · 待读回；资金 · 按原回执核对 |
| [3 · Memory](prototype/index.html#C09.06/3)<br>Market Buyer | 到达结果，回本情境起点 | 缺少当前可核对的授权。<br>结果 · 保留原记录，等候有效读回。 |

**验收** · 托管、旧索引或 RPC 不可用时显示未核实状态，避免误判为未授权或放行新写入。

### C09.07 · 版本隐藏、删除或清理与授权失效分开

源码依据；具体发行组合待验证。入口 `/so/soul/SOUL-WAYFINDER/memory`。起点为 **Maker Creator**，核对原 Soul 与当前范围。

| 画面及操作者 | 操作与去向 | 当前状态、约束或结果 |
| --- | --- | --- |
| [1 · Memory version status](prototype/index.html#C09.07/1)<br>Maker Creator | **Check exact version** → 第 2 屏 | 同一个 kind/name/version 由内容维护线核对版本记录。<br>授权 · 当前仍有效；版本 · 需核对 deleted/purged 状态 |
| [2 · Memory](prototype/index.html#C09.07/2)<br>Market Buyer | 到达结果，回本情境起点 | 此版本不再可读。<br>结果 · 若实际原因是删除、清理或存储失败，返回各自恢复入口。 |

**验收** · 准确区分有效授权、不可读取的版本与存储不可达。撤销、到期和换手均不会代替版本删除。

### C09.08 · 成交后从旧付费回执检查当前读取权限

H5 已核对；含待实现交互。入口 `/requests`。 [本轮实测和已知缺口](continuation-2026-11-17.md)

| 画面及操作者 | 操作与去向 | 当前状态、约束或结果 |
| --- | --- | --- |
| [1 · Memory](prototype/index.html#C09.08/1)<br>Market Buyer | **查看交割回执** → 第 2 屏 | 成交前，Market Buyer 持独立追加 Grant 和 24 小时付费读取。<br>付费读取 · 2.50 demo USDC；追加费用 · 0.02 demo USDC；原读取请求 · REQ-00104 |
| [2 · Buy Soul · Success](prototype/index.html#C09.08/2)<br>OC Owner | **View asset → Memory** → 第 3 屏 | 以新 owner 接收原 Soul，阅读权限按新的持有期生效。<br>Soul ID · SOUL-WAYFINDER；持有期 · 0 → 1；成交费用 · 12.00 demo USDC |
| [3 · Memory](prototype/index.html#C09.08/3)<br>OC Owner | **切回付款钱包 → Saved requests** → 第 4 屏 | 展开 Memory 1 读回原文。刷新后仍能在同一 Soul 找到新增版本。<br>读取 · Granted；追加 · Granted；条数 · Founding memory + Memory 1 |
| [4 · Purchase content access · Success](prototype/index.html#C09.08/4)<br>Market Buyer | **Open Memory** → 第 5 屏 | 目标回执保留历史支付和原指向，并显示当前读取资格已失效。现有 H5 按钮仍写作 Read unlocked content。<br>原读取请求 · REQ-00104；历史付款 · 2.50 demo USDC；当前权限 · 读取受限 |
| [5 · Memory](prototype/index.html#C09.08/5)<br>Market Buyer | 到达结果，回本情境起点 | 已进入同一 Soul 的 Memory。按当前 owner 和资格重新检查。<br>结果 · 读取及追加受限，原付款留在 Saved requests。 |

**验收** · 旧回执可由付款钱包查阅，打开同一 Memory 时须重判资格。新 owner 仍可读回正文；旧读者无新增扣款。


### C09.09 · 签后结果未知期间换手

角色稿使用冻结 H5 `7ff6408` 的三个钱包结果。入口为同一 Soul 的 Memory，原请求由原准备钱包在 Saved requests 查询。 [冻结版实测](restart-2026-11-17.md)

| 画面及操作者 | 操作与去向 | 状态与结果 |
| --- | --- | --- |
| [1 · Market Buyer 追加确认](prototype/index.html#C09.09/1) | **Sign · result unknown** → 第 2 屏 | 旧持有期 0 的原请求待读回，签名引用是查询依据。 |
| [2 · Market Buyer 的旧请求](prototype/index.html#C09.09/2) | **Query original transaction** → 第 3 屏 | OC Owner 在持有期 1 已重新授予追加，查询仍用原准备钱包和原签名引用。 |
| [3 · 原请求失败](prototype/index.html#C09.09/3) | **结束原请求 → 返回 Memory** → 第 4 屏 | 持有期不匹配，零确认、零新增扣款。 |
| [4 · 新追加](prototype/index.html#C09.09/4) | **Append memory** → 第 5 屏 | 当前有效的 Grant 用来提交新请求。 |
| [5 · 新追加审核](prototype/index.html#C09.09/5) | **Approve and continue** → 第 6 屏 | 核对同一 Soul、正文及 0.02 demo USDC。 |
| [6 · 新追加回执](prototype/index.html#C09.09/6) | **Open Memory → 切到新持有人** → 第 7 屏 | 新请求独立确认，回到同一 Soul。 |
| [7 · OC Owner 读回](prototype/index.html#C09.09/7) | 展开 **Memory 2** | 读到新正文，较早确认的 Memory 1 仍在。 |

## C11 · 有限能力的代理

本组反向与恢复入口 · [越权](prototype/index.html#C11.03/1) · [原执行查询](prototype/index.html#C11.05/1) · [撤销和退出](prototype/index.html#C11.06/1) · [轮换凭证](prototype/index.html#C11.07/1)

### C11.01 · 独立 Agent 只运行已获支持的读取

源码依据；具体发行组合待验证。入口 `原 Web /account/pets 与受支持客户端；Agent 内容工作台为设计`。起点为 **Agent · 独立运行环境**，核对原 Soul 与当前范围。

| 画面及操作者 | 操作与去向 | 当前状态、约束或结果 |
| --- | --- | --- |
| [1 · Agent · 检查实际能力](prototype/index.html#C11.01/1)<br>Agent · 独立运行环境 | **Resolve access** → 第 2 屏 | 运行前先读已注册 Agent 地址和当前 scope，比较客户端允许的动作和链上范围。<br>目标 · Memory · default · v1；动作 · 读取；链上位 · SCOPE_MEMORY；读写隔离待证 |
| [2 · Memory version · 读回](prototype/index.html#C11.01/2)<br>Agent · 独立运行环境 | **查看操作记录** → 第 3 屏 | 候选预期为读取当前允许的版本并记录结果；读回需实际 Seal 与原内容哈希证明。<br>依据 · 活动授权；版本 · default · v1；费用 · 客户端与链上报价分别读取 |
| [3 · Agent activity](prototype/index.html#C11.01/3)<br>代理连接者 · 人类账户 | 到达结果，回本情境起点 | 记录动作、主体、范围、版本和结果。原文留在受授权会话。<br>动作 · Read memory；结果 · 原版本已读回 · 设计数据；交易摘要 · 纯读取无需伪造交易 |

**验收** · 以 Agent 地址核 Grant、网络、目标和精确版本。只读承诺取决于目标实现真实隔离，禁止把通用 Memory 位标成链上只读。

### C11.02 · 独立 Agent 追加并由持有人验证

源码依据；具体发行组合待验证。入口 `原 Web /account/pets 与受支持客户端；Agent 内容工作台为设计`。起点为 **Agent · 独立运行环境**，核对原 Soul 与当前范围。

| 画面及操作者 | 操作与去向 | 当前状态、约束或结果 |
| --- | --- | --- |
| [1 · Agent · 准备追加](prototype/index.html#C11.02/1)<br>Agent · 独立运行环境 | **Review append** → 第 2 屏 | 核对支持的客户端、Agent 地址和当前授权。<br>动作 · Append Memory；权限映射 · 实际 Kind 的 scope；实际费用 · 签名前读取 Gas、存储和服务报价 |
| [2 · Review Agent append](prototype/index.html#C11.02/2)<br>Agent · 独立运行环境 | **Approve and continue** → 第 3 屏 | 核对可签动作、原正文、版本和所属 Soul。实际存储和链上交易回执独立记录。<br>当前范围 · 实际目标能力；费用 · 待读实际报价 |
| [3 · Agent activity](prototype/index.html#C11.02/3)<br>代理连接者 · 人类账户 | **Open same Soul → Memory** → 第 4 屏 | 按原请求与回执查询。样例没有真实 digest，候选需留真实确认和内容版本。<br>动作 · Append；原操作 · 从运行环境查找；结果 · 等待真实候选 |
| [4 · Memory](prototype/index.html#C11.02/4)<br>Maker Creator | 到达结果，回本情境起点 | 展开 Memory 1 读回原文。刷新后仍能在同一 Soul 找到新增版本。<br>读取 · Granted；追加 · Granted；条数 · Founding memory + Memory 1 |

**验收** · 从代理签名、原对象、版本、实际作用域、原文哈希到 owner 读回闭环。该生产范围与 H5 append-only 的映射待决。

### C11.03 · 越权动作：花费、转让或访问错对象

设计补图；集成候选待验。入口 `原 Web /account/pets 与受支持客户端；Agent 内容工作台为设计`。起点为 **Agent · 独立运行环境**，核对原 Soul 与当前范围。

| 画面及操作者 | 操作与去向 | 当前状态、约束或结果 |
| --- | --- | --- |
| [1 · Agent · 核对操作意图](prototype/index.html#C11.03/1)<br>Agent · 独立运行环境 | **查看拒绝记录** → 第 2 屏 | 当前请求涉及转让 Soul 或运行预算外的花费。<br>已有委托 · 指定内容动作；请求动作 · Transfer / Spend；资金 · 当前没有独立授权 |
| [2 · Agent activity](prototype/index.html#C11.03/2)<br>代理连接者 · 人类账户 | 到达结果，回本情境起点 | 记录拒绝原因和原对象。不要展示密钥、签名包或私密正文。<br>结果 · Denied；新交易 · 无；恢复 · 回原持有人确认需求 |

**验收** · Agent 权限默认限定对象和动作；独立交易/支付或其他 Kind 无权时 fail closed，不扩授权。

### C11.04 · 操作日志：只读、追加与失败分别记账

设计补图；集成候选待验。入口 `原 Web /account/pets 与受支持客户端；Agent 内容工作台为设计`。起点为 **代理连接者 · 人类账户**，核对原 Soul 与当前范围。

| 画面及操作者 | 操作与去向 | 当前状态、约束或结果 |
| --- | --- | --- |
| [1 · Agent activity](prototype/index.html#C11.04/1)<br>代理连接者 · 人类账户 | **Open original request** → 第 2 屏 | 按原 Soul ID 过滤。并列读取和追加，不把没有交易的读取记成已签写入。<br>Read · default · v1 · 无写入摘要；Append · default · v2 · 查询原摘要；Denied · 权限变更 · 无新增正文 |
| [2 · Saved requests](prototype/index.html#C11.04/2)<br>Agent · 独立运行环境 | **Open same Soul → Memory** → 第 3 屏 | 客户端证明提供原尝试、实际费用及确认状态。<br>请求 · 原请求 / 原操作；状态 · 按原摘要核对；资金 · 按原回执核对 |
| [3 · Memory](prototype/index.html#C11.04/3)<br>Maker Creator | 到达结果，回本情境起点 | 展开 Memory 1 读回原文。刷新后仍能在同一 Soul 找到新增版本。<br>读取 · Granted；追加 · Granted；条数 · Founding memory + Memory 1 |

**验收** · 主体、同一对象、版本、权限依据、动作、时间、结果、费用和原引用可追查；日志不泄露明文与凭证。

### C11.05 · Agent 请求中断，查询原执行

源码依据；具体发行组合待验证。入口 `原 Web /account/pets 与受支持客户端；Agent 内容工作台为设计`。起点为 **Agent · 独立运行环境**，核对原 Soul 与当前范围。

| 画面及操作者 | 操作与去向 | 当前状态、约束或结果 |
| --- | --- | --- |
| [1 · Saved requests](prototype/index.html#C11.05/1)<br>Agent · 独立运行环境 | **Query original transaction** → 第 2 屏 | 网络中断。先查原操作与广播结果，保留原签名者。<br>请求 · 原请求 / 原操作；状态 · 结果未知；资金 · 按原回执核对 |
| [2 · Agent activity](prototype/index.html#C11.05/2)<br>代理连接者 · 人类账户 | **Open same Soul → Memory** → 第 3 屏 | 原请求确认时补写回执；原请求不可查时保留未决。<br>证据 · 原摘要 / 分阶段回执；新写入 · 无自动重试 |
| [3 · Memory](prototype/index.html#C11.05/3)<br>Maker Creator | 到达结果，回本情境起点 | 展开 Memory 1 读回原文。刷新后仍能在同一 Soul 找到新增版本。<br>读取 · Granted；追加 · Granted；条数 · Founding memory + Memory 1 |

**验收** · 先查原 digest/操作 ID，避免重复写入或存储支付。缺权限或环境时明确停住，不能用新 Agent 重签旧请求。

### C11.06 · 停止运行与撤销对象授权

源码依据；具体发行组合待验证。入口 `原 Web /account/pets 与受支持客户端；Agent 内容工作台为设计`。起点为 **代理连接者 · 人类账户**，核对原 Soul 与当前范围。

| 画面及操作者 | 操作与去向 | 当前状态、约束或结果 |
| --- | --- | --- |
| [1 · Agent connection](prototype/index.html#C11.06/1)<br>代理连接者 · 人类账户 | **Stop session** → 第 2 屏 | 先停止派发新任务，列出待决请求和仍有效的对象权限。<br>运行 · 已连接；对象权限 · 活动 Grant；原请求 · 逐条查询 |
| [2 · Revoke agent access](prototype/index.html#C11.06/2)<br>Maker Creator | **Review revoke** → 第 3 屏 | 在当前对象撤销对应 Agent 地址的 Grant。真实候选费用从实际交易读取。<br>收件人 · Agent 地址；结果 · 作用域撤销待签 |
| [3 · Review revoke](prototype/index.html#C11.06/3)<br>Maker Creator | **Approve and continue** → 第 4 屏 | 核对当前钱包、同一对象及有效范围。<br>作用域 · 具体 Agent Grant；费用 · 待真实 Gas 核价 |
| [4 · Agent activity](prototype/index.html#C11.06/4)<br>代理连接者 · 人类账户 | 到达结果，回本情境起点 | 验证新取受保护正文/写入均被拒绝，原请求和旧版本按合法权限读回。<br>运行 · 已退出；对象 Grant · 已撤销 · 设计；历史 · 按实际权限查看 |

**验收** · 停止新任务、撤销 Grant、验证失效、处理旧请求是独立节点。历史版本和可追踪记录保留。

### C11.07 · 轮换 API key 与对象 Grant 分开

源码依据；具体发行组合待验证。入口 `原 Web /account/pets 与受支持客户端；Agent 内容工作台为设计`。起点为 **代理连接者 · 人类账户**，核对原 Soul 与当前范围。

| 画面及操作者 | 操作与去向 | 当前状态、约束或结果 |
| --- | --- | --- |
| [1 · Agent connection · 认证](prototype/index.html#C11.07/1)<br>代理连接者 · 人类账户 | **Rotate credential** → 第 2 屏 | 核对既有 Agent 地址。凭证只在受支持的轮换界面交付。<br>API key · 已丢失 / 需轮换；链上 Grant · 独立核对 |
| [2 · Agent connection · 重连](prototype/index.html#C11.07/2)<br>Agent · 独立运行环境 | **Check access** → 第 3 屏 | 用新凭证认证后读同一对象和原权限，查旧凭证被拒。<br>认证 · 已重新连接 · 设计；Agent 地址 · 仍需核实相同；对象 Grant · 不由轮换自动改变 |
| [3 · Agent activity](prototype/index.html#C11.07/3)<br>代理连接者 · 人类账户 | 到达结果，回本情境起点 | 只记录认证代次与结果，省略秘密。<br>动作 · Credential rotated；凭证 · 已遮蔽；链上授权 · 按原对象查询 |

**验收** · 轮换成功旧 key 不能认证；原链上授权是否有效单独核对。丢失密钥走轮换，不能显示旧秘密。

### C11.08 · 持有人追加触发代理补授的候选

源码依据；具体发行组合待验证。入口 `原 Web /account/pets 与受支持客户端；Agent 内容工作台为设计`。起点为 **Maker Creator**，核对原 Soul 与当前范围。

| 画面及操作者 | 操作与去向 | 当前状态、约束或结果 |
| --- | --- | --- |
| [1 · Memory](prototype/index.html#C11.08/1)<br>Maker Creator | **查补授建议** → 第 2 屏 | 展开 Memory 1 读回原文。刷新后仍能在同一 Soul 找到新增版本。<br>读取 · Granted；追加 · Granted；条数 · Founding memory + Memory 1 |
| [2 · Agent grant recommendations](prototype/index.html#C11.08/2)<br>Maker Creator | **Review missing scopes** → 第 3 屏 | 先核目标版本、活动 Agent、现有 mask 与补授范围；已覆盖的跳过。<br>已有内容 · 追加已确认；补授权 · 状态单独检查 |
| [3 · Saved requests](prototype/index.html#C11.08/3)<br>Maker Creator | **查看代理日志** → 第 4 屏 | 先查原追加回执，保留正文与已有效范围。只重试缺失的补授。<br>请求 · 原请求 / 原操作；状态 · 补授失败或待验；资金 · 按原回执核对 |
| [4 · Agent activity](prototype/index.html#C11.08/4)<br>代理连接者 · 人类账户 | 到达结果，回本情境起点 | 分别记录内容已确认和补授结果。<br>内容 · 同一 Soul 的历史可读回；Agent 资格 · 由当前实际 Grant 决定 |

**验收** · 原产品资料记录 active set、已有范围合并、失败后重试。是否启用、是否允许扩权以指定构建及用户确认验收。

### C11.09 · 托管客户端沿用户钱包与独立 Agent 分开

源码依据；具体发行组合待验证。入口 `原 Web /account/pets 与受支持客户端；Agent 内容工作台为设计`。起点为 **代理连接者 · 人类账户**，核对原 Soul 与当前范围。

| 画面及操作者 | 操作与去向 | 当前状态、约束或结果 |
| --- | --- | --- |
| [1 · Check signing identity](prototype/index.html#C11.09/1)<br>代理连接者 · 人类账户 | **Review actor and scope** → 第 2 屏 | 先核对客户端登录、钱包与实际操作签名者。<br>托管会话 · 可能以用户钱包执行；独立代理 · 独立地址和链上 Grant |
| [2 · Agent activity](prototype/index.html#C11.09/2)<br>代理连接者 · 人类账户 | 到达结果，回本情境起点 | 按真实签名者归属日志和可用退出路径。<br>主体 · 钱包或独立 Agent 地址；限制 · 以真实控制和运行配置为准 |

**验收** · 原产品资料有沿用户会话和独立钱包两种模式。必须确认实际签名者，不能用独立代理最小权限描述当前 owner 会话。

## X07 · 代理连接、接续和退出

本组反向与恢复入口 · [断开重连](prototype/index.html#X07.02/1) · [解除链接](prototype/index.html#X07.03/1) · [换设备或地址](prototype/index.html#X07.04/1)

### X07.01 · 把原 Soul 接到受支持的客户端

源码依据；具体发行组合待验证。入口 `原 Web /account/pets 与受支持客户端；Agent 内容工作台为设计`。起点为 **代理连接者 · 人类账户**，核对原 Soul 与当前范围。

| 画面及操作者 | 操作与去向 | 当前状态、约束或结果 |
| --- | --- | --- |
| [1 · Connect Agent](prototype/index.html#X07.01/1)<br>代理连接者 · 人类账户 | **Review connection** → 第 2 屏 | 从原账户入口选择受支持的客户端与已知 Agent 地址。<br>源对象 · SOUL-WAYFINDER（演示映射）；客户端 · 按实际版本能力表；认证 · 独立核验 |
| [2 · 授权原 Soul](prototype/index.html#X07.01/2)<br>Maker Creator | **Check agent activity** → 第 3 屏 | 在同一 Soul 的 Access 选择与目标客户端相符的范围。<br>来源 · 原对象、网络和当前代际；Agent · 独立钱包；范围 · 真实能力矩阵待核 |
| [3 · Agent activity](prototype/index.html#X07.01/3)<br>代理连接者 · 人类账户 | 到达结果，回本情境起点 | 连接后执行获准动作，按对象、版本和原执行记录读回。<br>结果 · 原对象被客户端识别 · 设计；下一站 · 选择获准读或追加 |

**验收** · 应用内连接身份和链上授权分别完成。角色 15 入口不构造假 Agent 会话。

### X07.02 · 认证失败、离线或客户端不支持

设计补图；集成候选待验。入口 `原 Web /account/pets 与受支持客户端；Agent 内容工作台为设计`。起点为 **代理连接者 · 人类账户**，核对原 Soul 与当前范围。

| 画面及操作者 | 操作与去向 | 当前状态、约束或结果 |
| --- | --- | --- |
| [1 · Agent connection unavailable](prototype/index.html#X07.02/1)<br>代理连接者 · 人类账户 | **Reconnect** → 第 2 屏 | 先判定故障来自认证还是运行环境。<br>认证 · 需重新核对；Agent 工作台 · 当前不可达；Grant · 尚未读回 |
| [2 · Check connection and access](prototype/index.html#X07.02/2)<br>Agent · 独立运行环境 | **查看运行记录** → 第 3 屏 | 重连后读取原网络、地址、对象、版本和授权。仍失败时保留原引用。<br>对象 · 原 Soul；权限 · 独立验证；费用 · 未生成交易 |
| [3 · Agent activity](prototype/index.html#X07.02/3)<br>代理连接者 · 人类账户 | 到达结果，回本情境起点 | 运行失败记录与链上请求分别查。<br>状态 · 未创建新写入；恢复 · 按原客户端流程 |

**验收** · 区分认证失败、服务不可达、未知客户端和没 Grant。重连查相同对象，不自动补授权。

### X07.03 · 解绑受保护 Sprite 的客户端

源码依据；具体发行组合待验证。入口 `原 Web /account/pets 与受支持客户端；Agent 内容工作台为设计`。起点为 **代理连接者 · 人类账户**，核对原 Soul 与当前范围。

| 画面及操作者 | 操作与去向 | 当前状态、约束或结果 |
| --- | --- | --- |
| [1 · Unlink](prototype/index.html#X07.03/1)<br>代理连接者 · 人类账户 | **Revoke sprite downloads** → 第 2 屏 | 已关联的桌面 Pet 有受保护 Sprite Grant。原界面会引导先撤销 Sprite 下载。<br>关系 · 桌面 Pet 链接；范围 · 资产下载；链上检查 · 有活动 Grant |
| [2 · Revoke sprite downloads](prototype/index.html#X07.03/2)<br>Maker Creator | **Approve and continue** → 第 3 屏 | 核对当前钱包、同一对象及有效范围。<br>作用域 · Sprite 下载 · 所选原 Soul；费用 · 真实费用待核 |
| [3 · Unlink and revoke key?](prototype/index.html#X07.03/3)<br>代理连接者 · 人类账户 | **Confirm unlink** → 第 4 屏 | 原入口核验撤销终态。若无法证实链上 Grant 状态，保留原连接并查证。<br>Grant · 确认无活动资产 Grant 后继续；凭证 · 解除客户端链接 |
| [4 · Agent connection](prototype/index.html#X07.03/4)<br>代理连接者 · 人类账户 | 到达结果，回本情境起点 | 验证旧认证拒绝与下载访问关闭。按原对象授权历史回读。<br>链接 · 已解除 · 目标；资产记录 · 仍可追查 |

**验收** · 原 /account/pets 对活跃资产授权先阻断解绑；撤销并确认后再解除凭证连接。不能从该画面推导 Memory 解绑规则。

### X07.04 · 换设备、换 Agent 地址或退出后接续

源码依据；具体发行组合待验证。入口 `原 Web /account/pets 与受支持客户端；Agent 内容工作台为设计`。起点为 **代理连接者 · 人类账户**，核对原 Soul 与当前范围。

| 画面及操作者 | 操作与去向 | 当前状态、约束或结果 |
| --- | --- | --- |
| [1 · Reconnect Agent](prototype/index.html#X07.04/1)<br>代理连接者 · 人类账户 | **Check new identity** → 第 2 屏 | 确认是同一代理地址还是新的安装身份。<br>原对象 · 同一 Soul；旧地址 · 查询未决回执；新地址 · 授权须独立核对 |
| [2 · Memory](prototype/index.html#X07.04/2)<br>Agent · 独立运行环境 | **回持有人 Access** → 第 3 屏 | 新地址当前没有该 Soul 的能力。<br>结果 · 需由当前持有人重新授权。 |
| [3 · Grant access](prototype/index.html#X07.04/3)<br>Maker Creator | **查看交接记录** → 第 4 屏 | 核对新旧 Agent 地址。需要停用旧范围时先确认旧 Grant 撤销。<br>新 Agent · 按受支持范围重新授予；旧请求 · 原执行环境核对 |
| [4 · Agent activity](prototype/index.html#X07.04/4)<br>代理连接者 · 人类账户 | 到达结果，回本情境起点 | 实际验收需证明原地址、现地址、原对象与每条授权状态。<br>接续结果 · 待独立环境验证 |

**验收** · 同地址轮换可重新核原权限，换地址按新主体核 Grant。已签未知的请求仍在原身份上下文查询。
