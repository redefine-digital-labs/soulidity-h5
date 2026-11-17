const layers = ['base-background.png','body-a.png','base-face.png','base-mouth.png','base-eye.png','base-hair.png']
export const art = {
  external:{files:['gear-c.png'],label:'Expedition Signal · 原 H5 的 Gear PNG'},
  pack:{files:['signal-teal.png'],label:'Integrated Teal Gear · 原 H5 的透明 PNG'},
  equipped:{files:[...layers,'gear-c.png'],label:'TINY V1 · 已装 Expedition Signal'},
  tealItem:{files:['signal-teal.png'],label:'Teal signal · 独立 Item 的原 PNG'},
  tealWorn:{files:[...layers,'signal-teal.png'],label:'TINY V1 · Gear 穿戴 Teal signal'},
  packed:{files:[...layers,'signal-teal.png'],label:'TINY V1 · 已选 Integrated Teal Gear'},
  empty:{files:layers,label:'TINY V1 · Gear 空，固定图层保留'},
}

const H = '历史 H5 05c0cea 实跑参照 · 交互原型'
const R = '历史 H5 05c0cea 实现参照 · 此分支未实跑'
const S = '原协议或 fresh v8 源码依据 · 候选交互'
const C = '本地候选 ffcd748 参照 · 待新冻结验收'
const D = '设计待决 · 权限及支付保持关闭'
const maker = 'Maker Creator'
const author = 'OC Owner · Product 控制者'
const wearer = 'Market Buyer · Item 持有人'
const packAuthor = 'NFT Holder · Pack 作者'
const source = 'MAKER-TINY · V1'
const item = 'ITEM-00103'
const soul = 'SOUL-00105'
const product = 'PRODUCT-DEMO-SIGNAL'
const pack = 'PACK-00105'
const pendingQueue = '?journey=06-reviewer#/ac/items/MAKER-TINY/v1'
const productRoute = '/ac/product/'+product
const packRoute = '/ac/pack/'+pack
const studio = '/ac/packs/MAKER-TINY/v1'
const requests = '/requests'
const wardrobe = '/so/wardrobe/'+soul
const components = '/so/mine/components'
const packWardrobe = '/so/wardrobe/SOUL-DEMO-TINY/'+pack
const ps = (id=product,version=source) => [['Product',id],['Maker release',version],['Target Part','Gear']]
const pk = [['Pack release',pack],['Maker release',source],['Target Parts','Gear']]
const worn = [['Soul',soul],['Item',item],['Maker release',source],['Slot','Gear']]
const go = (label,to,kind='') => ({label,to,kind})
const btn = (label,to) => go(label,to,'primary')
const lock = label => ({label})
const screen = (id,label,title,notice,rows,actions,options={}) => ({id,label,title,notice,rows,actions,...options})
const scene = (id,title,basis,wallet,route,goal,check,screens) => ({id,title,basis,wallet,route,goal,check,screens})

function packApproval(id, title, price, acquisition, basis, pass, evidence) {
  return scene(id,title,basis,maker,pendingQueue,'以母 Maker 当前控制权审核精确 Pack。获得资格后在匹配的已有 Soul 真正应用 Style。',
    '验收：Pack 准入仅改变该 Release 的可用性。审核人不获 Pass，购买/领取/读取内含资格与使用分开。',[
      screen('queue','待审入口','按母版找待审 Pack','从作者的发布回执进入准确 Release。固定 V1，按 ID 而非名称匹配。',pk,
        [btn('打开作者提交的 Pack','material')],{route:studio}),
      screen('material','素材与范围','核对实际 PNG 和 Gear','PNG、Style、父版与 Gear 都一致才进入签名。', [...pk,['提交钱包',packAuthor],['访问方式',price]],
        [btn('Review Pack admission','sign'),go('返回待审入口','queue')],{route:packRoute,art:'pack',evidence:basis===H?'20-pack-material-390.png':undefined}),
      screen('sign','最终签名','Admit Pack to Maker','签名只授予此 Release 对 V1 的准入。审核费和玩家访问费各自结算。',
        [...pk,['审核钱包',maker],['模拟审核费','0.03 demo USDC'],['访问条件',price]],
        [btn('Approve and continue','confirmed'),go('Cancel review','B04.06/cancelled'),go('签名拒绝或未知','B04.06/declined')],{route:requests,evidence:basis===H?'21-pack-sign-390.png':undefined}),
      screen('confirmed','审核读回','已准入 · 等待接续玩家','核对同一 Pack 和版本，审核人未获得 Pass。', [...pk,['状态','Published · 已准入'],['审核钱包 Pass','无新增']],
        [btn('切 OC Owner 查看报价或资格','acquire'),go('查看重复审批拦截','B04.05/readback')],{route:requests,tone:'success',evidence:basis===H?'32-pack-already-admitted-1440.png':undefined}),
      screen('acquire','玩家取得资格','取得准确 Release 的资格','取得资格后 Style 尚未进入当前 Gear；Complete 的费用及次数在 Player 另审。',
        [...pk,['当前钱包','OC Owner'],['访问条件',price]],[btn(acquisition,'attach')],{route:'/so/pack/'+pack,wallet:'OC Owner · 领取／购买人'}),
      screen('attach','同一 Soul 附加','把 Pack 定义附加到 V1 衣柜','持有的资格跟钱包。定义附加属于当前 Soul 的装备状态。',
        [...pk,['钱包权益',pass],['Soul','SOUL-DEMO-TINY · TINY Starfarer']],
        [btn('Attach Pack definition，然后选择 Gear','applied'),go('查看 V2 不兼容','I10.03/check')],{route:packWardrobe,wallet:'OC Owner · Soul 持有人'}),
      screen('applied','实际使用','Gear · Integrated Teal Gear','复查同一 Soul 的当前装备，Pack 资格仍在原钱包。', [...pk,['Soul','SOUL-DEMO-TINY'],['当前 Gear','Integrated Teal Gear'],['钱包权益',pass]],
        [go('回准确 Pack','material'),go('查看暂停购买与旧权益','B04.09/paused')],{route:packWardrobe,wallet:'OC Owner · Soul 持有人',art:'packed',tone:'success',evidence}),
    ])
}

