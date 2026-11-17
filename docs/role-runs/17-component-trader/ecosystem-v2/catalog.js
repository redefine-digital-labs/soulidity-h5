/* Each row is a reviewable path through the shared screens. No chain operations. */
const groups = {
  M07: 'Base 卖家与退出',
  M08: 'External 卖家与转让',
  M09: '拆出、锁与再售',
  M16: 'Base 买家与资格领取',
  M17: 'External 买家与恢复',
  H01: 'Base Physical 策略',
  H02: 'Pack Physical 策略',
  H03: 'Physical 免费领取',
  H04: 'Physical 付费发行',
  H05: 'Canonical Soul 证物化',
  H06: 'Physical 卖家与托管',
  H07: 'Physical 消耗',
  H08: '链外履约',
  H09: 'Physical 买家与受让',
  H10: '券与兑换边界'
}
const paths = []
const source = {
  h5: 'H5 05c0cea · 实测路径',
  wardrobe: '预冻结 H5 · 2026-11-17 实跑',
  h5ref: 'H5 05c0cea · 源码参考',
  v8: 'v8 候选 · 设计补图',
  j32: 'J32 规格 · 能力待确认',
  ops: '履约设计 · 服务待确认'
}

function add(id, title, basis, wallet, entry, object, gate, fee, result, recover, scenes, options = {}) {
  paths.push({ id, title, basis, wallet, entry, object, gate, fee, result, recover, scenes: scenes.split(' '), ...options })
}

const componentMarket = 'Soulidity → Market → Components → Item 详情'
const components = 'Soulidity → My Souls → Components → View'
const soulGear = 'Soulidity → My Souls → Manage → 同一 Soul → Wardrobe → 目标槽'
const physical = '拟入口 · Soulidity → My Souls → Physical → 查看实例'
const physMarket = '拟入口 · Soulidity → Market → Physical → 实例 / 挂牌详情'
const player = '拟入口 · Animacraft → Player → 精确 Maker Release → Parts & Styles → Physical'
const maker = '拟入口 · Animacraft → Maker Studio → 选草稿 Root → Part / Item / Style → Physical 策略'
const pack = '拟入口 · Animacraft → Pack Studio → 已准入 Release → 已发布 Style → Physical 策略'
const proof = '拟入口 · Soulidity → My Souls → Manage → 同一 Soul → 来源与 Complete 回执 → Physical'
const base = 'Arctic Vanguard B · ITEM-BODY-B · MAKER-TINY V1 / Body'
const external = 'Amber Signal Gear · ITEM-00106 · PRODUCT-00103 · MAKER-TINY V2 / Gear'
const courier = 'TINY Signal Courier · SOUL-00109 · V2 · Gear · 衣柜修订 2'
const baseRule = '演示 REG-TINY-V3 · MAKER-TINY V3 · Body / Arctic Vanguard B / Default'
const packRule = '演示 REG-TINY-V3 · MAKER-TINY V3 · PACK-EXPEDITION-V3 · Gear / Expedition Gear C / Default'
const basePhysical = '演示 PHYS-BODY-007 · REG-TINY-V3 · 序号 007 · MAKER-TINY V3 / Base'
const packPhysical = '演示 PHYS-GEAR-003 · REG-TINY-V3 · 序号 003 · PACK-EXPEDITION-V3 / Pack'
const keep = '同一 Item ID 留在当前合法归属。返回详情刷新，按原请求或当前报价继续。'
const waitReceipt = '从 Saved requests 用准备钱包按原摘要查终态。未知期间只查询，同一动作待确认后再判断能否重试。'
const fresh = '使用当前报价、控制期或修订重新预检。上一份未提交的意图不产生发行、资金或库存变化。'
const v8Issue = '刷新登记表与持有。先按原交易查询同一 ID / 序号；只有终态失败且资格仍有效才准备新请求。'
const v8Done = '读回当前持有人、对象 ID、序号、来源和控制期。用回执串起同一对象和下一步。'

add('M07.01','未装 Base 上架到成交','h5ref','Base 持有人 → 市场买家',components,base,
  '未装、未挂牌，当前钱包有该 Item。v8 路径另要求可转让、已认证 Market 与准确登记表。',
  '挂牌 0.02 demo USDC。成交按报价拆分，卖家在 Activity 读收益。',
  '上架后等待付款，成交后同 ID 出仓，买家 Components 可读。Maker Base Style 和原 Soul 仍按原权属读取。',keep,'entry inspect quote sign receipt holdings',
  {verb:'List Component',scene:'item-base',next:'M16.01'})
add('M07.02','同一挂牌改价','h5ref','挂牌卖家',components,base,
  '挂牌未成交且当前钱包是卖家，锁定同一报价版本。','改价 0.02 demo USDC。',
  '同一 Item 保持挂牌，买家必须使用新报价。','旧报价变更时返回挂牌重读，已发请求按原状态恢复。','entry inspect quote sign receipt',{verb:'Change price',scene:'item-base',next:'M16.04'})
add('M07.03','卖家撤单并取回实例','h5ref','挂牌卖家',components,base,
  '当前开放挂牌。v8 退出用原 listing 下的同一件托管对象。','H5 撤单费 0.02 demo USDC。v8 按交易报价核网络费。',
  '报价关闭，原 Item 回卖家可用库存。之前卸下的槽需重新装备。',keep,'entry inspect quote sign receipt holdings',{verb:'Delist',scene:'item-base',next:'M09.04'})
add('M07.04','市场退场后取回 Base 托管件','v8','卖家取消 / 具备合法恢复路径的调用者',components,base,
  '原挂牌和 exact child 存在，Root 暂停/归档或协议漂移时核对 recovery 门禁。','无买价。显示网络费与固定接收钱包。',
  '恢复固定交付原卖家，同一实例、holder/epoch 与 Base 资格记录可读回。','读取实际 Root、协议和原 listing；已终态时展示原凭证，禁止再次退回。','entry lock quote sign receipt holdings',
  {verb:'取回原 Item',scene:'item-base'})

add('M08.01','有准入的 External 出售','h5','Market Buyer → OC Owner',components,external,
  'External Product 为 Open 或 Certified；持有人、实例来源和交易与装备资格分别读回。','示例 11.00，协议 0.275，卖家 10.725 demo USDC；挂牌费另列。',
  '同 Item 从卖家转到买家，Product 控制权和已存在 Soul 持有权仍分别读回。',keep,'entry inspect quote sign receipt holdings',
  {verb:'List Component',scene:'item-external',next:'M17.01',evidence:'r06-resale.png'})
add('M08.02','External 准入撤销后的再售','h5','Market Buyer → OC Owner',components,external,
  '先按当前锁卸下旧装。H5 和 v8 类型绑定下，已发行可转让实例的交易与新装资格独立；v8 仍须当前 Market。',
  '分支转卖价 9.00 demo USDC，挂牌费另列。','买家取得同一实例。Product 仍 Revoked，无法新安装。',keep,
  'entry source lock quote sign receipt holdings',{verb:'List Component',scene:'item-external',next:'M17.03',evidence:'r08-revoked-buy.png'})
add('M08.03','持有人直接转让 External','v8','实例持有人 → 指定接收钱包',components,external,
  '可转让且无 equip_lock，真实 holder 签名；核目标地址和原实例承诺。','无市场价。网络费与收件地址单列。',
  '同一实例转交，ownership epoch +1，接收方另验版本/准入。','地址错误在签前返回。确认后由当前持有人决定下一次合法转让。','entry inspect recipient quote sign receipt holdings',
  {verb:'转让原 Item',scene:'item-external',next:'M17.02'})
add('M08.04','不可转让的 External','v8','当前 External 持有人',components,external,
  '实例与 Product 的 transferable 位都为 false，Root 活跃仍无法上架或赠送。','无业务扣款。',
  '持有与合法的装备/卸下按原资格判断。','返回实例，只保留当前持有人允许的使用及查看。','entry inspect blocked',{scene:'item-external'})

