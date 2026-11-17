(() => {
  'use strict'
  const studio = '#/ac/items/MAKER-TINY/v1'
  const studio2 = '#/ac/items/MAKER-TINY/v2'
  const wardrobe = '#/so/wardrobe/SOUL-DEMO-TINY'
  const components = '#/so/mine/components'
  const base = 'PRODUCT-00102'
  const external = 'PRODUCT-00110'
  const baseItem = 'ITEM-00104'
  const tealItem = 'ITEM-00112'
  const product = id => '#/ac/product/' + id
  const item = id => '#/so/item/' + id
  const request = id => '#/request/' + id
  const obs = '设计原型 · 候选已实跑'
  const old = '设计原型 · 已发布 H5 旧路径'
  const proposed = '设计补图 · 尚未实跑'
  const native = '设计补图 · 原 v8 源码'
  const a = (label, to = '+', variant) => [label, to, variant]
  const stop = label => a(label, null)
  const back = (label = '返回') => a(label, '-', 'outline')
  const evidence = (file, scope = 'candidate') => [file.replace(/^\d+-|\.jpg$/g, ''), 'screens/' + scope + '/' + file]
  const proof = file => ['screens/candidate/' + file, '本轮浏览器实跑截图']
  const gear = ['assets/phantom.png','已发布 Maker 样式 · Phantom Scope B']
  const teal = ['assets/teal.png','原素材 · 800 × 800 对齐 PNG']
  const version = [['Maker release','MAKER-TINY · V1'],['Target Part','Gear'],['Canvas','800 × 800 px']]
  const issue = (id,recipient) => [['Item Product',id],['Maker release','MAKER-TINY · V1'],['Target Part','gear'],['Recipient',recipient],['Fee / payment','0.04 demo USDC']]
  const held = (id,iid) => [['Item ID',iid],['Holder','OC Owner'],['Product',id],['Source','MAKER-TINY · V1'],['Slot','gear']]
  const sc = (title,status,rows,result,actions,opts={}) => ({title,status,rows,result,actions,intro:opts.intro||'',...opts})
  const dark = {theme:'soulidity'}
  const out = []
  function journey(id,name,mode,actor,route,goal,provenance,evidence,screens) {
    out.push({id,name,mode,actor,route,goal,provenance,evidence,screens})
  }

  journey('I01.01','官方 Base · 定义到穿戴',obs,'Maker Creator',studio,'用准确 Release 的已发布 Maker 样式发独立 Base Item。','ffcd748 实跑；此为 H5 的作者发行路径。原 v8 的 holder claim 见 I01.04。',[evidence('02-base-in-use.jpg')],[
    sc('Composable Items','V1 · Published',[...version,['Independent Item assets','Enabled'],['Maker controller','Maker Creator']],'从当前发布的 V1 进 Item Studio。只用已发布样式。',[a('Open Item Studio')],{route:'#/ac/maker/MAKER-TINY/composable'}),
    sc('Prepare Item Product','Base Item',[...version,['Published Maker Item','Phantom Scope B'],['Product name','Atlas Phantom Scope Gear']],'选择 Maker 样式时不会向钱包发 Item。',[a('Review Item Product'),back()],{art:gear}),
    sc('Review Item Product','Product definition only',[...version,['PNG styles','1 · Published Maker source']],'继续后先确认存储 0.04，再确认发布定义 0.06 demo USDC。',[a('Prepare storage and publication'),back('Edit')]),
    sc('Publish Item Product','0 of 2 confirmed',[['Current phase','Register and store the PNG sources'],['Fee','0.04 demo USDC']],'确认第一段后仍无 Product 和钱包 Item。',[a('Approve and continue'),a('Cancel review','I01.05/1','outline')],{route:request('REQ-00101')}),
    sc('Publish Item Product','1 of 2 confirmed',[['Current phase','Publish Product definition'],['Fee','0.06 demo USDC']],'发布后取得独立 Product ID。',[a('Approve and continue'),a('Cancel review','I01.05/1','outline')],{route:request('REQ-00101')}),
    sc('Atlas Phantom Scope Gear','Active',[['Product',base],['Product controller','Maker Creator'],['Issued wallet Items','0'],['Recipient demo wallet','OC Owner']],'先选收件人，再进入发行核对。',[a('Review issuance')],{route:product(base),art:gear}),
    sc('Issue owned Item','Wallet review',issue(base,'OC Owner'),'批准后向 OC Owner 交付一件，发行数 0 → 1。',[a('Approve and continue'),a('Cancel review','I01.05/2','outline')],{route:request('REQ-00103')}),
    sc('Issue owned Item · Success','Confirmed',[['Item Product',base],['Delivered asset',baseItem],['Issued to','OC Owner']],'以实例 ID 和收件钱包进入持有人路径。',[a('切 OC Owner → Open issued Item')],{route:request('REQ-00103')}),
    sc('Base Item detail','OC Owner 持有',held(base,baseItem),'从准确 Item 进入兼容的 TINY Starfarer。',[a('TINY Starfarer · Wardrobe')],{...dark,actor:'OC Owner',route:item(baseItem)}),
    sc('TINY Starfarer · Gear','Equipment revision 2',held(base,baseItem),'OC Owner 选 Gear → 该 Item → Default → Equip component。刷新保留同一 Item 和画面。',[a('查看暂停后的 Base','I06.05/1','outline')],{...dark,actor:'OC Owner',route:wardrobe,art:proof('02-base-in-use.jpg')}),
  ])
  journey('I01.02','官方 Base · 错钱包',obs,'OC Owner',studio,'识别兼容 Maker 不代表拥有其官方 Base 发行权。','ffcd748 实跑；基础样式可读，发布按钮禁用。',[evidence('01-wrong-wallet-base.jpg')],[
    sc('Prepare Item Product','Base publication restricted',[...version,['当前钱包','OC Owner'],['所需角色','Maker Creator']],'可保留审阅内容，签发请求尚未创建。',[stop('Review Item Product'),a('切 Maker Creator','I01.01/1','outline'),a('从自己的钱包发 External','I02.01/1','outline')],{warning:true,art:gear}),
  ])
  journey('I01.03','官方 Base · 版本关闭独立资产',obs,'Maker Creator',studio2,'已拥有 Maker 控制权仍需该 Release 的 Base 资产资格。','ffcd748 实跑；V2 的 Body 是 Slot，关闭独立 Base；External Body 仍可发布。',[evidence('19-base-policy-disabled.jpg')],[
    sc('Prepare Item Product','Base policy disabled',[['Maker release','MAKER-TINY · V2'],['Target Part','Body'],['Independent Item assets','Disabled'],['Published Maker Item','Arctic Vanguard B']],'不能把 V1 的设置借给 V2。V2 的外部兼容槽是另一条入口。',[stop('Review Item Product'),a('查看 V1 Base','I01.01/1','outline'),a('查看 V2 兼容性','I02.03/1','outline')],{warning:true}),
  ])
  journey('I01.04','原 v8 官方 Base · 持有人领取',native,'持精确 MakerAccessPassV8 的钱包','原 Animacraft Player · 已发布 Maker 版本','核对原 Base 实例由 holder 在准确 Maker 权益下领取。','runtime_v8.move 的 claim_owned_base_item_v8；候选模拟没有这笔合约调用，原生产费用与可调用配置须验证。',[],[
    sc('Claim selected Base Item','原 v8 · 资格审核',[['Issuer source','已封存的官方 Base Item / Style'],['Access subject','当前钱包的精确 MakerAccessPassV8'],['去重','同一 holder / registry / Base Item 只能领取一次'],['费用','沿实际钱包报价']],'符合资格才进入原生领取签名；没有 H5 Product 控制权步骤。',[a('审阅领取'),a('无访问资格','I08.03/1','outline')]),
    sc('Claim selected Base Item','钱包审核',[['Base / Part','同一 Maker 公开定义'],['领取钱包','当前持有准确 MakerAccessPassV8 的钱包'],['费用','原钱包报价']],'签名前确认来源和费用，取消保留原身份与领取记录。',[a('模拟已确认'),back('Cancel')]),
    sc('Base Item 领取读回','设计验收态',[['Holder','领取该 Base 的钱包'],['Item ID','以原回执 created 对象读回'],['Maker release','核对根版本、Part 和 Base Item 键']],'重复读取原回执，确认同一实例。若资格或重复领取门槛未过，原交易无第二实例。',[a('回资格检查','I01.04/1','outline')]),
  ])

  journey('I01.05','Base 取消 · 回准确请求',proposed,'Maker Creator','#/requests','在定义发布或实例发行取消后，回原阶段与同一个对象。','候选 Base 正向实跑；取消状态与 External 共用请求组件，Base 分支待独立重放。',[],[
    sc('Publish Item Product','Review cancelled',[['Request','REQ-00101'],['阶段','读回当前 cursor，已确认阶段保留'],['发放','无 Item']],'从 Saved requests 恢复准确 Base Product 发布。',[a('恢复未确认存储','I01.01/4','outline'),a('已存储，继续发布定义','I01.01/5','outline')]),
    sc('Issue owned Item','Review cancelled',issue(base,'OC Owner'),'从 Saved requests 恢复该 Product 的 OC Owner 发放请求。',[a('Resume original request','I01.01/7')],{route:request('REQ-00103')}),
  ])

  journey('I02.01','外部作者 · 直接发布与发放',obs,'Market Buyer',studio,'从发布 V1 的公开槽以自己钱包发布 External 并发给 OC Owner。','ffcd748 实跑；存储和发布是两次本地确认；没有 Maker 准入按钮或认证阶段。',[evidence('05-external-definition.jpg'),evidence('06-external-active.jpg'),evidence('10-mobile-issued-to.jpg')],[
    sc('Prepare Item Product','External Item',[...version,['Product name','Atlas External Teal'],['Style','Teal signal']],'先选发布版本和槽，再上传同尺寸 PNG。草稿存于当前浏览器。',[a('Review Item Product'),a('尺寸错误','I02.04/1','outline'),a('目标不符','I02.03/1','outline')],{art:teal}),
    sc('Review Item Product','Product definition only',[...version,['PNG style','Teal signal · signal-teal.png']],'用 Market Buyer 确认存储和发布，Product 发布后才可以进入发行。',[a('Prepare storage and publication'),back('Edit')],{art:teal}),
    sc('Publish Item Product','0 of 2 confirmed',[['Stage','Register and store the PNG sources'],['Fee','0.04 demo USDC']],'费用分阶段。当前阶段不会生成 Product。',[a('Approve and continue'),a('Cancel review','I02.05/1','outline')],{route:request('REQ-00109')}),
    sc('Publish Item Product','1 of 2 confirmed',[['Stage','Publish Product definition'],['Fee','0.06 demo USDC']],'完成时 Product 为 Active，控制者仍是签署作者，发行数 0。',[a('Approve and continue'),a('Cancel review','I02.05/1','outline')],{route:request('REQ-00109')}),
    sc('Atlas External Teal','Active',[['Product',external],['Product controller','Market Buyer'],['Issued wallet Items','0'],['Recipient demo wallet','OC Owner']],'作者在 Product 选收件钱包；Maker Creator 访问时只读。',[a('Review issuance'),a('查看 Maker 侧','I06.04/1','outline')],{route:product(external),art:teal}),
    sc('Issue owned Item','Wallet review',issue(external,'OC Owner'),'Product、Maker 版本、Part、收件钱包和费用与上一屏一致。',[a('Approve and continue'),a('Cancel / failure / unknown','I08.04/1','outline')],{route:request('REQ-00111')}),
    sc('Issue owned Item · Success','Confirmed',[['Item Product',external],['Delivered asset',tealItem],['Issued to','OC Owner']],'发放回执归 Market Buyer。05 把 Item ID 和收件钱包交给 07。',[a('切到收件钱包','I08.01/2'),a('打开 Product 生命周期','I06.01/1','outline')],{route:request('REQ-00111')}),
  ])
  journey('I02.02','旧 H5 Open · 等待与准入',old,'OC Owner',studio,'保留 I02 原编号的旧版 Open 分支，区分旧 Product 和候选直接发布。','05c0cea 冻结浏览器实跑。原 v8 的 Open 是另一组合约选择条件，见 coverage。',[evidence('02-open-pending.jpg','baseline')],[
    sc('Legacy Open Product','Pending',[...version,['Item Product','PRODUCT-00102'],['Controller','OC Owner'],['Issued wallet Items','0']],'旧 H5 定义发布后要先由 Maker 公开准入。候选新建 Product 不走此分支。',[stop('Review issuance'),a('切 Maker Creator 审核','+','outline')]),
    sc('Approve open admission','Maker Creator',[['Item Product','PRODUCT-00102'],['Maker release','MAKER-TINY · V1'],['Target Part','gear'],['Fee','0.04 demo USDC']],'旧 H5 由 Maker 签准入。仍未发行 Item。',[a('确认 Open'),back()],{actor:'Maker Creator'}),
    sc('Legacy Open Product','Open / Active',[['Item Product','PRODUCT-00102'],['Issued wallet Items','0'],['Recipient','Market Buyer']],'切回原控制者发行。实跑旧 Item ITEM-00105，市场钱包能刷新读回。',[a('Review issuance')]),
    sc('Issue owned Item','旧 H5 Wallet review',issue('PRODUCT-00102','Market Buyer'),'签前确认 V1、gear、收件人 Market Buyer 和模拟费用。',[a('Approve and continue'),back('Cancel')],{route:request('REQ-00104')}),
    sc('Issue owned Item · Success','旧 H5 回执',[['Request','REQ-00104'],['Product','PRODUCT-00102'],['Delivered asset','ITEM-00105'],['签前 Recipient','Market Buyer']],'此旧回执需要用签前选择和 Market Buyer 的持有页交叉核对。',[a('切到 Market Buyer → Components')],{route:request('REQ-00104')}),
    sc('Item detail','旧 H5 收件',[['Item ID','ITEM-00105'],['Holder','Market Buyer'],['Product','PRODUCT-00102']],'刷新后仍是同一 Item。当前钱包没有兼容 Soul 时止于持有。',[a('查看候选新路径','I02.01/1','outline')],{...dark,actor:'Market Buyer',route:item('ITEM-00105')}),
  ])
  journey('I02.03','错误目标 · 发布、版本、槽',obs,'Market Buyer',studio2,'发布前核对版本/Part，到账后再核对目标 Soul。','V2 Gear 固定、V2 Body 可发行、V1 Soul 不适配已实跑；缺版本和草稿属于规则分支。',[evidence('17-v2-gear-fixed.jpg'),evidence('18-candidate-wrong-version.jpg')],[
    sc('选择发布目标','Gear 固定',[['Maker release','MAKER-TINY · V2'],['Wardrobe Slots','Body'],['Gear','Fixed in base']],'V2 的 Gear 不出现在可发布选项。选择兼容 Body，或明确返回 V1。',[a('选 V2 Body 的到账验收'),a('回 V1 Gear','I02.01/1','outline')],{warning:true}),
    sc('Item detail · 兼容性','目标版本不匹配',[['来源','MAKER-TINY · V2 · Body'],['目标 Soul','SOUL-DEMO-TINY · V1'],['Holder','OC Owner']],'可持有和查看，V1 Starfarer 不显示快捷穿戴。',[stop('Open TINY Starfarer Wardrobe'),a('核对其他目标门禁','+','outline')],{...dark,actor:'OC Owner',warning:true,route:item('ITEM-00124')}),
    sc('选择发布目标','缺发布对象',[['Maker','草稿、不可发现的 Release 或未公开版本'],['Target wardrobe Part','无可用槽']],'先读取一个可用的准确发布版本；不能回退到其他版本替签。',[stop('Review Item Product'),a('选择准确发布版','I02.01/1','outline')],{warning:true}),
  ])
  journey('I02.04','错误 PNG · 原位校验',obs,'Market Buyer',studio,'保留目标与草稿，阻止画布不符或不能解码的文件。','32 × 32 PNG 在 ffcd748 实跑。解码错误按 readLayer 静态边界，未作为本轮浏览器通过。',[evidence('04-wrong-canvas.jpg')],[
    sc('Upload Component PNG','上传被拒',[...version,['已选文件','32px.png · 32 × 32'],['错误','PNG must match the Maker canvas 800 × 800 px.']],'保留当前目标，无请求、无费用。损坏 PNG 应提示不能解码。',[stop('Review Item Product'),a('选择正确样例 PNG','I02.01/1','outline')],{warning:true}),
  ])
  journey('I02.05','发布取消、续办与素材草稿',proposed,'Market Buyer','#/requests','保留已确认阶段，同一 Product 草稿可以回到原请求。','历史 H5 已见同 Part 草稿刷新与阶段续办。候选本轮验证同 Part 刷新；切槽清空和发布续办的成套回归交第二轮。',[],[
    sc('Publish Item Product','Review cancelled',[['已确认','PNG 存储阶段'],['未确认','Publish Product definition'],['Product / Item','尚未生成']],'保存同一请求，刷新后从 Item Studio → Resume publication 或 Saved requests 返回。',[a('Resume original request'),a('查看草稿切槽','I02.06/1','outline')]),
    sc('Publish Product definition','继续原请求',[['Phase','仅剩发布定义'],['Remaining fee','0.06 demo USDC']],'已确认存储不再次付款，确认后只有一份 Product。',[a('确认并查 Product','I02.01/5'),back('取消审核')]),
  ])
  journey('I02.06','素材草稿 · 按 Part 返回',proposed,'Market Buyer',studio,'切槽比较时保留各自的已上传素材。','现候选源码以钱包/Maker/版本存草稿，改 Part 清空 styles。此处是期望行为，非当前功能。',[],[
    sc('Prepare Item Product','Gear draft saved',[...version,['已存','Teal signal · signal-teal.png']],'切 Body 时打开该 Part 的草稿。返回 Gear 时恢复原素材。',[a('选择 Body'),a('复核当前 Gear','I02.01/1','outline')],{art:teal}),
    sc('Prepare Item Product','Body draft',[['Maker release','MAKER-TINY · V1'],['Target Part','Body'],['PNG styles','尚未添加']],'两槽不共用文件选择；切回 Gear 不丢图。',[a('回 Gear','I02.06/1')]),
  ])

  journey('I03.01','旧 H5 Certified · 仅认证',old,'OC Owner',studio2,'区分仅 Certified 的版本与可 Open 的版本。','05c0cea 浏览器以真实 Creator 设置发布 Certified V2；原 v8 的证明字段另见 I03.02。',[evidence('03-certified-only-v2.jpg','baseline')],[
    sc('Legacy Certified Product','Pending',[['Maker release','MAKER-TINY · V2'],['Part','Gear'],['Product','PRODUCT-00108'],['Issued wallet Items','0']],'旧 H5 出现待认证，作者不能签发。',[stop('Review issuance'),a('切 Maker Creator 审核','+','outline')]),
    sc('Certify External Product','Certified only',[['Product','PRODUCT-00108'],['Maker release','MAKER-TINY · V2'],['Admission','Certified'],['Fee','0.04 demo USDC']],'Maker 没有 Open 操作。确认认证不等于已发行。',[a('确认 Certified')],{actor:'Maker Creator'}),
    sc('Legacy Certified Product','Certified / Active',[['Product','PRODUCT-00108'],['Issued wallet Items','0'],['Recipient','OC Owner']],'切回作者钱包后另开签发。',[a('Review issuance')]),
    sc('Issue owned Item','旧 H5 Wallet review',[['Product','PRODUCT-00108'],['Maker release','MAKER-TINY · V2'],['Target Part','Gear'],['Recipient','OC Owner'],['Fee','0.04 demo USDC']],'确认后生成 V2 的 Item。',[a('Approve and continue'),back('Cancel')],{route:request('REQ-00110')}),
    sc('Issue owned Item · Success','旧 H5 回执',[['Product','PRODUCT-00108'],['Delivered asset','ITEM-00111'],['签前 Recipient','OC Owner']],'同钱包打开 Item；V2 不能用于 V1 Starfarer。',[a('Open issued Item')],{route:request('REQ-00110')}),
    sc('Item detail','V2 Gear · 未匹配 V1 Soul',[['Item ID','ITEM-00111'],['Holder','OC Owner'],['Source','MAKER-TINY · V2'],['Slot','Gear']],'仍属于 OC Owner。已有 V1 Starfarer 不适配。',[stop('Open TINY Starfarer Wardrobe')],{...dark,actor:'OC Owner',route:item('ITEM-00111')}),
  ])
  journey('I03.02','原 v8 · 认证或适配证明不全',native,'Maker 审核者／原产品读者','原 Composable Items → 外部 Product 审核','保留原有 native 资格与 exact binding，候选新路径不出现此审批。','runtime_v8.move 的 admit_certified_external_product_v8、assert_external_access；当前部署是否启用须独立核对。',[],[
    sc('Review certified external Product','原 v8 · 技术凭证',[['对象','Product ID · Maker root ID / version / content commitment'],['核对','catalog、compatibility、product 和 attestation commitments'],['资格','该版本允许 Certified 且 Maker 审核权限有效']],'证明缺失或绑定不匹配时给重读目标的入口。实际签名与 gas 仅用原钱包报价。',[stop('Confirm certification'),a('重读准确 Product','I03.02/1','outline')],{warning:true}),
  ])
  journey('I03.03','旧准入请求迁移',proposed,'旧请求准备钱包','#/requests','把旧待签/未知记录与候选新路径区分，避免重签旧审批。','ffcd748 upgradeState 和 retiredApproval 源码核对；浏览器迁移、旧 Revoked 是否允许重新装配由集成独立复验与政策确认。',[],[
    sc('Saved request','旧审批已归档',[['旧动作','itemAdmission 或 admitPack'],['历史签名','保留原记录'],['后续','回 Product 核对候选实际资格']],'旧未结审批退出写入。已完成的历史回执仍是历史。已撤销对象的重新使用需定规则。',[stop('继续旧审批'),a('返回候选 Product','I02.01/5','outline')],{warning:true}),
  ])

  journey('I03.04','旧 Revoked · 候选迁移分歧',obs,'OC Owner','#/so/wardrobe/SOUL-DEMO-TINY/ITEM-00113','核对旧撤销在新模型中是否应恢复新发和新装，提交产品决策。','受控迁移：旧浏览器走实际撤销，再把浏览器账本导入候选新会话；使用同一份静态 PNG 替代本地 blob，核的是授权状态。未在候选点击重新发放/穿戴。',[evidence('05-legacy-revoked-item.jpg','baseline'),evidence('06-migrated-candidate-issuance-enabled.jpg','baseline'),evidence('07-migrated-candidate-placement-enabled.jpg','baseline')],[
    sc('Legacy Product · Revoked','旧 H5 禁止新装',[['Product','PRODUCT-00102'],['Item','ITEM-00113'],['Holder','OC Owner'],['Admission','Revoked']],'实例仍归原钱包。旧 H5 不允许 Select Style。',[stop('Select Style'),a('查看候选的同一账本')],{...dark,warning:true}),
    sc('Migrated Product','候选新发和新装入口开放',[['Product','PRODUCT-00102'],['Item','ITEM-00113'],['旧撤销字段','仍在旧记录'],['当前 UI','Review issuance 与 Select Style 可用']],'候选不读取旧 admission 来限制新发和新放置。保持旧撤销，还是允许迁移后重验资格，需要明确策略。',[a('回旧状态','I03.04/1','outline')],{warning:true}),
  ])

  journey('I06.01','当前控制者 · 暂停新发',obs,'Market Buyer',product(external),'暂停自己的 External Product，保持已发行数及已发 Item 的归属。','ffcd748 实跑；Product controller 负责生命周期，与 Maker 身份无关。',[evidence('13-external-paused-issuance.jpg')],[
    sc('Atlas External Teal','Active',[['Product',external],['Controller','Market Buyer'],['Issued wallet Items','1'],['已发 Item',tealItem+' · OC Owner']],'当前控制者打开暂停审核。',[a('Pause issuance'),a('归档','I06.03/1','outline')],{art:teal}),
    sc('Pause Product issuance','Wallet review',[['Product',external],['Maker release','MAKER-TINY · V1'],['Reviewed revision','以实际请求为准'],['Fee','0.04 demo USDC']],'确认后关闭新发和 External 的新放置。已持有实例留在原钱包。',[a('Approve and continue'),back('Cancel review')]),
    sc('Atlas External Teal','Paused',[['Product',external],['Issued wallet Items','1'],['Holder',tealItem+' · OC Owner']],'暂停不清空已穿戴或持有。需要恢复时另审。',[stop('Review issuance'),a('查看已穿戴实例','I06.02/1','outline'),a('Resume issuance','I06.02/3','outline')]),
  ])
  journey('I06.02','暂停已发 External · 读回、卸下、恢复',obs,'OC Owner',wardrobe,'已穿戴保留，可卸；暂停时新装禁用，恢复后回同一实例。','ffcd748 实跑。原 v8 Runtime 有独立的解锁、重新选择和输出证明约束。',[evidence('14-external-paused-existing-use.jpg'),evidence('15-external-paused-reentry-blocked.jpg')],[
    sc('Wardrobe · Gear','已穿戴 · 来源暂停',held(external,tealItem),'原 Gear 仍在立绘和槽上。卸下是该 Soul 的装备变更，费用 0.02 demo USDC。',[a('Unequip Gear')],{...dark,art:proof('14-external-paused-existing-use.jpg')}),
    sc('Wardrobe · Gear','空槽 · Item 在钱包',held(external,tealItem),'已卸下，组件仍归 OC Owner；暂停时 Select Style 禁用。衣柜一直可用。',[stop('Select Style'),a('由 Product 控制者恢复','+','outline')],{...dark}),
    sc('Resume Product issuance','Wallet review',[['Product',external],['Controller','Market Buyer'],['Fee','0.04 demo USDC']],'恢复的是同一 Product，已发数量、Item 与持有人保持。',[a('Approve and continue'),back('Cancel review')],{actor:'Market Buyer',route:product(external)}),
    sc('Wardrobe · Gear','Active · 可重新穿戴',held(external,tealItem),'回 OC Owner 选择同一 Item 的 Teal signal。确认变更并刷新读回。',[a('Select Style → Equip','I08.01/4')],{...dark}),
  ])
  journey('I06.03','归档 External · 不再新发、新装',obs,'Market Buyer',product(external),'区分可恢复的暂停与终止的归档，保留实例资产及退出。','ffcd748 实跑；归档后在 Item 详情看到 List Component，实际交易交 17。',[evidence('16-archived-item-still-held.jpg')],[
    sc('Archive Product','永久归档确认',[['Product',external],['Maker release','MAKER-TINY · V1'],['Target Part','gear'],['Fee','0.04 demo USDC']],'确认后无 Resume，新的发行和 External 放置均禁用。',[a('Continue to wallet review'),a('Cancel','I06.01/1','outline')],{warning:true}),
    sc('Archive Product','Wallet review',[['Product',external],['Maker release','MAKER-TINY · V1'],['Reviewed revision','以实际请求为准'],['Fee','0.04 demo USDC']],'明确核对永久停止的范围。',[a('Approve and continue'),back('Cancel review')],{warning:true,route:request('REQ-00118')}),
    sc('Atlas External Teal','Archived',[['Issued wallet Items','1'],['Item',tealItem],['Holder','OC Owner']],'旧装备可读取与卸下，卸下后同一 Item 仍可查看并按交易资格处理。',[stop('Review issuance'),a('打开历史持有实例')]),
    sc('Item detail','归档来源 · 仍持有',held(external,tealItem),'无新穿戴入口。符合市场前提才可挂牌。',[stop('Open Wardrobe'),a('查看 17 的边界','I08.06/1','outline')],{...dark,actor:'OC Owner',route:item(tealItem)}),
  ])
  journey('I06.04','非控制者查看 Product',obs,'Maker Creator',product(external),'母 Maker 的控制者不能操作其他钱包的候选 Product。','ffcd748 实跑：切到 Maker Creator 后无审批、认证、撤销、暂停或发行。',[],[
    sc('Atlas External Teal','只读 Product',[['Product',external],['Product controller','Market Buyer'],['当前钱包','Maker Creator'],['Issued wallet Items','0']],'保留已发布素材和兼容信息。当前钱包没有生命周期或发行权。',[a('切回 Product 控制者','I02.01/5','outline')],{art:teal}),
  ])
  journey('I06.05','暂停 Base · 行为和文案冲突',obs,'OC Owner',wardrobe,'已发 Base 能否在 Product 暂停后新装，需产品确认。','ffcd748 实跑：暂停挡新发，已发 Base 卸下后仍可再装备。候选代码的状态检查仅用于 External。',[evidence('03-paused-base-still-newly-equipped.jpg')],[
    sc('Base Product','Paused',[['Product',base],['新发行','禁用'],['已发行 Item',baseItem+' · OC Owner']],'通用暂停提示写着停止新放置，但 Base 分支的实际装备仍可用。',[stop('Review issuance'),a('核对已发 Base')],{warning:true,actor:'Maker Creator',route:product(base)}),
    sc('Wardrobe · Gear','实际仍能重装 Base',held(base,baseItem),'实跑卸下后再装成功，未新增 Item。待决定修文案还是收紧兼容门槛。',[a('回暂停规则','I06.01/1','outline')],{...dark,art:proof('03-paused-base-still-newly-equipped.jpg')}),
  ])
  journey('I06.06','暂停/移交后旧报价与恢复',proposed,'旧请求准备钱包','#/requests','资格或控制纪元改变后，旧审批不可继续签。','候选的 Product 修订保护可用；跨标签生命周期时序、原生 Cap epoch 失效属于独立复验。',[],[
    sc('Issue owned Item','Reviewed quote stale',[['旧请求','原 Product · 原修订/纪元'],['当前状态','已暂停／已交接／修订变化'],['已确认支付','无']],'未签旧报价关闭，回到当前状态。已签未知必须查询原请求，不能直接替代。',[stop('Approve and continue'),a('Review updated quote','I06.01/3','outline'),a('查询未知','I08.04/5','outline')],{warning:true}),
  ])

  journey('I07.01','原 v8 · 转让 Product 控制权',native,'当前 Product controller','原 Composable Items → Review control transfer','核对 Product、AdminCap、接收地址和控制纪元，再交接该控制权。','maker-workspace-v8-view.js 原控件、runtime_v8.move transfer_external_item_control_v8 与控制器 readback。H5 当前无写入口。',[],[
    sc('Review Product control transfer','原实现参照',[['Product','当前 External Product 对象'],['Product AdminCap','准确的 Cap ID，和 Product 匹配'],['当前 owner / epoch','发行者 A · e'],['Recipient','受让钱包 C（非零，异于当前 owner）'],['Fee','由原钱包实际报价']],'交接 Product owner 与 Cap；原 creator、既有 Item、持有人、当前穿戴和 Maker 权限不随之移动。',[a('Continue to wallet review'),a('错误接收地址','I07.02/1','outline')]),
    sc('Control transfer · Wallet review','设计签名前画面',[['Product / Cap','与审核页一致'],['Old → new','A / e → C / e + 1'],['未包含','已发 Item、Maker AdminCap、Soul、Pack Pass 和旧回执']],'先核对地址和快照；签名未知按原交易恢复。',[a('模拟已确认'),a('取消或未知','I07.03/1','outline')]),
    sc('Control transfer receipt','设计验收结果',[['Product','同一对象'],['控制地址','C'],['Cap 所有权','C'],['Control epoch','e + 1'],['原作者','A']],'A 不再有管理动作。C 切换钱包读回同一 Product 与 Cap。',[a('受让者验收','I11.01/1')]),
  ])
  journey('I07.02','转让门槛 · 地址、Cap、纪元',native,'旧控制者或输入错误的控制者','原 Product 管理入口','把无资格、错误地址和并发纪元变化分别显示。','原 v8 assert_product_control 与 transfer_external_item_control_v8；候选无转让实现。',[],[
    sc('Review control transfer','收件地址错误',[['Recipient','空、零地址、当前控制者或错误网络'],['状态','无已签请求']],'在当前网络核对合法受让钱包再重审。',[stop('Continue to wallet review'),a('返回转让审核','I07.01/1','outline'),a('看权限冲突','+','outline')],{warning:true}),
    sc('Review control transfer','Cap 或 epoch 不匹配',[['目标','当前 Product 对象'],['失败原因','Cap 指向其他对象，或 owner / epoch 已改变']],'旧输入不可签。重新读取最新 owner 与 Cap，再按当前权限决定入口。',[stop('Approve and continue'),a('查新控制者','I11.01/1','outline')],{warning:true}),
  ])
  journey('I07.03','转让恢复 · 取消与签名未知',proposed,'原准备钱包','原控制转让请求 / 保存的记录','恢复原始转让意图，保持 Cap/实例结果可核。','设计补图，依据白皮书 §5 恢复约束与 v8 控制器的历史读回；不作生产结论。',[],[
    sc('Saved control transfer','取消或拒签',[['状态','确认未签'],['效果','owner、Cap、epoch 不变']],'可继续审同一意图或结束，重新报价需重审。',[a('回审核','I07.01/1'),a('查看签名未知','+','outline')]),
    sc('Saved control transfer','签名结果未知',[['查询键','原摘要 + Product / Cap + 原 epoch'],['不可执行','直接替代签名']],'用原摘要查历史。成功时读回 Product 和 Cap 两对象。确认未执行后方可另审。',[a('查询原交易'),stop('再次签转让')],{warning:true}),
    sc('Transfer readback','设计结果分流',[['已确认成功','读 Product、Cap、owner 和新 epoch'],['已确认未执行','重新读当前 owner / Cap，再准备一笔'],['仍未知','留在原请求，继续查历史']],'未确认结果时没有新的转让动作。',[a('已确认成功','I11.01/1'),a('确认未执行，重新审阅','I07.01/1','outline'),a('继续查询原请求','I07.03/2','outline')]),
  ])

  journey('I08.01','指定收件人 · 从回执到持久穿戴',obs,'Market Buyer',request('REQ-00111'),'用同一 Item ID 和收件钱包走完 05 → 07。','ffcd748 实跑；衣柜保留同一 Soul 与已装 Item，外部 Teal 的实际像素另附。',[evidence('10-mobile-issued-to.jpg'),evidence('11-mobile-holder.jpg'),evidence('12-external-in-use.jpg')],[
    sc('Issue owned Item · Success','Confirmed',[['Item Product',external],['Delivered asset',tealItem],['Issued to','OC Owner'],['Request owner','Market Buyer']],'发行者回执给出精确 Item ID 与收件人。Components 打开当前钱包，跨钱包先切换。',[a('切到 OC Owner → Wallet Components'),a('当前仍是发行者','I08.02/1','outline')]),
    sc('My Souls → Components','OC Owner 持有',held(external,tealItem),'按 Item ID 打开详情，Product 链接用于核对定义。',[a('View → TINY Starfarer · Wardrobe'),a('换错钱包','I08.02/1','outline')],{...dark,actor:'OC Owner',route:components}),
    sc('Select component Style and color','Gear · Teal signal',[...held(external,tealItem),['Style','Teal signal'],['Color','Original'],['保存装备','0.02 demo USDC']],'替换已有 Base 时确认更换当前 Gear。原 Base 保持在钱包。',[a('Replace component'),back('Cancel')],{...dark,actor:'OC Owner',route:wardrobe,art:teal}),
    sc('Current equipped appearance','确认并刷新',held(external,tealItem),'当前 Gear 和立绘都读回同一 Item。独立 Item 依旧归 OC Owner，衣柜开启保留。',[a('看暂停后的效果','I06.02/1','outline')],{...dark,actor:'OC Owner',route:wardrobe,art:proof('12-external-in-use.jpg')}),
  ])
  journey('I08.02','错钱包、同钱包与无兼容 Soul',obs,'Market Buyer',components,'解释回执、当前钱包和可装备资产分别归谁。','ffcd748 实跑跨钱包和 V2 目标不兼容；同钱包与无 Soul 的屏幕按相同运行逻辑列验收。',[evidence('11-mobile-holder.jpg')],[
    sc('My Souls → Components','当前钱包不是收件人',[['当前钱包','Market Buyer'],['回执收件钱包','OC Owner'],['应找实例',tealItem]],'发行者可读原回执，但此钱包列表看不到该实例。',[a('切到收件人','I08.01/2'),a('查看同钱包发放','+','outline')],{...dark,warning:true}),
    sc('Issue owned Item · Success','同钱包发放',[['Product controller','OC Owner'],['Issued to','OC Owner'],['资产','新 Item ID 独立于 Product']],'不用切钱包，从当前 Components 找新 Item。现有 Soul 资格仍要另查。',[a('Open Components'),a('无兼容 Soul','I08.03/1','outline')],{actor:'OC Owner'}),
    sc('My Souls → Components','同钱包收件',[['Holder','OC Owner'],['Item','同一发行回执中的 Item ID'],['Product','与回执的独立 Product ID 核对']],'直接刷新当前列表，打开同一实例。',[a('查看适配门槛','I08.03/1','outline')],{...dark,actor:'OC Owner',route:components}),
  ])
  journey('I08.03','已持有，当前无兼容使用资格',obs,'OC Owner',components,'把持有、适配和可穿戴分开显示。','V2 Body Item 到 OC Owner 后不能装 V1 Starfarer 已实跑；其他门槛按现源码及 07/17 独立验收。',[evidence('18-candidate-wrong-version.jpg')],[
    sc('Equipment compatibility','现有 Soul 不适配',[['Item','精确来源、版本和 Part'],['Holder','当前钱包'],['目标','没有相同 Maker / V / Slot 的未挂牌 Soul']],'可继续持有。换兼容 Soul 或从正确发布版本取得合格实例。',[stop('Open Wardrobe'),a('查 Item 与目标版本','I02.03/2','outline'),a('已装备或挂牌','I08.06/1','outline')],{...dark,warning:true}),
  ])
  journey('I08.04','取消、拒签、失败、未知、恢复',obs,'Market Buyer',request('REQ-00111'),'用同一请求恢复，不重复扣费或生成实例。','ffcd748 实跑取消、刷新、拒签、模拟失败、未知和原查询。生产未知处理须查原摘要与可信回执。',[evidence('08-mobile-confirmed-failure.jpg'),evidence('09-mobile-unknown-recovery.jpg'),evidence('10-mobile-issued-to.jpg')],[
    sc('Issue owned Item','Review cancelled',issue(external,'OC Owner'),'请求保留，未发件。刷新后可继续原请求。',[a('Resume original request'),a('返回 Product','I02.01/5','outline')]),
    sc('Issue owned Item','Wallet review',issue(external,'OC Owner'),'恢复原请求后回到签名审核，选择对应钱包结果。',[a('Decline signature','I08.04/3'),a('Simulate confirmed failure','I08.04/4','outline'),a('Sign · result unknown','I08.04/5','outline'),a('Approve and confirm','I08.04/6','outline')]),
    sc('Issue owned Item','Signature declined',issue(external,'OC Owner'),'确定拒签，未发行。恢复同一请求，再选择钱包结果。',[a('Resume original request','I08.04/2')]),
    sc('Issue owned Item','Confirmed failure',issue(external,'OC Owner'),'模拟失败不增加发行数。重审原意图，当前状态改变则重新报价。',[a('Resume original request','I08.04/2'),a('旧报价','I06.06/1','outline')],{warning:true}),
    sc('Issue owned Item','Result unknown',issue(external,'OC Owner'),'先查原签名；刷新保留请求与原收件人。',[a('Query original transaction'),stop('准备另一笔')],{warning:true}),
    sc('Issue owned Item · Success','1 of 1 confirmed',[['Request','REQ-00111'],['Item',tealItem],['Issued to','OC Owner'],['Issued wallet Items','0 → 1']],'查询后只发一次，刷新原回执只读取，不重发。',[a('交给收件钱包','I08.01/2')]),
  ])
  journey('I08.05','已确认而列表待读回',proposed,'OC Owner',components,'保留已确认发行回执，让索引滞后只触发查询。','H5 同源账本读回是即时的。生产索引滞后为验收设计，现有 H5 不模拟真实 RPC。',[],[
    sc('My Souls → Components','已确认 · 等待列表读回',[['Receipt','准确 Item ID + Issued to'],['当前钱包','已切到收件钱包'],['交易结果','已确认'],['列表','尚未读到对应对象']],'按原 ID 查询对象和可信回执，刷新只补读取。',[a('刷新同一对象','I08.01/2'),stop('重新发行')],{...dark}),
  ])
  journey('I08.06','已占用、已挂牌或不可转移',proposed,'Item holder',components,'对已持有的实例逐件核对锁、挂牌和转移策略。','候选真实实装和卸下见 I06.02；托管、锁定交易和市场订单由 07、17 验。原 v8 ownership_epoch 与 equip_lock 为源码约束。',[],[
    sc('Component custody','装备、挂牌和转移分开',[['持有','按 Item ID 和当前 holder'],['已装','先核同一 Soul/slot；合法卸下后释放占用'],['已挂牌','按实际报价/取消入口；不直接新装'],['原 v8 不可转移','不显示转移；仍按适配规则查看/使用']],'交易转移移动实例，不能移动 Product owner 或 Maker 控制权。',[a('看卸下后资产','I06.02/2'),a('看只收到 Item','I11.02/1','outline')],{...dark}),
  ])

  journey('I11.01','受让者读回 Product 与 Cap',native,'受让钱包 C','原 Product 控制交接回执 → 管理','确认当前控制资格，受让者才有发行或生命周期管理。','原 v8 控制交接读回校验 Product 共享对象、Cap address owner 和递增的 control_epoch。H5 无转让。',[],[
    sc('Product control readback','受让凭证检查',[['Product','同一共享对象'],['AdminCap address owner','C'],['Product owner / epoch','C / e + 1'],['Creator / 既发实例','不变']],'收件人须切对钱包并读同一组对象，不按名称认领。',[a('核对管理资格'),a('只收到 Item','I11.02/1','outline')]),
    sc('Product management','当前控制者',[['Active','可另开新发审核'],['Paused','只能恢复后新发'],['Archived','历史状态；无恢复和新发'],['旧钱包 A','旧请求保持历史，无现时管理权']],'控制交接不改变原状态。费用/收益按实际合约和市场配置读回。',[a('看暂停或归档','I11.03/1','outline'),a('看发放的实例','I08.01/2','outline')]),
  ])
  journey('I11.02','只接到 Item 或只接到 Cap',native,'实例接收者 B／Cap 受让者 C',components,'两种收件的对象类型、后续使用及资产归属必须分开。','原 v8 Item struct/Cap struct 和 transfer 读回。H5 实跑证据仅覆盖 Item 与 Product controller 的读写分离。',[],[
    sc('Receipt scope','只接到 Item',[['收到','OwnedExternalItemV8 · 一个实例'],['能做','查持有、兼容、装备或按资格交易'],['Product controller','仍为独立的钱包']],'不会出现发行和 Product 生命周期按钮。',[a('看只接到 Cap'),a('在 Components 找 Item','I08.01/2','outline')],{...dark}),
    sc('Receipt scope','只接到 Product 控制',[['收到','ExternalItemAdminCapV8 与控制权'],['能做','按 Product 状态管理'],['既有 Item holders','逐个保持原归属']],'钱包不会因此得到旧 Item。当前 Maker 审核或其他资产仍按独立权限。',[a('回控制读回','I11.01/1'),back()],{actor:'受让钱包 C'}),
  ])
  journey('I11.03','受让后 Product 仍暂停或归档',native,'受让钱包 C','原 Product → 当前状态','准确展示受让后现状；不借控制交割复活商品。','v8 transfer_external_item_control_v8 未更改 lifecycle；归档交接是否在产品 UI 开放待决。',[],[
    sc('Product management','受让后仍 Paused',[['Product','同一对象'],['Controller','C'],['Lifecycle','Paused'],['Item holders','不变']],'可先审 Resume，再决定是否新发。',[stop('Review issuance'),a('审核恢复'),a('查归档边界','I11.03/3','outline')]),
    sc('Resume Product · 原 v8 审核','相同 Product 和 Cap',[['Product / Cap','接手后同一对对象'],['Owner / epoch','C / e + 1'],['费用','原钱包实际报价']],'当前控制者确认 Paused → Active；既发 Item 不移动。',[a('读回当前状态','I11.01/2'),back('Cancel')]),
    sc('Product history','受让后仍 Archived',[['Product','同一对象'],['Controller','按精确回执读回'],['Lifecycle','Archived'],['既有 Item','保持各自持有人']],'源合约的控制交接没有状态修改；产品是否提供归档转让入口须确认。',[stop('Resume issuance'),stop('Review issuance'),a('读原回执','I11.01/1','outline')],{warning:true}),
  ])

  const uploadedSoul = 'SOUL-00102'
  const uploadedMaker = 'MAKER-00104 · V1'
  const uploadedItem = 'ITEM-00109'
  const uploadedWardrobe = '#/so/wardrobe/' + uploadedSoul
  journey('I08.07','自上传 Soul · 永久衣柜与同源发行',obs,'OC Owner','#/so/mine/souls','从新建 Soul 开启衣柜，发布其绑定的准确来源，接收并保存一件兼容装备。','ffcd748，2026-11-15 浏览器实跑。Slot 键由每次创建生成，界面用 Signal 名称识别。',[
    evidence('01-permanent-wardrobe-review.jpg','nov15-uploaded'),evidence('04-issued-item-equipped-after-reload.jpg','nov15-uploaded'),evidence('05-empty-slot-wardrobe-still-enabled.jpg','nov15-uploaded'),
  ],[
    sc('My Souls','新建自上传 Soul',[['Soul',uploadedSoul],['Holder','OC Owner'],['Owned 卡片','Manage / Sell']],'从 Manage 进入同一 Soul，选择 Set up wardrobe。',[a('Manage → Set up wardrobe')],dark),
    sc('Review uploaded wardrobe','永久开启确认',[['Soul',uploadedSoul],['Original cover','Retained'],['Equipment Parts','Signal'],['费用','存储 0.04 + 开启 0.06 demo USDC']],'取消后此 Soul 仍未开启。恢复原请求再确认，之后槽可以清空，衣柜持续可用。',[a('Create Soul equipment → 确认'),a('返回 Soul','I08.07/1','outline')],{...dark,route:'#/so/wardrobe-setup/'+uploadedSoul}),
    sc('Publish a reusable Maker version','Private source',[['Soul',uploadedSoul],['Bound release',uploadedMaker],['Owner','OC Owner']],'在同一衣柜发布准确的已绑定来源后，外部作者可为 Signal 上传兼容 PNG。',[a('Publish wardrobe source')],{...dark,route:uploadedWardrobe}),
    sc('Issue owned Item','Wallet review',[['Item Product','PRODUCT-00107'],['Maker release',uploadedMaker],['Target Part','Signal'],['Recipient','OC Owner']],'Market Buyer 发布对齐的 PNG，独立签发给 OC Owner。',[a('Approve and continue → 收件')],{actor:'Market Buyer',route:request('REQ-00108'),art:teal}),
    sc('Item detail','OC Owner 持有',[['Item ID',uploadedItem],['Product','PRODUCT-00107'],['Source',uploadedMaker],['Holder','OC Owner']],'从 Components 打开该 Item，进入同一自上传 Soul 的衣柜。',[a('J02 Uploaded Receiver · Wardrobe')],{...dark,route:item(uploadedItem)}),
    sc('Current equipped appearance','刷新后已穿戴',[['Soul',uploadedSoul],['Signal',uploadedItem],['Revision','2']],'卸下时 Item 回到未占用状态。',[a('Unequip Signal')],{...dark,route:uploadedWardrobe+'/'+uploadedItem}),
    sc('Current equipped appearance','空槽，衣柜仍开启',[['Soul',uploadedSoul],['Signal','Empty'],['Item holder','OC Owner'],['Revision','3']],'重进同一 Soul 仍可打开衣柜。',[a('回同一 Soul','I08.07/1','outline')],{...dark,route:uploadedWardrobe}),
  ])
  journey('I08.08','Maker V2 发布后 · V1 Soul 仍换装',obs,'OC Owner',wardrobe,'用分别到账的 V1 Gear 与 V2 Body 核对适配和实际可用结果。','ffcd748，2026-11-15 浏览器实跑。此分支查组件，Pack 边界交 04、07、08。',[
    evidence('02-v2-body-blocked-on-v1.jpg','nov15-version'),evidence('03-v1-gear-equipped-after-v2-release.jpg','nov15-version'),
  ],[
    sc('Item detail','V2 实例在钱包',[['Item ID','ITEM-00109'],['Product','PRODUCT-00107'],['Source','MAKER-TINY · V2'],['Slot','Body']],'旧 Soul 仍绑定 V1，V2 实例的有效持有不提供 V1 穿戴入口。',[a('查看 V1 Body 槽')],{...dark,route:item('ITEM-00109')}),
    sc('Inventory · Body','Different Maker or release',[['Target Soul','SOUL-DEMO-TINY'],['Bound release','MAKER-TINY · V1'],['Candidate','ITEM-00109 · V2']],'同为 Body 也要匹配发布版本。返回收件钱包，打开精确 V1 实例。',[stop('Select Style'),a('回 Components 选 V1 Gear')],dark),
    sc('Item detail','V1 兼容实例',[['Item ID','ITEM-00104'],['Product','PRODUCT-00102'],['Source','MAKER-TINY · V1'],['Slot','Gear']],'由 Item 进入同一只旧 Soul，选择样式并保存。',[a('Wardrobe → Select Style → Equip')],{...dark,route:item('ITEM-00104')}),
    sc('Current equipped appearance','刷新确认 V1 实装',[['Soul','SOUL-DEMO-TINY'],['Bound release','MAKER-TINY · V1'],['Gear','ITEM-00104'],['Revision','2']],'Maker 发布 V2 之后，该 Soul 的 V1 Gear 实际可用。',[a('再核对 V2 禁装','I08.08/2','outline')],dark),
  ])
  journey('I03.05','旧版准入撤销 · 已装、卸下、出售',old,'Maker Creator',product('PRODUCT-00102'),'沿同一 Product 和 Item 查撤销前后以及买卖双方的读回。','05c0cea，2026-11-15 浏览器实跑。候选迁移分歧另见 I03.04。',[
    evidence('02-revoked-item-still-equipped.jpg','nov15-revoke'),evidence('03-revoked-item-reequip-blocked.jpg','nov15-revoke'),
    evidence('04-buyer-warned-at-review.jpg','nov15-revoke'),evidence('05-buyer-holds-same-revoked-item.jpg','nov15-revoke'),
  ],[
    sc('Product admission','Revoked',[['Product','PRODUCT-00102'],['Action','REQ-00107'],['Product controller','OC Owner'],['Issued','1']],'Maker Creator 撤销准确 Product 后，控制者新发被禁用。',[a('切 OC Owner 读取已穿戴')]),
    sc('Current equipped appearance','刷新仍装备',[['Soul','SOUL-DEMO-TINY'],['Gear','ITEM-00105'],['Revision','2']],'旧穿戴保留，持有人仍能卸下。',[a('Unequip Gear')],{...dark,actor:'OC Owner',route:wardrobe}),
    sc('Inventory · Gear','卸下后禁重新放置',[['Item ID','ITEM-00105'],['Holder','OC Owner'],['Revision','3']],'同一实例可挂牌。确认挂牌后从买方打开组件市场。',[stop('Select Style'),a('Item details → List Component')],{...dark,actor:'OC Owner',route:wardrobe}),
    sc('Review purchase','交易可继续，穿戴限制显示',[['Object ID','ITEM-00105'],['Item Product','PRODUCT-00102'],['Buyer pays','10.00 demo USDC']],'签名后交付同一实例。',[a('Prepare purchase request → 确认')],{...dark,actor:'Market Buyer',route:item('ITEM-00105')}),
    sc('Item detail','买方刷新到账',[['Item ID','ITEM-00105'],['Holder','Market Buyer'],['Product controller','OC Owner'],['Admission','Revoked']],'买方仍见放置限制。卖方刷新后 Components 无该件，Product 仍由 OC Owner 控制。',[a('查看旧撤销迁移','I03.04/1','outline')],{...dark,actor:'Market Buyer',route:item('ITEM-00105')}),
  ])

  const relayProduct = 'PRODUCT-00102'
  const relayItem = 'ITEM-00104'
  const relayReceipt = 'REQ-00103'
  const relayWardrobe = wardrobe + '/' + relayItem
  const relayHeld = held(relayProduct,relayItem)
  const relaySoul = [['Soul ID','SOUL-DEMO-TINY'],['Maker release','MAKER-TINY · V1'],['Part','Gear'],['Item ID',relayItem]]
  const relayEvidence = file => evidence(file,'nov17-wardrobe-handoff')
  journey('I08.09','第三方发行 → 收件 → 转入同一衣柜','设计原型 · 11-17 冻结 H5 实跑','Market Buyer',studio,
    '发出准确 Product 的兼容装备，切收件钱包找到与原回执相同的 Item，再选择试穿、收纳或实装。',
    '集成冻结 fa692e8 的操作与截图见 11-17 实跑记录。I08.01 和 I08.07 保留各自构建的历史行为。',
    [relayEvidence('02-issue-signing.jpg'),relayEvidence('04-recipient-and-compatible-soul.jpg'),relayEvidence('06-stored-after-reload.jpg'),relayEvidence('07-same-soul-equipped-after-reload.jpg')],[
    sc('Item Studio','External Item',[...version,['Product name','November Amber Relay'],['上传 PNG','signal-amber.png']],'在发布的 V1 Gear 上传同尺寸图层，审核、确认存储和发布，得到发行数为 0 的 Product。',[a('Review Item Product → 发布')],{route:studio}),
    sc('Issue owned Item','Wallet review',issue(relayProduct,'OC Owner'),'先核对准确 Product、Release、Part 和收件钱包，确认后发行数 0 → 1。',[a('Approve and continue')],{route:request(relayReceipt)}),
    sc('Issue owned Item · Success','Checked receipt',[['Item Product',relayProduct],['Delivered asset',relayItem],['Issued to','OC Owner']],'发行回执由 Market Buyer 查阅。连接 OC Owner 后在 Components 找新 Item。',[a('切 OC Owner → Wallet Components')],{route:request(relayReceipt)}),
    sc('Equipment compatibility','兼容 Soul',relayHeld,'打开同一 Item。V1 Gear 可进入未挂牌的 TINY Starfarer，选中此项时仍归钱包。',[a('TINY Starfarer · Wardrobe'),a('无兼容 Soul','I08.03/1','outline')],{...dark,actor:'OC Owner',route:item(relayItem)}),
    sc('Select component Style and color','钱包仍持有',relaySoul,'试穿是预览。Store in wardrobe 只收纳。Transfer & equip 将实例归入此 Soul 并立即穿戴。',[a('Try component'),a('Store in wardrobe','I08.09/7','outline'),a('Transfer & equip','I08.09/9','outline')],{...dark,actor:'OC Owner',route:relayWardrobe}),
    sc('Try-on','Unsaved preview',[...relaySoul,['Custody','Wallet Components']],'预览保留 Gear 原状态。取消回到选样，也可返回同一件的收纳或转入穿戴。',[a('回到该 Item','I08.09/5'),stop('Replace selected')],{...dark,actor:'OC Owner',route:relayWardrobe}),
    sc('Store Item in Soul wardrobe','库存变动确认',[...relaySoul,['保存后位置','这只 Soul 的衣柜收纳'],['请求费用','0.00 demo USDC']],'确认后从钱包库存转入同一 Soul。收纳状态随 Soul 交付。',[a('Review inventory move → 确认'),a('Cancel','I08.09/5','outline')],{...dark,actor:'OC Owner',route:relayWardrobe}),
    sc('Soul wardrobe inventory','Stored',[...relaySoul,['Wallet Components','该实例已转出'],['Current Gear','原选择保持']],'刷新后同一 Item 在收纳，可选款穿戴。',[a('Select Style → Equip component'),a('Return to wallet','I08.09/10','outline')],{...dark,actor:'OC Owner',route:relayWardrobe}),
    sc('Current equipped appearance','Worn in gear',[...relaySoul,['Custody','Soul wardrobe'],['保存装备','0.02 demo USDC']],'从 Owned → Manage 回到同一 Soul，刷新仍是该实例。卸下回衣柜收纳，单独取回才进钱包。',[a('Unequip Gear → 衣柜收纳','I08.09/8'),a('Return to wallet','I08.09/10','outline')],{...dark,actor:'OC Owner',route:relayWardrobe}),
    sc('Return Item to wallet','库存变动确认',[...relaySoul,['保存后位置','OC Owner 的 Wallet Components']],'确认后从衣柜移出，仍是同一 Item。若仍穿戴，也会从当前槽卸下。',[a('Review inventory move → 确认'),a('Cancel','I08.09/8','outline')],{...dark,actor:'OC Owner',route:relayWardrobe}),
    sc('My Souls → Components','取回原 Item',relayHeld,'此项已经回 OC Owner 钱包。Product 历史发行仍为 1。',[a('打开同一 Item','I08.09/4','outline')],{...dark,actor:'OC Owner',route:components}),
  ])

  window.atlas = out
})()