function gate(id,title,basis,wallet,route,goal,rows,notice,blocked,actions,options={}) {
  return scene(id,title,basis,wallet,route,goal,'验收：阻断动作无成功回执，无新增付款或权利，下一步保留准确对象。',[
    screen('check','核对与门禁',title,notice,rows,[lock(blocked),...actions],{tone:'warning',...options}),
  ])
}

const packCases = [
  packApproval('B04.01','外部付费 Pack · 准入到实际装备','4.50 demo USDC · 一次购买','Review Pack purchase',H,'PASS-00108','23-pack-style-applied-390.png'),
  packApproval('B04.02','免费 Pack · 准入到免费领取','免费领取 · 没有购买价','Claim free Pack',R,'同钱包免费 Pass · 以实际回执为准'),
  packApproval('B04.03','内含 Pack · 准入到资格读回','内含于精确 Maker 资格','读取本版本 Maker 资格',R,'H5 内含资格 · 不模拟额外 Pass'),
  gate('B04.04','独立 Pack 作者打开 Maker 审核',H,packAuthor,requests,'排除把发布权当准入权。',[...pk,['当前权限','只持 Pack 作者权'],['原请求签名人',maker]],
    '原请求只允许准备请求的 Maker 钱包继续。详情待审，市场不能买。','Approve and continue',[btn('切回 Maker Creator','B04.01/sign')]),
  scene('B04.05','已准入 Pack · 重复审批',H,maker,packRoute,'读取现有结果，核对没有第二次准入。','验收：同一 Release 不出现第二次准入，原签名仍为一条回执。',[
    screen('readback','终态','此 Pack 已准入','回到原 Release。当前状态 Published，作者可按策略开放访问。',[...pk,['原请求','REQ-00106'],['准入回执','1'],['重复准入费用','0']],
      [lock('再次准入'),btn('查看原确认结果','receipt')],{evidence:'32-pack-already-admitted-1440.png',art:'pack'}),
    screen('receipt','原回执','Admit Pack to Maker · Success','准入收据供 Maker 读回。Pass 仍由后续玩家独立取得。',[...pk,['原请求','REQ-00106'],['已确认','1 / 1']],
      [btn('回 Pack','readback'),go('回待审入口','B04.01/queue')],{route:requests,tone:'success'}),
  ]),
  scene('B04.06','Pack 拒签、取消或未知的同请求恢复',H,maker,requests,'分开显示未签和已签待查。拒签只影响当前请求。',
    '验收：保留同一请求和精确 Pack。未签可续审或退出，已签未知须先查原签名，只有一条成功回执。',[
    screen('declined','拒签','Signature declined','Pack 仍待审，未发生确认扣费。',[...pk,['请求','REQ-00106'],['收据','0']],
      [btn('Resume original request','B04.01/sign'),go('看取消状态','cancelled'),go('看结果未知','unknown')],{tone:'warning',evidence:'30-pack-declined-390.png'}),
    screen('cancelled','取消','Review cancelled','退出准备中的审核，Pack 仍待审；本画面沿用 H5 通用取消态。',[...pk,['请求','REQ-00106'],['收据','0']],
      [btn('Resume original request','B04.01/sign'),go('回待审素材','B04.01/material')],{tone:'warning'}),
    screen('unknown','已签未知','Result unknown','刷新保留签名标识。先查原请求，再以读回决定下一步。',[...pk,['原签名','REQ-00106/1/1'],['已读回','0 / 1']],
      [btn('Query original transaction','B04.05/receipt'),lock('停止并重发')],{tone:'warning',evidence:'31-pack-unknown-390.png'}),
  ]),
  gate('B04.07','Pack 的父版本、对象或证明不匹配',S,maker,studio,'分开精确版本错误和来源证据错误。',
    [['当前母版',source],['提交的父版','MAKER-TINY · V2'],['对象核对','Release ID、Root 与内容承诺'],['候选证明','Style 注册表须封存']],
    '同名 Pack、草稿或不同内容承诺不产生准入。H5 仅模拟精确 Maker/版本；缺原生 proof 时等待源端核对。','Review Pack admission',
    [btn('返回正确的发布回执','B04.01/material')]),
  scene('B04.08','Maker 撤销 Pack 准入 · fresh v8 候选',S,maker,packRoute,'明确治理撤销、Pack 生命周期与钱包 Pass 各自的归属。',
    '验收：当前 Maker 管理权、精确 Pack 注册项及 revision 可校验。无冻结候选或可信读回时保留阻断。',[
    screen('review','候选确认','撤销 Pack 注册准入','此为 fresh v8 候选。撤销注册项与作者的暂停/归档分开。生产按钮以部署证据为准。',[...pk,['注册项','Active → Revoked'],['费用','以原生签名报价为准']],
      [go('预览撤销后的候选读回','result','danger'),lock('签署真实撤销'),go('返回已准入 Pack','B04.05/readback')],{tone:'warning'}),
    screen('result','候选读回','准入撤销 · Pass 仍有原凭证','新取权或新选用须过实时准入。旧已完成资产、已有安装的可读性与 holder 退出按原协议/读回核对；保护 PNG 不承诺可继续解密。',
      [...pk,['Pass','历史对象保留'],['新选择／新 proof','不通过'],['旧安装','以原 holder、实际锁和退出路径检查']],
      [go('对比 H5 仅暂停购买','B04.09/paused'),go('核对谱系冲突','B04.11/check')],{route:packWardrobe,wallet:'OC Owner · 原 Pass 持有人',tone:'warning'}),
  ]),
  scene('B04.09','Pack 作者暂停报价与旧 Pass 对照',H,packAuthor,packRoute,'把停售、有效 Pass 和 Maker 的准入分开。',
    '验收：未持有人不能新购，原 pass 仍可在 H5 的准确版本附加并用 Style；本案没有治理撤销。',[
    screen('paused','报价暂停','New claims paused','由 Pack 作者暂停新增购买。Maker 审核人的权限不能替代作者报价控制。',[...pk,['报价','Paused'],['Maker 准入','Published']],
      [btn('切原持有人看 Pass','holder'),go('恢复报价的读回','resumed')],{evidence:'22-pack-held-pass-paused-1440.png'}),
    screen('holder','原凭证','Access held','持有人仍可进入同一 Soul 并应用 Pack 样式。',[...pk,['原 Pass','PASS-00108'],['新购买','关闭']],
      [btn('打开同一衣柜','B04.01/applied')],{route:'/so/pack/'+pack,wallet:'OC Owner · Pass 持有人',evidence:'22-pack-held-pass-paused-1440.png'}),
    screen('resumed','恢复报价','新购买可用','恢复的是原报价路径，旧 Pass 未重签。',[...pk,['报价','Active'],['历史 Pass','不重置']],
      [btn('打开玩家报价','B04.01/acquire')],{route:'/so/pack/'+pack,tone:'success'}),
  ]),
  gate('B04.10','Pack 退回意见与拒签分离',D,maker,packRoute,'在产品政策确定前不产生虚构拒绝终态。',[...pk,['目前真实状态','Awaiting Maker admission'],['可确认动作','签名拒绝／取消原请求']],
    '若需要审核决定、理由或作者重提入口，须确认授权、通知和重提政策。当前无已确认业务拒绝回执。','记录正式拒绝',[go('查看已支持的拒签路径','B04.06/declined')]),
  gate('B04.11','Maker 换控制者后的 Pack 权益',D,'旧控制者／新控制者',packRoute,'选择准确协议谱系再给出下一步。',
    [['旧 v5 指南','owner epoch 改变后新领取和使用阻断，旧 Pass 保留'],['fresh v8 Runtime','epoch 用于授权写入，兼容与 Pass 身份不含 epoch'],['当前 H5','无此真实控制权转移']],
    '先核实链、精确 Root 和运行时谱系。新的控制权不转移原用户钱包的 Pass。','按通用规则恢复',[go('查看 fresh v8 撤销候选','B04.08/review')]),
]

