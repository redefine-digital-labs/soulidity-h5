# 5faf631 独立第二轮复验

2026-11-09 · **320px 未连接钱包时的菜单裁切 P2 可关闭。** 同一操作在 8766 重现按钮右侧裁切，8768 的 Logo、钱包和菜单按钮均完整留在视口内。使用独立 Chrome 156.0.8078.80 触屏上下文，从目录启动 OC Owner 后打开 My Souls，再通过页头钱包实际断开。 [8768 冻结入口](http://127.0.0.1:8768/journeys/index.html) · [8766 原复验](portfolio-and-maker-follow-up-round-2.md)

| 视口及状态 | 8766 菜单按钮横向范围 | 8768 菜单按钮横向范围 |
| --- | --- | --- |
| 320px 已连接 | 252–288px | 272–308px |
| 320px 已断开 | 299.16–335.16px，裁切 15.16px | 272–308px，距右边缘 12px |
| 390px 已连接 | 322–358px | 322–358px |
| 390px 已断开 | 322–358px | 322–358px |

320px 断开后，Logo 为 12–117.55px，钱包为 125.55–266px。钱包标签换成两行且仍完整，三个控件互不重叠。320px 和 390px 均实际点按钱包打开弹窗、展开及关闭菜单、经 Login 接入 Market Buyer，并在已连接和未连接时通过 Logo 返回 Soulidity 首页。已连接菜单可进入 My Souls，断开后菜单隐藏 My Souls、显示 Login。两份构建的菜单标签、顺序与目标链接逐项相同。 [触屏读回](mobile-5faf631-round-2/mobile/mobile-header.json)

| 宽度 | 已连接 | 断开钱包 | 展开未连接菜单 |
| --- | --- | --- | --- |
| 320px | [修订后](mobile-5faf631-round-2/mobile/after-connected-320.png) | [修订前](mobile-5faf631-round-2/mobile/before-disconnected-320.png) · [修订后](mobile-5faf631-round-2/mobile/after-disconnected-320.png) | [修订后](mobile-5faf631-round-2/mobile/after-disconnected-menu-320.png) |
| 390px | [修订后](mobile-5faf631-round-2/mobile/after-connected-390.png) | [修订前](mobile-5faf631-round-2/mobile/before-disconnected-390.png) · [修订后](mobile-5faf631-round-2/mobile/after-disconnected-390.png) | [修订后](mobile-5faf631-round-2/mobile/after-disconnected-menu-390.png) |

## 8768 回归

- 18 条角色主线和 15 处产品内交接全部通过。实际发行长名 Soul，复测三档宽度的空、单笔和多笔持仓，核对挂牌、撤单、只读衣柜和买卖双方。负 Access fee 与负 Complete fee 仍在预检拦截。OC Owner 从目录选中公开 V2，付费完成同一 Maker 的 V2 Soul。原 Soul 仍为 V1，作者回执仍按钱包隔离。 [逐角色与专项读回](mobile-5faf631-round-2/product/product-round-2.json) · [持仓 320px](mobile-5faf631-round-2/product/portfolio-multiple-long-name-320.png) · [公开 V2](mobile-5faf631-round-2/product/03-maker-public-v2-selection-320.png)
- 入口检查覆盖 18 个启动钱包、141 个步骤、22 处目录交接和 47 条唯一 H5 路由。桌面及 320px、390px 的原导航顺序通过检查，页面无脚本错误。17 项模型测试通过。 [入口读回](mobile-5faf631-round-2/navigation/entry-checks.json) · [模型测试](mobile-5faf631-round-2/model.tap)

## 冻结字节

| 项目 | 8766 | 8768 |
| --- | --- | --- |
| 产品 Git | `77f217cb4a671bea0742b696a4fc235cc8f1724d` | `5faf63173df733a94d495a5dffab62f7324a3f4c` |
| `app.js` SHA-256 | `610e69e226023ea6b0fd5a80d1373c9f701e0cb5807aa870601533eae31b724a` | `2d3f208240513a457884244cf4697c3ae5ec42f3aeb50d82c81689b011688873` |
| `theme.css` SHA-256 | `ee24f3738efc6c54fc79aec057cc28e5b5e1c048c867dafb0e590c230839213f` | `abd7f55eee5c826bb9deb99ea711d56691e7c78c75e1e81ef43573265f3245b3` |
| 归档 SHA-256 | `e7eddb9a50caffbda60cad0dddeceae3ee29f95a49ae0fa09ae2f63bafb2e1fb` | `45e3ae8e27c680a7534158f71bebd188470d5f52561f480c2ec9685ecfec6add` |

各归档与其预览的 799 个文件逐个匹配。两版的差异为 `app.js`、`theme.css` 和 `journeys/manifest.json`。两版 756 项入口挂载文件均核对清单，复验前后的归档和五项 HTTP 指纹一致。首轮报告提交为 `ac2db08`，本次提交范围为独立复验脚本、结果和截图。 [8766 冻结清单](mobile-5faf631-round-2/before-freeze.json) · [8768 冻结清单](mobile-5faf631-round-2/after-freeze.json) · [五项指纹读回](mobile-5faf631-round-2/fingerprint-readback.json)

```sh
node qa/journey-mobile-header-round-2.mjs docs/role-runs/mobile-5faf631-round-2/before-freeze.json docs/role-runs/mobile-5faf631-round-2/after-freeze.json
JOURNEY_PORTFOLIO_CHECKS=1 node qa/journey-entry-round-2.mjs docs/role-runs/mobile-5faf631-round-2/after-freeze.json
JOURNEY_URL=http://127.0.0.1:8768/ node qa/journey-entry.mjs
```
