# 创建 Maker、制作 Item 与 Wayfinder 的衣柜

| 入口 | 实测结果 |
| --- | --- |
| Creator Studio → New Maker | 基础模板创建八个无素材的固定部件，空白模板创建零个部件。两种新草稿的世界观为空，开槽由作者单独决定。 |
| Creator Studio → New Item | 为具体角色制作、按公开规格制作都可进入工坊。从 Soul 的具体槽进入时保留该角色和目标；从 Maker 预览进入时保留 Maker 版本和选定部件。 |
| 挂牌持有人 → Wayfinder → Wardrobe | 可试穿公开示例、准备衣柜、取消撤单。确认撤单后在回执点继续设置，正式开启衣柜并穿戴。 |
| 买家 → 同一挂牌 → Wardrobe | 可试穿公开示例；成交前的清单保持原样。买家购买同一只 Soul 后，从回执继续设置并完成换装。 |

[桌面试穿](desktop-try-on.jpg) · [手机试穿](mobile-try-on.jpg) · [桌面工坊入口](desktop-new-item.jpg) · [手机工坊入口](mobile-new-item.jpg)

验收脚本为 `qa/workshop-entry-browser.mjs`。两轮以新的浏览器会话和演示钱包运行，使用原有图片。
