# 修订候选 081a373 · 独立第二轮审计

2026-11-09 · **18 条主线完成，候选仍有两处 P1 阻断。** 负访问费可以发布但买家无法购买。目录从 Maker 作者交接到 OC Owner 后指向看不到作者回执的 Saved requests。

从 [冻结 H5 总入口](http://127.0.0.1:8763/journeys/index.html) 开始。每组流程使用新的 Chrome 浏览器上下文，需要交接时在同一组中实际切演示钱包。Chrome 版本为 156.0.8078.80。下列结果和实拍均来自本次修订候选。

| 冻结项 | 核对值 |
| --- | --- |
| 产品 Git | `081a3733889ada6d2f61fe540edd98f2bb7b3225` |
| 第一轮报告提交 | `2959578` |
| `app.js` SHA-256 | `521a40a82379f1f5755812fb3170b3e5d221fa1a2cc7a837766b5b5148a0956a` |
| `theme.css` SHA-256 | `5d6a3eff0f99c62d626590ca358fa11565839be574debbec1ef57f0969427ff3` |
| `journeys/index.html` SHA-256 | `2d5c76e952445f9014d5066ed06f11e0513243f8f2f78d88c6a7820ae16683fb` |
| `journeys/catalog.json` SHA-256 | `30816d5cd09d8237a72992e4fa220f9de3822423c92279d2d446e16a5af1a502` |
| `journeys/manifest.json` SHA-256 | `67a831de35f969a8008f2f039b4d673ac29cc497993b507e71f315a53c1faee2` |
| 归档 SHA-256 | `134af0cc44ca6c7e7561ad037c070578a6bbd87cf1e8b66e44faf6ef78e5de3b` |

[冻结清单](follow-up-081a373-round-2/freeze.json) · [五项服务指纹、归档和 756 项入口文件读回](follow-up-081a373-round-2/fingerprint-readback.json) · [逐角色读回与截图索引](follow-up-081a373-round-2/product-round-2.json) · [入口检查](follow-up-081a373-round-2/navigation/entry-checks.json)

## 角色 03 的专项阻断

| 验收项 | 实测结果与影响 | 本次证据 |
| --- | --- | --- |
| **IR-M03-01 · P1 · 负访问费进入已发布版本** | Maker Creator 在 Commerce 填 Access fee 为 `-1`。预检允许继续，两段确认后 `REQ-00101` 发布 `MAKER-TINY · V2`，发布数据保留 `-1`。Market Buyer 从精确 V2 点击 Get Maker access，`REQ-00102` 确认失败，显示 Insufficient demo balance or invalid quote。没有付款收据，买家余额为 100.00。此发布版本的访问购买被阻断。 | [负价通过预检 · 390](follow-up-081a373-round-2/03-maker-negative-access-preflight-390.png) · [V2 发布回执](follow-up-081a373-round-2/03-maker-negative-access-published-390.png) · [买家失败 · 320](follow-up-081a373-round-2/03-maker-negative-access-buyer-failure-320.png) |
| **IR-M03-02 · P1 · 目录的 Maker → Player 接续无法完成** | 在另一组会话正常发布 V2。按目录角色 03 的回执步骤进入角色 04，依提示切 OC Owner 并点击当前步骤入口，落到 `#/requests`，看不到 Maker Creator 的 `REQ-00101`。直接打开该回执只显示切换准备钱包，回执隔离正确。实测绕行是切回 Maker Creator，从回执打开精确 V2，再在 Player 许可中切 OC Owner，成功完成 V2 Soul。 | [目录所给入口与钱包](follow-up-081a373-round-2/03-maker-directory-handoff.png) · [OC Owner 实际落点 · 320](follow-up-081a373-round-2/03-maker-handoff-buyer-saved-requests-320.png) · [直接打开回执的权限提示 · 320](follow-up-081a373-round-2/03-maker-direct-receipt-wallet-gate-320.png) · [可行的 V2 Player 切钱包路径](follow-up-081a373-round-2/03-maker-wallet-switch-in-pinned-license-320.png) |

两个 `REQ-00101` 属于不同的独立会话。角色 03 的常规发布与 Player 主线已实跑完成。上面的 P1 分别针对无效价格进入发布版本和目录交接路径。

## 18 条主线

| 角色 | 本轮读回 | 实拍 |
| --- | --- | --- |
| 01 访客 | Wayfinder 练习替换和卸下期间账本保持原值。买入同一 Soul，永久开启衣柜并保留原封面。 | [衣柜](follow-up-081a373-round-2/01-visitor-same-wayfinder-permanent-320.png) |
| 02 上传者 | 本地封面裁切后立即继续，同一 Soul 开启衣柜并刷新读回 Amber。 | [换装](follow-up-081a373-round-2/02-uploader-same-soul-replacement-390.png) |
| 03 Maker 作者 | 正常发布 V2 并经作者回执进入精确 Player，旧 Starfarer 仍绑定 V1。专项阻断见上。 | [旧版读回](follow-up-081a373-round-2/03-maker-old-v1-after-v2-390.png) |
| 04 Player | 取得 V1 Pack、下载 PNG、完成角色并进入该 OC 的衣柜。 | [V1 成品](follow-up-081a373-round-2/04-player-v1-pack-oc-in-wardrobe-390.png) |
| 05 装备作者 | Market Buyer 从已认证的 V1 Product 发行 Item，回执显示 Issued to OC Owner。由 OC Owner 点击目录的当前步骤入口，在 Components 打开同一 Item。 | [发行回执](follow-up-081a373-round-2/05-item-author-receipt-to-recipient-390.png) |
| 06 Maker 准入审核者 | 认证同一 Product 后由作者发行。撤销后从收件钱包 Components 找到同一 Item，详情显示装备所在 Soul。经 My Souls 进入该 Soul 衣柜，卸下后不能重装，Item 仍在原钱包。 | [撤销后仍显示所在 Soul](follow-up-081a373-round-2/06-reviewer-revoked-item-shows-equipped-soul-320.png) · [卸下](follow-up-081a373-round-2/06-reviewer-revoked-item-retained-in-wallet-320.png) |
| 07 装备持有人 | 取消试穿保持原值，正式穿戴后刷新读回同一 Gear 和独立 Item。 | [穿戴](follow-up-081a373-round-2/07-wearer-issued-item-equipped-320.png) |
| 08 Pack 作者 | 写入独立的未发布 Maker 草稿名，OC Owner 打开 V999 只看到不可用及公开 V1 按钮。点击公开 V1 后完成发布、准入、购买和首次额度内 Complete。 | [V999 · 320](follow-up-081a373-round-2/08-pack-author-v999-public-fallback-320.png) · [新 Soul](follow-up-081a373-round-2/08-pack-author-authored-style-on-new-soul-390.png) |
| 09 二手 Soul 买家 | 从原待签报价发现现价 12.25，旧签名按钮消失。在 320px 直接点击 Review updated quote，从当前资产重开报价并成交。旧单零收据，买家在同一 V1 衣柜保存自己的搭配。 | [旧单现价提示 · 320](follow-up-081a373-round-2/09-resale-stale-quote-before-any-approval-320.png) · [重审按钮 · 320](follow-up-081a373-round-2/09-resale-direct-requote-button-320.png) · [买家搭配](follow-up-081a373-round-2/09-resale-same-soul-new-buyer-look-320.png) |
| 10 自用 OC 养成者 | 在上传者交接来的同一 Soul 保存并重套两套私有搭配，切错钱包时列表隐藏。 | [搭配](follow-up-081a373-round-2/10-oc-grow-private-look-reapplied-390.png) |
| 11 已有 OC 迁移者 | 先填写旧身份和内容，再换损坏 JSON。继续被拦截，账本清空旧姓名、简介、封面、角色、记忆、技能及映射。有效 JSON 重新映射后发行，来源只向持有人展示。 | [旧来源清空](follow-up-081a373-round-2/11-oc-import-old-source-cleared-320.png) · [新映射](follow-up-081a373-round-2/11-oc-import-mapped-fields-from-correct-source-320.png) |
| 12 NFT 持有人 | 错钱包无法选择原 NFT。NFT Holder 的审核、发行回执和结果均读到 `NFT-STARFARER-001`，重开流程只得到原绑定。 | [发行回执中的原 NFT](follow-up-081a373-round-2/12-nft-join-original-nft-on-issuance-receipt-320.png) · [绑定结果](follow-up-081a373-round-2/12-nft-join-original-nft-retained-320.png) |
| 13 Collection 发行者 | 两位待创建成员被无效替换目录清空，继续被拦截。重新上传有效目录后签发成员，Right 转手后原作者补发第三位。 | [旧批次清空](follow-up-081a373-round-2/13-collection-author-invalid-batch-clears-members-320.png) · [第三位成员](follow-up-081a373-round-2/13-collection-author-third-member-after-right-transfer-390.png) |
| 14 Collection Right 经营者 | 买入 Right 后没有 Add member，成员独立转手后经营者收到并提取 0.60 demo USDC。 | [版税](follow-up-081a373-round-2/14-collection-right-independent-member-royalty-390.png) |
| 15 记忆追加者 | 持有人授予单独追加权限，追加者可以写入，不能读取原记录。持有人读回新增正文，撤销后追加入口消失。 | [权限范围](follow-up-081a373-round-2/15-memory-collaborator-append-without-read-320.png) |
| 16 内容读者 | 独立读权限可以读取记忆。另购买 Character，下载正文，切到未授权钱包后内容受限。 | [付费正文](follow-up-081a373-round-2/16-content-reader-paid-character-and-scoped-memory-320.png) |
| 17 独立装备买家与转卖者 | 实装后原子卸下并转卖同一 Item，原 Soul 及未动的 Gear 保留，新持有人得到独立 Item。 | [Item 归属](follow-up-081a373-round-2/17-component-trader-new-holder-incompatible-320.png) |
| 18 Soul 卖家 | 实走撤单、再挂、改价和交割。原卖家读回独立 Item、Pack pass、历史回执及收益提取。 | [到账](follow-up-081a373-round-2/18-soul-seller-seller-withdrawal-after-handoff-390.png) |

## 导航与窄屏

入口复查了 18 个启动钱包、141 屏及图片、22 处目录交接和 46 条唯一 H5 链接。产品实走 15 处交接，其中角色 03 的目录落点按专项记录判定。320px 和 390px 下逐角色检查入口，产品结果及专项记录各有窄屏实拍，采集页面没有横向溢出。Soulidity 桌面保持 Market、Community、My Souls、+ New、Docs 顺序，手机展开保留各创建入口顺序。Animacraft 保持 Templates、Creator Studio、Docs 顺序。 [桌面入口](follow-up-081a373-round-2/navigation/entry-desktop.png) · [320px 入口](follow-up-081a373-round-2/navigation/entry-mobile-320.png) · [390px 入口](follow-up-081a373-round-2/navigation/entry-mobile-390.png)

本轮可用下列命令复跑。产品脚本对 P1 阻断返回非零退出码，角色结果和专项结果分别写入报告。

```sh
JOURNEY_REVISED_CHECKS=1 JOURNEY_FAST_CROP=1 node qa/journey-entry-round-2.mjs docs/role-runs/follow-up-081a373-round-2/freeze.json
JOURNEY_URL=http://127.0.0.1:8763/ node qa/journey-entry.mjs
```
