# 05 · 装备作者 · 第三轮独立审计

## 汇总

在已发布的 **H5 v1.4.0** 上重新走完两条路径。Maker Creator 用 `Phantom Scope B` 发布 Base Product，向 OC Owner 与 Market Buyer 各发行一件。OC Owner 上传两张外部 PNG，经 Maker Creator 准入后，向 Market Buyer 与自己的钱包各发行一件。OC Owner 从收件详情进衣柜，先装备 Base Item，再用 External Item 的 Teal 样式替换 Gear。两次刷新均保留同一个 Soul、准确的 Gear Item ID 和合成效果。签名前四项、未准入发行门槛、精确版本、发行计数与 390 px 菜单均复验通过。

新增 **0 阻断、3 重要、3 一般、0 润色**。重要项是切换 Part 静默清空已上传的草稿素材、双标签页把不同收件意图并入同一个请求，以及允许录入的长名称在 Product 和钱包中被裁切。详情见 [新增发现](#新增发现)。[目标原型](#目标原型) 把控制者的 Base 入口、外部作者的公开 V1 入口和收件后的真实合成效果连成两条路径，原型图均标识为建议画面。

- 2026-11-09，Chrome 156.0.8078.80，全新本地会话及浏览器账本。桌面 1440 × 1000，手机宽度 390 × 844。对密集资产页补 320 × 844。并发场景在同一隔离会话开第二个标签页。长名页全页截图仅裁去浏览器捕获的视口外空白。页面无脚本异常、HTTP 资源错误或外部请求。
- 基线 `h5-v1.4.0` → `d92cd1b0267db7e8e4d000b69c21810f387918a8`。HTTP 读回 `app.js` SHA-256 为 `d38d0d0370ec5e7774ccb7a6d3564b070b3d8b0f85256e7e734894f263d3582e`，`theme.css` 为 `dcb0c794f7a2e75bf2c77bc357582a846ab62a58a00a167e018fbca8e8924ea5`。
- 发布记录为原私有 Sites 的版本 6，仅所有者可访问。以下是可复用的固定入口。本轮写入、截图及编号均来自本地演示账本，线上链接按部署记录提供。[线上 Maker Composable Items](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/ac/maker/MAKER-TINY/composable) · [线上已发布 Player V1](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/ac/player/MAKER-TINY/v1) · [线上 Item Studio · V1](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/ac/items/MAKER-TINY/v1) · [线上 Components](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/so/mine/components) · [线上 TINY Starfarer Wardrobe](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/so/wardrobe/SOUL-DEMO-TINY)

```sh
python3 -m http.server 8785 --bind 127.0.0.1 --directory outputs/round-2-v1.4.0/dist
```

## 原参照和证据边界

下列路径相对于 `output/user-guide-confirmed-ui/`。编号对应 `bilingual/release-steps.zh-CN.json`，证据分类依据 `SPEC.md`、`SOURCE_MAINTENANCE.md` 和 `panel-manifest.json`。

| 编号 | 来源和可支持的判断 |
| --- | --- |
| R1 | **原界面** J13C，`screens/ac08-composable.png`。Maker 的 Composable Items 在原编辑器弹窗中，含衣柜开关、第三方准入、独立 Item 策略、钱包外部 Product 读取和发行/准入记录。截图中的 Maker 为 Fixed，不能拿开关状态与演示预设作像素比对。 |
| R2 | **原前端受控补验** J13H，`screens/v3-composable-read-results.png`。点击读取后真实出现两项 `unavailable`。**原实现** `baseline/ac-exact/maker-workspace-v8-view.js` 的 `composableMakerTargets`、`composableProductSettings`、`composableArtwork`、`composableStorage`、`composableUploadHistory` 显示目标、Part、Track、Item/Style 键、上传历史、单独认证与发布。原截图未成功读到目标或发布结果。 |
| R3 | **原实现** `baseline/ac-exact/maker-workspace-v8-view.js` 的 `itemControls` 显示「Review Item issuance to this wallet」及只读核对。 `baseline/ac-exact/maker-v8-composable-controller.js` 的 `MINT_ITEM` 路径核对 exact Product 与收件人。I17/I22 的 `screens/v3-import-review-mint.png`、`screens/v3-import-recovered-result.png` 是 **原前端受控 Import** 审核与结果，用于比较信息层级和恢复语义。没有可验证的同动作生产签名或 Item 收据截图。 |
| R4 | **原界面** J28，`screens/so43-my-souls.png`，Owned 下有 Wallet components 分区、类型筛选、刷新、翻页。可参阅 `baseline/so-exact/web/app/my-souls/page.tsx` 和 `baseline/so-exact/web/components/souls/owned-equipment-selection.tsx`。J42 的 `screens/so26-market-components.png` 是组件市场搜索，市场搜索与钱包持有是两个入口。 |
| R5 | **原界面与实现** J35、J39 系列及 `baseline/so-exact/web/components/souls/native-wardrobe.tsx`，按槽位在兼容 Soul 上使用钱包组件。 `screens/v3-oc-gear-b-result.png` 是受控合成证据，v3 素材包的交互画板为建议设计。 |
| R6 | **原界面** J18，`screens/ac15-player.png`，公开发布 Maker 的 Player 使用许可及版本。此参照支持公开入口语义，未给出外部 Item 作者按钮。 |

## 逐屏实跑

表中“无可用参照”指缺同动作的原截图。H5 的演示钱包、费用和多个阶段均通过浏览器本地模拟。

| H5 路由及钱包 | 操作与实际结果 | 桌面证据 | 移动证据 | 对照 |
| --- | --- | --- | --- | --- |
| `/ac/maker/MAKER-TINY/composable` · Maker Creator | 打开已发布 Maker。Gear、Body 标为 Optional，Face 等 Required 并留在固定底图。检查独立 Item 策略，点 `Open Item Studio`。V1 展示 Gear 与 Body 两个可选 Part。 | [01 Maker 设置](round-3-screens/01-desktop-maker-policy.jpg) | 同一配置由下一屏目标数据核对。此轮没有在手机改 Maker 策略。 | R1 · **沿用组件** Maker 编辑器外壳及 Part 语义；**合理改编**由原设置弹窗改为编辑器标签及独立入口。 |
| `/ac/player/MAKER-TINY/v1` → `/ac/items/MAKER-TINY/v1` · OC Owner | 在公开 Player 许可弹窗读取 Maker 与 V1。v1.4.0 的许可弹窗没有直接去 Item Studio 的按钮，本轮用已发布 V1 的 Item Studio 固定链接继续。外部作者没有经过 Maker 的 Composable Items 草稿。 | [34 公开的 V1 Maker](round-3-screens/34-desktop-existing-published-maker.jpg) | 手机用相同 Item Studio 入口，公开 Player 许可弹窗仅桌面核对。 | R2/R6 · **沿用组件**公开版本及许可入口；原型新增公开版本到 External 工作台的直达。 |
| `/ac/items/MAKER-TINY/v1` · Maker Creator / OC Owner | 空白会话显示 Product 列表空态，审核按钮禁用。OC Owner 可选 Base 并浏览 Phantom，但政策提示阻止发布。切回 Maker Creator 后其草稿独立。名称仅空格时禁用，填写名称后可审核，刷新保留已选样式。 | [02 桌面空态](round-3-screens/02-desktop-studio-empty.jpg) | [03 手机空态](round-3-screens/03-mobile-studio-empty.jpg) | R1/R2 · **合理改编**以本地已发布数据替代主动发现；空态和角色权限经过操作验证。 |
| `/ac/items/MAKER-TINY/v1` · Maker Creator | 选 Base、Gear、`Phantom Scope B`。审核显示 V1、Gear、1 张 PNG、`Product definition only`。三段确认后生成 `PRODUCT-00102`，钱包 Item 数和 Product 发行数均未增加。 | [04 定义审核](round-3-screens/04-desktop-base-definition-review.jpg) · [05 定义回执](round-3-screens/05-desktop-base-definition-receipt.jpg) | 手机覆盖共用的外部定义审核见下。 | R1/R3 · **合理改编**保留定义与持有分离；**无可用参照** Base 作者直接给任意钱包发行的原截图。 |
| `/request/REQ-00103`、`/ac/product/PRODUCT-00102` · Maker Creator | 选择 OC Owner，弹窗与签名页核对 Product、`MAKER-TINY · V1`、`gear`、Recipient。确认后发行 `ITEM-00104`，计数 0 → 1。再次给 Market Buyer 准备 `REQ-00106`，取消后计数仍 1。返回 Product、刷新、恢复原请求，选未知结果并查询原交易，得到唯一的 `ITEM-00107`，计数 2。打开完成页后刷新无重复发行。 | [06 签名前四项](round-3-screens/06-desktop-base-wallet-review.jpg) · [08 未知结果](round-3-screens/08-desktop-base-unknown.jpg) | [28 手机签名页](round-3-screens/28-mobile-base-wallet-review.jpg) | R3 · **合理改编**角色/收件字段、可保存和原请求读回；多钱包下拉是模拟扩展。键盘与重试反馈有偏离，见 05-R3-04、06。 |
| `/so/mine/components`、`/so/item/ITEM-00104`、`/so/wardrobe/SOUL-DEMO-TINY/ITEM-00104` · OC Owner | 在 Components 打开到账 Item，确认 Product、Holder、Source 与 Slot。点 `TINY Starfarer · Wardrobe`，Gear → 该钱包 Item → `Select Style` → `Equip component`。刷新后 Gear 仍为 `ITEM-00104`，合成画面改变，装备修订为 2。Market Buyer 也独立收到第二件 Base Item。 | [07 到账 Item](round-3-screens/07-desktop-base-wallet-item.jpg) · [29 Base 实际装备](round-3-screens/29-desktop-base-equipped.jpg) | 同一路径的 External 使用效果见 32。 | R4/R5 · **沿用组件**导航和资产详情体系；**合理改编**独立 Components 页签与 v1.4 装备板。 |
| `/ac/items/MAKER-TINY/v1` · OC Owner | 选 External、Gear。真实 32 × 32 PNG 被拒并提示期望 800 × 800，伪装 PNG 被拒且审核禁用。有效 PNG 上传后切 Body 再切回 Gear，列表归零且无确认。重新上传 Amber 与 Teal 两张 800 × 800 PNG，添加一个可选色板，刷新后两张图、名称和色板仍在。Description 留空仍可发布。 | [09 桌面尺寸错误](round-3-screens/09-desktop-invalid-canvas.jpg) | [10 手机尺寸错误](round-3-screens/10-mobile-invalid-canvas.jpg) · [11 切换后空草稿](round-3-screens/11-mobile-part-switch-loses-upload.jpg) · [12 双样式草稿](round-3-screens/12-mobile-external-draft.jpg) | R2 · **偏离**原实现提供按目标/Part 读取本机素材和历史，H5 无这一恢复路径，见 05-R3-01。 |
| `/ac/items/MAKER-TINY/v1` → `/request/REQ-00108` · OC Owner | 对两张图审核定义。确认存储后取消认证，返回 Studio 和刷新均只显示 `Resume publication`；打开同一请求并继续余下两段，生成 `PRODUCT-00109`，未发 Item。 | [13 恢复发布](round-3-screens/13-desktop-publish-recovery.jpg) | [14 定义审核](round-3-screens/14-mobile-external-definition-review.jpg) | R2/R3 · **合理改编**共用请求面板保留三阶段与同一请求，缺少原实现的逐文件绑定明细。 |
| `/ac/product/PRODUCT-00109` · OC Owner / Market Buyer / Maker Creator | `Pending / Active` 且发行数 0。作者发行按钮禁用，Market Buyer 无发行及审核操作。Maker Creator 签 `REQ-00110` 准入，变为 `Open / Active`，计数仍 0，控制者仍 OC Owner。用 80 字符无空格名称及 117 字符样式名观察裁切。 | [15 桌面待准入](round-3-screens/15-desktop-external-pending.jpg) | [16 手机待准入](round-3-screens/16-mobile-external-pending.jpg) · [23 Product 320 px](round-3-screens/23-320-product.jpg) | R1/R3 · **合理改编**分权限动作；**偏离**长名可输入但无法在列表及标题完整读取，见 05-R3-03。 |
| `/request/REQ-00111`、`/request/REQ-00113` · OC Owner | 向 Market Buyer 发 `ITEM-00112`，签名前四项匹配，收据确认 1/1，计数 0 → 1。另向 OC Owner 发起同一 Product 的第二笔，模拟拒签后计数仍 1。刷新、恢复原请求并签发，得到独立 `ITEM-00114`，计数 2。 | [30 桌面外部签名](round-3-screens/30-desktop-external-wallet-review.jpg) | [17 手机外部签名](round-3-screens/17-mobile-external-wallet-review.jpg) · [18 手机外部收据](round-3-screens/18-mobile-external-issue-receipt.jpg) | R3 · **合理改编**保留独立收据；**无可用参照**同动作 Item 原收据。 |
| `/so/mine/components`、`/so/item/ITEM-00112` · Market Buyer | 收件钱包刷新后从卡片打开 Item，核对 `ITEM-00112`、`PRODUCT-00109`、V1、Gear、Holder。390 px 菜单可打开、关闭，Market 与 My Souls 可见。320 px ID 行可读，长标题和卡片名被裁。 | 桌面钱包结构已在 07 核对，External 到账使用见 31。 | [19 手机到账](round-3-screens/19-mobile-external-item.jpg) · [20 手机菜单](round-3-screens/20-mobile-menu-open.jpg) · [21 320 px 详情](round-3-screens/21-320-external-item.jpg) · [22 320 px Components](round-3-screens/22-320-wallet-components.jpg) | R4 · **合理改编**独立组件入口；长名称可读性偏离，见 05-R3-03。 |
| `/so/wardrobe/SOUL-DEMO-TINY/ITEM-00114` · OC Owner | 从 Components 进入收到的 `ITEM-00114`，进 TINY Starfarer Wardrobe，Gear → 该 Item → 选第二样式 `Teal signal` → `Replace component`。刷新保留 Item 与样式，Soul 不变，修订为 3，合成画面不同于 Base。 | [33 选 Teal 并确认替换](round-3-screens/33-desktop-external-style-selection.jpg) · [31 External 替换后的立绘](round-3-screens/31-desktop-external-equipped.jpg) | [32 手机实装结果](round-3-screens/32-mobile-external-equipped.jpg) | R5 · **合理改编**沿用槽位与持有组件语义，在同一衣柜使用 v1.4 装备板。 |
| `/request/REQ-00116` · OC Owner / Maker Creator | 作者把新签发标记未知，切 Maker Creator 后原请求锁定。Maker 另签撤销 `REQ-00117`，切回作者查询原请求。旧 Product 修订被拒绝，显示明确失败，计数仍 2；返回 Product 显示 Revoked 并仍可打开旧请求记录。 | [24 过时请求失败](round-3-screens/24-desktop-stale-request-failed.jpg) | 本项仅桌面实测。 | R3 · **合理改编**模拟修订读回；**无可用参照**同一原动作的过期签名界面。 |
| `/ac/product/PRODUCT-00102` → `/request/REQ-00118` · Maker Creator | 同一会话两标签打开 Base。B 选 NFT Holder 留在弹窗，A 选 OC Owner 并准备签名，再从 B 继续。B 直接打开 A 的请求并显示 OC Owner。批准后仅多一件 `ITEM-00119` 给 OC Owner，NFT Holder 没有收到。 | [25 B 选 NFT Holder](round-3-screens/25-desktop-tab-b-selected.jpg) · [26 B 被带到 OC Owner 的请求](round-3-screens/26-desktop-tab-b-reused-request.jpg) | 双标签测试仅桌面。 | R3 · **偏离**准备动作未保留 B 的收件意图或先提示冲突，见 05-R3-02。 |
| `/ac/items/MAKER-TINY/v2` · Maker Creator | 将 Gear 改为 Fixed 发布 V2。V2 只允许 Body、Product 列表为空；切 V1 后恢复 Gear 和两项 V1 定义。该对照在其他发行与使用完成后执行。 | [27 V2 槽位及空态](round-3-screens/27-desktop-v2-target-fixed-gear.jpg) | 版本发布和跨版本切换仅桌面。 | R1/R2 · **合理改编**精确绑定发布版本，旧版 Product 不混入 V2。 |

## 关键屏逐项对照

| 屏 | 原设计事实 | H5 差异及视觉判断 |
| --- | --- | --- |
| Maker 设置与 Item Studio 入口 | R1 的真实弹窗将 Wardrobe 开关、第三方准入和独立资产权限集中在上部，钱包 Product 和目标读取在后续区段。R2 先读取 Maker，再查看 eligible Parts。 | H5 的独立编辑器页签与数字分区保留三类策略和精确版本，自动读取本地快照，省掉原实现的网络发现步骤。这是合理改编。手机上 Compatibility 先占一块完整区域，素材操作须下滚；发布版本、用途和权限可用紧凑的目标条持续显示，避免让使用者把 Maker 草稿当已发布版本。[实际设置](round-3-screens/01-desktop-maker-policy.jpg) · [手机入口](round-3-screens/03-mobile-studio-empty.jpg) |
| 外部素材与定义审核 | R2 先绑定 Maker/Part，再保存本地源文件及产品设置。原实现有源状态、文件历史、恢复和单独的存储、认证、发布阶段；J13H 截图中的历史返回不可用。 | H5 保留 800 × 800 约束、就地错误、样式缩略图及三段确认。常驻提示没写当前数值，错误才告诉作者目标尺寸。390 px 双样式表单中上传从 y≈904 开始，主按钮在 y≈1533；有效文件列表在文件框下方，浏览器选择器重置后依旧显示 `No file chosen`。文件已成功进入草稿这一事实需要向下找，且切 Part 后没有可读回的原素材。定义弹窗有数量和 V1/Part，但无文件名或尺寸。可沿用原素材状态行与上传历史语义。[错误](round-3-screens/10-mobile-invalid-canvas.jpg) · [有效草稿](round-3-screens/12-mobile-external-draft.jpg) · [审核](round-3-screens/14-mobile-external-definition-review.jpg) |
| 发行签名与恢复 | R3 的原 Item 实现有当前钱包的只读审核与精确 Product、收件人读回。I17 的受控 Import 审核把阶段与成本放在签名前，并说明取消保留原请求。I22 是独立结果及管理入口。 | H5 v1.4.0 的签名前资料按行显示且可换行，桌面、390 px 均核对准确，保留了原有签发与后置管理语义。演示明确展示发起人和另选收件人的差异。H5 的模拟费用为 demo USDC，原 I17 的 WAL、gas、epoch 只属于该受控原动作。并发冲突与未知结果应沿用明确的原请求说明，不能靠用户再次检查才能发现收件意图已经变化。[签名页](round-3-screens/17-mobile-external-wallet-review.jpg) · [竞争请求](round-3-screens/26-desktop-tab-b-reused-request.jpg) |
| 收件资产与使用 | R4 的 Owned 下分列钱包组件与 Soul，组件可独立持有。原页面有类型筛选与刷新。R5 将真实装备选项与相容 Soul 绑定。 | H5 单独用 Components 页签和独立 Item 详情，角色转换后可准确找到这次资产，详情回链 Product 并带同一 Item 入衣柜。视觉上长名卡片不能辨识时，用户只能退回猜编号。推荐沿用当前 `Meta` 安全换行和原钱包组件的 ID 与类型分行。穿戴画面经真实合成确认，不能用收件提示当已装备。[320 px 钱包](round-3-screens/22-320-wallet-components.jpg) · [实装](round-3-screens/31-desktop-external-equipped.jpg) |

## 新增发现

| ID / 优先级 | 可复现事实与用户影响 | 建议沿用组件及复验标准 |
| --- | --- | --- |
| **05-R3-01 · 重要** | External 在 V1 Gear 上传有效 Amber 后切到 Body，再回 Gear。样式卡从 1 变 0，未出现确认，也无原素材恢复入口；已录入的 Product 名仍在。作者检查另一个可选 Part 就会失去已完成的本地素材工作。正常留在同一 Part 刷新时，已存两张图能恢复。[实测](round-3-screens/11-mobile-part-switch-loses-upload.jpg) | 沿用 R2 的目标/Part 绑定及本机上传历史。以钱包、Maker、发布版本和 Part 隔离草稿，或在清除之前确认并提供回退。Gear → Body → Gear 后恢复原两张 PNG、样式名和色板，Body 不复用 Gear 的素材，刷新仍可读回。 |
| **05-R3-02 · 重要** | 同一 Product 的双标签签发，B 弹窗选 NFT Holder，A 准备给 OC Owner 的请求后，B 点继续直接跳到 A 的 `REQ-00118`。最终页显示 OC Owner，数据没有偷偷改写请求，但没有提示它与 B 刚选的收件人不一致。若只按下一步，用户会签发到另一钱包。[B 选择](round-3-screens/25-desktop-tab-b-selected.jpg) · [B 进入的请求](round-3-screens/26-desktop-tab-b-reused-request.jpg) | 沿用发行弹窗和原请求恢复面板。复用前比较 Product、修订与收件人，参数相同可回原请求，参数不同先列“本次选择”和“已有请求”，分别提供返回和显式查看。复验 B 无法无提示签给 OC Owner，同一个请求最终只能新增一个 Item。 |
| **05-R3-03 · 重要** | 80 字符无空格 Product 名在桌面标题的内容宽度约 1743 px，容器 1180 px。在 390 px 下约 1126 px 对 362 px，在 320 px 下对 292 px；浏览器页面总宽仍等于视口，超出的文字被裁。390 px 的长样式名宽约 955 px 对 141 px，文字在样式卡内被裁切；320 px Components 名称约 653 px 对 122 px。320 px 的 Product 发行行还把收件钱包挤成逐字断行；钱包详情的 `Holder`、`Product` 等独立字段可读。[桌面](round-3-screens/15-desktop-external-pending.jpg) · [390 px](round-3-screens/16-mobile-external-pending.jpg) · [320 px 卡片](round-3-screens/22-320-wallet-components.jpg) · [320 px 发行行](round-3-screens/23-320-product.jpg) | 沿用 `Meta` 的 `overflow-wrap:anywhere` 与已有标签/资产卡排版。详情标题自动折行，列表可限行但提供完整名称和独立 ID。1440、390、320 px 用同一 80 字符标题、117 字符样式名及连续 ID 串复验，标题不盖住相邻卡片，按钮可点、正文完整可读。 |
| **05-R3-04 · 一般** | 键盘聚焦 `Review issuance` 按 Enter，焦点进入 `Close`，Tab 留在弹窗。按 Escape 后焦点落到 `BODY`，未回到触发按钮。键盘使用者要重新定位刚离开的操作。 | 保留原生 dialog 与当前焦点样式，关闭和取消时恢复打开它的按钮，若按钮被禁用则移到同区的下一个有效操作。用纯键盘在桌面与窄屏逐步复验。 |
| **05-R3-05 · 一般** | 在 390 × 844 的外部双图草稿，上传区从文档 y≈904 开始，`Review Item Product` 在 y≈1533。已上传后原生文件输入显示 `No file chosen`，成功证据在更下方的样式卡。作者无法在上传处同时看到准确画布、保存反馈及下一步。[双样式草稿](round-3-screens/12-mobile-external-draft.jpg) | 沿用 R2 的素材状态行和 H5 `FileField` 就地错误。把 800 × 800、已保存文件名/数量放在文件选择器邻近处，手机分步骤或用紧凑页底主操作，确保不会盖住滚动内容。错误与成功都能在当前操作区域读到。 |
| **05-R3-06 · 一般** | Base 的原签发为 `Result unknown`。点击 `Retry same request` 后，状态、已确认数量和页面说明都未变化；点击 `Query original transaction` 才完成读回。无重复 Item，但“重试”按钮在未知状态下没有可见结果。[未知状态](round-3-screens/08-desktop-base-unknown.jpg) | 保留原请求读回，未知状态突出查询按钮，将无效重试禁用并说明先查询，或让其执行同一可见查询并报告结果。刷新后依然只有同一签名引用；查询一次确认唯一 Item，再操作也不会重复发。 |

## 已知边界

第二轮的最终签名四项缺失及 390 px 菜单裁切没有复现。第三轮也未把公开准入成功当作链上验证。真实链上长对象 ID 无本地输入控件，本轮核对的是 H5 实际生成的 `PRODUCT-00109`、`ITEM-00112` 等编号，长字符串实测对象为可录入的名称/样式。未对生产登录、支付、第三方存储、外部发现服务、屏幕阅读器和真机浏览器作验收。320 px 测试覆盖 Product、Item 和 Components 三个拥挤页面。多标签与精确版本测试仅桌面，不能外推到所有并发时序或触控设备。

## 目标原型

Maker 控制者由 P01 → P02A 发 Base，外部作者由 P01B → P02B 发 External。两条都从准确的发布版本开始。外部路径在发行前经过 P04A → P04B → P04C；收件后从 P07 → P07C → P08 在同一衣柜完成使用。

独立的浏览器 DOM 编排稿，使用 v1.4 的页面外壳、CSS token、表单/按钮、原始 PNG 与实测的 TINY Starfarer 合成画面。所有图页头标注 `Target prototype · proposed UI`。截图展示拟议的操作与状态，新增布局、提示和数据保留策略是建议。ID 取自第三轮演示，原型中的简短名称用于阅读，未改发布包或账本。

| 原型及入口 | 用户看见什么和下一步 | 完成判据及来源 |
| --- | --- | --- |
| [P01 · Maker 控制者工作台](round-3-prototypes/P01-maker-entry.jpg) · `/ac/maker/MAKER-TINY/composable` | 已发布 V1 与后续草稿政策分列。显示尺寸、可选 Part、第三方及独立 Base 策略。点 `Open Item Studio · V1`。 | 工作台携带准确 V1；沿用 R1/R2，发布版摘要与直达按钮前置为建议。 |
| [P01B · 外部作者从公开 V1 开始](round-3-prototypes/P01B-published-external-entry.jpg) · `/ac/player/MAKER-TINY/v1` 的公开版本入口 | 普通作者从 Templates 查看 TINY man 已发布 V1，旁边独立显示 `Author External Item · V1`。可查看画布、eligible Parts 和第三方准入政策。 | 点外部入口进入该 V1 的 Item Studio，并默认 External，不要求进入 Maker 草稿或走 Player 许可。沿用 R2/R6 的公开发布对象与发现语义，专用直达按钮为建议。 |
| [P02A · Base 样式](round-3-prototypes/P02A-base-style.jpg) · `/ac/items/MAKER-TINY/v1` | 选择 Maker Base，选 Gear、Phantom Scope B。显示原 PNG、尺寸、必填 Product 名与权限，点审核。 | 选中已发布样式且符合发布权限；用 v1.4 原素材和控件，路径选择并列为建议。 |
| [P02B · External 素材及错误](round-3-prototypes/P02B-external-artwork.jpg) · 同一 Item Studio | 选择 External，上传处同时列出期望尺寸、32 px 拒绝原因及两件已保存样式，另一 Part 的草稿互不覆盖。 | 两张有效图可回读，错误不影响既有草稿。沿用 R2 的素材状态和历史，按 Part 保留及就地状态为建议。 |
| [P03 · 只发布 Product](round-3-prototypes/P03-review-publication.jpg) · `Review Product definition` | 逐项看 V1、Gear、PNG 文件、尺寸和三段费用，点 `Prepare publication`。 | 发布回执有 Product ID 且发行数为 0。沿用 R2 的阶段与 H5 演示费用，逐文件摘要为建议。 |
| [P04A · 作者等待](round-3-prototypes/P04A-author-pending.jpg) / [P04B · Maker 审核](round-3-prototypes/P04B-maker-review.jpg) · `/ac/product/PRODUCT-00109` | OC Owner 看到等待原因和禁用发行；切 Maker Creator 后出现精确 Product、V1、Gear 的公开/认证审核。 | 准入后保留 OC Owner 控制权，计数仍 0；沿用 R1/R3 权限及 v1.4 状态，分栏顺序为建议。 |
| [P04C · 准入后选择收件人](round-3-prototypes/P04C-ready-to-issue.jpg) · 同一 Product | 切回 OC Owner，看到 `Open / Active`、发行数 0。明确选择 Market Buyer 后点 `Review issuance`。 | 准入只解锁发行，下一步独立签名才会发 Item；复用 v1.4 Product 状态与收件字段。 |
| [P05 · 手机签发](round-3-prototypes/P05-order-review.jpg) / [P05B · 竞争收件人](round-3-prototypes/P05B-competing-recipient.jpg) · `Review issuance` | 390 px 保持同一顺序呈现 Product、版本、Part、收件人和费用。双标签收件人不同时，展示两个收件人及返回/查看旧请求。 | 明确检查并签出一件，冲突页无签发动作。签前字段沿用 v1.4/R3，显式冲突反馈为建议。 |
| [P06 · 发行成功回执](round-3-prototypes/P06-delivery-receipt.jpg) · `/request/REQ-00113` | 确认回执同时列出 Product、Item、收件人及发行数。点 `Open delivered Item` 或转到收件钱包。 | 发出 Item `ITEM-00114`，可用 Product 和持有人交叉核对；沿用 H5 收据，参考受控 I22 的结果/管理层级。 |
| [P07 · 收件钱包](round-3-prototypes/P07-recipient-inventory.jpg) · `/so/mine/components` | Components 显示独立 Item、持有人、兼容版本与 Gear。OC Owner 从 `ITEM-00114` 点进 TINY Starfarer 的同一衣柜。 | 刷新后 ID 与回执一致；复用 R4/H5 钱包语义，新增来源与兼容入口的同屏展示为建议。 |
| [P07B · 320 px 长名称](round-3-prototypes/P07B-long-name-320.jpg) · `/so/item/ITEM-00114` | 完整折行显示同一 80 字符压力样例，独立 ID、Holder 与 Wardrobe 按钮保持可读。 | 标题与按钮都不超出 320 px；沿用 H5 钱包详情，标题折行为建议。 |
| [P07C · 选 Gear、Item 和 Teal](round-3-prototypes/P07C-gear-select-and-confirm.jpg) · `/so/wardrobe/SOUL-DEMO-TINY/ITEM-00114` | 同一衣柜选中 Gear，当前为 Base `ITEM-00104`。在钱包组件定位 `ITEM-00114`，选 `Teal signal` 与 `Original`，核对费用后点 `Replace component`。 | 确认后只替换 Gear，原 Base 仍归 OC Owner。沿用 R5/v1.4 的槽位、Item 和样式选择、确认动作，合并呈现为建议。 |
| [P08 · 实装结果](round-3-prototypes/P08-equipped-result.jpg) · `/so/wardrobe/SOUL-DEMO-TINY/ITEM-00114` | Gear 槽显示确认过的 Item、Teal 样式和真实合成立绘，可继续换样式或卸下。 | 重新进入仍是同一 Soul、Gear 和 Item，修订 3；沿用 R5/v1.4 装备板和本轮合成截图数据。 |
