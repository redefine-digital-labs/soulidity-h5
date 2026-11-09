# 77f217c 独立第二轮复验

2026-11-09 · 18 条角色主线和 15 处产品内交接通过。Maker 的两项 P1 已复验关闭。My Souls 持仓、挂牌、撤单和交割通过。另有一项 P2 待修，320px 断开钱包后页头菜单按钮右侧裁切，仍可点开。

本轮从 8766 总入口启动。每组用新的 Chrome 156.0.8078.80 上下文，交接时在组内实际切换演示钱包。所有审批均写入浏览器本地演示账本。复验前后均读回同一冻结产物。 [8766 冻结入口](http://127.0.0.1:8766/journeys/index.html) · [逐角色结果、交接与实拍索引](portfolio-77f217c-round-2/product-round-2.json)

| 冻结项 | 核对值 |
| --- | --- |
| 产品 Git | `77f217cb4a671bea0742b696a4fc235cc8f1724d` |
| 第一轮报告 Git | `a9650fb` |
| `app.js` SHA-256 | `610e69e226023ea6b0fd5a80d1373c9f701e0cb5807aa870601533eae31b724a` |
| `theme.css` SHA-256 | `ee24f3738efc6c54fc79aec057cc28e5b5e1c048c867dafb0e590c230839213f` |
| `journeys/index.html` SHA-256 | `2d5c76e952445f9014d5066ed06f11e0513243f8f2f78d88c6a7820ae16683fb` |
| `journeys/catalog.json` SHA-256 | `230a550d01c1bcf618ee9739ed8747efc9dfa755845a750d8f149b02c9ca084e` |
| `journeys/manifest.json` SHA-256 | `9c14f79b997809808b55ec039b84c4b48f6514af0fd690ce7f43133a282ae2f5` |
| 归档 SHA-256 | `e7eddb9a50caffbda60cad0dddeceae3ee29f95a49ae0fa09ae2f63bafb2e1fb` |

[冻结清单](portfolio-77f217c-round-2/freeze.json) · [归档、五项 HTTP 指纹和 756 项入口文件读回](portfolio-77f217c-round-2/fingerprint-readback.json)

## Maker

| 原问题 | 本轮实测 |
| --- | --- |
| IR-M03-01 · P1 | 单独输入 Access fee `-1` 或 Player Complete fee `-2`，预检只标记对应项，Continue to publish 禁用。两次均为 0 个请求、0 扣款，原 V1 保持唯一发布版本。 [访问费预检](portfolio-77f217c-round-2/03-maker-negative-access-preflight-390.png) · [Complete 预检](portfolio-77f217c-round-2/03-maker-negative-complete-preflight-390.png) |
| IR-M03-02 · P1 | Maker Creator 用正价发布 `MAKER-TINY · V2` 并从原回执打开该版本。切换 OC Owner 后，作者回执直链显示钱包门禁，Saved requests 隐藏该请求。按 03 → 04 目录的当前步骤入口进入公开发布页，选择相同 Maker ID 和 V2。私有草稿名未出现。实付 2.35 demo USDC 取得 V2 许可，以 0.25 demo USDC 的 Maker Complete 费用完成新 Soul，读回同一 Maker ID 和 V2。旧 Starfarer 的来源仍为 V1，角色 04 独立起点仍从 V1 取得 Pack 并完成。 [作者回执](portfolio-77f217c-round-2/03-maker-v2-publish-receipt-390.png) · [回执门禁](portfolio-77f217c-round-2/03-maker-direct-receipt-wallet-gate-320.png) · [公开 V2](portfolio-77f217c-round-2/03-maker-public-v2-selection-320.png) · [V2 交付](portfolio-77f217c-round-2/03-maker-oc-owner-v2-delivery-390.png) · [旧 V1](portfolio-77f217c-round-2/03-maker-old-v1-after-v2-390.png) |

## My Souls

原版以 `SoulCard` 展示全宽持仓行，缩略图外框为 44 × 44 CSS px。对照用原件页面、本地 8759 和冻结 8766 显示同一 TINY Starfarer 标题与封面。原件仅在本次浏览器拦截响应中换标题和封面，保留自身钱包、交易和授权字段。8766 持仓行恢复原件的紧凑布局与缩略图尺寸。8759 和 8766 的 Market 首张卡片封面在三档宽度的尺寸相同。 [对照读回](portfolio-77f217c-round-2/comparison/comparison.json)

| 宽度 | 原件界面 | 8759 基线 | 8766 |
| --- | --- | --- | --- |
| 1440px | [原件](portfolio-77f217c-round-2/comparison/original-starfarer-1440.png) | [基线](portfolio-77f217c-round-2/comparison/8759-starfarer-1440.png) | [修订](portfolio-77f217c-round-2/comparison/8766-starfarer-1440.png) |
| 390px | [原件](portfolio-77f217c-round-2/comparison/original-starfarer-390.png) | [基线](portfolio-77f217c-round-2/comparison/8759-starfarer-390.png) | [修订](portfolio-77f217c-round-2/comparison/8766-starfarer-390.png) |
| 320px | [原件](portfolio-77f217c-round-2/comparison/original-starfarer-320.png) | [基线](portfolio-77f217c-round-2/comparison/8759-starfarer-320.png) | [修订](portfolio-77f217c-round-2/comparison/8766-starfarer-320.png) |

- 空钱包显示 Owned (0)。OC Owner 初始只持有 Starfarer，再实际创建有长名称的 Soul。1440、390 和 320 下持仓行占满容器，长名分别为一、二、三行，Manage 和衣柜动作都在持仓行内。 [空钱包](portfolio-77f217c-round-2/portfolio-empty-320.png) · [长名 1440](portfolio-77f217c-round-2/portfolio-multiple-long-name-1440.png) · [390](portfolio-77f217c-round-2/portfolio-multiple-long-name-390.png) · [320](portfolio-77f217c-round-2/portfolio-multiple-long-name-320.png)
- 普通 Soul 实际以 10.75 挂牌。持仓行只给 Manage，并提示撤单后设置衣柜。直接访问 Wardrobe 和 setup 均提示先撤单且隐藏设置动作。撤单后从原持仓行进入对应 Soul 的设置，永久开启衣柜并读回原封面和身份。切到其他钱包及断开钱包时，两种 Soul 的 Wardrobe 和 setup 直链都执行持有人门禁。 [普通 Soul 挂牌](portfolio-77f217c-round-2/portfolio-ordinary-listed-320.png) · [撤单恢复设置](portfolio-77f217c-round-2/portfolio-ordinary-delisted-320.png)
- 永久衣柜挂牌后持仓行显示 View Wardrobe 和只读说明。试选装备时提交按钮禁用，账本保持原值。撤单后装备操作恢复。再次挂牌和改价后，买家以新价 12.25 成交，旧报价零收据。买家新增同一 Starfarer，封面、OC ID、Maker V1 和永久衣柜保留。卖家持仓移除。独立 Item、Pack pass 和卖家历史回执留在卖家钱包，买家回执也仅供买家读取。未持有独立 Item 的钱包看不到穿戴入口。 [挂牌只读](portfolio-77f217c-round-2/18-soul-seller-listed-wardrobe-read-only-320.png) · [撤单](portfolio-77f217c-round-2/18-soul-seller-delisted-wardrobe-can-equip-320.png) · [买方持仓](portfolio-77f217c-round-2/09-resale-buyer-same-soul-holding-320.png) · [卖方持仓](portfolio-77f217c-round-2/18-soul-seller-seller-holding-removed-320.png) · [非持有者门禁](portfolio-77f217c-round-2/18-soul-seller-nonowner-component-gate-320.png)

## 导航与 320px 问题

总入口实测 18 个启动钱包、141 个步骤及画面、22 处目录交接、47 条唯一 H5 链接。320 和 390 下逐角色检查，Soulidity 与 Animacraft 的桌面和手机菜单顺序符合原导航。 [入口检查](portfolio-77f217c-round-2/navigation/entry-checks.json) · [320px](portfolio-77f217c-round-2/navigation/entry-mobile-320.png) · [390px](portfolio-77f217c-round-2/navigation/entry-mobile-390.png)

**P2 · 断开钱包后页头菜单裁切。** 在 320px My Souls 打开 Demo wallet 并 Disconnect。Open menu 右边缘为 335.16px，超出视口约 15px，按钮右侧和菜单图标裁切。点击可见部分仍能展开，显示断开钱包时原有的导航顺序。8759 已观察到同样现象，8766 仍可复现。 [320px 实拍](portfolio-77f217c-round-2/portfolio-disconnected-header-320.png)

```sh
JOURNEY_PORTFOLIO_CHECKS=1 node qa/journey-entry-round-2.mjs docs/role-runs/portfolio-77f217c-round-2/freeze.json
JOURNEY_URL=http://127.0.0.1:8766/ node qa/journey-entry.mjs
```

产品脚本因已记录的 320px P2 返回退出码 1，逐角色和专项结果分别写入 JSON。复验提交只包含测试和证据。