const directPack = scene('B04.12','候选 Pack 直接发布与买家接续',C,packAuthor,'/ac/packs/MAKER-TINY/v1',
  'Pack 作者从原 Studio 发布兼容的公开版本，再由玩家用准确 Release 取得资格。',
  '验收：保存发布、购买和实际应用三个结果。旧审核入口退役须核对现存 pending、未知与成功的请求。',[
    screen('publish','发布范围','Expansion Pack Studio','核对 V1、Gear、素材和报价。根据公开版规则发布。',[
      ['候选母版','MAKER-TINY · V1'],['部位','Gear'],['发布者','NFT Holder'],['方式','一次购买'],
    ],[btn('查看发布读回','receipt'),go('查看旧审核历史','B04.01/material')],{art:'pack'}),
    screen('receipt','发布读回','Pack 发布回执','交给买家准确的 Pack ID 和母版；Studio 继续用于作者管理。',[
      ['08 夹具','PACK-00102 · MAKER-TINY V1'],['买家入口','同一 Pack 详情'],['资格','此时买家尚未购买'],
    ],[btn('打开买家 Pack 入口','player'),go('查看暂停报价','B04.09/paused')],{tone:'success'}),
    screen('player','玩家接续','购买、选择、应用','先看报价，再单独保存选择。付费未选、已选未提交和已装备分别读回。',[
      ['08 夹具 Pass','PASS-00104'],['08 夹具 Soul','SOUL-00108'],['购买钱包','Market Buyer'],
    ],[go('对照历史 Pack 装备画面','B04.01/applied'),go('查看出售交接','B04.13/seller')],{route:'/so/pack/PACK-00102',wallet:'Market Buyer'}),
  ])