add('M09.01','装备中原子卸下并上架','h5','同一 Soul 和 Item 的 Market Buyer',soulGear,courier + ' → ITEM-00106',
  '点 Item details。审同一 Soul ID、Gear、Item、当前衣柜修订和报价；T07 后续界面仍需补齐字段。',
  '挂牌费 0.02；买家后来才按 11.00 结算。','确认时 Gear 空、衣柜修订 3，Item Listed。买家确认后才交付。Body、Soul ID、原图、永久衣柜留在原 Soul。',
  '取消审核保留占用。恢复原请求，修订已变则走重审。','entry lock quote sign receipt use',
  {verb:'Review unequip and list',scene:'item-external',next:'M17.02',evidence:'r05-list-320.png'})
add('M09.02','另一配方持锁，按原 Loadout 解锁','v8','Item 持有人且控制准确 Loadout',soulGear,external,
  '另一 Loadout 或 Soul 槽已占用，需验证 lock、原 revision 及持有人。Reference/Pack Style 本身没有独立 Item 实例。',
  '读取卸装交易与挂牌交易各自费用。','通过原 Loadout 退出才可按同一 ID 上架；原子 PTB 要由适配方实证。','无原 Loadout 权限时从原控制路径恢复，不提供强拆。','entry lock quote sign receipt holdings',
  {verb:'解除原占用',scene:'item-external',next:'M08.01'})
add('M09.03','卸装报价的修订已过期','h5ref','原准备钱包',soulGear,courier + ' → ITEM-00106',
  '审核后装备修订或占用变更，旧 quote 不能确认移除。','旧请求没有确认挂牌费。',
  '从 Refresh listing review 返回原 Item，核对当前 Gear 与修订再准备。',fresh,'entry lock quote stale inspect',
  {verb:'重新审核挂牌',scene:'item-external',next:'M09.01'})
add('M09.04','上架中的 Item 无法选款','h5ref','同一 Item 的挂牌卖家',components,external,
  'Item Listed，钱包行保留状态；Select Style 禁用。v8 托管下实例由 listing 持有。','撤单、后续重新装备各自核费。',
  '撤单读回原 Item，打开原 Soul 再选 Gear，永久衣柜仍可用。','从 Item 详情 Delist 后重验版本、准入和占用。','entry lock blocked',
  {scene:'item-external',next:'M07.03'})
add('M09.05','所属 Soul 正在挂牌或已换手','h5ref','原持有人 / 当前 Soul 持有人',soulGear,courier,
  '挂牌中衣柜只读。已换手时按当前 Soul owner 及独立 Item holder 重新判定。','没有合格写入就没有装备费。',
  'Owned 卡保留 Manage 与 Manage listing / Sell。合法撤单后从同一 Soul 的 Manage 开衣柜。','切正确钱包或从 Manage listing 撤单后读原 Soul。','entry lock blocked',{scene:'item-external'})

add('M16.01','购买兼容 Base 并实际穿戴','h5','OC Owner',componentMarket,base,
  '有效报价、非卖家、持有未挂牌 V1 Starfarer、有 Maker 访问且 Body 可用。','首次 3.50，装备 0.02 demo USDC。后续转售价格另审。',
  '买入同 Item，Components → View → TINY Starfarer · Wardrobe，刷新 Gear/Body 行核对实际占用（本例 Body）。',waitReceipt,
  'entry inspect quote sign receipt holdings use',{verb:'Buy Component',scene:'item-base',next:'M09.01',evidence:'r01-base-equipped.png'})
add('M16.02','凭 Maker Pass 领取官方 Base Item','v8','当前合格 Maker Access Pass 持有人',player,base,
  'ACTIVE Root、准确 Pass、Item assetization 已开、公开 Base Item，目标定义当前无该钱包的同定义记录。','领取入口无 Item 价，Maker access 和网络费分别显示。',
  '一次领取生成独立 Base Item。钱包可读回新 ID，随后按 Gear/Body、版本和占用实际使用。','已有实例显示查看原 Item，错误 Pass 返回正确 Maker Release。','entry qualification quote sign receipt holdings use',
  {verb:'领取 Base Item',scene:'item-base',next:'M16.03'})
add('M16.03','Base 同定义持有冲突','v8','已经持有同定义的买家 / 领取者',componentMarket,base,
  '目标 Root/Part/Item 的 per-holder 记录已存在。领取和接收在各自入口拦截，同名但不同定义须核原键。','无确认扣款。',
  '原 Item 和原挂牌照原终态读回。查看已持 Item 后可使用。','回已有实例；若持仓已变，重新读登记表与报价。','entry qualification blocked',{scene:'item-base'})
add('M16.04','改价或撤单后的旧报价','h5ref','准备旧报价的买家',componentMarket,base,
  '报价的 holder、price、market revision 已变化。签名前重读，旧报价不交付。','旧报价无确认扣款。',
  '显示 Listing changed。只有重审当前可买的挂牌才能进入新审核。','Review updated quote → 同一 Item 重新核价。已经广播则先查原请求。','entry quote stale inspect',
  {scene:'item-base',next:'M16.01'})

add('M17.01','External 买入并实际装到 V2','h5','Market Buyer',componentMarket,external,
  '核对实例与 Product，Open/Active；买家有兼容 V2 Soul、Maker access、Gear 槽，Item 未被占用。',
  '买入 5.50，装备 0.02 demo USDC。','钱包到账后经 Components → View → Wardrobe。选择 Amber signal / Signal teal，刷新读 Gear、Item ID 与修订 2。',
  waitReceipt,'entry inspect source quote sign receipt holdings use',{verb:'Buy Component',scene:'item-external',next:'M09.01',evidence:'r04-equipped.png'})
add('M17.02','External 可持有但 Maker / Release 不符','h5','OC Owner',componentMarket,external,
  '购买合法。V1 Starfarer 与该 V2 Item 的 Root/Release 不同，Select Style 禁用。',
  '示例 11.00 交易价。没有装备提交。','Components 保留同 ID。可继续持有或在合格市场再售；更换为匹配的 V2 Soul 后重验。',
  '从 Item 详情回持有或进入满足全部门禁的 Soul。','entry quote sign receipt holdings blocked',
  {verb:'Buy Component',scene:'item-external',next:'M08.01',evidence:'r07-version-390.png'})
add('M17.03','External 买入时 Product 已撤销','h5','OC Owner',componentMarket,external,
  '报价展示 Revoked，已发行可转让实例仍可成交；新穿戴门禁独立。',
  '分支 9.00 demo USDC，按报价结算。','购买回执交付原 ID。已装备历史在卸下前可显示，卸下后禁止重新装。',waitReceipt,
  'entry source quote sign receipt holdings blocked',{verb:'Buy Component',scene:'item-external',evidence:'r08-revoked-buy.png'})
add('M17.04','Product 暂停、归档、待审或缺失','h5ref','External 买家或当前持有人',components,external,
  '区分暂停可恢复、归档停止新装、撤销永久。正常发行前待审不能生成新实例；旧链/索引缺失须查原来源。',
  '门禁拦截时无装备费。交易费用只在可核实的独立挂牌审核。',
  '已发行真件的持有、历史和可退出动作分别读回。新装入口显示具体拒绝原因。','从原 Product 核状态及版本。索引缺失先查真实实例与 Product，待审分支转角色 06。',
  'entry source blocked',{scene:'item-external'})
