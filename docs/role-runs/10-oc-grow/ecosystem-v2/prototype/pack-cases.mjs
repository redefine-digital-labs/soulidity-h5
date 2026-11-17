// Screen fixtures for the 2026-11-17 product decision. Receipt IDs come from H5 replay.
const uploaded = { soul:'SOUL-00102', name:'Wayfinder · Field Journal', stateId:'STATE-00102', source:'MAKER-00104 · V1 · Private source' }
const starfarer = { soul:'SOUL-DEMO-TINY', name:'TINY Starfarer', artwork:'tiny-starfarer-static.png', stateId:'STATE-DEMO-TINY', source:'MAKER-TINY · V1', origin:'Animacraft' }
const owner = { ...starfarer, back:'S08.09/1' }
const buyer = { ...starfarer, actor:'buyer', epoch:1, back:'S08.09/11' }
const packName = 'Archive Expedition Pack'
const packId = 'PACK-ARCHIVE'
const body = ['ITEM-BODY-B','穿戴 · Body']
const gear = ['ITEM-GEAR-C','收纳 · Gear']
const spare = ['ITEM-00113','收纳 · Gear']
const revoked = ['ITEM-00105','穿戴 · Gear']
const pack = [packId,packName]
const worn = [['Body',body[0]],['Gear',packName]]
const finalDelivery = { pack, items:[body,gear], worn }
const firstDelivery = { ...finalDelivery, items:[body,gear,spare] }
const revokedDelivery = { items:[revoked], worn:[['Gear',revoked[0]]] }

