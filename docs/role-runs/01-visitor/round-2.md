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
