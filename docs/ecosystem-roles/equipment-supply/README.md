# 装备槽、OC 养成与开放市场

[打开交互原型](index.html) · [桌面槽位详情](screens/slot-spec-desktop.png) · [手机槽位详情](screens/slot-spec-mobile.png)

本页是产品设计原型。Animacraft 负责可复用的 Maker 版本和创作工具，Soulidity 负责持有人、衣柜及交易。槽位规格是两端的共同依据。一个公开规格可以被多个角色采用，任何作者都可按该规格制作、直接发布和发行装备。一次发行交付一件独立 Item。上架时以实例为出售对象。

## 从角色的目的开始

| 我是谁／要做什么 | 从哪里开始 | 怎么操作与验收 |
| --- | --- | --- |
| 只想上传 OC | [My Souls](index.html#souls) | 上传一张完整立绘或选已有示例，创建后返回 My Souls。原 Soul 已存在，稍后从 Manage 再开衣柜。 |
| 想给原图加配件 | [上传 OC](index.html#upload) | 从同一 Soul 创建私人配饰槽，查看完整底图叠加效果，再永久开启衣柜。原图中画死的部分保留。 |
| 已有分层素材 | [上传 OC](index.html#upload) | 选底图和可替换图层，实装对齐 PNG 成为初始款，可再建槽。比较整图叠加和分层替换。 |
| 想用市场已有装备 | [My Souls](index.html#souls) | 在设槽时试装 TINY 公开 Gear 规格，确认采用。兼容按规格 ID 判定；这一步给 OC 增加该槽，不会购买 TINY Pack。 |
| 想让别人给 OC 做装备 | [My Souls](index.html#souls) | Manage → 公开此槽规格，可选附上试装底图。切换作者钱包能查看、下载对齐参考和制作装备，Maker 列表里仍没有该 OC 模板。 |
| 想让别人 mint 同款角色 | [Maker](index.html#maker) | OC 持有人另行确认公开底图、默认图层与槽并发布 Maker。另一钱包可从版本页 mint，得到新的 Soul ID，继承源版本的槽。 |
| 从已有 Maker 开始 | [Maker](index.html#maker) | 选 TINY V1 → Mint Soul。衣柜直接可用。用 OC Owner 发布示例 V2，再 mint 新 Soul，对照 V1／V2 的兼容标识。 |
| 自己做／第三方供货 | [装备槽](index.html#slots) | 选规格，看空槽、实际合成和独立图层，下载参考。Item Studio 上传同画布 PNG 或选示例，试装后发布 Product，选择发给自己或指定钱包。 |
| 卖装备／买来用 | [Components](index.html#market) | 卖家从自己的实例定价挂牌。买家切钱包，在兼容 Soul 上预览，核对实例、价格与收件钱包，成交后直接去对应衣柜试穿、收纳或实装。 |
| 买 Pack | [Pack](index.html#pack) | 明确选定自己的一只兼容 Soul。Archive 给现有 Gear 增加款式；Signal 示例新增 Back 槽和背饰。确认付费后在同一 Soul 应用。 |
| 卖 Soul、保留一件装备 | [My Souls](index.html#souls) | 卸下只进收纳，取回才回到钱包。挂牌时核对随 Soul 交付的实例和已购 Pack。切买家钱包接手同一 Soul 后打开衣柜核对。 |

## 规格、归属与购买

- 规格记录稳定 ID、画布、图层顺序、参考 PNG 与容量。TINY 的 Body 和 Gear 使用仓库原有的 800 × 800 素材与图层。上传的参考应保留整张画布。自传槽与 Maker 槽采用相同的匹配方式。
- 私人养成、公开某个槽、公开整套可 mint Maker 是三个明确的操作。共享的规格链接读取当前演示账本；作者可下载参考 PNG。私人立绘只有在持有人明确选择附作参考或公开整套 Maker 时对其他钱包展示。
- 对独立 Item，购买使实例进入钱包。试穿保留归属，确认存入或穿戴后归该 Soul 衣柜。持有人可同时持有多个同名实例，核对以 Item ID 为准。替换实装后，原实例进收纳。
- 对付费 Pack，判断准确来源版本、当前持有者和具体 Soul。购买绑定该 Soul，两只兼容 Soul 分别购买。示例 V2 与仅采用 TINY Gear 的自传 OC 均不满足 V1 Pack 的来源条件。
- 存量历史撤销沿既有谱系处理，详见[历史衣柜交割证据](https://github.com/redefine-digital-labs/soulidity-h5/blob/8523c95/docs/role-runs/06-reviewer/ecosystem-v2/c03/README.md)。新装备作者在本原型按公开规格直接发布。[既有归属与转售规则](../Soul-Pack-衣柜与交割.md)

## 演示与复验

右上角切换三个模拟钱包。页面在本浏览器保存演示对象，底部可重置。示例槽容量为 1，自传 OC 保留实际画布，每边接受 16–2048 px，单图最大 12 MB，独立配件和底图尺寸须与选定规格一致，价格单位为 demo USDC。正式合约、真钱包支付与外网发布另行验收。

[上一版原型与截图](https://github.com/redefine-digital-labs/soulidity-h5/tree/d7b9985da3e51a8a793ba61374c276512c56b8ab/docs/ecosystem-roles/equipment-supply)保留为版本记录。

## 逐屏证据与复跑

[自传分层 OC](screens/upload-layers-mobile.png) · [装备作者试装](screens/author-preview-mobile.png) · [发行到钱包](screens/author-mobile.png) · [买家实装](screens/buyer-equipped-desktop.png) · [扩展槽 Pack](screens/pack-extension-desktop.png) · [转售后买家衣柜](screens/resale-mobile.png)

两轮都从空浏览器账本开始，覆盖 1440 px 桌面和 390 px 手机。三个演示钱包分别以持有人、供货作者、接手买家的身份操作。首轮从完整立绘开始，第二轮从分层素材开始。两轮均核验定向发行、先发给自己再售、取回、Pack 购买、跨版本阻断、出售 Soul 后的衣柜和 Pack。另以 300 × 240 OC 验证自定义画布及禁止误用 800 × 800 规格。旧撤销件带装交割后可取消卸下，确认卸下后禁再装，取回钱包可出售，旧 Product 禁新发。

复验在仓库安装的 Playwright 环境运行 `node docs/ecosystem-roles/equipment-supply/replay.cjs`。可用 `SLOT_CHROME` 指定本机 Chrome，`SLOT_PLAYWRIGHT` 指定现有 Playwright。脚本输出两轮对象 ID、结果与截图。上述结果覆盖设计原型内的演示交易。

[既有 Maker 编辑器](../../../dist/index.html#/ac/maker/MAKER-TINY/composable) · [既有 Pack Studio](../../../dist/index.html#/ac/packs/MAKER-TINY/v1)。这两个入口使用原 H5 的演示账本。
