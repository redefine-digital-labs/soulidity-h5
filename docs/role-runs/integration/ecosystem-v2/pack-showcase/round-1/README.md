# Pack 与橱窗统一候选 · 集成首轮

**通过，可以将同一冻结包交独立第二轮。** 2026-11-17 用 Chrome `157.0.8103.79` 在集成工作区独立解包回环服务运行。各场景开启独立浏览器上下文，同一交易在同一浏览器账本切换演示钱包。H5 显示 `Simulated wallet · Browser-local state`，金额为 demo USDC。

| 冻结要素 | 核对结果 |
| --- | --- |
| 产品源码 | `0d5e420d8bfe4ea8b9a0705c27c4e17405c82a69`。父提交为橱窗冻结 `9b91ed4d299f472ee5dd73096046b599fa4b1bd4`。集成使用发布侧原包和精确源码。 |
| 归档 | `preview.tar.gz`，SHA-256 `b298745cc805b0495e6c9249b9d5573de4311987faef015f7676801fd0a051ab`，368 个文件。原包位于发布工作区 `outputs/pack-showcase-unified-0d5e420d8bfe4ea8b9a0705c27c4e17405c82a69/`。 |
| 指纹及夹具 | 原包、源码 bundle、七项解包及 HTTP 指纹、橱窗验收记录页额外指纹均匹配。C03 使用原历史夹具，SHA-256 `cbd72300bba24f5cd4e9ea6f7b61bfed3ea958b6b3367ba1207cbe34aa4349f9`。 |