add('M17.05','交易恢复与错钱包','h5','Market Buyer · 原请求 REQ-00110',componentMarket,external,
  '取消/拒签尚未完成；确认失败确认未交付；已签未知先查询；错钱包无签名和私有报价恢复权限。',
  '分支拒签、失败、未知时无确认扣款。查询成功仅扣 5.50 一次。','原请求成功时同 ID 到账；未知期间不创建第二件、不二次付款。',waitReceipt,
  'entry quote wrongWallet recovery receipt holdings',{verb:'查询原请求',scene:'item-external',next:'M17.01',evidence:'r03-unknown.png'})
add('M17.06','Part 固定、错槽或缺 Maker access','h5ref','已拥有 Item 的钱包',components,external,
  '同版仍需未挂牌、槽支持装备、Part/容量匹配、有效 Maker access、无他处占用。',
  '没有有效写入时无装备费。若要补访问资格，单独展示其费用。',
  '已有实例可以查看与合法交易。只有可用 Soul / Gear 显示选款。','回同一 Soul 的 Manage 检查可用槽，或重新进入正确目标。','entry qualification blocked',
  {scene:'item-external'})

add('H01.01','Base Physical 随草稿 Root 封存','v8','当前 Maker Admin / DRAFT Root',maker,baseRule,
  '从真实 sealed Base Definition Registry 选 Part/Item/Style。设置 FREE_CLAIM、正上限、是否可转移，审 policy 行承诺和顺序。',
  '策略登记只展示发布/网络费。免费领取模式的单位发行价 0。','封存并激活后，在同一 Registry 对该 Style 读回可领资格、供给和规则。',fresh,
  'entry source policy quote sign receipt qualification',{verb:'封存 Base 策略',scene:'physical-base',next:'H03.01'})
add('H01.02','Base 模式、签名前校验与旧版锁定','v8','Maker Admin / 当前 Root',maker,baseRule,
  '单行一发行模式。付费须正价且 proof=NONE；免费/证物化价 0；证物化仅 CANONICAL_SOUL；供给为正且 v8 上限 10^9。',
  '报价前无费用。','组合不合法、同 Style 重复、已封存或 ACTIVE Root 写入均受阻。旧资产仍按原行承诺可读。','回当前草稿或建立合格的新版策略。禁止重复 registry 重置供给与授权。','entry policy blocked',
  {scene:'physical-base'})

add('H02.01','ACTIVE Pack 双控制绑定登记','v8','同一签名者持当前 Maker Admin 与有效 Pack Admin/owner',pack,packRule,
  'Maker ACTIVE，Pack 已准入且 ACTIVE。精确 Pack Release、registry revision、PackTreasury、Style、owner 与 control epoch。',
  '策略登记只展示网络费。示例策略的发行价在购买审核单独展示。','登记后现有 Player 可读当前 Pack 策略、精确版本与收款来源。',fresh,
  'entry source policy quote sign receipt qualification',{verb:'登记 Pack 策略',scene:'physical-pack',next:'H04.02'})
add('H02.02','错 Pack / 控制已换手 / 两权分离','v8','只有 Pack 作者、旧 Cap 或另一个钱包',pack,packRule,
  '核对当前 Root owner + Maker Admin、Pack owner + Pack Admin、control epoch、已准入 Release、真实 Treasury 和 registry revision。',
  '预检失败无登记。','交易受阻。保留候选策略供合格操作者重读。没有双签或多签编排证据时只展示交接信息。',fresh,
  'entry source wrongWallet blocked',{scene:'physical-pack'})
add('H02.03','Pack 未准入、暂停或归档','v8','Pack 控制者 / 持券者',pack,packRule,
  '待审、暂停、归档分别显示。已登记行可读，发行需要当前 ACTIVE Root、Pack 与准入。',
  '无新发行扣款。','已发资产的持有、直接退出、消耗与市场买入分别按各自门禁处理。','回 Pack 的真实状态面。暂停可复核后续状态，归档无新发行。','entry source blocked',
  {scene:'physical-pack',next:'H07.01'})

add('H03.01','已选 Base Style 免费领取','v8','当前 Player Loadout 持有人',player,baseRule,
  'FREE_CLAIM + proof NONE；同一 Root/Style 当前 Loadout 选择证明、未用 policy+holder 授权、余量和已发行数匹配。',
  '0 发行价，网络费单列。','发行唯一 ID 与序号，钱包 Physical 可查真实来源承诺。随后可合法转让或消耗。',v8Issue,
  'entry qualification quote sign receipt holdings use',{verb:'免费领取',scene:'physical-base',next:'H07.01'})
add('H03.02','已选 Pack Style 凭 Pass 免费领','v8','拥有准确 PackPass 的 Player 钱包',player,packRule,
  'FREE_CLAIM + 当前 Loadout 选择；再验 PackPass、ACTIVE 准入/Release、Treasury、实时 Style。',
  '0 发行价。Pack 获取成本与网络费单列。','生成该 Pack 的 Physical。PackPass 资格与 Physical 持有人各自读回。',v8Issue,
  'entry qualification quote sign receipt holdings use',{verb:'免费领取',scene:'physical-pack',next:'H06.01'})
add('H03.03','已领取的原凭证','v8','同一钱包的回访者',player,baseRule,
  'policy + holder 授权已经使用。转让或消耗后原授权仍被记录。','重复不付款、不发行。',
  '展示原发行回执及历史。若资产已转出或消耗，显示相应终态。','按原授权或交易查原 ID，再查当前持有人和消耗历史。','entry qualification history',
  {scene:'physical-base',next:'H07.02'})
add('H03.04','售罄或签前供给并发变化','v8','仍有访问资格的领取者',player,packRule,
  '精确 issued_count 校验；显示售罄或当前剩余量变更。消耗不会减少 issued_count。',
  '无成功发行与业务费用。','仍有余量时按新读回重新审。售罄给原策略和历史可查。',v8Issue,
  'entry qualification stale blocked',{scene:'physical-pack'})
add('H03.05','错钱包、Pass 或选择版本','v8','未持正确 PackPass / Loadout 的钱包',player,packRule,
  '区分未选择、其他钱包 Pass、同 Maker 不同版本、旧 Loadout 修订或 Pack 已失效。',
  '未通过前无发行费用。','持有 Pack 样式、PackPass、已选择状态与发行资格分别显示。',
  '回准确 Player Release，切到真实持有人，重读当前选择；需要 Pass 时进入准确 Pack offer。',
  'entry source qualification blocked',{scene:'physical-pack'})

add('H04.01','Base 精确报价付费发行','v8','当前 Player 选择持有人与付款人',player,baseRule,
  'PAID_PURCHASE、proof NONE、当前 Loadout Style、供给与 coin 对象精确。','精确 coin；ProtocolTreasury 与 Root MakerTreasury 分账。示例价格、币种和网络费可复查。',
  '同一原子动作扣款并发行；readback 包含唯一 ID、序号、供给变化及支付凭证。',v8Issue,
  'entry qualification quote sign receipt holdings use',{verb:'购买 Physical',scene:'physical-base',next:'H06.01'})
add('H04.02','Pack 精确报价付费发行','v8','持准确 PackPass 的选择与付款钱包',player,packRule,
  '除付费条件外，校验精确有效 Pack Release、准入、Pass、选择以及 PackTreasury。',
  '精确 coin；ProtocolTreasury 与精确 PackTreasury 分账。Pack Pass、Complete 与 Physical 各自报价。',
  '新 ID、序号和付款记录；读回来源绑定到 Pack Release，其他授权单独核查。',v8Issue,
  'entry qualification quote sign receipt holdings use',{verb:'购买 Physical',scene:'physical-pack',next:'H06.01'})
add('H04.03','报价币种、金额或 coin 已变','v8','原准备付款的钱包',player,baseRule,
  '对照币种、精确金额、原 coin、policy/issued_count 和网络；旧报价不进入确认。',
  '资格与报价重读前没有成功发行或业务付款。','原申请仍可查；余额、库存和供给与最新交易对账。',
  v8Issue,'entry quote stale qualification',{scene:'physical-base',next:'H04.01'})
