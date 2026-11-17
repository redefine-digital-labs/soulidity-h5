# 13 · 成员衣柜、装备与 Pack 交接 · 2026-11-17

从 11 月 15 日的未完成节点继续。新实跑使用只读 H5 05c0cea16454531ff5a633e914e33830e9aaf287，发布记录 cc5cf99。app.js 与角色目录返回 HTTP 200。应用 SHA-256 为 7fffc3ae87fc4492d6b918b9573d908a128b7a6d795853acf499ec94b69873ca，目录 HTML 为 2d5c76e952445f9014d5066ed06f11e0513243f8f2f78d88c6a7820ae16683fb。1440 和 390 各自从角色 13 的 **打开 H5 起点** 开新账本，自动进入 OC Owner。320 附查撤销后重新装备的禁用状态和页面宽度。浏览器通过 H5 操作形成回执，读取本地演示账本核对对象归属。个别指定 Product、Studio 或 Wardrobe 的复查使用已取得的精确 ID，完整菜单往返留给候选独立复验。[H5 入口](http://127.0.0.1:8913/journeys/index.html#13-collection-author) · [两轮宽度的对象和回执](continuation-evidence-2026-11-17.json)

## Q04.06 · 从自上传成员到实际装备

1. OC Owner 从创建入口先发行空系列 COLL-00102，再从 **Add member** 发行封面成员 TINY Relay Surveyor，SOUL-00104。系列与成员各扣 0.10 demo USDC，两个确认请求分别为 REQ-00101 和 REQ-00103。**View member Soul → Set up wardrobe** 在该对象内上传原 800×800 基底和两个独立 Signal PNG，配置同尺寸固定层、Signal 可换槽、允许独立 Item 和 Open 准入。[永久开启审核](screens/continuation-2026-11-17/1440-01-permanent-review.png)
2. **Review wardrobe setup → Create Soul equipment** 签前能退出。OC Owner 完成 REQ-00105，费用为 0.04 存储加 0.06 启用。回执 **Open Wardrobe** 打开同一 Soul。**Publish wardrobe source** 用 0.10 另行发布绑定的 MAKER-00106 V1。此处实际换装资格来自该发布版，Collection 身份和新增权限分别核对。
3. Market Buyer 从 **Item Studio** 在精确 V1 和 Signal 槽上传 PNG。REQ-00108 发布 PRODUCT-00109，费用 0.12。切 OC Owner 在 Product **Review open admission** 确认 0.04。切回 Market Buyer，在 **Review issuance** 指定 OC Owner，REQ-00111 付 0.04，得到独立实例 ITEM-00112。[Product 审核](screens/continuation-2026-11-17/1440-02-product-review.png) · [收件人审核](screens/continuation-2026-11-17/1440-03-recipient-review.png)
4. OC Owner 在 **My Souls → Components → View** 核实例 ID，点 **TINY Relay Surveyor · Wardrobe → Select Style → Equip component**。REQ-00113 付 0.02。刷新后原成员 Signal 槽仍显示 Field Signal，实例 ID 和拥有者正确。选样式窗口可 Cancel；取消与成功的装备占用要分别保留。[实际穿戴](screens/continuation-2026-11-17/1440-04-item-equipped.png) · [逐屏原型](prototype/index.html#Q04.06/1)

## Q04.07 · Maker V2 发布后，V1 成员和已撤销实例

OC Owner 从原 Maker workspace 发布 V2（REQ-00114，0.10），读回 MAKER-00106 有 V1/V2，SOUL-00104 仍绑定 V1。V1 和 V2 的 Pack 在各自 Studio 发布，原成员 Wardrobe 只提供 V1，V2 Pack 页无该成员的 Wardrobe 入口。随后在 V1 Product 用 **Review revocation → Continue to wallet review** 确认 0.04。刷新同成员仍看到已装 ITEM-00112 和撤销提示。可以用 **Unequip Signal** 付 0.02，装备槽清空、Item 仍属 OC Owner，**Select Style** 被禁用。320 仍能读到拒绝状态，390 有留图。验收要分别检查已装留存、退出成功、再次放置受限、Wallet Item 保留。该成员实例转售及跨版 Item 实例由 06、07、17 接续。[V2 回执](screens/continuation-2026-11-17/1440-05-maker-v2.png) · [V2 Pack 无原成员入口](screens/continuation-2026-11-17/1440-11b-v2-pack-no-target.png) · [撤销后已装](screens/continuation-2026-11-17/1440-09-revoked-equipped.png) · [390 卸下后](screens/continuation-2026-11-17/390-10-revoked-unequipped.png) · [逐屏原型](prototype/index.html#Q04.07/1)

## Q04.08 · 付费、附加、实际使用和转手

| 时间点 | 角色和动作 | 费用、状态与下一步 |
| --- | --- | --- |
| 发布 | Market Buyer 在原 Pack Studio 对 MAKER-00106 的 V1/V2 各上传一个 Signal 种类并发布。05c0cea 中 OC Owner 各确认一次 **Review Pack admission**。 | V1 PACK-00118、V2 PACK-00121，各发布 0.08、准入 0.03。实际父版是精确绑定。[原 Studio 报价](screens/continuation-2026-11-17/1440-11-pack-publication.png) |
| 买资格 | OC Owner 从原成员 **Browse Pack access → Open Pack offer → Review Pack purchase** 确认 REQ-00123。 | 付 4，取得 PASS-00124。已购时同一 Soul 的附加列表为空，当前槽仍空。[购买](screens/continuation-2026-11-17/1440-12-paid-access.png) · [有资格但未附加](screens/continuation-2026-11-17/1440-12b-purchased-unattached.png) |
| 附加与实装 | **Open Wardrobe · TINY Relay Surveyor → Attach Pack definition**，再选 **Pack Signal V1 → Equip selected**。 | 附加 0.02、保存装备 0.02。附加完成时仍空槽，装备确认和刷新后读出 V1 效果。无 Player Complete 次数扣减。[实际装备](screens/continuation-2026-11-17/1440-13-v1-pack-equipped.png) |
| 挂牌 | OC Owner 从 **My Souls → Owned → Sell** 核同一 Soul 与卸装，输入 12。 **Continue to wallet review** 后确认 REQ-00127。 | 挂牌费 0.02，槽被卸下，附加仍在卖方当前持有期。未确认时可取消，已有装备保留的独立验证见 Q04.03。[卖家确认页](screens/continuation-2026-11-17/1440-14-seller-disclosure.png) |
| 交割 | NFT Holder 从 **Buy Soul → Prepare purchase request** 确认 REQ-00128，**View asset → Open Wardrobe**。 | 付 12，收同一 SOUL-00104、COLL-00102 成员关系及永久 Wardrobe，仍绑定 MAKER-00106 V1。成交后附加清空，独立 Item 和付费 Pass 留 OC Owner。Creator 和 Right holder 仍是 OC Owner。[买家确认页](screens/continuation-2026-11-17/1440-15-buyer-disclosure.png) |
| 双向使用结果 | NFT Holder 用原 V1 的 **Amber Signal → Equip selected** 真实换装并刷新。换回 OC Owner 从 **My Souls → Pack access** 查原 Pass，再开旧 Wardrobe。 | 买家保存装备 0.02。卖方能看到已购 Pack，旧衣柜直链受持有人门禁限制。[390 买家实际使用](screens/continuation-2026-11-17/390-17-buyer-actual-use.png) · [卖家 Pass](screens/continuation-2026-11-17/1440-18-seller-pass.png) |

Q04.08 的报价页在 05c0cea 说明独立 Item 和付费 Pass 留卖方，并说明买方开启新私有搭配库。仍缺成交时清除本期 Pack 附加的明确说明。当前规则依据为 05c0cea H5 实跑与版本内结算逻辑，接续 08/09/18 时要核实际版本的购买资格、历史附件和保留的访问。真实生产规则由相应团队确认。[逐屏原型](prototype/index.html#Q04.08/1)

## 集成提交 7ec8ccf 的定向诊断

在独立 8914 服务使用 7ec8ccf563d8dc33e53a6f9ec73333f5277afd2f 的 app.js、theme.css 和根 HTML，复用 05c0cea 的旅程目录与素材。app.js 的 SHA-256 为 3670ab3fd4b2c5100cecf62dc1166dfb6ac9630b1bf8451e8b02e4ec3a2c17f7。该诊断记录集成开发中的行为，用于安排下一轮复验。

- **External Item 和 Pack 原准入路径发生变化。** 1440 实测 Market Buyer 可在发布 Product 后直接发行 ITEM-00111 给 OC Owner，Pack 发出即 Published。Product 控制者暂停后，刷新仍保留已装项，卸下后 Select Style 禁用，实例保留原钱包。此处测试的是暂停而不是历史 Maker 撤销。C03 仍需验证历史撤销实例如何迁移。[直接发行画面](screens/draft-7ec8ccf/1440-03a-issue-without-admission.png)
- **C01 交付文案比实际结果少。** 1440 重新实跑 V1 付费、附加、实装和交割。OC Owner 的 PASS-00121 和 Item 保留，NFT Holder 读回原 SOUL-00104、V1 及永久衣柜并重新换装。成交清空本期附加。卖方报价仍显示哪些槽会卸下，但省去了原来的付费 Pass 说明。买方报价只明确同一 Soul 进入 Owned 及保留原画。交付前的逐项说明尚未覆盖实际状态变化。[卖方报价](screens/draft-7ec8ccf/1440-14-seller-disclosure.png) · [买方报价](screens/draft-7ec8ccf/1440-15-buyer-disclosure.png) · [买方实装](screens/draft-7ec8ccf/1440-17-buyer-actual-use.png)
- **J11 两项旧缺陷仍可独立复现。** 390 的容量账本里，Wayfinder 已签后，通过另一条 Add member 发行未挂牌的独立成员，最后一席被占。原签名查询因已满停在 3/4。另一全新账本从空系列正常补员，没有在途批次，依然能用 1 demo USDC 随发行挂牌，系列底价为 4。两个实验各有各的系列和请求，演示序号可能重合。[容量争用](screens/draft-7ec8ccf/390-Q02.12-capacity.png) · [底价绕过](screens/draft-7ec8ccf/390-Q03.06-floor.png)

新全站冻结包、入口指纹、迁移规则、历史撤销夹具和独立验收结果仍待集成交接。11 月 15 日留下的截图记录了此前发行/穿戴/撤销与购 Pack 的进度；11 月 17 日的两个新账本已完成交割和双向读回。[集成接续条件](handoff.md)
