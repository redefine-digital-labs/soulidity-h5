# My Souls 与 Maker 发布修订 · 77f217c

2026-11-09 · 产品提交 `77f217cb4a671bea0742b696a4fc235cc8f1724d`，基于 `2959578`。本轮用独立归档启动 [8766 总入口](http://127.0.0.1:8766/journeys/index.html)。[冻结清单](portfolio-and-maker-follow-up.json) 与归档一起交给入口任务复验。上一份 `081a373` 的独立报告仍保留原判定。

## 原件与修订

原件 `screens/so43-my-souls.png`、`baseline/so-exact/web/app/my-souls/page.tsx` 的 `SoulCard` 和 `CollectionRowCard` 都是全宽持仓行。Soul 左侧为 44px 方形封面、单一标题与出处，右侧是状态、报价和持有人操作。原版 Owned 显示资产计数。8759 借用市场 `AssetTile`，单笔持仓也只占网格一列，封面大、操作在底栏折行。图像 alt 会在文本摘录中重复名字，可见标题只有一处。修订恢复全宽行、44px 封面、次级 Soul ID 和唯一 Manage 操作。

Collections 原件按创建与购入分组。修订后紧凑展示成员数、版税、权利归属和挂牌。Components 原件的 `owned-equipment-selection.tsx` 以紧凑钱包条目显示实例、持有和装备状态，修订用同类结构展示钱包 Item。旧 Item 详情会为有兼容 Soul 的钱包显示穿戴入口，即使它尚未持有 Item。修订在详情区分非持有人、已挂牌、已装备、Maker 与槽位兼容性。Pack access 已使用无封面凭证条目，原版的 Pack access 参考位于 Wardrobe。Collection 详情的成员发行与版税动作仍由创建者和 Right 持有人分别控制。

同数据对照使用 `Ordinary Soul`、同一封面、来源类别与挂牌价 12。原版用 `site-extra/?mode=my` 运行原件，Playwright 只替换它读取的 `linked.json` 中的显示数据。原件自带 grant 与原生钱包读回示例，H5 使用演示钱包。8759 与修订版注入完全相同的演示账本。用户提供的 macOS 临时截图路径受系统权限限制，前图使用 8759 实拍复现。

| 宽度 | 原版 | 8759 | 修订 |
| --- | --- | --- | --- |
| 1440 | [原版](../../outputs/h5-18-portfolio-77f217c/evidence/portfolio/native-owned-1440.png) | [前](../../outputs/h5-18-portfolio-77f217c/evidence/portfolio/8759-owned-1440.png) | [后](../../outputs/h5-18-portfolio-77f217c/evidence/portfolio/revised-owned-1440.png) |
| 390 | [原版](../../outputs/h5-18-portfolio-77f217c/evidence/portfolio/native-owned-390.png) | [前](../../outputs/h5-18-portfolio-77f217c/evidence/portfolio/8759-owned-390.png) | [后](../../outputs/h5-18-portfolio-77f217c/evidence/portfolio/revised-owned-390.png) |
| 320 | [原版](../../outputs/h5-18-portfolio-77f217c/evidence/portfolio/native-owned-320.png) | [前](../../outputs/h5-18-portfolio-77f217c/evidence/portfolio/8759-owned-320.png) | [后](../../outputs/h5-18-portfolio-77f217c/evidence/portfolio/revised-owned-320.png) |

## Owned 动作矩阵

| 当前状态 | Owned 显示 | 浏览器读回 |
| --- | --- | --- |
| 未连接 | 连接钱包，持仓隐藏 | 直接打开衣柜同样要求当前持有人 |
| 其他钱包 | 只显示当前钱包的持仓。空钱包为 Owned (0) | 普通与永久衣柜的直接路由均执行钱包门禁 |
| 持有、未挂牌、未开启 | Manage / Set up wardrobe | 点击设置到同一 Soul，可配置源图层 |
| 持有、未挂牌、已开启 | Manage / Wardrobe | 点击进入同一衣柜，可换装 |
| 持有、已挂牌、未开启 | Manage，显示价格并提示先撤单 | 直接打开 Wardrobe 和 setup 两条路由均提示先撤单。撤单确认后可进入配置 |
| 持有、已挂牌、已开启 | Manage / View Wardrobe，标明装备只读 | 已确认挂牌，衣柜仍可读。试穿的 Equip 按钮禁用。点击撤单去向并确认后恢复装备操作 |
| 真实成交 | 买方 Owned 增加同一 Soul，卖方 Owned 移除 | 原封面、OC ID、Maker V1 与永久衣柜跟随 Soul。独立 Item、Pack pass 和各自历史回执继续按钱包隔离 |

私有搭配库按既有守卫管理，挂牌期间不能应用到 Soul。公开的 Wayfinder 练习仍可在详情预览，试穿不会写入挂牌资产。交易确认仍在资产详情完成，持仓的 Manage 指向同一资产。

## Maker 阻断复跑

- IR-M03-01。输入 Access fee `-1` 和 Player Complete fee `-2` 时，预检分别报错并禁用继续。两段确认均校验费用，旧的无效待签请求也在扣款前失败。改填 2.35 和 0.25 后，V2 发布，OC Owner 实付 2.35 并完成 V2 Soul。
- IR-M03-02。作者发布回执保留作者钱包门禁。目录交接在 OC Owner 钱包打开公开已发布版本页，用回执的 `MAKER-TINY` 与 V2 选择精确 Player。未发布草稿名称未出现，旧 `SOUL-DEMO-TINY` 仍绑定 V1。角色 04 自己的练习起点仍为 V1。

## 复验入口

浏览器用 `http://127.0.0.1:8766/`。产品脚本和报告可从当前分支取得。入口任务的第二轮脚本需将 Owned 和 Components 的旧 `.tile` 选择器替换为 `.portfolio-row` 和 `.portfolio-component`，并更新两条 P1 的预期。

```sh
npm test
PREVIEW_URL=http://127.0.0.1:8766/ node qa/journey-integrated.mjs
JOURNEY_URL=http://127.0.0.1:8766/ node qa/journey-entry.mjs
PREVIEW_URL=http://127.0.0.1:8766/ NATIVE_PREVIEW_URL=http://127.0.0.1:8765/ node qa/portfolio-browser.mjs
```

## 第一轮结果

冻结预览的 5 项 HTTP 指纹、归档以及 756 项入口文件核对一致。17 个模型测试、18 条集成旅程、37 项浏览器回归全部通过。入口实跑覆盖 18 个启动钱包、141 屏、22 处交接和 47 条 H5 链接。持仓专项在 1440、390、320 下通过空、一、多、长名字与钱包隔离，在 320 实走装备只读、撤单、成交及权利转移。

[逐角色结果](../../outputs/h5-18-portfolio-77f217c/evidence/product-journeys.json) · [入口结果](../../outputs/h5-18-portfolio-77f217c/evidence/entry/entry-checks.json) · [持仓专项](../../outputs/h5-18-portfolio-77f217c/evidence/portfolio/portfolio-result.json) · [指纹读回](../../outputs/h5-18-portfolio-77f217c/evidence/fingerprint-readback.json)

[负价预检](../../outputs/h5-18-portfolio-77f217c/evidence/03-maker-invalid-fees-390.png) · [V2 公开选择](../../outputs/h5-18-portfolio-77f217c/evidence/03-maker-public-v2-selection-390.png) · [OC Owner 完成 V2](../../outputs/h5-18-portfolio-77f217c/evidence/03-maker-oc-owner-v2-complete-390.png) · [挂牌只读](../../outputs/h5-18-portfolio-77f217c/evidence/portfolio/listed-wardrobe-read-only-320.png) · [买家同一 Soul](../../outputs/h5-18-portfolio-77f217c/evidence/portfolio/buyer-same-soul-320.png)

产品提交只包含代码、H5 构建与测试。随后交接提交的脚本调整只让浏览器验收结果在清理浏览器前落盘。8766 始终由只读归档提供。本轮的发布门禁是入口任务对同一份 `77f217c` 独立复验。
