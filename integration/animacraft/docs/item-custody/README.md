# Creator 工坊验收

本地生产构建从原有 Creator 页进入。用只读测试钱包连接真实的 Sui 主网 RPC，读取三个已发布 Maker，选择 Gear 槽并在本地持久保存一张已有装备 PNG 和 Style。测试未签名或广播，也未更改这些链上 Maker。

| 步骤 | 结果 | 浏览器截图 |
| --- | --- | --- |
| 打开 Creator | 没有 Maker 草稿的账号也能看到并列的 New Maker 与 New Item | [Creator](01-native-creator.png) |
| 进入 New Item | 可选择具体已发布 Maker、版本和装备槽 | [选择装备槽](02-native-workshop.png) |
| 填写并保存 Style | 当前 Maker 的 Gear 收到原有 PNG，保存 field-scope / phantom 并重新读取本地修订 2 | [保存 Style](04-native-local-style.png) |
| 打开 Wallet Items | 实际账号未持有 Product，列表显示空状态 | [钱包库存](03-native-inventory.png) |

[浏览器执行结果与链上 Maker ID](browser-result.json)

有库存时，目标地址、Product、精确 Style 和可交易 Item 的对象 ID 由钱包库存提供。重新挂牌须交接到 Soulidity 市场，再读取对象和挂牌状态。该账号的空库存未覆盖实际签名发行、主网成交或真实资产转移。
