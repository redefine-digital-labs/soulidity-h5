# 03｜Maker 创作、发布与控制权

产品经理重启后的付费 Pack 交接见 [新规则、精确 V1/V2 对象和 C02 实跑](pack-restart.md)。原型从 [A07.06](prototype/index.html#A07.06) 进入本轮新步骤。

2026-11-17（莫斯科时间）。从 [11 月 9 日第二轮](../round-2.md) 和 [逐屏对照](../round-3.md) 接续。本次交付 [逐步浏览原型](prototype/index.html#A01.01)、[Drive 行与子情境](coverage.md) 和 [集成、验收交接](handoff.md)。从本地打开原型即可选情境、切换步骤或跨角色接续。图库使用 Maker Studio、Player、衣柜和原版画面。

集成随后交付新全站冻结 `7ff6408`。03 重新解包，复验 Maker 主线、C02 双向和其余四项优先交接，详见 [新冻结专项实跑](frozen-replay.md)。下表保留第一轮基线。

| 环境和源版本 | 实测 | 证据 |
| --- | --- | --- |
| 角色候选 H5 `ffcd748dfe6721bc7f5cddc31fbca86c6624b7b5`，Git 中的 `dist`，`127.0.0.1:8873` | Chrome 157 各从空配置跑 1440×1000 和 390×844，另外在 320×760 抽查预检。走完发布、两版购权/生成 Soul、旧 V1 换装刷新、下架/恢复和模拟提现。桌面加跑两版同名 Pack/Item。19 项模型测试通过。 | [桌面、手机](evidence/h5-readback.json) · [C02](evidence/c02-readback.json) · [320 预检](screens/390-preflight-320.jpg) · [模型测试](evidence/h5-model-tests.tap) |
| 以前的全站冻结 `05c0cea16454531ff5a633e914e33830e9aaf287`，只读归档，`127.0.0.1:8963` | 本轮重新从角色目录进 Maker。OC Owner 从公开 Release 选择器打开发布的 V2，付费并完成 V2 Soul。其钱包访问作者回执时出现切钱包门槛。五项 HTTP 指纹匹配归档。 | [目录读回](evidence/directory-readback-05c0cea.json) · [公开版本选择](screens/public-release.jpg) |
| 原版 v8 `65b4218012b54c37966a5ad88e803a9d66185ff4`，本地桥接与 IndexedDB | 实际 Wayfinder 和 Teal 两个 PNG、默认配方及一条 REQUIRE 规则跨两个独立 Chrome 环境经原产品桥接导出、导入，再关页面重开。工程、许可、默认配方和 PNG 一致，损坏 ZIP、重复 ID 和用旧 revision 替换分别被拒绝。71 项原版本地测试通过，含 Chromium 持久化。 | [ZIP 读回](evidence/zip-readback.json) · [原版测试](evidence/v8-tests.tap) · [原版界面](screens/original-recovery.jpg) |

Maker Creator 创建 `MAKER-00101`，800×800 固定 Archive base，V1 两个 Signal 槽、默认 Teal，V2 一个槽、默认 Amber。负 Access 和负 Complete 各触发一项预检且无发布请求。V1 发布 `REQ-00102` 先批准 0.04，取消、刷新续办同一请求，再模拟签名结果未知。从原请求查询得到 V1、2/2 回执，合计 0.10 demo USDC。作者开始 V1 后只下载 PNG 与配方。OC Owner 分别付 2 和 3 买两个版本的访问，再以各 0.5 的 Maker Complete 费用生成 `SOUL-00105` 和 `SOUL-00109`。V2 回执 `REQ-00106` 直达 /v2。创作过程中切到 OC Owner 只读已发布的简介。 [取消](screens/1440-publish-cancel.jpg) · [查原签名](screens/1440-publish-unknown.jpg) · [V2](screens/1440-receipt-v2.jpg) · [V2 成品](screens/1440-complete-v2.jpg)

从 **My Souls → Owned → Manage → Wardrobe** 进入同一旧 Soul，卡外为 **Manage** 和 **Sell**。**Soul and source details → Source Maker** 直达 /v1。第二槽换 Amber offset，批准 `REQ-00110` 后整页刷新，读回 `part-2@2 / style-1`，修订 1→2。首槽、固定层、`OC-00105`、`STATE-00105`、原封面和 V1 定义保持。随后整 Maker **Unlist**，V1 Player 一度不可用，但旧衣柜仍读到 Amber。**Relist** 后重新打开 V1 无需重新购权。Maker Creator 在 Activity 读到两版合计 6 demo USDC，`REQ-00111` 提取后累计已提 6。 [来源](screens/1440-old-source-v1.jpg) · [手机实装](screens/390-old-slot-reload.jpg) · [下架](screens/1440-unlisted-player.jpg) · [提现](screens/1440-withdraw.jpg)

C02 桌面分支在同一 `MAKER-00101` 的 Pack Studio 为 V1 和 V2 发布同名 Pack，OC Owner 分别购买。Market Buyer 用 Item Studio 建两个版本的同名 Product，并向 OC Owner 发行实例。旧 `SOUL-00105` 的选择器只列 V1，`REQ-00128` 附加 `PACK-00113`，`REQ-00129` 实装 Signal flare，刷新读回。V2 `ITEM-00127` 显示 **Different Maker or release**，Select Style 禁用。改装 V1 `ITEM-00119` 后再次刷新，第二槽读回该实例，修订到 5，V1 Pack 仍附加，错版 Item 仍由 OC Owner 持有。到新 V2 的 SOUL-00109 反向核对，列表只允许 PACK-00121，附加后穿戴 ITEM-00127 并刷新。V1 Item 被挡，旧 Soul 的 revision 5 读回一致。 [Pack 选择](screens/1440-c02-v1-pack.jpg) · [Pack 实装](screens/1440-c02-pack-equipped.jpg) · [错版 Item](screens/1440-c02-item-version.jpg) · [旧 Soul 实例刷新](screens/1440-c02-item-reload.jpg) · [新 Soul 反向读回](screens/1440-c02-v2-after-reload.jpg)

## 缺口和边界

- Manage 的 **Open in Player** 在作者先保留 V1 后走无版本路由，恢复 V1。V2 回执仍准确。旧设计的 **Create V2 draft** 本版缺席，实跑由 **History → Published V1 → Restore as draft** 进入。 [管理落点](screens/1440-manage-unpinned.jpg) · [原目标画面](../round-3-prototypes/01a-v1-published-v2-draft.jpg)
- 以前的复验截图记录了选默认样式时同 Item 的两款同时标 **Equipped**。本轮测试非默认款。候选的样式标签仍以未存 Style key 作为匹配多个款式的条件。 [已有缺陷截图](../round-2-screens/8763-081a373/mobile/default-style-labels-after-reload.jpg)
- 本轮文件导出在已发布 V1 Player 执行。纯草稿输出、ZIP 的原版整套 UI、按 Release 归档、双钱包控制交割及真实收入仍须目标 Runtime 复验。 [接续条件](handoff.md)

## 复跑

在角色工作树以 `git archive ffcd748 dist` 解包到临时目录，用 8873 提供 `dist`，链接仓库的 `node_modules`。复制 [专项脚本](replay-h5.mjs) 到临时目录后运行 `node replay-h5.mjs 1440 390`。脚本检查实际脚本指纹，使用 UI 操作，持久账本用于只读断言。可设 `MAKER_EVIDENCE` 选择证据目录。

05c0cea 复跑用同提交的源码和原冻结目录，执行 `PREVIEW_URL=http://127.0.0.1:8963/ node qa/journey-integrated.mjs 03-maker`。原版 ZIP 专项从 `createCharacterMakerV8Starter` 和实际两张 PNG、两槽配方及 REQUIRE 规则开始，经 `createBundle → exportProjectZip → importProjectZip` 开第二个上下文。关闭导入页、打开同环境新页，比较草稿和素材全量读回。复验 `replaceDraftFromProjectZip` 的当前和过期 revision。71 项日志含原版项目 ZIP、draft store、Chrome 持久化、lifecycle、market、revenue-read 六组测试。
