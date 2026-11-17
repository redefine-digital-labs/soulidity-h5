# 08 · 2026-11-17 续审

同一个 V1 Soul 在 Maker 发布 V2 后，分别由卖家和买家实际穿戴同一个 V1 Pack。挂牌确认后卸下当前 Gear。成交后原持有期的附加清空，卖家的 Pass 保留，买家可用独立的 Pass 重新附加和穿戴。两次分别在 1440 × 1000 和 390 × 844 完成。[同一 Soul 的跨钱包旅程](index.html#B06.08/1)

本轮源为 `7ec8ccf563d8dc33e53a6f9ec73333f5277afd2f` 的 Git 归档。服务地址 `http://127.0.0.1:8878/`，Chrome `157.0.8103.79`。两个视口分别从无注入的模拟账本开始。两份账本生成相同的 ID 字符串。每份账本内单独对照买卖双方。附带的脚本核对了 html、app 和 theme 的 HTTP 200 与 SHA-256，并执行浏览器旅程。该提交的 19 项既有模型测试全部通过。[回执与构建指纹](evidence/sale-handoff-2026-11-17.json) · [浏览器脚本](evidence/sale-handoff-replay.mjs)

| 动作 | 权益、费用和读回 | 实拍 |
|---|---|---|
| Maker Creator 从 Maker 页发布 V2，之后切 OC Owner 买 V1 Pack | `REQ-00101` 发布 V2。原 `SOUL-DEMO-TINY` 和 `PACK-ARCHIVE` 都绑定 `MAKER-TINY V1`。`REQ-00102` 付 4.00 demo USDC，得到 `PASS-00103`。Soul 当前装备与附加未变。 | [桌面](screens/x1440-pass-only.jpg) · [手机](screens/x390-pass-only.jpg) |
| 从 Pack 打开精确 V1 Player，保持基础选择，打开 Export & Complete | 没有 Pack 费用行，未消耗额度。Continue editing 返回原工作区。 | [桌面](screens/x1440-unselected-quote.jpg) · [手机](screens/x390-unselected-quote.jpg) |
| Pack 详情 → Open Wardrobe → Attach Pack definition → 选 Gear → Review equipment request | `REQ-00104` 附加与 `REQ-00105` 装备各付 0.02。刷新同一 Soul 读到 Archive Expedition Pack、revision 3。 | [桌面](screens/x1440-seller-v1-equipped.jpg) · [手机](screens/x390-seller-v1-equipped.jpg) |
| My Souls → Owned → Sell，在钱包审核先取消再恢复 | 列出待卸 `gear · PACK-ARCHIVE`。取消后价格仍为空、Gear 仍在。原 `REQ-00106` 恢复并以 0.02 挂牌，售价 10.00。槽清空，Pack 定义仍附加。 | [桌面](screens/x1440-list-confirmation.jpg) · [手机](screens/x390-list-confirmation.jpg) |
| Market Buyer 在 Market 搜同一 Soul → View → Buy Soul → Prepare purchase request | 10.00 交割 `REQ-00107`。Soul ID、原图、原配方和 Maker V1 保留，持有期 0→1，附加清空。卖方净销售所得 9.05、原创版税 0.50。Maker 得 0.20，协议费 0.25。 | [桌面](screens/x1440-sale-confirmation.jpg) · [手机](screens/x390-sale-confirmation.jpg) |
| My Souls → Manage → Open Wardrobe → Browse Pack access | 新持有人看到 Access required，首个 Pass 仍属原钱包，可自然导航到 Pack offer。前序完成和付费历史保留。 | [桌面](screens/x1440-buyer-access-required.jpg) · [手机](screens/x390-buyer-access-required.jpg) |
| 新主人选择另购 → Attach → 选 Gear 保存 | `REQ-00108` 付 4.00 得 `PASS-00109`。`REQ-00110` 附加与 `REQ-00111` 保存各 0.02。冷刷新读到原 Soul V1、Gear 为同一 Pack、revision 7。钱包余额 85.96，Pack Complete 用量仍未开始。 | [桌面](screens/x1440-buyer-v1-equipped.jpg) · [手机](screens/x390-buyer-v1-equipped.jpg) |
| 切回 OC Owner，打开原 Wardrobe 与 Pack access | 失去原 Soul 写入口，`PASS-00103` 仍存在，钱包余额 95.94，收益可另查 9.55。角色 08 的交接提供 Pack 发行、精确 Maker 版本与独立 Pass 边界。 | [桌面](screens/x1440-seller-owner-gate.jpg) · [手机](screens/x390-seller-owner-gate.jpg) · [卖家 Pass 桌面](screens/x1440-seller-retains-pass.jpg) · [手机](screens/x390-seller-retains-pass.jpg) |

出售与购买确认显示 Soul 与价款，缺少 Pack 附加在挂牌和交割两个时间点的变化，以及 Pass 留在原钱包的交付说明。C01 的账本读回已核对，确认页交付说明待集成补齐。原型记录这一缺口。新持有人另购 Pack 是可选续用路径，作为单独交易发生。[集成接续](handoff.md#2026-11-17-续审接续)

## 相邻旅程证据

- **J02、R03。** 角色 02 在旧发布基线上实测自上传内容、已有 Soul 永久开启、取消续做、换装和卸空，角色 10 在同一对象继续。上传来源激活后的 V1 对独立 Item 发行仍有资格门槛。该夹具的穿戴属于上传 Maker Style。集成需提供合法且兼容的来源再走独立发行路线。[02 的续审](https://github.com/redefine-digital-labs/soulidity-h5/blob/ebf7bb695ae41f667a316e64a9a2ffb6cf481763/docs/role-runs/02-uploader/ecosystem-v2/continuation-2026-11-15.md)
- **J04、C03、R07。** 角色 17 的旧发布基线证明 V1 独立 External Item 的发行、收件、换手、实际装备，以及撤销后保留已装、卸下、新装拒绝。角色 06／07／17 在冻结版复验旧撤销记录和当前放行规则。相关 Item 与本轮 Pack 分属不同对象。[17 的新诊断](https://github.com/redefine-digital-labs/soulidity-h5/blob/0ce36b0ef65d1146f53308b6ffb7e472f52511a9/docs/role-runs/17-component-trader/ecosystem-v2/diagnostics-2026-11-15.md)
- **C01。** 角色 18 补有只购 Pass 与已附加未装备两个独立旧版账本，均在交割后实际装备 Maker 基础样式。本轮另用 `7ec8ccf` 验了已装与新主人另购后实际用同一 Pack 的路径。冻结验收时按步骤复用同一对象和钱包。[18 的续审](https://github.com/redefine-digital-labs/soulidity-h5/blob/a2a97e7ae1a865bb1c88098a278aa5786fb03c37/docs/role-runs/18-soul-seller/ecosystem-v2/continuation-2026-11-15.md)

## Pack 撤销的原 Runtime 边界

`runtime_v8.move` 的撤销函数只改 Registry 记录和 revision。原 Pass、已保存 Loadout 的定义和选择引用仍可读。新附加、新选择、选择证明、Complete 授权分别查 active admission。约第 3938 行的 `clear_non_external_selection_v8` 检查 Loadout holder 和当前 revision，不查 Pack 准入，所以源码允许符合条件的持有人清除旧 Pack 选择。约第 5524 行的 `prove_equipment_pack_definitions_v8` 是既有定义校验，与 `prove_pack_selection_v8` 的实时选择证明分开。部署版本的按钮、清除提交、渲染结果和后续重选仍按同一对象实际核对。[撤销和退出原型](index.html#B05.11/1)

复跑时从 08 的 Git checkout 根目录使用 `git archive 7ec8ccf dist`，把提取的 `dist` 在 8878 提供静态服务。用 `PACK_CHROME` 选择本机 Chrome，或用 Playwright 的浏览器。设置 `PACK_SCREEN_OUT` 为临时目录以保留本轮原图。运行 `node docs/role-runs/08-pack-author/ecosystem-v2/evidence/sale-handoff-replay.mjs`。先前的 `ffcd748` 和发布版 `05c0cea` 证据沿原索引打开。
