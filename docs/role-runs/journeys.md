# Soulidity · 17 个角色的用户旅程交互文档

角色按用户目的划分。一个钱包可以在不同旅程里担任不同角色。H5 使用演示钱包和浏览器本地账本。每份文档分别写明实跑、目标交互、完成判据和还需要实现的部分。

启动本地 H5 后访问 `/journeys/index.html`，或在 H5 的 **Demo guide → Role journeys** 打开。

[原九个角色的目标画面与复审](round-3-prototypes.md) · [v1.4 第三轮实跑审计](round-3-summary.md)

| 角色 | H5 起点与演示钱包 | 用户的完成状态 | 逐屏交互文档 |
| --- | --- | --- | --- |
| 01 · 已连接钱包的访客 | `#/so/market` · Market Buyer | 对比只有原封面的 Wayfinder 与开放橱窗的 Trail Scout。开放时可临时试穿；关闭橱窗后仍可买入。 | [操作与实拍](01-visitor/current.md) |
| 02 · 上传者 | `#/so/create/create` · OC Owner | 创建时配置衣柜，或给已有 Soul 后补。确认永久开启后实际穿上一件，刷新仍是同一个 Soul 和已保存外观。 | [操作与原型图](02-uploader/round-3.md) |
| 03 · Maker 作者 | `#/ac/studio` · Maker Creator | 用原 Maker 编辑器完成配置并发布可用版本。玩家可从回执进入 V2，已有 Soul 仍可用 V1 换装。 | [操作与原型图](03-maker/current.md) |
| 04 · Player | `#/ac/player/MAKER-TINY/v1` · OC Owner | 用 Maker 自带部件完成 OC，也可以在 Player 内加购 DLC 并选用扩展样式。 | [操作与原型图](04-player/current.md) |
| 05 · 装备作者 | `#/ac/items/MAKER-TINY/v1` · Maker Creator／外部作者 | 在已发布版本的兼容槽位直接发布 Product 并发行独立 Item。收件人从自己的钱包找到同一件。 | [操作与原型图](05-item-author/current.md) |
| 07 · 装备持有人 | `#/so/wardrobe/SOUL-DEMO-TINY` · OC Owner | 使用衣柜管理实际穿戴和收纳；符合条件时可另行开放橱窗，供访客试穿公开样式。 | [操作与实拍](07-wearer/current.md) |
| 08 · Pack 作者 | `#/ac/packs/MAKER-TINY` · Maker Creator／OC Owner | 为已发布版本的兼容槽位制作可选 DLC。发布后由 Player 加购并选用。 | [操作与原型图](08-pack-author/current.md) |
| 09 · Soul 买家 | `#/so/market` · Market Buyer | 查看挂牌和报价，确认购买，在 Owned 查收同一个 Soul。橱窗开启时可在购买前试穿。 | [操作与实拍](09-resale/current.md) |
| 10 · 自用 OC 养成者 | `#/so/create/create` · OC Owner | 在同一个 Soul 反复换装、存私有搭配和回看原图。没有发布 Maker 或挂牌的前提。持有人可另行维护或授权内容。 | [操作与原型图](10-oc-grow/journey.md) |
| 11 · 已有 OC 迁移者 | `#/so/create/import` · OC Owner | 从本地已有 OC 数据迁入角色和内容。用文件和映射读回。格式限制及错误文件恢复单独验证。 | [操作与原型图](11-oc-import/journey.md) |
| 12 · 将现有 NFT 关联为 Soul 的持有人 | `#/so/create/join` · NFT Holder | 给钱包已有的 NFT 增加 Soul 能力。关联保留原 NFT 身份和归属。 | [操作与原型图](12-nft-join/journey.md) |
| 13 · Collection 系列发行者 | `#/so/create/collection` · OC Owner | 创建空系列或批量发成员，恢复后继续新增。作者管理和 Collection Right 的持有权分开。 | [操作与原型图](13-collection-author/journey.md) |
| 14 · Collection Right 经营者 | `#/so/collection/COLL-ARCHIVE` · Market Buyer | 买入系列经营权，读回一笔成员转售分成。成员所有权及新增成员权限独立。 | [操作与原型图](14-collection-right/journey.md) |
| 15 · 获邀追加记忆的人 | `#/so/soul/SOUL-WAYFINDER/access` · Maker Creator → Market Buyer | 在获准后为别人的 Soul 追加一条记忆。当前持有人授权。追加与读取的授权分别判断。 | [操作与原型图](15-memory-collaborator/journey.md) |
| 16 · 获权或付费的内容读者 | `#/so/soul/SOUL-WAYFINDER/character` · Market Buyer | 从授权或一次付款进入同一受限内容页。权限只作用于对应内容、钱包和有效期。 | [操作与原型图](16-content-reader/journey.md) |
| 17 · 独立装备买家与转卖者 | `#/so/market/components` · OC Owner（预置 V1）／Market Buyer → OC Owner（实跑 V2） | 买入、实际使用及转卖同一独立 Item。和 Product 定义、Pack 权益、Soul 资产分开。 | [操作与原型图](17-component-trader/journey.md) |
| 18 · Soul 卖家 | `#/so/soul/SOUL-DEMO-TINY` · OC Owner → Market Buyer | 挂牌、撤单、改价并核对成交收益。可另行开放橱窗，成交后橱窗关闭、衣柜保留。 | [操作与实拍](18-soul-seller/current.md) |

## 角色如何接续

| 交接 | 交接点与验证 |
| --- | --- |
| 上传者、迁移者或 NFT 持有人 → 自用养成者 | 从回执或 My Souls 打开刚才的同一 Soul。图层配置、造型搭配、原图与 Living Content 随该 Soul 的权限继续使用。 |
| Maker 作者 → Player → 装备持有人 | 发布回执固定 Maker 版本。Player 选择并完成 OC 后进入同一 Soul 的衣柜，旧 Soul 继续使用原绑定版本。 |
| 装备作者 → 装备持有人 | 作者确认兼容版本和槽位后发布并发行。收件钱包凭 Item ID 从 Components 进入兼容衣柜。 |
| Pack 作者 → Player | 作者为兼容版本发布 DLC。玩家可在同一版本加购并选用扩展样式。 |
| Collection 发行者 → Right 经营者 → 成员卖家和买家 | 发行后各查 Collection ID、Right、成员 Soul。Right 转手后只改变接收 Collection 分成的钱包，按实际成交回执和收益核对。 |
| Soul 持有人 → 获邀记忆协作者或内容读者 | 持有人设定追加、读取或定价，受邀钱包从同一 Soul 的目标内容页进入。核对权限范围、到期、撤销和留存效果。 |
| Soul 卖家 → Soul 买家 → 装备持有人 | 买家对同一个挂牌核价、确认购买并在 Owned 查收。已有的衣柜跟随同一 Soul；橱窗随成交关闭，由新持有人另行管理。卖家在 Activity 核对收益。 |

内容编辑、分项授权和付费报价是 Soul 持有人的操作。记忆协作者和内容读者是收到权限或买到访问权后的使用身份。Saved requests 和恢复入口是贯穿各旅程的功能。