const sellPackSoul = scene('B04.13','售出用过付费 Pack 的 Soul',D,'卖家 A → 买家 B','/so/mine',
  '交割明确写出同一 Soul 的范围和双方钱包的 Pack 权益。',
  '验收：使用、卸下、挂牌、成交、双方刷新都对同一 Soul，记录 Pass／附加／已装／重用各自结果。',[
    screen('seller','卖方核对','核对当前装扮与交割预览','从 Owned 进入 Manage 看当前 Gear 和准确 Pass。回同一 Soul 的 Sell 查看实际交付。',[
      ['权益','钱包 Pass'],['装备','当前 Gear 与附加定义分别记录'],['Soul','交割前固定同一 ID'],
    ],[btn('查看交割范围','offer')],{art:'packed'}),
    screen('offer','挂牌范围','Sell · 核对交割范围','按冻结政策说明哪些需要卸下、哪些随 Soul、哪些依旧在卖方钱包。范围未确定时保留待决。',[
      ['报价与费用','由 18 签名前核对'],['已装样式','向 07 确认当前装备与卸下'],['Pack 买方重用','须查买方自身资格'],
    ],[go('预览成交后的双方读回','buyer'),lock('提交待决交割')],{tone:'warning'}),
    screen('buyer','双方读回','同一 Soul 交割与使用','09 从买方 Owned 打开同 ID 的已有衣柜，07 核对当前层与可选项。卖方刷新核旧权限和 Pass。',[
      ['买方','核自身资格与实际选用'],['卖方','核原钱包 Pass 与管理权限'],['永久衣柜','沿用已经开启的状态'],
    ],[go('返回卖方交割核对','seller')],{wallet:'买家 B／卖家 A'}),
  ])

