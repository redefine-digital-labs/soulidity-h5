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
      screen('实际穿戴','先保存 Amber signal。公开同一 Soul 绑定的精确来源后，由另一个钱包发行对齐装备。切回收件钱包，将同一 Item 转入该 Soul 并穿戴。','刷新后读回同一 Soul ID、原封面、衣柜和已穿戴 Item。',{image:'screens/soul-pack/J02-uploaded-same-soul-worn-component.jpg'}),
    ],'错钱包或挂牌时设置入口受限。已开启的衣柜永久可用。','取消审批保持原状态。未知时查同一回执再继续。','同一 Soul 的原封面、永久能力和保存的图层均在刷新后可读。'),
  handoff('J04','Product 直发并实际穿戴','Product · Item · Soul','第三方为已发布精确槽位创建 Product，接收钱包使用独立 Item。',
    '/ac/items/MAKER-TINY/v1','05-item-author',{actor:'Market Buyer 发布 → OC Owner 接收',version:'MAKER-TINY V1 · Gear'},
    [
      screen('Item Studio','切到外部作者，从 V1 选 Gear 并上传真实 PNG。审核发布资料和费用。','回执生成 Product ID 和精确槽位。'),
      screen('发行独立实例','Product 控制者选择 OC Owner，从回执读取新 Item ID。','新实例进入接收钱包，Product 控制权留在作者。',{image:'screens/05-item-author-issued.jpg'}),
      screen('接收及穿戴','切 OC Owner，从 Components 打开该 Item，进入匹配衣柜选择样式并确认转入和穿戴。','刷新后同一 Gear 槽读回该 Item。',{image:'screens/05-item-author-equipped.jpg'}),
    ],'错版本、错槽、占用和历史撤销各有门禁。','回执未知时从原编号查询。换回原发起钱包后才可处理。','交接使用同一 Product、Item 和 Soul。'),
  handoff('C01','付费 Pack 后出售同一 Soul','Pack · Pass · Item · Soul','从为指定 Soul 买 Pack，到买家接手实际穿戴、收纳和 Pack。',
    '/so/pack/PACK-ARCHIVE/SOUL-DEMO-TINY','18-soul-seller',{actor:'OC Owner → Market Buyer',ownership:'已购付费 Pack 和衣柜库存随同一 Soul，已取回的 Item 留卖家钱包',version:'MAKER-TINY V1 · SOUL-DEMO-TINY'},
    [
      screen('为 Soul 付款','OC Owner 打开 Archive Expedition Pack，核对 Soul ID 和版本后确认。','Pass 归该 Soul。同钱包的另一只 Soul 仍须单独购入。',{image:'screens/soul-pack/C01-purchase-receipt.jpg'}),
      screen('穿戴、收纳和取回','在原衣柜选用 Pack，将一件 Item 转入并穿戴，另一件放入收纳。取回要保留的 Item 再挂牌。','当前穿戴和收纳分别读回。已取回装备可在卖家钱包查到。',{image:'screens/soul-pack/C01-seller-wardrobe-worn-and-stored.jpg'}),
      screen('挂牌和核价','在 Owned 点 Sell，确认该 Soul 的交付清单。买家在同一挂牌点 Buy Soul。','双方看到同一份清单，包含当前穿戴、收纳和已购 Pack。',{image:'screens/soul-pack/C01-buyer-delivery.jpg'}),
      screen('买方接收','Market Buyer 确认成交，刷新，在 Owned 点 Manage 后打开原衣柜。','同一 Soul 和 Pass 可用，穿戴与收纳继续可见。',{image:'screens/soul-pack/C01-buyer-wardrobe-readback.jpg'}),
      screen('卖方查收','切回 OC Owner 查 Components、Saved requests 及收益。','卖家保留取回的 Item 与历史回执。',{image:'screens/soul-pack/C01-seller-returned-item.jpg'}),
    ],'需由当前持有人为未挂牌且兼容的 Soul 购买。','撤单后调整，再重新挂牌。旧报价失效时打开当前报价。未知状态查询原请求。','交割保留同一 Soul 的衣柜、收纳、穿戴和 Pass。'),
  handoff('C02','发布 V2 后给 V1 Soul 换装','Maker Release · Pack · Item · Soul','在一个账本中保留旧 Soul 的 V1，同时运行 V2 和错版分支。',
    '/ac/maker/MAKER-TINY','03-maker',{actor:'Maker Creator 发布 → OC Owner 使用',version:'MAKER-TINY V1 和 V2'},
    [
      screen('发布新版本','从原 Maker Studio 发布 V2，在回执中打开精确版本。','切到 OC Owner 仍留在 V2，Complete 回执使用 V2。',{image:'screens/03-maker-oc-owner-v2-complete-390.png'}),
      screen('旧 Soul 来源','由 OC Owner 从 My Souls 打开原 Starfarer 和永久衣柜。','同一 Starfarer 的来源和槽规则仍绑定 V1。'),
      screen('换装与版本门禁','在旧衣柜使用 V1 兼容样式。分别核对 V2 Pack 和 Item 的可选范围。','兼容样式刷新可见，错版分支保留原当前装扮。',{image:'screens/C02-v1-soul-equipped-after-v2.jpg'}),
    ],'两版 Pack 与 Item 的完整浏览器交叉对照见验收记录。','从源回执重新打开精确版本。','旧 Soul 和新 Soul 的 ID、版本与装扮各自可读。'),
  handoff('C03','历史撤销后的穿戴、交割与卸下','Revoked Product · Item · Soul','用同一历史实例验证按当前权限继续使用。',
    '/so/wardrobe/SOUL-DEMO-TINY','07-wearer',{actor:'历史撤销 → OC Owner 出售 → Market Buyer 接手',lifecycle:'历史 Revoked → 换手保留已装 → 主动卸下 → 禁止新装'},
    [
      screen('历史账本','按交接说明载入历史夹具，再打开同一 Soul 的 Gear。','刷新后仍能读到实际穿戴的 Item。',{image:'screens/soul-pack/C03-old-equipment-preserved.jpg'}),
      screen('同一 Soul 成交','挂牌后用 Market Buyer 买入同一 Soul，从 Owned 的 Manage 打开衣柜。','撤销前已生效的穿戴继续保留。',{image:'screens/soul-pack/C03-buyer-inherited-original-worn-item.jpg'}),
      screen('合法卸下','点击 Unequip Gear，在确认中核对撤销提示，卸下后刷新。','Item 留在衣柜收纳，尝试再装会被拦截。',{image:'screens/soul-pack/C03-removed-and-reinstall-blocked.jpg'}),
      screen('查看发行','切换原 Product 控制钱包，打开夹具中的 Product 详情。','既有实例与撤销理由可查，新发行受限。',{image:'screens/soul-pack/C03-revoked-issuance-blocked.jpg'}),
    ],'从集成交接提供的历史夹具开始。','旧请求保留原编号和历史回执。','核对同一实例随 Soul 换手，卸下后不能再装。'),
]
