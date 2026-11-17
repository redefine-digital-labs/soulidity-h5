# Player · Pack 购买前提示与连续旅程

2026-11-17。角色 04 负责本轮第 4、5 项。代码从总任务的 `0d5e420d8bfe4ea8b9a0705c27c4e17405c82a69` 创建独立分支 `codex/role-04-player-pack-clarity`，候选为 `2c5dd2b3c706e89918e1c17b4d94ec9e696c4bb6`。可点击原型就是这份 H5，使用现有导航、素材和组件，从 Market 开始操作。 [打开 Market](http://127.0.0.1:8964/?journey=01-visitor#/so/market) · [集成补丁和路由约定](HANDOFF.md)

## 版本和浏览器

Chrome 157 的全新独立上下文覆盖 1440 × 1000、390 × 844、320 × 844。先对构建站点实跑，再解压同一归档、独立提供本地服务并在新浏览器中核对。归档 `outputs/pack-clarity-final/preview.tar.gz` 有 368 个文件，SHA-256 为 `692eccdb38cb1603623bb7d1a74bf16149e4dbcc614f4b23c9636b626b576672`。应用指纹为 `8c449c6c6f9cbd777f584279193b80b235fbb407812d604831c9d8339d83aac0`，归档与七项 HTTP 指纹全部匹配。20 项既有模型测试通过。 [冻结清单](freeze.json) · [归档和 HTTP 校验](archive-readback.json) · [构建站点首次读回](first-readback.json) · [归档站点复跑](journey/results.json) · [模型测试](model.tap)

本页记录角色首轮及该制品的可复跑校验。统一集成后，由独立验收在集成冻结包补齐第二轮。正式前端、合约配套和真钱包验收继续沿总控交接及其执行顺序记录。

## 购买前的具体原因

下表中的改前截图来自 `0d5e420` 的已归档站点，应用指纹为 `25e80b2f89dd72ac7947afdb55cfc6642b707b6b12acfa46497560b1128611ed`。门槛检查由 `initialState()` 构造明确的来源、版本、衣柜和持有组合，然后全部从 Market 点入 Pack，并在界面选择目标。只有门槛及继承组合使用这些演示夹具，主创建路径使用首次进入的演示账本。 [改前读回](before/readback.json) · [36 项最终读回](gates/readback.json)

| 情况 | 当前提示与下一步 | 改前与改后 |
| --- | --- | --- |
| 未连接钱包 | 提示连接以选择目标 Soul，点 **Connect wallet** 打开钱包选择。 | [前](before/390-disconnected-before.jpg) · [后](gates/390-disconnected-after.jpg) |
| 没有 Soul | 说明当前钱包没有 Soul，可以 **Create a compatible Soul** 或 **Find a compatible Soul**。 | [前](before/390-no-soul-before.jpg) · [后](gates/390-no-soul-after.jpg) |
| 不同 Maker | 说明这个 Soul 来自另一个 Maker，提供精确版本的创建入口和兼容市场。 | [前](before/390-wrong-maker-before.jpg) · [后](gates/390-wrong-maker-after.jpg) |
| 相同 Maker、不同版本 | 显示 Soul 使用 V2、Pack 要求 V1，提供 V1 的创建入口。该 Soul 仍可在下拉框中选择并看到原因。 | [前](before/390-wrong-version-before.jpg) · [后](gates/390-wrong-version-after.jpg) |
| 衣柜未启用 | 说明该 Soul 没有可用衣柜，引导至本 Pack 对应的精确 Maker 版本创建或取得兼容 Soul。 | [前](before/390-no-wardrobe-before.jpg) · [后](gates/390-no-wardrobe-after.jpg) |
| 对应槽位固定或缺失 | 显示缺少兼容 Gear 槽位，提供兼容来源入口。 | [前](before/390-fixed-slot-before.jpg) · [后](gates/390-fixed-slot-after.jpg) |
| 当前钱包不是持有人 | 选择目标后切换钱包，原目标保留在路由，显示实际持有人和 **Switch wallet**。 | [前](before/390-wrong-holder-before.jpg) · [后](gates/390-wrong-holder-after.jpg) |
| 当前 Soul 已挂牌 | 说明需先撤单，点 **Manage listing → Delist**。确认后从原回执继续回 Pack，目标仍为同一 Soul。 | [前](before/320-listed-before.jpg) · [后](gates/320-listed-after.jpg) |
| 免费 Pack | 说明钱包免费领取、Player 与兼容衣柜可用，以及该商品已有的 Complete 策略。本例领取 0.00，配置的后续每次 Complete 费用为 0.50。 | [前](before/390-free-before.jpg) · [后](gates/390-free-after.jpg) |
| Maker 内含 Pack | 说明随该钱包的精确 Maker 版本资格可用，先取得 Maker access。本例 Maker 资格支付 2.00，回执中没有 Soul 购买目标。 | [前](before/390-included-before.jpg) · [后](gates/390-included-after.jpg) |

受限分支没有新增请求和扣款。Pack ID、目标 Soul ID、Pass ID 放在 **Pack and purchase details** 中，仍可展开逐项核对。玩家选择的目标进入路由，刷新及切钱包后可以恢复。

## 首次进入的全程操作

1. Market → Packs → Archive Expedition Pack。选择 **Market Buyer**。当前没有 Soul，Pack 内容可看。点 **Create a compatible Soul**，到 `MAKER-TINY/v1/PACK-ARCHIVE` 的 Player，阅读许可并开始。Player 的 Packs 页显示该 Pack 的内容和购买去向。
2. 用基础部件完成 **Pack Target A**。Complete `REQ-00101` 先收取 0.04 存储，再收 0.06 发行，得到 `SOUL-00102`。回执上的 **Continue to Pack offer** 打开原 `PACK-ARCHIVE`，目标已选中这只新 Soul。改前需要从衣柜再次找商品。 [改前回执](before/390-02b-complete-receipt.jpg) · [改后回执](journey/390-02b-continue-to-pack.jpg) · [Player 内容预览](journey/390-02-player-preview.jpg)
3. 单独购买审核指向 **Pack Target A**。取消时余额仍为 99.90。换 OC Owner 时签名受限。换回发起钱包恢复，签后模拟结果未知时刷新并查询原交易。只有一条 4.00 的购买回执 `REQ-00103`，发放 `PASS-00104` 给 `SOUL-00102`。 [付款审核](journey/390-03-soul-purchase-review.jpg) · [错钱包](journey/390-04-wrong-wallet.jpg) · [付款回执](journey/390-05-pack-receipt.jpg)
4. 从回执进入同一 Soul 的衣柜。付款后原装备保持 Archive Visor A。选择 Pack 样式时只改变预览，账本装备仍是原值。保存后 Gear 为 `PACK-ARCHIVE`，其余六个部位和 Player 草稿保持原搭配。刷新后显示 **Current · Archive Expedition Pack**。保存费用为 0.02 demo USDC。衣柜动作在本角色候选中沿用现有按钮，集成时接角色 07 的统一文案。 [未保存试穿](journey/390-06a-unsaved-pack-preview.jpg) · [保存并刷新](journey/390-06-paid-style-equipped.jpg)
5. 同钱包再创建 **Pack Target B / SOUL-00107**。选择 B 时仍需另购 Pack，A 的 Pass 继续只属于 A。发布 Maker V2 后，单独购买 V2 Maker access 为 2.35，V2 Complete 两段为 0.04 + 0.31，其中发行段含 0.25 Maker 费用。V2 Soul 在 V1 Pack 页显示准确版本不符原因。 [第二只 Soul](journey/390-07-second-soul-requires-access.jpg) · [错版本](journey/390-08-wrong-release.jpg)

三种宽度均跑完上述路径。320px 也覆盖全部门槛、商品目标、付款、试穿和保存按钮，页面无横向溢出。

## 从市场取得 Soul

无 Soul 时点 **Find a compatible Soul**，市场只显示适配原 Pack 的 Soul，原 Pack 在页面中可返回。打开商品、核价并购买后，回执继续到同一个 Pack，并选中刚得到的 Soul。普通购买夹具的 Soul 价格为 14.00，后续 Pack 为 4.00，保存穿戴为 0.02，买家余额从 100.00 变为 81.98。 [取得 Soul 回执](gates/390-acquire-soul-receipt.jpg) · [最终衣柜](gates/390-acquire-same-soul-wardrobe.jpg)

继承夹具已把 `PASS-INHERITED-GATE` 配给挂牌的 `SOUL-PACK-GATE`。买家从相同市场路径取得 Soul 后，原 Pack 页直接提供衣柜入口。实际试穿、保存并刷新成功，Pack 购买请求为 0，买家余额为 85.98。单笔 14.00 的 Soul 买价和 0.02 的保存费用分别记录。 [继承后的购买回执](gates/390-acquire-inherited-soul-receipt.jpg) · [继承后实穿](gates/390-acquire-inherited-same-soul-wardrobe.jpg)

## 发现、修正与恢复

| 版本 | 发现和修正 | 回归 |
| --- | --- | --- |
| `0d5e420` | 从商品去创建时没有 Pack ID，Complete 回执没有原商品入口。把旧 `6b1eb3a` 的方案接入当前代码，再覆盖市场取得 Soul 的回执。 | 三种宽度的首次进入均返回原 Pack，预选 `SOUL-00102`。 |
| `e6e2d58` → `2c5dd2b` | 首版给衣柜未启用的 Soul 提供上传式设置入口。核对 `bindWardrobe` 后，确认该操作创建独立来源。最终改为引导到原 Pack 的兼容 Maker 创建或市场取得，避免玩家设置完仍不适配。 | 最终三种宽度显示准确门槛和兼容来源入口。 [首版页面](history/wardrobe-setup-first.jpg) · [首版读回](history/first-gate-readback.json) · [最终页面](gates/390-no-wardrobe-after.jpg) |

取消审核后从原请求继续。签后未知时在发起钱包查询原请求，回执只生成一次。当前 Soul 已挂牌时，先从 **Manage listing** 撤单再回原 Pack。换错钱包时用 **Switch wallet** 接回当前持有人。

## 可复跑命令

在本分支根目录运行。归档路径和指纹见冻结清单。独立验收的 `verify-dlc-freeze.py` 已通过本包的文件数、归档摘要和七项 HTTP 校验。

```sh
python3 -m http.server 8964 --bind 127.0.0.1 --directory outputs/pack-clarity-final/site
PREVIEW_URL=http://127.0.0.1:8964/ JOURNEY_QA_FREEZE=docs/role-runs/04-player/pack-clarity/freeze.json JOURNEY_QA_OUTPUT=outputs/player-pack-replay node qa/player-pack-clarity.mjs
PREVIEW_URL=http://127.0.0.1:8964/ JOURNEY_QA_OUTPUT=outputs/player-pack-gates-replay node qa/player-pack-gates.mjs
```
