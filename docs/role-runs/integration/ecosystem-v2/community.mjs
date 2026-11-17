import { path, role, screen } from './schema.mjs'

const channel = '拆包候选 soul_channel/sources/agreement.move'
const community = '拆包候选 soulidity_community/sources/'
const original = '原 Web baseline/so-exact/web/'
const discovery = { route: '/so/community', label: 'H5 Community 导览，仅入口' }
const communityState = {
  actor: '当前签名钱包；写操作先核原 Profile 或注册资格',
  ownership: '钱包档案与 Soul 持有独立',
  lifecycle: '原社区对象及其当前索引状态',
  eligibility: '读公开内容无需购买；写入费、gas 或存储以原审核为准',
  usage: '读回当前记录，区分浏览器草稿和已提交结果',
  version: '精确 Community、Profile 与 Social/Vote registry 谱系',
  authority: '权限限当前档案、边或帖子；无 Soul 内容授权',
  result: '按原对象及交易摘要回查',
}

export const communityRoles = [
  role({
    id:'Q08', title:'渠道实例管理者', group:'渠道', asset:'Channel Instance', level:'candidate',
    goal:'在独立渠道管理实例、发约与交接，并核对同一实例的已结收入。',
    entry:{ reference:'Channel 控制台 · 候选 Move 已有入口，站内管理路由待接' },
    sources:[channel + ' · admin / offer / set_paused / handover / withdraw'],
    state:{
      actor:'当前 Instance owner，持对应实例 AdminCap', ownership:'渠道 Instance 与 AdminCap，来源控制权独立',
      lifecycle:'活动或暂停的同一 Instance', eligibility:'管理权匹配，收入提取受可用余额限制',
      usage:'实例暂停阻止新约与新授权', version:'Instance revision、实例 generation、精确 Adapter 类型',
      authority:'管理实例、发约、交接或提取；来源方另签', result:'实例、协议与同一币种收入分别读回',
    },
    paths:[
      path('01','活动实例发约',{},[
        screen('实例与管理权','核对 Instance ID、当前 owner、AdminCap 及动作选择。','只有匹配实例且 sender 为 owner 才可准备发约。'),
        screen('协议条款','选择 Issuance 或 Market，审来源、有效 epoch、数量、币种、报价、佣金和受益人。','产生 OFFERED 协议，提交记录绑定条款承诺，待 Q09 接受。'),
      ],'非 owner、错 AdminCap、暂停、零额度或无效区间无法发约。','取消时保持草稿。未知则查原发约摘要及已生成的 Agreement ID，恢复旧操作。','创建协议未产生结算；同一来源、控制对象和动作交给 Q09。'),
      path('02','暂停后的已结收入退出',{lifecycle:'实例暂停或协议已终止', usage:'禁止新授权，已结收入仍可退出'},[
        screen('实例暂停','切换暂停后读回同一 Instance。','协议生命周期与 Instance 暂停是两条状态。'),
        screen('已结收入','按当前币种和可用余额发起提取。','提取减少实例余额，历史结算记录仍保留。'),
      ],'暂停期间不提供发约或新授权。错误控制者不能提取。','提取未知先查原摘要，按余额和回执重新读取，避免重复提取。','暂停和收入提取显示为不同操作。'),
      path('03','实例控制交接',{ownership:'AdminCap 发给接任者',version:'实例 generation +1'},[
        screen('交接审核','核对接任钱包、同一 Instance 和受影响的旧协议。','确认后 owner 与 AdminCap 同步改变，旧 generation 的协议不能在新实例授权。'),
        screen('接任者读回','切新钱包检查实例与 Cap，再切原钱包验证门禁。','历史收入与新业务授权分开核对。'),
      ],'不可交接给原 owner。渠道交接不转移来源或替旧协议重签。','结果未知时查询原交接，检查 owner、Cap 和 generation，再决定续办。','同一 Instance，接任者能管理，原持有人受限。'),
    ],
  }),
  role({
    id:'Q09',title:'渠道来源授权方',group:'渠道',asset:'Channel Agreement',level:'candidate',
    goal:'用正确来源和条款接受协议，区分双方暂停与终态撤销。',
    entry:{reference:'渠道协议 → 原条款和来源控制检查'},sources:[channel + ' · accept / suspend / resume / revoke / expire'],
    state:{
      actor:'来源 principal 或协议另一方；接受须 principal', ownership:'来源、控制对象及其代际独立于渠道实例',
      lifecycle:'OFFERED → ACCEPTED 或终止', eligibility:'校验 source/version/generation、adapter 和有效 epoch',
      usage:'协议未被暂停且当前 generation 可用', version:'条款承诺、协议 revision/generation、实例 generation',
      authority:'Issuance 和 Market 分别授权，按有效动作和额度', result:'原协议对象读回，历史与未来资格分开',
    },
    paths:[
      path('01','来源接受精确条款',{},[
        screen('协议审核','用来源钱包比对 Q08 的 Agreement、来源 ID、控制对象、有效期限、范围及分成。','待签精确条款承诺和预期 generation。'),
        screen('生效读回','批准并重开原协议。','状态 ACCEPTED；未到 starts_epoch 时新授权仍受限。'),
      ],'错 principal、版本或 generation，过期、暂停以及条款承诺不一致均不能接受。','取消不变更协议。签后未知先核原请求及当前状态，过期不重签旧条款。','同一 Agreement 与精确来源均一致；签约本身没有交付。'),
      path('02','双方暂停与恢复',{lifecycle:'ACCEPTED ↔ SUSPENDED',usage:'按各方暂停原因阻断新使用'},[
        screen('暂停原因','由一方暂停，再用另一方查看各自控制的原因。','原因按方分别记录。'),
        screen('清除自身暂停','用对应钱包恢复自己的原因。','只有最后一个原因清除且未过期才回 ACCEPTED。'),
      ],'任一方不能清除对方原因；重复暂停/恢复、陈旧 generation 与过期要区分。','刷新读回原因与 generation，按当前钱包从原协议继续。','两方都恢复才可授权，未删除历史。'),
      path('03','撤销、到期与历史',{lifecycle:'REVOKED 或 EXPIRED',usage:'新交易阻断，历史结算保留'},[
        screen('终态动作','当事方撤销，或到期后按原操作读回/标记到期。','未来授权失效，历史结算仍可查。'),
        screen('查看旧使用','展开原确认记录，再核对当前能否为同一来源发新约。','历史权益和新报价分开。'),
      ],'终态不可恢复。已用资格是否仍可使用，须按下游资产策略验证。','需新约时从 Q08 建立新 ID，不重签旧协议。','撤销不自动退款或清除已成交对象。'),
    ],
  }),
  role({
    id:'Q10',title:'经渠道发现或交易的用户',group:'渠道',asset:'渠道报价与交付',level:'candidate',
    goal:'区分直达与渠道路径，在精确订单核对费用、交付和失效后的可用操作。',
    entry:{reference:'渠道发现 → 来源商品或发行预览；H5 仅有直接 Market',route:'/so/market',label:'H5 直接市场对照'},
    sources:[channel + ' · active / authorize / complete', '生态白皮书 08 · Channel'],
    state:{
      actor:'买家或发行接收人；渠道 agent 在其协议范围结算', ownership:'交易目标、受益人与渠道收入分开',
      lifecycle:'发布对象的当前报价', eligibility:'按 Coin 类型、真实总价、数量、佣金和余额核价',
      usage:'有效渠道、未用 intent、额度可用；下游还须完成真实义务', version:'渠道协议 generation + 来源版本和代际',
      authority:'明确选择渠道、审核并按当前有效协议交割', result:'同一意图与同一交付对象可核对',
    },
    paths:[
      path('01','直达与渠道报价',{},[
        screen('发现入口','分别从直接市场和渠道查看同一对象。','对象来源一致；渠道身份及费用只在对应路径计算。'),
        screen('审核','核对 Coin、总价、分佣、净额和交付目标。','真实 payment 恰等于总额，按确认交易记录分账。'),
        screen('交付','按原摘要查对象、渠道协议和结算。','只有下游业务完成与结算一起通过才标记成功。'),
      ],'不要把报价卡当付款。不同 Action 的协议不能混用。','拒签返回原商品。未知查询原 intent 和交付，不用新 intent 重复付款。','同一对象和协议，渠道收费与直接路径可分辨。'),
      path('02','渠道失效与历史读回',{lifecycle:'暂停、撤销、超期、代际过期或额度不足',usage:'新渠道动作阻断'},[
        screen('旧渠道报价','刷新原报价，显示具体失败项。','禁用旧签名路径。'),
        screen('可选下一步','查看历史结算；若直达当前可用，打开同一对象的独立报价。','新意图与旧摘要分别记录。'),
      ],'暂停、额度、过期、版本错配同用门禁区，恢复方式不同。','保留旧回执和已交付资产，单独验证下游资格。','旧报价不付款，未把历史有效消费说成失效。'),
    ],
  }),
  role({
    id:'Q11',title:'社区钱包档案创建者',group:'社区',asset:'钱包档案',level:'candidate',
    goal:'用明确批准建档，让同一钱包可查公开资料。',
    entry:{...discovery,reference:'原 Web 社区公开档案入口；候选 create_profile'},sources:[community + 'profile.move · create_profile'],
    state:{...communityState,ownership:'新 Profile 分配给当前钱包',lifecycle:'尚未登记的当前钱包',eligibility:'未登记且 handle 合法、非保留且可用，明确同意公开字段'},
    paths:[
      path('01','建档并读回',{},[
        screen('公开字段审核','用钱包准备 handle 与公开元数据，核对字节引用。','连接钱包本身不会建档。'),
        screen('签名与发现','确认后按 owner 和 Profile ID 重开。','登记 revision 0，公开字段显示，无新增 Soul 权利。'),
      ],'已登记钱包应进入 Q15；重复 handle、保留词、错误元数据或错钱包不创建。','上传成功但签名未确认时保留该阶段记录，查询原摘要再重试。','按 owner 发现同一 Profile ID，而非仅看到本地草稿。'),
      path('02','已存在或暂不可证',{lifecycle:'已登记、handle 被占或读回暂不可证',result:'待查原登记或重新校验'},[
        screen('登记状态','查注册表及 handle 冲突。','已登记打开原档案；冲突允许改 handle。'),
        screen('恢复','索引慢时用已确认的对象或摘要读回。','未证状态保留待查，不重复建档。'),
      ],'错注册表的同名或同地址记录不能替代当前谱系。','网络恢复后继续查询原对象。','错误、已存在和结果未知有不同下一步。'),
    ],
  }),
  role({
    id:'Q12',title:'社区公开资料读者',group:'社区',asset:'公开档案与关系',level:'candidate',
    goal:'阅读可验证公开字段、关注边与关联作品。',
    entry:{...discovery,reference:'原 Web /community/u/[spaceId] 与公开 Post 详情'},sources:[original+'app/community/u/[spaceId]/page.tsx',community+'profile.move / social.move'],
    state:{...communityState,actor:'公开访客或其他钱包',ownership:'目标公开 Profile 属他人',authority:'公开读与私有内容、写入分开'},
    paths:[
      path('01','公开档案和公开作品',{},[
        screen('公开档案','以公开 Profile ID 或 handle 发现，读当前展示。','验证注册表与公开元数据，显示公开关系和作品。'),
        screen('访问原公开作品','打开来源对象，按同一对象 ID 核对。','该作品可能有独立授权，档案读权不扩张。'),
      ],'匿名不能从公开关系写 follow，不能读私人收藏和受保护正文。','刷新失败时保留当前查询目标并重试，不把不可用当作不存在。','冷重开可用；错 ID 和缺字段明确区分。'),
      path('02','不可用与已换显示名',{lifecycle:'公开元数据不可验证或 handle 已改',result:'待证或按稳定 Profile ID 继续'},[
        screen('来源异常','校验字节摘要和 handle 当前映射。','无法验证的字段标注不可用，不展示旧主体的私人数据。'),
        screen('按 ID 重开','从索引/原链接追同一 Profile。','可以展示已验证的公开信息。'),
      ],'禁止跨注册表补同名人物。','重读当前版本，旧 handle 仅作历史索引。','公开读与空白/被拒绝区别。'),
    ],
  }),
  role({
    id:'Q13',title:'社区发帖者',group:'社区',asset:'公开 Post',level:'candidate',
    goal:'审查公开引用并发布同一原帖。',
    entry:{...discovery,reference:'原 Community Feed → New post → CreatePostModal'},sources:[original+'components/community/create-post-modal.tsx',community+'community_posts.move · create_post'],
    state:{...communityState,lifecycle:'本地草稿 → 已发布 Post',eligibility:'已注册匹配档案，帖子类型、频道和公开文档有效'},
    paths:[
      path('01','公开帖或提问',{},[
        screen('填写帖子','选支持的频道和类型，填标题、正文和标签，审查公开引用。','仅准备公开文档引用，草稿仍由当前档案持有。'),
        screen('发布审核','核档案、引用及费用后批准。','回执返回 Post ID；重新打开原帖可读。'),
      ],'错档案或不支持的类型、频道、文档拒绝；受保护 Soul 内容不能借公开帖泄露。','存储和发布分开记。签后未知查原发布；保留当前草稿与对象。','Post ID、作者和公开字节对应，提问后续可接 Q20。'),
      path('02','已签待查或安全退出',{lifecycle:'暂不可证的发布结果',result:'查询原操作后进入详情或恢复原草稿'},[
        screen('待发布操作','读取准备时钱包和草稿标识。','结果待查时不给重复发布捷径。'),
        screen('回读','用原摘要核对 Post ID 和同一作者。','确认后进入原帖；取消保留草稿。'),
      ],'切错钱包不显示私有草稿与待签信息。','从原钱包重开 Pending publication；区分上链确认与索引延迟。','确认后只有一条原帖。'),
    ],
  }),
  role({
    id:'Q14',title:'社区内容运营者',group:'社区',asset:'内容治理',level:'design',
    goal:'核对可以受理的对象和范围，再记录展示处置或明确拒绝。',
    entry:{...discovery,reference:'原 Post 详情的 Report post；链上帖私有举报当前显示不可用'},sources:[original+'app/community/posts/[id]/page.tsx · Report post', '角色台账 Q14 · 运营权限待定'],
    state:{...communityState,actor:'经验证的运营主体，具体授权待定',ownership:'帖子及 Soul 仍由原主体控制',eligibility:'需可治理对象和明确政策',authority:'仅影响所管展示范围，权限待核'},
    paths:[
      path('01','链上帖举报不可用',{lifecycle:'原链上 Post',result:'明确退出，不产生举报回执'},[
        screen('举报入口','连接非帖主钱包，在原帖打开 Report post。','原 Web 提示链上帖尚不支持私有举报。'),
        screen('安全关闭','点 Close report，保留原 Post ID。','无举报提交，不把私人资料贴到公开评论。'),
      ],'旧私有 SQL 举报不能处理链上对象 ID。','等独立的链上举报受理方案；现阶段保持无回执。','错误提示具体，未模拟已受理。'),
      path('02','运营处置的设计分支',{lifecycle:'仅在受理渠道和治理对象确定后可测',result:'待政策、权限和可审计回执'},[
        screen('校验范围','核对 Post ID、治理范围、原举报及操作员权限。','缺任一证据时停止。'),
        screen('处置与退出','对照将来批准的处置、复核或申诉路径。','展示状态和原帖/资产所有权分离。'),
      ],'无已验证运营能力，不能给模拟的真实治理按钮或用户处分。','需要政策版本、原权限证据和恢复/申诉规则。','未验证前维持设计状态。'),
    ],
  }),
  role({
    id:'Q15',title:'社区钱包档案编辑者',group:'社区',asset:'钱包档案',level:'candidate',
    goal:'在原 Profile 上更新可公开字段并读回新 revision。',
    entry:{...discovery,reference:'原档案控制入口 → 编辑资料；候选 update_profile'},sources:[community+'profile.move · update_profile'],
    state:{...communityState,ownership:'原 WalletProfileV1 由当前 sender 持有',lifecycle:'原档案 rev N → N+1',version:'expected_revision 与注册表 owner 映射均匹配'},
    paths:[
      path('01','更新元数据或可用 handle',{},[
        screen('当前档案','从同一 Profile ID 打开编辑，核对当前 revision 和公开字段。','编辑草稿不会改变公开页。'),
        screen('确认并读回','审核变更与公开字节后提交，按 ID 和新 handle 刷新。','同一 Profile；旧 handle 映射释放，新映射生效。'),
      ],'错 owner、错注册表或 handle 冲突不能写；不会改 Soul 或关注记录。','取消回当前档案，未知查原摘要和当前 revision。','同一 ID，新修订和读面一致。'),
      path('02','旧修订及并发',{lifecycle:'已被另一次合法编辑更新',version:'expected_revision 过期'},[
        screen('审查冲突','打开旧表单，发现当前 revision 与草稿不符。','停止旧确认，不覆盖新公开资料。'),
        screen('重新编辑','读取当前档案后明确合并期望字段。','以新 revision 创建新审核。'),
      ],'更新失败不能显示旧草稿已生效。','保留原请求审计，重新评审差异。','新内容与旧失败记录都可分辨。'),
    ],
  }),
  role({
    id:'Q16',title:'社区关注或取消关注者',group:'社区',asset:'Follow edge',level:'candidate',
    goal:'从原档案维护当前钱包自己的关注关系。',
    entry:{...discovery,reference:'原 /community/u/[spaceId] → FollowButton'},sources:[original+'components/community/follow-button.tsx',community+'social.move · set_follow'],
    state:{...communityState,ownership:'当前档案与目标档案之间的一条边',lifecycle:'未关注 ↔ 已关注',version:'同 registry 的两个 Profile 与 edge revision'},
    paths:[
      path('01','关注与取消',{},[
        screen('原档案','核对当前钱包档案、目标 ID 与当前 Follow 状态。','无状态变更。'),
        screen('切换关注','用 Follow 或 Unfollow 操作，再在两端读回。','仅当前边改变，两侧计数与方向一致。'),
      ],'自关注、错档案和目标未登记阻断。私有书签不随关注开放。','刷新读取同一边，重复同目标状态不应额外增加计数。','关注与取消各自读回，现有边不重复。'),
      path('02','并发切换或未知',{version:'edge revision 过期',result:'重新查询同一边'},[
        screen('旧关注状态','在另一会话已切换后重开旧操作。','旧 revision 提示刷新，不写旧方向。'),
        screen('读取当前边','查询原提交或按目标 Profile 刷新。','按当前方向决定是否继续。'),
      ],'不能拿其他钱包的边作为本人关注。','网络失败保留 Profile 对，避免盲目重复。','两个身份的 edge 隔离。'),
    ],
  }),
  role({
    id:'Q17',title:'私人收藏或书签持有人',group:'社区',asset:'钱包私人书签',level:'h5',
    goal:'在同一钱包保存公开对象、冷重开并确认私有隔离。',
    entry:{route:'/so/soul/SOUL-WAYFINDER',label:'H5 Wayfinder → Bookmark',reference:'My Souls → Bookmarks'},
    sources:['H5 src/trade.jsx · BookmarkButton', 'H5 src/soulidity.jsx · Bookmarks', community+'profile.move · commit_bookmarks'],
    state:{...communityState,lifecycle:'未保存 ↔ 已保存',ownership:'当前钱包的收藏，标的 Soul 仍属原 owner',
      eligibility:'H5 更新审核 0.01 demo USDC；原 Seal/Walrus 方案单独核对',
      version:'H5 浏览器账本；原候选为 Profile registry、bookmarks revision 与 Seal ID',
      usage:'解锁前不显示当前钱包私有列表'},
    paths:[
      path('01','保存、解锁、刷新与移除',{},[
        screen('公开资产详情','在 Wayfinder 点 Bookmark，核对对象及 H5 模拟费用，再确认。','原资产所有权、公开与私有正文权限不变。',{route:'/so/soul/SOUL-WAYFINDER'}),
        screen('书签列表','到 My Souls → Bookmarks 点 Unlock private bookmarks；刷新后重新解锁。','同一钱包读回同一资产。',{route:'/so/mine/bookmarks'}),
        screen('原资产移除','经书签打开原对象，点 Bookmarked 后确认移除。','只更新本钱包收藏。',{route:'/so/mine/bookmarks'}),
      ],'只有书签不获得私有正文。错钱包、断开或未解锁不显示列表。','签后未知从本钱包 Saved requests 查询原编号。刷新时仍需解锁。','可保存和移除同一资产；切换钱包隔离。'),
      path('02','原 Seal 引用的候选恢复',{lifecycle:'旧快照、冲突或签后未知',version:'原 Profile registry 与对应 Seal ID',result:'原书签事务读回'},[
        screen('原书签控制','核对 owner、索引 revision、加密引用与请求摘要。','只在可验证权限内读取。'),
        screen('恢复旧操作','从同一钱包和 registry 查询原提交。','候选独立验证，H5 的模拟更新不能充当 Seal 恢复证据。'),
      ],'错 Seal ID、并发旧 revision 或冲突请求拒绝。','按原回执读回后才重新审阅。','当前 H5 与原候选证据隔离。'),
    ],
  }),
  role({
    id:'Q18',title:'社区回复或评论者',group:'社区',asset:'Post 与 Comment',level:'candidate',
    goal:'以适用档案对同一 Post 发出公开评论并核对归属。',
    entry:{...discovery,reference:'原 /community/posts/[id] → 评论区'},sources:[original+'app/community/posts/[id]/page.tsx',community+'community_posts.move · create_comment'],
    state:{...communityState,ownership:'Comment 自己的作者与目标 Post 作者独立',lifecycle:'草稿 → 归档到原 Post 的 Comment',version:'registry、profile registry、原 Post ID'},
    paths:[
      path('01','评论与读回',{},[
        screen('原帖与评论','查看同一 Post，验证当前档案，填写可公开正文。','草稿有明确原帖和当前钱包。'),
        screen('审核与确认','核对原帖 ID、公开引用、费用后批准。','读回 Comment ID、作者、原 Post ID 和该帖计数。'),
      ],'候选记录以 Post 为父对象，未证嵌套线程。错注册表或无登记不可提交。','取消保留该帖草稿，未知先查原摘要和原 Post 评论列表。','原 Post 和 Comment ID 一致，计数仅变一次。'),
      path('02','错帖、错钱包或不可用',{lifecycle:'无法确认目标 Post',result:'停在当前草稿和具体门禁'},[
        screen('评论前置校验','更换 Post 或钱包后刷新审核。','旧草稿不会自动发到新目标。'),
        screen('返回原帖','验证原 Post 仍可用后继续；不可用则保持只读。','不虚构评论回执。'),
      ],'没有有效 Post 时不能写评论。','读回原目标或查询原交易，避免重新发送。','错对象和权限错误分别显示。'),
    ],
  }),
  role({
    id:'Q19',title:'社区投票者',group:'社区',asset:'Vote edge',level:'candidate',
    goal:'在同一 Post 上投票、换方向或清空并读回本人边与计数。',
    entry:{...discovery,reference:'原 Post → Vote controls'},sources:[original+'components/community/vote-controls.tsx',community+'community_votes.move · set_vote'],
    state:{...communityState,ownership:'每 Profile × Post 唯一投票边',lifecycle:'未投／赞成／反对',version:'vote revision 及精确 Post registry'},
    paths:[
      path('01','初投、改票和取消',{},[
        screen('当前票与公开计数','读 Post、本人投票边和当前 aggregate。','匿名只读，合格档案可选方向。'),
        screen('更新方向','提交赞成、反对或清空后读回。','从旧方向减一，给新方向加一；重复同状态无新增票。'),
      ],'错注册表、错档案、无效状态或 stale revision 阻断。原候选允许本人投自己的帖。','重新读取本人边和计数，再判断是否要重试。','票边与计数对应，投票不编辑原帖正文和时间。'),
      path('02','旧方向与结果不明',{version:'过期的 vote revision',result:'查询原动作后使用当前方向'},[
        screen('换端后旧票','保留旧 revision 并核对当前状态。','陈旧变更不覆盖另一端已更新的票。'),
        screen('读回原边','按同一 Profile + Post 查询。','只在需要时重新审核新方向。'),
      ],'不可借浏览器另开会话重复计数。','恢复原交易，原边未动才可按现版本继续。','拒绝时计数不变。'),
    ],
  }),
  role({
    id:'Q20',title:'采纳回答的帖主',group:'社区',asset:'Question 与采纳',level:'candidate',
    goal:'在自己的提问内采纳或改选有效回答。',
    entry:{...discovery,reference:'原 Question → 回答列表 → 采纳'},sources:[community+'community_posts.move · accept_answer',original+'lib/community/accept-preflight.ts'],
    state:{...communityState,actor:'该 Question 的原作者与当前匹配档案',ownership:'Post 作者与 Comment 作者分别保留',
      lifecycle:'未采纳 → 已采纳或改选',version:'同 Question 的 acceptance_revision 与 Comment 父 ID'},
    paths:[
      path('01','采纳或改选原帖回答',{},[
        screen('提问和回答列表','用帖主钱包，选择该提问下真实存在的 Comment。','审核对象是该 Question 和 Comment 两个 ID。'),
        screen('提交与重新打开','确认后重新读原帖。','采纳 ID 与 revision 更新；重复采纳同一回答不增加 revision。'),
      ],'普通帖子、非作者、别帖回答或旧 revision 拒绝。候选仅证采纳/改选。','拒签返回答案列表，未知查询原采纳摘要和当前 ID。','换答案显示新 ID，原评论与作者不变。'),
      path('02','错帖或陈旧采纳',{lifecycle:'已被另一端改选，或回答属于其他 Post',result:'保持当前采纳'},[
        screen('确认前刷新','检查原帖类型、作者、父帖与 revision。','禁用错误目标。'),
        screen('回到当前答案','只在原 Question 中重审可选答案。','保留当前状态和审计记录。'),
      ],'不能代采纳或通过 UI 自造取消采纳能力。','如需清除采纳先确认规格及实现。','拒绝没有改动当前答案或计数。'),
    ],
  }),
]
