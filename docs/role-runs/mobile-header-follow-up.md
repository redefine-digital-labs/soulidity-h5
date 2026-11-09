# 320px Soulidity 页头修订 · 5faf631

[8768 冻结总入口](http://127.0.0.1:8768/journeys/index.html) · [冻结清单](mobile-header-follow-up.json) · [冻结归档](../../outputs/h5-18-mobile-5faf631/soulidity-h5-5faf631.tar.gz)

入口任务在 `cfd4f48` 交付的 [77f217c 独立第二轮](../../../entry-coordination/docs/role-runs/portfolio-and-maker-follow-up-round-2.md) 中验证了 18 条角色主线、15 处产品交接、My Souls 持仓和 Maker 两项 P1。报告保留一项 P2。My Souls 的钱包断开后，320px 页头菜单按钮右边缘到 335.16px，按钮右侧裁切。

修订继续使用原 Soulidity Logo、钱包与移动菜单组件。350px 以内给可用列宽设下限，收紧页头间距，让长钱包标签换行并固定菜单按钮 36px。登录条件与原菜单顺序继续由原组件控制。源代码改动位于 `src/vendor/soulidity-navbar.tsx` 和 `src/journey.css`。[源代码 diff](../../outputs/h5-18-mobile-5faf631/evidence/mobile-header.patch)

| 实测 | 320px | 390px |
| --- | --- | --- |
| 已连接 | Logo、钱包、菜单全部在视口内。菜单含 My Souls | 同样通过 |
| 已断开 | 钱包标签完整换行，菜单按钮从 272px 到 308px。菜单按原顺序显示，不含 My Souls | 全部在视口内，菜单按原顺序显示 |
| 可触达 | 实际打开菜单、页头钱包和菜单 Login，再以 Market Buyer 连接。Logo 返回 Soulidity 首页 | 同样通过 |

[8766 修订前](../../outputs/h5-18-mobile-5faf631/evidence/mobile/before-disconnected-320.png) · [8768 修订后](../../outputs/h5-18-mobile-5faf631/evidence/mobile/after-disconnected-320.png) · [320px 展开菜单](../../outputs/h5-18-mobile-5faf631/evidence/mobile/after-disconnected-menu-320.png) · [390px 修订后](../../outputs/h5-18-mobile-5faf631/evidence/mobile/after-disconnected-390.png)

第一轮在 8768 冻结字节上通过 17 个模型测试、18 条集成主线、18 个入口启动钱包、141 屏、22 处目录交接及 47 条 H5 链接。两档窄屏均实点菜单、页头钱包、菜单 Login 和 Logo。5 项 HTTP 指纹、归档和 756 项入口文件已核对。与 8766 的 799 项文件逐字节对比，差异仅为产品脚本、主题 CSS 和记录脚本哈希的 manifest。

[窄屏几何与操作结果](../../outputs/h5-18-mobile-5faf631/evidence/mobile/mobile-header-result.json) · [18 条产品回归](../../outputs/h5-18-mobile-5faf631/evidence/product-journeys.json) · [入口回归](../../outputs/h5-18-mobile-5faf631/evidence/entry/entry-checks.json) · [指纹与文件差异](../../outputs/h5-18-mobile-5faf631/evidence/fingerprint-readback.json)

```sh
PREVIEW_URL=http://127.0.0.1:8768/ PREVIOUS_NAV_URL=http://127.0.0.1:8766/ node qa/mobile-header.mjs
PREVIEW_URL=http://127.0.0.1:8768/ node qa/journey-integrated.mjs
JOURNEY_URL=http://127.0.0.1:8768/ node qa/journey-entry.mjs
```

## 独立第二轮结果

入口任务在 `2660b31` 完成同包独立复验。P2 关闭，18 条角色主线、15 处产品交接、入口回归和两项 Maker 专项通过。复验前后，8766 与 8768 各自的归档和五项 HTTP 指纹均匹配。 [独立报告及实拍](../../../entry-coordination/docs/role-runs/mobile-header-follow-up-round-2.md)
