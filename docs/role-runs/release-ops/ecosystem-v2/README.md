# 发布、运维与对账角色原型

[打开交互原型](index.html) · [细分旅程与覆盖表](coverage.md) · [版本与放行台账](release-register.md) · [回退目标只读回执](rollback-readback-2026-11-17.json) · [集成及验收交接](handoff.md)

本地直接用浏览器打开 `index.html`。从仓库根目录启动 HTTP 预览时，使用 `/docs/role-runs/release-ops/ecosystem-v2/index.html`，并保留原仓库的 `dist/theme.css`。GitHub 直接浏览 Markdown 和截图。每个子编号有四个深链，例如 `#G07.03/3`。刷新保留原画面，交接链接带同一合成对象。设计页使用现有 H5 theme 变量、面板和导航口径。

[本轮第一遍自审证据](audit-round-1.json) · [桌面、手机设计补图](screens/) · [历史 H5 卖家提款实跑图](../../18-soul-seller/screens/08-seller-withdrawal.png)

设计补图可先看[暂停中的合法退出](screens/G01.03-s3-390.jpg)、[提款审查](screens/G04.04-s2-1440.jpg)、[原交易待核](screens/G07.03-s3-390.jpg)和[撤销后新请求](screens/G13.04-s3-390.jpg)。历史图只确认已有画面。新增图来自本轮原型浏览器渲染，业务状态为合成夹具。Owned 卡沿用 `Manage` 与 `Sell/Manage listing`，其余接入同一 Soul 管理页及原请求。衣柜永久开启，Maker 和 Pack Studio 接续既有入口。

从仓库根执行 `node docs/role-runs/release-ops/ecosystem-v2/audit.mjs` 可复跑本轮自审。使用锁定的 Playwright 与已装 Chrome（可设 `CHROME_PATH`）。脚本验证四屏、编号、取消审查、交接、刷新和响应式，无联网请求。
