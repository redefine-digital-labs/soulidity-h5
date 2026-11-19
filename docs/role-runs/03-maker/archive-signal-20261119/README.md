# Archive Signal 作者发版与玩家 mint 验收

在完整 H5 原域名使用两个独立浏览器环境。每轮都从 Creator Studio 新建空白 Maker，上传原 H5 的角色和信标 PNG，经过演示钱包确认后发行同一个 Maker 的 V1 和 V2。桌面轮使用 Maker Creator 和 OC Owner，手机轮使用 Maker Creator 和 Market Buyer。两轮分别从空白账本开始，原型内的流水号相同。

| 操作 | 桌面实拍 | 手机实拍 |
|---|---|---|
| 作者关闭衣柜 | [查看](desktop/01-author-v1-off.png) | [查看](mobile/01-author-v1-off.png) |
| 作者发布 V1，确认两个固定部位 | [查看](desktop/02-author-v1-review.png) | [查看](mobile/02-author-v1-review.png) |
| 玩家 mint V1 前的确认页 | [查看](desktop/03-player-v1-preview.png) | [查看](mobile/03-player-v1-preview.png) |
| V1 Soul 的衣柜 | [查看](desktop/04-player-v1-fixed.png) | [查看](mobile/04-player-v1-fixed.png) |
| 作者归档 V1 | [查看](desktop/05-archive-v1.png) | [查看](mobile/05-archive-v1.png) |
| 作者给 V2 配置 Signal 槽 | [查看](desktop/06-author-v2-slots.png) | [查看](mobile/06-author-v2-slots.png) |
| 作者发布 V2 的确认页 | [查看](desktop/07-author-v2-review.png) | [查看](mobile/07-author-v2-review.png) |
| 玩家 mint V2 前的确认页 | [查看](desktop/08-player-v2-preview.png) | [查看](mobile/08-player-v2-preview.png) |
| 玩家将 V2 的琥珀色信标换成青色并确认 | [查看](desktop/09-player-v2-dressed.png) | [查看](mobile/09-player-v2-dressed.png) |
| 发布 V2 后再次打开 V1 Soul 的旧设置入口 | [查看](desktop/10-v1-after-v2.png) | [查看](mobile/10-v1-after-v2.png) |

## 在 H5 复看实测版本

1. 在使用站点授权账号的新浏览器会话打开 [Saved requests](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/requests)，连接 Maker Creator 演示钱包。
2. 展开 **Encrypted backup and recovery**，输入本演示资料的口令 `ArchiveSignalDemo`，选择 [桌面轮演示档案](desktop/archive-signal.demo-recovery.json)。点击 **Restore original request → Restore encrypted session**。已在独立空白浏览器验证可恢复账本和 PNG。
3. 打开 [作者部位配置](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/ac/maker/MAKER-00101/composable) 或 [版本管理](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/ac/maker/MAKER-00101/manage)。V1 已归档，V2 可继续 mint。
4. 切换为 OC Owner，查看 [V1 Soul](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/so/soul/SOUL-00104/wardrobe)、[V2 Player](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/ac/player/MAKER-00101/v2) 和 [已换装的 V2 Soul](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/so/soul/SOUL-00108/wardrobe)。

原作者在 V1 禁止开槽，买家持有的 V1 保持固定。V2 发布后回访旧设置链接仍无法写入 V1。两个版本都出自 MAKER-00101。V2 的 Portrait 固定，Signal 可换装。两次发布回执为 REQ-00102、REQ-00106，两次 mint 回执为 REQ-00103、REQ-00107。

[桌面验收数据](desktop/result.json) · [手机验收数据](mobile/result.json)