function externalApproval(id,title,version,pid,action,request,signEvidence,receiptEvidence) {
  const scope = ps(pid,'MAKER-TINY · '+version)
  return scene(id,title,H,maker,pendingQueue,'核对已有 Product 的控制者、准确版本和 Gear，按历史版策略授权。',
    '验收：准入回执对应同一 Product；发行由 Product 控制者另做，Item 资产只交指定钱包。',[
    screen('material','同版待审','Item Studio · 核对准入目标','固定母版及版本，核对同名记录的完整 ID 和 PNG。',scope,
      [btn(action,'sign'),go('查看同名版本隔离','I10.03/check')],{art:'external',evidence:version==='V1'?'05-pending-art-and-scope-1440.png':undefined}),
    screen('sign','精确签名',action,'复核 Product、V1/V2 和 Gear。取消、拒签或签后未知从原请求接续。',
      [...scope,['历史请求',request],['签名人',maker]],
      [btn('Approve and continue','receipt'),go('取消或恢复','I04.06/cancelled')],{route:requests,evidence:signEvidence}),
    screen('receipt','批准读回','Open Item Product','核对 Product 权限状态与独立发放。此时还没有发给玩家的 Item。',
      [...scope,['准入状态',version==='V1'?'Open':'Certified'],['新发 Item','0']],
      [btn('对照新版发行与穿戴','I04.08/issue')],{route:productRoute,tone:'success',evidence:receiptEvidence}),
  ])
}
const itemApprovalCases = [
  externalApproval('I04.01','历史 Open 准入与 Product 读回','V1',product,'Review open admission','REQ-00101','07-approve-390.png','09-open-handoff-390.png'),
  externalApproval('I04.02','历史 Certified-only 准入','V2','PRODUCT-00115','Review certified admission','REQ-00119','33-certified-sign-390.png','35-certified-readback-390.png'),
  gate('I04.03','发布者打开他人准入请求',H,author,requests,'换钱包后准确请求保持待审。',ps(),
    '当前钱包持有 Product 控制权，原签名属于 Maker 钱包。','Approve and continue',[btn('切回原审核钱包','I04.01/sign')],{evidence:'08-author-cannot-sign-390.png'}),
  scene('I04.04','同一钱包兼任 Product 与 Maker 控制者',H,maker,productRoute,'在历史版按实际控制权审定。',
    '验收：同一钱包从待审签至 Open。兼任不产生额外 Item。',[
      screen('result','同钱包准入读回','Open · Maker Creator', '这张画面来自单独的历史账本。',ps('PRODUCT-00102'),
        [go('对照异钱包','I04.03/check')],{evidence:'28-same-wallet-open-long-title-390.png',tone:'success'}),
    ]),
  gate('I04.05','已准入 Product 重复操作',H,maker,productRoute,'读取已有准入结果。',ps(),
    'Open 或 Certified 只对本对象生效。重复进入原结果页保留同一读回。','重复签准入',[btn('查看 Open 读回','I04.01/receipt')]),
  scene('I04.06','准入请求取消与恢复',H,maker,requests,'查回原请求而不重复创建。',
    '验收：零成功回执的取消态不会改变 Product，未知阶段须先查，恢复绑定同一对象。',[
      screen('cancelled','未签退出','Review cancelled','Product 仍 Pending，原请求可继续。',ps(),
        [btn('Resume original request','I04.01/sign'),go('看确认失败读回','failed')],{evidence:'29-approval-cancelled-390.png',tone:'warning'}),
      screen('failed','确认失败','Certify External Product · Failed','V2 认证的确认失败保留原请求，确认旧阶段未成功才恢复。',ps('PRODUCT-00115','MAKER-TINY · V2'),
        [btn('返回原认证签名','I04.02/sign')],{evidence:'34-certified-failed-390.png',tone:'warning'}),
    ]),
  gate('I04.07','陈旧 Product 请求',H,maker,requests,'显示变化的引用与可用处理。',ps('PRODUCT-00115','MAKER-TINY · V2'),
    '发布者在签名前改变 Product 状态，原报价失效。重新审核准确状态后再准备签名。','签署陈旧请求',
    [btn('Review updated quote','I04.02/material')],{evidence:'24-stale-request-recovery-390.png'}),
  scene('I04.08','候选作者直发到既有衣柜',C,'Market Buyer · Product 控制者','/ac/items/MAKER-TINY/v1','兼容发布后把独立 Item 发给另一钱包，接手者在合格 Soul 实际装备。',
    '验收：候选新建 Product 可直发。核对发布、发行、收件及当前 Gear 四处 ID；按 05/07 的冻结读回取证。',[
      screen('publish','选择来源并发布','Item Studio · External Item','精确公开的 Maker 版本、Slot 和有效 PNG 通过后发布 Product 定义。',ps('PRODUCT-00110'),
        [btn('打开同一 Product 查看发行','issue'),go('换不兼容目标','I10.01/check')],{art:'tealItem'}),
      screen('issue','指定独立 Item 收件人','Review issuance','Product 控制者核对收件钱包、Gear 与发行费，确认后再切收件钱包。',[
        ...ps('PRODUCT-00110'),['05 夹具收件人','OC Owner'],['模拟发行费','0.04 demo USDC'],
      ],[btn('切 OC Owner 到 Components','owned')],{route:'/ac/product/PRODUCT-00110'}),
      screen('owned','切收件钱包','Components · ITEM-00112','打开同一 Item 再到同一个合格 Soul。当前 holder 与 Product 控制者各自显示。',[
        ['Product','PRODUCT-00110'],['Item','ITEM-00112'],['Holder','OC Owner'],['Soul','SOUL-DEMO-TINY'],
      ],[btn('查看 Gear 应用与刷新','equipped')],{route:components,wallet:'OC Owner'}),
      screen('equipped','实际穿戴读回','当前 Gear 持有同一 Item','Gear 槽选择、应用并刷新，核对准确 Item 和 Soul。锁与挂牌由 07／17 接续。',[
        ['Soul','SOUL-DEMO-TINY'],['Gear','ITEM-00112'],['母版',source],
      ],[go('查看历史撤销与迁移对照','I05.01/check'),go('查看旧 Soul 在 V2 发布后','I10.03/old')],{route:'/so/wardrobe/SOUL-DEMO-TINY',wallet:'OC Owner',art:'tealWorn',tone:'success'}),
    ]),
  gate('I04.09','原生 Certified 缺精确 proof',S,maker,productRoute,'确认原生产谱系允许此动作。',ps(),
    '先核实际 Root、版本、部位、内容承诺、授权 Cap 和证明。源证据缺失时保留待审。','签署认证',[go('返回精确对象核对','I04.01/material')]),
]

