# 衣柜、Item 图标与 Soul 最终外观

| 入口 | 验收操作 | 桌面 | 手机 |
| --- | --- | --- | --- |
| Wayfinder → Wardrobe → Review outfit | 用原有图层试穿粉发和护目镜。对比当前与确认后的主图，取消不改变正在挂牌的原图。 | [对比](desktop-compare.jpg) | [对比](mobile-compare.jpg) |
| 撤单或接手，再确认开启衣柜并穿戴 | 确认后检查 Soul 详情主图和 My Souls 卡片，将两处画面与试穿结果逐像素核对。刷新后再核对。 | [确认后的详情](desktop-confirmed-portrait.jpg) | [确认后的详情](mobile-confirmed-portrait.jpg) |
| 钱包 → 衣柜 → 穿戴 → 卸下 → 取回 | 试存时可取消，存入后物品只在此 Soul 衣柜中。直接从身上取回会清除穿戴；必需槽恢复默认款。单纯存入不改变主图。 | [钱包](desktop-wallet-items.jpg) · [衣柜](desktop-wardrobe-storage.jpg) | [钱包](mobile-wallet-items.jpg) · [衣柜](mobile-wardrobe-storage.jpg) |
| 再次挂牌 | 校验市场卡片与挂牌时 Soul 的最终外观逐像素一致。 | [市场](desktop-listed-portrait.jpg) | [市场](mobile-listed-portrait.jpg) |
| Maker → Components → Item thumbnail PNG | 上传、还原并重新上传独立缩略图，保存并刷新。发布后原图标仍属于旧版本；新图标只用于新版 Item 卡片，Style PNG 保持原样。 | [编辑器](desktop-item-thumbnail.jpg) | [编辑器](mobile-item-thumbnail.jpg) |
| Player → Parts & Styles | 逐级点击部件、Item、Style 图块，选择 Item 后刷新。老数据按已有 Style 图片显示，新版优先使用明确指定的 Item 图标。 | [Player](desktop-player-picker.jpg) | [Player](mobile-player-picker.jpg) |

在两个独立浏览器环境运行 qa/workshop-entry-browser.mjs 和 qa/maker-player-thumbnails.mjs。跨 OC 存取及 Pack 赠品取回再转卖分别使用 docs/item-custody/cross-oc/replay.mjs、docs/item-custody/pack/replay.mjs。以上均使用 H5 模拟钱包。
