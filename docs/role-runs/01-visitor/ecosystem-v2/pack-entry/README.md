# 01 · 付费 Pack 购买前置与接续

2026-11-17 按产品管理分支 `d02c692` 的交接口径续跑。公开 Pack 可浏览，购买需选择当前钱包持有的兼容 Soul。创建或接收同一 Soul 后才进入独立的 Pack 审核。规则来源见 [Soul、Pack、衣柜与交割](https://github.com/redefine-digital-labs/soulidity-h5/blob/d02c692/docs/ecosystem-roles/Soul-Pack-%E8%A1%A3%E6%9F%9C%E4%B8%8E%E4%BA%A4%E5%89%B2.md)。

- Pack 作者分支 `2cb28ef7a169e3d638ba0b4db187837d908f6d87` 的已提交 `dist` 由本机 8893 提供。实际 HTTP app SHA-256 为 `5334438581b6435df555f693853c6df2d88d8ee74e928a25f829b413d9b7fdc8`。这是实现候选专项，独立全站轮次仍待冻结。原 `7ff6408` 的历史验收继续按其规则读取。
- 从同一源码应用 [访客接续补丁](visitor-pack-handoff.patch)。编译出来的 app SHA-256 为 `860aac4e9453ae226c2f86774f91cd809c0bafdda42ea7625b73ea382e46d4d6`，放进原 dist 的本机隔离副本 8894。CSS 字节与原构建相同。22 项模型测试通过。独立目录的全站目录生成因旧步骤 `04-player/pack-locked` 的证据图未通过校验，产品 app 已编译并可单独复验。
- Chrome 157.0.8103.79。桌面 1440 × 1000，创建与付款支线 390 × 844。门禁、创建、市场接收分别开全新上下文。市场明确以 `/?journey=01-visitor#/so/market` 启用角色样例 Trail Scout，其他路径只用正常表单与模拟钱包。每个上下文的请求序号独立。

[可点旅程](prototype.html) · [源候选证据](source/results.json) · [隔离修正版证据](patch/results.json)

| 子情境 | 用户操作与结果 | 证据 |
| --- | --- | --- |
| E04.07 · 未连接 | 打开 `/#/so/pack/PACK-ARCHIVE`。本候选冷启动仍默认 Maker Creator，手动断开后刷新仍未连接。公开展示 `PACK-ARCHIVE`、`MAKER-TINY · V1`、4.00 demo USDC 和内容。主操作为 **Connect demo wallet**。取消弹窗后账本逐字节一致。没有目标选择、购买审核或新增请求。 | [未连接](source/01-disconnected.jpg) |
| E02.05 · 当前钱包无兼容 Soul | 在原 Pack 详情连接 **Market Buyer**。无兼容提示与 **Create a compatible Soul**、**Find a Soul in Market** 同时可见。没有选项和审核，现有 Pack 内容仍可读。 | [连接后的空态](source/02-no-compatible.jpg) |
| E04.08 · 非当前持有人 | Market Buyer 直达 `/#/so/pack/PACK-ARCHIVE/SOUL-DEMO-TINY`。原版与无兼容状态共屏。切到 Starfarer 的 **OC Owner** 后，同页带入该 Soul，准备零确认请求 `REQ-00101`。切回 Market Buyer 查同一直链请求，费用与目标全隐藏。切回 OC Owner 后原请求和阶段完整恢复。补丁加了对当前钱包或版本不适用的说明。 | [错钱包或版本说明](patch/03-not-current-holder.jpg) |
| E02.06 · 创建兼容 Soul 后继续购买 | 无 Soul 空态 → **Create a compatible Soul** → TINY V1 Player → **Start making** → **Identity** 填 Visitor Trailmaker → **Export & Complete → Player Complete**。0.04 + 0.06 两段确认后，`REQ-00101` 发给 Market Buyer 同一个 `SOUL-00102`/ `OC-00102`，绑定 `MAKER-TINY · V1`。此时余额 99.90，Soul 没有 Pack Pass，Complete 未报价付费 Pack。原回执须从市场或衣柜再找 Pack。补丁回执 **Continue to Pack offer** 带回 `/#/so/pack/PACK-ARCHIVE/SOUL-00102`，已选刚创建的 Soul。 | [原回执](source/04-created-receipt.jpg) · [修正版回执](patch/04-created-receipt.jpg) · [创建后目标](patch/05-created-selected.jpg) |
| E02.06 · 对同一 Soul 购买和使用 | **Review Pack purchase** 核对 Pack、目标 Soul、V1 和 4.00。单独确认 `REQ-00103`，`PASS-00104` 绑定 `SOUL-00102`。**Open Soul Wardrobe** 回到此 Soul 和该 Pack。独立确认 0.02 的 Attach，再选择 Gear 的 Pack 样式并保存，刷新读回实际装备。 | [独立付款](patch/06-review-SOUL-00102.jpg) · [实际装备](patch/09-equipped-after-refresh.jpg) |
| E02.07 · 接收兼容 Soul 后继续购买 | 角色入口初始化仅用于已有 Trail Scout 挂牌的模拟场景。**Find a Soul in Market → TINY Trail Scout → Buy Soul**，14.00 的收据 `REQ-00101` 交付原 `SOUL-DEMO-PREVIEW`。从 **My Souls → Manage → Open Wardrobe → Browse Pack access** 选 Archive Expedition Pack，再 **Open Pack offer**，带入同一 Soul。4.00 的 `REQ-00102` 绑定 `PASS-00103`。切回旧持有人 Maker Creator，原 Wardrobe 和原 Pack 直链都受限。 | [接收后带入目标](source/07-acquired-selected.jpg) · [接收后的付款审核](source/06-review-SOUL-DEMO-PREVIEW.jpg) · [旧持有人状态](source/08-former-holder.jpg) |

## 交接与新冻结复验

- 04/08 和集成可把补丁的两处行为移入最终候选。创建链接应带 `Maker ID / Vn / Pack ID`，完成回执用实际签发的 Soul ID 返回报价，点击前核对 Pack 仍在售、Soul 兼容且钱包仍是持有人。普通 Player 完成可沿原入口使用。
- 09 和集成提供一个确实符合目标 Release 与部位的挂牌。现候选的市场按钮打开通用 Souls 列表。常规市场如果只有 Wayfinder 之类的不匹配 Soul，需让用户知道当前没有匹配挂牌并保留创建入口。现有成功证据使用 Trail Scout 角色样例。
- A02 用唯一冻结候选先跑钱包 A 无目标、创建或买入，再用各自兼容资产和非持有人直链对照。购买前核对 Maker、版本、Pack、同一 Soul 和费用，切钱包时清掉旧审核，切回恢复原请求。确认后用同一 Soul 读回衣柜与 Pass。C01 的完整转卖交割与卖家原回执由 09/18 和独立验收继续核对。
- 默认未连接仍是单独集成项，沿用 [前一轮冷启动记录](../README.md#冷启动补丁)。旧钱包 Pass 无自动归属依据，本轮不判定迁移及退款。
