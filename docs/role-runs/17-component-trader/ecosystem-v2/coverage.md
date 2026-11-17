# 17 · 状态覆盖与原型索引

[可点击原型](index.html) · [旅程与本轮实测](journey.md) · [集成交接](handoff.md)

每个情境按钱包、目标及可执行动作选取。一个钱包和同一件对象可跨情境。情境名称和 URL 的父号沿用角色台账，子号只在用户可见的动作、费用、权限、交付或恢复改变时区分。独立签名的对象和网络先定，再看账户与当前 holder、权限和锁、准确来源、供给和付款，最后核原回执及终态。普通 Item 与 Physical 用不同 ID，券和服务订单再分别核验。

| 轴 | 影响路径的判断 | 同屏与差异 |
| --- | --- | --- |
| 主体 / 权限 | 访客、准备钱包、持有人、旧持有人、Maker 控制者、Pack 控制者、运营者、合格恢复调用者 | 错钱包与控制期过期都可进入门禁画面。前者切钱包查原请求，后者读当前 Cap/epoch 并重审。客服只在真实授权订单范围内操作 |
| 所有权 | 未持有、钱包持有、挂牌托管、成交换手、消耗终态 | 同一 Item / Physical 的读回共用详情。钱包操作、托管退出、历史只读和 epoch 更新分别显示 |
| 对象生命周期 | 草稿、封存、ACTIVE、暂停、撤销、归档、已消耗 | 发行关闭和已有退出能力分开。撤销与归档关闭新装，暂停应可核恢复状态；Physical 终态销毁只查原事件 |
| 资格 / 付费 | MakerPass、PackPass、未选/已选、免费、付款、Canonical Soul、券待证、售罄和重放 | 资格页同屏，区分证明来源、次数、库存、精确付款和合法下一步。Pack 获取、Complete、Physical 分别报价 |
| 使用 / 锁定 | 钱包未装、在当前槽、其他 Soul/Loadout、源不匹配、挂牌/托管、已消耗 | 拆装前查 exact slot/revision。挂牌中禁止新装，Physical 托管中禁止直接转移/消费。衣柜开通是永久能力 |
| 来源 / 版本 | 原始 Root/Release、Base vs External Product、Pack Style vs PackPass、Canonical proof、旧版本、两套候选谱系 | 详情骨架可共享，Root/版本、Part、Treasury、来源证明及当前准入必须独立展示。同语义名不等于同对象 |
| 交易 / 授权 | 首发领取、一次支付、转让、上架、改价、撤单、退场、消费、链外服务 | 通用审核只共享对象/钱包/费用布局。接收者、同一 ID 或新 ID、结算时点、不可逆影响依动作替换 |
| 成功 / 失败 / 恢复 | 取消、拒签、确认失败、未知、待索引、重放、错钱包、旧报价或修订、刷新 | 原请求和钱包一直可关联。仅确认失败且条件仍满足时重试，未知或成功待索引用原交易查。结果不靠本地 UI 提示推断 |

## 不可达与待证

| 条件 | 结果和验收边界 |
| --- | --- |
| v8 普通 Base 重复领取或接收同定义 | 在准确 Root/Part/Item 范围发现当前持仓记录。用户看到已有实例，旧报价保留无扣款。已转出后是否能重领按实际当前登记读回，和 Physical 免费授权永久记录分开 |
| 外部 Product 仅有定义、Pending 或无准入而希望发行新实例 | 发行受阻。旧钱包实例先查真正的发行记录，未证实的遗留或索引缺失不标可交易 |
| 转卖只持 Style/PackPass/Reference、普通 Base 或 External 仍锁在他处 | 必须有实际独立实例，拥有者和准确锁都要满足。在市场前核对应解锁路径，非控制者无强拆 |
| 未有兼容、未挂牌、已开衣柜的 Soul 或没有实际 Gear/Body 槽 | 独立 Item 仍可读，关闭安装。Owned 卡保留 Manage 与 Sell/Manage listing，开通过的衣柜不可回退 |
| v8 Base 策略在 ACTIVE Root 上加行、重复 Root/Style 或切换三种发行模式 | Base 在 DRAFT 从 sealed definition 派生后封存，每个策略行只有一种模式。不同模式样例使用不同测试策略 |
| Pack 单方签名、旧 Cap、错 Treasury、未准入或版本不符 | 当前 v8 入口要求同一签名者满足 Maker 和 Pack 权限与实时绑定。其他授权编排须先提供原合约及实证 |
| 仅 Complete 截图、仅回执或无法对齐当前 holder/epoch 的证物化 | 没有足够证明。换手后的接续权仍待证明，历史可读不代替新资格 |
| 免费已领、已物化、供给已满、精确报价过期 | 不发第二件。核原授权、原交易、供给和真实终态。付费重放按 coin 对象和实际发行态判断，不能沿用免费次数 |
| Physical 不可转、已烧毁、或托管对象尝试直接转/耗 | 拒绝。前者保留合法消耗，后者已烧毁只查历史；托管走原 listing 取消/恢复 |
| 通过 v8 当前已核入口改价 Physical | 候选 Market 找到普通装备 reprice 入口。Physical 本轮设计覆盖取消后按新报价重新挂牌，独立改价入口待 ABI 核实 |
| 外部流程要将 Physical 当衣柜 Item、把券或物流当成链上结果 | Physical 独立存入/读取。券机制待 ABI，物流、签收、补发退款由独立服务证据确认 |
| H5 或生产当前直接执行 Physical | 冻结 H5 未挂 Physical 产品路由；生产正式入口、准确部署绑定与使用证据待验。可点击补图仅演示 |
| 恢复时靠新钱包、换对象、反复发付款或重新发券 | 必须核原钱包与原请求终态。不能替换已签未知请求或发起未经核对的第二次业务扣款 |

