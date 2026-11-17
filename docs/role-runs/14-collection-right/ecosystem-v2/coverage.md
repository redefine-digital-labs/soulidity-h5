# 14 · Q05、Q06、Q07 细分覆盖

旧编号指可区分的角色情境。以下子编号挂回原号，按实际入口、动作、收费、状态、读回或恢复的差异拆分。同一钱包可以同时是作者、卖家、Right 持有人、成员 owner，成交记录仍逐项对账。

[53 项清单中与角色 14 相关的映射](acceptance-map-2026-11-17.md) · [2026-11-17 增量实测](continuation-2026-11-17.md) · [重启轮规则与冻结证据](restart-2026-11-17/README.md)

**证据标识**：B 为 `05c0cea` 浏览器实测，M 为同一版本的隔离模型探查，S 为拆包候选源码约束，D 为目标设计。B 和 M 均不等于现网验收。新集成 H5 的独立复验在 [handoff.md](handoff.md) 登记。

## 固定对象后逐轴判定

| 轴 | 本范围可达取值 | 分流规则 |
| --- | --- | --- |
| 主体与权限 | 未连接、正确准备钱包、错误钱包、Right 持有人、原/现作者、成员 owner、竞买人、原收入钱包、候选终态清理调用者 | 公开面可读。签名/恢复看原钱包。列卖看当前 Right 持有人和托管。新增看原作者和容量。钱包是同一人时权能叠加，费用与收入仍分列。 |
| 所有权 | 尚未转让；Right 已转、作者未转；同一成员单独售给其他钱包；不同受益钱包；原 Right 持有人保有历史收入 | 比较交易前后 Collection、Right、成员、回执和钱包。跨对象没有隐式授权。 |
| 生命周期 | 空系列、未满、满额；未挂牌、已挂牌、改价、撤单、成交；签名原请求未终态与已终态 | H5 通过挂牌价与 marketRev 表达。候选还有独立订单、有效期、快照、持有 epoch、Kiosk 与终态回收。 |
| 资格与付费 | 可转移、永久绑定；钱包余额不足或恰好足够；已知 0% 或非零；可提余额为零、已产生、金额变化 | 绑定拒绝 Right 挂牌，成员按自己的交易资格判断。非零费率但无成交不产生收入。0% 已知规则与读不到费率不能同屏当成 0。 |
| 使用与锁定 | H5 对象仍可查看；原请求未知；候选 Right 锁于 Kiosk，挂牌关联 PurchaseCap；已提款来源仍可读 | H5 的未知签名状态不等于全局锁。候选禁售与 Kiosk 锁是不同轴。Withdrawn 保留原回执。 |
| 来源与版本 | 预置 seed、原样本新发行的成员；H5 合并 ID/总价内拆账；拆包候选三 ID/净价加费用/直接支付 | 先定位对象和版本再显示角色、价基与资金落点；候选无经验证的原交易时保留待查状态。 |
| 交易与授权 | Right 挂牌/改价/撤单/购买，成员售出，收益读回与提款；作者新增独立 | 不把 Right 买卖、成员交易、款项查询或作者发行合成一种权限。生产能力未证前只展示可证动作。 |
| 成功、失败、恢复 | 未签取消、拒签、确认失败、错钱包、签名未知、过时报价、余额/收益变化、先成交、确认/读回分离 | 未确认时保留原编号与当前可执行的查询或重审；已确认只读回，防止重复成交或提款。 |

## Q05 · 可转移 Right 的持有人

