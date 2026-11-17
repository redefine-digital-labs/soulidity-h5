# 07 衣柜清晰度补丁

基线为 `0d5e420d8bfe4ea8b9a0705c27c4e17405c82a69`，独立工作树为 `07-wardrobe-clarity`，分支 `codex/role-07-wardrobe-clarity`。

修改范围为 `src/soulidity.jsx` 的 WardrobeControls、`src/journey.css` 的衣柜样式。后续补角色脚本与证据，`dist` 仅由本角色构建验证，统一构建由集成生成。

| 原动作 | 本轮动作和结果 |
| --- | --- |
| 样式卡、款式选择与组合款 | Try on 统一进入预览。预览旁唯一的保存入口为 Wear and save。选款弹窗只做 Try on。 |
| 钱包装备 | Wallet items 只列钱包持有物。保存前说明转入该 Soul 并穿戴。Move to wardrobe 单独转入收纳，费用 0。 |
| 已装装备 | Wearing 区列准确当前槽与一个实例。Remove to wardrobe 只从穿戴进入收纳，保存费 0.02。Return to wallet 单独取回，费用 0。 |
| 衣柜收纳 | Wardrobe storage 排除当前已穿戴实例。仅该槽的收纳行，允许试穿和取回，精确 ID 在可展开 Object details。 |
| 撤销的当前穿戴 | 提示当前穿戴继续，移除、替换或改款/颜色触发新装资格检查。保存/移除/取回审核提前说明无法再装。 |
| 页面目的 | 原封面只通过 Original cover 查看。当前穿戴与预览并排。Private saved outfits 用现有 NativeLoadouts 折叠管理，Public Showcase 回该 Soul 公开展示页。 |

待交付源提交与回归结果将追加在本文件。补丁采用已有请求系统和 model 门禁。集成按自己的新版原型冻结并完成第二轮。

## 可合入源码与复验

请顺序 cherry-pick `1c4f5a18a67a5d06ec9cba094a703c8e678ebca5`、`d238497`，均为纯源码（`src/soulidity.jsx`、`src/journey.css`）。构建时生成统一 `dist`。本目录的原型、测试与证据另提交，源代码无需等待证据合并。

| 测试入口 | 新动作 |
| --- | --- |
| 槽选择 | `Gear slot / Body slot` 保持。选中槽返回路径为 `/so/wardrobe/<Soul>/slot-<key>`，冷重开仍在该槽。 |
| Maker/Pack 卡 | `Try on <name>` 是 accessible name，内容仍显示产品名称与来源。点击仅预览。 |
| 实例 | `Equipment location` 内选 `Wardrobe storage (N)` 或 `Wallet items (N)`。行有 `data-item-id`，内部按钮 Try on，弹窗 Try on 内继续点 Try on。 |
| 保存 | 预览旁 Wear and save，进入同名确认。确认列费用、入柜效果、受限移除后果，按 Continue to wallet review → Approve and continue。成功标题 `Wear and save · Success`。 |
| 脱下 | 当前槽 Remove to wardrobe，同名确认 → Continue to wallet review → Approve and continue。成功标题 `Remove to wardrobe · Success`。必选槽为 Restore included default。 |
| 收纳/取回 | Move to wardrobe / Return to wallet 各自确认 → Continue to wallet review → 原钱包批准。成功标题与动作一致。费用 0。 |
| 重复引用 | 当前实例不会出现在收纳和钱包列表。精确对象在 `Object details` 的折叠 Meta 内。库存行用 `[data-item-id]`。 |
| 旧搭配 | Private saved outfits 展开成熟 NativeLoadouts。应用搭配只进入预览，再走 Wear and save。 |
| 公开和封面 | Public Showcase → 同一 Soul Wardrobe 详情页，Current outfit / Original cover 只切展示模式。 |

验收映射为 R05/J05、R07/C03、C06、U01–U08 及 A01/A04。Marketplace 到 Pack 的资格与连续购买由 01/04 接续，09 交买卖清单，Root 负责请求票据。首轮三种宽度通过所列归属/费用/取消/买方接手/撤销路径。冻结后的第二轮须使用同包与精确指纹，再回归付费 Pack 选样/保存、继承资格、两钱包交付、撤销后原装配与主动退出。
