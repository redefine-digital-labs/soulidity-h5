import { path, role, screen } from './schema.mjs'

const state = {
  actor: '按步骤切换演示钱包', ownership: '以原 ID 查持有人和控制者',
  lifecycle: '沿同一对象和回执继续', eligibility: '以模拟报价和当前钱包资格为准',
  usage: '核对当前实际结果与试穿预览', version: '保留对象创建时的来源和版本',
  authority: '只让当前获权钱包提交', result: '刷新后重新读原对象或原请求',
}
const group = '跨角色交接'
const handoff = (id, title, asset, goal, route, directory, stateOverrides, steps, boundary, recovery, acceptance) =>
  role({ id, title, asset, goal, group, level:'h5', entry:{route,directory}, sources:['本候选 · 首轮浏览器实跑与角色交接'],
    state:{...state,...stateOverrides}, paths:[path('01',title,{},steps,boundary,recovery,acceptance)] })

export const handoffRoles = [
  handoff('J02','自上传 Soul 永久开启衣柜','Soul · Uploaded layers','从普通 Soul 的封面和同一 ID 接续到实际可换装的衣柜。',
    '/so/create/create','02-uploader',{actor:'OC Owner',version:'自上传本地 PNG，使用对齐原尺寸的图层'},
    [
      screen('普通 Soul 回执','上传封面、填写资料、确认发行。在 Owned 找回执中的 Soul ID，再点 Manage。','详情显示原封面，未开启时显示 Set up wardrobe。'),
      screen('衣柜设置','上传对齐底图和图层，设置衣柜槽与默认项，确认永久开启。','刷新后同一 Soul 显示 Open Wardrobe。'),
      screen('实际穿戴','打开同一衣柜，将可选槽换成 Amber signal 后刷新。','当前装扮仍是 Amber，原封面及 Soul ID 一致。',{image:'screens/02-uploader-outcome.png'}),
    ],'错钱包或挂牌时设置入口受限。已开启的衣柜永久可用。','取消审批保持原状态。未知时查同一回执再继续。','同一 Soul 的原封面、永久能力和保存的图层均在刷新后可读。'),
  handoff('J04','Product 直发并实际穿戴','Product · Item · Soul','第三方为已发布精确槽位创建 Product，接收钱包使用独立 Item。',
    '/ac/items/MAKER-TINY/v1','05-item-author',{actor:'Market Buyer 发布 → OC Owner 接收',version:'MAKER-TINY V1 · Gear'},
    [
      screen('Item Studio','切到外部作者，从 V1 选 Gear 并上传真实 PNG。审核发布资料和费用。','回执生成 Product ID 和精确槽位。'),
      screen('发行独立实例','Product 控制者选择 OC Owner，从回执读取新 Item ID。','新实例进入接收钱包，Product 控制权留在作者。',{image:'screens/05-item-author-issued.jpg'}),
      screen('接收及穿戴','切 OC Owner，从 Components 打开该 Item，进入匹配衣柜选择样式并提交。','刷新后同一 Gear 槽读回该 Item。',{image:'screens/05-item-author-equipped.jpg'}),
    ],'错版本、错槽、占用和历史撤销各有门禁。','回执未知时从原编号查询。换回原发起钱包后才可处理。','交接使用同一 Product、Item 和 Soul。'),
  handoff('C01','付费 Pack 后出售同一 Soul','Pack · Pass · Item · Soul','从买 Pack 到买卖双方实际读回同一 Soul 及各自权益。',
    '/so/pack/PACK-ARCHIVE','18-soul-seller',{actor:'OC Owner → Market Buyer',ownership:'Pack Pass 和独立 Item 留在卖方钱包',version:'MAKER-TINY V1 · SOUL-DEMO-TINY'},
    [
      screen('付费及应用','OC Owner 购买 Archive Pack，打开 Starfarer 衣柜附加定义，再在 Gear 实穿该样式。','Pass、附加和所穿样式分别可查。',{image:'screens/C01-pack-applied-seller.jpg'}),
      screen('挂牌','在 Owned 点 Sell，核对槽位和挂牌影响。Body 的独立 Item 与 Gear 变化分别查看。','挂牌清空可拆槽位，附加记录此时仍在。'),
      screen('买方接收','Market Buyer 按同一 Soul ID 买入、刷新，在 Owned 点 Manage 后打开衣柜。','原封面、V1 来源和永久衣柜随 Soul。旧附加在成交时清除。',{image:'screens/C01-buyer-reopened-and-equipped.jpg'}),
      screen('卖方收尾','切回 OC Owner，在 Components、Pack 和 Activity 核对原 Item、Pass 及收入。','卖家保留原独立资产和收益，买家可继续换装。'),
    ],'这里的权益变化以 H5 模拟账本为准。','旧报价失效时打开当前报价。结果未知先查原购买请求。','双方钱包和回执核对同一个 Starfarer。'),
  handoff('C02','发布 V2 后给 V1 Soul 换装','Maker Release · Pack · Item · Soul','在一个账本中保留旧 Soul 的 V1，同时运行 V2 和错版分支。',
    '/ac/maker/MAKER-TINY','03-maker',{actor:'Maker Creator 发布 → OC Owner 使用',version:'MAKER-TINY V1 和 V2'},
    [
      screen('发布新版本','从原 Maker Studio 发布 V2，在回执中打开精确版本。','切到 OC Owner 仍留在 V2，Complete 回执使用 V2。',{image:'screens/03-maker-oc-owner-v2-complete-390.png'}),
      screen('旧 Soul 来源','由 OC Owner 从 My Souls 打开原 Starfarer 和永久衣柜。','同一 Starfarer 的来源和槽规则仍绑定 V1。'),
      screen('换装与版本门禁','在旧衣柜使用 V1 兼容样式。分别核对 V2 Pack 和 Item 的可选范围。','兼容样式刷新可见，错版分支保留原当前装扮。',{image:'screens/C02-v1-soul-equipped-after-v2.jpg'}),
    ],'两版 Pack 与 Item 的完整浏览器交叉对照见验收记录。','从源回执重新打开精确版本。','旧 Soul 和新 Soul 的 ID、版本与装扮各自可读。'),
  handoff('C03','历史撤销后的已装、卸下与再装','Revoked Product · Item · Soul','从已撤销的历史账本延续同一实例和实际装配状态。',
    '/so/wardrobe/SOUL-DEMO-TINY','07-wearer',{actor:'历史 Maker 撤销 → OC Owner 使用 / Market Buyer 持 Product',lifecycle:'历史 Revoked → 已装 → 卸下 → 禁止新装'},
    [
      screen('历史账本','先按交接说明载入由旧冻结包生成的账本，再打开同一 Soul 的 Gear。','旧装在刷新后仍可见，原 Item 归当前持有人。',{image:'screens/C03-old-equipment-preserved.jpg'}),
      screen('合法卸下','点击 Unequip Gear，再次刷新打开同一 Gear。','Item 归还可用库存，选择样式明确显示历史撤销限制。',{image:'screens/C03-removed-and-reinstall-blocked.jpg'}),
      screen('查看发行','切换原 Product 控制钱包，从夹具中的 Product ID 打开详情。','既有实例和撤销理由可查，新发行受限。',{image:'screens/C03-revoked-issuance-blocked.jpg'}),
      screen('兼容买家接手','原持有人挂牌同一 Item。Market Buyer 买入，打开自己同版本的 V1 衣柜。','Item 易主后仍不能新装，Gear 槽说明原撤销理由。',{image:'screens/C03-compatible-new-holder-still-blocked.jpg'}),
    ],'需使用冻结包随附的 C03 历史夹具。','旧请求保留原编号和历史回执。','现有装备保留，允许卸下，阻止再次放置和发行。'),
]