export function packCases({action, route, step, read, review, fault, owned, work, wardrobe}) {
  const ledger = (title,detail,actions,state) => step('wardrobeLedger', title, detail, actions, state)
  const delivery = (title,detail,actions,state) => step('delivery', title, detail, actions, state)
  const newRule = '11-17 已定规则 · 目标稿'
  return [
    route('S08.08','上传回执到同一 Soul 的永久衣柜','owner',newRule,'OC Owner 完成自上传，并已获得原创建回执。','从 Owned 的 Manage 开启原 Soul 的衣柜，换装并刷新。','已确认存储时，从原请求继续装备状态阶段。Owned 暂缺时按原 ID 找回。','创建、永久开启、实际穿戴、保存各有明确结果。原封面、State、当前持有人和准确 Release 始终可对照。',[
      read('Create Soul · Success','记录回执中的确切 Soul ID。用同一个钱包回 My Souls。',[action('Open My Souls'),action('Owned 暂未显示','E03.02/2')],{...uploaded,rows:[['Soul ID',uploaded.soul],['原成图','Wayfinder 原封面'],['当前持有人','OC Owner']]}),
      owned('从原上传回执定位同一张卡片。',[action('Manage'),action('Sell','S08.08/9')],{...uploaded,disabledWardrobe:true}),
      work(uploaded.name,'封面模式已可管理。开启衣柜前先核同一资产身份。',[action('Set up wardrobe'),action('Memory','C01.02/1'),action('Showcase','W14.01/1')],{...uploaded,disabledWardrobe:true,back:'S08.08/2'}),
      step('layers','Set up wardrobe','为同一 Soul 上传底图和对齐的 Signal overlay，设置默认 Teal。',[action('Review wardrobe setup'),action('Back','S08.08/3')],uploaded),
      review('Review wardrobe setup','确认图层存储与创建装备状态两步，第二步完成后衣柜永久开启。',[action('确认两个阶段'),action('存储确认后关页','S08.08/8'),action('Back','S08.08/4')],{...uploaded,rows:[['第 1 阶段','图层存储'],['第 2 阶段','创建装备状态 → 永久开启'],['费用','复验以审阅页报价为准']]}),
      work(uploaded.name,'原封面与同一 Soul、State 已读回。衣柜绑定私有 V1。',[action('Open Wardrobe')],{...uploaded,back:'S08.08/2'}),
      wardrobe('Wardrobe · Amber Archive','先确认穿戴 Amber，再独立保存搭配。刷新检查当前、原成图和私有名称。兼容商品需要匹配已发布的精确来源。',[action('试穿、穿戴和保存','W13.07/1'),action('查看已发布来源的独立 Item 对照','S08.07/3'),action('回到 Manage','S08.08/6')],{...uploaded,current:'amber',rev:2,one:true}),
      review('Resume original request','从原请求恢复时核对已确认的图层存储。确认装备状态后打开同一 Soul。',[action('确认剩余阶段','S08.08/6')],{...uploaded,rows:[['已确认','图层存储'],['待确认','装备状态']]}),
      review('Review Soul listing · 封面模式','出售前核对当前资产原成图与衣柜状态。该封面模式尚未开启衣柜。',[action('回 My Souls','S08.08/2')],{...uploaded,rows:[['衣柜','未开启'],['交付','同一 Soul 与原成图']]}),
    ]),
    route('W13.11','为准确 Soul 购买并再次打开付费 Pack','owner',newRule,'OC Owner 有同一 Release 的两只 Soul。从 Pack 详情选实际购买目标。','付费 Pass 绑定第一只 Soul。再次打开该目标可用，第二只 Soul 单独核验。','取消或未知时查询原付款请求。切回对应钱包和准确 Soul。','购前显示 Soul ID、绑定 Release 和价格。错钱包、错版本和未购的第二只 Soul 都不能借用原资格。',[
      review('Archive Expedition Pack','选择实际付款目标。清楚区分已购、未购与不兼容。',[action('选 TINY Starfarer'),action('选第二只兼容 Soul','W13.11/4'),action('查看错钱包或错版本','W13.11/5')],{...owner,rows:[['Paid Pack',packId],['适用 Release','MAKER-TINY · V1'],['目标','SOUL-DEMO-TINY · 由 OC Owner 持有']]}),
      review('Review Paid Pack purchase','交易将付费 Pass 绑定本次确认的 Soul ID。',[action('Approve and continue'),action('Cancel','W13.11/1'),action('签后结果未知','W13.11/7')],{...owner,rows:[['付款钱包','OC Owner'],['目标 Soul',starfarer.soul],['Release','MAKER-TINY · V1'],['示例价格','4 demo USDC']]}),
      read('Open Soul wardrobe','重新打开同一 Soul 的商品详情，已有资格。进入衣柜选择适用样式并实际穿戴。',[action('继续衣柜和交割','S08.09/1'),action('检查第二只 Soul','W13.11/4')],{...owner,rows:[['Paid Pack',packId],['已购资格','归 SOUL-DEMO-TINY'],['持有人','OC Owner']]}),
      fault('第二只兼容 Soul 仍待购买','同一 OC Owner 钱包可为第二只 Soul 购买。第一只 Soul 的 Pass 不能应用到这里。',[action('回第一只 Soul 的 Pack','W13.11/3')],{soul:'SOUL-00102',status:'Purchase required',rows:[['目标','第二只兼容 V1 Soul'],['已有资格','此 Soul 暂无']]}),
      fault('Soul unavailable for this wallet','买家尚未持有目标 Soul。可浏览 Pack，先创建或取得自己持有的兼容 Soul。',[action('查看错版本','W13.11/6'),action('切回 OC Owner','W13.11/1')],{...buyer,epoch:0,status:'Unavailable for this wallet'}),
      fault('Release mismatch','目标 Soul 绑定 V2。该付费 Pack 适配 V1。可查看适合此 Soul 的商品。',[action('返回兼容 V1','W13.11/1')],{soul:'SOUL-V2-SAMPLE',status:'Release mismatch',rows:[['Soul 来源','MAKER-TINY · V2'],['商品条件','MAKER-TINY · V1']]}),
      review('Query original transaction','从准备该请求的 OC Owner 查询原付款。确认成功后进入同目标，仍待确认时继续查询。',[action('确认已读回','W13.11/3'),action('核对错钱包','W13.11/5')],{...owner,status:'Result unknown',rows:[['原目标',starfarer.soul],['查询对象','原 Pack 购买请求']]}),
    ]),
    route('S08.09','买家从成交回同一 Soul 的 Manage','owner',newRule,'A 为 TINY Starfarer 买了付费 Pack。原衣柜永久开启。B 可以购买。','B 接管同一 Soul，在 Manage 读回原穿戴、收纳和 Pack，然后实际使用。A 查原回执与取回实例。','挂牌后先撤单才可调整归属。旧报价失效后重新看同一 Soul 的最新报价。','同一资产和 State 跨钱包，修订不因挂牌和成交改变。卖家与买家最终确认用同一交付清单。',[
      ledger('Wardrobe · OC Owner','装备可先试穿。ITEM-BODY-B 转入并穿戴，ITEM-GEAR-C 和计划保留的样例件转入收纳。',[action('先试穿一件'),action('查看如何转入衣柜','S08.09/20'),action('核对原付费 Pack','W13.11/3')],{...owner,pack,worn,items:[body,gear,spare],walletItems:[['ITEM-00115','未转入']]}),
      ledger('Try on · wallet Item','试穿保持原穿戴、原装备修订和钱包中的实例。取消试穿回到同一衣柜。',[action('确认转入并穿戴','S08.09/20'),action('完成后审阅挂牌','S08.09/3'),action('Cancel try-on','S08.09/1')],{...owner,pack,worn,items:[body,gear,spare],walletItems:[['ITEM-00115','试穿 · 仍在钱包']]}),
      delivery('Review Soul listing','初次报价示例 13 demo USDC。卖家打算保留的样例件仍在衣柜，当前清单会交付它。',[action('Confirm listing'),action('Back','S08.09/1')],{...owner,delivery:firstDelivery,price:'13 demo USDC'}),
      ledger('Listed · View Wardrobe','挂牌期间可查当前穿戴和收纳。先从 My Souls 的 Manage listing 撤单，才能移动衣柜实例。',[action('Manage listing → Delist'),action('查看首次交付清单','S08.09/3')],{...owner,pack,worn,items:[body,gear,spare],listed:true}),
      review('Return to wallet','撤单后核对同一件收纳实例。确认取回后该件归 OC Owner 钱包，从新挂牌清单移除。',[action('Confirm return to wallet'),action('Cancel','S08.09/1')],{...owner,rows:[['源衣柜',starfarer.soul],['实例',spare[0]],['交回钱包','OC Owner']]}),
      delivery('Review updated listing','重新挂牌示例 14 demo USDC。清单包含永久衣柜、付费 Pack、两件留在衣柜的实例及当前穿戴。',[action('切 Market Buyer 核对报价'),action('Back','S08.09/5')],{...owner,delivery:finalDelivery,price:'14 demo USDC'}),
      fault('Listing changed','旧报价为 13 demo USDC，对应旧清单。使用当前钱包从市场刷新最新报价。',[action('Review updated quote')],{...buyer,epoch:0,status:'Quote expired',rows:[['当前持有人','OC Owner'],['扣款','尚未成交']]}),
      delivery('Review Soul purchase','买家以最新报价逐项核对交付。同一清单可返回卖家视角交叉检查。',[action('Prepare purchase request'),action('对照卖家最新清单','S08.09/6')],{...buyer,epoch:0,delivery:finalDelivery,price:'14 demo USDC'}),
      review('Buy Soul · 审批','确认资产、价格和最新版交付清单。取消留在买家审阅。',[action('Approve and continue'),action('Cancel','S08.09/8')],{...buyer,epoch:0,rows:[['购买钱包','Market Buyer'],['目标 Soul',starfarer.soul],['价格','14 demo USDC']]}),
      read('Buy Soul · Success','保存成交回执。打开 My Souls，从同一资产卡片进入 Manage。',[action('Open My Souls')],{...buyer,rows:[['Soul ID',starfarer.soul],['当前持有人','Market Buyer'],['持有期','1']]}),
      owned('买家 Owned 显示成交返回的同一 Soul。',[action('Manage'),action('Sell','S08.09/19')],buyer),
      work(starfarer.name,'从 Manage 核对原成图、绑定 V1 与当前钱包。衣柜显示永久开启。',[action('Open Wardrobe'),action('Memory','S08.10/1'),action('Showcase','W14.05/1')],buyer),
      ledger('Wardrobe · Buyer readback','刷新后同一实例仍穿在 Body，另一件仍在 Gear 收纳。原 Pack 已购，可从此 Soul 使用。',[action('Open Pack for this Soul'),action('另看历史撤销情境','W13.12/1'),action('回 Manage','S08.09/12')],{...buyer,pack,worn,items:[body,gear]}),
      read('Use Archive Expedition Pack','从已购商品返回本 Soul。先穿戴收到的 Gear 实例，再实际换回 Pack 并刷新。',[action('穿戴收纳 Gear','S08.09/22')],{...buyer,rows:[['目标 Soul',starfarer.soul],['付费 Pack',packId],['购买资格','原 Pass · 无需再买']]}),
      ledger('Wardrobe · Pack 已穿戴','当前穿戴恢复 Archive Expedition Pack。买家衣柜仍显示两件原实例和原成图。',[action('切回 OC Owner 查看保留项'),action('Save current loadout','S08.09/18'),action('查看内容和 Showcase','S08.09/12')],{...buyer,pack,worn,items:[body,gear]}),
      read('OC Owner · Components / Activity','分别核对钱包实例和原购买、挂牌或成交的本人回执。',[action('检查旧 Manage 入口'),action('查看买家的衣柜','S08.09/13')],{...owner,rows:[['钱包保留','ITEM-00115 / '+spare[0]],['Activity','原 Pack 付款与卖家成交回执']]}),
      fault('Connect the current owner','旧钱包深链定位原 Soul，当前持有人已是 Market Buyer，衣柜和内容写入受限。',[action('切 Market Buyer','S08.09/12'),action('回原钱包记录','S08.09/16')],{...owner,status:'Ownership changed',rows:[['当前持有人','Market Buyer'],['当前持有期','1']]}),
      review('Save current loadout','按买家当前持有期保存刚读回的穿戴。保存的命名搭配与原衣柜实例分别核对。',[action('返回当前穿戴','S08.09/15')],{...buyer,rows:[['准备者','Market Buyer'],['持有期','1'],['当前穿戴',packName]]}),
      review('Review Soul listing · 买家再次出售','买家可从当前资产独立审阅新的出售。复核最新归属和可取回状态。',[action('回买家 Owned','S08.09/11')],{...buyer,rows:[['当前持有人','Market Buyer'],['交付源','当前 Soul 的衣柜与付费 Pack']]}),
      review('Transfer & equip','确认 ITEM-BODY-B 从 OC Owner 钱包进这只 Soul 的衣柜，并穿到 Body。若只想放入衣柜，选择 Store in wardrobe。',[action('Confirm transfer & equip'),action('Cancel try-on','S08.09/1')],{...owner,rows:[['来源','OC Owner 钱包'],['目标',starfarer.soul+' · Body'],['实例',body[0]]]}),
      review('Store in wardrobe','把 Gear 收纳件转入同一 Soul。确认后在衣柜内，当前 Gear 穿戴维持原 Pack。',[action('确认收纳并读回','S08.09/1')],{...owner,rows:[['Gear 收纳',gear[0]],['准备保留的样例',spare[0]],['当前 Gear',packName]]}),
      ledger('Wardrobe · 原收纳 Gear 已穿戴','完成实际穿戴后，ITEM-GEAR-C 仍归同一 Soul。付费 Pack 仍可选择。',[action('切回付费 Pack','S08.09/15')],{...buyer,pack,items:[body,[gear[0],'穿戴 · Gear']],worn:[worn[0],['Gear',gear[0]]]}),
    ]),
    route('W13.12','历史撤销装备随原 Soul 交付后卸下','buyer',newRule,'同一独立历史夹具里，Seller 已合法穿戴 ITEM-00105，之后 Product 被撤销。','B 获得同一 Soul 和原 Gear。卸下后实例仍收纳于原衣柜，新装受限。','可取消卸下保留原 Gear；合法取回钱包后用当前规则判断新装。','上市、成交和刷新保留同一 Gear。卸下前说明限制，参照历史回执与旧 Product 发行门禁。',[
      delivery('Review Soul purchase · revocation case','历史夹具是单独账本。清单显示原 Gear 实例随同一 Soul 交付。',[action('买入并从 Manage 打开衣柜'),action('查看历史版对照','W13.10/7')],{...buyer,epoch:0,delivery:revokedDelivery,price:'14 demo USDC'}),
      ledger('Wardrobe · 原 Gear 仍穿戴','买家打开相同 Soul 并刷新，仍可读回该历史装配。可保持现状。',[action('Unequip Gear')],{...buyer,items:[revoked],worn:revokedDelivery.worn}),
      review('Confirm removal','该 Product 的历史准入已撤销。确认后同一实例进入衣柜收纳，无法再次穿戴。',[action('Confirm removal'),action('Keep equipped','W13.12/2')],{...buyer,rows:[['实例',revoked[0]],['卸下后的归属','原 Soul 衣柜'],['新装资格','Admission revoked']]}),
      ledger('Wardrobe · 旧 Gear 已收纳','原实例仍在原衣柜。Select Style 不可用，原因指向历史准入撤销。',[action('Return to wallet')],{...buyer,items:[[revoked[0],'收纳 · Admission revoked']],worn:[]}),
      fault('Admission revoked · 钱包内实例','合法取回后买家钱包仍持有该实例。以兼容 V1 衣柜再尝试新装时仍受撤销约束。',[action('复核撤销交易路径','W13.12/1')],{...buyer,status:'Admission revoked',rows:[['实例',revoked[0]],['当前归属','Market Buyer 钱包'],['新装与新发行','禁用']]}),
    ]),
    route('S08.10','成交后用当前持有人权限维护同一 Soul','buyer','原内容旅程 · 新交割衔接','成交已确认，买家已从实际 Owned 打开同一 Soul。','从该 Soul 打开内容版本或公开展示预览。原文按原版本读；追加需当前权限独立确认。','旧钱包换手后从旧回执或公开页退出。按同一 Soul 和当前钱包重查。','Pack、衣柜和原文／Memory／访问授权分别核验。公开展品的发布许可另验。',[
      read('Living Content · Buyer workspace','用买家当前钱包对同一 Soul 核对 Kind、原文版本和当前 Memory 追加资格。',[action('Review Memory append'),action('检查前持有人','S08.10/3'),action('回 Manage','S08.09/12')],{...buyer,rows:[['Soul Character','创始版本 · 只读'],['Memory','按当前合法 scope 读与追加'],['Sprite / Skills','每个 Kind 与版本独立核权']]}),
      review('Append Memory · 当前持有期','追加需独立审批。操作目标是交割后的同一 Soul，审批和存储由原内容能力接续。',[action('返回内容版本','S08.10/1'),action('查看 Showcase 资格','W14.05/1')],{...buyer,rows:[['准备者','Market Buyer'],['持有期','1'],['Kind','Memory']]}),
      fault('Former holder · 内容读写需当前资格','旧的持有人入口无法直接继续追加。已购指定内容或现行 Grant 按该版本自己的权限判定。',[action('切回 Market Buyer','S08.10/1'),action('查看旧钱包记录','S08.09/16')],{...owner,status:'Recheck current access',rows:[['目标 Soul',starfarer.soul],['持有期','1']]}),
    ]),
    route('W14.05','买家从同一 Soul 审阅公开展示资格','buyer','原 Showcase 设计 · 政策待决','买家从成交后的同一 Soul 打开 Showcase。可明确看到已交付的衣柜和 Pack。','可核对封面、选定快照和素材许可；在控制继承和公开权确认前停在候选状态。','返回买家 Manage。独立核对原展示控制者、可发布素材和失效行为。','衣柜归属和公开再分发是独立权限。保留原 W14 发布／撤回设计旅程。',[
      review('Showcase · 同一 Soul 的预览资格','先校验新持有人是否有展示控制权，并查指定素材的公开资格。公开预览可用经确认的原封面。',[action('检查公开发布门禁'),action('回买家 Manage','S08.09/12')],{...buyer,rows:[['原成图','TINY Starfarer'],['当前穿戴与 Pack','仅作为素材来源记录'],['控制继承','待发布政策']]}),
      fault('Showcase publication pending policy','独立核准作品使用范围、发布服务和分享链接撤回。',[action('回同一 Soul 预览','W14.05/1'),action('看原 Showcase 设计','W14.01/1')],{...buyer,status:'Policy pending'}),
    ]),
  ]
}
