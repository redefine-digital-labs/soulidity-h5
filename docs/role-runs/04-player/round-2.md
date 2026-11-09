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
