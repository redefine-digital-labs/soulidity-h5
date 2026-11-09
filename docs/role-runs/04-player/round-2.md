# 04 Player 第二轮复验

2026-11-09 · H5 **v1.4.0**（页脚 v1.4）· 合入提交 `d92cd1b0267db7e8e4d000b69c21810f387918a8`。使用总任务提供的静态构建和全新的 Chrome 156 配置，桌面视口 1440 × 1000。核对了本地 HTTP 实际返回的 `app.js`，SHA-256 为 `d38d0d0370ec5e7774ccb7a6d3564b070b3d8b0f85256e7e734894f263d3582e`。 [v1.3.1 第一轮记录](round-1.md)

在角色工作树根目录启动 Python 静态服务器，先打开 Templates 切换至 **OC Owner**，再打开精确的 Player V1 入口。Personal Join 使用独立入口和 **NFT Holder** 钱包。以下 ID 来自本轮模拟交易。 [Templates](http://127.0.0.1:8774/#/ac/templates) · [Player V1](http://127.0.0.1:8774/#/ac/player/MAKER-TINY/v1) · [Personal Join](http://127.0.0.1:8774/#/so/create/join)

```sh
python3 -m http.server 8774 --bind 127.0.0.1 --directory outputs/round-2-v1.4.0/dist
```

## 断开钱包与导出

1. 用 **OC Owner** 打开已发布的 `MAKER-TINY` V1，阅读 **Personal use** 许可后点 **Start making**。在 **Components** 选 **Body → Arctic Vanguard B**，到 **Expansion Packs** 买入 **Archive Expedition Pack**（4.00 demo USDC，`REQ-00101` / `PASS-00102`）。返回同一 V1，点 **Show Pack Styles**，给 Gear 选 **Archive Expedition Pack → Pack Style**。 [许可](round-2-screens/01-license.jpg)
2. 在 **Identity** 填入 `TINY Polar Courier R2`，保留或填写 Persona 和初始 Memory。点 **Export & Complete**，使用 **Original size**、保留背景，下载 PNG 和 Recipe JSON 作为对照。PNG 为 800 × 800，图中有 Pack Gear。Recipe 记录 `makerId=MAKER-TINY`、`version=1`、`body=b`、`gear=PACK-ARCHIVE`。先完成两段确认，得到本轮的对照 Soul `SOUL-00104`。 [连接时的成品](round-2-screens/02-connected-export.jpg)
3. 在成功页点 **Return to Player → Export & Complete → Start another OC**。保留配方，将新 OC 命名为 `TINY Polar Courier Reconnected`。从钱包菜单 **Disconnect**，再点 **Export & Complete**。实测只打开 **Demo wallet**，没有最终成品弹窗，**Download PNG**、**Recipe JSON**、**Player Complete** 都不可用。未连接时实时预览暂时不显示 Pack Gear，草稿仍记录 `gear=PACK-ARCHIVE`。 [断开后 Player](round-2-screens/03-disconnected-player.jpg) · [点导出后的钱包选择](round-2-screens/05-wallet-required.jpg)

比较断开前和点击 **Export & Complete** 进入钱包选择后的浏览器数据。附件从 IndexedDB 的 `ac-so-local-files-v1/files` 读取，请求和 Soul 从本地账本计数。断开后没有发出导出文件，也没有进入能够写入 PNG 的 Complete 流程。

| 实测数量 | 断开前 | 断开后点 Export & Complete | 重连并完成两段确认后 |
| --- | ---: | ---: | ---: |
| 本地附件 | 1 | 1 | 2 |
| 账本未引用的附件 | 0 | 0 | 0 |
| 请求 | 2 | 2 | 3 |
| Soul | 3 | 3 | 4 |

## 重连、回执与同一 Soul 的衣柜

1. 在 **Demo wallet** 选回 **OC Owner**，仍在 `#/ac/player/MAKER-TINY/v1`。再次点 **Export & Complete** 并下载两种文件。Pack Gear 恢复渲染，Recipe 的 Maker 版本和所有部位选配与断开前一致。断开前和重连后的 PNG 字节一致，SHA-256 均为 `5ebf13ca67be728b43a2ac5ae102c931dd2e707004c3bf762cdca12110ce8006`。 [重连成品](round-2-screens/06-reconnected-preview.jpg)
2. 点击 **Player Complete**。在 `REQ-00105` 先确认 **Store the selected OC artwork and content**（0.04 demo USDC），到 **1 of 2 confirmed** 时尚未创建这个 Soul。再确认 **Complete OC and create Soul**（0.06），返回 **2 of 2 confirmed**。从 **Saved requests** 重开 `REQ-00105`，仍显示 `SOUL-00106`、`OC-00106` 和两条回执 `REQ-00105/1/1`、`REQ-00105/2/1`。 [存储](round-2-screens/06b-reconnected-storage.jpg) · [发行](round-2-screens/07-reconnected-issuance.jpg) · [重开的原请求](round-2-screens/07b-reconnected-receipt.jpg)
3. 从回执点 **My Souls → TINY Polar Courier Reconnected → Manage → Wardrobe → Open Wardrobe**，进入 `#/so/wardrobe/SOUL-00106`。衣柜为 **Permanently enabled**，Body 为 Arctic Vanguard B，Gear 为 Archive Expedition Pack，修订 1 的画面与最终成品一致。展开 **Soul and source details**，显示同一个 `OC-00106`、`SOUL-00106 / STATE-00106` 和 `MAKER-TINY · V1`。**View original export** 可以打开原成图。 [装备槽和成品](round-2-screens/08-same-soul-wardrobe.jpg) · [身份和来源](round-2-screens/08b-wardrobe-source.jpg)

## Personal Join 独立补验

1. 保持 **OC Owner**，从 Soulidity 的 **+ New → Personal Join** 进入，页面提示需要 **NFT Holder**，没有 Continue 按钮。切换 **NFT Holder** 后，空选点 **Continue** 会要求选 NFT。 [钱包限制](round-2-screens/09-join-wallet-gate.jpg)
2. 选 **TINY Starfarer Original**（`NFT-STARFARER-001`），点 **Continue → Load sample content → Continue**。预览确认原 NFT 和持有人，再点 **Review fees & continue**，依次确认 **Review storage cost** 和 **Issue Soul layer**。`REQ-00107` 返回 `SOUL-00108` / `OC-00108`。点 **View Soul**，详情显示 **Personal Join** 来源、原 NFT ID 和 **NFT Holder** 持有人。 [原 NFT 预览](round-2-screens/10-join-nft-preview.jpg) · [关联详情](round-2-screens/11-join-soul-detail.jpg)
3. 两个钱包的 My Souls 分别显示本钱包新资产。回到 NFT Holder 的 Personal Join，只能重开 **Last completed Personal Join**，无法对同一原 NFT 再发一次。 [重复进入](round-2-screens/12-join-duplicate-block.jpg)

本次本地浏览器复验通过，候选提交的 16 项模型测试也全部通过。

## 扩展包购买与复验补记

2026-11-09 · 独立构建 `7ec8ccf`，基于总任务的 `ffcd748`。使用两个全新 Chrome 配置跑 1440 × 1000 和 390 × 844，另用独立配置验证双标签页与 Personal Join。实际加载的 `app.js` SHA-256 为 `3670ab3fd4b2c5100cecf62dc1166dfb6ac9630b1bf8451e8b02e4ec3a2c17f7`。 [本地 Player V1](http://127.0.0.1:8792/#/ac/player/MAKER-TINY/v1)

捏咔通过独立 DLC 卡片展示扩展包，详情可查看包含的部件，购买权限和装载是分开的动作。Player 对应采用包卡、内容详情、钱包确认和包内选用。付款使用本地 demo 钱包。 [捏咔 DLC 功能演示](https://www.neka.cc/posts/neka-introduce-dlc) · [捏咔付费 DLC 说明](https://docs.neka.cc/pricing/notice)

| 验收点 | 浏览器实测 | 截图 |
| --- | --- | --- |
| 未购买可看内容 | `Expansion Packs` 显示包的缩略图和一次性价格。打开 `Pack details` 可查看样式预览、对应部位和 Complete 规则。未取得权限时样式没有选用按钮。 | [可选包卡](round-2-dlc-screens/01-available-packs.jpg) · [购买前详情](round-2-dlc-screens/02-preview-and-fees.jpg) |
| 完整购买和回跳 | Amber 和 Blue 的一次性购买分别为 2.00 和 3.00 demo USDC。取消审核时余额及权益不变，随后从包详情续签同一请求。收据发放 `PASS-00106` 和 `PASS-00108`。`Return to V1 Player` 回到原版本的对应包，草稿和画布与购买前一致，Gear 仍是 Phantom Scope B。 | [钱包审核](round-2-dlc-screens/03-purchase-review.jpg) · [收据及回跳](round-2-dlc-screens/04-purchase-receipt.jpg) · [原 Gear](round-2-dlc-screens/05-base-gear-retained.jpg) |
| 独立选用与费用 | `Show Pack Styles` 打开单独的包样式区。选用前草稿无变化，应用只替换对应 Gear。Components 继续显示 Maker 的部件和已装备来源。两包都买但未使用时，Complete 两段为 0.04 + 0.06。只预览 Blue 时显示其 2.50 附加费。最终只选 Amber，完成两段为 0.04 + 1.56，账本只记录 Amber 使用一次。 | [390px 包内选用](round-2-dlc-screens/06-mobile-pack-style.jpg) |
| 断开、重连与同一 Soul | 断开后尝试导出只打开钱包选择，两种下载和 Complete 均不可用，附件仍为 3 份，孤立附件为 0。重连 **OC Owner** 后，PNG 和 Recipe JSON 各自与断开前逐字节一致。PNG SHA-256 为 `5ebf13ca67be728b43a2ac5ae102c931dd2e707004c3bf762cdca12110ce8006`。`REQ-00111` 两段确认后发行 `SOUL-00112` / `OC-00112`，从回执进入同一个 Soul 的 Wardrobe。此时本地 4 份附件全部被账本引用。 | [断开时钱包门槛](round-2-dlc-screens/07-disconnected.jpg) · [重连成品](round-2-dlc-screens/08-reconnected-preview.jpg) · [第二段确认](round-2-dlc-screens/09-issuance.jpg) · [同一 Soul 衣柜](round-2-dlc-screens/10-same-soul-wardrobe.jpg) |
| 双标签页 Complete · 仍复现 | 两个标签页对同一草稿近同时点击 Complete。共用 `REQ-00101`，只发行一个 `SOUL-00102`，但 IndexedDB 写入两份 PNG，发行后仍有一份没有账本引用。 | [双页请求](round-2-dlc-screens/11-concurrent-review.jpg) |
| Personal Join 独立入口 | 新账本通过 Personal Join 角色入口进入，NFT Holder 为 `NFT-STARFARER-001` 完成两段确认，打开 `SOUL-00102`。详情显示原 NFT，返回入口可重开结果，同一原 NFT 在账本只对应一份 Soul。该编号来自与并发检查不同的浏览器账本。 | [Personal Join 成功页](round-2-dlc-screens/12-personal-join.png) |

最终构建通过 19 项模型测试，以及 Player、Pack Author、Personal Join 三条入口的浏览器检查。
