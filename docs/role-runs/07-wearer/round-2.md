# 装备持有人 · 第二轮独立复验

## 2026-11-09 夜间补跑 · 原修复候选与集成构建

**重复占槽在第二格的钱包 Item 行被拦截：`Select Style` 已禁用。** 两个构建都没有打开款式弹窗、进入试穿或审核，也没有新增请求或修订。第一轮记录的同草稿移槽在这两个构建都不能照原步骤完成；实测需先保存卸下，再装进第二格。最终仍只有一个 Item 引用。

### 构建与会话

| 本地构建 | Git 提交 | 端口 | 实际 HTTP 响应的 SHA-256 |
| --- | --- | --- | --- |
| H5 v1.4.0 · 装备修复候选 | `d92cd1b0267db7e8e4d000b69c21810f387918a8` | `8907` | `app.js` `d38d0d0370ec5e7774ccb7a6d3564b070b3d8b0f85256e7e734894f263d3582e`；`theme.css` `dcb0c794f7a2e75bf2c77bc357582a846ab62a58a00a167e018fbca8e8924ea5` |
| H5 v1.4.0 · 后续集成基线 | `05c0cea16454531ff5a633e914e33830e9aaf287`（发布记录 `cc5cf99`） | `8908` | `app.js` `7fffc3ae87fc4492d6b918b9573d908a128b7a6d795853acf499ec94b69873ca`；`theme.css` `abd7f55eee5c826bb9deb99ea711d56691e7c78c75e1e81ef43573265f3245b3` |