add('H04.04','拒签、失败、未知及待索引','v8','原付款钱包',player,packRule,
  '拒签/取消、链确认失败、已签未知、已确认待索引各走对应状态。错钱包不能续签。',
  '先查原交易确认付款和网络费。拒签无付款；链上失败可能有网络费。','读到同一交易的原 ID/序号；待索引仅补查原对象。',
  v8Issue,'entry quote recovery receipt holdings',{scene:'physical-pack'})

add('H05.01','Base Canonical Soul 证物化','v8','同一 Complete receipt、Soul 和原 Loadout 的合法钱包',proof,baseRule,
  'ISSUE_PROOF_MATERIALIZE / CANONICAL_SOUL。验证 receipt、Output、Canonical Soul、owner epoch、原 Loadout 选择及承诺。截图不足。',
  'v8 物化策略价 0，网络费单列。','生成绑定原 Soul 和 Output 证明的新 Physical。原 Soul 身份、永久衣柜和所有权可独立读回。',
  '用原回执和 materialization 记录找回；新请求前核对原 Source 与 proof 还有效。',
  'entry source proof quote sign receipt holdings use',{verb:'证物化',scene:'physical-base',next:'H07.01'})
add('H05.02','Pack Canonical Soul 证物化','v8','同时持有效 PackPass 的原 Complete 钱包',proof,packRule,
  '原 Canonical Soul/Receipt/Loadout 绑定成立，另重查 Pack 当前准入、ACTIVE Release、Pass、Style 与 Treasury。',
  'v8 物化价 0，网络费及 Pass 费用分别查看。','Physical 读回真实 Pack 来源和原 Soul 证明。PackPass 与 Soul 归属分别读回。',
  v8Issue,'entry source proof quote sign receipt holdings use',{verb:'证物化',scene:'physical-pack'})
add('H05.03','仅有截图、旧 epoch 或换手后证据不齐','v8','新 Soul 买家 / 旧持有人 / 只持 receipt 的读者',proof,baseRule,
  '合约检查 receipt.holder、soul.holder、output_record.holder、当前 ownership_epoch 和精确 loadout。转移后资格按实际可读组合判定。',
  '未通过无发行或业务费。','只读原 Output/Soul 关系，原凭据齐全前无法物化。换手策略待绑定适配实证。',
  '用同一 Canonical Soul 和原交易读回，缺接续证明交给产品 Owner。','entry proof blocked',
  {scene:'physical-base'})
add('H05.04','已物化、重复 key 或供给变化','v8','原合法钱包 / 重新尝试者',proof,baseRule,
  '核两层重放，Output 的 Soul/materialization key 与 Physical 的 policy+Soul+commitment，以及当前供给。改 key 不绕过原授权。',
  '未生效无再次扣款。','展示原发行 ID 和历史，原 Soul 保持可管理。并发变化需按原交易结果重审。',
  v8Issue,'entry proof history',{scene:'physical-base'})

add('H06.01','可转移 Base / Pack Physical 上架','v8','Physical 当前 holder',physical,basePhysical,
  '实际对象在钱包且未消耗，transferable=true，当前 Market、Root 和类型化来源。Pack 另核精确 Pack Release/Treasury。',
  '挂牌核费用。成交报价分账随真实资产和协议配置读取。','同一对象进入 listing 托管；逻辑持有者和 epoch 不变。消耗和直接转让锁定，等待买家或退出。',
  '通过原 listing 取消；市场退场按 recovery 资格归还原卖家。','entry inspect quote sign receipt lock',
  {verb:'挂牌 Physical',scene:'physical-base',next:'H09.01'})
add('H06.02','不可转、已消耗或已托管','v8','持有人或历史查看者',physical,packPhysical,
  'transferable=false、已销毁仅留事件，或 exact child 已入托管。三者分别标理由。',
  '受阻时没有挂牌价扣款。','不可转可走当前合法消耗；已消耗只读；托管可按当前挂牌取消/恢复。',
  '返回原实例或原 listing，不生成新实例。','entry lock blocked',{scene:'physical-pack',next:'H06.03'})
add('H06.03','撤单与暂停、归档时归还','v8','卖家 / 合约许可的退场调用者',physMarket,basePhysical,
  '原 listing 开放且 exact Receiving 对象。正常取消仅卖家；recover 校验 Root 暂停/归档或协议降级。',
  '网络费；没有成交款。','同 ID、序号、来源、holder 和 epoch 回原卖家；原报价关闭，之后可直接使用。',v8Done,
  'entry lock quote sign receipt holdings use',{verb:'取回原 Physical',scene:'physical-base',next:'H07.01'})

add('H07.01','钱包中 Physical 终态消耗','v8','当前 Physical holder',physical,basePhysical,
  '确认同一 ID、Registry、当前 epoch、行承诺；资产在钱包。持有人消耗不依赖 Root/Pack ACTIVE。',
  '无新发行价或市场成交款，网络费单列。','销毁同一 ID，consumed+1，issued 不回补。原 Consume 事件可查。',
  '签前取消仍可用。签后未知查原交易；终态只能查历史。','entry inspect quote sign receipt history',
  {verb:'确认消耗',scene:'physical-base',next:'H07.02'})
add('H07.02','重复消耗、错持有人或仍托管','v8','旧钱包 / 链上或历史查看者',physical,basePhysical,
  '已消耗对象无当前持有。wrong holder/epoch、原 listing 托管各显示准确理由。',
  '没有第二次业务消耗。','历史显示原消费记录。托管中经合法退回后再核，转手后由新 holder 决定。',
  '查原交易和 holder/epoch；无法恢复已销毁对象。','entry lock history',{scene:'physical-base'})

add('H08.01','凭独立订单完成链外核销或发货','ops','签约履约方与已验证申请人','拟入口 · Physical 详情 → 查看服务条款 → 履约服务',basePhysical,
  '有商业服务、条款、适用地区与已确认对象映射。核验订单及可用链上证明，按最小信息授权。',
  '链上付款与邮费/服务费、币种、退款条件分别列。','订单可核验已核销、发货或签收；链上消耗与真实履约各有回执。',
  '服务尚无可验收接口时只展示条款和门禁。确认协议后按原订单继续。','entry source fulfillment order history',
  {verb:'核对履约订单',scene:'physical-base'})
add('H08.02','履约失败、退货、补发、退款','ops','订单本人 / 获授权客服','拟入口 · Physical 详情 → 原履约订单',basePhysical,
  '同一 order ID，对照链上消费状态与服务事件。服务方决定补发或退款，并区分失败和待处理。',
  '以原服务条款、订单金额和付款方式为准。','服务终态另出订单凭证；链上 burn 不通过客服复原。',
  '请求按原订单去重，证据隐藏地址和个人信息。无服务协议留在待决。','entry fulfillment recovery history',
  {scene:'physical-base'})

add('H09.01','从托管挂牌买同一 Physical','v8','非卖家买家',physMarket,basePhysical,
  '挂牌 OPEN，真实 child、当前 market、Root/Pack 和来源承诺，非自购。交割核同 ID / 序号 / epoch。',
  '准确币种、gross、协议/来源分账和 seller net 来自对应 quote。','同一 ID 和序号到买家，epoch +1，报价关闭。可在钱包查来源，再选择合法消耗。',
  '报价变更、状态降级或原对象不符时重审。签后先查原交易。',
  'entry inspect quote sign receipt holdings use',{verb:'购买同一 Physical',scene:'physical-base',next:'H07.01'})
