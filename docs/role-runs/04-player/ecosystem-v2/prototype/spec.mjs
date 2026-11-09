export const player = '/ac/player/MAKER-TINY/v1'
export const owned = '/so/mine'
const request = '/request/{requestId}'
export const screens = {
  templates: ['Templates','/ac/templates','从公开卡片进入精确发布版，卡片不是访问资格。'],
  license: ['Maker license',player,'显示 Maker、作者、许可、版本、当前钱包与访问费。'],
  wallet: ['Connect demo wallet',player,'切钱包后重读发布版、各自草稿和请求，不复用前钱包的权限。'],
  access: ['Review Maker access',request,'核对 Maker、准确版本、钱包与一次性访问费。'],
  player: ['Parts & Styles',player,'基础部件和当前配方。切入口、查价、购买都不改选配。'],
  versions: ['Published releases','/ac/templates/releases','明确列出当前版本与原配方版本。打开另一个版本需重新核权。'],
  packList: ['Expansion Packs',player,'只列匹配版本的公开包，显示封面、简介、状态和一次性获取方式。'],
  pack: ['Pack contents',player + '/PACK-ARCHIVE','图样、部位、父版、准入状态、一次性价和 Complete 规则。'],
  packReview: ['Review Pack purchase',request,'显示目标发布、钱包、一次性价和所购买的使用资格。'],
  packReceipt: ['Pack access receipt',request,'显示 Pass、钱包、父版和本次支付。继续回到对应 Pack。'],
  styles: ['Pack styles',player + '/PACK-ARCHIVE','独立选用区。打开时保持现有配方，明确点选才替换该部位。'],
  walletItems: ['Wallet Items',player,'按实例 ID 显示来源、槽、归属和锁；新入口为设计。'],
  item: ['Review Item placement',player,'显示唯一实例与目标槽，验证归属、托管、精确来源、部位、规则和准入。'],
  source: ['Source and eligibility',player,'并列历史凭证、当前准入和退场动作，当前受阻时保持原配方记录。'],
  target: ['Manage original target','/so/soul/{soulId}/wardrobe','从有权操作的原配方或同一 Soul 管理占用；不能在这里跨目标解锁。'],
  loadout: ['Open original loadout',player,'设计入口。按 Loadout ID、修订和实例锁打开原配方；当前 H5 没有此入口。'],
  export: ['Final OC preview',player,'同一份配方派生预览、PNG 和 Recipe JSON。下载与发行分别操作。'],
  quote: ['Complete fee review',player,'只汇总实际使用的 Pack，按同一准确 Release 去重。显示触发规则和有效报价。'],
  storage: ['Store the selected OC artwork and content',request,'快照固定，显示第一段存储确认及回执。'],
  issue: ['Complete OC and create Soul',request,'第二段回执前无新 Soul。提交前重新校验权限、配方、价格和额度。'],
  recovery: ['Original request',request,'显示原请求、签名/确认进度、已扣费用和可用恢复动作。'],
  result: ['Player Complete · Success',request,'显示 Soul、OC、Maker 版本和原操作回执。'],
  owned: ['My Souls · Owned',owned,'卡片只显示 Manage 和 Sell 或 Manage listing。'],
  manage: ['Manage same Soul','/so/soul/{soulId}','核对原成图、来源、同一 Soul、当前持有人和管理动作。'],
  wardrobeTab: ['Wardrobe capability','/so/soul/{soulId}/wardrobe','在同一 Soul 管理页核对开启状态、挂牌只读与当前钱包，再打开实际衣柜。'],
  wardrobe: ['Wardrobe','/so/wardrobe/{soulId}','按发行时能力和当前所有权显示；已启用是永久状态，挂牌时按规格只读。'],
}

