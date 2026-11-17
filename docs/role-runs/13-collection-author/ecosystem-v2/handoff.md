# 13 · 集成与独立验收交接

[本轮回归与双钱包交接](restart-2026-11-17.md) 登记 7ff6408 历史证据与 fa692e8 的同成员交割回归。新版付费 Pack 绑定指定 Soul，永久衣柜和转入装备随该 Soul。下方旧候选的装备和 Pass 交付行为属于历史证据。

主责 Q01–Q04，管理基线 0b3cfce9846f7b82834777f15490f33134bb15ab。本分支完成第一轮角色走查和图稿。总控将下方台账行挂回 13，原编号保留。第二轮独立验收待新候选冻结后由独立任务执行。

| 台账补记 | 本分支交付 | 待处理 |
| --- | --- | --- |
| 13｜Collection 创建、发行与成员管理 · Q01–Q04 及点号子情境 | [旅程](journey.md) · [覆盖](coverage.md) · [原型](prototype/index.html) · [实跑记录](evidence.json) | 容量争用、发行时挂牌底价、错权/已满理由、成员卡归属。独立复验和生产证据另列。 |

## H5 集成需求

| 优先级 | 实际路径和对象 | 要求及验收 |
| --- | --- | --- |
| 阻断 · Q02.12 | 容量 2，批次 REQ-00101 发行 COLL-00102 与 SOUL-00103 后，Wayfinder 已签未决。Creator 从该 Collection 单独补一位会占最后一席，原批查询因 full 失败且不能停止。[当前入口](screens/E04-partial-add-visible.png) · [原批阻断](screens/E06-original-batch-blocked.png) · [D01](prototype/design/D01-partial-capacity.png) | 对同一 Collection 统一核当前有效剩余席，保护原批待发名额。冲突时给原请求入口和剩余成员，确认阶段也校验。已签先查。非冲突容量仍可用。为已经卡住的旧记录确认合法出口，保留前序 ID、回执和费用。 |
| 阻断 · Q03.06 | 系列底价 4，Add member 的 Ready to Mint 选 List this Soul at launch 填 1。确认后 SOUL-00105 以 1 挂牌，独立 Sell 输入最低为 4。[现状](screens/E05-add-launch-below-floor.png) · [D02](prototype/design/D02-member-floor.png) | 若保留 H5 的强制最低价，随发与独立 Sell 共用当前规则，审核和最终提交都校验。低价可修价或取消挂牌。若 floor 只作参考，两路径一起改说明和规则。产品需明确口径。 |
| 理由与读回 · Q03.03/.04 / Q04.01 | 错权和满员直达共用提示。集合卡面只有 Soul ID，持有人需要点开。[买方门禁](screens/1440-14-add-denied.png) · [满员直达](screens/1440-25-full-gate.png) · [交接详情](screens/390-24-full-collection.png) | 按当前钱包与容量给不同提示。Creator 满员回集合，错钱包按实际资格切换。沿原卡显示当前持有人，链接仍进对应 Soul；Owned 卡外只留 Manage 与 Sell/Manage listing。 |
| 已修回归 · Q02.02/.08/.09 / Q03.02 | 05c0cea 已清除无效替换残留，显示已发链接，未知 Retry 提示查询，单补员回执去掉 0 of 0。 | 保持这些结果，未知先查原签名。验候选不会重新进入旧批审核、跨钱包读私有回执或重复发行。 |

## 跨角色同对象交接

