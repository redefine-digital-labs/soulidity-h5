# 02 · 2026-11-17 创建、永久衣柜与兼容实例

角色 02 从 `ebf7bb6` 续做。用户以 OC Owner 上传原画后，原生 `SOUL-00102` 在 Owned 收件。此后同一 Soul 开启永久衣柜，最后穿戴 Market Buyer 为它绑定的精确版本和槽发行的 `ITEM-00112`。角色 07 从装备收件入口实际穿戴，角色 10 从自己的管理入口重开并读回同一实例。

- 产品基线为 `7ff640852ada1efd62ec36f37b5b1da9411e75ae`，冻结记录 `727ee8b`。归档 SHA-256 为 `a3da3f8687fd4df6978df1bedf869e307644f21635953165efcde01891457181`。将冻结包提取到独立目录，在 `http://127.0.0.1:8954/journeys/index.html#02-uploader` 点击情境入口。HTTP 应用、样式、入口、目录和制品清单的指纹与冻结记录一致。
- Chrome 157.0.8103.79 的 1440 × 960、390 × 844 分别用新浏览器账本实跑。另在 320 查永久开启确认。素材取自项目，文本为合成输入。每个账本的便于演示的序号相同，随机 Part ID 各自记录。
- 此包保留历史的装备钱包归属与付费 Pack 规则。本轮证据用于验证同一对象、版本兼容、实装与交接。新版归属与成交复验按 [11-17 已定规则](https://github.com/redefine-digital-labs/soulidity-h5/blob/6942c3c/docs/ecosystem-roles/Soul-Pack-%E8%A1%A3%E6%9F%9C%E4%B8%8E%E4%BA%A4%E5%89%B2.md) 和 [交接](handoff.md#2026-11-17-接续) 执行。

| 阶段 | 钱包、动作、结果 | 原型与画面 |
| --- | --- | --- |
| S01.01 首次接收 | OC Owner 上传并裁切封面，上传 `soul.md`、`memory.md`，两段确认 `REQ-00101`。从 My Souls → Owned 点 Manage，核对 `SOUL-00102 / OC-00102 / STATE-00102`。卡外只有 Manage 和 Sell。 | [同一 Soul](prototype.html#s02-external-start) |
| S02.10 后开永久衣柜 | Wardrobe → Set up wardrobe，上传 800 × 800 固定底图和 Teal、Amber，设置 Trail signal 槽。Back → Save and exit 保留草稿，账本无新增请求或费用。原对象在 `REQ-00103` 的 0.04 存储确认后仍未启用，0.06 的第二段才绑定 `MAKER-00104 · V1`。 | [永久确认](prototype.html#s02-external-enable) · [320 宽度](2026-11-17/m-02-review-permanent-320.jpg) · [存储](2026-11-17/d-03-layer-storage.jpg) |
| S02.07 / S02.09 衣柜实用 | 在同一 Soul 替换 Amber、卸空、重穿 Teal，每步刷新可读。修订 1→2→3→4。固定层、公开封面和永久衣柜保留。角色 10 的目录接续能找到原 Soul，可下载原 `soul.md` 并核对创始记忆正文。 | [已装 Amber](2026-11-17/m-05-equipped.jpg) · [空槽](2026-11-17/m-06-empty.jpg) |
| S02.11 来源限制 | 私有 V1 可使用上传的内含样式。私有阶段的衣柜不提供装备发行入口。OC Owner 自愿从 Publish wardrobe source 确认 `REQ-00108`，激活原绑定 V1。回执进精确 Item Studio，独立 Base 因 V1 的 `itemAssetization=false` 无法审核。较旧 `05c0cea` 的 External 禁用记录继续留作历史。 | [私有来源](prototype.html#s02-external-private) · [Base 门禁](prototype.html#s02-external-base) |
| S02.12 兼容发行 | 切 Market Buyer，在同一 Maker V1 选 External Item、Trail signal、匹配画布的 PNG。两段确认 Product `PRODUCT-00110`（`REQ-00109`，0.04＋0.06 demo USDC）。然后用独立发行请求 `REQ-00111` 给 OC Owner 交付 `ITEM-00112`，费用为 Market Buyer 的 0.04。 | [Product 审核](prototype.html#s02-external-product) · [发行回执](prototype.html#s02-external-receipt) |
| S02.12 角色 07 接装 | 从 05→07 的目录接续点进入 Components。入口保留 Market Buyer，该钱包查不到发给别人的实例。主动切 OC Owner，打开 `ITEM-00112`。兼容入口只列原上传 Soul，未列钱包中的 TINY。Select Style 后 Soul 未变化，Equip component 才保存。刷新后读到同一实例，修订 5，回执 `REQ-00113` 收 0.02。 | [兼容入口](prototype.html#s02-external-match) · [试穿](prototype.html#s02-external-preview) · [实装](prototype.html#s02-external-worn) |
| S02.09 角色 10 重开 | 从 02→10 的目录接续，保留 OC Owner。My Souls → Owned → Manage → Wardrobe → Open Wardrobe，原 ID、V1、Trail signal 和已装实例仍相同，修订 5。 | [角色 10 结果](prototype.html#s02-external-role10) |

同一个已发布上传 V1 支持 External 兼容发行这件事在两套账本均已验证。精确的 Release 和槽以当次收件回执为准。当前实跑没有把私有上传默认公开，也没有以 TINY 装备代替自上传来源的实例。手机与桌面各保留全程原图，方便按原位置核对。[指纹、回执及截图 SHA-256](2026-11-17/evidence.json)