add('H09.02','直接受让 / 同 ID 与来源读回','v8','当前 holder → 指定接收人',physical,packPhysical,
  'transferable=true、资产在钱包、准确 epoch、目标非零且非当前 holder。来源暂停/归档仍可合法直接转让。',
  '无市场价，网络费单列。','接收人读到同一序号与 provenance，epoch +1。原 PackPass、Product/Maker 控制权分别读回。',
  '签前核地址，确认后以原转让回执查询，已确认无法取消。',
  'entry recipient quote sign receipt holdings use',{verb:'转给确认的钱包',scene:'physical-pack',next:'H07.01'})
add('H09.03','自购、退场、抢先成交和报价失效','v8','准备成交的钱包',physMarket,packPhysical,
  '分别显示卖家自购、Root/Pack/协议条件失效、已成交、已撤回或真实对象不符。',
  '旧报价不自动扣款。','已终态显示真实结果。待签回当前报价，资产退场归原卖家。',
  '查原 listing、原交易与精确 custody。重复点击不得得到第二份资产。',
  'entry lock stale history',{scene:'physical-pack',next:'H06.03'})

add('H10.01','合格券换取 Physical 的待证路径','j32','持原凭券并可证明目标范围的钱包','拟入口 · Player / Physical 策略 → 查看券资格',packRule,
  'J32 提到券。两套已核查候选均未找到独立 voucher ABI。券类型、发行者、适用域、持有人证明和原子消费需 Owner 提供版本证据。',
  '价格、适用数量和是否并存付款以实际策略为准。','当前交付可核对的券资格预览。待补对应交易、原子消费和发行回执才能形成链上结果。',
  '返回原发行策略或券提供方。未确认合约前禁用兑换。',
  'entry qualification blocked',{verb:'核对券资格',scene:'physical-pack'})
add('H10.02','过期、错券、重复使用或超量','j32','申请兑换的钱包 / 链外券持有人','拟入口 · Physical 策略 → 券资格',packRule,
  '设计验收区分过期、错网络/策略/Style、错钱包、已用与余量不足。链外券由服务方核验，不当作 v8 Physical 证明。',
  '待证期间无兑换或付款动作。','可读拒绝原因、对应原记录及合法入口；兑换终态须与具体协议绑定。',
  '读原券和原兑换流水。不可用原因未核实就保留待判状态。',
  'entry qualification history',{scene:'physical-pack',next:'H08.01'})

add('H06.04','Pack Physical 上架与来源托管','v8','持有 Pack Physical 的钱包',physical,packPhysical,
  '校验该资产和原 Pack Release、PackTreasury、active admission 的准确绑定，再核可转让、Root 与 Market。',
  '上架核网络费。成交以该 Pack 的分账 quote 为准。',
  '原 ID / 序号进入类型化 listing 托管，PackPass 与 Pack 控制权没有随托管动作转移。',
  '通过原 listing 读托管态；可用取消或符合退场条件时 recover 回原卖家。','entry source lock quote sign receipt',
  {verb:'挂牌 Pack Physical',scene:'physical-pack',next:'H09.04'})
add('H09.04','买入同一 Pack Physical 后实际退出','v8','非卖家买家',physMarket,packPhysical,
  'Pack 与 Base 的买卖界面共用，但真实 Pack Release、来源 Treasury 与接收 child 一并验证。',
  '以准确 quote 核买家总价、网络费和 Pack 来源分账。',
  '同一 Pack Physical 序号进入买家，epoch +1。可查看来源或选择终态消耗，PackPass 资格另查。',
  '暂停或协议漂移时返回原挂牌查状态，禁止按旧报价收款。','entry source quote sign receipt holdings use',
  {verb:'购买 Pack Physical',scene:'physical-pack',next:'H07.03'})
add('H07.03','消耗 Pack Physical 与链外接续','v8','当前 Pack Physical holder',physical,packPhysical,
  '同一 Pack 实例未托管未消耗；按该对象绑定的 registry 行和当前 epoch 核对。',
  '无新业务价，网络费单列。',
  '同 ID 销毁，Pack 策略 consumed+1，issued 不回补。链外履约仍需要独立订单和协议。',
  '签后查原交易。若希望链外领取，先按真实条款确认应采用的顺序。',
  'entry inspect quote sign receipt history',{verb:'确认消耗',scene:'physical-pack',next:'H08.01'})

function variants(id, cases) {
  paths.find(path => path.id === id).variants = cases.map(([sub, label, reason, recover]) =>
    ({ id: sub, label, reason, recover }))
}

variants('M17.04',[
  ['paused','Product 暂停','Product 已暂停，新装关闭；旧装可保留或卸下。','从 Product 查恢复状态，再进入原 Gear。'],
  ['archived','Product 归档','Product 已归档，发行/新装入口关闭。','保留原 Product 和 Item 历史，按合法市场规则持有或退出。'],
  ['pending','Product 待准入','正常发行前 Product 仍 Pending，缺少合格新实例。','用同 Product ID 交接角色 06；从已准入 Product 回角色 05 发行。'],
  ['missing','来源暂不可读','暂未查到原 Product 证明。','查原网络、Product ID、实例和索引状态，核实后再允许交易或使用。']
])
variants('M17.05',[
  ['cancelled','取消审核','原意图被取消，装备和资产还在原归属。','回原步骤，重读当前报价后恢复合法请求。'],
  ['declined','拒签','签名被拒，资产未交付。','同钱包刷新后恢复原请求，仍需重新授权。'],
  ['failed','确认失败','已读到原交易失败，未发生业务交付。','核原失败原因，确认允许后才重审或重试。'],
  ['unknown','签后未知','已发签名，终态未知。','用原钱包按原请求查询。禁止用另一个请求替代。'],
  ['indexing','成功待索引','原交易已确认，钱包列表可能尚未读回。','只查原对象 ID 与最新持有者，不重发购买。'],
  ['other-wallet','错钱包','当前钱包与准备钱包不同。','切 Market Buyer，用 REQ-00110 继续读回。']
])
variants('M17.06',[
  ['part','Part 不符','实例是 Gear，当前槽接受 Body。','进入正确 Gear，其他条件再验。'],
  ['fixed','部位固定','版本正确但目标 Part 属于固定层。','从同一 Soul 看允许替换的部位，固定层留在原图。'],
  ['access','缺 Maker 访问','目标版本正确，当前钱包缺该 Maker Release 的资格。','打开准确的 Maker 资格入口。购买资格与装备分别核费。'],
  ['capacity','满槽或组合冲突','当前槽位数或配方规则拒绝新增。','核对准确占用，先合法移除或替换。容量规则以目标版本为准。']
])
variants('H01.02',[
  ['invalid-terms','策略组合无效','免费或证物化价必须为 0，付费需正价且无 proof，供给必须为正。','回同一草稿校验模式。'],
  ['duplicate','同一 Style 重复登记','该 Root/Style 的策略已登记，不能靠同语义键重新登记重置供给。','查原策略和计数。'],
  ['sealed','Base 已封存','该 Base Registry 已封存或 Root 已 ACTIVE。','从新版草稿重新审目标，不改旧版行。']
])
variants('H02.02',[
  ['controls','Maker 和 Pack 当前权利分离','签名者没有同时满足 Root owner/Admin 与 Pack owner/Admin。','交接两个角色读回对象与控制期，等待经核实的签名编排。'],
  ['epoch','Pack 控制已换手','原 Cap 或 control epoch 已过期。','回当前 Pack 控制者，重审原 Release。'],
  ['binding','错 Release / Treasury / registry 修订','当前对象绑定与准备记录不一致。','从准确 Root 读当前 Release、Treasury 和修订再预检。']
])
variants('H02.03',[
  ['pending','Pack 未准入','未见当前准入，不能登记或发新资产。','由当前 Maker 审准入并重新读取 ACTIVE 条件。'],
  ['paused','Pack 暂停','停止依赖当前 ACTIVE 的新发行。','读状态变化，已有资产可按持有人退出规则处理。'],
  ['archived','Pack 归档','原策略为历史，停止依赖该 Release 的新发行。','核对已有资产可读、转让/消耗或托管退出。']
])
variants('H03.05',[
  ['unselected','未选中款式','没有该 Style 的当前 Loadout 选择证明。','回 Player 选准确 Style，重读 revision。'],
  ['wrong-pass','错误钱包的 Pass','Pass 属于其他钱包或缺失。','切正确钱包或打开该 Release 的 Pack 资格入口。'],
  ['wrong-release','版本不符','同名 Maker 或 Pack 不能替代准确 Release。','回实际对象的 Maker / Pack 版本。'],
  ['stale-selection','Loadout 修订失效','审核后选款变更。','重读真实选择和最新 revision 后再审。']
])
variants('H04.04',[
  ['unsigned','取消或拒签','未广播。','先重读当前资格、供给和报价，再确认原意图。'],
  ['failed','已确认失败','确认失败后核付款与网络费。','查原尝试、确认无业务交付，再重审。'],
  ['unknown','已签未知','尚未读到终态。','只查同一个原交易；禁止重新付款。'],
  ['indexed','成功待索引','交易已确认。','只查原 Asset ID / 序号，等列表追上读回。']
])
variants('H05.03',[
  ['screenshot','截图或单张回执','截图、导出图或复制回执缺少 Canonical Soul 与当前选择绑定。','从同一 Soul 的原 Complete 回执查完整证明。'],
  ['old-owner','原 Soul 卖家','当前 Soul holder 和 epoch 已变化。','仅查合法历史。当前操作者按准确身份重新核验。'],
  ['new-owner','已接收 Soul 的买家','Soul 已交付，但原 receipt/Output/Loadout holder 证明不一定可由新钱包满足。','拿到具体版本接续证明之前，保留待确认。'],
  ['changed-loadout','原 Loadout 已变化','当前选择与完成时的承诺或修订不一致。','读取原记录与当前状态，按该版本实际允许的方式接续。']
])
variants('H06.02',[
  ['bound','不可转让','冻结策略的 transferable 为 false。','可按持有人资格消费；挂牌和赠送关闭。'],
  ['consumed','已消耗','实例销毁，仅留同 ID 的消费事件。','查看原事件与来源，关闭挂牌/使用。'],
  ['escrow','原 listing 托管','钱包不可直接操作当前子对象。','原卖家取消，或符合门禁后恢复回原卖家。']
])
variants('H09.03',[
  ['self','卖家自购','当前钱包与 listing 记录的卖家一致。','返回管理该挂牌或换合格买家后重读。'],
  ['closed','抢先成交或已撤回','原 listing 已终态，不能再次成交。','查原终态和 recipient。'],
  ['drift','当前市场条件变化','Root / Pack / 协议条件不满足或报价修订变更。','关闭旧审核，回原 listing 查合法退出或刷新报价。']
])
variants('H10.02',[
  ['expired','过期','需验证实际协议的时间来源和到期规则。','查原券或由服务方更新。'],
  ['wrong-target','错券或错钱包','先读目标版本、Style、网络和持有人绑定。','打开券明确允许的原范围。'],
  ['used','已兑换','需读原消费和原发行/履约记录。','打开同一凭证，避免再次付款。'],
  ['over-cap','超量或售罄','需读券份额和供给的实际联动规则。','以真实当前余量重新核对。']
])

