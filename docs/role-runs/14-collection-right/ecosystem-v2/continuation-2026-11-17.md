# 角色 14 · 受让者再挂牌与成员衣柜交割

[逐屏原型](prototype/index.html#n-right-relist) · [验收清单映射](acceptance-map-2026-11-17.md) · [运行账本](continuation-2026-11-17.json)

Market Buyer 买入并再次挂牌 `COLL-ARCHIVE`。同一 Collection 的 Wayfinder 先上传真实 PNG 并永久开启衣柜，再独立卖给 OC Owner。买家在同一 Soul 实装并刷新读回。成员买入时 Right 仍挂牌，**0.60 demo USDC** 归当前 Right 持有人 Market Buyer。随后 Market Buyer 撤 Right 挂牌并提取原分成，最终余额 **82.56**。

本轮从上一次交付 `7aaba49d558c925ad41811db995c48034672cb03` 接续。全新 Chrome `157.0.8103.79` 上下文，先用 1440 × 1000，再用 390 × 844 查成员衣柜、权限及收益。实点角色目录 **打开 H5 起点**，自动进入 Market Buyer。只读服务取已发布 H5 `05c0cea16454531ff5a633e914e33830e9aaf287` 对应的 `h5-18-owned-trade-05c0cea/preview`。入口、应用、样式、目录与 manifest 均返回 HTTP 200，散列与发布记录 `cc5cf99` 一致。新冻结候选仍待接收。 [本地角色入口](http://127.0.0.1:8815/journeys/index.html#14-collection-right)

| 情境 | 前提、站内操作和签名 | 可用结果与恢复 |
| --- | --- | --- |
| **Q05.05 · 新 holder 再挂牌** | Market Buyer 从 **Buy Collection Right** 准备并确认 `REQ-00101`，付 18.00，打开 **View Collection Right**。在同一对象上 **List Collection Right**，填 25.00，审核可取消，批准 `REQ-00102` 付 0.02。 | 详情显示 Market Buyer、挂牌价 25.00。切 Maker Creator，仍有 **Add member**，没有该 Right 的改价或撤单。成员仍归 Maker Creator 且独立挂牌。 [新持有人挂牌](prototype/index.html#n-right-relist) |
| **Q06.18 · 同一成员用实际上传开启衣柜** | Maker Creator 从原 Collection 打开 Wayfinder，撤下成员原挂牌 `REQ-00103`，费用 0.02。**Set up wardrobe** 上传原包的 `oc-wayfinder.png`，另加同尺寸的 `signal-teal.png` 和 `signal-amber.png`。启用衣柜，把 **Signal overlay** 设为 **Wardrobe Slot**。**Review wardrobe setup** 核对 ID 和永久性提示。先点 **Back**，账本仍未开启，再确认原对象的 `REQ-00104` 两阶段 0.04 + 0.06。 | 原封面保留，同 Soul 绑定上传产生的 `MAKER-00105 · V1`。进入 **Open Wardrobe** 后将当前 Teal 换为 Amber，确认 `REQ-00106` 扣 0.02，刷新有 **Current · Amber signal**。 [上传](prototype/index.html#n-upload) · [永久开启确认](prototype/index.html#n-permanent-review) · [卖家实装](prototype/index.html#n-seller-equipped) |
| **Q06.18 · 成员挂牌与独立交割** | 原成员 holder 从 **My Souls → Owned → Sell** 审核 12.00。卡上两个动作是 **Manage / Sell**。核对清除范围后确认 `REQ-00107`，扣 0.02。**View Wardrobe** 呈只读，槽为空。切 OC Owner，核对同 Soul、绑定 V1 和 Collection 0.60，购买 `REQ-00108`。 | Wayfinder 归 OC Owner，仍属于原 Collection。永久衣柜、原封面、固定底图和绑定 V1 随同一 Soul 读回。上传源仍由 Maker Creator 控制。买家从 **View asset → Open Wardrobe → Teal signal → Equip selected**，`REQ-00109` 扣 0.02，390 宽刷新仍有 **Current · Teal signal**。切回 Maker Creator 或 Market Buyer，原衣柜路由均要求当前成员 owner。 [挂牌范围](prototype/index.html#n-listing-scope) · [买家实际穿戴](prototype/index.html#n-buyer-equipped) · [原钱包门禁](prototype/index.html#n-former-member) |
| **Q06.19 · Right 挂牌不改变当期收益** | Market Buyer 从原 Collection **View royalty activity** 查 `REQ-00108` 对应的 Wayfinder 收益。原 Right 仍挂牌 25.00。回原 Collection **Delist**，确认 `REQ-00110`，费用 0.02，再进 **View royalty activity → Withdraw earnings**，确认 `REQ-00111`。 | 成员买入金额 12.00，Collection 0.60、作者 0.60、卖家 10.50、协议 0.30。Right 撤单后持有人仍为 Market Buyer，待提 0.60 保留，提款成功后待提为 0.00、已提 0.60。刷新后点来源行 **Withdrawn** 打开原回执。OC Owner 仍持成员并保持 Teal，余额 87.98。 [挂牌时分成](prototype/index.html#n-royalty-listed) · [撤单与提款](prototype/index.html#n-withdrawn) |

**差异 I14-07。** 对真实上传图层，H5 的成员挂牌审核以 `part-… · style-…` 列出将卸下的对象，用户在衣柜看到的是 **Signal overlay · Amber signal**。原审核、已卸状态和实际再装备都保留。目标画面复用原弹窗，在同一位置显示槽与样式名。发布版本只读，修复交给集成并回归角色 07、09、18 的同动作。 [原审核与目标对照](prototype/index.html#n-listing-scope)

本轮的 Teal、Amber 为上传的可换样式。独立 Item 的发行和准入、付费 Pack 与会员资格、Maker 发布新版、撤销后历史样式等另由对应主责角色留证。此账本没有这些权利记录。 [跨角色验收项](acceptance-map-2026-11-17.md)
