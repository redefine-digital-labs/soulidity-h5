# H5 操作与信息清晰度统一交付

本轮统一来源是已验收的 `0d5e420`。现冻结产品源码 `c3d332edac88f84b0260119f76fe4c850c588214`，372 文件的静态归档 SHA-256 为 `877042ce1081daa91b5f02164cd7048a5b6a84fff5b8a14052dfc8445298bdca`。源码位于 `codex/h5-clarity-20261117`，证据提交后续递增，产品和静态制品不随证据提交改变。

[冻结单](freeze-2.json) · [逐文件摘要](archive-files-2.json) · [首轮 22/22](candidate-2/round-1/README.md) · [独立第二轮 22/22](candidate-2/round-2/README.md) · [当前状态](status.json) · [问题和修复历史](preparation-history.json)

## 操作结果

| 范围 | 已实现行为 | 本轮画面 |
| --- | --- | --- |
| 衣柜动作 | Try on 仅预览；Wear and save 保存实穿；Remove to wardrobe 收纳同一实例；Return to wallet 取回钱包；费用、确认、回执一致。 | [试穿](public-screens/07-preview.jpg) · [实穿](public-screens/07-worn.jpg) · [收纳](public-screens/07-stored.jpg) |
| 区域和用途 | 当前实穿、Soul 收纳、钱包物品和未保存预览可区分；同实例不重复列入钱包及收纳；原封面、私有搭配与公开橱窗有独立用途。 | [钱包物品](public-screens/07-wallet.jpg) · [衣柜审核](public-screens/07-review.jpg) |
| 买卖确认 | 形象和随行 Pack／实穿／收纳先呈现，取回物品明确排除。卖方区分挂牌费与成交收入，买方先看总付。精确对象收进可展开详情，历史回执保持原快照。 | [卖方](public-screens/18-listing.png) · [买方](public-screens/09-review.png) · [回执](public-screens/09-receipt.png) |
| 原因和下一步 | 未连接、无 Soul、错误 Maker／版本、未启用衣柜、非持有人、挂牌中分别说明。免费和内含 Pack 按各自策略给资格与费用。 | [门槛读回](round-1/gates/readback.json) |
| Pack 连续旅程 | Market → 精确 Maker 版本 Player → Complete 回执 → 原 Pack 及新 Soul → 单独购买 → 衣柜试穿保存刷新。同钱包另一只 Soul 需独立资格，继承有效 Pass 可直接使用。 | [创建回执续接](public-screens/04-complete-return.jpg) · [购买](public-screens/04-pack-receipt.jpg) · [实穿](public-screens/04-pack-worn.jpg) |

本轮保持同一套导航、素材及组件，用户业务文本统一为 Pack。角色目录已更新 15 张本轮实拍。历史角色截图及验收记录仍保留相应版本标记。

## 校验边界

首轮在冻结原归档重新解包后的独立本地服务完成 22 项，包含 1440／390 完整操作、320 关键控制及三宽度 Pack、衣柜和交易整段。另有 36 项门槛、23 项模型检查，目录为 17 角色／129 步／18 交接／47 H5 路由，页面错误 0。

独立验收在另一份同归档解包服务上重新执行第二轮，22/22 通过。新归档在验收前后指纹一致，历史回执文字及人物图像保持一致。Sites 正在使用这一份候选 2 发布，发布信息以 `status.json` 的最终读回为准。

所有金额、钱包和回执来自 H5 模拟账本。原正式前端及合约交接保留在 `fdc4495`，有各自源码、ABI、部署和链上回执的验收范围。


候选 1 的独立复验在 CL06 确认私有搭配按钮与预览行为不一致，已禁止发布。候选 2 将按钮改为 Try on saved outfit，并明确 Wear and save 确认保存，三宽度增加了完整私有保存、换装、重开试穿和实际应用读回。候选 1 的归档及失败现场全部保留，正式交付仅采用候选 2 两轮通过后的结果。
