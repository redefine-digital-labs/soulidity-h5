// Each route names one visible state. Actions choose a fixture outcome or follow its next screen.
const wallet = ['Wallet', 'OC Owner']
const source = ['Source file', 'lantern-keeper-oc.json']
const request = ['Saved request', 'REQ-00101']
const legacy = ['Source object', 'LEGACY-42 · synthetic fixture']
const fixed = [
  ['character_title → Name', 'Lantern Keeper'],
  ['short_bio → Description', 'A night archivist who relights the lost route markers.'],
  ['world_note → Skip', '仅保留在源文件'],
]
const phase1 = ['Storage receipt', 'REQ-00101/1/1 · 0.04 demo USDC']
const phases = [phase1, ['Issuance receipt', 'REQ-00101/2/2 · 0.06 demo USDC']]
const h5 = 'H5 画面与控件可复用'
const design = '目标设计 · 待集成复验'
const gated = '目标设计 · 真实能力待核'
export const scenes = {
  start: {
    id:'S03 · S04', title:'Choose Source', basis:design,
    body:'从 + New → Import Soul 进入文件导入。从原回执或 My Souls 进入已有对象的核验。请选择这次的意图。',
    rows:[wallet,['Object','本地资料或既有对象'],['费用','预检和本地映射无需签名']],
    actions:[['Import a local file','upload'],['Verify an existing Soul','legacy'],['Find an original request','saved'],['查看权限门禁','identity']],
  },
  identity: {
    id:'S03.05', title:'Connect the correct wallet', basis:design,
    body:'按当前门禁显示一条明确原因。断连先连接。错网络切回原环境。错账户则显示准备请求的钱包；该账户仍可查看获准的公开字段。',
    rows:[['连接状态','Disconnected → Connect wallet'],['网络不符','Wrong network → 切回原请求网络'],['账户不符','Market Buyer → 切回 OC Owner']],
    actions:[['连接 OC Owner · 返回导入','upload'],['查看错网络','wrong-network'],['查看错钱包下的请求','wrong-wallet'],['查看其他钱包的详情','public']],
  },
  'wrong-network': {
    id:'S03.05-b', title:'Switch to the original network', basis:gated,
    body:'网络与原请求不符时停止签名和权属判断。切回原网络，重新核对钱包和原对象。',
    rows:[['Current network','Network B · 示例'],['Required network','Network A · 示例']],
    disabled:'Approve and continue', actions:[['切回原网络并核验','identity'],['退出','start']],
  },
  upload: {
    id:'S03.01 · S03.02 · S03.03', title:'Upload source data', basis:h5,
    body:'JSON 读取一个角色对象的顶层文本。CSV 应先确认一行、表头和角色身份。此原型使用固定示例演练各处理结果。',
    rows:[wallet,['Source format','JSON file / CSV row'],['File size','H5 读取上限 1 MiB']],
    actions:[['选择有效 JSON','mapping'],['选择单行 CSV','csv'],['选择损坏 JSON','invalid'],['选择多角色 CSV','csv-multi'],['选择旧格式','format'],['Back','start']],
  },
  invalid: {
    id:'S03.03', title:'Upload source data', basis:design,
    body:'broken-replacement.json 解析失败。活动来源、解析预览和旧资料已清空。请重选有效文件。',
    rows:[['Current source','空'],['Could not parse','可能是语法错误、空对象、无可映射文本或超过上限。实际提示应显示具体原因。'],['Draft and request','停在本步骤 · 0 笔请求']],
    disabled:'Continue', evidence:'../screens/01-bad-replacement-320.png',
    actions:[['Select valid file','mapping'],['Back to source','upload']],
  },
  csv: {
    id:'S03.02', title:'Review a CSV character', basis:design,
    body:'单行 CSV 和 JSON 进入同一映射表。签前仍要显示实际文件名、行数和第一列键，不能带回旧源的姓名。',
    rows:[['Source file','lantern-keeper.csv'],['Selected row','1 / 1'],['Source keys','character_title, short_bio, world_note']],
    actions:[['Map CSV fields','mapping-csv'],['Change source','upload']],
  },
  'csv-multi': {
    id:'S03.02-b', title:'Choose one character', basis:design,
    body:'文件含多个角色。当前 H5 仅使用第一条数据行。目标要求明确选择目标行或先拆成单角色文件。',
    rows:[['Source file','two-characters.csv'],['Data rows','2'],['Target','未选择']],
    disabled:'Continue', actions:[['上传单行文件','csv'],['Change source','upload']],
  },
  format: {
    id:'S04.01', title:'Check a legacy export', basis:gated,
    body:'Markdown 与 .character 可在已存原版 UI 的 Local File 路径解析。当前 H5 导入选择器只支持 JSON / CSV。旧格式的解析成功仅代表可映射。',
    rows:[['Legacy file','keeper-original.md / keeper-original.character'],['Format result','需要使用受支持的读取器，或显式转换成单角色 JSON'],['Original asset','无可信链上对象证明']],
    actions:[['转换后重新选择 JSON','mapping'],['核对已有对象','legacy'],['取消回来源','start']],
  },
  mapping: {
    id:'S03.01 · S03.04', title:'Map fields and add content', basis:h5,
    body:'核对每个 Destination，上传封面并裁切。分别选择 soul.md 和 memory.md。手填 Name 时应标出该值的来源。',
    rows:[source,...fixed,['Cover / Living Content','原成图 / soul.md / memory.md'],['Appearance','Use the uploaded cover']],
    cover:true, evidence:'../screens/02-mapping-corrected-1440.png',
    actions:[['Continue','preview'],['查看映射冲突','wrong-map'],['Change source','upload'],['取消','start']],
  },
  'mapping-csv': {
    id:'S03.02', title:'Map CSV fields and add content', basis:design,
    body:'以所选 CSV 的第 1 行填写映射和内容。复用字段、裁切和 Living Content 控件。',
    rows:[['Source file','lantern-keeper.csv · row 1'],...fixed,['Cover / Living Content','原成图 / soul.md / memory.md']],
    cover:true, actions:[['Continue','preview-csv'],['Change source','csv']],
  },
  'wrong-map': {
    id:'S03.04', title:'Review an incorrect mapping', basis:design,
    body:'简介被映射到 Name。重选 character_title 后，原占用该 Destination 的项回 Skip。全部 Skip 且未填写 Name 时不能预览。',
    rows:[['short_bio → Name','A night archivist who relights the lost route markers.'],['character_title → Skip','Lantern Keeper'],['Required content','封面、人格、创始记忆须分别满足']],
    actions:[['重映射为角色名','mapping'],['Change source','upload']],
  },
  preview: {
    id:'S03.01 · S03.04', title:'Ready to Import', basis:design,
    body:'显示来源与最终值对照。点开两份文档并确认新 Soul 的收件钱包。封面模式且不挂牌。',
    rows:[wallet,source,...fixed,['Identity','发行成功后生成新 Soul ID'],['费用阶段','先审存储，再审发行']],
    cover:true, evidence:'../screens/04-corrected-preview-1440.png',
    actions:[['Review fees & continue','storage'],['Back · 修改映射','mapping'],['Cancel','start']],
  },
  'preview-csv': {
    id:'S03.02', title:'Ready to Import · CSV', basis:design,
    body:'CSV 文件及行号要随同审核。后续费用、权限和恢复流程与 JSON 同屏，原请求保留对应文件名。',
    rows:[wallet,['Source file','lantern-keeper.csv · row 1'],...fixed,['Identity','发行成功后生成新 Soul ID']],
    cover:true, actions:[['Review fees & continue','storage-csv'],['Back · 修改 CSV 映射','mapping-csv']],
  },
  'storage-csv': {
    id:'S03.02', title:'Review storage cost · CSV', basis:design,
    body:'同一费用与签名流程。此情境沿原 CSV 审核记录继续。最终 Manage 读回 CSV 文件名与映射。',
    rows:[wallet,['Source file','lantern-keeper.csv · row 1'],['费用示例','0.04 + 0.06 demo USDC']],
    actions:[['Approve and continue','issue-csv'],['Cancel review','preview-csv']],
  },
  'issue-csv': {
    id:'S03.02', title:'Create Soul · CSV', basis:design,
    body:'存储确认后继续审阅原 CSV 的发行费用。同一请求也可进入加密恢复示例。',
    rows:[wallet,['Source file','lantern-keeper.csv · row 1'],phase1,['Issuance fee','0.06 demo USDC']],
    actions:[['Approve and confirm','success-csv'],['Sign · result unknown','unknown-csv'],['Cancel review','storage-csv']],
  },
  'unknown-csv': {
    id:'S03.02 · S03.09', title:'Result unknown · CSV', basis:h5,
    body:'在错钱包下导入加密备份会被拦截。原准备钱包可在干净浏览器恢复原请求。',
    rows:[wallet,['Source file','lantern-keeper.csv · row 1'],phase1,['Signed reference','REQ-00101/2/1']],
    evidence:'../screens/10-csv-original-request-restored-1440.png',
    actions:[['用原钱包查询 · 已确认','success-csv'],['仍未知 · 保留原请求','unknown-csv']],
  },
  'success-csv': {
    id:'S03.02', title:'Import Soul · Success · CSV', basis:design,
    body:'示例为独立情境。展开回执可确认两个阶段，再读回该 CSV 所创建的 Soul。',
    rows:[wallet,['Source file','lantern-keeper.csv · row 1'],['Result','SOUL-CSV-DEMO · 2 / 2'],...fixed],
    actions:[['My Souls · 找到该 CSV 的 Soul','owned-csv'],['查看原 CSV 预览','preview-csv']],
  },
  'owned-csv': {
    id:'S03.02', title:'My Souls · CSV import', basis:design,
    rows:[['Asset','SOUL-CSV-DEMO · Lantern Keeper'],['State','Held · Import'],wallet],
    actions:[['Manage','manage-csv'],['Sell','sell-csv']],
  },
  'manage-csv': {
    id:'S03.02', title:'Lantern Keeper · Overview · CSV', basis:design,
    body:'从 Owned 打开本次 CSV 导入的同一资产。角色内容从同一 Soul 内读取。',
    rows:[wallet,['Soul ID','SOUL-CSV-DEMO'],['Import source','lantern-keeper.csv · row 1'],...fixed],
    actions:[['读取上传的人格与创始记忆','content-csv'],['Back to My Souls','owned-csv']],
  },
  'content-csv': {
    id:'S03.02', title:'Living Content · CSV import', basis:design,
    body:'OC Owner 可打开该 Soul 的 Soul Character 和 Memory。', content:true,
    rows:[['Soul ID','SOUL-CSV-DEMO'],['Soul Character','soul.md'],['Founding Memory','memory.md']],
    actions:[['Back to Overview','manage-csv']],
  },
  'sell-csv': {
    id:'S03.02 · S03.10', title:'Sell · CSV import', basis:design,
    rows:[['Soul ID','SOUL-CSV-DEMO'],['Next task','18 · 同一对象的报价和审核']],
    actions:[['返回本对象持仓','owned-csv']],
  },
  storage: {
    id:'S03.06 · S03.07', title:'Review storage cost', basis:h5,
    body:'确认费用与收件钱包。演示币仅用于 H5 流程。生产报价、币种和 gas 由对应环境核验。',
    rows:[wallet,request,source,['Progress','0 / 2'],['Fee','0.04 demo USDC']],
    actions:[['Approve and continue','issue'],['Cancel review','cancelled'],['Decline signature','declined']],
  },
  issue: {
    id:'S03.06 · S03.07 · S03.08', title:'Create Soul', basis:h5,
    body:'存储已确认，发行未确认。原存储回执要继续沿用。',
    rows:[wallet,request,phase1,['Progress','1 / 2'],['Issuance fee','0.06 demo USDC']],
    actions:[['Approve and confirm','success-direct'],['Cancel review','cancelled-after-storage'],['Decline signature','declined-after-storage'],['Simulate confirmed failure','failed'],['Sign · result unknown','unknown']],
  },
  cancelled: {
    id:'S03.06-a', title:'Review cancelled', basis:h5,
    rows:[wallet,request,['Progress','0 / 2 · 存储尚未开始'],['New holdings','0']],
    actions:[['Resume original request','storage'],['Saved requests','saved-unstarted']],
  },
  declined: {
    id:'S03.06-b', title:'Signature declined', basis:h5,
    rows:[wallet,request,['Progress','0 / 2 · 签名未提交'],['New holdings','0']],
    actions:[['Resume original request','storage'],['Saved requests','saved-unstarted']],
  },
  'cancelled-after-storage': {
    id:'S03.06-a', title:'Review cancelled · after storage', basis:h5,
    rows:[wallet,request,phase1,['Progress','1 / 2 · 发行尚未开始']],
    actions:[['Resume original request','issue'],['Saved requests','saved-storage']],
  },
  'declined-after-storage': {
    id:'S03.06-b', title:'Signature declined · after storage', basis:h5,
    rows:[wallet,request,phase1,['Progress','1 / 2 · 发行签名未提交']],
    actions:[['Resume original request','issue'],['Saved requests','saved-storage']],
  },
  failed: {
    id:'S03.07', title:'Confirmed failure', basis:h5,
    body:'保留已确认阶段。确认失败与查询覆盖不足应分开。生产链上失败仍可能扣 gas，应按原 effects 对账。',
    rows:[wallet,request,phase1,['Issuance','确认失败 · 未产生新 Soul']],
    evidence:'../screens/05a-confirmed-failure-1440.png',
    actions:[['Resume original request','issue'],['Saved requests','saved-storage']],
  },
  saved: {
    id:'S03.08 · S03.09', title:'Saved requests', basis:h5,
    rows:[wallet,request,['Status','Result unknown · 1 / 2'],['Signed reference','REQ-00101/2/2']],
    actions:[['Open original request','unknown'],['Encrypted backup and recovery','backup'],['以 Market Buyer 打开原链接','wrong-wallet'],['查旧交易摘要','old-request']],
  },
  'saved-unstarted': {
    id:'S03.06', title:'Saved requests · 0 / 2', basis:h5,
    rows:[wallet,request,['Status','原审核已保存 · 尚无确认阶段']],
    actions:[['Open original request','storage']],
  },
  'saved-storage': {
    id:'S03.06 · S03.07', title:'Saved requests · 1 / 2', basis:h5,
    rows:[wallet,request,phase1,['Status','发行仍待处理']],
    actions:[['Open original request','issue']],
  },
  unknown: {
    id:'S03.08-a', title:'Result unknown', basis:design,
    body:'刷新页面保留本画面和原引用。按原引用查询。查询没有足够覆盖时仍保持未知，直到读到明确终态。',
    rows:[wallet,request,phase1,['Signed reference','REQ-00101/2/2'],['Issuance','等待原交易查询']],
    disabled:'Submit a new issuance', evidence:'../screens/05-original-request-1440.png',
    actions:[['查询 · 仍未确定','unknown-no-coverage'],['查询 · 证实失败','failed'],['查询 · 已成功','success'],['返回 Saved requests','saved']],
  },
  'unknown-no-coverage': {
    id:'S03.08-a', title:'Query returned no final outcome', basis:design,
    body:'本次读回没有确切终态。保留已确认存储和原签名引用。退出或刷新后再查同一请求。',
    rows:[wallet,request,phase1,['Signed reference','REQ-00101/2/2'],['Coverage','没有可确认的完整结果']],
    disabled:'Submit a new issuance', actions:[['返回原请求','unknown'],['Saved requests','saved']],
  },
  'wrong-wallet': {
    id:'S03.05 · S03.08', title:'Saved request · wrong wallet', basis:h5,
    body:'当前 Market Buyer 看不到该钱包的请求与载荷，也不能续签。切回原钱包按原请求查询。',
    rows:[['Current wallet','Market Buyer'],['Required wallet','OC Owner']],
    actions:[['Switch to OC Owner','saved'],['返回公开详情示例','public']],
  },
  backup: {
    id:'S03.09', title:'Encrypted backup and recovery', basis:design,
    body:'在同一账本打开已有原请求。冷重开使用包含演示账本与本地附件的加密备份，并连接准备钱包。只含原请求的备份不用于重建全新演示账本。',
    rows:[wallet,request,['Backup check','可解密、属于原钱包、目标账本允许恢复'],['结果','恢复原请求与原引用']],
    actions:[['合法备份 · Restore original request','unknown'],['错钱包或错凭证','backup-blocked'],['Back','saved']],
  },
  'backup-blocked': {
    id:'S03.09-b', title:'Restore original request blocked', basis:design,
    body:'分别显示密语错误、非准备钱包、缺附件或目标账本已有工作。保留原请求，改用正确备份、原账本或新会话。',
    disabled:'Restore encrypted session', actions:[['重新核验备份','backup'],['回原请求','saved']],
  },
  success: {
    id:'S03.01 · S03.08-c', title:'Import Soul · Success', basis:h5,
    rows:[wallet,request,...phases,['Result','SOUL-00102 · OC-00102 · 2 / 2']],
    evidence:'../screens/06-success-receipt-1440.png',
    actions:[['View Soul','manage'],['My Souls','owned'],['发行已确认但列表未收录','indexing']],
  },
  'success-direct': {
    id:'S03.01', title:'Import Soul · Success', basis:h5,
    rows:[wallet,request,phase1,['Issuance receipt','REQ-00101/2/1 · 0.06 demo USDC'],['Result','SOUL-00102 · OC-00102 · 2 / 2']],
    actions:[['View Soul','manage'],['My Souls','owned']],
  },
  indexing: {
    id:'S03.08-b · S04.06', title:'Confirmed · awaiting holdings index', basis:gated,
    body:'已有成功 effects 和对象 ID 时，用原回执打开对象并刷新持仓。若只有索引未命中，回原摘要核对覆盖。',
    rows:[request,['Original object','SOUL-00102'],['Index','未收录或尚在同步']],
    disabled:'Mint again', actions:[['Open original object','manage'],['Refresh holdings','owned'],['查询原请求','saved']],
  },
  owned: {
    id:'S03.10', title:'My Souls · Owned', basis:h5,
    rows:[wallet,['Asset','Lantern Keeper · SOUL-00102'],['Status','Held · Import']],
    cover:true, evidence:'../screens/06a-owned-actions-1440.png',
    actions:[['Manage','manage'],['Sell','sell']],
  },
  'owned-listed': {
    id:'S03.10-b', title:'My Souls · Listed', basis:design,
    rows:[wallet,['Asset','Lantern Keeper · SOUL-00102'],['Status','Listed · Wardrobe read-only']],
    cover:true, actions:[['Manage','listed'],['Manage listing','sell']],
  },
  sell: {
    id:'S03.10', title:'Soul trading', basis:design,
    body:'在同一 Soul 的交易区进行报价、复核与撤单，移交角色 18。交易操作使用当前持有人钱包。',
    rows:[wallet,['Soul ID','SOUL-00102'],['Listed fixture','已挂牌时撤单后返回 Manage 恢复允许的装备动作']],
    actions:[['回未挂牌持仓','owned'],['查看挂牌后情境','owned-listed']],
  },
  manage: {
    id:'S03.10 · S03.11', title:'Lantern Keeper · Overview', basis:h5,
    rows:[wallet,['Soul ID','SOUL-00102'],['State object','STATE-00102'],source,...fixed],
    cover:true, evidence:'../screens/07-imported-mapping-390.png',
    actions:[['Soul Character / Memory','content'],['Wardrobe','wardrobe'],['切换到 Market Buyer','public'],['My Souls','owned']],
  },
  content: {
    id:'S03.01 · S03.11', title:'Soul Character / Memory', basis:h5, content:true,
    rows:[['Soul ID','SOUL-00102'],wallet,['Soul Character','soul.md · 原人格'],['Founding Memory','memory.md · 原创始记忆']],
    actions:[['下载示例 soul.md','../../fixtures/soul.md'],['打开示例 memory.md','../../fixtures/memory.md'],['Overview','manage']],
  },
  public: {
    id:'S03.11', title:'Lantern Keeper · limited access', basis:h5,
    body:'公开详情显示角色名、简介和封面。无当前权限的其他钱包看不到本地文件名、导入字段表和私人人格。已获授权的范围由内容线独立判断。',
    rows:[['Current wallet','Market Buyer'],['Soul ID','SOUL-00102'],['Soul Character','Locked']],
    cover:true, actions:[['Switch to OC Owner','manage'],['返回角色入口','start']],
  },
  wardrobe: {
    id:'S03.10', title:'Wardrobe · same Soul', basis:h5,
    body:'从 Manage 进入衣柜。当前持有人与支持能力通过才可开启。开启后一直保留，原封面与当前装备独立。',
    rows:[wallet,['Soul / State','SOUL-00102 / STATE-00102'],['Setting up','复用原图层和槽设置组件，单独审批永久启用']],
    evidence:'../screens/08-same-soul-wardrobe-1440.png',
    actions:[['查看已开启后的合法结果','wardrobe-on'],['查看挂牌时的同一 Soul','listed'],['Overview','manage']],
  },
  'wardrobe-on': {
    id:'S03.10-a', title:'Permanently enabled', basis:h5,
    rows:[wallet,['Soul / State','SOUL-00102 / STATE-00102'],['Original artwork','原成图仍可读'],['Used by','同一 Soul 的 Wardrobe / 已持有可用配置']],
    evidence:'../screens/08-same-soul-wardrobe-1440.png',
    actions:[['Overview','manage'],['查看挂牌后的只读结果','listed']],
  },
  listed: {
    id:'S03.10-b', title:'Wardrobe · listed', basis:design,
    body:'挂牌状态下按现有规格只读，未开启的 Soul 不能在挂牌时开启。撤单确认后重新核权，已开启衣柜仍保持。',
    rows:[wallet,['Soul ID','SOUL-00102'],['Trading state','Listed'],['Available action','View Wardrobe status']],
    disabled:'Apply equipment', actions:[['Manage listing','sell'],['Back to Listed holding','owned-listed']],
  },
  legacy: {
    id:'S04.02 · S04.03 · S04.04', title:'Verify original asset', basis:gated,
    body:'从原回执或持仓进入。分别查网络、原对象、type origin、可调用版本/ABI、当前托管及 owner/cap 和本次动作门禁。',
    rows:[legacy,['Evidence','原摘要或对象查询 + 当前读回'],['Policy','按具体动作核验']],
    actions:[['同谱系、可读','legacy-read'],['同谱系、已核本次写能力','legacy-write'],['未证或不兼容','legacy-block'],['仅持仓索引未命中','legacy-index'],['查旧操作','old-request'],['Back','start']],
  },
  'legacy-read': {
    id:'S04.02', title:'Open original Soul · verified read', basis:gated,
    body:'已证原对象和读能力。打开同一 ID 的 Manage 或合法只读页。授权读取按内容版本与 scope 判断，不能从读取反推写入许可。',
    rows:[legacy,['Lineage','同网络 · origin-A · callable-A-v3 已验证'],['Ownership','当前 OC Owner / 托管已查证'],['费用','无新的发行费']],
    actions:[['继续使用同一对象','legacy-use'],['查看写门槛','legacy-write'],['返回核验','legacy']],
  },
  'legacy-write': {
    id:'S04.03', title:'Continue an authorized action', basis:gated,
    body:'合格的当前持有者已查证托管、目标 Kind/版本、确切 ABI、Gate/Registry 和当前有效 scope。具体动作进入原对象的工作台审阅。',
    rows:[legacy,['Allowed action','示例为核准的内容写入；只执行审阅中的动作'],['Delivery','同一 Soul ID · 原交易及版本读回'],['费用','按原对象的动作报价']],
    actions:[['按原对象接续','legacy-review'],['取消回只读','legacy-read'],['当前能力已变','legacy-block']],
  },
  'legacy-review': {
    id:'S04.03', title:'Review an authorized update', basis:gated,
    body:'本情境仅演练一个已证合格的内容操作。重新核对当前钱包、Kind、原修订和实际报价。',
    rows:[legacy,wallet,['Example action','追加已审阅的记忆'],['Expected content revision','2 → 3'],['Fee','按原环境报价']],
    actions:[['演练确认后的读回','legacy-applied'],['Cancel review','legacy-read'],['原交易结果未知','legacy-write-unknown']],
  },
  'legacy-write-unknown': {
    id:'S04.03 · S04.06', title:'Authorized update result unknown', basis:gated,
    rows:[legacy,['Original attempt','digest-UPDATE-42 · synthetic fixture'],['Status','同一更新请求仍待查询'],['Current version','保持最近一次已确认的记忆版本']],
    disabled:'Submit update again',
    actions:[['查询同一更新 · 已成功','legacy-applied'],['查询同一更新 · 证实失败','legacy-write-failed'],['仍未知 · 保留原请求','legacy-write-unknown']],
  },
  'legacy-write-failed': {
    id:'S04.03 · S04.06', title:'Authorized update confirmed failure', basis:gated,
    rows:[legacy,['Original attempt','digest-UPDATE-42 · synthetic fixture'],['Result','原修订仍有效，费用按 effects 核对']],
    actions:[['重新核验本次能力','legacy-write'],['回同一对象只读','legacy-read']],
  },
  'legacy-applied': {
    id:'S04.03', title:'Authorized update confirmed', basis:gated,
    rows:[legacy,['Result','原 ID LEGACY-42 · Memory revision 3'],['Verification','同一原对象打开新版本并核对追加文本']],
    actions:[['打开原对象','legacy-use'],['查看原记录','old-request']],
  },
  'legacy-use': {
    id:'S04.02 · S04.03', title:'Manage original Soul', basis:gated,
    rows:[legacy,['Identity','仍是 LEGACY-42'],['Use','按当前 scope 读取已核版本。获准写入后核同一 ID 与新版本。'],['Handoff','10 接原对象，15/16 按 Kind 授权']],
    actions:[['回原核验','legacy'],['回原交易','old-request']],
  },
  'legacy-block': {
    id:'S04.04 · S04.07', title:'Original continuation unavailable', basis:gated,
    body:'为具体能力显示拒绝原因。可合法读回的历史仍可打开。缺来源许可时停止。具备素材权利且用户主动选择时，可审阅单独的新铸。',
    rows:[legacy,['Identity checks','错网络、type origin/ABI 不符、托管/Cap 未证、仅索引未命中'],['Capability checks','Gate/Kind 暂停、撤销或只读，按该版本限制新动作']],
    disabled:'Write to original Soul',
    actions:[['错网络','legacy-network'],['类型或 ABI 不符','legacy-abi'],['托管/Cap 未证','legacy-custody'],['暂停、撤销或退役','legacy-retired'],['已有素材权利 · 另铸审阅','fork'],['素材权利未证','rights-blocked'],['重新核验','legacy']],
  },
  'legacy-network': {
    id:'S04.04-a', title:'Original network does not match', basis:gated,
    rows:[legacy,['Source network','A · 示例'],['Connected network','B · 示例']],
    disabled:'Write to original Soul', actions:[['切回原网络后重验','legacy'],['退出','start']],
  },
  'legacy-abi': {
    id:'S04.04-b', title:'Unsupported object type or ABI', basis:gated,
    rows:[legacy,['Source type origin','origin-B · 示例'],['Target expects','origin-A · 示例'],['Result','相似的对象名称与封面不足以确定兼容']],
    disabled:'Write to original Soul', actions:[['查原回执或兼容只读器','old-request'],['有素材权利 · 另铸审阅','fork'],['返回核验','legacy']],
  },
  'legacy-custody': {
    id:'S04.04-c', title:'Current custody is unverified', basis:gated,
    rows:[legacy,['Custody','缺当前 holder / Kiosk / Account 或 Cap 证据'],['Access','仅展示已获准的历史读取']],
    disabled:'Write to original Soul', actions:[['验证当前控制后再查','legacy'],['查看原回执','old-request']],
  },
  'legacy-retired': {
    id:'S04.04-d', title:'This action is not currently enabled', basis:gated,
    rows:[legacy,['Current action','Gate 暂停、授权撤销或旧入口退役，按实际证据逐项说明'],['Historical read / exit','分别查该版本允许的读取、退出与新动作']],
    disabled:'Write to original Soul', actions:[['查看合法历史','old-request'],['核对当前能力','legacy']],
  },
  'legacy-index': {
    id:'S04.06-c', title:'Original Soul not in holdings yet', basis:gated,
    rows:[legacy,['Receipt','成功 effects 明确返回同一对象'],['Holdings index','暂未同步']],
    disabled:'Mint again', actions:[['从原回执打开同一对象','legacy-read'],['继续核对原摘要','old-request']],
  },
  'rights-blocked': {
    id:'S04.07', title:'Source permission unavailable', basis:gated,
    body:'仅有图片、文件、对象 ID 或旧回执，不能证明有权使用第三方素材。停止发行，回核实来源或改用自有素材。',
    rows:[legacy,['Rights','Unverified'],['Request','无新发行请求']],
    disabled:'Review fees & continue', actions:[['回来源核验','legacy'],['选择自有文件','upload']],
  },
  fork: {
    id:'S04.05', title:'Review separate issuance', basis:gated,
    body:'这是独立的新 Soul。保留标为用户声明的源引用。另铸不会迁入旧对象的订单、托管、授权、已购权益、装备锁或历史收入。',
    rows:[wallet,legacy,['Material rights','本示例已核对许可'],['Target','新 Soul ID · 当前目标谱系'],['Fees','存储与发行分别重新报价']],
    actions:[['确认另铸 · 查看新请求','fork-review'],['取消回原对象核验','legacy']],
  },
  'fork-review': {
    id:'S04.05', title:'New request · separate mint', basis:gated,
    rows:[wallet,['Original object','LEGACY-42 · 保持原归属'],['New request','REQ-FORK-01 · 独立存储与发行'],['Confirmation','明确新对象、新费用和新收件钱包']],
    actions:[['Approve storage','fork-issue'],['Cancel review','fork']],
  },
  'fork-issue': {
    id:'S04.05', title:'Review new issuance · 1 / 2', basis:gated,
    rows:[wallet,['New request','REQ-FORK-01'],['Storage','原新请求的存储已确认'],['New holdings','尚未增加'],['Issuance fee','按新目标报价']],
    actions:[['Approve issuance','fork-receipt'],['Result unknown','fork-unknown'],['Confirmed failure','fork-failed']],
  },
  'fork-unknown': {
    id:'S04.05 · S03.08-a', title:'New issuance result unknown', basis:gated,
    rows:[['New request','REQ-FORK-01'],['Signed reference','fork-digest-01 · synthetic fixture'],['Status','新请求终态未证']],
    disabled:'Submit a new issuance',
    actions:[['查询该新请求 · 已成功','fork-receipt'],['查询该新请求 · 证实失败','fork-failed'],['仍未知 · 保留原请求','fork-unknown']],
  },
  'fork-failed': {
    id:'S04.05 · S03.07', title:'New issuance confirmed failure', basis:gated,
    rows:[['New request','REQ-FORK-01'],['Storage','保留已确认阶段'],['Issuance','已查证失败 · 无新资产']],
    actions:[['Resume original request','fork-issue'],['回核验','legacy']],
  },
  'fork-receipt': {
    id:'S04.05', title:'Separate issuance confirmed', basis:gated,
    rows:[wallet,['New request','REQ-FORK-01 · 2 / 2'],['New asset','SOUL-NEW-42'],['Original asset','LEGACY-42 · 原归属']],
    actions:[['My Souls','fork-use'],['View Soul','fork-manage']],
  },
  'fork-use': {
    id:'S04.05', title:'My Souls · separate issuance result', basis:gated,
    rows:[['New asset','SOUL-NEW-42 · 当前钱包'],['Original object','LEGACY-42 · 独立存在'],['Origin reference','用户声明 · provenance only']],
    actions:[['Manage','fork-manage'],['Sell','fork-sell']],
  },
  'fork-manage': {
    id:'S04.05', title:'Manage new Soul', basis:gated,
    rows:[['Soul ID','SOUL-NEW-42'],['Source reference','LEGACY-42 · 用户声明'],['Living Content','只读回本次获准重用的文件']],
    actions:[['查看新 Soul 的内容','fork-content'],['返回新持仓','fork-use']],
  },
  'fork-content': {
    id:'S04.05', title:'Living Content · separate Soul', basis:gated,
    rows:[['Soul ID','SOUL-NEW-42'],['Source','本次获准上传并校验的新版本'],['Wallet','OC Owner']],
    actions:[['回新对象 Manage','fork-manage'],['另查原对象','legacy']],
  },
  'fork-sell': {
    id:'S04.05', title:'Sell · new Soul', basis:gated,
    rows:[['Soul ID','SOUL-NEW-42'],['Handoff','18 按新对象与当前钱包重新报价']],
    actions:[['回新持仓','fork-use']],
  },
  'old-request': {
    id:'S04.06', title:'Find original transaction', basis:gated,
    body:'固定原网络、原摘要和支持其时间窗的读回服务。查当前终态及对象。历史请求的审核和续签仍要求适用身份和原版本。',
    rows:[legacy,['Original digest','digest-LEGACY-42 · synthetic fixture'],['Query coverage','需显示所查网络、时间窗与读回证据']],
    actions:[['已确认 · 打开原对象','legacy-read'],['未知或覆盖不足','old-unknown'],['已证未生效或失败','old-failed']],
  },
  'old-unknown': {
    id:'S04.06-a', title:'Original outcome unresolved', basis:gated,
    rows:[legacy,['Status','暂未确定 · 缺完整归档覆盖或交易仍未终结'],['Next','补查原摘要和同一网络']],
    disabled:'Submit a new mint', actions:[['再次查原摘要','old-request'],['退出回核验','legacy']],
  },
  'old-failed': {
    id:'S04.06-b', title:'Original request failed or unsubmitted', basis:gated,
    body:'区分确认失败与证实未广播。以原效果和费用为准。仅在原动作仍合格时继续，退役入口转到历史与合规新审阅。',
    rows:[legacy,['Fee','查实际 gas / 已确认阶段'],['Next','核对当前能力后审阅原目标']],
    actions:[['回原对象与能力核验','legacy'],['退役或不兼容','legacy-block']],
  },
}
