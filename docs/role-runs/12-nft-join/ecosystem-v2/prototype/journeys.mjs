const wallet = 'NFT Holder · 0xb2b2b2b2…b2b2b2'
const nft = 'NFT-STARFARER-001'
const soul = 'SOUL-00102'
const req = 'REQ-00101'
const root = '外部样本的同一个 Soul ID'
const pair = '当前已证明的 Account / Kiosk / Cap'
const join = 'Soulidity → + New → Personal Join / 手机 Expand to Soul'
const recovery = 'Soulidity → Saved requests / 原操作恢复'
const discover = 'Soulidity → My Souls / 原回执 → Manage 同一 Soul'
const receive = 'Animacraft Complete → Open in Soulidity → /integrations/animacraft'
const custody = 'My Souls → Manage → Overview → 托管详情（接线目标）'
const account = '连接钱包 → Account → 托管账户（接线目标）'
const quote = '实际协议报价、币种和 gas 待核对'
const noWrite = '只读核验。无业务签名、扣款或资产写入。'
const unresolved = '查询原摘要。仍未知时保留原请求、费用与对象；确认失败后才可重审，确认成功后仅补读回。'
const reviewFees = '审核需显示目标、范围、有效报价和签名阶段。取消或拒签时保留已确认阶段。'
const permit = '当前钱包能执行的能力来自当前归属、策略、来源和代际分别核验。'
const sameSource = '继续使用同一个 ID；来源、版本与历史回执保留。'
const locked = '锁定不能直接取出。挂牌取消后仍按原来的锁判定。'
const known = '已知原结果时，沿原请求或可证明的同一 Soul 进入。'
const modeH5 = '已发布 H5 行为对照 · 目标画面'
const modeEd4 = 'ed4 源码 / SDK · 目标画面，未实跑生产'
const modeSplit = '拆包候选 · 目标画面，未实跑生产'
const modeGate = '设计门禁 · 目标画面，依赖相应运行时证据'
const scene = (title,status,rows,body,actions=[],options={}) => ({title,status,rows,body,actions,...options})
const go = (label,to,primary=true) => ({label,to,primary})
const hop = (label,to) => go(label,to,false)
const start = (id,title,mode,entry,actor,object,before,done,check,steps) => ({
  id,title,mode,entry,actor,object,before,done,check,steps
})
const holdRows = [['Original NFT',nft],['持有人 / 准备钱包',wallet]]
const gate = (title,rows,body,actions) => scene(title,'当前不可继续',rows,body,actions)
const complete = (title,rows,body,actions,options) => scene(title,'结果读回',rows,body,actions,options)
const selectNft = scene('Select your NFT','Choose NFT',holdRows,
  '核对钱包地址与原 NFT 对象 ID。搜到并选中原图卡片后，旧的必选提示应清除。',[go('Continue','02')],{art:true,select:true})
const content = scene('Add a Soul layer','Living Content',holdRows,
  '填写 Soul Character，上传或填写 Founding Memory。读入文件后在原字段确认正文，附加内容时保留原图。',[go('Continue','03')],{content:true})
const preview = scene('Ready to Join','Preview & Confirm',[...holdRows,['Path','Personal Join']],
  '展开人格和记忆，核对原对象、原持有人和新 Soul 的来源。继续才创建待审核请求。',[go('Review fees & continue','04')],{content:true,readOnly:true})
const storage = scene('Review storage cost','0 of 2 confirmed',[...holdRows,['Request',req],['Fee','0.04 demo USDC']],
  '只确认内容存储。确认后还需单独审核发行。',[go('Approve and continue','05'),hop('Cancel review','S05.02/01')])
const issuance = scene('Issue Soul layer','1 of 2 confirmed',[...holdRows,['Request',req],['Storage receipt',req+'/1/1'],['Fee','0.06 demo USDC']],
  '此阶段成功才登记新 Soul 与原 NFT 的关系。',[go('Approve and continue','06'),hop('Decline signature','S05.02/02'),hop('Confirmed failure','S05.03/01'),hop('Sign · result unknown','S05.04/01')])
const joinReceipt = complete('Personal Join · Success',[...holdRows,['Soul ID',soul],['Request',req],['Storage receipt',req+'/1/1'],['Issuance receipt',req+'/2/1']],
  '两段均已确认；同一模拟账本只有一个关联 Soul。',[go('View Soul','S05.01/07')])
const joinResult = complete('TINY Starfarer',[...holdRows,['Soul ID',soul],['State', 'STATE-00102'],['Source','Personal Join'],['Wardrobe','Setup available']],
  '刷新保留关联。打开 Soul Character 或 Memory 读取内容。Manage → Wardrobe 可在同一 Soul 继续配置。',[go('Open original Join receipt','S05.01/06'),hop('Wardrobe · 交接 10','08'),hop('查看 Pack 兼容性','S05.09/08')],{art:true,content:true,readOnly:true})
const candidateResult = (title,body,actions=[]) => complete(title,[['Soul',root],['控制','按当前读回'],['操作记录','原摘要 / 原请求']],body,actions)

