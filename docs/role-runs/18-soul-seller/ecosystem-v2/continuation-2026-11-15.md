# 18 · 2026-11-15 续审

[2026-11-17 付费 Pack 与衣柜交割](soul-pack-delivery-2026-11-17.md) · [当前交互原型](index.html#M14.06/1)

下文记录原版本的设计、截图及验收。

[主报告](README.md) · [清单映射与状态覆盖](coverage.md) · [交接](handoff.md)

本轮补验此前尚未分开的「只买 Pass」「已附加未装备」，并让买家在交割后实际装备。另用独立账本验证内容权限换代。三个新增运行都从全新、无注入的 Chrome 157.0.8103.78 浏览器账本开始，经真实 H5 **My Souls → Owned** 操作。角色分支续审起点为 `f1c375a977506fcbde6afc6463299b8cd6081d3e`。

H5 从 `05c0cea16454531ff5a633e914e33830e9aaf287` 的 Git 归档提取，由本机 8828 提供。首页和 `app.js` 均 HTTP 200。HTML SHA-256 为 `10d414dcb00bf8a1008474f53d15d5ef1d1f3ca96e672000d74e688d34d36020`，应用为 `7fffc3ae87fc4492d6b918b9573d908a128b7a6d795853acf499ec94b69873ca`。这是补做的旧发布版证据。第二轮从新冻结全站入口另走。

| C01 分支 | 出售前 | 挂牌确认 | 成交与后续 |
| --- | --- | --- | --- |
| [M01.05 只买 Pass](index.html#M01.05/1) · 390 × 844 | OC Owner 以 REQ-00101 花 4.00 买 `PACK-ARCHIVE`，得 `PASS-00102`。打开附加审核 REQ-00103 后取消，UI 显示 **Access held**，默认 Gear 不变。 | Sell 列 `body · a, gear · a`，无 Pack Style。REQ-00104 收 0.02，卖家余额 95.98。 | Market Buyer 在 REQ-00105 付 10.00 得同一 `SOUL-DEMO-TINY`。持有期 0 → 1。Pass 留在 OC Owner，卖家可提 9.55。 |
| [M01.06 已附加未装备](index.html#M01.06/1) · 1440 × 1000 | 同一购买路径。确认 REQ-00103 附加费用 0.02，UI 显示 **Attached**。Gear 仍是 Maker 默认样式。 | REQ-00104 只卸两件默认选择，Pack 定义仍附加。卖家余额 95.96。 | REQ-00105 成交才清除旧附加，Pass 仍在卖家。买家衣柜显示 **Access required**。卖家可提 9.55。 |
| [M01.03 实际已装](index.html#M01.03/1) · 此前角色实测 | Body 为独立 `ITEM-BODY-B`，Gear 为 Pack Style，并有私有搭配。 | 这一支才列 `body · ITEM-BODY-B, gear · PACK-ARCHIVE`。 | 同一 Soul 签收。Item 和 Pass 留原钱包。成交清理原附加及私有搭配，原卖家仍能查保存回执。 |

两个新增 Pack 账本都未消耗 Player Complete 配额。买家实际走 **My Souls → Owned → Manage → Open Wardrobe → Gear slot → Phantom Scope B → Equip selected**。刷新后读到 **Current · Phantom Scope B**。买家余额经买入 100.00 → 90.00，换装后 89.98。原封面和绑定 V1 保留。切回 OC Owner，旧挂牌管理入口要求当前持有人，原钱包仍可在 Pack access 与 Activity 分别找到 PASS-00102、净销售所得 9.05 和原创版税 0.50。[只购未附加](evidence/2026-11-15/h21-pass-not-attached-390.png) · [已附加未装备](evidence/2026-11-15/h21-attached-not-equipped-1440.png) · [买家 Pack 访问](evidence/2026-11-15/h22-buyer-pack-required-1440.png) · [买家实际装备 1440](evidence/2026-11-15/h23-buyer-uses-v1-1440.png) · [390](evidence/2026-11-15/h23-buyer-uses-v1-390.png) · [原卖家收益](evidence/2026-11-15/h24-seller-earnings-1440.png)

**C07 / S11.03** 用 1440 × 1000 账本。OC Owner 向 NFT Holder 发 Character Grant（REQ-00101），设 Memory 价格 2.00、24 小时（REQ-00103）。NFT Holder 可见 Character 下载按钮，买 Memory（REQ-00104）后读到 Founding memory，余额 98.00。原卖家挂牌（REQ-00106），Market Buyer 按 10.00 买同一个 Soul（REQ-00107）。新持有人可读原 Memory，也可见追加入口。切 NFT Holder 刷新后，Character 无下载入口，Memory 的阅读、追加与原购买价入口均不再出现。原 REQ-00104 仍可由 NFT Holder 打开，切 OC Owner 即受钱包限制。旧卖家也无 **Authorize** 与 **Save pricing**。旧读者余额仍为 98.00。卖家总可提 11.50，由先前内容收费净额 1.95 和 Soul 收益 9.55 合成。真实退款与续期另按冻结合约核对。[授权换代原型](index.html#S11.03/1) · [成交前可读](evidence/2026-11-15/h25-content-access-before-sale-1440.png) · [成交后旧读者受限](evidence/2026-11-15/h26-content-access-after-sale-1440.png)

旧版 Sell 与 Buy Soul 能说明原图、V1、永久衣柜和钱包独立物件。确认页缺少 Pack 附加在挂牌和成交两个阶段的去向、旧搭配在成交时的变化，以及旧内容权限的实际影响。结果要在衣柜和访问界面才可观察。C01、C07 的展示差异交给集成。衣柜挂牌时只读，内容配置仍按自己的权限规则判断。

新增四条子情境的 14 屏已在 1440、390、320 宽度检查入口、按钮去向、证据读图和横向溢出。320 结果限可点击原型。