const story = (id,title,setup,steps,end,guard,level='H5') => ({id,title,setup,steps,end,guard,level})
// Each action points to the following screen; the final button points to the original entry.
export const stories = [
  story('P01.a','匿名发现与连接','未连接，TINY V1 已发布，公开许可', [['templates','Open Player'],['license','Connect demo wallet'],['wallet','Select OC Owner'],['license','Start making'],['player','Return to Templates']], '同一个 V1 开始编辑。','公开画面仅显示允许公开的素材。'),
  story('P01.b','未发布或已归档的直链','匿名或连接钱包，准确 Release 不可供 Player 使用', [['source','Open Templates'],['templates','Browse published releases']], '回到可用模板，原直链保留对象和原因。','不进入编辑和签名。原发行物单独查。','H5 + 设计'),
  story('P02.a','免费 Maker 基础玩法','OC Owner，TINY V1 已发布，默认无 Pack', [['license','Start making'],['player','Export & Complete'],['export','Player Complete'],['storage','Approve and continue'],['issue','Approve and continue'],['result','My Souls'],['owned','Manage'],['manage','Wardrobe'],['wardrobeTab','Open Wardrobe'],['wardrobe','Return to Player']], '原角色可直接生成并进入同一 Soul；0.04 + 0.06 demo USDC。','不创建 Pack Pass 或用量。'),
  story('P03.a','买 Maker 资格并回原版','OC Owner，有付费 Maker 发布版但无该版访问记录', [['license','Get Maker access'],['access','Approve and continue'],['license','Start making'],['player','View saved recipe']], '取得目标 Maker 资格，在同钱包、同版本继续。','购买是一次性；不并入本次 Complete。'),
  story('P03.b','Maker 购买取消、未知与查原单','付费 Maker 审核中，目标和钱包已锁定', [['access','Cancel review'],['recovery','Resume original request'],['access','Sign · result unknown'],['recovery','Query original transaction'],['license','Start making'],['player','Return to Maker']], '原请求成功才解锁；拒签可继续原审核。','未知期间不重复创建或扣款。查询失败时保留原单与错误。'),
  story('P04.a','已持精确资格重开','同钱包的目标版本记录和已保存配方；作者资格单列', [['license','Start making'],['player','Export & Complete'],['export','Continue editing']], '复用已取得的资格和对应草稿。','H5 作者快捷；v8 证明需要精确类型化 Pass，不能把角色标签当证明。','H5 + v8'),
  story('P04.b','错误钱包','当前钱包与原草稿或请求不匹配', [['source','Connect preparing wallet'],['wallet','Select the preparing wallet'],['recovery','Resume original request'],['player','Continue editing']], '仅在正确钱包重开对应对象。','原付费记录不共享。支持的网络另见 P04.d。'),
  story('P04.c','旧版停止新 Complete','原 Soul 已存在，目标 Release 当前停止新发行', [['source','Open original receipt'],['result','My Souls'],['owned','Manage'],['manage','View original export']], '仍可按权限读原始结果和对应来源。','停新发行时不可绕行；旧素材能否再渲染依权限和可得性。','H5 + v8'),
  story('P04.d','网络不支持','真实签名环境，钱包正确但网络与目标 Release 不一致', [['source','Check supported network'],['wallet','Switch to the supported network'],['license','Recheck release and eligibility'],['player','Continue editing']], '切网后重新定位精确目标并校验原钱包。','H5 无真实网络开关；同名 ID 或历史余额不能放行。','设计'),
  story('P05.a','V1 权限遇到 V2','同钱包有 V1 资格，V2 新权限未买；另 Maker 同理', [['versions','Open V2 Player'],['license','Return to V1'],['player','View original selection']], '保留 V1 配方；若去 V2 需获取 V2 资格并开启自己的草稿。','锁定 root、版本和内容承诺。历史产物不换版。','H5 + v8'),
  story('P06.a','PNG 与 Recipe JSON 只下载','已许可，配方可渲染，选择输出尺寸与背景', [['player','Export & Complete'],['export','Download PNG'],['export','Recipe JSON'],['export','Continue editing'],['player','Return to Templates']], '两个本地文件源于同一选配，账本与附件库没有新增。','断开需要重连再下载；配方不得越权恢复受保护素材。'),
  story('P06.b','断开后回原钱包','草稿含 Pack 样式，已记下两类下载指纹', [['player','Export & Complete'],['wallet','Select OC Owner'],['export','Download PNG'],['export','Recipe JSON'],['export','Continue editing']], '同钱包重连后重新导出并逐字节比对。','断开无新附件、请求或 Soul；错钱包没有 Pack 和原草稿。'),
  story('P07.a','付费 Pack 看清后购买','目标 Pack 已发布，与同一 Maker V1 匹配，未拥有', [['packList','Pack details'],['pack','Review Pack purchase'],['packReview','Approve and continue'],['packReceipt','Return to V1 Player'],['pack','Show Pack Styles'],['styles','Back to Pack details']], '得到当前钱包的精确 Pass，尚未选择；旧配方不变。','旧 H5 未购详情仅锁定描述；带样图、原版直返和隔离选用为候选。','H5 + DLC 候选'),
  story('P07.b','免费领取','同版本、可免费领取，未领 Pass', [['packList','Pack details'],['pack','Claim free Pack'],['packReview','Approve and continue'],['packReceipt','Return to V1 Player'],['pack','Show Pack Styles'],['styles','Back to Pack details']], '0.00 获取 Pass，原选配与使用计数不变。','免费获取不保证 Complete 免费。'),
  story('P07.c','随 Maker 资格内含','精确 Maker 资格有效，Pack 内含', [['packList','Pack details'],['pack','Show Pack Styles'],['styles','Back to Pack details']], '能打开当前 Pack，不产生重复付款。','H5 由 Maker 权限派生；v8 仍核对精确 Maker Pass 与 Pack Pass 流程。','H5 + v8'),
  story('P07.d','Pack 取消与签名未知','未付 Pack 审核已创建，精确报价可恢复', [['packReview','Cancel review'],['recovery','Resume original request'],['packReview','Sign · result unknown'],['recovery','Query original transaction'],['packReceipt','Return to V1 Player'],['pack','Show Pack Styles']], '只在原回执确认后到帐，仍需手动选用。','期间可继续基础配方；不把未明交易当 Pass。'),
  story('P07.e','Pack 报价变更或停售','旧购买审核未确认，价格/修订或新申领状态已改变', [['packReview','Review updated quote'],['pack','All Expansion Packs'],['packList','Open current Pack offer']], '旧报价不付款；可售才重新审核。','已有 Pass 要走 B08，不能用停售推导已失效。'),
  story('P07.f','仅新申领暂停','正确版本、尚无 Pass，当前商品停止新申领', [['pack','All Expansion Packs'],['packList','Continue with base Maker'],['player','Export & Complete'],['export','Continue editing']], '保留基础配方，未购买者可继续基础玩法。','没有新购买动作；已有有效 Pass 去 B08.a。'),
  story('P07.g','Pack 等待准入','Maker 可玩，目标 Pack 尚未获该版准入', [['source','View admission status'],['packList','Continue with base Maker'],['player','Return to Expansion Packs']], '基础玩法可继续；包获准后才能重新打开获取入口。','前往包作者或审核方的私有动作须有各自控制权。','H5 + v8'),
  story('P08.a','已买未选与实际选用','当前钱包已持 Pass，Gear 仍为 Phantom Scope B', [['pack','Show Pack Styles'],['styles','Select Expedition Gear C'],['player','Export & Complete'],['quote','Continue editing'],['player','Restore Phantom Scope B'],['player','Export & Complete'],['export','Recipe JSON']], '仅手选替换 Gear；恢复基础 Gear 后移除该 Pack 的 Complete 行。','相同 Pack 两个不同部位时只计一次；同槽冲突须先处理。','H5 + DLC 候选'),
  story('P08.b','两 Pack 已买与跨部位组合','合格双槽测试 Release，两个实际可用 Pack', [['styles','Select styles in distinct Parts'],['player','Export & Complete'],['quote','Player Complete'],['storage','Approve and continue'],['issue','Approve and continue'],['result','My Souls'],['manage','Open Wardrobe']], '逐 Pack 合计费用，一次成功只按选用 Pack 增一次。','同一发布多款去重；已买但未选与失败均不计使用。','H5 + 设计'),
  story('P09.a','独立 Base Item 选入与释放','兼容槽、Base Included 门槛、钱包持精确未锁实例', [['walletItems','Review Item placement'],['item','Equip this Item'],['player','Review equipped Item'],['item','Unequip'],['walletItems','Read same Item ID']], '同实例出入槽；钱包持有与锁状态各自可查。','Base 样式本身不是实例。H5 Player 缺这一入口。','v8 设计'),
  story('P09.b','独立 External Item 与 Pack 共用','兼容双槽，Open/Certified 当前有效，实例归自己', [['walletItems','Review Item placement'],['item','Equip this Item'],['styles','Select Pack Style in another Part'],['quote','Review original attempt'],['issue','Read result and lock'],['result','My Souls'],['manage','Check delivered and excluded objects']], '两个槽各一个来源。确认核对象及有效权限，按真实回执核验锁和交付。','H5 Player 仅能基础/Pack；v8 合同可证选择，目标客户端和终态锁转移待确认。','v8 设计'),
  story('P09.c','锁在另一 Soul 或另一 Loadout','持 Item，原目标有精确占用记录', [['walletItems','View locked target'],['target','Review unequip at original target'],['target','Return to Player'],['item','Recheck availability']], '有权人从原目标卸下并读回同 Item ID，再在 Player 重验。','无权、原目标挂牌、原签名未知时不跨目标解锁或重复装备。','v8 设计'),
  story('P09.d','挂牌或交易托管','Item 已挂牌或由交易托管持有', [['walletItems','View listing or custody'],['source','Manage own listing'],['source','Return to inventory'],['item','Recheck owner and lock']], '合法撤单/托管退回后重验归属与锁。','已成交转交给买家，卖家不能直接选。','v8 设计'),
  story('P09.e','来源、固定部位与冲突','持实例，但目标 Maker、版本、承诺、Part、槽规则至少一项不匹配', [['walletItems','Show compatibility'],['item','Choose compatible target'],['player','Review selections']], '按实际原因换正确目标或保留原配方。','固定 Part 不接独立 Item，官方 Pack 在 v8 可按专属规则进入；不拿多图层当容量。','v8 设计'),
  story('P09.f','商品定义和他人实例','只有 Product 定义、实例属于他人或独立钱包', [['walletItems','View Product / switch wallet'],['source','View authorized acquisition route'],['walletItems','Recheck wallet holdings']], '合法发行或购买后的同一实例才能进一步校验。','商品控制人不因此持所有实例。','v8 设计'),
  story('P09.g','外部准入变化与历史装备','同一 Product/Item，待审/暂停/归档/撤销或当前有历史占用', [['walletItems','View current admission'],['source','Open original target'],['target','Review unequip'],['item','Recheck after release']], '历史和锁可读，持有人合法释放，重新选用走当前准入。','阻断新选择与新证明。不能许诺历史受保护图层一定可重取。','H5 衣柜 + v8 设计'),
  story('P09.h','Item 锁在另一 Player Loadout','当前钱包持同一实例；锁指向另一 Loadout ID 和修订', [['walletItems','Open original loadout'],['loadout','Review unequip in that loadout'],['loadout','Return to current draft'],['item','Recheck exact instance']], '只有原目标成功释放并刷新锁后，当前配方可再审核。','原 Loadout 失联时保留锁与恢复入口。真实客户端与回执映射待集成。','v8 设计'),
  story('P09.i','未装备 Item 遇准入或生命周期阻断','实例归当前钱包，未锁，准入或商品状态不允许新装', [['walletItems','View current admission'],['source','Back to available Items'],['walletItems','Select another eligible Item'],['item','Recheck compatibility']], '原实例仍按钱包持有状态展示。通过实时检查的另一实例可继续。','等待批准或合法恢复后可再核；归档/撤销不默认可恢复。','v8 设计'),
  story('P09.j','槽已占用或规则冲突','实例可用，但该槽已有选配，或该组合违反规则', [['item','Review existing selection'],['player','Keep current selection or review removal'],['item','Recheck after release']], '保留原槽，或从原目标确认释放后重验。','若目标规则仍不满足，禁提交；两份互斥选择不能同时进入配方。','v8 设计'),
  story('P10.a','可付报价与精确计数','符合规则的已选 Pack，测试免费/每次付费/免费后付费', [['player','Export & Complete'],['quote','Player Complete'],['storage','Approve and continue'],['issue','Approve and continue'],['result','Review phase receipts']], '免费余额、单次价、精确分账和使用行可读，成功一次计一次。','协议与作者费按环境显示。购买价与 Complete 分开。'),
  story('P10.b','每钱包免费用尽或总量封顶','已选 Pack，免费用尽停止/总量封顶，不是报价未知', [['player','Export & Complete'],['quote','Continue editing'],['styles','Remove affected Pack style'],['quote','Review revised quote']], '改用合格样式或去掉受限 Pack 后重新审阅。','不能用付款绕过免费用尽停止或总量封顶。'),
  story('P10.c','提交前规则/报价变更或余额不足','原报价已冻结，发起后规则、额度、金额或余额发生变化', [['quote','Player Complete'],['issue','Check original request'],['recovery','Review current quote'],['quote','Continue editing']], '已确认的第一段留在原回执，受阻阶段不发行也不扣其费用。','保留原快照；按当下环境恢复或重审，未知先查原签名。','H5 + v8'),
  story('P11.a','取消、拒签、失败后继续','已保存原 Complete 请求，持原钱包', [['storage','Cancel review'],['recovery','Resume original request'],['storage','Approve and continue'],['issue','Decline signature'],['recovery','Resume original request'],['issue','Approve and continue'],['result','Review phase receipts']], '成功只补未确认阶段，已确认存储不重复扣。','确认失败独立显示原因与重试机会。失败与拒签不等同。'),
  story('P11.b','签名未知后刷新并查原单','第二阶段已经签名，结果未读到；原请求可定位', [['issue','Sign · result unknown'],['recovery','Query original transaction'],['result','My Souls'],['manage','View same Soul']], '刷新、查询沿原请求和签名；仅确认后进入同 ID。','若仍未知则留在原请求；已发行待索引只读同一回执。'),
  story('P11.c','编辑发生在冻结审核之后','已有原请求，新草稿改了选择、姓名或 Living Content', [['export','Resume Player Complete'],['recovery','View original snapshot'],['export','Continue editing'],['quote','Review edits after retiring old review']], '可继续原快照，或在符合状态时结束旧审核再为新稿报价。','不能把已签未知申请归档并重发；双标签孤立 PNG 另有复验。'),
  story('P11.d','跨设备与已发行待读回','原签名、回执或加密备份，准备钱包正确', [['recovery','Restore original request'],['recovery','Query original transaction'],['result','Read same Soul'],['manage','Open original receipt']], '找回原结果；待索引时保留原 ID 和状态。','只有实际支持的备份/恢复提供能力，不能据本地 demo 宣称钱包链上恢复。','H5 备份 + v8'),
  story('P11.e','确认失败与修复再继续','原 Complete 已有第一段回执；第二段失败且无成功发行', [['recovery','Read confirmed failure'],['recovery','Resume original request'],['issue','Approve and continue'],['result','Read phase receipts']], '可重试时只补第二段，原存储回执和费用保持可查。','配方或报价已失效则先重新审核，不把失败当作未读回。'),
  story('P11.f','已发行待索引或内容接续','已从可信回执读出同一 Soul ID，索引或内容步骤尚未完成', [['result','Open same Soul by ID'],['recovery','Refresh original readback'],['manage','Continue with same Soul']], '从原操作恢复读回或后续内容，已知 Soul ID 始终一致。','发行终态后没有重铸按钮。H5 两段与原生后续内容同步的阶段不能互换。','v8 设计'),
  story('P12.a','发行后用起来与旧版来源','Complete 成功，钱包现持同一 Soul', [['result','My Souls'],['owned','Manage'],['manage','Wardrobe'],['wardrobeTab','Open Wardrobe'],['wardrobe','View original export'],['manage','Return to original receipt']], '同一 Soul/OC 可接续内容与永久衣柜，原成图与当前穿搭分开。','卡片外只有 Manage 和 Sell/Manage listing。'),
  story('P12.b','已挂牌与换手后接续','原 Soul 已挂牌，或同一 Soul 转给 Market Buyer', [['owned','Manage'],['manage','Read Wardrobe capability'],['wardrobe','Manage listing or switch owner'],['owned','Manage as current owner'],['manage','Read same Soul ID']], '交割后仍是原 Soul、Maker Release 与原封面，现持有人按规格管理。','独立 Pack Pass/Item 按各自交割，旧持有人不能继续写。','H5 + 设计'),
  story('B08.a','已有 Pass 遇 H5 停售','同钱包已有 Pass，Pack Published，但新申领 offerPaused', [['packReceipt','Open Pack release'],['pack','Show Pack Styles'],['styles','Select style'],['quote','Review Complete']], '既有资格可选用，单独按当前使用报价校验。','只关新买，保留付款记录与草稿。'),
  story('B08.b','v8 暂停、归档或撤销准入','仍有历史 Pass 或旧配方，Release/准入证明已失效', [['packReceipt','Check live eligibility'],['source','View historical selection'],['source','Remove or replace affected selection'],['player','Review revised recipe']], '历史凭证和已合法取得的原始成图可按权限读；当前新选择或 Complete 受阻。','移除款式不自动删除已附定义。定义证明仍失效时保持阻断；暂停恢复后重验，合法重建路径待确认。','v8 设计'),
  story('B08.c','控制权转移和父版更新','旧 Pack Pass 指向不可变 Release，Maker 或 Pack 控制者已变更', [['packReceipt','Check live eligibility'],['versions','Open original Maker version'],['source','Recheck original Pass'],['styles','Select if currently eligible']], '不改 Pass 主体、父版或配方，重新核验当前 ACTIVE、准入与费用。','控制 Cap 只改变写权限；旧 Pass 不迁移至新版。','v8 设计'),
  story('B08.d','v8 暂停后恢复再核验','原 Pass 仍在。控制者已使 Release 恢复 ACTIVE，准入须实时复验', [['source','Check live eligibility'],['pack','Show Pack Styles if eligible'],['styles','Select compatible style'],['quote','Review current Complete']], '在实际证明恢复后才可选择和重新报价。','若准入、附加定义或认证仍失效，保留历史并走 B08.b。','v8 设计'),
]