## 情境与逐屏入口

每行打开该情境的第一屏，后续按钮标出目标画面。选「当前画面」可跳到本路径任一屏。表中「候选」是源码支持的设计范围，「待证」进入禁用、核查或只读样例。

| 编号 | 情境 | 依据 | 画面顺序 | 终态验收 |
| --- | --- | --- | --- | --- |
| [H01.01](index.html#H01.01/entry) | Base Physical 随草稿 Root 封存 | v8 候选 | 入口 → 来源 → 策略 → 审核 → 签名 → 回执 → 资格 | 封存并激活后，在同一 Registry 对该 Style 读回可领资格、供给和规则。 |
| [H01.02](index.html#H01.02/entry) | Base 模式、签名前校验与旧版锁定 | v8 候选 | 入口 → 策略 → 门禁 | 组合不合法、同 Style 重复、已封存或 ACTIVE Root 写入均受阻。旧资产仍按原行承诺可读。 |
| [H01.03](index.html#H01.03/entry) | Base 付费策略随 Root 封存 | v8 候选 | 入口 → 来源 → 策略 → 审核 → 签名 → 回执 → 资格 | 激活后同一版可读供给和付费选项，分账绑定 Root MakerTreasury。 |
| [H01.04](index.html#H01.04/entry) | Base 证物化策略随 Root 封存 | v8 候选 | 入口 → 来源 → 策略 → 审核 → 签名 → 回执 → 资格 | 激活后同一版可读 proof 资格；免费领取与付款路径不出现在此策略。 |
| [H02.01](index.html#H02.01/entry) | ACTIVE Pack 双控制绑定登记 | v8 候选 | 入口 → 来源 → 策略 → 审核 → 签名 → 回执 → 资格 | 登记后现有 Player 可读当前 Pack 策略、精确版本与收款来源。 |
| [H02.02](index.html#H02.02/entry) | 错 Pack / 控制已换手 / 两权分离 | v8 候选 | 入口 → 来源 → 错钱包 → 门禁 | 交易受阻。保留候选策略供合格操作者重读。没有双签或多签编排证据时只展示交接信息。 |
| [H02.03](index.html#H02.03/entry) | Pack 未准入、暂停或归档 | v8 候选 | 入口 → 来源 → 门禁 | 已发资产的持有、直接退出、消耗与市场买入分别按各自门禁处理。 |
| [H02.04](index.html#H02.04/entry) | 为有效 Pack 登记免费领取 | v8 候选 | 入口 → 来源 → 策略 → 审核 → 签名 → 回执 → 资格 | 策略可从准确 Player Pack Style 读回，持有人满足 Pass 与选择条件后可领。 |
| [H02.05](index.html#H02.05/entry) | 为有效 Pack 登记 Canonical Soul 证明 | v8 候选 | 入口 → 来源 → 策略 → 审核 → 签名 → 回执 → 资格 | 策略可读 proof 条件，现有合格 Soul 走同一 Pack 证物化入口。 |
| [H03.01](index.html#H03.01/entry) | 已选 Base Style 免费领取 | v8 候选 | 入口 → 资格 → 审核 → 签名 → 回执 → 持有 → 使用 | 发行唯一 ID 与序号，钱包 Physical 可查真实来源承诺。随后可合法转让或消耗。 |
| [H03.02](index.html#H03.02/entry) | 已选 Pack Style 凭 Pass 免费领 | v8 候选 | 入口 → 资格 → 审核 → 签名 → 回执 → 持有 → 使用 | 生成该 Pack 的 Physical。PackPass 资格与 Physical 持有人各自读回。 |
| [H03.03](index.html#H03.03/entry) | 已领取的原凭证 | v8 候选 | 入口 → 资格 → 历史 | 展示原发行回执及历史。若资产已转出或消耗，显示相应终态。 |
| [H03.04](index.html#H03.04/entry) | 售罄或签前供给并发变化 | v8 候选 | 入口 → 资格 → 重审 → 门禁 | 仍有余量时按新读回重新审。售罄给原策略和历史可查。 |
| [H03.05](index.html#H03.05/entry) | 错钱包、Pass 或选择版本 | v8 候选 | 入口 → 来源 → 资格 → 门禁 | 持有 Pack 样式、PackPass、已选择状态与发行资格分别显示。 |
| [H04.01](index.html#H04.01/entry) | Base 精确报价付费发行 | v8 候选 | 入口 → 资格 → 审核 → 签名 → 回执 → 持有 → 使用 | 同一原子动作扣款并发行；readback 包含唯一 ID、序号、供给变化及支付凭证。 |
| [H04.02](index.html#H04.02/entry) | Pack 精确报价付费发行 | v8 候选 | 入口 → 资格 → 审核 → 签名 → 回执 → 持有 → 使用 | 新 ID、序号和付款记录；读回来源绑定到 Pack Release，其他授权单独核查。 |
| [H04.03](index.html#H04.03/entry) | 报价币种、金额或 coin 已变 | v8 候选 | 入口 → 审核 → 重审 → 资格 | 原申请仍可查；余额、库存和供给与最新交易对账。 |
| [H04.04](index.html#H04.04/entry) | 拒签、失败、未知及待索引 | v8 候选 | 入口 → 审核 → 恢复 → 已确认未生效后重审 → 回执 → 持有 | 读到同一交易的原 ID/序号；待索引仅补查原对象。 |
| [H05.01](index.html#H05.01/entry) | Base Canonical Soul 证物化 | v8 候选 | 入口 → 来源 → 证明 → 审核 → 签名 → 回执 → 持有 → 使用 | 生成绑定原 Soul 和 Output 证明的新 Physical。原 Soul 身份、永久衣柜和所有权可独立读回。 |
| [H05.02](index.html#H05.02/entry) | Pack Canonical Soul 证物化 | v8 候选 | 入口 → 来源 → 证明 → 审核 → 签名 → 回执 → 持有 → 使用 | Physical 读回真实 Pack 来源和原 Soul 证明。PackPass 与 Soul 归属分别读回。 |
| [H05.03](index.html#H05.03/entry) | 仅有截图、旧 epoch 或换手后证据不齐 | v8 候选 | 入口 → 证明 → 门禁 | 只读原 Output/Soul 关系，原凭据齐全前无法物化。换手策略待绑定适配实证。 |
| [H05.04](index.html#H05.04/entry) | 已物化、重复 key 或供给变化 | v8 候选 | 入口 → 证明 → 历史 | 展示原发行 ID 和历史，原 Soul 保持可管理。并发变化需按原交易结果重审。 |
| [H06.01](index.html#H06.01/entry) | 可转移 Base / Pack Physical 上架 | v8 候选 | 入口 → 详情 → 审核 → 签名 → 回执 → 锁与托管 | 同一对象进入 listing 托管；逻辑持有者和 epoch 不变。消耗和直接转让锁定，等待买家或退出。 |
| [H06.02](index.html#H06.02/entry) | 不可转、已消耗或已托管 | v8 候选 | 入口 → 锁与托管 → 门禁 | 不可转可走当前合法消耗；已消耗只读；托管可按当前挂牌取消/恢复。 |
| [H06.03](index.html#H06.03/entry) | 撤单与暂停、归档时归还 | v8 候选 | 入口 → 锁与托管 → 审核 → 签名 → 回执 → 持有 → 使用 | 同 ID、序号、来源、holder 和 epoch 回原卖家；原报价关闭，之后可直接使用。 |
| [H06.04](index.html#H06.04/entry) | Pack Physical 上架与来源托管 | v8 候选 | 入口 → 来源 → 锁与托管 → 审核 → 签名 → 回执 | 原 ID / 序号进入类型化 listing 托管，PackPass 与 Pack 控制权没有随托管动作转移。 |
| [H06.05](index.html#H06.05/entry) | Pack Physical 托管原样归还 | v8 候选 | 入口 → 锁与托管 → 审核 → 签名 → 回执 → 持有 → 使用 | 原 Pack Asset ID、serial、provenance、holder、epoch 回原卖家。之后核合法消耗。 |
| [H07.01](index.html#H07.01/entry) | 钱包中 Physical 终态消耗 | v8 候选 | 入口 → 详情 → 审核 → 签名 → 回执 → 历史 | 销毁同一 ID，consumed+1，issued 不回补。原 Consume 事件可查。 |
| [H07.02](index.html#H07.02/entry) | 重复消耗、错持有人或仍托管 | v8 候选 | 入口 → 锁与托管 → 历史 | 历史显示原消费记录。托管中经合法退回后再核，转手后由新 holder 决定。 |
| [H07.03](index.html#H07.03/entry) | 消耗 Pack Physical 与链外接续 | v8 候选 | 入口 → 详情 → 审核 → 签名 → 回执 → 历史 | 同 ID 销毁，Pack 策略 consumed+1，issued 不回补。链外履约仍需要独立订单和协议。 |
| [H08.01](index.html#H08.01/entry) | 凭独立订单完成链外核销或发货 | 服务待证 | 入口 → 来源 → 履约 → 订单 → 历史 | 订单可核验已核销、发货或签收；链上消耗与真实履约各有回执。 |
| [H08.02](index.html#H08.02/entry) | 履约失败、退货、补发、退款 | 服务待证 | 入口 → 履约 → 恢复 → 历史 | 服务终态另出订单凭证；链上 burn 不通过客服复原。 |
| [H08.03](index.html#H08.03/entry) | 履约服务缺失或用户授权不符 | 服务待证 | 入口 → 履约 → 门禁 | 展示已确认的链上持有或消费，以及实际履约状态未知或未开启。 |
| [H09.01](index.html#H09.01/entry) | 从托管挂牌买同一 Physical | v8 候选 | 入口 → 详情 → 审核 → 签名 → 回执 → 持有 → 使用 | 同一 ID 和序号到买家，epoch +1，报价关闭。可在钱包查来源，再选择合法消耗。 |
| [H09.02](index.html#H09.02/entry) | 直接受让 / 同 ID 与来源读回 | v8 候选 | 入口 → 接收钱包 → 审核 → 签名 → 回执 → 持有 → 使用 | 接收人读到同一序号与 provenance，epoch +1。原 PackPass、Product/Maker 控制权分别读回。 |
| [H09.03](index.html#H09.03/entry) | 自购、退场、抢先成交和报价失效 | v8 候选 | 入口 → 锁与托管 → 重审 → 历史 | 已终态显示真实结果。待签回当前报价，资产退场归原卖家。 |
| [H09.04](index.html#H09.04/entry) | 买入同一 Pack Physical 后实际退出 | v8 候选 | 入口 → 来源 → 审核 → 签名 → 回执 → 持有 → 使用 | 同一 Pack Physical 序号进入买家，epoch +1。可查看来源或选择终态消耗，PackPass 资格另查。 |
| [H10.01](index.html#H10.01/entry) | 合格券换取 Physical 的待证路径 | 规格待证 | 入口 → 资格 → 门禁 | 当前交付可核对的券资格预览。待补对应交易、原子消费和发行回执才能形成链上结果。 |
| [H10.02](index.html#H10.02/entry) | 过期、错券、重复使用或超量 | 规格待证 | 入口 → 资格 → 历史 | 可读拒绝原因、对应原记录及合法入口；兑换终态须与具体协议绑定。 |
| [H10.03](index.html#H10.03/entry) | 券的发行方与策略绑定待证 | 规格待证 | 入口 → 来源 → 策略 → 门禁 | 展示需确认的策略绑定。完整发行与核销之间需要可验证的 issuer / voucher / policy / redemption 关系。 |
| [M07.01](index.html#M07.01/entry) | 未装 Base 上架到成交 | H5 实测 | 入口 → 详情 → 审核 → 签名 → 回执 → 持有 | 上架后等待付款，成交后同 ID 出仓，买家 Components 可读。Maker Base Style 和原 Soul 仍按原权属读取。 |
| [M07.02](index.html#M07.02/entry) | 同一挂牌改价 | H5 实测 | 入口 → 详情 → 审核 → 签名 → 回执 | 同一 Item 保持挂牌，买家必须使用新报价。 |
| [M07.03](index.html#M07.03/entry) | 卖家撤单并取回实例 | H5 实测 | 入口 → 详情 → 审核 → 签名 → 回执 → 持有 | 报价关闭，原 Item 回卖家可用库存。之前卸下的槽需重新装备。 |
| [M07.04](index.html#M07.04/entry) | 市场退场后取回 Base 托管件 | v8 候选 | 入口 → 锁与托管 → 审核 → 签名 → 回执 → 持有 | 恢复固定交付原卖家，同一实例、holder/epoch 与 Base 资格记录可读回。 |
| [M08.01](index.html#M08.01/entry) | 有准入的 External 出售 | H5 实测 | 入口 → 详情 → 审核 → 签名 → 回执 → 持有 | 同 Item 从卖家转到买家，Product 控制权和已存在 Soul 持有权仍分别读回。 |
| [M08.02](index.html#M08.02/entry) | External 准入撤销后的再售 | H5 实测 | 入口 → 来源 → 锁与托管 → 审核 → 签名 → 回执 → 持有 | 买家取得同一实例。Product 仍 Revoked，无法新安装。 |
| [M08.03](index.html#M08.03/entry) | 持有人直接转让 External | v8 候选 | 入口 → 详情 → 接收钱包 → 审核 → 签名 → 回执 → 持有 | 同一实例转交，ownership epoch +1，接收方另验版本/准入。 |
| [M08.04](index.html#M08.04/entry) | 不可转让的 External | v8 候选 | 入口 → 详情 → 门禁 | 持有与合法的装备/卸下按原资格判断。 |
| [M08.05](index.html#M08.05/entry) | 撤回同一 External 挂牌 | H5 源码 | 入口 → 详情 → 审核 → 签名 → 回执 → 持有 | 原 ID 回到卖家未挂牌状态。准入仍须重读，旧槽需要重新选择。 |
| [M09.01](index.html#M09.01/entry) | 装备中原子卸下并上架 | H5 实测 | 入口 → 锁与托管 → 审核 → 签名 → 回执 → 使用 | 确认时 Gear 空、衣柜修订 3，Item Listed。买家确认后才交付。Body、Soul ID、原图、永久衣柜留在原 Soul。 |
| [M09.02](index.html#M09.02/entry) | 另一配方持锁，按原 Loadout 解锁 | v8 候选 | 入口 → 锁与托管 → 审核 → 签名 → 回执 → 持有 | 通过原 Loadout 退出才可按同一 ID 上架；原子 PTB 要由适配方实证。 |
| [M09.03](index.html#M09.03/entry) | Base 卸装报价的修订已过期 | H5 实测 | 入口 → 锁与托管 → 审核 → 重审 → 详情 | 从 Refresh listing review 返回原 Item，核对当前 Body 与修订再准备。 |
| [M09.04](index.html#M09.04/entry) | 上架中的 Item 无法选款 | H5 实测 | 入口 → 锁与托管 → 门禁 | 撤单读回原 Item，打开原 Soul 再选 Gear，永久衣柜仍可用。 |
| [M09.05](index.html#M09.05/entry) | 所属 Soul 正在挂牌或已换手 | H5 源码 | 入口 → 锁与托管 → 门禁 | Owned 卡保留 Manage 与 Manage listing / Sell。合法撤单后从同一 Soul 的 Manage 开衣柜。 |
| [M09.06](index.html#M09.06/entry) | 准入撤销后保留旧装，卸下后不可再装 | H5 旧基线专项诊断 | 入口 → 来源 → 已装 → 卸下审核 → 持有 → 禁用 | 同一 Item 留原钱包，Gear 为空，衣柜修订只随卸下增加。 |
| [M16.01](index.html#M16.01/entry) | 购买兼容 Base 并实际穿戴 | H5 实测 | 入口 → 详情 → 审核 → 签名 → 回执 → 持有 → 使用 | 买入同 Item，Components → View → TINY Starfarer · Wardrobe，刷新 Gear/Body 行核对实际占用（本例 Body）。 |
| [M16.02](index.html#M16.02/entry) | 凭 Maker Pass 领取官方 Base Item | v8 候选 | 入口 → 资格 → 审核 → 签名 → 回执 → 持有 → 使用 | 一次领取生成独立 Base Item。钱包可读回新 ID，随后按 Gear/Body、版本和占用实际使用。 |
| [M16.03](index.html#M16.03/entry) | Base 同定义持有冲突 | v8 候选 | 入口 → 资格 → 门禁 | 原 Item 和原挂牌照原终态读回。查看已持 Item 后可使用。 |
| [M16.04](index.html#M16.04/entry) | 改价或撤单后的旧报价 | H5 实测 | 入口 → 审核 → 重审 → 详情 | 显示 Listing changed。只有重审当前可买的挂牌才能进入新审核。 |
| [M17.01](index.html#M17.01/entry) | External 买入并实际装到 V2 | H5 实测 | 入口 → 详情 → 来源 → 审核 → 签名 → 回执 → 持有 → 使用 | 钱包到账后经 Components → View → Wardrobe。选择 Amber signal / Signal teal，刷新读 Gear、Item ID 与修订 2。 |
| [M17.02](index.html#M17.02/entry) | External 可持有但 Maker / Release 不符 | H5 实测 | 入口 → 审核 → 签名 → 回执 → 持有 → 门禁 | Components 保留同 ID。可继续持有或在合格市场再售；更换为匹配的 V2 Soul 后重验。 |
| [M17.03](index.html#M17.03/entry) | External 买入时 Product 已撤销 | H5 实测 | 入口 → 来源 → 审核 → 签名 → 回执 → 持有 → 门禁 | 购买回执交付原 ID。已装备历史在卸下前可显示，卸下后禁止重新装。 |
| [M17.04](index.html#M17.04/entry) | Product 暂停、归档、待审或缺失 | H5 源码 | 入口 → 来源 → 门禁 | 已发行真件的持有、历史和可退出动作分别读回。新装入口显示具体拒绝原因。 |
| [M17.05](index.html#M17.05/entry) | 交易恢复与错钱包 | H5 实测 | 入口 → 审核 → 错钱包 → 恢复 → 已确认未生效后重审 → 回执 → 持有 | 原请求成功时同 ID 到账；未知期间不创建第二件、不二次付款。 |
| [M17.06](index.html#M17.06/entry) | Part 固定、错槽或缺 Maker access | H5 源码 | 入口 → 资格 → 门禁 | 已有实例可以查看与合法交易。只有可用 Soul / Gear 显示选款。 |
| [M17.07](index.html#M17.07/entry) | 撤销后交易交付给同版 Soul 持有人 | H5 旧基线专项诊断 | 入口 → 详情 → 报价 → 签名 → 回执 → 持有 → 禁用 | 同一 Item 到 OC Owner。V1 与 Gear 均相符，仍因撤销而禁止安装。 |
| [M17.08](index.html#M17.08/entry) | V2 发布后给此前已创建的 V1 Soul 穿戴 V1 Item | H5 旧基线专项诊断 | 入口 → 来源 → 报价 → 签名 → 回执 → 持有 → 衣柜 → 选款 → 使用 | 同一 Soul、V1 绑定、Gear、同一 Item 与保存回执刷新后可验证。 |

同屏条件使用情境号和条件键定位。原因、结果或可继续动作变化时展开核对。

- M17.04 [Product 暂停](index.html#M17.04/blocked/paused) · [Product 归档](index.html#M17.04/blocked/archived) · [Product 待准入](index.html#M17.04/blocked/pending) · [来源暂不可读](index.html#M17.04/blocked/missing)
- M17.05 [取消审核](index.html#M17.05/recovery/cancelled) · [拒签](index.html#M17.05/recovery/declined) · [确认失败](index.html#M17.05/recovery/failed) · [签后未知](index.html#M17.05/recovery/unknown) · [成功待索引](index.html#M17.05/recovery/indexing) · [错钱包](index.html#M17.05/recovery/other-wallet) · [查询仍未确定](index.html#M17.05/recovery/pending)
- M17.06 [Part 不符](index.html#M17.06/blocked/part) · [部位固定](index.html#M17.06/blocked/fixed) · [缺 Maker 访问](index.html#M17.06/blocked/access) · [满槽或组合冲突](index.html#M17.06/blocked/capacity)
- H01.02 [策略组合无效](index.html#H01.02/blocked/invalid-terms) · [同一 Style 重复登记](index.html#H01.02/blocked/duplicate) · [Base 已封存](index.html#H01.02/blocked/sealed)
- H02.02 [Maker 和 Pack 当前权利分离](index.html#H02.02/blocked/controls) · [Pack 控制已换手](index.html#H02.02/blocked/epoch) · [错 Release / Treasury / registry 修订](index.html#H02.02/blocked/binding)
- H02.03 [Pack 未准入](index.html#H02.03/blocked/pending) · [Pack 暂停](index.html#H02.03/blocked/paused) · [Pack 归档](index.html#H02.03/blocked/archived)
- H03.05 [未选中款式](index.html#H03.05/blocked/unselected) · [错误钱包的 Pass](index.html#H03.05/blocked/wrong-pass) · [版本不符](index.html#H03.05/blocked/wrong-release) · [Loadout 修订失效](index.html#H03.05/blocked/stale-selection)
- H04.04 [取消或拒签](index.html#H04.04/recovery/unsigned) · [已确认失败](index.html#H04.04/recovery/failed) · [已签未知](index.html#H04.04/recovery/unknown) · [成功待索引](index.html#H04.04/recovery/indexed) · [查询仍未确定](index.html#H04.04/recovery/pending)
- H05.03 [截图或单张回执](index.html#H05.03/blocked/screenshot) · [原 Soul 卖家](index.html#H05.03/blocked/old-owner) · [已接收 Soul 的买家](index.html#H05.03/blocked/new-owner) · [原 Loadout 已变化](index.html#H05.03/blocked/changed-loadout)
- H06.02 [不可转让](index.html#H06.02/blocked/bound) · [已消耗](index.html#H06.02/blocked/consumed) · [原 listing 托管](index.html#H06.02/blocked/escrow)
- H07.02 [已消耗终态](index.html#H07.02/history/used) · [旧持有人或旧 epoch](index.html#H07.02/history/old-wallet) · [挂牌托管](index.html#H07.02/history/custody)
- H09.03 [卖家自购](index.html#H09.03/history/self) · [抢先成交或已撤回](index.html#H09.03/history/closed) · [当前市场条件变化](index.html#H09.03/history/drift)
- H10.02 [过期](index.html#H10.02/history/expired) · [错券或错钱包](index.html#H10.02/history/wrong-target) · [已兑换](index.html#H10.02/history/used) · [超量或售罄](index.html#H10.02/history/over-cap)

## 2026-11-15 验收清单映射

编号来自 [Drive 验收清单](https://docs.google.com/spreadsheets/d/1ul4bwOFgcwEU5rnDq1Ayd5FIpKSHDsXXF3FWCCn-OHs/edit) 的本地构建数据 `drive-acceptance/data.json`，SHA-256 `afe964c56ff987f8107a3b68474326cbdee52e21d1da0280f19ca634559bea07`。本轮未能通过 connector 读在线表。这里只登记本任务的证据和差距，Drive 状态由独立验收统一核对。清单 J17 为 Physical 用途验收，原规格另用 J32 编号。

| 清单 | 本任务子情境与证据 | 当前结论与接续 |
| --- | --- | --- |
| R05 · 装备三类权属 | M07.01、M08.01、M09.01–.05、M16.02–.03。[原 Item 转卖](screens/r06-resale.png) · [旧占用过期](screens/r12-stale-equipment.png) | 独立实例持有、占用、拆出与交付有旧 H5 诊断。Reference 仅查可核来源/选择，Soul-bound 可从装束移除，是否随 Soul 交割由实际协议决定，Free 独立 ID 可按持有和交易规则退出。Reference 与 Soul-bound 的真实原生交付由 07、09、18 按目标谱系核对；v8 的 Base claim 仍为候选设计 |
| R07 / C03 · 撤销与历史 | M09.06、M08.02、M17.03、M17.07。[已装](screens/r16-revoked-existing-1440.jpg) · [卸下](screens/r17-revoked-detached-1440.jpg) · [同版买家禁用](screens/r19-compatible-revoked-390.jpg) | 已证明旧 H5 中撤销与版本不匹配是两个原因。05 发、06 撤销、07 原 Soul 卸下、17 交易并在买方同版 Soul 读回。新冻结候选要复跑此组合 |
| J04 · 发到真正使用 | M17.01、M17.08。[原 V1 Gear 上的同一实例](screens/r15-v1-equipped-after-v2-1440.jpg) | 05、06、07、17 按 Product、Item、Soul 三个 ID 连线。旧 H5 发、挂牌、买和使用已连通；新候选待验 |
| J05 · 替换与退出 | M09.01–.06、M08.05。[撤销后卸下](screens/r17-revoked-detached-1440.jpg) · [审旧修订](screens/r12-stale-equipment.png) | 接 07 的替换与占用结果，独立核原实例还在、卸下去向和费用。候选解锁与挂牌组合是否原子仍需真实适配 |
| J16 · 组件交易领取 | M07.01–.04、M08.01–.05、M16.01–.04、M17.01–.08 | Base/External 买卖和拆出见历史 H5 实跑与本轮诊断。v8 Base 领取、重复持有和托管退出待签名适配与独立回执 |
| J17 · Physical 完整用途 | H01–H10 全部子情境。[候选设计与交接](handoff.md) | 策略、发行、证物化、托管、消耗有候选依据与可点样例。Physical 整条实际旅程、独立券和链外服务仍待证，买入或链上销毁不能替代发货/核销 |
| R01 / R09 / C09 · 权利与控制交接 | M08.01–.04、M17.08、H01.01、H02.02、H06.04、H09.04 | 支持 03、05、08 等主责。逐项读 Product controller、Item holder、Pack 控制/Pass 与分账主体 |
| R03 / J02 · 自上传永久衣柜 | 接 02、07、10，同一上传 Soul 进入 Manage。M09.05 验挂牌状态，H05.03 验证据边界 | 由上游提供同一 Soul、开启前后回执、固定层与槽。自上传原图不能推定 Canonical Complete 资格；本组只接收实际合格的独立实例或物化证据 |
| R04 / J06 / J07 / C01 · 付费 Pack 后卖 Soul | 接 04、07、08、09、18。对照 H02、H04.02、H05.02、H09.04；M09.05 是独立 Item 与 Soul 的交界 | 成交分别读卖家所持 Pass、独立 Item、新主人权限、旧已应用样式与附加状态；按精确版本判定。新的组合读回由各主责共同执行。Physical 实例与凭证另查 |
| R06 / C02 · 新版和旧 Soul | M17.02、M17.08。[V1 成功](screens/r15-v1-equipped-after-v2-1440.jpg) · [错版本](screens/r07-version-390.png) | 03 与 07 交接准确 Release。原 Soul 保持 V1 可换 V1 项，新版不改绑 |
| R02 / C06 / U02 · Owned 卡与挂牌 | M09.05、M17.07。[同一原 Soul](screens/r09-soul.png) | 与 07、09、10、18 对照旧/新主人。原卡只留 Manage 与 Sell / Manage listing，具体功能从同一 Soul 进入 |
| R10 / C10 · 冲突和覆盖 | [轴和不可达边界](#不可达与待证) · [待决规则](handoff.md#需要明确的版本或规则) | 按真实权限/对象/版本/终态枚举差异，按同屏规则复用，保留版本冲突及未开放能力 |
| U01 / U03 / U08 · 每屏素材、下一步和证据 | [原型](index.html) · [原 Maker Studio](screens/r13-maker-studio.jpg) · [原 Pack Studio](screens/r14-pack-studio.jpg) | 补图有下一屏、回退、门禁原因及交接链接。真实旧 H5 截图、候选设计与履约待证分别标明 |
| U04 / U05 / U06 / U07 · 审核与恢复 | M09.01、M09.03、M16.04、M17.05、M17.07、H04.04、H07.01。[未知](screens/r03-unknown.png) · [320 挂牌](screens/r05-list-320.png) | 旧基线诊断覆盖错钱包、取消、失败、未知和读回。最终审核缺 Soul ID、修订、成交钱包去向；候选实签和 1440/390/320 独立复验待集成 |
| A01–A06 · 审计和回归 | [专项步骤与证据](diagnostics-2026-11-15.md) · [交接清单](handoff.md#交给独立验收) | A01 本组补审已执行；Physical 待实际可用。A02/A03 等新冻结版及双向证据，A04 按修复及受影响链路复验，A05 用版本与原交易定位，A06 由总控和验收收口 |

## 2026-11-17 付费 Pack 与衣柜新规则

| Drive | 原型与实跑 |
| --- | --- |
| R05 / J05 | [M09.07 实例的试穿、收纳和取回](index.html#M09.07/entry) |
| J07 / C01 | [M09.08 两边交割清单与买家使用付费 Pack](index.html#M09.08/quote) |
| R07 / C03 | [M17.09 旧穿戴换手、卸下和合法再售](index.html#M17.09/wardrobe) |
| C02 | [V2 衣柜拒绝 V1 实例](wardrobe-round1/09-wrong-release-blocked.jpg) |

[预冻结首跑](wardrobe-round1/README.md)记录 390 和 1440 两种宽度。正式冻结版 `fa692e8` 的首轮及独立二审已通过。[两轮实跑](https://github.com/redefine-digital-labs/soulidity-h5/blob/5945b4538034ec433ba64531729498d98b11fa52/docs/role-runs/journey-entry/ecosystem-v2/evidence/frozen-fa692e8/README.md)表中的历史 H5 画面按原版本解读。