两次实跑分别于 23:37:46 和 23:40:40（莫斯科时间）完成。分别从提交解包 `dist`，用本地 Python 静态服务直接提供原构建。每个构建使用新启动的 Chrome 156.0.8078.80 / Playwright；主流程和双格样例各用独立浏览器上下文，打开前无 Cookie 或站点存储，首次进入时无演示账本。以下状态和回执均来自本地 H5 演示账本。新截图默认取自集成构建。[第一轮四项待复验](round-1.md#第二轮待复验)

### 1. 钱包入口、替换和卸下：通过

以 `OC Owner` 操作 `SOUL-DEMO-TINY`（`MAKER-TINY · V1`）。从市场买入 `ITEM-GEAR-C`，再由 `Maker Creator` 发布 `Wearer Test Scope` 并发行 `ITEM-00105` 给 `OC Owner`。从 `My Souls → Components` 分别打开两件 Item，再进衣柜。

| 操作 | 浏览器实测 |
| --- | --- |
| 穿戴 `ITEM-GEAR-C` | 试穿和钱包审核期间保留 `Archive Visor A`、修订 1。确认 `REQ-00106` 并刷新，Gear 为 `ITEM-GEAR-C`、`Equipped here`，修订 2。 |
| 换成 `ITEM-00105` | 试穿及审批前仍为旧 Item、修订 2；确认 `REQ-00107` 后刷新，修订 3。新件显示 `Equipped here`，旧件显示 `In wallet`。[替换审核](round-2-replay/r2-replay-01-wallet-replacement-review.jpg) · [刷新读回](round-2-replay/r2-replay-02-replaced-and-reloaded.jpg) |
| 卸下 `ITEM-00105` | `Unequip Gear` 在衣柜当页直接保存，`Query last equipment receipt` 可读到成功回执 `REQ-00108`。刷新后修订 4、`Current · Empty`；两件原 ID 都为 `In wallet`，持有人均为 `OC Owner`。[刷新读回](round-2-replay/r2-replay-03-unequipped-and-reloaded.jpg) |

### 2. 同一 Item 重复占槽：拦截通过；移槽分两次保存

按第一轮的双格样例，只预置 Gear 容量、第二个同版 Soul 和 `ITEM-GEAR-C` 的初始持有状态。后续都通过页面操作，按同一 Item ID 核对。

1. 在 `Gear · 1` 试穿并确认 `ITEM-GEAR-C`（本隔离会话的 `REQ-00101`），修订 2。切到 `Gear · 2`，该 Item 显示 `Equipped in another slot`。此时 **`Select Style` 已禁用**。尝试点击后，没有弹窗、试穿、审核或新增请求，完整账本与点击前一致。第一格只试穿 Maker 样式再切到第二格时，也仍按第一格的已确认占用拦截。
2. 取消试穿，点 `Unequip Gear · 1`，当页保存 `REQ-00102`（修订 3）。此时 Item 在第二格显示 `In wallet`，才能打开选款。选好后点 `Equip component`，当页保存 `REQ-00103`（修订 4）。刷新：第一格为空，第二格为 `ITEM-GEAR-C`，装备账本只有 `gear@2 → ITEM-GEAR-C` 一个引用。[移槽后刷新](round-2-replay/r2-replay-05-duplicate-moved-after-release.jpg)
3. 到 `SOUL-AUDIT-OTHER` 选第一格，同一 Item 显示 `Equipped on another Soul`，`Select Style` 同样禁用。[另一 Soul 的拦截](round-2-replay/r2-replay-06-other-soul-blocked.jpg)

![集成构建：第一格占用原 Item，第二格的 Select Style 已禁用](round-2-replay/r2-replay-04-duplicate-blocked-at-selection.jpg)

[装备修复候选的同一步新截图](round-2-replay/d92cd1b-duplicate-blocked-at-selection.png)

### 3. Item 和 Soul 的挂牌与撤单：通过

| 操作 | 浏览器实测 |
| --- | --- |
| 重装 `ITEM-GEAR-C`（`REQ-00109`），在 Item 详情走 `Review unequip and list` | 报价指向 Starfarer 的 Gear 和同一 Item，审批前仍占槽。确认 `REQ-00110` 后 Gear 空、Body 仍为 A、修订 6；Item 仍归 `OC Owner`，显示 `Listed` 且禁用选款。撤单 `REQ-00111` 后仍是空槽、修订仍为 6，Item 回到 `In wallet` 并恢复选款。[卸下并挂牌报价](round-2-replay/r2-replay-07a-item-listing-quote.jpg) · [挂牌禁用](round-2-replay/r2-replay-07-listed-item.jpg) · [撤单后恢复](round-2-replay/r2-replay-07b-item-delisted.jpg) |
| 重装该 Item（`REQ-00112`），挂牌 Starfarer | 集成构建从 `Owned → Sell` 打开报价，原修复候选从详情点 `List Soul`。报价列修订 7、`body · a` 和 `gear · ITEM-GEAR-C`；确认前仍占槽。确认 `REQ-00113` 后两个槽清空，修订 8；原封面、固定层及绑定 V1 保留，Item 回到钱包。[Soul 挂牌报价](round-2-replay/r2-replay-08-soul-listing-quote.jpg) |
| 挂牌期间打开衣柜，再撤单 | 钱包 Item 的 `Select Style` 禁用；从 Item 详情不能进入该 Soul 的衣柜。Maker 的 `Phantom Scope B` 仍能试穿，`Equip selected` 和 `Review & apply look` 都禁用。刷新仍是空槽、修订 8。集成构建从 `Owned → Manage listing` 撤单（`REQ-00114`）后，Gear 仍为空、修订仍为 8，Item 恢复选款。[预览可见、提交禁用](round-2-replay/r2-replay-09-listed-soul-blocked.jpg) · [撤单后恢复](round-2-replay/r2-replay-09a-soul-delisted.jpg) |

### 4. 窄屏与挂牌 Wayfinder：通过

- **390 × 844**：从钱包 `ITEM-00105` 进入 Starfarer 衣柜，能滚动到审核提交按钮并确认，得到 `Apply equipment · Success`（`REQ-00115`）。[窄屏审核](round-2-replay/r2-replay-10-mobile-review.jpg) · [成功回执](round-2-replay/r2-replay-11-mobile-receipt.jpg)
- **320 × 844**：从同一 Item 重进衣柜并刷新，Gear 仍为 `ITEM-00105`、`Equipped here`，修订 9。可打开款式弹窗再取消。两种宽度下检查到的衣柜、回执和选款弹窗都没有横向溢出。[320 px 选款](round-2-replay/r2-replay-12-mobile-320-style.jpg)
- **挂牌 Wayfinder**：以 `Maker Creator` 从 `Wardrobe` 页签点 `Amber signal → Remove overlay`，画布先变为 Amber，再显示 `Try-on · No overlay`。刷新恢复默认 `Teal signal`，练习槽为空；挂牌价仍为 12 demo USDC，装备为空、修订 1。前后演示账本一致，没有新增装备请求。[Amber 试穿](round-2-replay/r2-replay-13-wayfinder-amber.jpg) · [移除叠层](round-2-replay/r2-replay-14-wayfinder-no-overlay.jpg) · [刷新恢复](round-2-replay/r2-replay-15-wayfinder-reload.jpg)


## 最终候选复验 · d92cd1b

2026-11-09 18:38（莫斯科时间），用全新的 Chrome 156.0.8078.80 本地会话重跑 **v1.4.0** 最终候选 `d92cd1b0267db7e8e4d000b69c21810f387918a8`。Python 静态服务在 `127.0.0.1:8777` 提供该提交解包出的 `dist`。实际 HTTP 响应与提交中的文件指纹一致。[最终候选的本地衣柜](http://127.0.0.1:8777/#/so/wardrobe/SOUL-DEMO-TINY)

| 文件 | SHA-256 |
| --- | --- |
| `app.js` | `d38d0d0370ec5e7774ccb7a6d3564b070b3d8b0f85256e7e734894f263d3582e` |
| `theme.css` | `dcb0c794f7a2e75bf2c77bc357582a846ab62a58a00a167e018fbca8e8924ea5` |

- **钱包替换和卸下。** 以 `OC Owner` 从两件 Item 的详情分别进入 Gear。确认 `REQ-00107` 后刷新，修订 3，`ITEM-GEAR-C` 显示 `In wallet`，`ITEM-00105` 显示 `Equipped here`。点 `Unequip Gear` 在原页直接确认 `REQ-00108`，刷新读回修订 4、`Current · Empty` 和两件 Item 的 `In wallet` 状态。[最终候选的替换读回](r2-final-02-replaced-and-reloaded.png)
- **同一 Item 占用。** 在另一个新会话按双格样例预置初始数据。装备第一格后切到第二格，钱包行显示 `Equipped in another slot`，在 `Select Style` 处即禁用，点击尝试未打开弹窗或产生请求。在第一格试穿 Maker 样式期间也按已确认占用拦截。先保存卸下，再保存装入第二格，刷新只剩 `gear@2 → ITEM-GEAR-C`（修订 4）。第二个 Soul 显示 `Equipped on another Soul` 并禁用选款。
- **窄屏。** 390 × 844 从钱包入口确认并取得 `REQ-00115`；320 × 844 刷新后 Gear 仍为 `ITEM-00105`（修订 9），可打开并取消选款。衣柜、回执和 320 px 弹窗均无横向溢出。[最终候选的 390 px 回执](r2-final-11-mobile-receipt.png)
- **挂牌和练习。** 同批次重跑了 Item 与 Soul 的挂牌和撤单，提交限制及撤单后选款恢复均通过。挂牌 Wayfinder 切换叠层及练习穿戴后，刷新回到 Teal，演示账本一致。

![最终候选在第二格禁用同一 Item 的款式选择](r2-final-04-duplicate-blocked-at-selection.png)

## 前一构建的完整步骤与截图

2026-11-09 18:34（莫斯科时间），复验总任务提交最终候选前的本地 **v1.4.0** 构建（页脚显示 `v1.4`）。测试使用总任务工作树 18:33:16 生成的 `dist` 快照，由 Python 静态服务提供于 `127.0.0.1:8767`。复制时总任务的 Git HEAD 为 `4709aaa`，修复已包含在本地构建产物中。下列指纹取自实际 HTTP 响应。

| 文件 | SHA-256 |
| --- | --- |
| `app.js` | `c80b14ec627db6662b423008688c779cd2864e15fdc5edf80f790f81c072d756` |
| `theme.css` | `dcb0c794f7a2e75bf2c77bc357582a846ab62a58a00a167e018fbca8e8924ea5` |

使用 Chrome 156.0.8078.80 / Playwright 的全新本地会话，首次访问核对演示账本为空。主流程以 `OC Owner` 操作 `SOUL-DEMO-TINY`（`MAKER-TINY · V1`）。双格样例使用另一个新会话，按第一轮的样例说明，只预置 Gear 容量、同一 Item 的初始持有状态及第二个 Soul。所有交易与截图均取自本地。[第一轮记录](round-1.md) · [本地 Starfarer 衣柜](http://127.0.0.1:8767/#/so/wardrobe/SOUL-DEMO-TINY)

## 1. 从钱包穿戴、替换和卸下

从市场购得 `ITEM-GEAR-C`（`REQ-00101`）。用 `Maker Creator` 将 Gear 的 `Phantom Scope B` 发布为 `Wearer Test Scope`（`PRODUCT-00103`），再发行 `ITEM-00105` 给 `OC Owner`（`REQ-00104`）。切回持有人。

1. 从 `My Souls → Components → ITEM-GEAR-C → TINY Starfarer · Wardrobe` 进入，Gear 已选中。在该 Item 行用 `Select Style → Expedition Gear C → Original → Try component`。试穿和进入钱包审核期间仍为 `Archive Visor A`、修订 1。按 `Review & apply look → Review equipment request → Approve and continue`，刷新后 Gear 为 `ITEM-GEAR-C`、`Equipped here`，修订 2（`REQ-00106`）。
2. 从钱包的 `ITEM-00105` 详情进入同一衣柜，以 `Default / Original` 试穿并按同一确认链提交。确认前仍引用旧 Item。确认并刷新后，`ITEM-00105` 显示 `Equipped here`，`ITEM-GEAR-C` 显示 `In wallet`，修订 3（`REQ-00107`）。[替换审核](r2-01-wallet-replacement-review.png)
3. 再从 `ITEM-00105` 进入，点 Gear 的 `Unequip Gear`。v1.4.0 在原页直接确认，出现 `Equipment updated.`，通过 `Query last equipment receipt` 可查成功回执 `REQ-00108`。刷新后修订 4，Gear 显示 `Current · Empty`，两件 Item 仍属 `OC Owner`，均显示 `In wallet`。[卸下后刷新](r2-03-unequipped-and-reloaded.png)

![修订 3，替换后刷新读回两个 Item 的状态](r2-02-replaced-and-reloaded.png)

## 2. 同一 Item 重复占槽

**拦截发生在第二格的 `Select Style`。** v1.3.1 要进入审核才拦截。v1.4.0 切到第二格时，钱包行已显示 `Equipped in another slot`，款式按钮处于禁用状态。

1. 在双格样例中把 `ITEM-GEAR-C` 穿到 `Gear · 1` 并审核确认（该会话的 `REQ-00101`），第一格显示 `Equipped here`，修订 2。切到 `Gear · 2` 后尝试点同一 Item 的 `Select Style`，按钮保持禁用，款式弹窗、试穿和审核都未打开，账本与尝试前逐字段一致。
2. 在第一格试穿 Maker 的 `Phantom Scope B` 再切到第二格，按钮仍然禁用。占用判断取自已确认的装备。
3. **第一轮的同草稿移槽在本版变成两次保存。** 取消试穿，点 `Unequip Gear · 1` 后第一格立即清空并产生已确认的 `REQ-00102`（修订 3）。此时第二格的 Item 行变为 `In wallet`，可以选款。点 `Equip component` 直接确认（`REQ-00103`，修订 4）。刷新后第一格为空，第二格持有该 Item，唯一引用为 `gear@2 → ITEM-GEAR-C`。[移槽后刷新](r2-05-duplicate-moved-after-release.png)
4. 打开 `#/so/wardrobe/SOUL-AUDIT-OTHER`，选第一格。同件 Item 标记为 `Equipped on another Soul`，`Select Style` 禁用。[另一 Soul 的拦截](r2-06-other-soul-blocked.png)

![第二格在选款前即拦截，第一格仍保留原 Item](r2-04-duplicate-blocked-at-selection.png)

## 3. Item 挂牌、Soul 挂牌和撤单

| 操作 | 实测 |
| --- | --- |
| 重装 `ITEM-GEAR-C`（`REQ-00109`），到 Item 详情走 `Review unequip and list → Continue to wallet review → Approve and continue` | 报价指向同一 Item 和 Gear，确认前仍占槽。确认 `REQ-00110` 后 Gear 为空、Body 仍为 A，修订 6。Item 仍属持有人，标记 `Listed`，`Select Style` 禁用。[挂牌 Item](r2-07-listed-item.png) |
| 在 Item 详情撤单并确认 `REQ-00111` | Gear 保持空槽及修订 6。Item 显示 `In wallet`，恢复选款 |
| 重装 Item（`REQ-00112`），到 Starfarer 详情点 `List Soul` | 报价展示修订 7 及移除项 `body · a, gear · ITEM-GEAR-C`。确认 `REQ-00113` 后 Body、Gear 清空，修订 8。原封面、固定层和绑定 V1 保留，Item 回到钱包。[Soul 挂牌审核](r2-08-soul-listing-quote.png) |
| 挂牌期间回衣柜选 Gear，再到 Item 详情检查入口 | 钱包 Item 的 `Select Style` 禁用，Item 详情隐藏该 Soul 的衣柜入口。可预览 Maker 样式，`Equip selected` 与 `Review & apply look` 都禁用，预览时显示 `Wardrobe actions require an unlisted compatible Soul.`。状态提示可在 Soul 详情的 Wardrobe 页签读到 `Listed · equipment read-only`。刷新保留空槽及修订 8 |
| 到 Starfarer 详情撤单并确认 `REQ-00114` | Gear 保持空槽，修订仍为 8，钱包 Item 恢复选款 |

![挂牌 Soul 的 Maker 试穿与两个禁用的提交按钮](r2-09-listed-soul-blocked.png)

## 4. 窄屏回执和 Wayfinder 练习

- **390 × 844。** 从钱包 `ITEM-00105` 的详情进入衣柜，试穿并打开逐步审核。弹窗可纵向滚到 `Review equipment request`，确认后出现 `Apply equipment · Success`（`REQ-00115`），衣柜和回执均无横向溢出。[390 px 审核](r2-10-mobile-review.png) · [390 px 成功回执](r2-11-mobile-receipt.png)
- **320 × 844。** 重新从钱包打开同一 Item 的衣柜并刷新，Gear 仍引用 `ITEM-00105`，显示 `Equipped here`、修订 9。可打开款式选择并取消。衣柜与款式弹窗均无横向溢出。[320 px 款式弹窗](r2-12-mobile-320-style.png)
- **挂牌 Wayfinder。** 切到 `Maker Creator`，打开详情的 Wardrobe 页签，在 `Equipment practice` 中点 `Amber signal → Remove overlay`。画布先出现 Amber，再显示 `Try-on · No overlay`。刷新回到 Teal 预览，练习槽仍为空。另点 `Equip → Replace → Unequip`，刷新后同样恢复默认。两次练习前后账本一致，Wayfinder 仍挂牌 12 demo USDC，装备为空、修订 1，未产生请求。[本地 Wayfinder 练习](http://127.0.0.1:8767/#/so/soul/SOUL-WAYFINDER/wardrobe)

![挂牌 Wayfinder 的 Amber 练习与练习库存](r2-13-wayfinder-amber.png)
