const buyer09 = 'Market Buyer'
const seller09 = 'OC Owner'
const reader09 = 'NFT Holder'
const maker09 = 'Maker Creator'
const star09 = 'SOUL-DEMO-TINY'
const h509 = '历史 H5 规则 · 原型画面（05c0cea）'
const native09 = '原生候选 · 设计待验'
const starArt09 = 'oc-look-a.png'
const wayArt09 = 'oc-wayfinder.png'

// Each screen contains its wallet, action context, readback, and explicit destinations.
const cases = [
  { id:'M03.08', name:'付费 Pack 与衣柜随 Soul 交割', scope:'新 Pack 规则 · 更新原型', art:starArt09, steps:[
    ['Owned → Manage → Wardrobe',seller09,'为已有兼容 Soul 购买付费 Pack。把准备交付的装备实际转入该 Soul，可穿戴，也可留在衣柜收纳。',[['Soul',star09],['Pack','PACK-ARCHIVE · 绑定此 Soul'],['当前穿戴','随交割保留']], [['准备挂牌',2],['先取回一件要留的装备','M03.09/1']]],
    ['Owned → Sell',seller09,'核对买家将看到的同一交付清单。确认后锁定衣柜现状。',[['永久衣柜','MAKER-TINY · V1'],['付费 Pack','列 Pack 和 Pass'],['装备','列实例 ID、槽位、收纳、穿戴或永久绑定']], [['切换买家查看报价',3],['取消回到衣柜',1]]],
    ['Market → Review purchase',buyer09,'核价并复核与卖家一致的交付清单，准备钱包请求。签后结果未知时查询原请求。',[['交付',star09],['报价','同一份挂牌快照'],['收件','Market Buyer']], [['Approve and continue','S10.06/1'],['报价已变','M03.09/2']]],
  ] },
  { id:'M03.09', name:'撤单取回后，买家复核新清单', scope:'新 Pack 规则 · 更新原型', art:starArt09, steps:[
    ['Manage listing → Delist',seller09,'撤单解锁，原穿戴仍在。通过 Wardrobe 的 Return to wallet 取回想保留的一件，重新挂牌。',[['已取回','在原钱包保留'],['仍在收纳','随 Soul 交付']], [['以新清单挂牌','M03.08/2'],['查看买家待审核请求',2]]],
    ['旧审核 · Review updated quote',buyer09,'挂牌和交付已变化，原请求无确认回执。打开同一 Soul，按新版报价和清单确认。',[['原请求','无付款、无交割']], [['打开最新报价','M03.08/3'],['回目录','cases']]],
  ] },
  { id:'S10.06', name:'同一 Soul 使用原 Pack', scope:'新 Pack 规则 · 更新原型', art:starArt09, steps:[
    ['回执 → My Souls → Owned',buyer09,'从购买回执到 Owned 的同一 Soul。Manage 内打开衣柜并查收。',[['Soul',star09],['Owned 按钮','Manage · Sell'],['交付依据','原成交请求和交付清单']], [['Manage → Open Wardrobe',2],['旧钱包复核',3]]],
    ['衣柜 · 已购 Pack 与装备',buyer09,'查看原穿戴、已转入衣柜的收纳实例和原 Paid Pack。选择 Pack 样式并应用，刷新后读回。',[['Pack','原 Pass · 无须再次购买'],['实例','按同一 Soul 和槽位查找']], [['历史撤销装备','S10.07/1'],['切回卖家检查',3]]],
    ['卖家 My Souls → Components / Activity',seller09,'检查从衣柜取回的 Item 和记在原付款钱包的回执。旧 Manage 写入需切换到当前持有人。',[['原钱包','取回的实例、原付款回执及原挂牌'],['已出售','原 Soul、其衣柜装备和付费 Pack']], [['返回买家持仓',1],['回目录','cases']]],
  ] },
  { id:'S10.07', name:'历史撤销装备随原穿戴，卸下后禁再装', scope:'新 Pack 规则 · 更新原型', art:starArt09, steps:[
    ['交割后衣柜 · 同一历史穿戴',buyer09,'看同一个 Item 仍实际穿在原槽位。打开卸下确认，提前说明当前准入不允许再次装备。',[['Gear','历史撤销实例仍在原槽'],['卸下','移到 Soul 衣柜收纳']], [['确认卸下',2],['保留当前穿戴','S10.06/2']]],
    ['收纳 · 再装门禁',buyer09,'刷新后 Item 仍在同一衣柜中。复核 Select Style 被撤销门禁拦截，再从同一 Soul 使用 Pack。',[['新装','按当前准入重新校验'],['库存','同一 Item 仍在衣柜，没有复制']], [['使用原 Pack','S10.06/2'],['检查原交付','M03.08/3']]],
  ] },
  { id:'M03.01', name:'仅买 Soul · 未开启衣柜', scope:h509, art:wayArt09, steps:[
    ['Market · Buy Soul', buyer09, '确认卖家、原对象、付款额与本体交付。衣柜未配置的 Soul 在交割后可由新持有人设置。', [['交付','同一 Soul、封面及已存在内容'],['钱包物件','独立 Item、Pass 读取各自的持有记录']], [['Review purchase',2],['返回市场','cases']]],
    ['审核付款', buyer09, '确认原请求并核对回执中的对象，或取消审核。', [['交付到','Market Buyer · My Souls → Owned']], [['Approve and continue',3],['Cancel review','M18.02/1']]],
    ['Owned · Manage', buyer09, '从同一对象的 Manage 进入 Set up wardrobe。开启前可取消，确认后继续使用同一 Soul。', [['Owned 卡','Manage · Sell'],['衣柜','未开启']], [['Set up wardrobe','M03.03/1'],['核对原回执','M18.01/1']]],
  ] },
  { id:'M03.02', name:'付费 Pack 已装 · 仅售 Soul', scope:h509, art:starArt09, steps:[
    ['Owned · Sell', seller09, '先核对 Pack Access、已附加的定义与实际 Gear。Pack Pass 已付费 4.00，独立 Body 在同一卖家钱包。', [['Soul',star09],['挂牌卸下','Body · ITEM-BODY-B / Gear · PACK-ARCHIVE'],['成交后','Pack 附加、私有搭配与旧访问按持有期更新']], [['Continue to wallet review',2],['Cancel','cases']]],
    ['挂牌确认 · 衣柜只读', seller09, '确认挂牌后，原卖家仍持有 Soul，Body 和 Gear 为空。要继续装备，先从 Manage listing 撤单。', [['挂牌费','0.02 demo USDC'],['原 Pass','PASS-00102 仍在 OC Owner 钱包']], [['切 Market Buyer 查看报价',3],['Manage listing 撤单','M03.07/1']]],
    ['Review purchase · Soul only', buyer09, '核对卖家、价格与交付。绑定 V1 和永久衣柜随原 Soul 可用。独立物件与钱包历史仍归卖家。', [['应付','挂牌报价，以新鲜请求为准'],['交付',star09]], [['Approve and continue',4],['报价已变','M03.04/1']]],
    ['回执 → My Souls → Owned', buyer09, '核对原 Soul ID。打开 Manage 进入衣柜。卖家 Pass、Item 不出现在这个钱包，私有搭配可以从空库重新保存。', [['所属','Market Buyer'],['装备','Body / Gear 空槽；固定层可见']], [['Manage → Open Wardrobe','S10.01/1'],['切回卖家对账','M18.01/3']]],
  ] },
  { id:'M03.03', name:'自上传永久衣柜交接', scope:h509, art:wayArt09, steps:[
    ['设置永久衣柜', seller09, '从 Manage 进入设置，上传基底与对齐图层，指定可换槽。确认开启后，可更换槽位选择，永久开启状态保留。', [['原对象','自上传 Soul ID 与原封面'],['回执','Set up wardrobe · 两阶段']], [['Review wardrobe setup',2],['Cancel','cases']]],
    ['原 Soul 已装备', seller09, '应用 Amber dispatch 并刷新，核对槽位已保存。从 Owned 的 Sell 挂同一个 Soul。', [['衣柜','永久开启'],['挂牌交付','原对象、衣柜定义与固定部分']], [['List Soul → 切换买家',3],['管理原衣柜',1]]],
    ['签收并继续装备', buyer09, '买入同一 ID。由 Owned → Manage → Open Wardrobe 选择 Teal dispatch，确认装备并刷新。', [['原对象','Soul ID、OC ID、封面及定义保持'],['读回','Current · Teal dispatch']], [['检查原卖家权限','S10.02/1'],['回交易回执','M18.01/1']]],
  ] },
  { id:'M03.04', name:'改价或失效 · 重新报价', scope:h509, art:starArt09, steps:[
    ['原请求状态已变化', buyer09, '显示现价与原价。撤单或抢先成交时按当前挂牌和持有状态给出口。', [['原请求','此请求无确认回执'],['支付动作','报价更新前不提供签名入口']], [['Review updated quote',2],['查原请求','M06.03/1']]],
    ['重新检查同一 Soul', buyer09, '回到原对象，读取当前挂牌并复审分账。确认仍可购买时重新准备请求。', [['对象',star09],['条件','仍挂牌；当前钱包有资格、余额足够']], [['Buy Soul · 新报价','M03.02/3'],['返回市场','cases']]],
  ] },
  ...[
    ['M03.05','只买 Pass','Access held','Gear 保持原选择，Pack 无附加'],
    ['M03.06','已附加但未装备','Attached','Gear 保持原选择，Pack 定义仍附加至成交'],
  ].map(([id,name,status,impact]) => ({ id, name, scope:h509, art:starArt09, steps:[
    ['挂牌前检查 Pack',seller09,'先确认具体是哪种 Pack 状态，再准备挂牌。',[['Pack',status],['实际槽位',impact]], [['Review Soul listing',2],['实际已装分支','M03.02/1']]],
    ['交付范围与双方钱包',buyer09,'确认 Soul 本体报价并核同一 ID。买家从空槽重新选配，卖家钱包仍持有 Pass。',[['钱包','买家 Pack 入口显示需要独立资格'],['状态','成交后原附加清空']], [['买家继续使用','S10.01/1'],['卖家 Activity','M18.01/3']]],
  ] })),
  { id:'M03.07', name:'挂牌只读与撤单', scope:h509, art:starArt09, steps:[
    ['Manage listing',seller09,'挂牌期间，衣柜可查看，写入被拦截。核对当前挂牌后确认 Delist。',[['当前对象',star09],['权限','卖家仍持有 Soul']], [['Delist',2],['维持挂牌','M03.02/2']]],
    ['Owned · Manage',seller09,'撤单后可再次操作同一衣柜。检查空槽，并手动重新装备可用样式。',[['衣柜','永久开启'],['原卸装','撤单后再次选择']], [['Open Wardrobe',3],['再次 Sell','M03.02/1']]],
    ['选可用样式',seller09,'先检查当前资格。撤销的外部装备或不兼容版本仍受限制。',[['结果','保存新选择并刷新原 Soul']], [['撤销后回读','S10.05/1'],['返回 Owned',2]]],
  ] },
  { id:'S10.01', name:'签收后实际使用', scope:h509, art:starArt09, steps:[
    ['My Souls → Owned',buyer09,'从原回执或 Owned 查同一 Soul。卡外只有 Manage 与 Sell。',[['交付对象',star09],['Wardrobe','永久开启 · Maker V1']], [['Manage',2],['原回执','M18.01/1']]],
    ['同一 Soul · Open Wardrobe',buyer09,'选 Gear slot 和兼容的 Phantom Scope B，确认装备。消费如有发生，显示在当前装备确认中。',[['原封面','仍是交付时封面'],['旧 Pass / 独立 Item','在卖家钱包']], [['Equip selected',3],['查看 Maker 版本','S10.04/1']]],
    ['刷新读回新搭配',buyer09,'读到 Current · Phantom Scope B。可以在新持有期保存并重新应用自己的搭配。',[['当前主体',star09],['新装备','Phantom Scope B · V1']], [['核对旧权限','S10.02/1'],['回 My Souls',1]]],
  ] },
  { id:'S10.02', name:'旧主人或错钱包', scope:h509, art:starArt09, steps:[
    ['旧管理链接需要当前持有人',seller09,'同一公开详情可查看；装备、当前访问配置和挂牌动作按现任持有人校验。买家请求按准备钱包隔离。',[['旧钱包','原 Pack、独立 Item 和本钱包回执可查'],['当前所有者','Market Buyer']], [['切换到现任持有人','S10.01/1'],['打开卖家 Activity','M18.01/3']]],
  ] },
  { id:'S10.03', name:'旧内容授权、付费读取和新授权', scope:h509, art:starArt09, steps:[
    ['原授权在成交前可用',reader09,'旧 Character Grant 和独立付费 Memory 分 scope 验。保留购买请求编号和当时可见内容。',[['范围','Character 与 Memory 分开'],['历史','只在原支付钱包打开']], [['成交后以同钱包刷新',2],['查看本体交付','M03.02/3']]],
    ['查旧访问',reader09,'当前持有期已更新。检查原授权、原价格、私有读写及原付费回执。受保护内容按当前权限读回。',[['H5','旧 Grant 及旧价格清空；历史回执仍可查'],['原生规则','退款、续期、缓存副本按实际谱系确认']], [['切到当前持有人',3],['打开原回执',1]]],
    ['新持有人管理 Access',buyer09,'由 Manage → Access 按新持有期独立配置。选择地址、scope 和期限，另验被授权人能否完成指定操作。',[['权限','授权动作归当前持有人'],['已有合法副本','原本地副本无法由换手收回']], [['回新持仓','S10.01/1'],['查看旧主人入口','S10.02/1']]],
  ] },
  { id:'S10.04', name:'Maker 已发布 V2，旧 Soul 继续用 V1', scope:h509, art:starArt09, steps:[
    ['发布回执与原 Soul',maker09,'从发布回执打开对应 V2 Player。读回旧 Soul 的绑定释放版本仍是 V1。',[['Maker','MAKER-TINY'],['最新 / 旧 Soul','V2 / V1']], [['切到持有人 Manage',2],['查看撤销资格','S10.05/1']]],
    ['旧 Soul 的 Gear',buyer09,'从同一 Soul 的 Open Wardrobe 选择兼容 V1 样式并应用。刷新读回精确版本与槽位。',[['兼容','Maker Root、Release 和 Gear Part'],['新版本','仅走明确支持的迁移入口']], [['读回装备','S10.01/3'],['核对原版本',1]]],
  ] },
  { id:'S10.05', name:'撤销准入后的装备与退出', scope:h509, art:starArt09, steps:[
    ['发行回执 → 收件钱包',seller09,'05 发行独立 Item 到 OC Owner。07 从 Components 打开同一实例和兼容衣柜，验真实穿戴与刷新。',[['交接','Product ID、Item ID、Soul ID、固定 V1 / Gear']], [['实际装备后查看准入',2],['检查版本','S10.04/2']]],
    ['已装后撤销准入',seller09,'06 在原 Product 撤销准入，07 回同一 Soul 读取槽位、实例和修订。现有装备保持，卸下按钮可用。',[['状态','Revoked · 仍在原槽'],['所有者','OC Owner']], [['Unequip Gear',3],['出售本体前检查','M03.02/1']]],
    ['卸下后刷新',seller09,'实例回到原钱包。衣柜中从同一 Item 的 Select Style 读出撤销门禁；按同版、同槽排除版本原因。',[['实例','仍归 OC Owner'],['再次穿戴','当前准入已撤销，操作禁用']], [['回原钱包',1],['看 Soul 交割','M03.02/1']]],
  ] },
  { id:'S09.01', name:'受赠 · 直接地址收件', scope:native09, art:wayArt09, steps:[
    ['原转移回执',reader09,'从收件通知或 Activity 打开原回执。核网络、成功效果、购买金额不适用、原 Soul ID 与收件地址。',[['样例','仅在可核实的成功转移后继续'],['Gas','按原发起交易记录']], [['核对当前持有',2],['地址或网络不符','S09.03/1']]],
    ['Owned · 同一对象',reader09,'查当前持有地址与同一 ID。检查绑定和独立资产交付依据。打开 Manage 验接收者动作，再换旧主人复核。',[['管理条件','当前控制与实际授权'],['旧内容','按实际转移路径和当前权限读回']], [['检查当前控制','S09.02/1'],['按原 ID 查找','M06.01/1']]],
  ] },
  { id:'S09.02', name:'受保护交割 · Account / Kiosk', scope:native09, art:wayArt09, steps:[
    ['核对托管与授权',reader09,'从原转移或接管请求进入。识别对象路径、当前控制、托管、可用 Cap/Authority 与保护模块义务。',[['样例条件','明确的手段和有权钱包'],['未完成义务','暂不开放管理写入']], [['查交割结果',2],['读回待证','S09.03/1']]],
    ['接管后的同一 Soul',reader09,'保护模块完成确认且托管读回通过后，以同一 ID 打开 Manage。按能力继续使用，旧控制者仅查自己的历史。',[['Vault/授权','按实际合约路径校验代际'],['核对','原 ID 与控制链一致']], [['查原回执','M06.01/1'],['核对权限门禁','S09.03/1']]],
  ] },
  { id:'S09.03', name:'受赠或接管证据不足', scope:native09, steps:[
    ['待核实转入',reader09,'切换原目标网络和收件钱包，或重新查原交易。只有公开 ID 与未确认投影时保持只读。',[['管理','未开放'],['原始证据','交易效果、当前地址/托管与具体权限']], [['查原交易','M06.03/1'],['返回受赠回执','S09.01/1']]],
  ] },
  { id:'M06.01', name:'成交确认 · Owned 尚未索引', scope:native09, art:starArt09, steps:[
    ['已确认 · 资产发现同步中',buyer09,'从原成交回执核成功效果、当前钱包、对象 ID、交付路径。当前持有已证明时，可按原 ID 打开。',[['支付','原请求已成功'],['同步','等待持仓发现服务']], [['按原 ID 打开 Soul',2],['已转手','M06.02/1']]],
    ['当前可管理',buyer09,'同一对象详情复核当前控制。实际拥有当前操作权限时，使用现有衣柜或管理入口。',[['先查','receipt + 当前持有/托管'],['后查','列表投影刷新']], [['打开原持仓','S10.01/1'],['刷新查询',1]]],
  ] },
  { id:'M06.02', name:'原成交成功 · 当前已换手', scope:native09, steps:[
    ['原回执可查',buyer09,'历史成交可证明，当前对象随后转移。显示历史购入与当前控制两个结果。',[['历史','原买家保留原回执'],['当前','仅当前有权钱包可 Manage']], [['查看原成交','M18.01/1'],['查当前对象','M06.01/1']]],
  ] },
  { id:'M06.03', name:'单次查无或结果未知', scope:native09, steps:[
    ['检查原交易',buyer09,'以原 digest、网络和钱包重查。单次未找到不判支付失败。证明不足时保持等待。',[['回执','未知 / 待读回'],['恢复','原标识可复制并再次查询']], [['验证成功后查看','M06.01/1'],['验证失败后处理','M18.03/1']]],
  ] },
  { id:'M15.01', name:'原生整包逐项交割', scope:native09, art:starArt09, steps:[
    ['Market · Review bundle',buyer09,'冻结包型、报价币种、原 Soul、Manifest 哈希与修订。只列实际承诺同单交付的 Bound 实例。',[['Root','原 Soul'],['Bound','按真实 ID、类型与托管核对'],['Reference','可核引用，无实例交付承诺'],['Free / Pass','按钱包归属，除非有单独交付证明']], [['核完报价与锁后签名',2],['发现清单不一致','M15.02/1']]],
    ['原回执 · 逐项查收',buyer09,'核已交付 Root、嵌套对象和当前托管。显示逐项是否可用，独立库存以实际钱包对象为准。',[['交付证据','原成功交易、Manifest 与当前读回一致'],['费用','按真实 Coin、Quote 与交易结果核算']], [['Manage · 核承诺的可用操作','S09.02/2'],['读回待同步','M06.01/1']]],
  ] },
  { id:'M15.02', name:'整包清单、锁或政策不匹配', scope:native09, steps:[
    ['暂停购买审核',buyer09,'清单或修订发生变化，或当前币种、托管义务或来源资格无法证明。返回同一 listing 重查。',[['当前动作','签名入口禁用'],['恢复','检查真实清单和现价']], [['重新核对挂牌','M15.01/1'],['返回市场','cases']]],
  ] },
  { id:'M18.01', name:'订单、分账与双方可用结果', scope:h509, art:starArt09, steps:[
    ['原订单 · 核对总价',buyer09,'单独核对实付、各版税与费用以及同一 Soul 的交割。',[['明细','Seller / Soul creator / Maker / Collection / Protocol'],['交付对象','原订单中的 Soul ID']], [['View asset',2],['订单仍在审核','M18.02/1'],['读回不一致','M18.04/1']]],
    ['查看实际持仓与权限',buyer09,'由回执打开对象，再到 Owned 从 Manage 实际换装。独立资产与私有搭配按各自钱包和持有期核对。',[['操作','Manage → Open Wardrobe']], [['使用同一 Soul','S10.01/1'],['切换卖家对账',3]]],
    ['My Souls → Activity',seller09,'核原挂牌、独立物件、原历史与净收益。Collection 情境另验新 Right 钱包的特定分账和金额。',[['旧卖家','不再持有已售 Soul'],['版税实例','Wayfinder 12.00 × 5% = 0.60 demo USDC']], [['回原订单',1],['查看旧权限','S10.02/1']]],
  ] },
  { id:'M18.02', name:'取消或拒签', scope:h509, steps:[
    ['Wallet review 结束',buyer09,'取消审核和拒签都保留原对象与余额。检查原请求状态、0 回执及是否允许恢复。',[['签名','未确认'],['应付','尚未扣款']], [['Resume original request',2],['返回原详情','M03.02/3']]],
    ['重新检查原请求',buyer09,'读原报价和当前状态。请求仍有效才可批准；已失效先重新报价。',[['钱包','只允许准备钱包访问']], [['回当前有效报价','M03.02/3'],['报价已过期','M03.04/1']]],
  ] },
  { id:'M18.03', name:'确认失败或签后未知', scope:h509, steps:[
    ['Saved requests · 读原请求',buyer09,'确认失败显示原因与可行下一步；签后未知先查询同一标识。切错钱包时只提示连接准备钱包。',[['恢复','Unknown → Query original transaction'],['失败','仅在确认失败后按能力刷新报价或恢复']], [['Query original transaction',2],['检查确认失败','M03.04/1']]],
    ['原请求结果',buyer09,'查到成功就打开原回执。刷新和重查仍引用同一回执。未确认则回查询状态。',[['读回','原请求、回执和账本对账']], [['打开原回执','M18.01/1'],['仍未知',1]]],
  ] },
  { id:'M18.04', name:'回执与交付读回不一致', scope:native09, steps:[
    ['交付需核对',buyer09,'保留原订单、成交效果、报价、实际对象和托管。服务端读回与回执不一致时，入口保持只读，把原交易交给验收。',[['核对','支付与分账、对象、当前持有或托管'],['后续','仅恢复原单读回']], [['检查是否只是列表未同步','M06.01/1'],['查原交易','M06.03/1']]],
  ] },
]
