# 同一件装备从 OC A 移到 OC B

桌面 Chrome 和手机尺寸 Chrome 各从空白浏览器会话开始。所有购买、发行、穿戴和取回都使用 H5 上的控件与演示钱包确认。两轮分别创建自己的 B，没有写入或预置浏览器账本。截图保留操作时的页面。逐步的 Item ID、Style ID、Soul ID、位置和演示交易收据见 [results.json](results.json)。

| 用户动作 | 桌面，1440 × 980 | 手机，390 × 844 |
| --- | --- | --- |
| 准备一件可买的装备 | Maker Creator 在 TINY V1 的 Gear 上制作 Teal 和 Amber 两款，选中 Amber 发行一件定价 2.5 的装备。暂停后无法再发行。[暂停中的供货](desktop-paused-supply.jpg) | 卖家将市场原有 Expedition Gear C 改价为 0，切换至 OC Owner |
| 从市场试穿、购买或领取 | 选择 Try on my Soul 预览。确认时支付 2.5 demo USDC，钱包收到固定 Amber 的唯一实例。[挂牌时的纯预览](desktop-listed-preview.jpg) | 同样试穿，在挂牌详情用 Claim Item，确认后钱包收到同一 Item ID。[挂牌试穿](mobile-listed-preview.jpg) |
| 在原生 Maker Soul A 穿戴 | TINY Starfarer → Wallet items → Try on → Wear and save。刷新后 Item 位于 A 的 Gear。[A 上的装备](desktop-on-A.jpg) | 同样操作。[手机衣柜](mobile-on-A.jpg) |
| 自传 B，再从 A 取回 | My Souls → Create Soul，上传自己的 PNG、soul.md 和 memory.md，并将 Signal 设为必需槽。回到 A 的 Gear，Return to wallet。钱包收到原实例，A 的可选 Gear 填空。[取回前确认](desktop-withdraw-A.jpg) | 同样操作。[手机取回](mobile-withdraw-A.jpg) |
| 尝试把钱包中的装备给不兼容的 B | Item 详情展开 Unavailable for 1 owned Soul，显示 B 没有匹配规格。页面不提供给 B 穿戴的操作。装备仍在钱包。[不兼容原因](desktop-incompatible-B.jpg) | 同样操作。[手机拦截](mobile-incompatible-B.jpg) |
| 使用 B 自己的衣柜和相同的 Item | B 的 Signal → Adopt a public specification → TINY V1 Gear。回到 Item 详情选择 B → Wallet items → Try on → Wear and save。刷新后原 ID、Style 和 B 的本地 Signal 槽一起读回。[B 上的装备](desktop-on-B.jpg) | 同样操作。[手机 B 衣柜](mobile-on-B.jpg) |
| 从必需槽取回并再穿上 | B → Return to wallet。确认框写明恢复 Teal default。确认后 B 自动穿回自带款，固定 Amber 实例回到钱包。再次穿戴并刷新。[必需槽的回退](desktop-required-fallback.jpg) | Expedition Gear C 走相同流程，ID、Style 和持有人始终一致。[手机必需槽](mobile-required-fallback.jpg) |

B 采用的规格与 A 都来自 TINY V1 的 Gear。两个 OC 始终拥有独立的衣柜。本轮测试还检查一个 ID 在任意时刻最多占一个位置，单独出售时必须先退出 Soul 衣柜。

复跑时，在仓库根目录执行 `node docs/item-custody/cross-oc/replay.mjs <H5 根网址> <证据输出目录>`。可通过 `CHROME_PATH` 指定 Chrome 路径。针对必需第一位、可选第二位、已有 Item 生命周期及错误 Style 的回归测试在 [qa/item-custody.test.mjs](../../../qa/item-custody.test.mjs)。