const trace = [['Product','PRODUCT-00102'],['Item','ITEM-00105'],['Soul','SOUL-DEMO-TINY'],['Holder','OC Owner']]
const oldWardrobe = '/so/wardrobe/SOUL-DEMO-TINY/ITEM-00105'
const itemRevocationCases = [
  scene('I05.01','旧撤销记录进入直接发行候选',C,'Maker Creator → OC Owner',oldWardrobe,
    '核对旧准入的限制在新候选是否被保留。',
    'C03 阻塞：同一旧 Revoked 对象在本地候选可重新装入，并可新增发行。需确定迁移规则后复跑。',[
      screen('check','历史已装','撤销后仍显示当前 Gear','历史 H5 中先刷新，核对已装层和 Item 归属，之后从同一槽卸下。',trace,
        [btn('查看卸下后的历史状态','removed')],{art:'tealWorn',archive:'02-historical-revoked-retains-layer.jpg',build:'history'}),
      screen('removed','历史已卸','原 Item 留在钱包','历史 H5 中该 Item 既不能直接装回，也不能由旧 loadout 重装。',trace,
        [btn('对照同账本在候选读回','candidate'),go('看旧 loadout','I05.04/loadout')],{tone:'warning',archive:'03-historical-uninstalled-blocked.jpg',build:'history'}),
      screen('candidate','候选重装','候选允许旧 Revoked Item 重装','候选用新浏览器读入卸下后的同一演示账本。选样、装备、刷新均确认是原 Item。',trace,
        [go('查看发行入口读回','issue'),go('回历史阻断结果','removed')],{tone:'warning',art:'tealWorn',archive:'05-candidate-revoked-item-reinstalled.jpg'}),
      screen('issue','候选发行成功','旧 Product 可发行新 Item','切回 Product 控制者 Market Buyer，签名并查回执。原 Product 仍为 Revoked。',[...trace,['新交付','ITEM-00112 → OC Owner']],
        [go('回同一 Item 的重装结果','candidate')],{route:'/ac/product/PRODUCT-00102',wallet:'Market Buyer',tone:'warning',archive:'07-candidate-revoked-product-issued.jpg'}),
    ]),
  gate('I05.02','撤销后还未发行',R,maker,productRoute,'历史兼容限制仍应按准确 Product 查。',ps(),
    '历史 Product Revoked 且统计为零，复查发行和再次批准拦截；候选迁移规则另审。','Review issuance',[go('查候选迁移冲突','I05.01/check')]),
  gate('I05.03','已发未使用的 Item 遇到撤销',R,wearer,components,'从准确 Item 核对归属和可用性。',worn,
    '历史候选保留原 Item，未装的槽保持空，选样受历史准入限制。','Select Style',[go('查看已装后卸下的分支','I05.04/equipped')]),
  scene('I05.04','历史撤销已装层 · 卸下与 loadout',H,wearer,wardrobe,'撤销后仍能读回装备和正常退出。',
    '验收：同一持有人可卸下原层。原钱包保留同 Item，直接与 loadout 重装均无成功。',[
      screen('confirm','永久确认','Revoke Product admission','签名前核对准确目标、不可逆范围与演示费用。保持已装备层，阻断新装。',ps(),
        [go('查看撤销后穿戴读回','equipped','danger')],{route:requests,tone:'warning',evidence:'14-revoke-final-390.png',wallet:maker}),
      screen('equipped','持有人读回','既有 Gear 保留','从 Components 打开同一 Item，进入它所在的 Soul 的衣柜。其他槽可单独更换。',worn,
        [btn('查看卸下结果','removed')],{evidence:'16-revoked-gear-retained-1440.png',art:'equipped'}),
      screen('removed','卸下','Gear 空 · Item 仍在钱包','卸下后原 Item 在 Components，当前 Gear 为空。重新选择受撤销限制。',worn,
        [lock('Select Style'),btn('打开旧 loadout','loadout')],{art:'empty'}),
      screen('loadout','私有搭配','旧 loadout 重装被拦','保留旧搭配记录。重新应用时校验此 Release 的撤销状态。',worn,
        [lock('Review equipment request'),go('返回当前 Gear','removed')],{tone:'warning'}),
    ]),
  gate('I05.05','历史待审退回与拒签',D,maker,productRoute,'历史待审留存政策与业务退回由产品决定。',ps(),
    '有原请求取消和钱包拒签，缺独立业务拒绝状态和重新提交规则。','记录正式拒绝',[go('查看历史取消和恢复','I04.06/cancelled')]),
  scene('I05.06','作者暂停、恢复与归档',C,author,productRoute,'同一 Product 暂停、恢复、归档分别检查持有人和新操作。',
    '验收：暂停阻断新发／新装，旧已装可读可卸。恢复核同一 ID。归档需独立读回终态。',[
      screen('pause','暂停范围','Pause Product','核对新发行、再选样与当前装备各自影响。',ps(),
        [btn('查看恢复后的能力','resume'),go('检查归档范围','archive')],{evidence:'11-pause-sign-390.png',build:'history'}),
      screen('resume','恢复','新发与重新选择能力','分别切 Product 控制者与持有钱包，核对同一 Product 和 Item。',ps(),
        [go('返回暂停范围','pause')],{tone:'success'}),
      screen('archive','归档','归档后的历史对象与退出','候选应核对发行、重新放置与恢复入口，保留历史 holder 与合法退出。',ps(),
        [go('返回 Product 状态核对','pause')],{tone:'warning'}),
    ]),
  gate('I05.07','撤销 Item 已锁、卸下或交割',D,wearer,components,'复验换持有人时的交易权限和准入。',trace,
    '已装实例须先查占用。已卸实例能否挂牌／成交由有效谱系的转移规则决定，成交后重查准入。','从已装状态直接转移',[go('查看卸下','I05.04/removed'),go('查看旧撤销迁移','I05.01/candidate')]),
]

