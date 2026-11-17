# 06｜Pack 和装备准入、复核与撤销

2026-11-17 冻结收口。C03 的同一旧夹具在 fa692e8 已验证保留穿戴、卸下禁装、旧 Product 禁新发及兼容直发。下文 11 月 15 日记录保留当时的实际结果。 [C03 标准与两轮证据](c03/README.md)

2026-11-15 第一轮角色审计。新版从公开 Maker 版本和兼容 Slot 直接发布。05 继续发行独立 Item，08 发布 Pack。06 核对来源、旧准入迁移、钱包持有和撤销后使用。历史审批仍可查，原生能力按实际谱系确定。

[逐屏原型](prototype/index.html#I04.08) · [覆盖表](coverage.md) · [集成交接](handoff.md) · [浏览器断言](evidence/browser-results.json)

| 用户目标 | 资产、操作和结果 |
| --- | --- |
| J04 · 发布并真正穿戴 | 作者选择公开 V1/Gear 和相符尺寸 PNG → 发布 Product → 核收件钱包和发行费 → 切收件人从 Components 打开准确 Item → 在同一 Soul Gear 应用并刷新。05 的本地候选夹具为 PRODUCT-00110 → ITEM-00112 → OC Owner → SOUL-DEMO-TINY。独立 Item 的转移不交付 Product 控制权。 [逐屏](prototype/index.html#I04.08/publish) |
| J06 · 付费 Pack 应用 | 08 在原 Pack Studio 选已公开 V1/Gear → 发布确切 Pack → 玩家购买获 Pass → 在匹配 Soul 附加定义 → 选 Gear 并应用。购买、选择、Complete 核价和实际 Gear 各自读回。候选夹具以 08 交接为准。历史 PACK-00105/PASS-00108 的审核、暂停和实装可对照。 [新版原型](prototype/index.html#B04.12/publish) · [历史应用实拍](screens/23-pack-style-applied-390.png) |
| C02 · 新 Maker 下的旧 Soul | 在历史基线用 Market Buyer 发布，Maker Creator 准入，给 OC Owner 发行 ITEM-00105。Maker Creator 发布 V2 后，OC Owner 在 SOUL-DEMO-TINY V1 选择并装备原 Item，刷新读回同一 Gear。历史队列与 V2 衣柜有反例。冻结版仍需补 V2 Pack/Item 对 V1 Soul 的反例和 V1 Pack 正向同夹具。 [旧 Soul 实装](evidence/01-old-v1-soul-wears-after-v2.jpg) · [V2 反向阻断](screens/25-v2-item-excluded-1440.png) |
| C03 · 撤销后退出与原资产留存 | 历史 REQ-00108 撤销 PRODUCT-00102。刷新 Gear 层保留。卸下后 ITEM-00105 仍归 OC Owner，直接重选受阻。把同一账本读入本地候选，产品仍记为 Revoked，却可实际重装并刷新读回。Market Buyer 从同一 Revoked Product 发起 REQ-00111，将新 ITEM-00112 发给 OC Owner。待确定迁移规则并由 07/17 验已发未使用、已装、已卸、转手与旧 loadout。 [历史已装](evidence/02-historical-revoked-retains-layer.jpg) · [历史禁重装](evidence/03-historical-uninstalled-blocked.jpg) · [候选重装](evidence/05-candidate-revoked-item-reinstalled.jpg) · [候选发行成功](evidence/07-candidate-revoked-product-issued.jpg) |
| C01 · Pack 使用后卖 Soul | 已有 Gear 和钱包 Pass → 从同一 Owned Soul 的 Manage 检查装备 → 进入 Sell 确认交割范围 → 双方刷新核同一 ID、资格、附加、当前样式和重用。04/07/08/18/09 共同主验。06 提供 Pack 精确版本和历史准入读回。交割全程尚待同一新冻结夹具。 [交割原型](prototype/index.html#B04.13/seller) |

## 实跑与复现

| 用途 | 精确版本和环境 |
| --- | --- |
| 历史参照 | 05c0cea16454531ff5a633e914e33830e9aaf287，发布记录 cc5cf99f71f1ae359f617a3e1f972f538744a93d。HTTP 应用 SHA-256 为 7fffc3ae87fc4492d6b918b9573d908a128b7a6d795853acf499ec94b69873ca。screens/ 保存 11 月 9 日留下的历史实跑，evidence/ 保存本次对照。 |
| 本地候选 | ffcd748dfe6721bc7f5cddc31fbca86c6624b7b5 的 Git dist。HTTP 应用 SHA-256 为 baa621bac658a587326671a79878098cb67354c1b0baa445c1cf2c024c9186a2。演示环境 8807，新冻结全站交付尚待集成。 |
| 操作 | Chrome 157，历史 1440 × 970，候选 390 × 844。浏览器 UI 创建、准入、发行、穿戴、撤销、卸下，再把同一演示账本复制到候选的新浏览器上下文。替换目标 Product 和 Item 的图像引用为候选提供的同一 PNG 路径。此次读回验证本地演示数据的权限和对象保留。 |

在 06-reviewer 工作树，用三个终端分别启动历史参照、本地候选和原型。

```sh
python3 -m http.server 8806 --bind 127.0.0.1 --directory ../site-coordination/outputs/h5-18-owned-trade-05c0cea/preview
```

```sh
reviewer_candidate=$(mktemp -d)
git archive ffcd748 dist | tar -xf - -C "$reviewer_candidate"
python3 -m http.server 8807 --bind 127.0.0.1 --directory "$reviewer_candidate/dist"
```

```sh
python3 -m http.server 8816 --bind 127.0.0.1 --directory docs/role-runs/06-reviewer/ecosystem-v2
```

本地原型默认展示 C03。复跑执行 node docs/role-runs/06-reviewer/ecosystem-v2/replay.mjs，依赖本仓库 Playwright 与本机 Chrome。打开带对象 ID 的 H5 链接时，先由相应夹具创建对象。 [本地原型](http://127.0.0.1:8816/prototype/index.html#I05.01/check)

[Pack 发布设计图 1440](design-screens/B04.12-publish-1440.jpg) · [C03 对照设计图 390](design-screens/I05.01-candidate-390.jpg) · [发行设计图 320](design-screens/I04.08-issue-320.jpg) · [原型检查结果](evidence/prototype-readback.json)
