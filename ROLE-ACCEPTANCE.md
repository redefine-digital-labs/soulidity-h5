# 按角色走查装备与 Pack

下面的身份按目标划分。演示钱包有四个，能承担多种身份。入口链接在同一个 H5 内打开，所有操作共用当前浏览器的演示状态。

| 用户视角 | 目标与操作 | 要核对的边界 |
| --- | --- | --- |
| 上传者／既有 Soul 持有人（User A） | 从 Create / Import / Join 的 Living Content 上传固定底图及分层 PNG，或从已有 Soul 详情补配置。设槽位后换装、卸下、保存、冷重开。 | 已有 Soul、OC ID、内容、原封面保留。单张成图没有可拆分的部位。挂牌中的 Soul 先撤单。 |
| Maker 原作者 | 在 Creator 从空白 Maker 开始，添加部位及样式，开启 Composable Items，设 Fixed、Slot、容量、默认及准入，发布后去 Player 核对。 | 新部位默认固定。Required Slot 需要包含默认。发新版不会改写旧 Soul 的兼容目标。 |
| 官方装备发行者 | 在 Item Studio 选择已发布 Maker、版本、Part 及原 Style，发布 Base Item Product，单独发行到钱包。 | Product 定义和持有的 Item 是两个记录。Maker 的独立 Item 政策控制发行。 |
| 外部装备作者与 Maker 审核者 | 切为 User A 上传匹配画布 PNG，完成存储、认证及 External Product。切到 Maker 作者审阅准入，再切回作者发行。 | 非控制者无法替 Maker 准入。被撤销的 Product 无法用于新装备，已持有 Item 仍可查看及卸下。 |
| 玩家／OC 创建者 | 在 Player 读许可，使用 Maker 内置或 Pack Style，Complete 后打开同一 Soul 的衣柜。 | Player 默认值、原成图、试穿、当前装备、保存搭配分别读取。 |
| Pack 作者与 Maker 审核者 | 用 Maker 兼容版本和多个 PNG Style 创作付费 Pack，设一次性访问价和 Complete 费用/配额。外部作者发布后由 Maker 作者准入。 | Pack 属于准确版本，访问费与完成费分开。暂停新购买保留已持凭证。 |
| Pack 购买者与衣柜使用者（User B） | Market → Expansion Packs，付款、拒签或结果未知后查原请求，再从 My Souls → Pack access 进衣柜附加定义、选 Style。 | 购买产生钱包凭证。附加定义不自动装备，也不消耗 Complete 配额。另一个钱包不能用这个凭证。 |
| 独立装备买卖双方 | 发行持有人挂牌、改价、撤单或从装备状态核对后卸下并挂牌；另一钱包买入、选择 Style／颜色并装到兼容槽。 | 同一个 Item ID 交付。已装备实例的挂牌核对准确 Soul 与修订。不同 Maker／版本、其他 Soul 正在使用的 Item 无法直接装备。 |
| Soul 二手买家 | 买入用户发来的 Wayfinder 链接对应的 Soul，接手后从详情开启衣柜；购买已经有衣柜的 Soul 后读固定层与可操作槽。 | 买家接手同一个 Soul。独立装备与付费 Pack 凭证留在卖家钱包。卖家可查询自己原持有期的历史，买家使用新的私有搭配库。 |
| 游客／断开钱包 | 看公开详情、市场报价、Wayfinder 试穿和 Pack 兼容目标。 | 交易和修改需要切入相应演示钱包。 |
| 内容持有人／授权读者 | 管理 Persona、记忆、Sprite、读取授权或付费阅读；切换钱包核对。 | 权限跟随作用域。读取授权和装备权限各自校验。 |
| NFT Holder | 从 Personal Join 给原 NFT 加 Soul 层，确认后回到原 NFT 对应详情。 | 检查原 NFT 的持有人和已绑定状态。 |
| Collection 创作者／Right 买家 | 批量创建、失败后续办、晚些加成员。切换买家查看 Right 交付和收益。 | Right 持有人、各成员持有人和添加成员权限分别记录。 |

## 可以直接走的入口

- [TINY Wayfinder 的原详情](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/so/soul/SOUL-WAYFINDER)。默认 Maker Creator 是挂牌持有人，可以撤单后设置。切到 Market Buyer 则可直接买入后设置。Wayfinder 的示例保留原成图，额外提供两张明示为演示素材的 Signal overlay PNG。
- [Creator Studio](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/ac/studio)、[Item Studio](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/ac/items)、[Pack 市场](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/so/market/packs)。

精确的测试断言、视口和结果分别在 `qa/equipment-result.json` 和 `qa/browser-result.json`。本轮的个人上传开启路径是原型扩展，Maker 端采用原 Composable Items 的术语和顺序。

## 状态冲突检查

| 当前状态 | 可继续的操作 | 持久化结果 |
| --- | --- | --- |
| 设置草稿或试穿 | 返回、取消、换图或换款 | 已确认的 Soul 与当前装备保留 |
| Soul 确认开启换装 | 换装、卸下、保存、重新挂牌 | 换装能力永久保留。空槽是正常状态，固定底图继续显示 |
| Maker 发布可换装版本 | 修改后续版本的槽与准入 | 旧 Soul 继续使用绑定版本。固定草稿的历史检查点保留为只读 |
| 装备请求签后结果未知 | 用原钱包查询或恢复 | 同一资产的冲突挂牌和换装先等原请求确认 |
| Soul 转售 | 新持有人用同一 Soul 和绑定来源开始换装 | 原封面、身份和永久换装能力随 Soul；独立装备和已购凭证留在卖家钱包，买家开始新持有期的私有搭配库 |

完整分角色图文及两轮浏览器审计见 [角色旅程](ROLE-JOURNEYS.md)。