const incompatibleCases = [
  gate('I10.01','未开放、固定 Part 或未发布来源',C,author,'/ac/items/MAKER-TINY/v1','在作者选来源和部位时尽早给出可纠正原因。',
    [['对象','尚无 Product 或 Item'],['先定位','精确已发布 Maker 版本'],['Part','只有已开放的兼容 Slot 可继续']],
    '未发布，整版未开放和精确 Part 为 Fixed 各有原因。更正目标或保留已有草稿。','Review Item Product',
    [btn('选公开兼容的 Slot','I04.08/publish'),go('查看历史禁用策略','I10.02/check')]),
  gate('I10.02','历史 V3 策略禁用 External',H,author,'/ac/items/MAKER-TINY/v3','复核候选前后行为的来源。',
    ps('草稿','MAKER-TINY · V3'),'历史构建可填 Gear 草稿但禁止发布。候选按公开版与槽规则判断。','Review Item Product',
    [btn('返回可发布的准确来源','I04.08/publish')],{evidence:'36-v3-disabled-390.png'}),
  scene('I10.03','同名跨版与旧 Soul 换装',H,'Maker Creator → OC Owner','/ac/items/MAKER-TINY/v1','Maker 发 V2 后，V1 Soul 保留原版对可用装备的判断。',
    '验收：固定版本和 ID。V1 正向实际换装与 V2 衣柜反向门禁均有证据。完整 V2 Pack→V1 Soul 待同夹具实跑。',[
      screen('check','查同名列表','V1 与 V2 独立列出 Product','对照完整 ID 与母版。同名不会改变筛选或资产绑定。',[
        ['母版','MAKER-TINY'],['V1','只列 V1 记录'],['V2','只列 V2 记录'],
      ],[btn('查看 V2 发布后旧 Soul','old'),go('看 V2 衣柜反向阻断','reverse')],{evidence:'03-queue-1440.png'}),
      screen('old','旧 Soul 正向穿戴','V2 发布后 V1 Gear 实装','Maker Creator 发布 V2 后，OC Owner 在旧 V1 Soul 实际装备同一发行实例。',trace,
        [go('看 V2 衣柜反向阻断','reverse'),go('核对其后的撤销','I05.01/check')],{route:oldWardrobe,art:'tealWorn',archive:'01-old-v1-soul-wears-after-v2.jpg',tone:'success'}),
      screen('reverse','V2 衣柜阻断','V2 Soul 不能用 V1 Item 或 Pack','V1 Item 显示不可选择。没有对应版的 Pack 附加入口。',[
        ['当前 Soul','SOUL-00121 · V2'],['Item 及 Pack 来源','V1'],
      ],[go('返回旧 Soul 正向结果','old')],{route:'/so/wardrobe/SOUL-00121',evidence:'25-v2-item-excluded-1440.png',tone:'warning'}),
    ]),
  gate('I10.04','Product 生命周期与重新选择',C,wearer,components,'读真实状态并给当前可用下一步。',trace,
    '历史 Pending 需原审核路径。候选 Paused 可恢复、Archived 可看历史，旧 Revoked 的迁移效果待确定。','使用不可用来源',
    [go('核对暂停和归档','I05.06/pause'),go('核对迁移风险','I05.01/check')]),
  gate('I10.05','无效 PNG 或缺失 Product',C,author,'/ac/items/MAKER-TINY/v1','在输入和发行两个入口分别保留原因。',[
    ['上传输入','检查 PNG 与准确画布尺寸'],['已有对象','缺 Product 时先刷新或核准确 ID'],
  ],'上传替换失败应保留可恢复草稿。缺 Product 阻断发行。','继续发行',[btn('返回作者流程','I04.08/publish')]),
  gate('I10.06','同版错 Part 与已有占用',C,wearer,wardrobe,'把错误 Part 和匹配 Part 已被占用的处理区分开。',worn,
    '错 Part 要换目标槽。独立 Item 由另一 Soul 占用时，去那个 Soul 解除后再回当前槽。','放入不适用的槽',
    [go('核对正确 Gear 实装','I04.08/equipped')]),
  gate('I10.07','挂牌限制改装',C,wearer,'/so/mine','通过正常交易入口处理挂牌限制。',worn,
    'Soul 挂牌时先到 Manage listing 检查能否撤单。Item 自身挂牌时到该 Item 的详情处理。','挂牌期间重新装备',
    [go('查看交割核对','B04.13/offer')]),
]

