# e272e25 冻结包新一轮复跑

2026-11-09 · 使用新浏览器上下文从总入口重新执行 18 条主线，全部通过。此记录独立于首轮集成验收和此前的第二轮复验。

| 检查范围 | 结果 |
| --- | --- |
| 产品与角色交接 | 18 个角色均读回实际操作结果。实走 15 处交接，包含 Product 认证与独立 Item 发行、Pack 到 Player、Soul 买卖与衣柜、追加权限与阅读权限、Collection 与 Right。 |
| 原冻结入口 v1.0.0 | 18 个启动钱包、141 个步骤和画面、22 处交接和 47 条唯一 H5 链接通过。 |
| 入口 v1.0.1 | 在同一个 H5 地址复查同样的入口和画面。新增「第二轮复验通过」及同源验收页，验收页内 33 个链接均可达。 |
| 手机 | 320px、390px 下逐角色检查入口与验收页。Soulidity 手机菜单和 Animacraft 导航均按原有顺序，页面宽度与视口一致。 |

[新一轮逐角色读回和截图索引](follow-up-e272e25/product-replay.json) · [原冻结入口复查](follow-up-e272e25/frozen-navigation/entry-checks.json) · [更新后入口复查](follow-up-e272e25/entry-1.0.1.json) · [320px 总入口](follow-up-e272e25/entry-mobile-320.png) · [390px 验收页](follow-up-e272e25/audit-mobile-390.png)

## 指纹与入口

- 产品 Git 为 `e272e25c77d5982c87e3b03c18e0b6afb172f670`。`app.js` 为 `5bbd450ddd3c977b6ca2c5f067bf6ee0f89761112d4d7368f0c985441151b687`，`theme.css` 为 `5d6a3eff0f99c62d626590ca358fa11565839be574debbec1ef57f0969427ff3`。
- 入口 v1.0.1 的 `catalog.json` 为 `b6ca88d4a996725374615cf1d3f2f0bb58ffb46aaf419aaf048be7b8c7cead8b`，`manifest.json` 为 `f9f26adc00d69a6b52d20a1d21fe588b51b7db733d635cef94030e66c7abafa7`。逐文件核对了 818 项挂载清单。
- [更新后的总入口](http://127.0.0.1:8759/journeys/index.html) · [站内第二轮验收记录](http://127.0.0.1:8759/journeys/audit.html) · [原冻结指纹](integrated-round-2/freeze.json)。原冻结预览保存在全站工作树的 `outputs/h5-18-candidate/preview-reviewed-e272e25-frozen`，原冻结归档的 SHA-256 保持原值。
