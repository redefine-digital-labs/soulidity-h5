# 全站 H5 · 第二轮独立复验

2026-11-09 · 从 [总入口](http://127.0.0.1:8759/journeys/index.html) 打开修订冻结包。18 个角色的主线和可见结果均已复走。浏览器使用独立本地账本，交接双方在同一浏览器上下文核对实际资产、请求和钱包。支付与权限均为演示。

| 冻结产物 | 值 |
| --- | --- |
| 候选提交 | `e272e25c77d5982c87e3b03c18e0b6afb172f670` |
| `app.js` SHA-256 | `5bbd450ddd3c977b6ca2c5f067bf6ee0f89761112d4d7368f0c985441151b687` |
| `theme.css` SHA-256 | `5d6a3eff0f99c62d626590ca358fa11565839be574debbec1ef57f0969427ff3` |
| `journeys/index.html` SHA-256 | `2d5c76e952445f9014d5066ed06f11e0513243f8f2f78d88c6a7820ae16683fb` |
| `journeys/catalog.json` SHA-256 | `a2b53b5c21039ae7962ce8c3b611cb617201ec029f077b95e8a6026a435e7a9e` |
| `journeys/manifest.json` SHA-256 | `be435864623d35bb57416e10404a556b59e6b8da4fec249d9d54a1a71b688f70` |
| 预览归档 SHA-256 | `d26eaf114500c55c7710cd5a1de05becfbcb96d468a1e12589af8c1cb2a08bf3` |

[冻结指纹](integrated-round-2/freeze.json) · [挂载清单 v1.0.0](integrated-round-2/manifest.json) · [逐角色读回](integrated-round-2/product-round-2.json) · [逐链接检查](integrated-round-2/entry-checks.json)

## 逐角色结果

| 角色 | 状态 | 本轮操作和可见结果 | 实跑图 |
| --- | --- | --- | --- |
| 01 · 已连接钱包的访客 | 通过 | Market Buyer 在 Wayfinder 练习替换和卸下，挂牌账本保持原值。买入后为同一 Soul 永久开启衣柜，原封面保留。 | [同一 Wayfinder 衣柜 · 320](integrated-round-2/01-visitor-same-wayfinder-permanent-320.png) |
| 02 · 上传者 | 通过 | 裁切本地 PNG 后立即继续，实际存入新 Soul。给同一 Soul 配对齐底图与两款 PNG，永久开启并刷新读回 Amber。 | [替换后读回 · 390](integrated-round-2/02-uploader-same-soul-replacement-390.png) |
| 03 · Maker 作者 | 通过 | 为 TINY Maker 发布 V2，从回执打开精确 V2，在许可弹窗切 OC Owner 并完成新 Soul。原 Starfarer 的衣柜仍能从来源详情打开 V1。 | [V2 许可钱包切换 · 320](integrated-round-2/03-maker-wallet-switch-in-pinned-license-320.png) · [旧 Soul 的 V1 来源 · 390](integrated-round-2/03-maker-old-v1-after-v2-390.png) |
| 04 · Player | 通过 | 在精确 V1 取得 Archive Pack，选用 Gear、下载实际 PNG 并 Complete，打开同一 OC 的衣柜。 | [成品衣柜 · 390](integrated-round-2/04-player-v1-pack-oc-in-wardrobe-390.png) |
| 05 · 装备作者 | 通过 | 发布 External Product，经 Maker 对同一 V1 Gear 认证后，切回 Product 控制钱包将独立 Item 发行给 OC Owner。 | [发行回执 · 390](integrated-round-2/05-item-author-receipt-to-recipient-390.png) |
| 06 · Maker 准入审核者 | 通过 | 核对 Product、V1 和部位后认证。撤销时持有人仍能读回旧装扮，卸下后重装被拦截，Item 仍在钱包。 | [认证结果 · 390](integrated-round-2/06-reviewer-certified-product-390.png) · [卸下后限制 · 320](integrated-round-2/06-reviewer-revoked-item-retained-in-wallet-320.png) |
| 07 · 装备持有人 | 通过 | 从 OC Owner 的 Components 打开回执中的 Item，取消试穿后正式穿戴。刷新读回同一 Gear、Item ID 和立绘。 | [装备结果 · 320](integrated-round-2/07-wearer-issued-item-equipped-320.png) |
| 08 · Pack 作者 | 通过 | 设置访问费、Complete 费用、免费额度和总上限，发布到 V1。经准入后让买家取得同一 pass 并选用实际样式，首次免费 Complete。 | [选样后的成品衣柜 · 390](integrated-round-2/08-pack-author-authored-style-on-new-soul-390.png) |
| 09 · 二手 Soul 买家 | 通过 | 改价使旧报价失效并保持零收据。用新价取得同一 Starfarer、原成图及永久 V1 衣柜，保存并刷新读回买家自己的搭配。 | [买家新搭配 · 320](integrated-round-2/09-resale-same-soul-new-buyer-look-320.png) |
| 10 · 自用 OC 养成者 | 通过 | 从上传者交接到同一个 Soul，先后保存 Amber 与 Teal。重新应用旧搭配，切错钱包验证私有库隐藏，切回后读到原搭配。 | [私有搭配 · 390](integrated-round-2/10-oc-grow-private-look-reapplied-390.png) |
| 11 · 已有 OC 迁移者 | 通过 | 坏文件替换时拦截旧候选。手动映射正确 JSON，另传封面，发行后在同一 Soul 展开来源文件及跳过字段。 | [映射溯源 · 320](integrated-round-2/11-oc-import-mapped-fields-from-correct-source-320.png) |
| 12 · 将现有 NFT 关联为 Soul 的持有人 | 通过 | 错钱包看不到 NFT 选项。NFT Holder 完成后读回同一原 NFT 及新 Soul，在私有 Memory 检查权限，再从 Personal Join 打开既有结果。 | [原 NFT 读回 · 320](integrated-round-2/12-nft-join-original-nft-retained-320.png) |
| 13 · Collection 系列发行者 | 通过 | 通过目录文件控件发行两位成员并转让 Right。切回创建者实际补发第三位，核对各自 Soul ID 和原 Collection。 | [Right 交接后补发 · 390](integrated-round-2/13-collection-author-third-member-after-right-transfer-390.png) |
| 14 · Collection Right 经营者 | 通过 | 买入刚发行的 Right，验证经营钱包无 Add member。独立成员卖给 NFT Holder 后，Right 持有人收到并提取 0.60 demo USDC。 | [版税到账 · 390](integrated-round-2/14-collection-right-independent-member-royalty-390.png) |
| 15 · 获邀追加记忆的人 | 通过 | 持有人只授予 Append Memory，受邀钱包确认写入，既有内容仍受限。持有人能读到新增正文，撤销后追加入口消失。 | [仅追加权限 · 320](integrated-round-2/15-memory-collaborator-append-without-read-320.png) |
| 16 · 获权或付费的内容读者 | 通过 | 单独授予 Memory 后可读追加过的正文。随后以 3.25 demo USDC 购买 3 小时 Character，下载正文，切到 NFT Holder 验证限制。 | [付费后读回 · 320](integrated-round-2/16-content-reader-paid-character-and-scoped-memory-320.png) |
| 17 · 独立装备买家与转卖者 | 通过 | 买入并实装同一独立 Item，确认原子卸装和挂牌，再转卖给 NFT Holder。原 Soul 和未动的 Gear 保留，买家详情说明兼容衣柜前提。 | [新钱包收到 Item · 320](integrated-round-2/17-component-trader-new-holder-incompatible-320.png) |
| 18 · Soul 卖家 | 通过 | 核对 Body 和 Gear 卸下范围，取消后装备仍在，正式挂牌后撤单、再挂及改价。交割后卖家读回独立 Item、Pack pass、历史搭配回执和提取结果。 | [卖家到账 · 390](integrated-round-2/18-soul-seller-seller-withdrawal-after-handoff-390.png) |

## 导航与权限复核

- 入口的 18 个场景起点、141 屏及图片、22 处交接、47 条唯一 H5 链接都在浏览器打开。交接使用源步骤的提示和同一浏览器账本，跨角色继续使用刚确认的对象。复核了 Product → Maker → Product 控制者 → 收件钱包，Pack → Maker → Player，卖家 → 买家 → 同一衣柜，持有人 → 追加协作者／独立读者，以及 Collection 发行者 → Right 持有人。入口末屏逐角色检查 320px、390px，产品结果按场景留存 320px 或 390px 实拍，检查页宽没有横向溢出。 [桌面入口](integrated-round-2/entry-desktop.png) · [320px 交接入口](integrated-round-2/entry-mobile-320.png) · [390px 交接入口](integrated-round-2/entry-mobile-390.png)
- Soulidity 桌面导航顺序是 Market、Community、My Souls、+ New、Docs。Animacraft 是 Templates、Creator Studio、Docs。对照原 v1.4 提交，`dist/assets` 原素材无 Git 差异。Maker 与 Pack 继续使用 Parts、画布和原素材，封面继续使用原裁切控件。 [导航记录](integrated-round-2/brand-and-navigation.json) · [Soulidity 手机菜单](integrated-round-2/navigation-soulidity-320.png) · [Animacraft Maker](integrated-round-2/navigation-animacraft-1440.png)
- 角色起点在 H5 演示账本选择对应钱包，具体步骤和交接沿用当前账本。动态资产通过刚生成的回执或钱包定位。历史报告保留各自审计环境和目标设计。站内入口与候选业务实跑使用同源链接。更新后的总入口直接链接本记录。上表的入口文件指纹记录本轮实际复验的冻结包。

## 冻结包修订与复跑

旧冻结包 `4aac8eb` 中，裁切弹窗关闭后立即继续可能早于封面存储完成。Maker 回执打开精确版本时，许可弹窗遮住钱包入口，关闭弹窗会回 Templates。修订包 `e272e25` 等待封面存储后关闭弹窗，并允许在许可里直接切演示钱包。第二轮在修订包重新执行 18 个角色，并单独核对立即继续和切钱包后保持 V2。 [旧裁切状态](integrated-round-2/previous-cover-advance.png) · [旧 Player 许可](integrated-round-2/previous-player-license.png) · [修订后的 V2 许可](integrated-round-2/03-maker-wallet-switch-in-pinned-license-320.png)

复验使用 `JOURNEY_FAST_CROP=1 node qa/journey-entry-round-2.mjs docs/role-runs/integrated-round-2/freeze.json`。入口复查使用 `JOURNEY_URL=http://127.0.0.1:8759/ node qa/journey-entry.mjs`。
