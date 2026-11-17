# 18 · Soul 卖家、挂牌与结算

[2026-11-17 付费 Pack 与衣柜交割](soul-pack-delivery-2026-11-17.md) · [当前交互原型](index.html#M14.06/1)

下文记录原版本的设计、截图及验收。

[打开可点击原型](index.html#M01.01/1) · [子情境与状态覆盖](coverage.md) · [集成和独立验收交接](handoff.md) · [原角色旅程](../journey.md)

卖家在 **My Souls → Owned** 找自己的 Soul，点 **Sell**，核对标的、费用和实际卸装范围。确认挂牌后，把同一 Soul ID 交给 09。需要改价或撤单时，回原行点 **Manage listing**。成交后卖家从 **Activity** 对账。普通出售无需购买 Pack、开启衣柜或先换装。已有装备、独立 Item 或 Pack 时，按实际状态复核。衣柜永久开启，持仓卡只提供 Manage 与 Sell / Manage listing。

角色选择器按旧父编号追加子编号。每一条有钱包和对象、入口、按钮去向、状态变化、恢复及验收点。原型采用原 H5 样式、封面和术语。按钮切换设计状态，展开 **05c0cea 实测截图** 可看对应真实 H5 屏幕。原生整包、金库和渠道场景标明相应源码或待决状态。

[2026-11-15 续审](continuation-2026-11-15.md) 补验付费 Pass 未附加、附加未装备、买家接手后实际换装，以及旧 Grant 和已购内容在换手后的读回。验收清单行见覆盖表。

| 父编号 | 旅程入口 | 核对结果 |
| --- | --- | --- |
| M01 / M02 | [Owned 点 Sell](index.html#M01.01/1) · [无衣柜](index.html#M01.02/1) · [已有装备](index.html#M01.03/1) · [改价](index.html#M02.01/1) · [暂停退出](index.html#M02.04/1) | 资格和所卸物件按现况。H5 更新挂牌修订，拆包候选原子关旧单并建新 Listing。 |
| M04 / M05 | [整包](index.html#M04.01/1) · [Vault](index.html#M04.02/1) · [旧报价](index.html#M05.01/1) · [签后未知](index.html#M05.07/1) | 按真实 Manifest 列交付。旧报价、已撤单、过期未退托管、已成交、余额不足和未知结果分别给后续。 |
| M10 / M11 | [卖家兼原创](index.html#M10.01/1) · [来源版税](index.html#M10.02/1) · [Maker 收入](index.html#M11.01/1) · [V8 Pack 使用费](index.html#M11.03/1) · [Control 交割](index.html#M11.05/1) | 直接到钱包、H5 模拟累计、产品 Ledger 与 V8 Treasury 分开。 |
| M12 / M13 | [成员版税](index.html#M12.02/1) · [Channel](index.html#M12.04/1) · [H5 提现](index.html#M13.01/1) · [协议暂停后退出](index.html#M13.03/1) · [非授权提款](index.html#M13.05/1) | 用原单、准确收款人、币种、原子单位、金库和权限对账。 |
| M14 / S11 | [首次挂牌交接](index.html#M14.04/1) · [改价后交接](index.html#M14.01/1) · [卖家留存](index.html#M14.02/1) · [前持有人历史](index.html#S11.01/1) · [旧授权换代](index.html#S11.02/1) | 买家查收同一对象，前持有人查自己的回执、余额和留存资产。当前管理和新私有访问按实际权限。 |

## 第一轮实测

角色管理基线 `0b3cfce9846f7b82834777f15490f33134bb15ab`。H5 以 `git archive 05c0cea16454531ff5a633e914e33830e9aaf287 dist` 取发布版，在独立端口 8828 只读服务。首页与应用均 HTTP 200，应用 SHA-256 `7fffc3ae87fc4492d6b918b9573d908a128b7a6d795853acf499ec94b69873ca`，入口 HTML SHA-256 `10d414dcb00bf8a1008474f53d15d5ef1d1f3ca96e672000d74e688d34d36020`。该提交的 dist 未包含后来集成的目录，从真实产品路由 `/#/so/mine` 进入并在 UI 切钱包。发布记录为 `cc5cf99`。[发布记录](https://github.com/redefine-digital-labs/soulidity-h5/blob/cc5cf99/docs/role-runs/publication-05c0cea.json)

- **挂牌、撤单、改价。** 两个空账本，Chrome 156.0.8078.80，1440 × 1000 和 390 × 844。OC Owner 的 REQ-00101 先拒签并刷新，恢复后取消审核，再从同一请求确认。签前 Soul 和装备未变。挂牌 10.00，撤单 REQ-00102 后持有权仍归卖家、空槽仍空。再次挂牌 REQ-00103，改价 REQ-00105 后，Market Buyer 的旧单 REQ-00104 可直接 **Review updated quote**，无确认付款或交割。错钱包打开卖家入口受阻。[持仓](evidence/h01-owned-1440.png) · [移动挂牌](evidence/h02-list-review-390.png) · [取消](evidence/h03-cancelled-1440.png) · [挂牌管理](evidence/h04-manage-listing-1440.png) · [撤单](evidence/h05-delist-review-1440.png) · [改价](evidence/h06-reprice-1440.png) · [错钱包](evidence/h07-wrong-wallet-390.png) · [失效](evidence/h08-stale-quote-1440.png)
- **同对象交接。** Market Buyer 按 12.00 确认 REQ-00106，余额 100 → 88。买家 Owned / Manage 查同一 `SOUL-DEMO-TINY`、OC / State、V1 和原图。原卖家的旧挂牌管理直链受阻，自己的原挂牌回执可开。卖家可提 11.46，由净额 10.86 和原创版税 0.60 组成。Maker Creator 自己的 Activity 可见 0.24 来源版税。0.30 协议项留在演示账本的协议收入。[新报价](evidence/h09-fresh-buy-1440.png) · [买家回执](evidence/h10-delivery-1440.png) · [卖家收益](evidence/h11-earnings-1440.png) · [Maker 来源收益](evidence/h19-maker-royalty-1440.png)
- **提现恢复。** 错钱包读原提款请求被拦。桌面签后模拟未知、刷新并 **Query original transaction**。手机模拟确认失败、刷新并 **Resume original request**。两个账本各自完成同一 REQ-00107，各只有一笔确认。余额 99.92 → 111.38，Available 0.00，Previously withdrawn 11.46。[签后未知](evidence/h12-withdraw-unknown-1440.png) · [移动读回](evidence/h13-withdraw-readback-390.png)
- **独立扩展。** 两份均为 1280 × 940。第一份空账本装备独立 Body、Pack Gear 并保存搭配，以 10.00 直接出售。卖家收到 9.55，保留 PASS-00102、ITEM-BODY-B 和原保存回执，买家不获得卖家钱包资产或当期搭配。另一份空账本重新挂牌无衣柜 Wayfinder。NFT Holder 接手 Right 后，Market Buyer 买入该成员，NFT Holder 提现 0.60，余额 82.60。[装备范围](evidence/h14-equipped-list-1280.png) · [Pack 凭证](evidence/h15-seller-keeps-pass-1280.png) · [独立 Item](evidence/h16-seller-keeps-item-1280.png) · [无衣柜挂牌](evidence/h17-sell-without-wardrobe-1280.png) · [Right 收益](evidence/h18-right-royalty-1280.png) · [Right 提现](evidence/h20-right-withdrawn-1280.png)

## 原型自查

在 1440 与 390 浏览器逐屏打开全部子情境，核对标题、步骤地址、截图读取、横向溢出及按钮目标。实点 Owned 的 Manage、Sell、确认与首次挂牌交接，以及模拟未知和查原请求分支。各屏示例金额与台账中的实测场景对应。

## 设计补图

[Owned](prototype-screens/p01-owned-1440.png) · [整包](prototype-screens/p02-native-bundle-1440.png) · [暂停退出](prototype-screens/p03-paused-cancel-390.png) · [Control 收入交割](prototype-screens/p04-control-income-1440.png) · [Channel 收入](prototype-screens/p05-channel-settlement-390.png) · [协议提现](prototype-screens/p06-protocol-withdraw-390.png) · [V8 Pack 提现](prototype-screens/p07-v8-pack-withdraw-390.png)

## 源码依据

拆包源码位于「soulidity 合约」的 `release/sprint-01/contract-source/move`。用文件 SHA-256 固定本次读取的内容。

| 引用 | 源文件与作用 | SHA-256 |
| --- | --- | --- |
| C1 | `soulidity_market/sources/market.move` · bundle、quote、relist、cancel 与 Control 清单 | `598a8291bd8ffc284f24738319a05791df067c86ae079caaaae540c10d4e6df8` |
| C2 | `soulidity_application/sources/character.move` · Manifest、handover 与原授权清理 | `9360f8eeeb1fff1643e0d930e08f01dd50199d618d2971752e9dc89a418f1018` |
| C3 | `soulidity_maker_terms/sources/maker_resale.move` · gross、ask、取整及实际收款地址 | `c408d1e0cd72ce13f08bf2fda5f10e4c88f9d420171a640b3dc173f18da3aa34` |
| C4 | `soulidity_foundation/sources/economics.move` · gate、协议退出、Right 报价 | `5b3b983fef26ec9349dcea235a740864da13029eb74113aa7f38e084ddec2381` |
| C5 | `soulidity_maker_manufacturing/sources/maker_catalog.move` · Product Ledger、Control、访问与 Complete 入库 | `f19b20a8815b4bd82b1cf1706bbbae5ba58301f395a58b0a9cbe4ca4600444a9` |
| C6 | `soulidity_foundation/sources/revenue.move` · root、revision、actor + attempt、回执。源测试见 `soulidity_v1/tests/revenue_tests.move`、`market_tests.move`、`paid_access_tests.move` | `9e307e4d6c944419179bc9e4fbcc39e006e6e118c9d6d083ee3e23189515fdaa` |
| C7 | `soulidity_application/sources/vault.move` · 保存实际资产和资金，旋转私有代际 | `97e169c6c691ee9b6104f3b58e592eef0cb9a80eda8397e891d0590a9a84b84c` |
| C8 | `soulidity_collection/sources/collection.move` · Right、成员与快照 | `4d58ae5776b84972a66e59a35c942d6d1d55648acfa8d8830a48cda546f28982` |
| C9 | `soul_channel/sources/agreement.move` · 实例佣金、owner + AdminCap、暂停退出 | `657dfe434cfde0079fd9a166f35d45c007c9496dd64db94092db0938dd4c8113` |
| C10 | 确认手册 `baseline/ac-exact` 提交 `65b4218012b54c37966a5ad88e803a9d66185ff4` 的 `move/animacraft_v8_runtime/sources/runtime_v8.move` · Pack Treasury 与 control epoch | `3f4dc15af214f6777cfd42306e596ef5a9e64c07db9535fab842bbb21e6745dd` |

原界面参照手册 `so40-sell-price`、`so41-sell-authorize`、`so47-my-activity`、`so49-update-price`、`so50-delist`、`so52-native-sell`。规格参照生态白皮书 E12、E14、E17–E19、E21，以及首发规格 V1-09–11。E17 记录生产新增交易验收 0/4。这里的实测仅覆盖指定 H5 账本。源码阅读和设计补图另记，独立复验见交接。