export const journeys = [
  start('S05.01','H5 · 持有原 NFT 并附加 Living Content',modeH5,join,wallet,nft,
    '新隔离账本，未关联，余额 100.00 demo USDC。','同一回执打开新 Soul，并读取人格和记忆；角色 10 接续同一 Soul。',
    '两段费用 0.04 / 0.06；最终余额 99.90，唯一 Soul；刷新和 My Souls → Manage 同 ID。',{
      '01':selectNft,'02':content,'03':preview,'04':storage,'05':issuance,'06':joinReceipt,'07':joinResult,
      '08':complete('Wardrobe & equipment',[['Soul ID',soul],['Current owner',wallet],['Wardrobe','Setup available']],
        '角色 10 先管理这一个 Soul。按真实来源和能力审核开启；已永久开启的衣柜无关闭动作。',[go('Set up wardrobe','S05.08/01'),hop('Overview','07')])
    }),
  start('S05.02','审核取消与钱包拒签',modeH5,recovery,wallet,req,
    '取消发生在存储审核，拒签样例发生在存储已确认后的发行。','回到原预览或原请求，只审核尚未完成的阶段。',
    '取消 0/2、余额 100；发行拒签 1/2、余额 99.96；两者均无新 Soul。',{
      '01':gate('Review cancelled',[...holdRows,['Request',req],['Confirmed','0 / 2']],
        '用户取消当前审核，原草稿和请求仍在。',[go('Resume original request','S05.01/04'),hop('Return to original page','03')]),
      '02':gate('Signature declined',[...holdRows,['Request',req],['Confirmed','1 / 2']],
        '钱包拒签发行。显示已付存储、原请求和未确认发行。',[go('Resume original request','S05.01/05'),hop('Return to original page','04')]),
      '03':scene('Ready to Join','原请求已保存',[...holdRows,['Request',req],['Confirmed','0 / 2']],
        '草稿回读。保留原审核记录，从同一请求继续。',[go('Resume saved request','01')]),
      '04':scene('Ready to Join','原请求已保存',[...holdRows,['Request',req],['Confirmed','1 / 2']],
        '草稿回读。已付存储回执保留，从同一请求继续。',[go('Resume saved request','02')])
    }),
  start('S05.03','已确认失败后重审同一意图',modeH5,recovery,wallet,req,
    '0.04 存储已确认，发行被明确标记 Confirmed failure。','用原请求重审发行；恢复时读原对象、权限和报价。',
    '保留原存储回执；H5 失败时余额 99.96；真实已执行失败的 gas 以原 effects 为准。',{
      '01':gate('Confirmed failure',[...holdRows,['Request',req],['Confirmed','1 / 2'],['Storage receipt',req+'/1/1']],
        '当前失败已确定，可以重审发行；若新校验显示归属或关系冲突，回校验分支。',[go('Resume original request','S05.01/05'),hop('核对归属变化','S06.06/01')])
    }),
  start('S05.04','签后未知 · 原摘要查询与读回',modeH5,recovery,wallet,req,
    '已确认存储，发行签名结果未知；刷新或离开后可读回原记录。','原签名确认则回同一回执；未读齐则保留原结果，继续读回。',
    '未知时不重签，不清草稿，不加扣款；成功只有一个发行回执。仍未知、失败、索引待同步有不同后续。',{
      '01':scene('Result unknown','待查询',[...holdRows,['Request',req],['Confirmed','1 / 2'],['Original signed reference',req+'/2/1']],
        unresolved,[go('Query original transaction','02'),hop('Return to original page','05')]),
      '02':scene('原交易查询','原摘要对账',[['Signed reference',req+'/2/1'],['Demo 回包','已确认 · 原回执可读']],
        'H5 本例读回成功。以下分流用于查看同一查询界面的其他受控结果。',[go('Open original receipt','S05.01/06'),hop('仍未知','03'),hop('已确认失败','S05.03/01'),hop('成功待索引','04')]),
      '03':gate('仍待链上结果',[['原请求',req],['原摘要',req+'/2/1']],
        '保留原签名状态，刷新后仍查原摘要。',[go('Query original transaction','02')]),
      '04':gate('已确认 · 读回待同步',[['原请求',req],['交易效果','已确认；索引待核对']],
        '直接读原 effects 和精确对象；禁止重新发行。',[go('重查同一结果','02')]),
      '05':scene('Ready to Join','原请求已保存',[...holdRows,['Request',req],['Confirmed','1 / 2']],
        '原发行待查询。在 Saved requests 也能定位本次记录。',[go('Resume saved request','01')])
    }),
  start('S05.05','ed4 · 钱包直持原 NFT → 同一持有人的 Personal Kiosk',modeEd4,'Soulidity → /wrap-link/personal', '原 NFT 的直接持有人', '原 NFT / 新 Soul / State / PersonalKioskCap',
    '精确网络、源类型及当前钱包直持；读取或准备同一人的 Personal Kiosk。','原 NFT ID/内容保留，进该持有人的 Kiosk；新 Soul 在同 Kiosk，按产品策略锁定。',
    '签前披露源对象托管变化；从 effects 验源对象真实条目、未锁及新 Soul 锁、State/Content/持有人。',{
      '01':scene('Select Your NFT','来源核验',[['原 NFT','当前钱包直接拥有的精确类型和对象'],['接收位置','已验证或将建立的 Personal Kiosk']],
        '核对源 NFT、类型及当前钱包。此路径使用同一钱包的 Personal Kiosk。',[go('Add Living Content','02')]),
      '02':scene('Add a Soul layer','Living Content',[['来源','原 NFT 的图与对象 ID'],['内容','角色与创始记忆']],
        '按原界面填角色、记忆；审阅原内容及费用请求。',[go('Preview & Confirm','03')],{content:true}),
      '03':scene('Review source placement','审核',[['原 NFT','直持 → 同钱包 Personal Kiosk · placed'],['新 Soul','同 Kiosk · 锁定'],['费用',quote]],
        reviewFees,[go('确认演练','04'),hop('原交易待查','S05.04/03')]),
      '04':candidateResult('核对原 NFT 与新 Soul','对照原 effects 读回两个独立 ID、Kiosk Item 字段、State/Content 和原持有人。通过后进入同一 Soul 的合法管理能力。',[go('Review custody','S12.01/01')])
    }),
  start('S05.06','拆包 · 已登记 Account 上的 Join',modeSplit,join,'当前 owned Account 持有人','原 NFT / 注册配对 / 原存储回执 / 新 Soul',
    '已验证当前配对，类型、Registry 和原 NFT 的托管资格成立。','按原请求接续同一新 Soul；来源 NFT 和 Soul 各自读回托管及权利。',
    '核对 Registry、nonce、源类型与同一 Kiosk、真实支付和 PublicReadHost；费用和阶段来自该候选。',{
      '01':scene('Verify source and Account','准备',[['当前配对',pair],['原 NFT','实物、类型与 Kiosk 字段证明'],['来源版本','拆包 Native Joined']],
        '源已在目标 Kiosk 时验证实际类型条目。直接持有时先审核准确 ingress，详见 S12。',[go('核对内容与费用','02'),hop('核对源托管','S12.02/01')]),
      '02':scene('Review original Join','审核',[['原请求','原 Registry、nonce 与原始内容'],['费用',quote],['候选签名','取实际阶段，不能套用 H5']],
        '填写并核对角色、创始记忆。已支付存储时只取回证书并审核同一 MINT。',[go('确认演练','03'),hop('原请求待查','S13.07/01')],{content:true}),
      '03':candidateResult('读回同一 Joined Soul','从真实接收端证明原源仍在同一 Kiosk，核对新 Soul、Host/Content 与当前控制后再管理。',[go('查看托管详情','S12.01/01')])
    }),
  start('S05.07','拆包 · 首次 Join 需要新 Account',modeSplit,join,'当前钱包尚无已验证可用配对','新 Account / Kiosk / Cap + 原 Join 请求',
    '已核查无当前登记；不能把查询错误视为空。','读取已建/已登记配对；原 Join 从同一阶段继续。',
    'REGISTER 成功不等于已铸 Soul；原存储费用与后续 MINT 单独核对，重开不重新建 Account。',{
      '01':scene('No current registered Account','准备',[['原 NFT','继续保留原 ID 与当前归属'],['Account','无已登记配对']],
        '先确定可支持的创建及登记组合。按候选原包、原费和原请求继续。',[go('Review Account setup','S13.01/02')]),
      '02':complete('Continue original Join',[['Account',pair],['当前阶段','已登记；待原存储或 MINT']],
        '新配对可重开读回。之后检查原 NFT 实际托管、原支付证书和原请求。',[go('Continue original Join','S05.06/01')])
    }),
  start('S05.08','关联 Soul · 上传图层并永久开启衣柜',modeH5,discover + ' → Wardrobe',wallet,soul+' / '+nft,
    '同一关联 Soul、未挂牌、准备钱包仍持有；拣选匹配画布的底图和零件 PNG。',
    '启用后用同一 Soul 穿戴和卸下。刷新再查长期启用状态、原来源和内容。',
    '确认前可保存退出，已付存储可续同一审核。取消不能永久开启。现行 No default 会自动穿第一款，初始状态待确认口径。',{
      '01':scene('Set up wardrobe','上传图层',[...holdRows,['Soul ID',soul],['操作','上传底图和同画布 PNG；配置可选槽']],
        '沿用图层编辑器。固定底图保留，Trail signal 可作为可选 Wardrobe Slot。',[go('Review wardrobe setup','02'),hop('Save and exit','S05.01/07')],{art:true}),
      '02':scene('Review uploaded wardrobe','永久开启审核',[['Soul ID',soul],['原封面/内容','保留'],['收费','存储 0.04 + 启用 0.06 demo USDC']],
        '确认后衣柜持续有效。持有人可在未挂牌时更换或卸下装备。',[go('Create Soul equipment','03'),hop('Save and exit','S05.01/07')]),
      '03':scene('Review layer storage','0 of 2 confirmed',[['对象',soul],['存储','0.04 demo USDC']],
        '先审核存储，再单独确认永久开启。',[go('Approve and continue','04')]),
      '04':scene('Create equipment state for this Soul','1 of 2 confirmed',[['对象',soul],['已确认存储','0.04 demo USDC'],['启用费','0.06 demo USDC']],
        '付完存储后仍可取消本段。从原请求恢复时跳过已确认存储。',[go('Approve and continue','06'),hop('Cancel review','05')]),
      '05':gate('Review cancelled',[['Soul ID',soul],['衣柜','尚未启用'],['存储','已确认']],
        '刷新后续办原审核。',[go('Resume original request','04')]),
      '06':complete('Current equipped appearance',[...holdRows,['Soul ID',soul],['来源','Uploaded layers · 私有 V1'],['实际初始结果','05c0cea 的 No default 仍自动穿第一款'],['卸下费用','0.02 demo USDC']],
        '先卸下第一款，再从同一库存选择 Northern signal。初始自动选择的规则由 07/10 与集成确认。',[go('Unequip Trail signal','07'),hop('Overview','S05.01/07')],{art:true}),
      '07':complete('Empty slots · Wardrobe enabled',[['Soul ID',soul],['固定层','保留'],['当前槽','空']],
        '刷新后仍保留衣柜。选择同源款式，先审核变更和费用再提交。',[go('Review & apply look','08'),hop('Overview','S05.01/07')]),
      '08':scene('Review equipment changes','选用审核',[['Soul ID',soul],['Trail signal','空 → Northern signal'],['Fee','0.02 demo USDC']],
        '套用后确认。成功页回到同一衣柜，从当前装备读回新选择。',[go('Approve and continue','09')]),
      '09':complete('Current · Northern signal',[...holdRows,['Soul ID',soul],['当前槽','实际穿戴 · 刷新可读'],['卸下费用','0.02 demo USDC']],
        '作品和选择属于同一 Soul。已开启的衣柜随 Soul 保留。',[go('Unequip Trail signal','07'),hop('查看 Pack 兼容性','S05.09/01'),hop('Overview','S05.01/07')])
    }),
  start('S05.09','关联 Soul · 核对并购买付费 Pack',modeGate,'My Souls → Manage → Wardrobe → Pack / Market → Pack','当前 Soul 持有人 A','Pack P1 / Soul S1、S2（设计样例）',
    '商品公开可浏览。选购时查当前有效持有人、精确 Maker / Release 和商品声明的匹配条件。',
    '付款回执归付款人 A。Pass 针对所选 Soul 生效，成功后回同一 ID。',
    '核对已开启私有衣柜的不可购、兼容选择、指定 Soul 的报价和签名复验，以及两件兼容 Soul 的权益边界。',{
      '01':gate('此 Soul 不符合 Pack 条件',[['当前 Soul',soul],['原 NFT',nft],['Soul 持有人',wallet],['衣柜','Uploaded layers · 私有 V1（已有衣柜）'],['Pack P1 要求','MAKER-TINY · V1 · gear（设计样例）']],
        '可以查看商品。当前 Soul 的私有上传来源缺少商品要求的 Maker / Release 和目标槽位。',[go('查看可用 Soul','02'),hop('回到当前 Soul','S05.01/07')]),
      '02':scene('选择自有兼容 Soul','购买资格',[['Pack','P1 · MAKER-TINY · V1 · gear'],['S1 / S2','当前钱包 A 持有，均符合要求'],['同 Maker V2','商品仅支持 V1'],['换钱包或无可用 Soul','创建或取得符合要求的 Soul，再回商品选择']],
        '查看具体 Soul ID 后选择购买对象。每次只购买一个 Soul 的 Pack。',[go('选择 S1','03'),hop('暂无可用 Soul','06'),hop('返回原 Soul 兼容结果','01')]),
      '03':scene('审核 S1 的 Pack 购买','签名前复验',[['Pack / 目标','P1 / S1'],['当前持有人 / 付款人','钱包 A'],['准入','MAKER-TINY · V1 · gear'],['费用','准确金额、币种和网络费由运行时提供']],
        '提交时重新读持有人、兼容条件和报价。任何一项变更都回核验，原结果未知则查询原请求。',[go('查看购买成功读回','04'),hop('持有人已变更','S12.08/02'),hop('返回换选 Soul','02')]),
      '04':complete('P1 已为 S1 生效',[['凭证持有对象','S1'],['原付款回执','钱包 A'],['S2','同钱包、同样兼容，尚无 P1']],
        '回到 S1 的衣柜使用 P1。在 S2 购买需单独选择和审核。',[go('查看 S1 成交后的权益','S12.08/03'),hop('核对 S2','05')]),
      '05':scene('S2 单独核价','尚未购入',[['Pack / 目标','P1 / S2'],['S1','P1 已生效'],['S2','可单独审核购买'],['费用','按当前 S2 报价']],
        'S2 继续使用自己的购入流程。',[go('返回选择','02')]),
      '06':gate('当前钱包暂无兼容 Soul',[['商品','P1 仍可浏览'],['购买','缺少当前持有且兼容的 Soul']],
        '可去创建或取得符合 MAKER-TINY · V1 · gear 的 Soul，再返回商品选择。',[go('查看取得方式','07'),hop('查看商品兼容条件','01')]),
      '07':scene('取得一件兼容 Soul','按商品声明选择',[['通过 Maker 创建','打开 MAKER-TINY V1，确认发行的 Soul 包含 gear 槽'],['从 Market 取得','逐一核对在售 Soul 的来源、Release 和实际槽位'],['回商品','当前钱包取得交付后，重新读回持有人与兼容性']],
        '取得 Soul 和为这件 Soul 购买 Pack 使用各自的审核。',[go('返回 Pack 选择','02')]),
      '08':gate('关联 Soul 的衣柜尚未开启',[['当前 Soul',soul],['原 NFT',nft],['Soul 持有人',wallet],['衣柜','尚未开启'],['Pack P1 要求','MAKER-TINY · V1 · gear（设计样例）']],
        '可以查看商品。当前 Soul 尚无商品要求的衣柜及精确来源。开启自有衣柜后，仍须按 Pack 声明核对。',[go('查看可用 Soul','02'),hop('设置同一 Soul 的衣柜','S05.08/01'),hop('回到当前 Soul','S05.01/07')])
    }),
  start('S06.01','错钱包与未连接',modeH5,join,'未连接 / OC Owner → NFT Holder',nft,
    '当前没有原 NFT 的控制证据。','连接合格钱包后回到原选择；错钱包打不开准备钱包的私有请求或内容。',
    '未连接和错钱包复用门禁。前者连接、后者切换；均无选择、继续、收费或私有内容。',{
      '01':gate('Connect the source wallet',[['当前身份','未连接'],['准备钱包','持有原 NFT 的钱包']],noWrite,[go('Connect wallet','03'),hop('错钱包示例','02')]),
      '02':gate('Switch to the source wallet',[['当前身份','OC Owner'],['准备钱包',wallet]],noWrite,[go('Switch demo wallet','03')]),
      '03':scene('Demo wallet','Simulation only',[['钱包',wallet],['对象',nft]],'选择持有原 NFT 的钱包后，重新读取对象和原请求。',[go('NFT Holder','S05.01/01')])
    }),
  start('S06.02','错网络',modeGate,join,'当前钱包连接了错误网络','对象及网络',
    '同一显示名称或地址不能跨网络视为同一资产。','切到已支持的正确网络后重新发现。',
    '切换前不给原 NFT 列表成功、交易、恢复导入或跨网重放。',{
      '01':gate('Check the network',[['当前','错误网络'],['目标','该版本实际配置的 Sui 网络']],
        '网络必须匹配对象和发布谱系。', [go('重新校验网络','02'),hop('返回入口','S06.01/01')]),
      '02':scene('Discover again','待发现',[['检查','网络、钱包、当前所有权']],noWrite,[go('回选择核验','S05.01/01')])
    }),
  start('S06.03','原类型不支持或已是 Soul',modeGate,join,'控制对象的当前钱包','类型、来源与托管',
    '可发现对象，但不是此 Join 入口接受的类型、网络或受支持托管；Soul 已有自身身份。','不兼容对象返回选择；已有 Soul 走 My Souls。',
    '原 NFT 展示元数据不是资格；未知类型不可写；已有 Soul 不重铸。',{
      '01':gate('Not eligible for Personal Join',[['原因','精确类型或托管不受支持'],['费用','未发起']],
        '展示对象与不支持原因。若对象本身是可识别的 Soul，可走其详情。',[go('Choose another NFT','S05.01/01'),hop('查已有 Soul','S07.07/01')])
    }),
  start('S06.04','库存为空与读取未完成',modeGate,join,'已连接正确钱包','钱包库存和精确对象',
    '无搜索匹配、无合格持仓与 RPC/索引尚未读齐是不同结果。','清搜索或重读。真实空持仓回发现入口。',
    '读失败不得宣称无资产；无结果时无收费和写入。',{
      '01':gate('No matching NFT',[['库存读取','完整'],['搜索','当前词无匹配']],noWrite,[go('Clear search','S05.01/01'),hop('无合格持仓','02'),hop('读回未完成','03')]),
      '02':gate('No eligible NFT',[['库存读取','完整'],['合格持仓','空']],noWrite,[go('Back to entry','S06.01/01')]),
      '03':gate('Inventory unavailable',[['库存读取','未完整或失败'],['持有状态','未知']],noWrite,[go('重新读取原钱包','01')])
    }),
  start('S06.05','已有原关联 · 区分可打开和待定位',modeH5,join,'原准备钱包 / 当前合格管理者 / 无当前权限者',nft,
    '同一原对象已有唯一关联。H5 仅有当前准备钱包完成记录的样例。','打开原结果；若当前用户无权或尚未定位真实 Soul，保留门禁和原 ID。',
    '不重铸不重付；不能把布尔冲突标志当 Soul ID，也不能用历史回执绕过当前权限。',{
      '01':complete('Last completed Personal Join',[...holdRows,['Original request',req],['Linked Soul',soul]],
        known,[go('Open latest result','S05.01/06'),hop('已关联但未定位','02')]),
      '02':gate('Already joined · 查原结果',[['源对象',nft],['关联记录','存在；详情 ID/权限未核验']],
        '用原钱包查原回执或有证据的公开索引。查不到时保留冲突状态，不给第二次 Join。',[go('查询原操作','03'),hop('切换准备钱包','S06.01/02')]),
      '03':gate('Original association lookup',[['关联','已存在'],['结果','只有匹配原回执或精确对象后才能打开']],
        '返回仍保留已关联门禁。任何未匹配的结果不能当作原 Soul。',[go('回已关联提示','02'),hop('查看可证样例','01')])
    }),
  start('S06.06','审核后归属或资格变化',modeGate,recovery,'原准备钱包，已经失去当前资格','原对象、快照与请求',
    '预览时合格，签前复核发现转手、锁变化、错误 Kiosk 或状态陈旧。','停止提交；按当前对象重查，已付存储另在原请求对账。',
    '显示准备时和当前的归属/版本，不签旧快照。已提交未知只查摘要。',{
      '01':gate('Source ownership changed',[['原请求','冻结在原钱包与原对象'],['当前控制','已变化或证明过期'],['费用','原存储回执单列']],
        '重读实际控制、类型、锁和配对，再决定可用下一步。',[go('重查原对象','02'),hop('已签 · 查摘要','S05.04/01')]),
      '02':gate('资格仍不满足',[['可见范围','公开来源与合法历史'],['原对象','不允许当前钱包续签']],
        noWrite,[go('Choose another NFT','S05.01/01')])
    }),
  start('S06.07','并发冲突 · 别处已完成同一原对象',modeGate,recovery,'另一个标签页/客户端先完成，或另一合格会话','同一源 ID / 关联 Registry / 原请求',
    '两次意图同时以未关联为起点，其中一个已成功。','读取成功的唯一关系与各自回执；失败的意图保留已发生费用凭证。',
    '断言唯一关系，确认失败不能换 nonce 绕过。并发不共享内容草稿。',{
      '01':gate('Source already joined during review',[['原对象',nft],['原请求','有独立的提交/支付历史'],['关联','另一意图已确认或待查询']],
        '先对账原交易和关联登记。只有已证实详情才允许打开，存储已付不等于第二个 Soul。',[go('Find existing result','S06.05/02'),hop('结果未知','S05.04/01')])
    }),
  start('S07.01','Animacraft V8 接收 · 同一钱包',modeEd4,receive,'实际签名者与当前连接钱包相同','原 Complete 的 Root、交易摘要、Soul、State、Content',
    '从实际 opener 接收匹配 origin、nonce、root、signer 的 PREFLIGHT/SYNC。','核验已发行的同一 Soul；在目标页按当前权利读原内容并用可用能力。',
    '验证原包/可调用包、effects、唯一 binding/mint、真实 Kiosk Item 与加密 envelope。接收端不签名、不再铸造。',{
      '01':scene('Receive your Soul','Waiting for Animacraft',[['来源','Animacraft V8 · 真实 opener'],['钱包','原 Complete 签名者']],
        '等待原窗口和匹配请求；就绪只表示目标配置通过核验。',[go('Verify original completion','02'),hop('原窗口无效','S07.03/01')]),
      '02':scene('Verifying with Soulidity','核验',[['对象','Root、Binding、Soul、State、Content'],['证据','原摘要、对象效果、Kiosk 字段、加密信封']],
        noWrite,[go('查看已验证结果','03'),hop('信封待补','S07.04/01'),hop('临时不可用','S07.05/01')]),
      '03':candidateResult('Soul received','用 Open Soul 查看同一 ID 或从 My Souls 找回。权限按当前归属重查。',[go('Open Soul','04')]),
      '04':candidateResult('同一 Soul 的能力',permit+' 读取允许的内容；可编辑、可装备、可出售逐项核验。',[go('核对托管','S12.01/01'),hop('返回接收回执','03')])
    }),
  start('S07.02','接收器错签名钱包或会话切换',modeEd4,receive,'错钱包 → 原签名者','原 handoff 请求',
    '连接钱包与请求 signer 不同，或读途中账号范围变化。','切回原签名者，在原窗口重新发起同请求核验。',
    '切换清空旧会话结果，未匹配 signer 无受保护内容，无旧回复错投。',{
      '01':gate('Connect the same wallet',[['原签名者','与当前钱包不同'],['动作','读取受保护结果暂不可用']],
        noWrite,[go('Reconnect original signer','02')]),
      '02':scene('Open from original Animacraft session','重新核验',[['请求','原 opener / 原 Root / 原请求']],
        '重新接收原会话消息；验证通过前保留等待。',[go('Retry verification','S07.01/01')])
    }),
  start('S07.03','无效接收链接、原窗口或证据不匹配',modeEd4,receive,'访客或有钱包的接收者','接收消息和结果证明',
    '无 opener、来源域/nonce/schema 不匹配，或链上对象/摘要不符。','从可信生产者原窗口或其已证明资产路径进入。',
    '消息门禁拒收；原摘要证据不符时禁止显示接收成功或扩权。',{
      '01':gate('Invalid handoff',[['来源检查','原窗口 / origin / nonce / schema 不符']],
        '从可信生产者的原操作重新打开。无效来源不会产生接收回执。',[go('返回 Animacraft 原窗口','S07.01/01'),hop('查证明不符','02')]),
      '02':gate('Original proof does not match',[['核验','原摘要、效果或根对象不一致']],
        '重新核对原请求。证据不可纠正时只保留可验证的公开信息。',[go('重新核对原证明','S07.01/02')])
    }),
  start('S07.04','Soul 已发 · 加密内容信封待终结',modeEd4,receive,'原签名者','同一 Soul、原内容版本和 envelope',
    '原 mint 可证，持久化加密信封缺失或不匹配。','回生产者完成原版本信封；再核同一 Soul 后读允许的内容。',
    '未齐时不标 COMPLETE，不二次 mint；凭原摘要及相同 Content/Blob/版本重试。',{
      '01':gate('Encrypted content pending',[['Soul',root],['铸造','已确认'],['内容','待生产者终结原信封']],
        '保留原发行结果与摘要；未满足持久化证据不把接收标为完成。',[go('Return to Animacraft finalization','02')]),
      '02':scene('Resume original finalization','生产者交接',[['原对象',root],['工作','补同一 Content/Blob/版本的信封']],
        '终结后只重新核验原结果。',[go('Retry verification','S07.01/02')])
    }),
  start('S07.05','接收查询暂不可用与冷重开',modeEd4,receive,'原签名者','原回执 / 原接收消息',
    'RPC、归档或服务不可用，或刷新丢失浏览器会话。','恢复服务时查原回执；通过原 opener 重新送达已知结果。',
    '未知和证据错误单独呈现。无扣款、无重铸。无原消息时先回生产者而不是将空视为失败。',{
      '01':gate('Verification unavailable',[['原摘要','保留在原生产者记录'],['验证状态','未读齐']],
        '网络恢复时重试原查询；冷重开没有原消息时，从原生产者重新打开。',[go('Retry original verification','S07.01/02'),hop('从原窗口打开','S07.01/01')])
    }),
  start('S07.06','其他生产者 · 已证实兼容适配与实物',modeGate,discover,'当前可证明持有者','同一外部 Soul、来源、适配器、权利',
    '需要真实适配器和已发行对象、原回执及当前权利证据，尚无该组合的样本/接收器实测。',
    '未来从可信接收或 My Souls 读回同一 ID，只用实际通过的能力。','精确发布身份和来源通过后才启用写入，原 ID/来源保持；未证实能力不展示为可用。',{
      '01':gate('Verify compatible producer',[['所需','真实外部生产者、源类型、版本、原回执、当前托管'],['能力','逐项核验']],
        '示例需要交付指定适配器和真对象。证据不齐转只读门禁。',[go('查看只读结果','S07.07/01'),hop('查看目标接收条件','02')]),
      '02':candidateResult('接收条件已满足时的画面',permit+' 从可验证的原回执打开同一 ID。此目标需新候选以真样本验证。',[go('核对当前托管','S12.01/01')])
    }),
  start('S07.07','只读、能力不兼容或历史持有人',modeGate,discover,'当前只读者 / 持有不兼容资产者 / 历史签名者','已知原 Soul ID',
    '原发行可读，但缺写权限、有效适配、当前托管证据或角色已经换手。','保留来源和允许的公开读；当前持有人从自己的 My Souls 核验。',
    '读、编辑、装备、出售单独判定；旧生产者 signer 不能接管当前 owner。',{
      '01':scene('Soul · 公开读取','能力受限',[['Soul',root],['可读取','已核实的公开来源'],['编辑 / 装备 / 出售','按未获证能力分别关闭']],
        '按具体原因显示不支持或需要权限。对当前新持有人重验。',[go('核对当前归属','02')]),
      '02':gate('Current owner verification',[['历史签名者','可保留合法历史'],['当前持有人','用自己的钱包和实际托管重新核验']],
        '历史接收回执不作为当前写授权。',[go('核对当前托管','S12.01/01')])
    }),
  start('S12.01','Kiosk 托管读回 · State 与实物分别证明',modeEd4,custody,'当前持有者 / 访客','Soul / State / Kiosk / PersonalKioskCap / Listing',
    '从已知 Soul 进入，需同时匹配 State pointer、Kiosk Item 实物、Registry 和当前钱包 Cap。',
    '确认可以执行的能力；他人仅访问允许的视图。',
    '列出 ID、当前持有人、锁/挂单与代际；Cap 缺失或对象不一致时不启用写入。',{
      '01':scene('Custody details','同一 Soul',[['Soul',root],['State','派生状态 / pointer'],['实物','Kiosk Item 字段下的精确对象'],['当前控制','验证 Kiosk、Registry、Cap 与钱包'],['订单','挂牌时读实际 Listing']],
        noWrite,[go('检查托管操作','02'),hop('证明不完整','S12.06/01')]),
      '02':scene('当前可用能力','检查结果',[['直接持有','与托管条目分开显示'],['编辑 / 出售','分别核真实版本、策略和锁']],
        permit,[go('查看当前托管分支','S12.03/01'),hop('核对新持有人','S12.07/01')])
    }),
  start('S12.02','原 NFT 直持 → Kiosk 放置 → 合格取回',modeSplit,custody,'当前钱包有源实物和准确 Account / Cap','原 NFT / 目标 Kiosk',
    '已验证源类型、可存放规则、目标配对和入口配置。源码允许原源以 placed 存入并按条件 take_external。',
    '放置后在同一钱包控制的 Kiosk 读到原 ID；可取时返回该钱包直持，原关联记录分别读回。',
    '取回前检查类型、条目、当前锁/订单与代际，保护 Soul 不走 take_external。不能凭取回清掉 JoinedSourceKey。',{
      '01':scene('Review source ingress','放置审阅',[['原 NFT','同一源 ID，当前直持'],['去向',pair],['费用',quote]],reviewFees,[go('确认放置演练','02')]),
      '02':complete('Placed in Kiosk',[['原 NFT','同一 ID · placed'],['持有人','同钱包'],['Join 记录','独立查 Registry']],
        '查原 effects 后可继续关联或查看取回资格。',[go('继续同一 Join','S05.06/01'),hop('Review withdrawal','03')]),
      '03':scene('Review source withdrawal','取回审阅',[['原 NFT','同一 ID'],['资格','支持的源类型、配对、未锁且订单允许'],['目的地','原控制钱包'],['费用',quote]],
        '普通挂单是否能被当前版本原子清理以合约和真实报价为准。专属挂单/锁定走自己的分支。',[go('确认取回演练','04'),hop('有锁或挂牌','S12.03/01')]),
      '04':complete('同一原 NFT 已回到钱包',[['原 NFT','同一 ID · 直接持有'],['关系','独立读取原 Joined 记录']],
        '从钱包发现原 NFT；查原关系判断能否打开已有 Soul。',[go('核对原关联','S06.05/02')])
    }),
  start('S12.03','锁定、普通挂单、专属挂单的不同出口',modeGate,custody,'确有 Cap 的当前持有者','Kiosk 条目 / Listing / PurchaseCap',
    '同一对象可能 placed、locked、listed 或 exclusively listed；取回资格还要看该产品的策略。',
    '普通挂单按真实撤单返回先前状态；专属挂单经原扩展/协议归还 PurchaseCap；锁定仍留原托管。',
    '取消挂单不等于解锁；未证退出不显示取回。订单和取消后的真实锁分别读回。',{
      '01':scene('Check listing and lock','状态检查',[['Kiosk item','读取实物锁'],['Listing / PurchaseCap','另读挂单与模式']],
        '根据实际状态选用审阅入口。',[go('普通挂单','02'),hop('专属挂单','03'),hop('锁定 · 无挂牌','04')]),
      '02':scene('Manage listing','普通挂单',[['当前标的','同一对象'],['取消后','恢复原 placed 或 locked'],['费用',quote]],
        '卡片只提供 Manage / Manage listing。进入后按真实策略审核撤单。',[go('核对撤单后的真实状态','04'),hop('原状态 placed · 查看取消结果','05')]),
      '03':gate('Exclusive listing',[['阻断','PurchaseCap 或原协议持有'],['退出','已证明的原协议取消/归还']],
        '用原协议和正确 Cap 完成取消。没有可用的原出口时保留挂单阻断。',[go('核对归还后的锁','04'),hop('归还后已是 placed','05'),hop('缺证明或出口','S12.06/02')]),
      '04':gate('Locked in Kiosk',[['托管','锁定'],['取回','当前策略下不可直接取出']],
        locked,[go('回托管详情','S12.01/01'),hop('查看受支持出售交接','S12.07/01')]),
      '05':complete('Listing cancelled · placed',[['Kiosk 条目','同一 ID · placed'],['订单','取消或原 Cap 已归还']],
        '读回无挂牌、无锁后再独立核取回资格。',[go('Review withdrawal','S12.02/03')])
    }),
  start('S12.04','支持的独立来源 Soul · 受保护托管存入',modeSplit,custody,'确有 Account 和原 Soul 的钱包','同一 Soul / 精确来源处理器 / Account',
    '原 Soul 可直接持有，有精确来源处理器、受保护声明与所需确认义务。仅在真实适配组合开放。',
    '同一 Soul 入目标 Account 的 Kiosk，读回来源、实际条目、控制权及受影响授权。',
    '接收不新铸；精确绑定 source original/defining types 与 Account，义务失败原操作不提交。',{
      '01':scene('Review protected deposit','存入审阅',[['Soul',root],['源处理器','已验证类型、修订与义务'],['去向',pair],['费用',quote]],
        reviewFees,[go('确认存入演练','02'),hop('缺匹配处理器','S12.06/02')]),
      '02':candidateResult('同一 Soul · 在 Account Kiosk','重新打开同一 ID，查当前允许内容和操作。按当前来源与代际核 Grant，保留合法历史。',[go('Open Soul','S12.01/01'),hop('检查可退出路径','S12.05/01')])
    }),
  start('S12.05','支持的独立来源 Soul · 受保护取回',modeSplit,custody,'匹配 owned Account 和来源处理器的当前持有人','同一 Soul / 原 ingress / 当前权限',
    '原 ingress 的精确类型与当前 Account 配对成立，Soul 可取；锁定/专属挂单、错误 handler 或陈旧快照先拦。',
    '经原受保护处理器退出到原控制钱包；刷新按同一 ID 和当前代际继续。',
    '不走普通 external take，不交付裸 Cap；原历史可读不等于旧 Grant 可再取明文。',{
      '01':scene('Review protected withdrawal','取回审阅',[['Soul',root],['原 ingress','同一 Account 与精确来源处理器'],['目的地','当前签名钱包直持'],['费用',quote]],
        '核对受保护模块义务、修订和可取状态，再确认同一标的。',[go('确认取回演练','02'),hop('不可取 · 查具体门禁','S12.06/02')]),
      '02':candidateResult('同一 Soul · 钱包直接持有','用同一 ID 查最新托管、来源、当前代际及合法内容。候选 Application 证明只适用于其实际来源，其他生产者要逐个验证。',[go('查看同一 Soul','S07.07/01')])
    }),
  start('S12.06','托管证据不符与退出不可用',modeGate,custody,'查看者 / 错钱包 / 无正确 Cap 或处理器','Kiosk、State、Cap、源处理器',
    '共享 Kiosk、同名 Account、索引或历史 State 单独都不足以证明当前控制。',
    '补对应原证明、重读或显示可用出口；不能确认时只显示已证范围。',
    '不同原因有不同下一步；锁定及错误处理器不借通用 take 绕过。',{
      '01':gate('Custody proof incomplete',[['缺口','当前钱包 / Cap / Registry / Item 字段不匹配']],
        '读回精确配对。索引未齐时可重查，错误钱包需切换。',[go('重查配对','S12.01/01'),hop('换钱包','S06.01/02')]),
      '02':gate('No supported exit',[['阻断','锁、专属订单、陈旧修订或缺匹配处理器'],['费用','未签新退出请求']],
        '按当前事实展示原因。用原协议可用的取消/退出能力，或等适配证据。',[go('检查锁与订单','S12.03/01'),hop('原请求待查','S13.07/01')])
    }),
  start('S12.07','挂牌成交后的托管交接',modeGate,custody,'卖家 → 合格买家 → 前持有人','同一 Soul / 原订单 / 两侧托管',
    '仅开放已证明的卖出路线。核对标的、TransferPolicy、精确卖家 Kiosk 与买方合格托管。',
    '卖家交角色 18，买家交角色 09，成交后管理同一 ID；前持有人保留合法历史。',
    '确认前无交付；成交后核买家条目、State/代际、组件和内容资格，原 NFT 不因卖 Soul 被默认交付。',{
      '01':scene('Sell / Manage listing','角色 18',[['标的',root],['原 NFT','独立对象，按实际交付清单判断'],['费用',quote]],
        '从 Owned 的 Sell 或 Manage listing 进入原详情审核。逐项核对权益和交付范围。',[go('查看买家交接','02')]),
      '02':candidateResult('Buyer readback · 角色 09','买家用原回执进入同一 Soul，读回买方托管和可用能力。前持有人只能查合法历史，旧代际写操作失效。',[go('验证当前托管','S12.01/01'),hop('查看 Pack 交割','S12.08/01')])
    }),
  start('S12.08','托管交接 · 核对实际持有人和 Pack','设计门禁 · A/B 双钱包目标画面',custody,'钱包 A → 钱包 B','同一 Soul S1 / 原 NFT N1 / Pack P1（设计样例）',
    '有原 NFT 关联和合法成交证明。用同一 S1 读回真实条目及钱包或 Account / Kiosk / Cap 的有效控制，再核当前持有人。',
    '成交后 B 使用 S1 已购 P1。A 查原付款回执。原 NFT N1 的独立托管根据自身效果证明。',
    '覆盖直接持有或已证明托管、读回待定、原 NFT 持有人或历史签名者和新持有人三种判定。',{
      '01':scene('查看关联、托管与控制','成交前 · 设计样例',[['Soul / 原 NFT','S1 / N1，两个独立对象'],['Soul 托管位置','K-A（当前条目和控制已核验）'],['Soul 当前持有人','钱包 A'],['原 NFT','钱包 A · 独立托管'],['Pack','P1 对 S1 已生效']],
        '钱包直接持有时显示钱包地址；在 Kiosk 则同时核对条目、配对和当前实际控制，分别显示位置和有效持有人。',[go('查看买家交付读回','03'),hop('托管或控制尚未证实','02'),hop('查看购入前检查','S05.09/02')]),
      '02':gate('当前 Soul 持有人待核验',[['标的','S1'],['情况','托管读回不齐、控制发生变化，或当前钱包只是历史签名者'],['可用动作','查看公开关联与已有合法回执']],
        '根据原请求或原订单重新查同一 S1 的当前条目和实际控制。持有人确认后再计算购买、装备权限及报价。',[go('读回同一 Soul','01'),hop('查看成交后的实际持有人','03')]),
      '03':complete('买家 B · 同一 Soul 已交付',[['Soul / 当前持有人','S1 / 钱包 B'],['Soul 托管位置','K-B（按买方实际条目与控制核验）'],['原 NFT N1','仍在 A，按其独立交付读回'],['Pack P1','已对 S1 生效，无需再次购买'],['衣柜和当前外观','保持永久开启，保留实物穿戴及已存入库存']],
        '买家从原成交回执打开同一 S1 的衣柜。若已装备款式的准入后来撤销，当前仍保留；移除后再装备时重新核准入。',[go('查看切回卖家 A 的结果','04'),hop('回托管交接','S12.07/02')]),
      '04':gate('卖家 A · 付款历史',[['原 NFT N1','仍在钱包 A'],['P1 付款记录','钱包 A 可查'],['S1 实际持有人','钱包 B'],['S1 上的购买与装备','由本次读回的实际持有人决定']],
        '保留原付款历史。若 A 需要为自己持有的另一件兼容 Soul 购入 P1，可单独选择该 Soul。',[go('查看其他自有兼容 Soul','S05.09/02'),hop('查看买家 B 的结果','03')])
    }),
  start('S13.01','新建 owned Account · 首次登记',modeSplit,account,'钱包已连接、无已登记配对','新 Account / 配对 Kiosk / 封装 Cap',
    '证明登记为空而非读取失败；有有效配置、来源和报价。','真实创建后读回配对，再登记/恢复原意图；Account 步骤无 Soul 自动到账。',
    '真实 Wallet/Account owner 和共享 Kiosk 配对。阶段、签名次数、币种和 gas 取运行时。',{
      '01':scene('Current Account','未登记',[['当前钱包','已连接'],['已登记配对','已查为空']],
        '已有正确配对直接复用；首次可审阅创建。',[go('Create owned Account','02'),hop('复用现有 Account','S13.02/01')]),
      '02':scene('Review Account setup','创建及登记审核',[['Account','由当前钱包持有'],['Kiosk','匹配 Kiosk'],['Cap','内部封装'],['费用',quote]],
        reviewFees,[go('确认演练','03'),hop('签后待查','S13.07/01')]),
      '03':complete('Account readback',[['配对',pair],['登记','从原效果核对'],['新 Soul','此步无发行结果']],
        '重开查同一配对；继续原 Join，不另开新意图。',[go('Continue original Join','S05.07/02')])
    }),
  start('S13.02','复用现有 owned Account',modeSplit,account,'当前 Account owner','同一登记配对 / 原托管资产',
    '精确账号、Kiosk 与封装 Cap 匹配当前钱包和 Registry。',
    '回当前配对读同一批资产，继续合法 Join、接收或管理。',
    '无重复账户或无意费用；已知原配对的资产按实际条目逐件读。',{
      '01':scene('Current owned Account','已验证配对',[['当前配对',pair],['钱包','与 Account owner 相符'],['来源','已核同一 Registry 与谱系']],
        noWrite,[go('View assets in this Account','02'),hop('继续原 Join','S05.06/01')]),
      '02':complete('同一 Account 下的资产',[['托管','实际 Kiosk 条目、类型和锁'],['Soul','验证同一 ID 后打开']],
        '沿当前可用能力进入同一 Soul。',[go('Review custody','S12.01/01')])
    }),
  start('S13.03','旧 raw Cap 导入 · 适配证据门禁',modeSplit,account,'能证明旧原生 KioskOwnerCap 的钱包','原 Kiosk / raw Cap / 新封装 Account',
    '候选有 from_native_cap 原语。当前产品组合仍需证明真实旧配对可安全使用该终结路径。',
    '在已证适配方案下读回原 Kiosk、同一 Cap ID 的封装与原资产；当前画面停在门禁。',
    '不将 raw Cap 转交第三方，不用同名 Cap 替代，不许反向取裸 Cap；先给真实终结与资产证据。',{
      '01':gate('Review legacy Cap migration',[['原始对象','当前钱包的精确 raw Cap 与 Kiosk'],['候选','存在封装原语；端到端旧配对终结待证']],
        '缺组合证据时仅核对来源，禁止跳到迁移成功。',[go('保留原托管并查证','S13.06/01')])
    }),
  start('S13.04','同谱系配对重绑 · 旧 Kiosk 已空',modeSplit,account,'同时证明旧登记及新配对的同一钱包','旧配对 → 新配对，原资产/利润分别对账',
    '旧 Kiosk 是实际当前登记且 item_count=0；两组配对属于当前 signer、不同 Kiosk，当前 Gate 可用。',
    '读回 Registry 已指向新配对；旧配对和历史利润另读，不假定资产搬家。',
    '核事件中的旧/新 Account、Kiosk、Cap；不改变 Soul ID；旧利润提取按旧 Account。',{
      '01':scene('Review Account rebind','重绑审核',[['旧配对','已登记 · 无条目'],['新配对','同钱包 · 不同 Kiosk'],['费用',quote],['利润','旧 Account 另行核对']],
        '此操作替换登记指向。逐项核对旧/新对象和真实 Gate。',[go('确认重绑演练','02'),hop('旧 Kiosk 非空','S13.05/01'),hop('原摘要待查','S13.07/01')]),
      '02':complete('Registry points to the new pair',[['Registry','新 Kiosk / 新 Cap'],['旧 Account','可查历史与原余额']],
        '从当前 Account 重查配对。从旧 Account 查看实际合法利润。',[go('打开当前 Account','S13.02/01'),hop('查旧利润','S13.08/01')])
    }),
  start('S13.05','旧 Kiosk 非空 · 阻止重绑',modeSplit,account,'同一钱包持有旧/新两组，但旧托管非空','当前登记旧配对',
    '旧 Kiosk 有实物条目，或完整性不足以证明为空。','保留旧配对和可用操作，逐件核对合法出口；空后再审。',
    '非空或读失败都不显示重绑成功；锁定资产不为清空强制取回。',{
      '01':gate('Current Kiosk is not empty',[['当前登记','旧配对继续有效'],['实物','还有条目 / 未证明为空']],
        '从旧 Kiosk 按同 ID 读物品和锁，先处理合法可用动作。',[go('Review existing custody','S12.01/01'),hop('重新核空后审阅','S13.04/01')])
    }),
  start('S13.06','同名旧 Account、不同谱系、错钱包或缺 Cap',modeGate,account,'同名或旧对象的可见者','当前部署与旧 Account 分开',
    '缺真实当前权限。旧 shared Account 提案、不同代际或错误 Cap 不能充当当前 owned Account。',
    '按源环境保留合法历史，切正确钱包或重读当前配对。',
    '按原始/可调用/定义包、schema、当前 Registry 和 owner 精确判定，错误配对不授权。',{
      '01':gate('Account is not verified for this release',[['阻断','旧谱系 / 同名对象 / 错 Cap'],['当前权限','尚无可写证明']],
        '历史只读和当前操作分开。已有原请求按旧 schema 和原摘要查。',[go('Verify current Account','S13.02/01'),hop('核对旧原请求','S13.07/01'),hop('换到原钱包','S06.01/02')])
    }),
  start('S13.07','Account 原操作恢复与历史代际',modeGate,recovery,'原操作钱包','原 Account/Kiosk、网络、schema、原摘要',
    '创建、登记、重绑或托管操作已发起；可能未知、确定失败或已成功待读回。',
    '查询原交易并核对真实配对；按终态恢复，冷重开依原记录。',
    '旧 ABI 的签名不能在新组合重放；已确认阶段不重复付费；当前错钱包只读允许范围。',{
      '01':scene('Recover original Account operation','原请求待查',[['操作','原阶段与原摘要'],['配对','请求冻结的 Account、Kiosk 与 Cap'],['归属','原准备钱包']],
        unresolved,[go('Query original transaction','02'),hop('换钱包','S06.01/02')]),
      '02':scene('Check original transaction','确认终态',[['已成功','只读回原效果与实际配对'],['已失败','重审当前版本及资格'],['仍未知','保留原摘要与费用']],
        '只按可证明的结果走对应下一步。',[go('已成功 · 读回当前配对','S13.02/01'),hop('已成功 · 读回同一资产','S12.01/01'),hop('已失败 · 重审原动作','03'),hop('仍未知 · 再查询','01')]),
      '03':scene('Review the original operation','确认失败',[['已证实失败','保留原摘要及已确认阶段'],['当前对象','复核当前修订、权限与报价']],
        '从原操作类型重新进入审核。已付步骤按原证明复用。',[go('创建或登记','S13.01/02'),hop('原配对重绑','S13.04/01'),hop('原对象托管','S12.01/01')])
    }),
  start('S13.08','历史 Account 利润与当前配对分开',modeSplit,account,'仍能证明旧配对的持有人','原 Kiosk 利润 / 旧 Account / 当前配对',
    'Registry 已重绑但旧 Account 仍可配对，实际利润及提款规则可查。',
    '按原 Account 审阅并回钱包核对合法提款；当前配对的资产独立。',
    '旧 Account 权限真实匹配，金额/币种与原效果一致；转移登记不搬运余额。',{
      '01':scene('Historical Account profits','原配对',[['旧 Account','核配对和钱包'],['金额与币种','读原 Kiosk 利润'],['当前配对','独立']],
        noWrite,[go('Review withdrawal','02'),hop('当前配对','S13.02/01')]),
      '02':scene('Review profit withdrawal','提款审阅',[['来源','原 Kiosk'],['目的地','当前合法钱包'],['费用',quote]],
        '只对本次金额和原配对核账。未知结果回原摘要查询。',[go('签后待查','S13.07/01'),hop('核对原回执','03')]),
      '03':complete('原利润读回',[['来源','原 Kiosk 实际扣减'],['到达','当前钱包实际收款']],
        '读取原效果、余额与 gas 后对账。',[go('回历史账户','01')])
    })
]
