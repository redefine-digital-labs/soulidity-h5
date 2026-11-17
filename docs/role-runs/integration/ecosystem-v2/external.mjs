import { path, role, screen } from './schema.mjs'

const sdk = 'soul-sdk README 与白皮书 E11 · J24 SDK/CLI 原意图与认证读取'
const engine = 'Infinite Flow Engine 8399544 · README / ARCHITECTURE / runtime.move'
const stellar = 'Infinite Stellar e4f6d32 · README / Testnet canary / ranked readiness'
const habitat = 'Soul Habitat 53b249f · README / SOUL_IMPORT_SPEC / MVP_ROADMAP'
const desktop = '原 desktop-companion-spec.md · Electron、agent 地址及 Sprite 安装'
const integration = 'ecosystem-integration 4200f1b · COMPATIBILITY / CONSTRUCTION_STATUS'
const external = { route:'/so/linked/desktop', label:'H5 外部接续说明' }
const externalState = {
  actor:'请求方与当前钱包分开核对', ownership:'原 Soul 及持有期以源网络读回为准',
  lifecycle:'发现 → 验证 → 使用或明确退出', eligibility:'客户端与发布谱系均匹配才继续',
  usage:'原对象、外部缓存与衍生结果分别记录', version:'网络 + 包 + 类型 + 对象 + Release 或规则版本',
  authority:'最小权限；只读和提交独立', result:'以原对象或原操作的可核对读回为准',
}