const axis = (id, label, status, action, story, detail = []) => ({ id, label, status, action, story, detail })
export const packs = [
  axis('PK00','Base Maker','当前配方无目标 Pack 及其费用。','Open base Player','P02.a'),
  axis('PK01','Free claim','未领，领取确认前无 Pass。','Claim free Pack','P07.b'),
  axis('PK02','Access required','4.00 demo USDC 一次性；款式可浏览。','Pack details','P07.a'),
  axis('PK03','Pending readback','未读回购买结果，继续基础玩法。','Query original request','P07.d',[
    ['PK03.a','免费领取结果未知；继续查询同一请求','P07.d'],
    ['PK03.b','付费购买结果未知；显示一次性费用，不重复签','P07.d']]),
  axis('PK04','Included with Maker','精确版 Maker 资格带来 Pack 使用来源，当前未选。','Show Pack Styles','P07.c'),
  axis('PK05','Claimed · not selected','已领免费 Pass；当前配方、Complete 费用与用量不变。','Show Pack Styles','P07.b'),
  axis('PK06','Purchased · not selected','已有本钱包 Pass；Gear 仍为 Phantom Scope B。','Show Pack Styles','P08.a'),
  axis('PK07','In use · eligible','样式已入配方；按实际准确 Release 核价、去重。','Review Complete','P10.a',[
    ['PK07.a','无限免费：一次性获取与使用分账独立','P10.a'],
    ['PK07.b','每次付费：按本次实际使用价格核价','P10.a'],
    ['PK07.c','免费额度仍有剩余：0.00 且成功后扣一次额度','P10.a'],
    ['PK07.d','免费用完后付费：显示已转为按次价格','P10.a'],
    ['PK07.e','同包多 Style 去重，多包逐行相加','P08.b']]),
  axis('PK08','In use · Complete blocked','配方仍保留，先按原因重审或调配方。','Review blocker','P10.b',[
    ['PK08.a','每钱包额度耗尽后停止；只能移除受阻选择','P10.b'],
    ['PK08.b','全局总发行量封顶；不能补款解锁','P10.b'],
    ['PK08.c','报价/修订过期；保留原请求与已付阶段后重审','P10.c'],
    ['PK08.d','余额不足；核对当前钱包或退出报价，不扣未确认阶段','P10.c']]),
  axis('PK09','Incompatible Pass','旧凭证可查；当前目标无资格。','Check exact source','P05.a',[
    ['PK09.a','错钱包：可回购买钱包；不把 Pass 搬过来','P04.b'],
    ['PK09.b','错 Maker：回 Pass 绑定的 Maker','P05.a'],
    ['PK09.c','错版本/承诺：回原版本，或为当前版另取得资格','P05.a']]),
  axis('PK10','New claims paused','未持有效凭证，当前不可领取或购买。','View offer status','P07.e',[
    ['PK10.a','H5 仅停售，未购者不可买，已有者走 B08.a','P07.f'],
    ['PK10.b','未获准入的包不进入公开可选列表，保留可披露对象状态','P07.g']]),
  axis('PK11','Historical access · blocked','凭证与当前准入分别显示；不把历史配方当可提交。','Check live eligibility','B08.b',[
    ['PK11.a','v8 Release 暂停：恢复 ACTIVE 后重验','B08.d'],
    ['PK11.b','v8 Release 归档：从编辑配方移除并查看旧结果','B08.b'],
    ['PK11.c','v8 准入撤销：保留原凭证，阻断新选择/完成证明','B08.b'],
    ['PK11.d','内容凭据或访问证明不可用：检查原版本与认证，按实际权限读回','B08.b']]),
]
export const equipment = [
  axis('EQ00','Base and Pack only','钱包未使用独立实例。','Open base Player','P02.a'),
  axis('EQ01','Base Item · available','实例归当前钱包、未锁，目标槽和 Included 门槛合格。','Review Item placement','P09.a'),
  axis('EQ02','External Item · available','同钱包、未锁、目标槽合格，当前 Open 或 Certified。','Review Item placement','P09.b',[
    ['EQ02.a','Open：验证目标开放和实例来源','P09.b'],
    ['EQ02.b','Certified：核对应准入对象与版本','P09.b']]),
  axis('EQ03','Equipped here','配方与锁同时指向原实例；可审阅、在原目标释放。','Review equipped Item','P09.b'),
  axis('EQ04','Locked on a Soul','锁目标为已有 Soul 和明确槽位；仅能在原目标按权限处理。','View locked Soul','P09.c'),
  axis('EQ05','Locked in another loadout','同一 Item 锁在另一配方；不在新配方释放。','Open original loadout','P09.h'),
  axis('EQ06','Listing or custody','交易期间禁止新装；先确认订单、托管和当前持有人。','View listing or custody','P09.d',[
    ['EQ06.a','自有挂牌：先合法撤单，确认同实例释放','P09.d'],
    ['EQ06.b','托管中：核对真实订单/能力及可退出状态','P09.d'],
    ['EQ06.c','已成交：旧钱包只读原历史，新持有人重验','P09.f']]),
  axis('EQ07','Source mismatch','无法提交到当前准确 Root、版本或内容承诺。','Compare releases','P09.e',[
    ['EQ07.a','不同 Root：显示来源和目标，不给本槽提交','P09.e'],
    ['EQ07.b','不同 Maker 版本：用原发布版或选匹配实例','P09.e'],
    ['EQ07.c','承诺不匹配：停提交，读取真实认证；版本号相同也不能放行','P09.e']]),
  axis('EQ08','Incompatible Part or rule','核对部位、固定、容量或组合条件。','Review compatibility','P09.e',[
    ['EQ08.a','不同 Part：换兼容槽','P09.e'],
    ['EQ08.b','固定 Part 或行为禁用：无独立 Item 选用入口','P09.e'],
    ['EQ08.c','槽容量满：明确释放/替换，不做双占用','P09.j'],
    ['EQ08.d','组合规则冲突：保留原选配，说明冲突部位','P09.j']]),
  axis('EQ09','Admission or lifecycle blocked','未装，不可新装。显示精确当前政策。','View current admission','P09.i',[
    ['EQ09.a','待审/未准入：显示状态，等真实审核','P09.i'],
    ['EQ09.b','暂停：恢复后重验；不要偷偷重新装','P09.i'],
    ['EQ09.c','归档：退出新装；已发对象归属另查','P09.i'],
    ['EQ09.d','撤销：新装备和新证明阻断，原已装转 EQ10','P09.i']]),
  axis('EQ10','Historical equipped Item','显示旧占用和当前资格；原有合规退出单独判断。','Open original target','P09.g'),
  axis('EQ11','Other holder or Product only','独立实例尚未归当前钱包。','View authorized acquisition','P09.f',[
    ['EQ11.a','其他钱包持实例：只查可公开信息，切到持有钱包重验','P09.f'],
    ['EQ11.b','只有 Product：到合法发行或市场，不当库存','P09.f']]),
]

export const combos = packs.flatMap(pack => equipment.map(item => ({
  id: pack.id + '/' + item.id,
  layout: 'same workspace with separate Pack and Item panels',
  player: pack.story,
  item: item.story,
  variants: [...pack.detail,...item.detail].map(([id]) => id),
  evidence: item.id === 'EQ00' ? 'H5 where supported; inspect journey' : 'design; native support varies by deployment',
  samePart: ['PK07','PK08','PK11'].includes(pack.id) && ['EQ03','EQ10'].includes(item.id)
    ? 'unreachable when both are current selections; use distinct Parts or explicitly release/replace'
    : 'candidate validation by exact Part, compatibility and locks',
  check: 'Judge each object independently. Fees count only selected Packs. Native attached definitions can still require proof when unused.',
})))
