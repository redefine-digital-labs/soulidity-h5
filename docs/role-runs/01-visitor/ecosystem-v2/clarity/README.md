# 访客首次进入 Pack · H5 清晰度修复

2026-11-17。基线 `0d5e420d8bfe4ea8b9a0705c27c4e17405c82a69`。本角色代码提交 `86eff04`、`5b86317` 在 `codex/visitor-pack-clarity`，修改 Pack 资格、市场下一步和接收回执。Player 完成回执沿 04 的 `6b1eb3a` 约定进行组合复验。

[打开可运行 H5](http://127.0.0.1:8912/#/so/market) · [前后画面和操作原型](prototype.html) · [集成交接](handoff.md) · [代码补丁](visitor-eligibility.patch)

## 已完成的入口与门禁

| 用户状态 | 修复前 | 当前原因与实际下一步 |
| --- | --- | --- |
| 未连接 | 普通空白会话默认 Maker Creator；Pack 入口未说明先选目标 | 普通入口和刷新为 Connect demo wallet。公开内容与价格可读，连接后选择自己的 Soul。取消连接不写账本 |
| 当前钱包没有 Soul | 泛化为 Acquire or complete a compatible Soul | 明示当前钱包无 Soul。Create a compatible Soul 保留 Pack 和固定版本，Find a compatible Soul 只列支持该 Pack 的挂牌 |
| 有 Soul，但版本不同 | 和无衣柜合并为 does not match this exact release or lacks a compatible wardrobe | 可选自己的 Soul，说明要求的 Maker/版本。创建或找兼容 Soul 可继续 |
| Soul 衣柜未开启 | 同上 | 显示该 Soul 未启用衣柜，Set up wardrobe 进入同一对象的配置。之后仍按实际绑定的 Maker/Part 核对兼容 |
| 其他钱包的 Soul | 泛化为 unavailable for this wallet | 明示该 Soul 属于另一钱包，Switch wallet 可回当前持有人；也可选自己持有的 Soul |
| 当前 Soul 已挂牌 | 只显示 Delist 文本 | 给出挂牌原因，Manage listing 可直接处理。撤单后重审购买 |
| 部位不兼容 | 合并为不兼容或无结果 | 明示该 Pack 要求的 Parts，提供创建/查找兼容 Soul |
| 已为此 Soul 买过 | 页面可能强调钱包已有资格 | 当前 Soul 读回自己的 Pass，Use Pack in wardrobe 直接使用。同一钱包的另一只 Soul 仍需独立付款 |
| 免费/内含 Pack | 规则说明泛化 | 免费领取为钱包资格，Player Complete 费率和额度提前显示。内含说明需对应 Maker access；匿名都先连接 |

Pack 页标题和返回文案统一 Pack。Pack/Pass/版本标识可在对象详情展开。WardrobeSetup 的 Prototype extension 改为实际永久启用说明。

## 从普通 Market 实走

使用 Chrome 157.0.8103.79，桌面 1440 × 1000 和手机 390 × 844 各开独立空白上下文。320 × 720 验普通 Market、Pack、连接取消、空持仓与创建按钮。全链以可见入口操作，Pack 的定向错误链接另用受控状态测试。

1. Market → Packs → Archive Expedition Pack。取消钱包选择后账本仍无新增。连接 Market Buyer，此钱包没有 Soul。
2. Find a compatible Soul 进入该 Pack 的匹配列表。本账本无合格挂牌时显示空结果，创建和返回 Pack 均可点。回原 Pack 后 Create a compatible Soul 到 `/ac/player/MAKER-TINY/v1/PACK-ARCHIVE`。
3. Start making → Identity → Export & Complete → Player Complete，两段 0.04 + 0.06 确认 `REQ-00101`。拿到 `SOUL-00102`，属于 Market Buyer，绑定 TINY V1，未购 Pack。此回执里的 Continue to Pack offer 来自 04 的已提交逻辑。
4. Continue to Pack offer 进入 `/so/pack/PACK-ARCHIVE/SOUL-00102`，带入刚创建的 Soul。Review Pack purchase 准备 `REQ-00103`，付款 4.00。切 OC Owner 隐去目标、金额与审核；切回 Market Buyer 恢复同一原请求。只确认一次，产生 `PASS-00104`。
5. Open Soul wardrobe 进入原 `SOUL-00102`。本版本付款成功即附加 Pack。选 Gear 的 Pack Style 只修改试穿，账本逐字节一致。保存穿戴消耗 0.02，刷新仍读回 `equipment.gear = PACK-ARCHIVE` 和修订 3。余额为 95.88。
6. 另开独立账本，把 OC Owner 的 Starfarer 挂牌于 8.00 作为接收测试。Market → Pack → Find a compatible Soul → 唯一兼容挂牌 → Buy Soul。原 `SOUL-DEMO-TINY` 由 `REQ-00101` 交付 Market Buyer；回执 Continue to Pack offer 返回原 Pack 并选中收到的同一 Soul。

第 5 步沿基线衣柜的控件标签完成；07 的 Try on / Wear and save 等文案与结构在统一候选继续集成。本角色只改 Market 区域，测试确认为预览零写入、保存后持久。没有把旧按钮的操作语义写成已改完。

## 可复跑的独立差异

版本不符、衣柜未启用、挂牌、其他持有人和固定 Part 的状态分别由 `initialState()` 的独立副本构造，均从 Market 进入 Pack 后选目标。测试点击每个处理动作，核对无购买请求和目的地。另以两只兼容 Soul 验已购 Pass 只对其中一只可用。免费/内含 Pack 在各自隔离数据中验证资格说明和零价钱包领取。

[当前执行数据及逐图 SHA-256](evidence/results.json) · [原版画面与指纹](before/results.json) · [20 项模型测试](model.tap)

## 组合构建与下一轮

- 本次角色源码为 `5b86317`。本机预览额外应用 [04 的回执段](04-result-links.patch)，来自 `6b1eb3a`，对创建前后同一 Pack 的版本、持有人、挂牌和在售状态进行重判。角色代码提交保留 04 的实际源段由其负责人集成。
- 组合 app SHA-256 为 `fbe7d0ece7f3fd0fa0efcf558e7bf9f0975e8f8155badd21e7a38239df47b8e2`，样式 SHA-256 为 `ce8ed98bf032387711eb2cae32766eb33f4821af6ede5f6358364d52b02e73ae`。
- 本机归档 `outputs/visitor-clarity-preview/visitor-clarity-with-player-return.tar.gz` SHA-256 为 `ace4172940ea4ced50b893f4155ed81cdcdb5f7ec4788845d2552c13439720ab`。`freeze.json` 记录来源及入口。解包后用静态服务器即可复跑。
- 验收脚本 `qa/visitor-pack-clarity.mjs` 默认访问 8912，支持 `QA_URL` 和 `QA_EVIDENCE`。可在统一候选构建后指向其不可变副本。04/07 更新按钮时应按实际文案适配，保留对象与余额断言。
- 这是作者组合复验。新统一候选由集成完成一审并冻结，再由独立验收用同包双钱包复跑。生产真钱包配套与入口不以本机 H5 模拟代替。

验收映射沿用 E02.05–07、E04.07–08，追加 E04.09 版本不同、E04.10 衣柜未开、E04.11 已挂牌和 E04.12 Part 不符。对应 J01/J03/J06/J07、R04、C04/C10、U03/U04/U05/U06/U07/U08、A01/A04/A05，A02 等统一候选复验。