export const externalRoles = [
  role({
    id:'X01',title:'使用 SDK / CLI 的公开读取方',group:'开放接入',asset:'公开 Soul 与状态',level:'candidate',
    goal:'以精确网络、包和对象读取可验证数据并交给下游使用。',
    entry:{...external,reference:'已认证 SDK/CLI discover / read，调用按发布配置'},sources:[sdk,integration],
    state:{...externalState,actor:'不需签名的公开读取方',eligibility:'核对网络、注册配置、对象类型和来源',authority:'公共读，无写入、私有内容或取钥权限'},
    paths:[
      path('01','按原 ID 发现并读取',{},[
        screen('选择谱系','输入来源网络、已验证包、Soul ID，读 ABI 和对象类型。','当前查询是原对象。'),
        screen('读取状态','记录归属、状态对象、版本/摘要、来源和时点。','消费方可以重复读取同一对象。'),
      ],'缓存或事件不代替当前对象；纯工具包与业务适配器分开。','复查网络和来源，索引滞后时直接读原对象。','同 ID 两次读回一致，未创建请求。'),
      path('02','错网络、错包或内容受限',{eligibility:'发布谱系、范围或元数据校验未通过',result:'仅返回可验证信息'},[
        screen('读取失败','区分对象缺失、RPC 失败、ABI 不符与受保护内容。','保留原输入，不伪造空对象。'),
        screen('正确来源再读','切换到明确的合法发布配置，重查原 ID。','仅正确版本显示可验证结果。'),
      ],'不自动猜测另一个网络或退回未认证 ABI。','记录原参数和错误码，网络恢复后继续。','读操作无签名与私有内容。'),
    ],
  }),
  role({
    id:'X02',title:'用第三方客户端签名的用户',group:'开放接入',asset:'原操作与签名摘要',level:'candidate',
    goal:'在替代客户端审核精确原意图，用真实原对象完成或恢复。',
    entry:{...external,reference:'第三方客户端 Prepare → Stage → Review → Query → Reconcile'},sources:[sdk,'J24 真钱包复跑执行单与工程评估',integration],
    state:{...externalState,actor:'准备请求的钱包及当前签名钱包',eligibility:'精确输入、网络、对象、币种与预算通过',
      usage:'未签草稿可调整；已广播未知锁原意图',authority:'用户确认前无写入'},
    paths:[
      path('01','原意图审核并完成',{},[
        screen('准备与暂存','展示原钱包、包、对象、版本、币种/费用与目标动作。','可审查意图固定，暂存和提交回执独立。'),
        screen('钱包审核','用正确钱包批准精确字节。','接受提交摘要，按原对象与回执核对结果。'),
        screen('接续','从发现或同 ID 入口打开原对象。','目标客户端读到同钱包、同对象与受控结果。'),
      ],'钱包、网络、包、价格或权限变化应重审。H5 模拟签名与正式写入分开。','拒签回原草稿；已签未知查询原摘要。','下游真正用到原对象，角色和结果一致。'),
      path('02','拒签、待查与确认失败',{lifecycle:'取消、已广播未知、确认失败或确认成功待索引',result:'各状态分开恢复'},[
        screen('查看原请求','按准备钱包、原摘要和阶段状态定位。','区分拒签无提交、待查和确认失败。'),
        screen('恢复原意图','查询原交易及对象，确认失败才按原阶段复审。','已确认的存储、资产或收据不会重复。'),
      ],'切错钱包与索引延迟不能当作原交易失败。','跨设备导入前核账户、原请求和版本。','原 ID 和重试策略可验证。'),
    ],
  }),
  role({
    id:'X03',title:'兼容 Soul 生产者或接收器开发者',group:'开放接入',asset:'Producer Origin 与接收',level:'candidate',
    goal:'验证注册与托管能力，发出或接收同一可发现 Soul。',
    entry:{...external,reference:'注册及兼容接收 SDK；Personal Join 为 H5 参考'},sources:[integration,'拆包候选 soulidity_custody/sources/lifecycle.move','全局角色树 S07 / S12 / S13'],
    state:{...externalState,actor:'合格生产者控制者或接收器',ownership:'生产资格、根 Soul、托管位置与接收人独立',
      eligibility:'登记、精确类型及托管能力相符',authority:'接入不提供额外铸造或私有数据访问'},
    paths:[
      path('01','已注册生产者交接',{},[
        screen('校验来源','验证登记记录、源包、适配类型和控制对象。','可准备来源证明与接收对象。'),
        screen('发行或接收','核对钱包及托管，再用合法事务交付。','目标客户端按 ID 查到同一来源和控制者。'),
      ],'兼容声明与截图不能替代登记和类型。','签后未知查原发行或接收，避免重复铸造。','交付、托管和 owner 分别读回。'),
      path('02','未注册或错误托管',{ownership:'托管能力或接收方不匹配',eligibility:'预检受阻'},[
        screen('接收预检','比较目标注册版本与实际对象类型。','展示待支持的源与原因。'),
        screen('退出','保留原资产和接收状态，返回正确客户端。','不产生新的资产身份。'),
      ],'没有对应托管能力不能接收。','需已注册适配器及验证样本。','旧源身份保持可发现。'),
    ],
  }),
  role({
    id:'X04',title:'独立 Player / 编辑器接入方',group:'开放接入',asset:'认证 Maker Release 与配方',level:'candidate',
    goal:'加载精确发布版与许可，保留产物和可恢复回执。',
    entry:{route:'/ac/player/MAKER-TINY/v1',label:'H5 已有 Player 对照',reference:'独立 Player 的认证 Release + 许可入口'},
    sources:[integration,'H5 src/animacraft.jsx · Player','全局角色树 P01–P12'],
    state:{...externalState,actor:'Player 当前钱包或兼容编辑器',ownership:'配方、导出、新 Soul 与 Release 控制权各自独立',
      eligibility:'认证 Release 和当前钱包许可；按选用款复核费用',
      version:'Maker ID + exact Release、Parts、Pack/Item 引用',authority:'预览、导出、完成与写入分开'},
    paths:[
      path('01','同发布版预览与导出',{},[
        screen('导入/选择配方','核 Maker ID、版本、素材、许可和当前钱包。','有效配方在精确 Release 中重现。',{route:'/ac/player/MAKER-TINY/v1'}),
        screen('导出与完成','按许可预览或导出；Complete 另核引用、额度与费用。','产物标注准确版本；确认发行的回执指向新 Soul。'),
      ],'此处可跑 H5 的内置 Player；外部客户端兼容待验。','刷新按钱包与版本恢复，结果未知用原请求。','同 Release 与配方逐项核对。'),
      path('02','未认证或不可用引用',{eligibility:'许可缺失、错 Release、Pack 不匹配或 Item 已占用',result:'只读草稿和修正入口'},[
        screen('复核不可用项','在精确 Part/Style 处标出权限、版本或锁状态。','禁用不合格组合。'),
        screen('修正目标','改选合法引用或恢复原版本。','重新计算报价。'),
      ],'导入不可伪造准入。','保留原配方，补足资格再审。','逐件对照引用与受阻原因。'),
    ],
  }),
  role({
    id:'X05',title:'独立市场、渠道或插件接入方',group:'开放接入',asset:'订单、托管与资产义务',level:'candidate',
    goal:'接入可验证资产及义务，核对报价、交割、取消和退出。',
    entry:{route:'/so/market',label:'H5 已有直接市场对照',reference:'外部适配器发现和订单审核'},sources:[integration,'生态白皮书 E21 · 指定谱系 Market 公式','拆包候选 soul_channel/sources/agreement.move'],
    state:{...externalState,actor:'独立市场买卖双方或注册适配器',ownership:'标的、托管、分账、收件人各自验证',
      eligibility:'按币种、锁状态和当前报价判断；不明义务则退出',authority:'报价与原子交割分开审核'},
    paths:[
      path('01','直接报价与交割',{},[
        screen('发现订单','核对市场与标的类型、持有人、锁、币种和订单 ID。','预览准确交付范围和分账。'),
        screen('审核与交付','刷新有效状态后提交，按原订单读同 ID 与新持有人。','验证退出与收益。'),
      ],'渠道按 Q10，H5 本体成交与原生整包分开。','旧价或撤单先重读现价，未知查原摘要。','不把独立 Item 或 Pass 混入交付。'),
      path('02','无法解释的锁或义务',{usage:'未知托管、实例占用或 bundle 规则不匹配',result:'阻断并给原客户端出口'},[
        screen('能力拒绝','读取资产类型、义务来源和适配器版本。','不给可签交易。'),
        screen('回原客户端','按原 Asset ID 和 Order ID 继续或取消。','保留旧报价。'),
      ],'缺 ABI、费用、锁和退出语义不能接写入。','补合规适配器和原签名意图。','无付款或资产迁移。'),
    ],
  }),
  role({
    id:'X06',title:'SoulDesk 操作者或设备迁移者',group:'开放接入',asset:'桌面设备、Sprite 与 Agent',level:'design',
    goal:'使用最小权限接续同一 Sprite/Soul，并验证冷重开和设备切换。',
    entry:{...external,reference:'Desktop & Integrations → Desktop Companion → Library/Agent'},sources:[desktop,'生态白皮书 E20 · 当前制品可用性未独立证实'],
    state:{...externalState,ownership:'设备 agent 地址与 Soul owner 分开',
      eligibility:'已验证安装包、兼容版本、资产访问与设备绑定',
      usage:'离线缓存与链上权限分别标记',authority:'按 grant/scope 限制，不迁移设备密钥'},
    paths:[
      path('01','当前设备载入 Sprite',{},[
        screen('验证版本和来源','核对发布版本、设备地址与当前 Soul Sprite。','区分公开资源和受限内容。',{route:'/so/soul/SOUL-DEMO-TINY/sprite'}),
        screen('打开 Library','用已验证桌面版本载入支持的 Sprite，再重开。','读回动画和设备关联。'),
      ],'当前环境未证可安装制品及桌面到新谱系的接续。','错误格式先用原 Sprite 校验；离线标为缓存。','待设备制品和冷重开实拍。'),
      path('02','迁移、撤销与离线',{lifecycle:'新设备、失效 grant 或离线缓存',result:'重核设备授权'},[
        screen('切设备','核新 agent 地址、目标 Soul、范围和版本。','缓存和原钱包分开。'),
        screen('权限复核','从合法 owner 端调整或撤销范围，再查新读取。','已缓存字节处置按具体策略另验。'),
      ],'离线显示不能证明链上权限。','需真实版本、OS 和受限资源恢复证明。','切设备不改 Soul ID 或 owner。'),
    ],
  }),
  role({
    id:'X08',title:'Soul Expedition 试玩者',group:'生态应用',asset:'ExpeditionRun / RunReceipt',level:'candidate',
    goal:'体验完整任务循环，区分离线练习和精确 Testnet 结果。',
    entry:{reference:'Soul Expedition 原客户端 → Rehearsal / Testnet On-Chain'},sources:['Soul Expedition 39e5464 · README / ARCHITECTURE',engine],
    state:{...externalState,ownership:'原 Soul 与 Run/Outcome 各自编号',eligibility:'练习无需钱包；Testnet 须精确部署和合法 Soul',
      usage:'原 Run 可能有未结算的已承诺随机结果',authority:'按对应模式行动和收取结果'},
    paths:[
      path('01','离线练习通关',{version:'39e5464，确定性 Rehearsal',eligibility:'无需签名或付费',result:'本地练习结果卡'},[
        screen('选择模式','进入 Rehearsal，选 Gate 并 Scout。','展示本地回合和动作。'),
        screen('继续任务','Mirror Marsh → Assault，Unlit Shrine → Assault。','按教程 Continue 到下一节点。'),
        screen('到达 Heart','Assault 后完成，查看结果卡。','练习无交易、链上回执或 Soul 记忆。'),
      ],'确定性练习路线不保证 Testnet 成功。','失败或退出可重开练习。','原客户端需要补模式到结果实拍。'),
      path('02','Testnet 待结与退出',{lifecycle:'有效 Run、承诺随机结果待结或终态',version:'精确 Testnet 包 + SceneVersion + SoulState',result:'原 Run/Receipt 待验证'},[
        screen('选择真实模式','核对全部部署 ID、钱包、SoulState 与规则。','仅已配齐的 Testnet 模式可用。'),
        screen('抽取和结算','Tx A 后读原 draw，用 Tx B 结算或由 keeper 恢复。','拒签 Tx B 不产生重抽。'),
        screen('结果或退出','继续、撤退、超时或换手时按原 Run 读回。','终态核 RunReceipt、Outcome、当前 owner/epoch。'),
      ],'缺精确包或共享对象不进入。换手后旧控制受限。','刷新按网络、包、钱包和 SoulState 查原 Run。','需要真实 Testnet 回执。'),
    ],
  }),
  role({
    id:'X09',title:'Infinite Stellar 训练或赛季玩家',group:'生态应用',asset:'Season Seat 与 Soul',level:'candidate',
    goal:'分别核对训练、Testnet 与 ranked 的资格、进度和退场。',
    entry:{reference:'Infinite Stellar 原客户端 · 规则沙盒与 readiness'},sources:[stellar],
    state:{...externalState,actor:'训练玩家或已验证的 Seat controller',ownership:'Soul、Seat、Planet 与进度分属不同对象',
      lifecycle:'训练/资格 → 投影 → 对局 → 结算/退役',eligibility:'本地训练无主网写；ranked 需发布、证明与运维门禁',
      usage:'Season/Seat/epoch 绑定，私有坐标留在相应命名空间'},
    paths:[
      path('01','本地规则训练',{version:'Round 5 local sandbox',authority:'本地规则，无链上写入',result:'本地训练进度'},[
        screen('训练模式','打开沙盒，核模式与投影。','显示训练状态，没有 ranked Seat。'),
        screen('实际训练动作','按沙盒规则探索并执行本地动作。','读回训练进度，无生产积分或 Soul 写入。'),
      ],'训练或 Testnet canary 与 ranked 准入分开。','失败可按当前训练规则重启。','实际客户端动作与结果截图待补。'),
      path('02','ranked 门禁与换手',{lifecycle:'ranked 待批准或旧持有期',version:'Season + Seat + Commander Projection + ownership epoch',result:'未通过时按原因退出'},[
        screen('赛季与资格','验 Season、Soul owner/epoch、证明和发布门禁。','当前候选条件不足时不提供 ranked 签名。'),
        screen('控制交接','读旧 Seat 与当前 Soul，比较 controller 与 epoch。','赛季资产和隐藏坐标不随 Soul 成交自动转移。'),
      ],'源码无 mainnet 发布证明。投影与饰品不推断排名能力。','重读原 Seat、Season 和持有人，再选择支持模式。','网络与同一 Soul 明确分开。'),
    ],
  }),
  role({
    id:'X10',title:'Habitat / Scene Maker 场景组织者',group:'生态应用',asset:'活动规则与场景版本',level:'design',
    goal:'核定活动规则与发布资格，让合格参与者看到同一场景。',
    entry:{reference:'Scene Maker / Habitat 组织者入口待原型验证'},sources:[habitat,'生态白皮书 08 / E20 · Scene Maker 路线图'],
    state:{...externalState,actor:'活动组织者（资格定义待决）',ownership:'场景控制与参与 Soul 持有分开',
      lifecycle:'草稿 → 演练 → 受控发布（待实现）',eligibility:'活动资格、费用和资源由已审规则给出',
      version:'固定场景规则与活动版本',authority:'规则发布不改变参与者 Soul'},
    paths:[
      path('01','草稿到受控演练',{},[
        screen('活动配置','记录规则、目标、接入条件、允许动作与退出。','保存草稿和版本，待演练。'),
        screen('交给参与者','验 X14 看到同一活动版本与允许动作。','按实现证据分类，Life Credits 不作提款。'),
      ],'当前无已验交付或可执行的站内按钮。','需活动规范、组织者权限、原界面与结果证据。','组织者与参与者核同活动 ID/版本。'),
      path('02','规则变更或退出',{lifecycle:'规则调整、暂停或组织权缺失',result:'旧活动与新规则分列'},[
        screen('变更审核','查看是否已有参与者与旧记录。','新版本不覆盖旧回执语义。'),
        screen('安全退出','依待确认规则显示返回或取消。','无规则则停在待决。'),
      ],'退款、强制退出和积分归属均待确认。','等待退出及历史策略。','设计假设可追溯。'),
    ],
  }),
  role({
    id:'X11',title:'引擎应用作者及规则发布者',group:'生态应用',asset:'SceneRoot / SceneVersion / Run',level:'candidate',
    goal:'按能力发布不可变规则，验证外部模板可创建和运行。',
    entry:{reference:'Infinite Flow Engine 源码、Move tests 与 SDK PTB builder'},sources:[engine],
    state:{...externalState,actor:'SceneAdminCap 或精确模板能力持有人',ownership:'Scene、Soul、Run 与 RewardVault 独立',
      eligibility:'兼容 Soul 包、模板、能力与供给限制',usage:'活动 Run、押金、回合上限与随机承诺分别锁定',
      version:'精确 SceneVersion 与规则包',authority:'合法模板发布，keeper 按原状态处理'},
    paths:[
      path('01','规则版本和运行',{},[
        screen('配置 Scene','审核模板、能力、资金、规则、回合和超时。','固定 SceneVersion，保留旧引用。'),
        screen('运行及结果','从兼容 Soul 启动，执行已验证动作并结算。','形成独立 RunReceipt 与 AcceptedOutcome。'),
      ],'P0 源码和 Mock 模板不证明生产放行。','读原 Run，按规则处理已承诺结果。','可复跑的 Move/SDK、同对象与读回。'),
      path('02','模板错配、超时与换手',{lifecycle:'运行受阻、超时或 owner 改变',result:'按原规则退场或结算'},[
        screen('绑定预检','比较 Soul 代际、SceneVersion、模板与资金。','不匹配拒绝新动作。'),
        screen('结算或退出','按 Engine 状态走合法 timeout/ownership abort。','保留旧 Run 及支付分支，不重抽或重开。'),
      ],'应用不能改 Soul 根身份。','补真实包、模板和 replay inputs。','独立退出回执可读。'),
    ],
  }),
  role({
    id:'X12',title:'跨应用带回资产、成果或许可的人',group:'开放接入',asset:'外部成果与原 Soul',level:'design',
    goal:'验证来源和权利出口，使目标客户端真正用到同一成果。',
    entry:{...external,reference:'原应用结果/退出 → 证据检查 → 目标应用'},sources:[engine,stellar,habitat,'生态白皮书 08 · 跨应用最小权利'],
    state:{...externalState,ownership:'可转移对象、Soul-bound 凭证、钱包许可和私有服务分别判定',
      lifecycle:'已结/退出 → 校验 → 目标接续',eligibility:'目标支持来源、具体权利和规则',usage:'旧成绩保留；当前用权再验',authority:'仅处理允许的对象'},
    paths:[
      path('01','可验证成果接续',{},[
        screen('取原结果','打开或导出 Receipt、Outcome、许可或可转移资产。','区分链上对象、私有记录和练习。'),
        screen('目标核对','核源包、版本、Soul ID、钱包/epoch 和范围。','支持的对象在目标可使用，并可回查来源。'),
      ],'截图、Markdown 或缓存不能单独证明交付。','缺证按原摘要回读；目标不可用时保留原结果。','验目标实际用到同一对象。'),
      path('02','不可携带的权利',{ownership:'绑定、私有权限或错持有期',result:'拒绝接续或仅可看历史'},[
        screen('检查权利','分别核钱包许可、Soul-bound badge 和自由实例。','不同权属展示不同退出理由。'),
        screen('回原应用','按原范围查历史或由合格控制者授权。','原资产不会被复制或重铸。'),
      ],'远端模型、私有日志和旧成就不自动随 Soul 转移。','补目标适配、权限或实际结果。','保留原对象与缺口。'),
    ],
  }),
  role({
    id:'X13',title:'Soul Paper Theater 试玩者',group:'生态应用',asset:'TheaterBoard / Moonlit Seal',level:'candidate',
    goal:'走完三盏灯路线，区分教程、退场与真实结算。',
    entry:{reference:'Soul Paper Theater 原客户端 → Rehearsal / Testnet'},sources:['Soul Paper Theater 2daebef · README / rehearsal.ts / chain.ts',engine],
    state:{...externalState,ownership:'原 Soul、TheaterBoard、Run 与 GameItem 分开',
      eligibility:'Rehearsal 无钱包；Testnet 核部署与押金策略',usage:'三盏灯、八回合与已承诺 draw 分开',authority:'真实抽取与结算两笔'},
    paths:[
      path('01','本地三盏灯通关',{version:'2daebef Rehearsal，固定教学种子',result:'七回合教程胜利，无链上回执'},[
        screen('Folded Gate','选择 Rehearsal，打开可达节点。','看模式与教学目标。'),
        screen('点三盏灯','依次移动到 Mosslight、Streamheart、Watchlight，每处 Light Lantern。','读已点灯与回合数。'),
        screen('Moonshadow Tower','进入塔并读终态。','教程胜利，无可交易 Moonlit Seal。'),
      ],'固定种子与 Testnet 证据分开。','失败或退出只结束本次练习。','需要原客户端的结果实拍。'),
      path('02','Testnet 确认、放弃与恢复',{lifecycle:'待签、已抽待结、胜利、撤退或失败',version:'精确 Testnet 部署和规则',result:'以原 RunReceipt/Outcome 核实'},[
        screen('签前审查','显示押金、胜利奖励、撤退与失败策略。','README 的 0.0001 SUI 押金和 0.001 SUI 奖励仅在规则匹配时引用。'),
        screen('原 draw 结算','Tx A 固定动作与 roll，Tx B 处理同一 roll。','拒签后仍待结，不能重抽。'),
        screen('读结果','原 Receipt 核奖励、损失、Injury 与 GameItem。','Markdown 只作记录。'),
      ],'无经验证 Testnet IDs 不提供真实操作。','刷新按网络、包、钱包、Soul 和 Run 查待结。','需真实发布与原摘要。'),
    ],
  }),
  role({
    id:'X14',title:'Habitat 活动参与者',group:'生态应用',asset:'活动资格与个人进度',level:'design',
    goal:'以合格角色加入同一活动，读回个人进度与退出状态。',
    entry:{reference:'Habitat 活动列表 → 场景详情 → 资格审核（设计）'},sources:[habitat,'全局角色树 X14'],
    state:{...externalState,actor:'当前合格 Soul 的操作者',ownership:'活动进度/Incarnation 与根 Soul 分开',
      lifecycle:'待加入 → 参与中 → 结束/退出',eligibility:'按版本化活动与允许动作检查',usage:'活动进度与 Life Credits 不作提现'},
    paths:[
      path('01','加入并体验允许动作',{},[
        screen('活动详情','核对组织者提供的活动 ID、规则和使用范围。','仅合格 Soul 进入设计路径。'),
        screen('参与结果','按允许动作记录进度与退出。','进度与根 Soul 分开。'),
      ],'真实加入、收费和跨应用接续尚无已验实现。','需 X10 的真实活动与界面。','验同活动、同角色、同规则。'),
      path('02','不合格或活动结束',{lifecycle:'活动终止、资格失效或错 Soul',result:'只读历史或返回列表'},[
        screen('资格门禁','核当前对象和规则，读拒绝原因。','不能继续动作。'),
        screen('退出或重读','从原活动查历史进度。','不自动改用他人的 Soul。'),
      ],'奖励退款、自动恢复及可变现积分待核。','等待资格及历史策略。','明确可读状态。'),
    ],
  }),
  role({
    id:'X15',title:'外部引擎结果验证者',group:'生态应用',asset:'Receipt、Outcome 与证明',level:'candidate',
    goal:'验证冻结规则下的原结果，区分接纳、拒绝和资料不足。',
    entry:{reference:'引擎 SDK 精确对象读、事件和输入证明'},sources:[engine,stellar],
    state:{...externalState,actor:'独立公开验证者',ownership:'规则发布权与结果验证分开',
      lifecycle:'最终、待查或不可验证',eligibility:'有效 Receipt/Outcome、规则版本与必需输入',
      usage:'精确 replay 需要输入或原像',authority:'仅只读验证'},
    paths:[
      path('01','校验可证结果',{},[
        screen('打开原回执','按网络、包、Run、Receipt 与 SceneVersion 读对象。','标注原 Soul、持有期与结算。'),
        screen('逐项校验','核事件、承诺、终态、支付及规则绑定。','记录接受理由和证据指纹。'),
      ],'验证不会授予发布或 Soul 控制。','补原交易输入、规则或承诺原像再重放。','结果、规则、原 Soul 与状态一致。'),
      path('02','错版本或证据不足',{version:'包、规则、Run 或代际不匹配',result:'拒绝或标待证'},[
        screen('对照异常','区分证据缺失、来源冲突与可读历史。','不显示已验结果。'),
        screen('回查','重读原对象与验证输入。','足够才接受，旧结果不覆盖当前资格。'),
      ],'没有原回执的 Rehearsal 无法按链上结果接受。','等待确切包与可公开证明。','区分历史可读和当前有效。'),
    ],
  }),
]
