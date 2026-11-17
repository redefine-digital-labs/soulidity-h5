# 07 · 衣柜动作与位置清晰度

本轮从 `0d5e420d8bfe4ea8b9a0705c27c4e17405c82a69` 建独立分支 `codex/role-07-wardrobe-clarity`。源码提交为 `1c4f5a1`、`d238497`，修改衣柜动作与结构、市场 Packs 标签。20 项模型检查通过。1440、390 与 320 的全新 Chrome 会话分别从 Market 和 My Souls 的正常入口实跑。 [可点击前后对照](index.html) · [集成接口和验收接续](handoff.md) · [构建与图片指纹](evidence/manifest.json)

| 操作 | 原页面与改后行为 | 结果与费用 |
| --- | --- | --- |
| Try on | 原 Select Style 弹窗同时有 Try component 和直接 Equip/Replace，预览旁又有两种保存。改后选款弹窗只做 Try on，预览旁唯一保存为 Wear and save。 | 不新增请求、扣款、改归属或修订。取消后原状态保持。 |
| Wear and save | 显示试穿后的形象、实际变更部位、钱包物件转入效果和费用，确认后走原钱包审核。 | 0.02 demo USDC。同实例进入该 Soul 衣柜并穿戴，刷新读回。取消确认不保存。 |
| Remove to wardrobe | 原 Unequip 语义不明显。改后说明只脱下并留在该 Soul 的收纳中。必选部位显示 Restore included default。 | 0.02 demo USDC。清当前槽引用，保留衣柜归属，随 Soul 交付。 |
| Move to wardrobe | 钱包库存的独立动作。审核明确转入收纳，不直接穿戴。 | 0.00 demo USDC。钱包行消失，收纳列表出现同实例。 |
| Return to wallet | 与脱下动作分别放置。确认说明若仍穿戴会同时脱下，取回后卖家可保留。 | 0.00 demo USDC。原实例回钱包，移除该 Soul 衣柜归属。 |
| 原有效穿戴的撤销装备 | 在 Wearing 显示准确限制。移除、替换、改款或颜色前提示之后不能再装；仍可取消。 | 保留当前穿戴，主动脱下后在收纳可见，Try on 禁用。可取回钱包，重新装仍按准入拒绝。 |

当前穿戴放在 Wearing，选中槽的收纳和钱包物件分别用 Wardrobe storage / Wallet items 查看。实例不再同时出现在两份库存区域，已装实例只在当前槽。款式、颜色变更仍经同一试穿与保存。库存行和审核以名称/状态为主，精确 ID、Maker/版本及 Product 放在 Object details，测试仍逐项核对准确对象。

Original cover 查看原成图，Current outfit 查看现用装配，Private saved outfits 继续使用成熟搭配组件并折叠，Public Showcase 回到同一 Soul 的公开展示配置。已移除 v3 visual reference extension。市场标签统一为 Packs。

## 首轮实际对象与恢复

OC Owner 从 Market → Components 买 `ITEM-BODY-B` 与 `ITEM-GEAR-C`（`REQ-00101/00102`），从 My Souls → Owned → Manage → Open Wardrobe 管理 `SOUL-DEMO-TINY / MAKER-TINY V1`。先以 Body 实例试穿、取消、再试穿、打开审核并取消，完整账本保持不变。Wear and save（`REQ-00103`）后刷新，当前 Body 只指原 ID，钱包和收纳列表均不再重复展示它。Remove to wardrobe（`REQ-00104`）后原 ID 留收纳。Return to wallet（`REQ-00105`）回钱包。Move to wardrobe（`REQ-00106`）只收纳。

Gear 经转入、试穿保存，OC Owner 从卡外 Sell 挂牌（`REQ-00109`）。切 Market Buyer 买同一个 Soul（`REQ-00110`），从自己的 Owned → Manage 刷新衣柜，当前 Gear 仍是 `ITEM-GEAR-C`，Body 仍收纳。卡外只保留 Manage 与交易。桌面和手机账本分别初始化，ID 在各自账本中对应。 [1440 结果](evidence/1440/readback.json) · [390 结果](evidence/390/readback.json) · [320 结果](evidence/320/readback.json)

撤销路径使用既有精确历史夹具 `docs/role-runs/integration/ecosystem-v2/c03-legacy-fixture.json`，原来源 `05c0cea`。确认同一 `SOUL-DEMO-TINY` 穿戴 `ITEM-00105` 后点 Remove to wardrobe。取消确认时仍保持穿戴；再次确认并保存后，原 ID 留在收纳，不能试穿新装。取回钱包后仍拒绝新装。 [移除前提示 390](evidence/390/09-revoked-removal-review.jpg) · [留在收纳并限制新装](evidence/390/10-revoked-in-storage.jpg)

测试脚本 `qa/wardrobe-clarity.mjs` 接受 HTTP 根地址、输出目录、宽度及可选 `before`。先运行 `npm run build` 并用本地 HTTP 提供 `dist`。旧版对照直接解包 `0d5e420` 的 `dist`，没有改写旧代码。示例为 `node qa/wardrobe-clarity.mjs <本地根地址> <输出目录> 390`。浏览器从菜单进入 Market/My Souls。取消后恢复是当前页面重开审核；签名失败、未知及旧报价继续使用现有请求系统，统一冻结后二轮由集成和独立验收覆盖。

新源码改变了可见按钮及审核步骤，原 QA 的 Equip/Unequip 名称需据交接表适配。旧全站通过结论保留。本目录给出角色首轮与可合入补丁，更新后的同包二审由统一集成冻结后追加。

角色预览的精确构建提交为 `fbe6755a0d3c3ef93999cfdd1c382827a9f072c1`。[可操作 H5](http://127.0.0.1:57685/#/so/mine) · [前后对照入口](http://127.0.0.1:64120/docs/role-runs/07-wearer/h5-clarity/index.html)。对照页在 1440/390/320 核过八个状态、按钮去向及图片加载。统一集成分支已接入两份源码提交，后续全站二审按集成的同一冻结包登记。