const samples = {
  'H03.01': [basePhysical, '发行计数 6 → 7 · 授权从未用变为已用'],
  'H03.02': ['演示 PHYS-PACK-FREE-004 · REG-PACK-FREE · 序号 004', '发行计数 3 → 4 · PackPass 可继续独立核查'],
  'H04.01': ['演示 PHYS-BASE-PAID-002 · REG-BASE-PAID · 序号 002', '发行计数 1 → 2 · 付款与发行同一请求'],
  'H04.02': [packPhysical, '发行计数 2 → 3 · 原 PackTreasury 收款'],
  'H05.01': ['演示 PHYS-BASE-PROOF-002 · REG-BASE-PROOF · 序号 002', '原 Soul 保留 · 本策略原授权已使用'],
  'H05.02': ['演示 PHYS-PACK-PROOF-002 · REG-PACK-PROOF · 序号 002', '原 Soul 与原 PackPass 分开查'],
  'H06.01': [basePhysical, '钱包 → listing custody · holder / epoch 不变'],
  'H06.04': [packPhysical, '钱包 → listing custody · holder / epoch 不变'],
  'H09.01': [basePhysical, '原 listing 关闭 · 买家 holder · epoch 0 → 1'],
  'H09.04': [packPhysical, '原 listing 关闭 · 买家 holder · epoch 0 → 1'],
  'H07.01': [basePhysical, '当前 ID 销毁 · consumed +1 · issued 不减'],
  'H07.03': [packPhysical, '当前 ID 销毁 · consumed +1 · issued 不减']
}
Object.entries(samples).forEach(([id, sample]) => { paths.find(path => path.id === id).sample = sample })

const resumeOverrides = {
  'M08.01': 'M17.02', 'M16.01': null, 'H03.02': null, 'H04.01': null,
  'H04.02': 'H06.04', 'H05.01': null, 'H07.03': null, 'H09.02': 'H07.03'
}
Object.entries(resumeOverrides).forEach(([id, next]) => { paths.find(path => path.id === id).next = next })

add('H01.03','Base 付费策略随 Root 封存','v8','当前 Maker Admin / DRAFT Root',maker,baseRule,
  '准确 Base Style 已认证。PAID_PURCHASE、正价、proof NONE、固定供给和转移位。',
  '登记审发布/网络费；未来买入以登记价和付款类型报价。',
  '激活后同一版可读供给和付费选项，分账绑定 Root MakerTreasury。',
  fresh,'entry source policy quote sign receipt qualification',{verb:'封存 Base 付费策略',mode:'PAID_PURCHASE / NONE',scene:'physical-base',next:'H04.01'})
add('H01.04','Base 证物化策略随 Root 封存','v8','当前 Maker Admin / DRAFT Root',maker,baseRule,
  '准确 Base Style 已认证。PROOF_MATERIALIZE、价 0、CANONICAL_SOUL、固定供给。',
  '登记审网络费，证物化本身无发行价。','激活后同一版可读 proof 资格；免费领取与付款路径不出现在此策略。',
  fresh,'entry source policy quote sign receipt qualification',
  {verb:'封存 Base 证物化策略',mode:'PROOF_MATERIALIZE / CANONICAL_SOUL',scene:'physical-base',next:'H05.01'})
add('H02.04','为有效 Pack 登记免费领取','v8','同一签名者有当前 Maker 与 Pack 控制',pack,packRule,
  'ACTIVE 准入、正确控制期与 Treasury。FREE_CLAIM 价 0、proof NONE、正供给。',
  '登记核网络费。PackPass 成本与免费发行分开。',
  '策略可从准确 Player Pack Style 读回，持有人满足 Pass 与选择条件后可领。',
  fresh,'entry source policy quote sign receipt qualification',
  {verb:'登记 Pack 免费策略',mode:'FREE_CLAIM / NONE',scene:'physical-pack',next:'H03.02'})
add('H02.05','为有效 Pack 登记 Canonical Soul 证明','v8','同一签名者有当前 Maker 与 Pack 控制',pack,packRule,
  'ACTIVE 准入、正确控制期与 Treasury。PROOF_MATERIALIZE 价 0，CANONICAL_SOUL。',
  '登记核网络费。后续证物化独立核原 proof 和 Pack 资格。',
  '策略可读 proof 条件，现有合格 Soul 走同一 Pack 证物化入口。',
  fresh,'entry source policy quote sign receipt qualification',
  {verb:'登记 Pack 证物化策略',mode:'PROOF_MATERIALIZE / CANONICAL_SOUL',scene:'physical-pack',next:'H05.02'})