[冻结清单](freeze.json) · [集成 HTTP 读回](readback.json) · [发布侧候选与重建方法](https://github.com/redefine-digital-labs/soulidity-h5/blob/eb663619f7b91392f844c1a12c95a95d1247f153/docs/role-runs/release-ops/ecosystem-v2/pack-showcase-candidate-0d5e420.json)

| 路径 | 实际读回 |
| --- | --- |
| 指定 Soul 购买门禁 | Market Buyer 尚无匹配 Soul、直接指向他人 Soul 时均无购买按钮、请求或扣款。创建两只兼容 Soul 后，买家用原 `REQ-00105` 取消再续办，只有 `SOUL-00102` 得到 `PASS-00106`，扣 4.00 一次。相同钱包的 `SOUL-00104` 仍需购买。另走错版本门禁、原钱包签后未知恢复、错钱包禁止恢复。 [购买门禁与回执](paid-pack.json) · [角色业务结果](product.json) |
| 320 / 390 手机市场及购后文案 | 四个市场标签 Souls、Collections、Components、Expansion Packs 逐个可点，文本边界在按钮和容器内。两种宽度分别从市场进入 Pack，换 OC Owner 选 `SOUL-DEMO-TINY`，付款 4.00 后显示 `Available for this Soul`、`PASS-00102` 和 `Open Soul wardrobe`。切回 Market Buyer 对同一个 Soul 仍拦截。 [手机读回](mobile-market.json) · [市场 320](screens/320-market-tabs.png) · [市场 390](screens/390-market-tabs.png) · [购后 320](screens/320-pack-authorized.png) · [购后 390](screens/390-pack-authorized.png) |
| 同一 Soul 联跑付费 Pack、橱窗与成交 | OC Owner 为 `SOUL-DEMO-TINY` 购买 `PACK-ARCHIVE`，原回执 `REQ-00103/1/1`、`PASS-00104`、4.00。开橱窗后以 13.00 挂牌 `REQ-00117`。Market Buyer 公共试穿 `Phantom Scope B`，刷新恢复默认，完整账本逐项相同。卖家撤单、取回 `ITEM-00113` 并以 14.00 重新挂牌 `REQ-00121`。旧报价 `REQ-00118` 失效，新报价确认后以 `REQ-00122/1/1` 成交，回执扣 14.00，分账列出卖方款 12.67。橱窗成交即关，买家仍可进自己的衣柜。 [联跑读回及回执](joined-sale.json) · [只读试穿 320](screens/joined-read-only-try-on-320.jpg) · [买家橱窗关闭](screens/joined-buyer-showcase-closed-390.jpg) |
| 衣柜交付及读回 | 买家收到同一 Soul、同一 Pass、实穿 `ITEM-BODY-B` 和收纳 `ITEM-GEAR-C`。买家穿戴收纳件，再切回原 Pack 并刷新读回，整条路径仅一笔 Pack 购买。已取回 `ITEM-00113` 与只试穿 `ITEM-00115` 留在卖家钱包。橱窗专项另用 `SOUL-DEMO-PREVIEW` 验证只有主人可开关、买家接手关闭、重新挂牌 `REQ-00106` 后访客仍不能试穿。 [买家试穿原收纳件](screens/C01-buyer-used-stored-item.jpg) · [买家衣柜](screens/C01-buyer-wardrobe-readback.jpg) |
| C03 历史撤销 | 原撤销 `REQ-00108`、`PRODUCT-00102`、`ITEM-00105`。历史实穿件保留并随 `SOUL-DEMO-TINY` 交付，成交 `REQ-00110`。买家卸下先看到提示，卸下后禁止重装且可取回钱包，新发行也被拦截。320px 分支先卸下留在收纳，再以 `REQ-00111` 交付，买家仍无法重新穿戴。 [收纳分支](c03-stored.json) · [随 Soul 保留穿戴](screens/C03-buyer-inherited-original-worn-item.jpg) · [320 收纳装备门禁](screens/C03-stored-buyer-wardrobe-320.jpg) |
| 目录及模型 | 17 条角色旅程和 C03、129 个目录步骤、18 处目录交接、47 个 H5 入口、61 个生态情境以及 20 项模型检查通过。旧橱窗记录入口明确标记 `9b91ed4`，该冻结 H5 的入口按原制品显示「当前候选待独立复验」。 [角色目录](entry.json) · [生态目录](ecosystem.json) · [模型检查](model.tap) |

首次联跑尝试在 Overview 查找只在 Wardrobe 标签内的 `Open Showcase`，定位超时。改从 `#/so/soul/SOUL-DEMO-TINY/wardrobe` 进入后通过，两次应用指纹相同。移动脚本首次点击默认已经选中的 Souls 标签时等待了一个不会发生的跳转，改为先切到 Collections 再点 Souls 后通过。目录命令首次沿用了业务脚本变量名 `PREVIEW_URL`，改用 `JOURNEY_URL` 后在正确的 52905 端口通过。三处变更均发生在验收命令或脚本，产品与归档字节保持原样。首轮无未完成的业务验收项，独立第二轮待交接。 [首次联跑回执](attempts/joined-sale.json) · [现场](attempts/joined-sale-failed.png) · [首次手机脚本日志](attempts/mobile-market.log) · [目录命令排查](attempts/entry-diagnostic.log)

## 复跑

从原归档解包启动新的 127.0.0.1 静态服务。从精确产品提交的工作目录执行 `qa/journey-integrated.mjs` 和 `qa/ecosystem-entry.mjs`，用 `PREVIEW_URL` 指向该端口，执行 `qa/journey-entry.mjs` 时使用 `JOURNEY_URL`，每个脚本各设 `JOURNEY_QA_OUTPUT`。模型检查用 `npm test`。Playwright 从精确源码工作目录载入，轮内使用实际 Chrome。付费 Pack 脚本及 C03 收纳扩展见 [既有独立验收运行器](https://github.com/redefine-digital-labs/soulidity-h5/tree/5945b4538034ec433ba64531729498d98b11fa52/docs/role-runs/journey-entry/ecosystem-v2)。

下面两个补跑脚本从证据目录运行。参数是带有依赖的精确产品源码工作目录。

```sh
PREVIEW_URL=http://127.0.0.1:52905/ JOURNEY_QA_OUTPUT=/tmp/pack-showcase-joined \
  node replay-joined-sale.mjs "$PACK_SHOWCASE_SOURCE"
PREVIEW_URL=http://127.0.0.1:52905/ JOURNEY_QA_OUTPUT=/tmp/pack-showcase-phone \
  EXPECTED_H5_APP_SHA=25e80b2f89dd72ac7947afdb55cfc6642b707b6b12acfa46497560b1128611ed \
  node replay-mobile-market.mjs "$PACK_SHOWCASE_SOURCE"
```

两份历史验收各自保留。 [付费 Pack `fa692e8`](../../soul-pack/README.md) · [橱窗 `9b91ed4`](https://github.com/redefine-digital-labs/soulidity-h5/tree/c47a1ee5864d17917483bc42825fc03e7699fba8/docs/role-runs/integration/ecosystem-v2)
