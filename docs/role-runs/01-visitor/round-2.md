# 访客旅程 · 第二轮

2026-11-09。Soulidity H5 v1.4.0 候选（页脚显示 v1.4），源提交 `d92cd1b0267db7e8e4d000b69c21810f387918a8`。实际提供给浏览器的 `app.js` SHA-256 为 `d38d0d0370ec5e7774ccb7a6d3564b070b3d8b0f85256e7e734894f263d3582e`。用两个全新的本地 Chrome 156.0.8078.80 浏览器上下文分别验证试穿和请求，截图视口为 1440 × 1024。

从原访客工作树运行 `python3 -m http.server 8771 --bind 127.0.0.1 --directory outputs/round-2-v1.4.0/dist`，直达 Wayfinder Wardrobe。所有动作均在本地候选构建的模拟界面中完成。 [本地入口](http://127.0.0.1:8771/#/so/soul/SOUL-WAYFINDER/wardrobe)

| 验收点 | 复现与实测 | 截图 |
| --- | --- | --- |
| 全新浏览器首次打开及直接刷新均未连接 | **未通过。** 在空白会话直达 Wardrobe，未点钱包即显示 `Maker Creator`、`Change price` 和 `Delist`。直接刷新仍显示相同状态，两次截图字节一致。总任务提供的候选以 Maker Creator 启动，须手动断开才能进入访客视角。 | [首开及刷新状态](round-2-01-cold-default.png) |
| 断开后可试穿，刷新仍是访客 | **通过。** 页头 `Maker Creator` → `Disconnect`。在 `Equipment practice` 中选 `Amber signal` → `Equip`，槽位显示 Amber。选 `Teal signal` → `Replace`，槽位显示 Teal。点 `Unequip` 后槽位清空；另验 `Remove overlay`。青色、琥珀色及无叠层的画布各不相同，原封面来源相同。再次选 Amber 后刷新，页头仍为 `Connect demo wallet`，槽位回到 `Empty`，试穿画布回到默认 Teal。 | [Amber 练习](round-2-02-amber-practice.png) · [断开后刷新](round-2-03-disconnected-after-refresh.png) |
| 访客试穿不写账本 | **通过。** 对比断开后、试穿后、刷新后及关闭购买的钱包弹窗后的 `localStorage['ac-so-journey-v1']`，序列化内容逐字节一致，SHA-256 为 `6b117d3aabea1683e272128a5668934dcaf34fe722d14971a27ab21916d51d2b`。IndexedDB 前后均无库。 | |
| 断开或切换其他钱包后无法继续或查看待审购买 | **通过。** 另开空白会话，打开 `#/so/soul/SOUL-WAYFINDER`，选 `Market Buyer` → `Buy Soul` → `Prepare purchase request`，停在 `REQ-00101` 的待审页。点 `Disconnect`，再依次切到 `OC Owner`、`Maker Creator`、`NFT Holder`。每种状态下，Wayfinder 详情均没有 `Resume market request`，Saved requests 均不列出该请求。留在原页切换和重新直达 `#/request/REQ-00101` 都只提示 `Switch to the preparing demo wallet to continue.`，正文不显示请求标识、准备钱包、费用、余额、阶段、收据或签名控件。断开状态的普通 `Buy Soul` 只打开钱包选择。 | [断开直达](round-2-04-disconnected-request.png) · [OC Owner 直达](round-2-05-other-wallet-request.png) |
| 切回 Market Buyer 恢复同一笔零确认请求 | **通过。** 在受限页切回 `Market Buyer`，从 `Saved requests` 打开 `REQ-00101`。再从 Wayfinder 的 `Resume market request` 打开，两个入口都回到同一路径。界面显示 `0 of 1 confirmed`，账本中原请求仍为 `review`，签名和收据均为空。准备请求前后 Soul、余额和活动记录一致，恢复后完整账本与最初准备请求时一致。 | [原买家恢复](round-2-06-market-buyer-restored.png) |

浏览器没有页面或控制台错误，也没有发起外部请求。待复验项是全新会话的初始钱包状态。候选改为默认未连接后，用空白浏览器直达并刷新同一链接，检查页头为 `Connect demo wallet`、交易入口为 `Buy Soul`，再切换试穿并比较操作前后的账本。


## 总任务集成版补验 · `05c0cea`

2026-11-09。上面的 `d92cd1b` 记录与截图保留。本次在原访客工作树复验总任务已发布的冻结版 `05c0cea16454531ff5a633e914e33830e9aaf287`（`codex/journey-prototype-h5`；发布记录 `cc5cf99`）。**首开未连接仍未通过；断开后的试穿与请求隔离通过。** 共用改动已进入集成版，默认未连接这一项仍未修复。

- 从相邻 `site-coordination/outputs/h5-18-owned-trade-05c0cea/soulidity-h5-05c0cea.tar.gz` 解包到独立目录，通过本机 `127.0.0.1:8781` 提供静态文件。归档 SHA-256 为 `b88458f09be2d331278cecaecd66d6a3b997cb26259f5569c9baf8d2ecdc1856`；实际 HTTP 返回的 `app.js` SHA-256 为 `7fffc3ae87fc4492d6b918b9573d908a128b7a6d795853acf499ec94b69873ca`，两者均与冻结清单一致。
- Chrome `156.0.8078.80`，1440 × 1024。普通入口首开、Wayfinder 直链及试穿、购买请求分别使用三个新上下文，初始无 Cookie、无站点存储。首开与直接刷新均未传角色目录的 `?journey=` 参数，未预置钱包。所有动作均在本机 H5 模拟界面完成。

| 验收点 | 复现与实测 | 截图 |
| --- | --- | --- |
| **未通过 · 首开和刷新都未连接** | 空白上下文打开根入口 `/`，首开与刷新均显示 **Maker Creator**。另开空白上下文直达 `/#/so/soul/SOUL-WAYFINDER/wardrobe`，两次均显示 **Maker Creator**，且有 **Change price** 和 **Delist**，没有 **Buy Soul**。此时本地还没有账本键。源提交的 `src/model.js` 初始状态仍为 `role: 'creator', connected: true`。 | [空白会话首开](round-2-05c0cea-screens/01-cold-open.jpg) · [直接刷新](round-2-05c0cea-screens/02-cold-reload.jpg) |
| **通过 · 断开后仍可试穿，账本不变** | 页头 **Maker Creator → Disconnect**。在 Wayfinder 的 **Equipment practice** 选 **Amber signal → Equip**，槽位和画布变为 Amber；选 **Teal signal → Replace** 还原 Teal，再 **Unequip** 清空。刷新后仍为 **Connect demo wallet**，槽位为空、画布回到默认 Teal。未连接时 **Buy Soul** 仅打开钱包选择，Esc 可关闭。以断开后为基准，试穿、替换、卸下、刷新及关闭钱包弹窗后，`localStorage['ac-so-journey-v1']` 均逐字节一致，SHA-256 为 `723361f0b7c13daaefa0184803d62d17954190378fb4e425f6b953cec4561e48`；IndexedDB 前后均无库。 | [Amber 试穿](round-2-05c0cea-screens/03-visitor-amber.jpg) · [断开后刷新](round-2-05c0cea-screens/04-visitor-reload.jpg) |
| **通过 · 断开和切换钱包后隐藏请求明细** | 在另一个空白上下文打开 `/#/so/soul/SOUL-WAYFINDER`，选 **Market Buyer → Buy Soul → Prepare purchase request**，生成 12.00 demo USDC 的 `REQ-00101`，停在审核页。断开后，再依次切到 **OC Owner**、**Maker Creator**、**NFT Holder**。四种状态下，在原请求页切换、刷新及重新直达 `/#/request/REQ-00101` 均只见通用切钱包提示。正文不显示请求编号、准备钱包、目标、金额、余额、阶段、回执和签名控件；**Saved requests** 不列该请求，Wayfinder 没有 **Resume market request**。 | [准备请求](round-2-05c0cea-screens/05-request-prepared.jpg) · [断开后的原直链](round-2-05c0cea-screens/06-request-disconnected.jpg) · [OC Owner 的同一直链](round-2-05c0cea-screens/07-request-other-wallet.jpg) · [其他钱包的请求列表](round-2-05c0cea-screens/08-other-wallet-saved-list.jpg) |
| **通过 · 切回买家恢复同一笔零确认请求** | 在受限页切回 **Market Buyer**，原请求立即可见。通过 **Saved requests**、Wayfinder 的 **Resume market request** 和刷新，均回到同一 `REQ-00101`，显示 **0 of 1 confirmed**，阶段 **Pending**。账本仍只有这笔 `review` 请求，没有签名、收据或交付；买家余额仍为 100.00 demo USDC，Wayfinder 仍由 Maker Creator 持有。切回后完整账本与最初准备请求时逐字节一致。 | [切回买家后的原请求](round-2-05c0cea-screens/09-request-restored.jpg) |

未记录浏览器页面或控制台错误，也没有外部 HTTP 请求。请求隔离结论限于 H5 界面，模拟账本存在同源浏览器存储中。**复验仍待关闭的唯一一项：** 在总任务改为默认未连接后，用空白上下文重跑普通入口和 Wayfinder 直链，首开与刷新都应显示 **Connect demo wallet**，且 Wayfinder 只显示访客的购买入口，不显示改价或撤单。
