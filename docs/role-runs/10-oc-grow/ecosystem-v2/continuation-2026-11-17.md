# 10 · 2026-11-17 补验与接续

已用本地验收清单原始 JSON 核对全部 53 行，并为角色 10 的责任线与上下游加了索引。新增 **S08.06、S08.07、W13.08、W13.09、W13.10** 共 26 屏，可逐步点击并展开对应 H5 实拍。[清单映射](coverage.md#2026-11-17--53-项验收清单映射) · [逐屏旅程](journeys.md#2026-11-17-接续分镜) · [集成交接](handoff.md#2026-11-17--接续状态)

## 构建与运行入口

| 构建 | 证据与定位 |
| --- | --- |
| 发布基线 `05c0cea16454531ff5a633e914e33830e9aaf287` | 从该提交的 `dist/` 在本机 `127.0.0.1:8862` 提供静态文件。[代码](https://github.com/redefine-digital-labs/soulidity-h5/tree/05c0cea16454531ff5a633e914e33830e9aaf287) · [发布记录](https://github.com/redefine-digital-labs/soulidity-h5/blob/cc5cf99f71f1ae359f617a3e1f972f538744a93d/docs/role-runs/publication-05c0cea.json) · [运行 JSON](2026-11-17/05c0cea.json) |
| 集成中间提交 `7ec8ccf563d8dc33e53a6f9ec73333f5277afd2f` | 从本地集成分支该提交的 `dist/` 在 `127.0.0.1:8863` 提供静态文件，已含 `c2d9bb6` 的独立装备改动。[运行 JSON](2026-11-17/7ec8ccf.json) |
| 冻结源 `7ff640852ada1efd62ec36f37b5b1da9411e75ae` | 用集成提交 `727ee8b` 的冻结记录比对归档 SHA-256 和历史夹具 SHA-256。从原冻结压缩包另解包到本地 `127.0.0.1:8865`，应用、主题、角色目录、索引、manifest、生态入口及索引七项 HTTP 200 指纹全部一致。[冻结记录](2026-11-17/freeze.json) · [角色入口复跑](2026-11-17/7ff6408-role-entry.json) · [四条业务路径](2026-11-17/7ff6408.json) · [版本矩阵和历史撤销](2026-11-17/7ff6408-version-and-legacy.json) |

三个构建的根 HTML、`app.js` 和 `theme.css` 均以 HTTP 200 读回，SHA-256 在运行 JSON 的 `build` 中。Chrome 157 使用 H5 模拟钱包。四条路径各用空白浏览器上下文，从下列真实站内画面开跑，用 UI 提交及刷新，并核对模拟账本的准确 ID、费用或版本。所有回执编号只在各自运行内比较。桌面截图为 1440px，自上传搭配补手机 390px 与 320px。独立 A02/A03 和生产链／Blob 验收仍待执行。 分镜的全部 26 屏、动作链接和实拍展开在 1440、390、320px 另外检查。

| 覆盖项 | 精确入口 |
| --- | --- |
| J02 / C06 · 私有自上传与挂牌时权限 | `/?journey=10-oc-grow#/so/create/create` |
| C01 · 付费 Pack 与 Soul 成交 | `/?journey=09-resale#/so/pack/PACK-ARCHIVE` |
| C02 · 发布 V2 和旧 V1 Soul | `/?journey=03-maker#/ac/maker/MAKER-TINY` |
| J04 / C03 · External Product 和实例 | `/?journey=05-item-author#/ac/items/MAKER-TINY/v1` |

## J02、C06 · 自上传、部分确认恢复与挂牌

冻结包的角色 10 集成用例另从创建起点复跑，读回 SOUL-00102、MAKER-00109 和 LOOK-00112。下列角色补验使用各自空白账本。[角色入口结果](2026-11-17/7ff6408-role-entry.json)

1. OC Owner 自建 `SOUL-00102` 并按同 ID 管理。先在上传衣柜预审返回，确认开关未生效。再在 `REQ-00103` 只确认第一段存储、取消审阅并刷新。从 Resume original request 回到同一未完成请求，检查仅有一张阶段回执，完成第二段后显示 Permanently enabled。同一 State 为 `STATE-00102`，私有来源为 `MAKER-00104 V1`，默认 Teal 换成 Amber。保存 `REQ-00106`，刷新解锁得到 Amber Studio，当前画布与换装后相等，原成图与启用前逐像素相等。[阶段恢复](2026-11-17/7ff6408-J02-permanent.jpg) · [390px](2026-11-17/7ff6408-J02-saved-390.jpg) · [320px](2026-11-17/7ff6408-J02-saved-320.jpg)
2. `REQ-00108` 确认挂牌 12 demo USDC。衣柜的 Equip selected 禁用，原持有人仍可对同一 Soul 追加并读回 Memory 1（`REQ-00109`）。My Souls 同行有 Manage 与 Manage listing。撤单 `REQ-00111` 后刷新前衣柜为空，重新穿戴 Amber 并刷新读回 revision 4。[挂牌期间的 Memory](2026-11-17/7ff6408-C06-listed-memory.jpg) · [权限分镜](prototype/index.html#S08.06/1)
3. 私有自用完成后，另走可选发布 `REQ-00113`，进入精确 `MAKER-00104 V1` Item Studio。基线显示 External Products are disabled，创建审阅禁用。中间提交和冻结包允许 Maker Creator 对该 Release 的 Signal 槽发布 `PRODUCT-00115`，通过 `REQ-00116` 给 OC Owner 发出 `ITEM-00117`。从 My Souls → Components → View → Wayfinder · Studio Notes · Wardrobe → Equip component 真正装备；刷新后同一个 Soul、State、原图及 V1 来源保留，装备 revision 5。[实例穿戴](2026-11-17/7ff6408-J02-same-uploaded-source-item.jpg) · [两版分镜](prototype/index.html#S08.07/1)

## C01 · 付费 Pack、附加、挂牌与交割

三个构建均从 OC Owner 购买 `PACK-ARCHIVE`，4 demo USDC 得到钱包 `PASS-00102`。另确认 `REQ-00103` 附加到 `SOUL-DEMO-TINY`，从 Gear 实际穿戴并以 `REQ-00105` 保存私有搭配。挂牌 `REQ-00107` 确认时 Gear 清空，附加引用保留。Market Buyer 以 14 demo USDC 成交（`REQ-00108`），同一 Soul ID、封面、原成图及 Maker V1 绑定延续，持有期变为 1，旧附加和私有库清空。买家从成交页开衣柜，实际穿戴 Phantom Scope B 并刷新读回。卖家切回时只能从钱包的 Packs 查询原 Pass，无法把买家 Soul 当作自己的应用目标。买家钱包没有卖家 Pass。[卖家原搭配](2026-11-17/7ff6408-C01-saved.jpg) · [买家使用](2026-11-17/7ff6408-C01-buyer-use.jpg) · [卖家 Pass](2026-11-17/7ff6408-C01-seller-pass.jpg) · [分镜](prototype/index.html#W13.08/1)

## C02 · Maker 发布 V2，旧 Soul 继续使用 V1

三个构建均以 Maker Creator 从 Commerce 填 Access fee 2.35 和 Player Complete fee 0.25（demo USDC），在 `REQ-00101` 完成两段发布，模拟实际收取 0.04 和 0.06 demo USDC，打开 `/ac/player/MAKER-TINY/v2`。切 OC Owner 管理 `SOUL-DEMO-TINY`，工作台同时显示当前绑定 V1、已发布 V2。穿戴 V1 的 Phantom Scope B 后刷新，读到 revision 2，V1、封面及原成图不变。冻结包额外复跑集成的 `03-maker` 分支。V2 中付费授权 `REQ-00102` 且 Complete 得 `SOUL-00104`。V1 测 `PACK-ARCHIVE`／`ITEM-00110`，V2 测 `PACK-00106`／`ITEM-00114`。旧衣柜仅列 V1 Pack，V2 Item 禁用，实际穿戴 V1 Item 并刷新。仍可补 V2 新 Soul 对 V1 实例的反向匹配。[版本分开显示](2026-11-17/7ff6408-C02-version.jpg) · [旧 V1 读回](2026-11-17/7ff6408-C02-v1-readback.jpg) · [V1 装备实例跨版本读回](2026-11-17/7ff6408-C02-v1-soul-equipped-after-v2.jpg) · [分镜](prototype/index.html#W13.09/1)

## J04、C03 · 控制者、退出和独立转让

三个构建都以 OC Owner 建目标 `MAKER-TINY V1`、Gear 槽的 External `PRODUCT-00102`，把独立 Item 发给 OC Owner，回同一 `SOUL-DEMO-TINY` 确认穿戴，保存私有引用。下表记录基线准入控制与新 Product 归档。冻结包另用历史夹具核对迁移。

| 构建与专项结果 | 事件顺序 | 实拍 |
| --- | --- | --- |
| `05c0cea` C03 基线通过 | 待准入时禁发行 → Maker Creator 准入 `REQ-00103` → 发行 `ITEM-00105`（`REQ-00104`）并穿戴 → Maker Creator 撤销 `REQ-00109` → 刷新时同实例与画布保留 → 卸下 `REQ-00110` → Select Style 和私有搭配的装备审核禁用，原因是 admission revoked。 | [已装保留](2026-11-17/05c0cea-C03-retained.jpg) · [再装门禁](2026-11-17/05c0cea-C03-reapply-blocked.jpg) |
| `7ec8ccf`／`7ff6408` 新 Product 归档预检通过 | 外部创建后可发行，无 Maker 的 Review revocation → 发行 `ITEM-00104`（`REQ-00103`）并穿戴 → Product 控制者归档 `REQ-00108` → 刷新时同实例与画布保留 → 卸下 `REQ-00109` → Select Style 和私有搭配的装备审核禁用，原因是 product archived。 | [Maker 界面](2026-11-17/7ff6408-C03-candidate-maker-no-revocation.jpg) · [已装保留](2026-11-17/7ff6408-C03-retained.jpg) · [再装门禁](2026-11-17/7ff6408-C03-reapply-blocked.jpg) |

三个构建均在卸下后把 Item 归还 OC Owner 钱包。再独立挂牌，Market Buyer 支付 6 demo USDC 买入同一 Item，交易审阅仍显示相应的应用限制。核对实例持有人切为 Market Buyer，Product 控制者仍为 OC Owner，原 Soul Gear 仍为空。基线挂牌／成交为 `REQ-00111`／`REQ-00112`，集成版为 `REQ-00110`／`REQ-00111`。[集成版实例成交](2026-11-17/7ff6408-C03-item-trade.jpg) · [分镜](prototype/index.html#W13.10/1)

冻结包另跑集成 `C03` 夹具分支。夹具源为 `05c0cea`，保留旧撤销 `REQ-00108`、原 `PRODUCT-00102`、`ITEM-00105` 和 `SOUL-DEMO-TINY`。其 SHA-256 与冻结记录一致。冻结包刷新保留原 Gear，卸下后原 Item 返回原钱包。槽与发行审核均按历史 Revoked 禁用。独立转卖 `REQ-00113` 后，Market Buyer 在自己实际完成的 `SOUL-00111 / MAKER-TINY V1` 上仍看到同一拒绝原因。中间提交 `7ec8ccf` 的放置条件缺少历史撤销检查，冻结源已补上。角色 06／发布还需核对退役审核的历史查询和生产谱系。[旧装](2026-11-17/7ff6408-C03-old-equipment-preserved.jpg) · [卸下](2026-11-17/7ff6408-C03-removed-and-reinstall-blocked.jpg) · [禁新发](2026-11-17/7ff6408-C03-revoked-issuance-blocked.jpg) · [兼容买家禁再装](2026-11-17/7ff6408-C03-compatible-new-holder-still-blocked.jpg) · [迁移分镜](prototype/index.html#W13.10/7)

## 仍待独立验收与发布

- A02/A03 使用冻结记录的同一归档，在新浏览器账本从角色目录重跑，保留准确入口和证据。上传、成交和装备结果在角色 10 的账本内复验通过。
- J17 Physical 涉及独立发行、资格验证、消耗及链外履约。冻结 H5 可跑上面的独立 Component 路径。Physical 仍缺候选部署与可签样例，由 17 和发布接续。[角色 17 交接](https://github.com/redefine-digital-labs/soulidity-h5/blob/0ce36b0ef65d1146f53308b6ffb7e472f52511a9/docs/role-runs/17-component-trader/ecosystem-v2/handoff.md)
- J13 的私有内容可接工作台复验。公开 Showcase 仍缺可执行发布及撤回，以及素材资格和控制权随交易的规则；继续由产品与集成裁定。生产冷读另需真实 Gate、Walrus／Seal 和可用权限。[Showcase 分镜](prototype/index.html#W14.01/1)