const newC03Basis = '产品规则 6942c3c · 冻结 H5 fa692e8'
const newC03Cases = [
  scene('I05.08','历史撤销 · 已装随 Soul 交割',newC03Basis,'OC Owner → Market Buyer','/so/mine/souls',
    '原 Revoked Item 随同一 Soul 保留当前穿戴。',
    '验收：卖家挂牌和买家确认展示同一 Gear 实例。成交并刷新后，买家看到相同 Item、Style 和精确 V1。',
    [
      screen('worn','卖家原穿戴','旧穿戴继续有效','从 Owned 进入同一 Soul 的 Wardrobe。Gear 仍引用该实例。',trace,
        [btn('回 Owned 并查看 Sell 交付','list')],{route:oldWardrobe,art:'tealWorn'}),
      screen('list','卖家交付','Sell · 保留当前穿戴','挂牌冻结衣柜范围。卖家想保留可取回的装备时，先退出挂牌并在衣柜取回钱包。',trace,
        [btn('查看买方确认','buy'),go('查看取回钱包分支','I05.10/check')]),
      screen('buy','买方确认','Buy Soul · 同一交付范围','准确 Soul、已开衣柜和同一 Gear 实例显示在买方确认页。',trace,
        [btn('查看买家衣柜读回','received')],{wallet:'Market Buyer',route:'/so/soul/SOUL-DEMO-TINY'}),
      screen('received','买家刷新','保留同一 Gear 实例','买家从 Owned 打开同一 Soul。若主动卸下，按当前准入核验新装。',trace,
        [btn('查看主动卸下确认','I05.09/confirm')],{wallet:'Market Buyer',route:oldWardrobe,art:'tealWorn'}),
    ]),
  scene('I05.09','历史撤销 · 卸下后衣柜收纳',newC03Basis,'当前 Soul 持有人',oldWardrobe,
    '区别卸下和取回。已卸下但仍归衣柜的实例随 Soul 转移。',
    '验收：卸下前提示无法新装。卖家与买家清单显示收纳，买家可见实例且新装受阻。',
    [
      screen('confirm','不可逆确认','Unequip Gear','该 Product 的准入已撤销。确认后库存仍在衣柜，再装需通过当前准入。',trace,
        [btn('确认并看收纳结果','stored'),go('取消并保留原穿戴','I05.08/worn')],{tone:'warning'}),
      screen('stored','衣柜收纳','Gear 未装 · 原 Item 在衣柜','用同一 Soul 和 Item 核对状态。挂牌后的买家在衣柜看见原实例。',trace,
        [lock('Select Style'),go('查看旧搭配重装门禁','loadout'),go('分开查看取回钱包','I05.10/check')],{tone:'warning'}),
      screen('loadout','保存搭配门禁','Review equipment changes','已保存的搭配保留原 Item 引用。重新应用时检查当前准入，撤销后不能提交重新穿戴。',trace,
        [lock('Review equipment request'),go('回衣柜收纳','stored')],{tone:'warning'}),
    ]),
  gate('I05.10','历史撤销 · 取回后留卖家钱包',newC03Basis,'OC Owner',oldWardrobe,
    '在挂牌前执行独立取回动作，保留原 Item 及原钱包。',
    [...trace,['交割','买方确认清单排除此 Item']],
    '已取回的实例留在原钱包，仍不能新装备。买家只接收 Soul 与实际交付的衣柜内容。',
    '重新装备旧 Item',[go('查看保留穿戴的对照','I05.08/worn')]),
  gate('I05.11','历史 Revoked Product · 新发行门禁',newC03Basis,'Market Buyer · Product 控制者','/ac/product/PRODUCT-00102',
    '用同钱包区分旧撤销记录和兼容新 Product 直发。',trace,
    '原请求 REQ-00108 保留成功撤销回执。旧 Product 无新发行，用另一条普通兼容新 Product 检查直发。',
    'Review issuance',[go('查看兼容直发','I04.08/publish')]),
]

export const scenarios = [...packCases,directPack,sellPackSoul,...itemApprovalCases,...itemRevocationCases,...newC03Cases.map(item => ({...item,build:'frozen-c03'})),...incompatibleCases]