| 发出 → 接收 | 必须沿用的对象和边界 | H5 交接凭据 |
| --- | --- | --- |
| 13 → 14 Right | 新发 Collection 对应 Right。生产的 Collection ID、Right ID 和 Listing ID 分开。接方沿新 ID 搜索。 | 角色 13 的 Right 步骤点 14 报价，市场搜 COLL-00102。REQ-00105 交 Market Buyer，Creator 为 OC Owner。 |
| 13 → 18 卖家 → 09 买家 → 10/07 管理 | 单个 SOUL-00103。买家拿同一 Soul，当前钱包和 epoch 重新判。 | REQ-00108 挂牌，REQ-00109 成交，NFT Holder 的 Owned → Manage。Right 钱包的 0.60 收益行关联同一 Soul 与 Collection。 |
| 13 → 07 衣柜 → 18/09 再转手 | 独立使用账本的 SOUL-00107，绑定上传源 MAKER-00111 V1。成员费用与 Right 分开。 | NFT Holder 上传图层并永久启用，实装后挂牌、撤单再卖。Market Buyer 读同 ID、封面、V1 和永久状态。旧持有者写入口受阻。 |
| 13 → 15/16 内容历史与撤销 | 同成员的原 ID 和新 epoch。旧 Grant、外部阅读和私有历史按原授权与代际分别测试。 | H5 成交模型清当前 grants、accessPrices、loadouts 和附加 Pack，旧 receipt 归其准备钱包。本轮未构造旧权限撤销或付费历史。 |

## 第二轮独立验收执行单

入口为新冻结候选的角色 13 路由。提交号、应用 SHA-256、旅程入口 SHA-256、归档来源与证据目录待集成回填。另起新浏览器和新账本，从角色目录点 **打开 H5 起点**，确认 OC Owner 和 0 条请求，记录新的候选证据。

1. 在 1440/390 分别跑永久空系列、可交易空系列和真实目录。空系列和启动挂牌分轴。测试先完整再无效替换、有效两行超过容量、余额不足、错钱包。核失败阶段扣款和已付存储的实际去向。
2. 取消与拒签各核原阶段。部分发行后刷新回原请求，已签未知先查，错钱包直链被拒。候选支持便携时核同一请求、原签名、附件和回执。按阶段对账并分别打开两位成员。320 补查未知请求和钱包切换。
3. 复现 D01 最后一席争用，修复后另一个请求不能占用原批待发席位，原签名只能结算原阶段。另用非冲突余量试合法新增。低于、等于、高于底价的随发与独立 Sell 核 D02；旧错误挂牌与旧卡住请求各记合法退出。
4. 角色 14 接同一个新 Right，原 Creator 仍能从未满系列 Add，满员与错权分别验证。单成员买家只取得目标 Soul。读回 0.60 和来源对象，提款由 14 另验。
5. 单成员从 Owned → Manage 内永久开启并实际更换装备。取消挂牌不卸，确认后只读，撤单不自动装回。再买后同 ID、绑定版本和永久能力保留，前持有人禁写。带 Pass、独立 Item、已附加款式、私有搭配或旧授权时按 07/09/15/16 的同对象样本核对。
6. 逐图核按钮、返回、拒绝原因、费用和权限。生产验收附真实钱包/网络/配置、Kiosk、对象 ID、币种与净额、摘要、费用、索引和合法恢复证据。

## 候选与生产边界

- 拆包候选的 collection.move 定义独立 Collection/Right ID。create 写可转策略、容量、floor 和 Creator，并锁进合格 Kiosk。add_soul / add_kiosk_soul 核 Creator、Soul 创作者、协议、修订、未绑定和容量。add_source_member 另要求注册生产者见证与来源绑定。buy 核报价、revision/epoch、持有人、政策、托管、币种及有效期，只交接 Right 持有人和 Kiosk。[拆包候选源码](</Users/naoernue/Documents/ChatGPT/soulidity 合约/release/sprint-01/contract-source/move/soulidity_collection/sources/collection.move>)
- H5 费用为演示，批量按成员分阶段。原 v3 C29–C31 的恢复案例按分组。首发清单的 Commerce 双钱包新用例待真实匹配配置和合格 Offer；实际生产 floor 是否强制最低价按可执行路线确认，Gas/WAL、平台费和净额按配置及收据核。[首发发布清单](</Users/naoernue/Documents/ChatGPT/soulidity产品设计/Soulidity 与 Animacraft 首发发布清单.md>) · [白皮书](</Users/naoernue/Documents/ChatGPT/soulidity 合约/output/soulidity-ecosystem-whitepaper-20261109/Soulidity生态白皮书.md>)
- 仍缺新 H5 冻结候选和独立复验、生产候选的可执行 ABI/配置及消费方 linkage、确切账户/Kiosk/报价/回执、真实索引延迟和网络资格样本。Q03.07 注册来源或绑定既有 Soul、Q02.14 确认待索引作为候选边界登记。
- 拆包候选 Grant 以同 root、generation、当前 owner/issuer、scope 和期限判断。付费访问按 Kind、buyer、当前 owner/generation、scope 和期限判断，撤销移除访问条目。已确认回执与有效授权分别读。白皮书 § Seal 密钥门槛和撤销说明，已取得的明文、密钥、备份和公开资料不能靠后续撤销收回。受控转移、归还原钱包与历史可调用入口需要 15/16 用真实对象复核。[Grant 候选](</Users/naoernue/Documents/ChatGPT/soulidity 合约/release/sprint-01/contract-source/move/soulidity_content/sources/authorization.move>) · [付费访问候选](</Users/naoernue/Documents/ChatGPT/soulidity 合约/release/sprint-01/contract-source/move/soulidity_content/sources/paid_access.move>)