| 子编号 | 条件、入口及独立操作 | 验收、失败和下一站 | 图／证据 |
| --- | --- | --- | --- |
| Q05.01 | 当前 holder，未挂牌。详情 **List Collection Right** → 标价 → 钱包签名。 | H5 确认阶段费 0.02，同一 Right 市场可买，成员持有不变；取消未签请求回原审核。 | B [挂牌](prototype/index.html#06-list-quote) |
| Q05.02 | 当前 holder，已挂牌。**Change price** → 审核旧/新价 → 确认。 | 本例 18→20，费用 0.02。旧买家报价无确认付款，当前价可见。取消时旧价保持。 | B [改价](prototype/index.html#07-reprice-quote) |
| Q05.03 | 已挂牌且卖家准备撤单。**Delist** → 复核对象 → 签名 → 市场搜索同 ID。 | H5 费用 0.02；挂牌消失，Right、成员、作者和历史收入仍归其原处。可重新挂牌。 | B [撤单](prototype/index.html#04-delist-quote) |
| Q05.04 | 失去 Right 的原作者，回详情或钱包 Created by me。 | 仍能在容量内新增；不可编辑他人 Right 报价。历史款查原钱包 Activity。 | B [原作者](prototype/index.html#20-creator-after-transfer) |
| Q05.05 | 可转移 Right 的新 holder，已交割且未挂牌。 | 新钱包实际按 25.00 再挂牌并承担 0.02 阶段费。原作者保有新增资格，不能管理该 Right 挂牌。 | B [受让后再挂牌](prototype/index.html#n-right-relist) |
| Q05.06 | 拆包候选当前 holder 但 Kiosk/Account 不匹配、报价已过有效期或 secondary gate 未就绪。 | 核对网络/账户、订单、快照和环境后再准备。正确 holder 的原撤单/退出路径单独确认。H5 无真链、过期或运营 gate。 | S/D [托管不匹配](prototype/index.html#d-native-custody) · [订单过期](prototype/index.html#d-native-expired) |
| Q05.07 | 拆包候选订单已经 sold/cancelled，且无 PurchaseCap 留存。 | 终态清理独立于交易所有权。新订单/新支付不可用；读回原事件。清理调用者无法修改 Right/成员。 | S [候选源码](handoff.md#原始依据与待决边界)，H5 无入口 |

## Q06 · 买家、成员买家与收入受益人

| 子编号 | 条件、入口及动作 | 可见结果、反向或恢复 | 图／证据 |
| --- | --- | --- | --- |
| Q06.01 | 列表已有合法 Right，Market Buyer **Market → Collections → View → Buy Collection Right**。 | 核对同一标的、当前总额和未来费率。报价弹窗取消不生成请求。 | B/D [市场与报价](prototype/index.html#01-market) |
| Q06.02 | 原 Right 报价准备后被改价或撤单。 | 确认入口消失，原付款未确认。**Review updated quote** 归档后回原对象；已撤单则回市场，改价则重审。 | B [改价过时](prototype/index.html#08-stale-right)，M 已售竞买见 Q06.13 |
| Q06.03 | 正确钱包选择 **Cancel review**，没有已签原摘要。 | 原请求保存，付款和交付为零。继续时 **Resume original request**，重新检查当前报价。 | B [取消](prototype/index.html#10-right-cancelled) |
| Q06.04 | 错钱包或断连后打开原请求。 | 不显示签名或私有购买详情；切回原准备钱包后才能继续。陌生钱包可读公共 Right/成员。 | B 错钱包 [门禁](prototype/index.html#11-wrong-wallet)，断连按 E04 共用门禁，未另录 |
| Q06.05 | 钱包选择 **Decline signature**。 | 请求标为 Signature declined，未扣费；可从原请求继续。和取消共组件，结果标签不同。 | B [拒签](prototype/index.html#12-right-declined) |
| Q06.06 | 模拟确认失败。 | 显示 Confirmed failure。重试仅原钱包、保留请求 ID，尝试编号增长；按实际失败原因决定修复或归档。 | B [失败](prototype/index.html#13-right-failed) |
| Q06.07 | 已签结果未知，浏览器刷新。 | 保留引用。**Saved requests → 原请求 → Query original transaction** 后只交割一次。未知前后不重复扣款。 | B [未知恢复](prototype/index.html#14-right-unknown) |
| Q06.08 | Right 已交付，当前钱包与原作者、成员买家分别打开同一对象。 | Right 入 Collections。成员分别归 OC Owner / NFT Holder。Right 买家 0 个 Soul，直达新增表单仍拦；原作者可开表单。已有衣柜状态走成员管理，不由 Right 变更。 | B [新持有钱包](prototype/index.html#17-right-wallet) · [成员 owner](prototype/index.html#23-member-actual-holder) |
| Q06.09 | 转让前已有一笔成员分成，换手后新旧钱包分别核对。 | 原第一笔 0.60 留 Maker Creator，新 holder 首次读为 0.00；随后原钱包仍能提现。新旧同一成员 ID，成交请求不同。 | B [转让前交易](prototype/index.html#08a-before-sale-quote) · [原钱包提取](prototype/index.html#29-former-owner-paid) |
| Q06.10 | 换手后成员独立成交，新 holder 看收入、提现与复查。 | 当前钱包新增 0.60；成员买家付款记录不暴露给 holder。提现未知可查原请求；0.60 入账后来源行保留 Withdrawn，余额不重复增加。 | B [收益与提取](prototype/index.html#24-new-right-revenue) |
| Q06.11 | 成员请求已准备，之后 Right 换手，价格和成员订单本身未改。 | H5 允许确认且新 holder 获益。候选按快照拒绝旧请求；应显示新受益钱包后重报价。保持同一个成员 ID，旧请求无确认付款。 | B/S/D [实际与目标分流](prototype/index.html#22-member-old-review) |
| Q06.12 | 原报价可用，余额不足。 | 无付款、无交割。回原请求补足后核报价，若已失效走 Q06.02。 | M/D [不足](prototype/index.html#d-insufficient) |
| Q06.13 | 一位买家已签未知，另一位钱包先成功。 | 只交割给一方。原钱包先查询；本 H5 模型查询原请求转失败，无付款。生产需核真实原摘要，不能用模拟行为推断锁或清算顺序。 | M/D [竞买](prototype/index.html#d-race) |
| Q06.14 | 提款准备后又到账，旧金额与当前可提不符。 | 原提款失败，余额和新收入均保留；确认原请求未付，归档/结束后回 Activity 发新金额。 | M/D [金额变动](prototype/index.html#d-withdraw-changed) |
| Q06.15 | 拆包候选按成员成交把 Coin 直接给受益人。 | 逐笔对成交/币种/对象/余额，不能把用户提款和管理员协议金库提款混同。缺原摘要或索引未读回时显示等待验证，保留原单入口。 | S/D [直接结算](prototype/index.html#d-native-direct-paid) |
| Q06.16 | 仅有历史总额，缺逐笔来源，或确认与索引读回时间不同。 | 在同一钱包保留已知回执与金额。读回未齐明确缺字段/读取状态，不制造 0%、收款人或失败。 | S/D [候选待查入口](prototype/index.html#d-native-direct-paid)；需新冻结候选或生产读回夹具 |
| Q06.17 | 从角色 13 接续新发行的可转移系列，而非种子。 | 沿实际交接入口保留 Collection ID，买入同一 Right，两个已发行成员和作者权限继续留在原钱包。 | B [同对象交接](prototype/index.html#40-new-collection-receipt) |
| Q06.18 | 已持成员由原 owner 上传同尺寸 PNG、永久开衣柜、保存当前样式后独立转售。 | 买家用同 Soul 和原 V1 继续实装。原 owner 与 Right holder 均无成员管理权。确认挂牌卸当前可换样式，衣柜能力保持。I14-07 待补可读卸装名称。 | B/D [成员衣柜交割](prototype/index.html#n-upload) |
| Q06.19 | 新 Right holder 再挂牌，成员在该挂牌尚未成交期间独立成交。 | 仍以当前 holder 发出 0.60。撤 Right 挂牌后原来源可提。成员仍由买家独立穿戴。 | B [挂牌期间分成](prototype/index.html#n-royalty-listed) |
| Q06.20 | Right 受让者再次卖同一 Right，前后各有一笔独立成员成交。 | 旧 0.60 和新 0.70 各归当期 holder，旧钱包还可提取自身 Right 卖款。同一 Soul 与作者保持独立。 | 冻结 H5 `fa692e8` [同包回归](frozen-fa692e8/README.md#right-权限及逐笔收益回归)；旧冻结 [历史实拍](prototype/index.html#r-right-transferred) |
| Q06.21 | 新规则下，已购兼容付费 Pack 的可交易 Collection 成员与同集合 Right 可分别出售。 | 只售 Right 时成员的 Pack、衣柜与穿戴保持在成员。单卖成员才交付衣柜、随 Soul 的付费 Pack、已归入衣柜的装备和有效穿戴。双方核对交付清单和收益。 | 冻结 H5 `fa692e8` [Wayfinder 专项与同包双钱包证据](frozen-fa692e8/README.md) · D [两类确认对照](prototype/index.html#r-right-target) |

## Q07 · 永久绑定 Right

| 子编号 | 条件、入口及动作 | 可用结果与验收 | 图／证据 |
| --- | --- | --- | --- |
| Q07.01 | OC Owner 创建，选择永久绑定，启动为空。 | 费 0.04+0.06；签前可退回，回执绑定原 creator。预览与结果不出现 Right 挂牌。 | B [绑定发行](prototype/index.html#30-bound-policy) |
| Q07.02 | 当前绑定持有人试图挂牌/改价/撤单/改回可转移。 | 界面显示禁售原因，无请求与费用。模型直接调用挂牌被拒，绑定状态与钱保持。原收益可用。 | B/M [持有人](prototype/index.html#32-bound-holder) |
| Q07.03 | 其他钱包看到同一绑定 Right 详情或搜索市场。 | 可读，不能买或使用收益/新增。市场空状态和知道此对象已绑定的状态分开读。 | B [外部钱包与搜索](prototype/index.html#33-bound-outsider) |
| Q07.04 | 绑定系列的成员独立合法挂牌。 | 买家只得成员。绑定 holder 可得 0.60，原作者、卖家同钱包时单独计入三行，实际提取 11.70。 | B [成员与收益](prototype/index.html#35-bound-member-launch) |
| Q07.05 | 成员有真实成交，Collection 已知 0% 费率。 | 不生成虚构零额收入，成员、卖家和作者正常结算。与 5% 尚未成交、或费率读取失败分开。 | 冻结 H5 `fa692e8` [0% 绑定回归](frozen-fa692e8/right-regression/screens/07-bound-zero-member-quote.jpg) · [旧冻结实测](prototype/index.html#r-bound-zero) · M/D [原设计](prototype/index.html#d-zero-rate) |
| Q07.06 | 正确作者，但 1 / 1 满额。 | **Add member** 隐藏，原路由拦截。目前复用「作者且有容量」提示，目标显示容量原因，继续可查收益。 | B/D [容量门禁](prototype/index.html#37a-bound-capacity-denied) |
| Q07.07 | 候选对象版本、绑定关系或协议身份读不到。 | 交易资格未知，须读回对象/链/托管；不得默认当成绑定或可交易。 | S/D [对象未读回](prototype/index.html#d-native-unverified) |

## 不可达和可共用的画面

- **不可达于支持路径**：绑定 Right 成为合法挂牌并由买家取得；绑定 ↔ 可转移后改；未挂牌或已售订单仍可正常买；只持 Right 取得发行权/某成员或全部成员；只持成员取得 Collection 收益权；错误钱包从公开对象窃取原请求；重复提取同一已确认收入。H5 已确认的永续衣柜无关闭/回退按钮。绕过 UI 破坏本地状态不算可达。
- **公开详情可以共用**：原作者、访客、成员买家看同一素材和编号。作者新增、Right 持有人收益按钮、成员 owner Manage 均是独立的门禁。两类市场空结果共用组件时标明搜索条件和目标详情，撤单和永久绑定的原因不可互换。
- **请求组件可以共用**：挂牌、撤单、改价、购买与提款有同类未签/失败/已确认组件。复用时必须换成原动作标题、钱包、对象、费用和同一请求目的地。未知多一个原摘要查询。已知无成交可归档；已确认只能读回。
- **收益组件可以共用**：原 holder、当前 holder、绑定 holder 同样使用当前钱包 Activity，但只能读自己的行。Collection、作者、卖款即便同钱包也不能合成同一原因。已提的行要连到对应提款；候选直接收 Coin 共用读回组件，不给普通用户演示提款。
- **仍待决定**：生产多版本并行下的报价口径和可用路由、当前钱包可拿到的托管证明和索引迟到状态、历史余额无逐笔来源时的显示、真实生产绑定实例的包/配置。按 [handoff.md](handoff.md) 补证后才能把相应路径标为通过。
