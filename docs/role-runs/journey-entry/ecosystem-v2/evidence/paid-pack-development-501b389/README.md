# 付费 Pack 购买门禁与购后衣柜 · 开发预检

2026-11-17 08:36（莫斯科时间）。在独立目录对集成分支 `d7345b14c284c4ea52817295fcef3f0bc0eea854` 的在改源码取样并构建。差异 SHA-256 为 `2f6da2423715c869752955f0b19f6c03130596ce83cd91acda815b069413245b`，HTTP app.js SHA-256 为 `501b3891f381f45264e9d405d0291fb75505d683bf108721557759b9332ae0d5`。本次仅记录开发预检，第一轮和第二轮签收仍需新冻结制品。

- 390px 干净 Chrome 中，Market Buyer 的无兼容 Soul 和错误持有人深链均未出现购买按钮，也未新增请求或扣款。 [拒绝画面](01-pack-wrong-wallet.png)
- 用同一钱包在 Player 分别生成 `SOUL-00102` 与 `SOUL-00104`，两次 Complete 都不包含付费 Pack。为 `SOUL-00102` 首次审核时取消，恢复原 `REQ-00105`，仅支付 4.00 demo USDC。余额从 99.80 到 95.80，唯一 Pass 为 `PASS-00106`。另一只兼容 Soul 保持未购。 [购买回执](02-pack-purchase-receipt.png) · [同钱包另一只 Soul](03-pack-other-soul.png)
- 购后页面可点击 **Open Soul wardrobe**，在原 Soul 实际选用 Pack 样式，刷新后仍可读回。之前独立预检错误地以链接定位实际按钮，造成超时。改为点击按钮后已核对路由和保存结果。切换到 OC Owner 后，原买家的目标深链被挡。 [购后实装](04-pack-used-after-refresh.png) · [结构化读回](results.json)

可用 `replay-paid-pack-access.mjs` 复跑。先用 `verify-dlc-freeze.py` 得到独立回环和 app 指纹，再设置 `PACK_QA_ORIGIN`、`PACK_QA_APP_SHA`、`PACK_QA_OUTPUT`、`PACK_QA_COMMIT`、`PACK_QA_SCOPE` 与 `PLAYWRIGHT_MODULE`。脚本会拒绝 HTTP 指纹不符的构建。

这次预检覆盖 R04、J06、C04、U04、U06 的购买部分。交割、历史撤销、错版样例、正式首轮及冻结二轮沿用独立执行单的各项门槛。