## 2026-11-17 增量交付

角色 13 的 [新实跑记录](continuation-2026-11-17.md)、[清单映射](coverage.md#验收清单映射--2026-11-17)及 [Q04.06–08 原型](prototype/index.html#Q04.06/1) 已接到 Q04，不改旧子编号。清单按项目保留的 Drive data.json 核对；验收任务统一回填。

| 接续方 | 验收清单 | 用同一对象继续的条件 |
| --- | --- | --- |
| 02 / 05 / 07 / 17 | R03、R05、J02、J04、J05、J16、U04 | 从新发封面成员进入永久衣柜，再从它的精确 Maker V1 和 Signal Part 发布、收件并实装。保留限制、领取钱包、Product / Item ID、槽和退出后状态。 |
| 03 / 06 / 07 / 08 / 17 | R06、R07、C02、C03 | 保留现有 V1 成员并发布 V2，对照 V1/V2 Pack 与 Item。历史 05c0cea 有 Maker 撤销。在集成分支 7ec8ccf 的临时诊断，External Product 可直接发行，旧撤销动作已退役。Product 控制者暂停是另一条状态，需把新发行、历史撤销实例迁移、已装、卸下、再装各自列出。集成需交本轮确定的旧记录迁移口径与实际数据夹具，验收再判 C03。 |
| 08 / 09 / 18 | R04、J06、J07、C01、C04、C06、C07、U02 | 对原成员建立同钱包 Pass，再分阶段买、附加和实际用，才从 Owned 的 Sell 开审核。沿同一 Soul ID 交割，买方保存新设备，卖方查原 Pass、独立 Item 和旧入口。7ec8ccf 的买卖报价缩减了交付说明，实际仍清除本期附加、保留 Pass 于卖方。补一组双边报价与结算一致性检查，说明已装备、已付凭证、当前附加和新持有期各自变化。旧内容访问由 15/16 和 18 同 ID 另验。 |
| 集成 / 独立验收 | J11、J12、U05–08、A02–06 | 尚缺全站冻结包及其 commit、入口和构建哈希。从候选角色目录重新点击实际入口，优先复验 Q02.12、Q03.06、Q04.06–08，再接 14 的同一 Right 和 18→09 的同一成员。分别保存旧签名查询、买卖双方刷新、实际新装备和卖方保留项。 |

本轮证据中的 app/入口、钱包、请求、金额和不同账本的对象编号见 [机器读回](continuation-evidence-2026-11-17.json)。7ec8ccf 是已提交代码的临时诊断，使用其构建文件与 05c0cea 的角色目录和素材。它的结果可定位代码差异，A02/A03 由新冻结全站版本独立验收。

390 定向诊断在 7ec8ccf 用两套独立账本分别复现 Q02.12 和 Q03.06。容量冲突的新增成员未挂牌，底价案例从空系列补员且无待发批次。集成可独立修复和回归每条。[容量查询](screens/draft-7ec8ccf/390-Q02.12-capacity.png) · [底价结果](screens/draft-7ec8ccf/390-Q03.06-floor.png)