add('H10.03','券的发行方与策略绑定待证','j32','拟券发行或运营操作者','拟入口 · Physical 策略 → 券的来源与范围',baseRule,
  '需核券是链上对象、可验证授权或链外服务码。发行权、转让性、消费和多次使用各按真实协议确认。',
  '待确认。预检无业务扣款。','展示需确认的策略绑定。完整发行与核销之间需要可验证的 issuer / voucher / policy / redemption 关系。',
  '由 Owner 补受控样例与精确版本。无 ABI 时转链外服务边界独立验收。','entry source policy blocked',
  {scene:'physical-base',next:'H10.01'})
add('H08.03','履约服务缺失或用户授权不符','ops','持有人 / 订单申请人 / 运营方','拟入口 · Physical 详情 → 履约资格',basePhysical,
  '需要独立服务、订单范围、正确地区和当前账号授权。链上 holder 证明与订单查看权限按服务合同分别核对。',
  '服务不可用时保留现有链上交易历史，关闭服务收费。',
  '展示已确认的链上持有或消费，以及实际履约状态未知或未开启。',
  '返回原对象，等服务和条款确认后从原订单核对。','entry fulfillment blocked',
  {scene:'physical-base'})

variants('H07.02',[
  ['used','已消耗终态','实例已经销毁。','查 Consume 事件，不再提供消耗或转让。'],
  ['old-wallet','旧持有人或旧 epoch','当前 holder / epoch 已变化。','以当前实例为准，旧钱包保留原授权范围内的历史。'],
  ['custody','挂牌托管','同一对象由 listing 持有。','先走合法撤单或恢复，核回到账本再消耗。']
])

add('M08.05','撤回同一 External 挂牌','h5ref','挂牌卖家',components,external,
  '当前挂牌仍开放。撤单由原卖家完成，v8 取回 exact child。',
  'H5 0.02 demo USDC，候选实际网络费另审。',
  '原 ID 回到卖家未挂牌状态。准入仍须重读，旧槽需要重新选择。',
  '若已成交，显示原交付记录；若退出仍待确认，查原取消请求。','entry inspect quote sign receipt holdings',
  {verb:'Delist',scene:'item-external'})
add('H06.05','Pack Physical 托管原样归还','v8','原卖家 / 合法退场调用者',physMarket,packPhysical,
  '同一 Pack listing 和 Receiving 对象。常规取消校验原卖家；退场 recover 校验 Root/协议门禁。仅 Pack 停用时查仍可用的原卖家取消。',
  '网络费；没有成交价。',
  '原 Pack Asset ID、serial、provenance、holder、epoch 回原卖家。之后核合法消耗。',
  '已终态显示原 recipient，不重复退回。','entry lock quote sign receipt holdings use',
  {verb:'取回 Pack Physical',scene:'physical-pack',next:'H07.03'})

const navFixes = {
  'M07.03': null, 'M08.03': null, 'M09.02': null, 'M09.04': 'M08.05', 'M17.02': null,
  'H06.02': 'H06.05', 'H09.03': 'H06.05', 'H10.02': null
}
Object.entries(navFixes).forEach(([id, next]) => { paths.find(path => path.id === id).next = next })
paths.find(path => path.id === 'M17.05').nextScreen = 'use'

for (const id of ['M17.05','H04.04']) {
  const route = paths.find(path => path.id === id)
  route.scenes.splice(route.scenes.indexOf('recovery')+1,0,'reauthorize')
  route.variants.push({
    id:'pending', label:'查询仍未确定', reason:'查询了原交易，暂未得到终态。',
    recover:'保留同一个请求，只允许再次查询或晚些返回。'
  })
}

for (const [id, evidence] of Object.entries({
  'M07.01': 'r01-base-equipped.png', 'M07.02': 'r11-stale-price.png',
  'M16.04': 'r11-stale-price.png', 'M09.03': 'r12-stale-equipment.png'
})) Object.assign(paths.find(path => path.id === id), {basis:'h5',evidence})
for (const id of ['M07.03','M09.04']) paths.find(path => path.id === id).basis = 'h5'

for (const path of paths) {
  if (path.id.startsWith('H01.')) path.evidence = 'r13-maker-studio.jpg'
  if (path.id.startsWith('H02.')) path.evidence = 'r14-pack-studio.jpg'
}

const relayItem = 'Amber Signal V1 · ITEM-00108 · PRODUCT-00105 · MAKER-TINY V1 / Gear'
const relaySoul = 'TINY V1 Relay · SOUL-00102 · Market Buyer · MAKER-TINY V1'

add('M17.08','Maker 已发 V2 后给原 V1 Soul 穿戴','h5','Market Buyer',componentMarket,relayItem,
  '原 V1 Soul 已创建。Maker Creator 后发 V2。角色 05 发布 V1 Gear Product，角色 06 准入，发行同一实例给 Maker Creator 挂牌。',
  '5.00 demo USDC 买入。保存一次装备费 0.02 demo USDC。',
  '同一 Item 入 V1 Gear，原 Soul 与绑定 V1 可读回，衣柜修订 1 → 2。',
  '购买不确定先查原请求。版本不符回 Item 的 Source 与 Soul 的 Bound Maker release 对照。',
  'entry source quote sign receipt holdings wardrobe style use',{
    verb:'Buy Component',scene:'item-external',assetLabel:'Amber Signal V1',next:'M09.06',evidence:'r15-v1-equipped-after-v2-1440.jpg',
    view:{
      entry:{action:'从 Components 市场打开 V1 Gear',rows:[['先建原 Soul',relaySoul],['已发新版','MAKER-TINY V2']]},
      source:{action:'核对 V1 Product 与实例后去报价',rows:[['候选目标','原 V1 Gear，Maker 最新为 V2'],['角色交接','05 发 PRODUCT-00105，06 审准入，17 按 ITEM-00108 买入']]},
      holdings:{action:'View → TINY V1 Relay · Wardrobe',rows:[['买入回执','REQ-00110 · Market Buyer · 同一 Item']]},
      wardrobe:{action:'Gear → Select Style',rows:[['目标',relaySoul],['当前选择','Gear · Archive Visor A · 修订 1'],['可装备','钱包所持 ITEM-00108']]},
      style:{action:'Equip component',rows:[['Style / Color','Amber signal / Original'],['费用','0.02 demo USDC'],['返回','取消选款回同一 Gear，原选择保留']]},
      use:{rows:[['刷新后的 Gear',relaySoul+' · ITEM-00108 · Equipped here'],['装备回执','REQ-00111 · 修订 2']]}
    }
  })

add('M09.06','撤销后先读已装，再卸下到钱包','h5','Maker Creator → Market Buyer',soulGear,relayItem,
  'Market Buyer 与 Maker Creator 是不同角色。前者持 Item 与原 V1 Soul，后者在同一 Product 上批准永久撤销。',
  '卸下保存费 0.02 demo USDC；尚无成交。',
  '撤销时已装引用与修订 2 保留。卸下后 Gear 空、修订 3，同一 Item 回当前钱包，Select Style 禁用。',
  '取消或退出确认保留在撤销前的对应状态。已撤销时回原 Gear 卸下，重新安装仍按当前准入拦截。',
  'entry source lock quote holdings blocked',{
    verb:'Select Style',scene:'item-external',assetLabel:'Amber Signal V1',next:'M17.07',evidence:'r17-revoked-detached-1440.jpg',
    view:{
      entry:{action:'打开同一个 Product'},
      source:{action:'Review revocation → Continue to wallet review → Approve and continue',rows:[['撤销回执','REQ-00112 · Maker Creator'],['接续钱包','切回 Market Buyer → 原 Wardrobe → Gear'],['目标','PRODUCT-00105 · MAKER-TINY V1']]},
      lock:{evidence:'r16-revoked-existing-1440.jpg',action:'核对原 Gear 后选择卸下',rows:[['当前外观','原 V1 Gear 仍穿戴 ITEM-00108 · 修订 2']]},
      quote:{action:'Unequip Gear → 原页确认并读回',rows:[['动作范围',relaySoul+' · Gear · 修订 2'],['结果','Gear 空，Item 留在原钱包。H5 在原页直接确认。']]},
      holdings:{action:'刷新 Gear，尝试打开 Select Style',rows:[['卸装回执','REQ-00113 · 修订 3'],['占用','无装备引用，原 Item In wallet']]},
      blocked:{rows:[['当前状态','选择按钮禁用，原因是 Product 已撤销。仍可从 Item details 上架。']]}
    }
  })

