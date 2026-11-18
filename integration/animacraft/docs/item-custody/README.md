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

## 已实现，等待同版合约发布后执行生产签名

| 用户目的 | 原有入口及完成条件 |
| --- | --- |
| 定向赠送一件带 Style 的装备 | Creator → New Item → Wallet Items → 受控 Product → 填接收钱包 → 审阅发行。最终回执须证明签名人控制 Product，接收地址持有新 Item。 |
| 挂固定价出售 | Wallet Items → 钱包持有且未穿戴的 Item → View listing options → Soulidity 装备市场。交接携带精确 Item 和 Maker ID。市场重新核对持有与挂牌状态。 |
| 公开免费送出、领取或撤单 | 新市场包具有公开赠送类型时，Wallet Items 在可转让、未穿戴的实例旁显示公开赠送。签名后，操作记录提供 Offer ID。收件人把它填入 Wallet Items 的公开赠送单，先核对实例，再领取。原卖家看到撤回。双方都不能重复处置已结束的单。免费单托管和交割同一个 Item。 |
| 给 Maker Mint 设置随 Soul 的赠品 | 同时控制 Maker 与对应 Product 的钱包，在 Wallet Items 的 Maker Mint gifts 选择具体 Style → 保存审阅 → 签名。清除只需当前 Maker 控制。每次更新核对报价版本，链上最终回执验证两个动态字段。 |
| 玩家 Mint 含赠品的 Soul | 玩家在原来的完成流程确认付款之前核对赠品 Product、Style、版本和有限库存剩余量。签名前重新验证版本、准入、产品控制和库存。成交后，回执把 Soul、衣柜、Product、Item 逐项关联。旧 Maker 继续使用普通 Mint。 |

公开赠送和 Mint 礼品根据实际合约包的类型来源开放。当前实拍主网使用旧包。新路径的证据来自本地正式客户端测试和交易编码、历史 BCS 回执用例，未发生主网交易。

## 正式产品目录的最终回归

2026 年 11 月 18 日，在本次工作目录中运行全套测试。共 4,615 项，4,605 项通过、10 项按现有 Market 集成条件跳过、0 项失败。工坊与 Player 专项 828 项全部通过，生产构建及源码、产物扫描通过。全套运行前后比对了九个关键浏览器源文件，指纹一致。[运行记录和跳过项目](final-regression.json)
