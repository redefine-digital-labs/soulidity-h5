# 08 · Pack 作者 · 第一轮

**实跑基线**　2026-11-09（Europe/Moscow），H5 v1.3.1，Git `4709aaa`。独立 Chrome 上下文，桌面视口 1440 × 1000，加载该提交自带的 `dist`。新发布的 Pack、回执、凭证和 Soul 都是这个浏览器的演示记录。

**入口**　[原私有 H5 · Expansion Packs](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/ac/packs/MAKER-TINY) 在隔离浏览器只读打开时返回 HTTP 401 和 ChatGPT 登录页。以下步骤和截图全部来自 [本地同路由](http://127.0.0.1:8768/#/ac/packs/MAKER-TINY)。

在此工作树运行以下命令，然后用空白浏览器配置打开本地入口。顶部钱包按钮可切换演示身份。切钱包时留在同一浏览器配置，以便读到刚才的发布记录。

```sh
python3 -m http.server 8768 --bind 127.0.0.1 --directory dist
```

| 演示钱包 | 本轮职责 |
| --- | --- |
| **OC Owner**（`0xa1…a1`） | 独立 Pack 作者，上传、发布、读回，暂停与恢复报价 |
| **Maker Creator**（`0xca…ca`） | 默认钱包，控制 `MAKER-TINY`，准入指定 Pack，最后发布 V2 做隔离对照 |
| **Market Buyer**（`0xd4…d4`） | 购买访问，验证准入后的合成、费用、额度与暂停后的已持凭证 |

## 实走与验收

| 步骤 | 可复现操作 | v1.3.1 实际结果 |
| --- | --- | --- |
| 1. 进入作者表单 | 打开入口，从默认 Maker Creator 切至 **OC Owner**。确认 `Compatible Maker release = V1`。 | 显示外部作者需要 Maker 准入的提示。初始无样式，`Review Pack publication` 禁用。`Target Part` 只有 Body 和 Gear。[入口截图](screens/01-entry.jpg) |
| 2. 上传两张 Style | 名称填 `Signal Expedition R1`，描述填 `Round 1 Pack author audit. Two exact TINY V1 styles.`。选 **Gear**，样式名填 `QA Expedition Visor`，上传 `dist/assets/layers/gear-c.png`。选 **Body**，样式名填 `QA Archive Armor`，上传 `dist/assets/layers/body-c.png`。若验证负例，先将 Gear PNG 的副本缩到 256 × 256 并尝试上传。 | 两张 800 × 800 原件均有独立缩略图。256 × 256 的副本被拒绝，并提示所需画布尺寸。刷新能重新加载两张本地 PNG。切到 Maker Creator 看到自己的空表单，切回 OC Owner 恢复原名称和两张样式。[样式与策略截图](screens/02-styles-and-policy.jpg) |
| 3. 配置费用和额度 | `Pack access policy → Paid once`，访问价填 `7.50`。`Pack completion policy → Free quota then paid`，单次费填 `2`，每钱包免费次数填 `1`，总上限填 `2`。点 `Review Pack publication`。 | 模式切换后费用或免费额度留为 0 时会阻止审核。正确输入可打开确认框，显示 `MAKER-TINY · V1`、两张 Style、访问费和单次费。确认框省略两项额度，作者页与确认框均无合成画布。[确认截图](screens/03-publication-review.jpg) |
| 4. 发布与恢复 | 点 `Publish Pack`，在 `Approve Pack asset storage` 点 `Approve and continue`。第二阶段 `Publish exact Pack release` 选择 `Sign · result unknown` 并继续。刷新后点 `Query original transaction`。 | 结果未知时已有一张回执，目录仍只有预置 Pack。查询同一请求 `REQ-00101` 后得到 `PACK-00102`，两阶段各 0.04 demo USDC、各一张回执。只创建一条新发布记录。逐字段对比确认母 Maker 草稿和 V1 发布快照未被修改。[两阶段回执](screens/04-publication-receipt.jpg) |
| 5. 回读定义 | 点 `Open Pack release`，在 `#/ac/pack/PACK-00102` 刷新。 | **OC Owner** 仍能读到 V1、两张 PNG、7.50 一次性访问价、2.00 单次费、每钱包剩余免费次数 1 和总上限 2。发布定义处于 `Awaiting Maker admission`，作者钱包没有准入按钮。[发布详情](screens/05-release-readback.jpg) |
| 6. 验证准入及报价开关 | 切 **Maker Creator**，点 `Review Pack admission → Approve and continue → Open Pack release`。切 **Market Buyer**，点 `Review Pack purchase → Approve and continue → Open Pack release`。切回作者执行 `Pause new purchases` 并确认。切买家回读后，再切作者执行 `Resume new purchases` 并确认。 | 买家一次支付 7.50 得到绑定 V1 的 `PASS-00105`。准入、购买、暂停、恢复依次为 `REQ-00103`、`REQ-00104`、`REQ-00106`、`REQ-00107`。暂停时买家同屏看到 `Access held` 和 `New claims paused`，原凭证记录保持一致。恢复后买家仍持原凭证。 |
| 7. 下游确认合成与扣额 | 切 **Market Buyer**，发布页点 `Open compatible Player`，在 V1 点 `Start making → Expansion Packs`，在本 Pack 卡片点 `Show Pack Styles`。在 Gear 选 `QA Expedition Visor`，再切 Body 选 `QA Archive Armor`。点 `Export & Complete → Player Complete` 并确认两阶段。通过 `Return to Player → Export & Complete → Start another OC` 开下一轮，保持原选样。 | V1 显示 `Eligible`，选两张 Style 时画布像素分别变化。首次完成 `REQ-00108` 的 Pack 费为 0，第二次 `REQ-00110` 为 2.00，第三次出现总上限提示并禁用 `Player Complete`。同一 Pack 在两个 Part 被选中，每次完成仍只计一次。[Player 合成](screens/06-player-composition.jpg) · [第三次达到上限](screens/07-player-cap.jpg) |
| 8. 检查 V2 与草稿切换 | 打开 `#/ac/maker/MAKER-TINY`，切 **Maker Creator**，点 `Publish → Continue to publish` 并确认两阶段。切 **OC Owner** 打开 `#/ac/player/MAKER-TINY/v2`，点 `Start making → Expansion Packs`。回未带版本后缀的作者入口，将 `Compatible Maker release` 从 V1 改 V2 再改回 V1。 | V2 Player 显示 `No Packs match this Maker version.`。原发布详情仍为 V1，两张样式保持完整。未带版本后缀的草稿保留名称和策略，却在改回 V1 后丢失两张 Style，审核按钮再次禁用。[切回 V1 的草稿](screens/08-return-to-v1-styles-lost.jpg) |

## 原 Pack Studio 对照与第二轮复验

原 Animacraft 前端快照为 `65b4218012b54c37966a5ad88e803a9d66185ff4`。J13D 显示从 Creator 的 Expansion Packs 打开独立项目列表。原实现和浏览器验收脚本还覆盖从列表新建草稿、用项目 ID 打开 Studio，以及等待合并画布就绪。原快照的界面在验证绑定后仍提示发布未启用，协议说明单独列出正式发布绑定字段。本轮的发布与恢复证据来自 H5 演示流程。[J13D 原界面](../../role-images/J13D.jpg) · [原 Pack Studio 实现](../../../../../user-guide-confirmed-ui/baseline/ac-exact/original-product-app.js#L6070) · [原浏览器验收](../../../../../user-guide-confirmed-ui/baseline/ac-exact/test/approved-product-browser.test.js#L2835) · [原发布协议说明](../../../../../user-guide-confirmed-ui/baseline/ac-exact/docs-center-content.js#L398)

| 对照点 | 第一轮发现 | 第二轮确切复验 |
| --- | --- | --- |
| 独立项目草稿 | 原 Studio 每个 Pack 各有项目 ID、草稿、素材及修订。H5 在固定入口按钱包和 Maker 保存一份表单，只有 `Published Packs` 列表，缺少新建、切换与回读第二份未发布草稿的入口。直接开 `#/ac/packs/MAKER-TINY/v1` 会显示另一份默认草稿，即使无后缀入口正在编辑 V1。 | **OC Owner** 在同一母版 V1 下新建 A、B 两份草稿，分别填名称、上传不同 PNG、设不同价格。切换 A/B、刷新、切钱包再回来，核对各自 ID、素材和策略。分别从带和不带版本的入口重开 A，核对同一项目。 |
| Parts、Items 与 Styles | 原 Studio 用 Parts 工作区显示只读继承项，允许新增可选 Part、Item，或给继承 Item 添加 Style。H5 的 `Target Part` 只列现有装备槽，上传后是可删除的扁平 PNG 记录。 | 在 V1 项目尝试给继承 Item 加一张 Style，再为 Pack 自有的可选 Part 添加 Item 与 Style。保存、刷新并比对母 Maker 快照，确认两个层级的增量都归该 Pack。 |
| 母版本绑定 | 原 Studio 区分本地母草稿与经过验证的正式发布，母版发布身份可检查。H5 有版本选择且已发布的 V1 记录保持精确，但未发布样式在 V1 → V2 → V1 时被清空。已有 V2 时，从 `…/v1` 可把选择器改成 V2，URL 仍为 `…/v1`。打开不存在的 `…/v999` 则直接显示 V2。 | 按步骤 8 建 V2，从同一个 V1 项目离开并回到 V1，核对两张 Style 和母版本。打开 `…/v1` 与 `…/v999`，确认 URL、只读绑定和发布审核一致，无效版本明确报错。发布后从详情进入 Player，核对只在 V1 出现。 |
| 合并预览 | 原 Studio 可在发布前选择 Style 并用母版图层渲染 `Merged preview`。H5 在草稿仅显示 PNG 缩略图，发布前无合成画布。步骤 7 的合成发生在发布准入后的 Player。 | 作者上传 Gear 和 Body PNG 后，在创建任何发布请求前逐张预览，核对母版固定层与所选增量。切换样式，刷新后复查，确认预览行为没有发布记录和费用。 |
| 费用和额度审核 | H5 确认框省略每钱包免费次数和总上限。实测将每钱包免费次数填 3、总上限填 2 时仍可进入审核。原控制器要求非零总上限覆盖每钱包额度。[额度冲突截图](screens/09-inconsistent-quota.jpg) | 填 7.50 / 2.00 / 1 / 2，确认框和发布页逐项核对。改为免费次数 3、总上限 2，验证表单与发布校验均拒绝。改回后发布，查询同一未知回执，验收只生成一条 release。买家购买后再复验首次免费、第二次收费和第三次被拦截。 [原完成策略校验](../../../../../user-guide-confirmed-ui/baseline/ac-exact/maker-v8-pack-controller.js#L332) |

现有 `npm test` 通过 16/16。截图为 Chrome 实际页面，桌面流程用页面操作完成，断言只读检查浏览器状态。另在 390 × 844 视口打开作者入口，页面无横向溢出。