add('M17.07','转卖已撤销实例，接收方同版仍禁用','h5','Market Buyer → OC Owner',componentMarket,relayItem,
  '原 Item 已卸下，挂牌可用。买家原 TINY Starfarer（SOUL-DEMO-TINY）也绑定 V1，未挂牌且 Gear 可用。',
  '挂牌费 0.02，买家支付 9.00 demo USDC。禁用选择不产生装备费。',
  '买家持同一 ID，Product 仍 Revoked。兼容的 V1 Gear 也不能装。卖家的原 V1 Soul 仍可管理，Gear 空。',
  '买入或挂牌待确认时查原请求。买家可保留或合法交易 Item。撤销下不能通过换魂或换钱包来恢复穿戴。',
  'entry inspect quote sign receipt holdings blocked',{
    verb:'Buy Component',scene:'item-external',assetLabel:'Amber Signal V1',evidence:'r19-compatible-revoked-390.jpg',
    view:{
      entry:{action:'Item details → List Component → 9.00 → 审核',rows:[['已卸装',relaySoul+' · Gear 空']]},
      inspect:{action:'批准挂牌 → 切 OC Owner → 从市场找同一 Item',rows:[['挂牌回执','REQ-00114 · Market Buyer']]},
      quote:{evidence:'r18-revoked-resale-quote-390.jpg',action:'Prepare purchase request',rows:[['收件钱包','OC Owner'],['限制','已撤销，买入后仍禁止新装']]},
      receipt:{rows:[['转卖回执','REQ-00115 · OC Owner · ITEM-00108']]},
      holdings:{action:'My Souls → Manage → TINY Starfarer → Open Wardrobe → Gear',rows:[['持有','OC Owner · ITEM-00108 同一实例']]},
      blocked:{rows:[['禁止原因','External Product admission was revoked for this release.'],['对照','双方均为 MAKER-TINY V1 / Gear；与 M17.02 版本不符是两条分支。']]}
    }
  })

Object.assign(paths.find(path=>path.id==='M09.03'), {
  title:'Base 卸装报价的修订已过期',
  object:'TINY Starfarer · SOUL-DEMO-TINY · V1 · Body / ITEM-BODY-B',
  gate:'审核后 Body 的装备修订或占用变更，旧报价不能确认移除。',
  result:'从 Refresh listing review 返回原 Item，核对当前 Body 与修订再准备。',
  scene:'item-base', next:null
})

const custodySoul = 'SOUL-DEMO-TINY · MAKER-TINY V1'
const custodyEntry = 'My Souls → Owned → Manage → Wardrobe'
const custodyScreenshot = name => '../wardrobe-round1/' + name + '.jpg'

add('M09.07','试穿、收纳与取回后的组件归属','wardrobe','OC Owner',custodyEntry,custodySoul,
  '试穿留在持有人钱包。未挂牌时，可将兼容实例转入本衣柜或取回可移动实例。挂牌期间衣柜只读。',
  '签名前核对目标 Soul、实例 ID 和当前钱包。此次构建收纳和取回均免操作费。',
  '钱包留 ITEM-BODY-B。衣柜收纳 ITEM-GEAR-C。取回后 ITEM-00114 回钱包，下一笔 Soul 报价不含它。',
  '修改已挂牌标的时先撤单，再管理衣柜并重新挂牌。','entry inspect lock quote holdings',{
    verb:'Review inventory move',scene:'item-external',next:'M09.08',
    view:{
      inspect:{action:'查看衣柜中的实例',rows:[['试穿不动账本','ITEM-BODY-B 保留在钱包']]},
      lock:{evidence:custodyScreenshot('02-bound-item-market-gate'),action:'核对独立交易门禁',rows:[['独立市场','收纳中的实例先取回钱包，才能独立挂牌']]},
      quote:{action:'撤单后从衣柜取回 ITEM-00114',rows:[['已有报价','撤单后才允许修改']]},
      holdings:{evidence:custodyScreenshot('10-seller-wallet-items'),rows:[['A 的钱包','ITEM-BODY-B、ITEM-00114']]},
    },
  })

add('M09.08','卖家与买家确认同一份 Soul 交割清单','wardrobe','OC Owner → Market Buyer',
  'My Souls → Owned → Sell / Market → Buy Soul',custodySoul,
  '卖家确认永久衣柜、收纳与当前穿戴的实例，以及付费 Pack。买家核对同一清单后付款。',
  '本次 Soul 价格 12.50 demo USDC。挂牌和撤单费用各自审核。',
  'B 收到同一 Soul、收纳 ITEM-GEAR-C、穿戴 ITEM-00105 和 PASS-00116，并实际使用已购 Pack。',
  '按准备钱包分别查询卖家挂牌和买家成交回执。','entry quote inspect receipt wardrobe use',{
    verb:'List Soul',scene:'item-external',next:'M17.09',
    view:{
      quote:{action:'A 检查交割清单并重新挂牌',evidence:custodyScreenshot('03-seller-delivery')},
      inspect:{action:'B 核对同一清单并买入',evidence:custodyScreenshot('04-buyer-matching-delivery')},
      receipt:{rows:[['卖家重挂','REQ-00122'],['买家成交','REQ-00123']]},
      wardrobe:{evidence:custodyScreenshot('05-buyer-current-and-stored'),action:'从 B 的 Manage 打开同一衣柜'},
      use:{evidence:custodyScreenshot('11-buyer-used-transferred-pack'),rows:[['已使用','PACK-ARCHIVE · PASS-00116']]},
    },
  })

add('M17.09','历史撤销穿戴随 Soul 交付与后续再售','wardrobe','Market Buyer → OC Owner',custodyEntry,
  custodySoul + ' · Gear · ITEM-00105 · PRODUCT-00102',
  '历史撤销回执 REQ-00108。换手后原已穿戴实例继续显示。买家主动卸下时确认重装限制。',
  '卸下按衣柜保存费用。取回免操作费。独立转卖价 9.50 demo USDC。',
  '卸下只改变穿戴状态。取回后同一实例回到 B 的钱包，可独立卖给 A。新发行和重装继续受准入限制。',
  '对照 V1 的撤销原因与 V2 的来源不匹配。已完成的成交回执继续由原准备钱包查询。','entry wardrobe quote blocked holdings history',{
    verb:'确认卸下',scene:'item-external',
    view:{
      wardrobe:{evidence:custodyScreenshot('05-buyer-current-and-stored'),action:'刷新读回 B 的原穿戴'},
      quote:{action:'B 确认卸下并保留在衣柜',rows:[['重装限制','卸下后按当前准入检查']]},
      blocked:{evidence:custodyScreenshot('07-revoked-stored-reinstall-blocked'),action:'核对同版新装已禁用'},
      holdings:{action:'取回至 B 钱包并独立挂牌',rows:[['同一实例','ITEM-00105 · 钱包']]},
      history:{evidence:custodyScreenshot('09-wrong-release-blocked'),rows:[['精确版本','V2 衣柜拒绝 V1 实例'],['独立成交','REQ-00130 · OC Owner']]},
    },
  })
