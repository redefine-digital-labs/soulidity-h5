# 05 · 第三方发行到同一 Soul 衣柜 · 2026-11-17

从角色 05 的 H5 起点，在 Chrome `157.0.8103.79` 的空白浏览器会话完成第三方发行、收件、适配和实际穿戴。最初在工作副本诊断，集成冻结后在 `fa692e8` 重新实跑。下文取自冻结版。Market Buyer 与 OC Owner 共用该次演示账本。390 × 844 核对发行、收件和转入确认，1440 × 970 核对已穿戴、卸下和取回。[新规则原型 I08.09](prototype.html#I08.09/1) · [浏览器记录](screens/nov17-wardrobe-handoff/results.json)

| 对象 | 同账本读回 |
| --- | --- |
| 来源和装备部位 | `MAKER-TINY · V1`、`gear`，800 × 800 `signal-amber.png` |
| 定义与发行者 | `PRODUCT-00102`，Market Buyer，发布 `REQ-00101`，发行 `REQ-00103` |
| 实例与收件人 | `ITEM-00104`，OC Owner，Product 的发行数从 0 增至 1 |
| 目标 | 未挂牌的 TINY Starfarer，`SOUL-DEMO-TINY`，仍绑定 `MAKER-TINY · V1` |
| 构建 | 集成提交 `fa692e894aa3e8ac562912f68478d678920de0a7`，入口为 `127.0.0.1:8933/journeys/index.html#05-item-author`。实际归档 SHA-256 为 `f3c874086a654c85add32692402f0603e16638cb7681260b6c750a99bcdc452c`，HTTP app.js 为 `d46ba3e3a9fda10750becf9acf6043ffb57df8dab7919bfe00f0cfd2fabb23e0`。六项 HTTP 指纹与构建一致。[集成冻结](screens/nov17-wardrobe-handoff/integration-freeze.json) · [复跑清单](screens/nov17-wardrobe-handoff/manifest.json) |

| 操作 | 实测结果 |
| --- | --- |
| 选择第三方装备，发布并签发 | 从角色目录打开 Item Studio。Market Buyer 选 V1 Gear，上传对齐 PNG，确认存储和发布定义。Product 处于 Active，发行前为 0。发行弹窗和签名页均核对 Product、Release、Part、收件钱包。确认 0.04 demo USDC 后，回执列出 `ITEM-00104` 和 `Issued to OC Owner`。[角色入口](screens/nov17-wardrobe-handoff/01-role-entry.jpg) · [签前](screens/nov17-wardrobe-handoff/02-issue-signing.jpg) · [发行回执](screens/nov17-wardrobe-handoff/03-issuer-receipt.jpg) |
| 收件、适配和试穿 | 发件钱包的 Components 无该 Item；切 OC Owner、刷新 Components 后打开同一实例，核对 Holder、Product、V1 和 Gear。点 `TINY Starfarer · Wardrobe` 进入同一目标 Soul。试穿时原 Gear 保留，实例仍在钱包，修订 1、余额 100，预览不能直接提交。[收件详情](screens/nov17-wardrobe-handoff/04-recipient-and-compatible-soul.jpg) · [试穿](screens/nov17-wardrobe-handoff/05b-wallet-item-preview.jpg) |
| 转入收纳 | 点 `Store in wardrobe`。确认弹窗列同一 Item 和 Soul。钱包审核取消后，余额、修订、槽位和归属均不变。继续原 `REQ-00105` 后，刷新读到 `Stored`，原 Gear 未换，修订 2，费用为 0。[转入确认](screens/nov17-wardrobe-handoff/05c-store-review.jpg) · [钱包审核](screens/nov17-wardrobe-handoff/05d-store-wallet-review.jpg) · [刷新后收纳](screens/nov17-wardrobe-handoff/06-stored-after-reload.jpg) |
| 实装与卸下 | 选收纳中的同一实例并实装。通过 `REQ-00106` 保存后，刷新见原 Soul、原 Item、Gear 和修订 3，余额 99.98。Wallet Components 已无该件，详情显示 `In Soul wardrobe`，无独立挂牌按钮。以 `REQ-00107` 卸下后，该件仍在衣柜收纳，修订 4，余额 99.96。[实际合成效果](screens/nov17-wardrobe-handoff/07-same-soul-equipped-after-reload.jpg) |
| 取回并直接转入实装 | `REQ-00108` 把同一 Item 取回 OC Owner 钱包，修订 5，余额仍为 99.96。之后从 Item 返回同一衣柜，`Transfer & equip` 用 `REQ-00109` 将同一件转入并实装，修订 6，余额 99.94。从 Owned 的 Manage 重开衣柜仍保持穿戴。切回原作者，原发行可查、发行数仍为 1，Product 控制者仍为 Market Buyer。[取回确认](screens/nov17-wardrobe-handoff/07b-return-review.jpg) · [钱包读回](screens/nov17-wardrobe-handoff/08-returned-same-item-to-wallet.jpg) · [转入并穿戴选样](screens/nov17-wardrobe-handoff/05-transfer-and-equip-review.jpg) |

### 确认页缺口

直接 `Transfer & equip` 的选样弹窗列 Item 与 Part、费用和随 Soul 交付，缺目标 Soul ID。独立收纳／取回的第一屏同时列 Item 和 Soul，下一步钱包审核显示 Soul 的 Object ID，缺 Item ID。请集成把同一 Item、Soul、Release 和归属变化带到最终确认，特别是同钱包持两只兼容 Soul 时。确认后用原回执读回同一 ID。[选样弹窗](screens/nov17-wardrobe-handoff/05-transfer-and-equip-review.jpg) · [收纳钱包审核](screens/nov17-wardrobe-handoff/05d-store-wallet-review.jpg)

此为角色 05 在新冻结上的复验，覆盖 J04、R05、J05、U03–U06 的交接部分。原冻结 `7ff6408` 的资产与 Pack 交割结果继续用于历史对照。07、09、17、18 用同一对象检查交割和当前使用。独立验收在相同归档上用新的浏览器账本完成两方读回。R07/C03 用原历史撤销夹具，付费 Pack 绑定目标 Soul 的购买、成交和买家继续使用按验收用例 01–05。

从集成取得 SHA-256 与上述记录一致的冻结归档，在本机指定端口提供静态文件。回原角色 worktree 运行下列命令。脚本经 HTTP 核对六项字节摘要，随后启动 Chrome。

```sh
node docs/role-runs/05-item-author/ecosystem-v2/replay-wardrobe-handoff.mjs \
  http://127.0.0.1:8933/ \
  docs/role-runs/05-item-author/ecosystem-v2/screens/nov17-wardrobe-handoff/manifest.json \
  /tmp/role05-wardrobe-replay
```
