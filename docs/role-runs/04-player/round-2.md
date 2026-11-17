# 04 Player 第二轮复验

## 2026-11-17 · 总任务冻结包 `fa692e8`

用归档 `preview.tar.gz` 启动独立本地服务 `127.0.0.1:8934`。归档 SHA-256 为 `f3c874086a654c85add32692402f0603e16638cb7681260b6c750a99bcdc452c`。已核对归档 352 个文件及七项 HTTP 指纹，实际加载的 `app.js` SHA-256 为 `d46ba3e3a9fda10750becf9acf6043ffb57df8dab7919bfe00f0cfd2fabb23e0`。使用独立 Chrome 157 上下文，桌面 1440 × 1000、手机 390 × 844。表中编号来自独立的演示账本。候选的 20 项模型测试通过。 [冻结清单](https://github.com/redefine-digital-labs/soulidity-h5/blob/7acdf16/docs/role-runs/integration/ecosystem-v2/soul-pack/freeze.json) · [归档校验](round-2-frozen-fa692e8/freeze-readback.json) · [浏览器读回](round-2-frozen-fa692e8/core/readback.json)

| 复验项 | 实际结果 | 截图 |
| --- | --- | --- |
| 断开钱包时导出 | 断开后点 **Export & Complete**，页面打开钱包选择。PNG、Recipe JSON、Complete 入口均不可用。两种下载、附件和请求的增量均为 0，草稿仍保留 Arctic Vanguard B 与 Phantom Scope B。 | [桌面断开](round-2-frozen-fa692e8/core/1440-02-disconnected.jpg) · [手机断开](round-2-frozen-fa692e8/core/390-02-disconnected.jpg) |
| 重连时 PNG 与 Recipe JSON | 重连 **OC Owner** 后，两种文件各自与断开前逐字节一致。800 × 800 PNG 的 SHA-256 为 `178eabb46c6cff2472bea552918f8adae2966b919e9deb6481ba4c0d5ecf7aec`，Recipe JSON 为 `accff21a1283425ebe4cbddd30a61e8a08ed7af95effeac61f3f32615c0c5ddf`。Recipe 的 Maker 版本和七个部位与 Complete 请求一致，衣柜原图引用的 PNG 也与下载相同。 | [导出预览](round-2-frozen-fa692e8/core/1440-01-connected-export.jpg) |
| 单页 Complete 与同一 Soul | `REQ-00101` 先确认存储（0.04 demo USDC），此时尚未发行。再确认发行（0.06），得到 `SOUL-00102 / OC-00102`，回执为 `REQ-00101/1/1` 和 `REQ-00101/2/1`。从回执经 **Open in Soulidity → Open Wardrobe** 进入同一 Soul，Body 与 Gear 均符合导出。写入 1 份 PNG，孤立 0 份。 | [存储审核](round-2-frozen-fa692e8/core/1440-03-storage-review.jpg) · [发行审核](round-2-frozen-fa692e8/core/1440-04-issuance-review.jpg) · [回执](round-2-frozen-fa692e8/core/1440-05-receipt.jpg) · [同一 Soul 衣柜](round-2-frozen-fa692e8/core/390-06-same-soul-wardrobe.jpg) |
| 双页 Complete · **仍复现** | 同浏览器两页打开同一草稿并近同时提交，共用一个请求并只发行一个 Soul，IndexedDB 有 **2 份 PNG，其中 1 份无账本引用**。审核时和两段确认后数量相同。普通近同时点击曾有一次只写一份，第二次复现两份。让两页的画布编码都完成后再同时放行回调，也复现两份。源码先存 PNG，再创建或复用当前请求。 | [共享请求](round-2-frozen-fa692e8/core/race-overlap-01-shared-request.jpg) · [第二标签页同一回执](round-2-frozen-fa692e8/core/race-overlap-secondary-02-same-receipt.jpg) |
| Personal Join 独立入口 | 新浏览器上下文进入 Personal Join。OC Owner 无法继续。换 **NFT Holder**，选择 `NFT-STARFARER-001` 并通过两段确认，进入 `SOUL-00102`。详情显示原 NFT。返回入口可从 **Open latest result** 重开原请求，账本只有一次关联。 | [钱包门槛](round-2-frozen-fa692e8/core/join-01-wallet-gate.jpg) · [原 NFT 预览](round-2-frozen-fa692e8/core/join-02-original-nft.jpg) · [Soul 与原 NFT](round-2-frozen-fa692e8/core/join-03-soul-and-source-nft.jpg) |

### 付费 Pack 购买和选用

捏咔将包卡、部件详情和装载分开，付费主题包获得授权后才可装载。基础部件仍在原作品里。Player 采用相同的可浏览、购买、手动选用顺序，付费权限绑定到指定的兼容 Soul。 [捏咔扩展包演示](https://www.neka.cc/posts/neka-introduce-dlc) · [捏咔收费说明](https://docs.neka.cc/pricing/notice) · [捏咔创作说明](https://docs.neka.cc/en-US/tutorial/DLC)

- **冻结包实测。** 未购买可查看 Archive Expedition Pack 缩略图、Gear 样式和价格。用基础部件先完成 V1 Soul（0.04 + 0.06 demo USDC），从衣柜回到指向该 Soul 的商品页。购买审核可取消，切错钱包不能签，签后结果未知时查原单才生成一条 4.00 回执 `REQ-00103` 和 `PASS-00104`。付款前后 Gear 都是 Archive Visor A。手动选用后只替换 Gear，其他槽和 Player 草稿保持原搭配。第二只同钱包 V1 Soul、错版本和错钱包都无法使用这笔购买。V2 Maker 的 2.35 许可与两段 Complete 费用分别有回执。 [购买前详情](round-2-frozen-fa692e8/pack/1440-02-player-preview.jpg) · [钱包审核](round-2-frozen-fa692e8/pack/1440-03-soul-purchase-review.jpg) · [购买回执](round-2-frozen-fa692e8/pack/1440-05-pack-receipt.jpg) · [手机选用](round-2-frozen-fa692e8/pack/390-06-paid-style-equipped.jpg) · [两端账本读回](round-2-frozen-fa692e8/pack/results.json)
- **补上的续接。** 冻结包从商品去创建时漏带 Pack ID，Complete 后需要绕回衣柜再选商品。补丁 `6b1eb3af67fee32d3d00224f6e0dca79b4a49b03` 保留 Maker、版本和 Pack ID。对于仍可售且适配的 Pack，完成页显示 **Continue to Pack offer** 并预选刚创建的 Soul。用另一套本地构建在桌面和手机完整跑通审核、付款回执、打开衣柜、手动选用，确认付款不替换原 Gear，手动选用只替换 Gear，Player 草稿保持原搭配。 [桌面续接](round-2-frozen-fa692e8/pack-continuation/1440-02b-continue-to-pack.jpg) · [手机续接](round-2-frozen-fa692e8/pack-continuation/390-02b-continue-to-pack.jpg) · [手机购买审核](round-2-frozen-fa692e8/pack-continuation/390-03-soul-purchase-review.jpg) · [补丁构建读回](round-2-frozen-fa692e8/pack-continuation/results.json)
- **同一冻结包交接。** C01 买家接手同一 Soul、原 Pass、实穿和收纳，卖家仍可查取回件及原回执。C03 买家继承历史已穿戴实例，主动拆下后无法再装。 [角色复跑](round-2-frozen-fa692e8/handoff/results.json) · [独立验收](https://github.com/redefine-digital-labs/soulidity-h5/blob/5945b45/docs/role-runs/journey-entry/ecosystem-v2/evidence/frozen-fa692e8/README.md)

从本角色工作树复跑导出、Complete 与 Personal Join。目标为按冻结清单核验后解压并独立提供的静态站点。Pack 走 `b550e1c` 的 `qa/player-paid-pack.mjs`，可设 `JOURNEY_QA_FREEZE` 读取并核对同一冻结清单。

```sh
PREVIEW_URL=http://127.0.0.1:8934/ JOURNEY_QA_OUTPUT=outputs/player-round-two \
  node qa/player-round-two.mjs
```

## 2026-11-09 · 历史记录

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
