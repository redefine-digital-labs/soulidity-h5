# 04 Player 第一轮实走

2026-11-09 · Soulidity H5 **v1.3.1** · 基线 `4709aaa` · Chrome 156，1440 × 1000。私有线上入口只读打开，显示 TINY man、`MAKER-TINY` V1、`Personal use` 和 `0.00 demo USDC` 访问费。下文的购买、确认、发行与截图均来自独立本地 Chrome 配置，使用模拟钱包和浏览器本地存储。 [私有 Player V1 入口](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/ac/player/MAKER-TINY/v1)

在本工作树根目录运行静态服务器，以新的 Chrome 配置打开同一个本地 origin。保留该配置以复查请求、成品和装备修订。ID 是这次空白配置的实测值。 [本地 Templates](http://127.0.0.1:8764/#/ac/templates) · [本地 Player V1](http://127.0.0.1:8764/#/ac/player/MAKER-TINY/v1)

```sh
python3 -m http.server 8764 --bind 127.0.0.1 --directory dist
```

| 演示钱包 | 本轮用途 |
| --- | --- |
| **OC Owner**（`player`，`0xa1a1a1a1…a1a1a1`） | 主旅程。接受发布版 Maker 许可，购买 Pack 访问权，创建并持有 OC Soul |
| **NFT Holder**（`nft`，`0xb2b2b2b2…b2b2b2`） | 补验 Personal Join。持有 `NFT-STARFARER-001`，也用来核对 Player 请求的签署限制 |

## Player · 已通过主旅程

| 步骤 | 复现操作与实测验收点 | 截图 |
| --- | --- | --- |
| 1. 发布版许可 | 在 Templates 的钱包菜单切到 **OC Owner**，打开精确的 `#/ac/player/MAKER-TINY/v1`。许可窗显示发布者 Maker Creator、版本 1、Personal use、访问费 0。点击 **Start making** 后可选配和导出。 | [许可](01-player-license.jpg) |
| 2. 选配与访问权 | 在 **Components** 选 **Body → Arctic Vanguard B → Default**。购买前 **Gear** 列表里没有 Pack 样式，**Expansion Packs** 显示 **Access required**。点击 **Get access · 4.00 demo USDC → Approve and continue**，请求 `REQ-00101` 发放 `PASS-00102`。点 **Return to original page → Expansion Packs**，状态变为 **Eligible**。点 **Show Pack Styles → Archive Expedition Pack → Pack Style**，Gear 叠加到预览。 | [购买前](02-player-pack-locked.jpg) · [选配后](03-player-styles.jpg) |
| 3. 身份和成品 | **Identity** 中填写 OC Name 为 `TINY Polar Courier`、Description 为 `A courier from the Polar Gate.`。**Soul Content** 中填写 Persona 为 `An archive courier who keeps a record of every lost route.`、Initial memory 为 `First patrol: recovered a signal at the Polar Gate.`。在 **Export & Complete** 保留 **Original size** 与默认背景，分别下载 `TINY Polar Courier.png` 和 `oc-recipe.json`。PNG 为 800 × 800，和最终预览一致。Recipe 记录 `MAKER-TINY` V1、`body=b`、`gear=PACK-ARCHIVE`。下载后资产列表里还没有这个 OC。 | [成品预览](04-player-final-preview.jpg) |
| 4. 存储与发行 | 点击 **Player Complete**。在 `REQ-00103` 审批 **Store the selected OC artwork and content**（0.04 demo USDC），进度为 1/2，尚无 Soul。第二段 **Complete OC and create Soul** 为 0.06。此时切到 **NFT Holder**，界面只提示切回准备请求的钱包，审批按钮消失。切回 **OC Owner**，选择 **Sign · result unknown → Approve and continue → Query original transaction**。原请求变为 **2 of 2 confirmed**，回执为 `REQ-00103/1/1` 和 `REQ-00103/2/1`。Maker 和 Pack 的单次 Complete 附加费均为 0，Pack 的 4.00 访问费已经单独结算。 | [存储](05-player-storage.jpg) · [发行](06-player-issuance.jpg) · [待回查](07-player-issuance-unknown.jpg) · [成功回执](08-player-receipt.jpg) |
| 5. Soul 与持有列表 | 成功页返回 `SOUL-00104`、`OC-00104`。分别点 **Open in Soulidity** 和 **My Souls → TINY Polar Courier → Manage**，都能打开同一 Soul。详情显示 **OC Owner**、来源 Animacraft、Maker `MAKER-TINY · V1`。在 **Soul Character**、**Memory** 页签读回上述内容。 | [My Souls](09-player-my-souls.jpg) · [同一 Soul](10-player-wardrobe-tab.jpg) |
| 6. 衣柜 | 从同一 Soul 点 **Wardrobe → Open Wardrobe**，绑定 `MAKER-TINY · V1`，状态 **Permanently enabled**，修订 1 的当前装备与成品一致。点 **View original export** 核对原成图，再切回 **View current appearance**，在 **Equipment slots → Body → Maker and attached Pack Styles** 选 **Archive Courier A**，对比当前装备和试穿。点 **Review & apply look → Review equipment request → Approve and continue**，`REQ-00105` 仍返回 `SOUL-00104`。关掉 Chrome 后以同一配置重开，当前装备为 Body A、原 Pack Gear，修订 2。**View original export** 仍能打开 Body B 的原成图。 | [衣柜页签](10-player-wardrobe-tab.jpg) · [试穿对比](11-player-wardrobe-try-on.jpg) · [冷重开修订 2](11b-player-wardrobe-reopened.jpg) |

本轮下载的 PNG 与衣柜读取的本地原成图字节一致，SHA-256 为 `5ebf13ca67be728b43a2ac5ae102c931dd2e707004c3bf762cdca12110ce8006`。装备确认前后，原成图引用与 Soul / OC / State ID 一致。

## NFT Holder · 独立 Personal Join 补验通过

1. 在 Soulidity 顶部点 **+ New → Personal Join**。使用 **OC Owner** 时出现 **Personal Join uses the demo NFT Holder wallet**，无法继续。 [本地 Personal Join](http://127.0.0.1:8764/#/so/create/join) · [钱包限制](12-join-wallet-gate.jpg)
2. 切换为 **NFT Holder**。空选点 **Continue** 会提示选择 NFT。选 **TINY Starfarer Original**（`NFT-STARFARER-001`），点 **Continue → Load sample content → Continue**。**Ready to Join** 同时显示原 NFT ID、原封面和 NFT Holder。 [原 NFT 预览](13-join-original-preview.jpg)
3. 点 **Review fees & continue**，分别审批 **Review storage cost**（0.04）和 **Issue Soul layer**（0.06）。`REQ-00106` 返回 **Personal Join · Success**。点 **View Soul** 到 `SOUL-00107` / `OC-00107`，Overview 显示 **Personal Join** 来源和原 NFT ID，持有人为 **NFT Holder**。该详情沿用原 NFT 封面。 [关联详情](14-join-soul-detail.jpg)
4. 在两个钱包的 My Souls 分别检查持有列表，NFT Holder 下显示 `SOUL-00107`，OC Owner 下显示 `SOUL-00104`，两条新资产记录按钱包分开。用 NFT Holder 再开 Personal Join，只能打开 **Last completed Personal Join**，同一原 NFT 没有再次发行入口。 [重复进入](15-join-duplicate-block.jpg)

## 待第二轮复验

- **断开钱包后的 Pack 导出与存储。** 以 OC Owner 完成上述 Pack OC 后，在结果页点 **Return to Player → Export & Complete → Start another OC**，保留样式，随后用钱包菜单 **Disconnect**。基线仍可打开 **Export & Complete**，导出的 PNG 少了 Pack Gear，`oc-recipe.json` 却仍记录 `gear=PACK-ARCHIVE`。此时点 **Player Complete**，会弹出 **Demo wallet**，没有新增请求或 Soul，但 IndexedDB 的 `ac-so-local-files-v1/files` 多出一张未被账本引用的 PNG。第二轮按相同步骤核对 PNG 与 Recipe 对应同一套可用样式，并在点击前后比较附件数、请求数和 Soul 数。重连 OC Owner 后再核对 Pack Gear、原 V1 和正常的两段确认。 [有 Gear 的成品](04-player-final-preview.jpg) · [断开后的成品](16-player-disconnected-export.jpg) · [重连提示](17-player-disconnected-wallet-prompt.jpg)
- **重新验证交接与角色隔离。** 用新配置重走步骤 4–6，在发行段切错钱包再切回，查询原请求。核对成功页、My Souls、衣柜的 Soul ID 一致，冷重开后仍可分别读取原成图和修订 2。另从 **+ New** 走 Personal Join，核对 OC Owner 被拦、NFT Holder 的原 NFT ID 和重复入口限制。

本地 `npm test` 共 16 项通过。浏览器主旅程和断开钱包补验均用本地静态构建，截图直接从实际页面采集。原界面参照见 [角色旅程总图](../../../ROLE-JOURNEYS.md)。
