const target = (file, extras = {}) => ({ image: 'round-3-prototypes/' + file, imageKind: 'target', ...extras })
const proposed = (file, extras = {}) => ({ image: "prototypes/" + file, imageKind: "target", ...extras })
const observed = (image, extras = {}) => ({ image, imageKind: 'observed', ...extras })
const baseline = (file, extras = {}) => ({ image: "screens/" + file, imageKind: "baseline", ...extras })
const at = (route, routeNote, extras = {}) => ({ route, routeNote, ...extras })
const role = (id, name, route, wallet, goal, steps) => ({ id, name, route, wallet, goal, steps })
const step = (id, title, action, result, details = {}) => ({ id, title, action, result, ...details })
const to = (to, at, label, note, context = {}) => ({ to, at, label, note, ...context })
const generated = '从入口完成前置操作，再从自己的回执或钱包进入本步的同一对象。'
const wayfinder = '/so/soul/SOUL-WAYFINDER'
const starfarer = '/so/soul/SOUL-DEMO-TINY'
const player = '/ac/player/MAKER-TINY/v1'
const wardrobe = '/so/wardrobe/SOUL-DEMO-TINY'
const itemStudio = '/ac/items/MAKER-TINY/v1'
const components = '/so/mine/components'
const owner = 'OC Owner'
const maker = 'Maker Creator'
const buyer = 'Market Buyer'
const nft = 'NFT Holder'

export const imageLabels = {
  target: '目标画面',
  baseline: 'v1.4 历史实跑截图',
  observed: '当前 H5 实拍',
  pending: '画面待补',
}
export const verification = '画面标签区分当前 H5 实拍、目标画面和历史实跑。角色报告提供操作与证据。'

export const roles = [
  role('01-visitor', '已连接钱包的访客', '/so/market', buyer,
    '浏览挂牌、试穿并买入 Wayfinder。作为新持有人为同一个 Soul 开启衣柜，并刷新读回装扮。', [
      step('market', '从市场连接买家钱包', '从 Market 看挂牌；如尚未连接，从页头选择 Market Buyer。', '返回原市场入口，页头显示买家钱包。', target('01a-connect-wallet.jpg')),
      step('listing', '打开 Wayfinder 挂牌', '从市场点 TINY Wayfinder，核对资产和买入入口。', '同一 Soul 显示价格、持有人与可试穿的 Wardrobe。', target('02-connected-listing-detail.jpg', at(wayfinder))),
      step('try-on', '练习穿戴', '打开 Wardrobe，选 Amber signal 并试穿。', '画布显示 Amber；重新打开后回到练习起点，挂牌资产外观保持原值。', target('03-amber-practice.jpg', at(wayfinder + '/wardrobe'))),
      step('quote', '核对买家报价', '回到同一 Wayfinder 的 Buy Soul，核对现价、交付与分账再确认。', '报价对应当前挂牌和当前买家。', target('05-review-purchase.jpg', at(wayfinder))),
      step('receipt', '确认同一 Soul 交付', '签署原请求，从回执打开买入的 Soul。', 'My Souls 能查到 SOUL-WAYFINDER，当前钱包成为持有人。', target('06a-purchase-confirmed.jpg', at('/requests', '从同钱包的 Saved requests 继续刚才的购买请求。'))),
      step('setup', '确认永久开启衣柜', '从买到的 Wayfinder 试用示例层并进入配置，检查原封面、画布和默认槽，分段确认。', '回执仍指向 SOUL-WAYFINDER，衣柜可进入。', target('06b-confirm-permanent-setup.jpg', at(wayfinder + '/wardrobe', '先完成购买。'))),
      step('equipped', '刷新读回实际装扮', '进入买到的 Wayfinder 的衣柜，确认默认装扮，刷新。', '当前装扮、修订与原封面可分别读回。', target('06c-owner-current-equipment.jpg', at('/so/wardrobe/SOUL-WAYFINDER', '先用买家钱包完成此 Soul 的衣柜设置。'))),
    ]),
  role('02-uploader', '上传者', '/so/create/create', owner,
    '上传原画与分层，为新 Soul 或现有 Soul 永久开启衣柜，完成换装和刷新读回。', [
      step('cover', '上传和裁切原画封面', '在 Create Soul 上传图片，确认裁切。', '表单保留文件名、预览和角色基础资料。', target('01-create-cover.jpg')),
      step('content', '填写角色与创始记忆', '进入 Living Content，填写自己的角色文本和创始记忆。', '前一页保存的封面与名称可继续读回。', target('01b-living-content-scope.jpg')),
      step('layers', '配置固定层与可换槽', '上传对齐的 PNG，核对画布、层顺序和默认款。', '合成预览与默认槽一致，错误图可替换。', target('02-layer-setup.jpg')),
      step('preview', '复核预览和存储', '对照原封面与初始外观，核对存储及发行两段费用并先批准存储。', '原请求显示第一阶段已确认。', target('02b-preview-and-storage.jpg')),
      step('approval', '批准创建和永久衣柜', '在原请求中批准正式创建。', '创建一个 Soul 并启用可操作的槽位。', target('03-permanent-creation-review.jpg', at('/requests', generated))),
      step('receipt', '从回执打开同一衣柜', '核对回执中的 Soul 与 OC ID，从回执进入新衣柜。', '衣柜打开在刚创建的资产上。', target('04-create-receipt-open-wardrobe.jpg', at('/requests', generated))),
      step('try-on', '试穿并比较当前外观', '从 My Souls → Owned 点该 Soul 的 Manage，在详情点 Open Wardrobe，再选槽和候选对比。', '候选变化可见，确认前当前装扮保持原值。', target('05-mobile-try-on.jpg', at('/so/mine', generated))),
      step('equipped', '替换、刷新和卸下', '确认替换后刷新，再卸下所选装备。', '保存的 Amber 能读回；卸下后空槽、固定层和永久衣柜可核对。', target('06-mobile-refreshed-amber.jpg', at('/so/mine', '在 Owned 对刚创建的 Soul 点 Manage，再从详情打开衣柜。', { handoffs: [to('10-oc-grow', 'wardrobe', '自用 OC 养成者 · 继续用同一衣柜', '保留 OC Owner，打开刚创建的 Soul。')] }))),
      step('existing', '给已有 Soul 后补衣柜', '从 Owned 点该 Soul 的 Manage。若已挂牌，先通过 Manage listing 撤单，再从详情点 Set up wardrobe，核对原 ID 和封面。', '同一个 Soul 进入分层设置，完成后沿用前面的试穿和读回步骤。', target('08-existing-unlisted-entry.jpg', at('/so/mine', '此分支需同钱包持有一个尚未配置衣柜的 Soul。'))),
    ]),
  role('03-maker', 'Maker 作者', '/ac/studio', maker,
    '使用原 Maker 编辑器发布可用版本，从 V2 回执进入 Player，并检查已有 Soul 的 V1 绑定。', [
      step('register', '在 Creator Studio 注册 Maker', '点 New OC Maker，填写名字、规格和初始画布。', '进入新 Maker 的 Parts 工作区。', target('01-studio-registration.jpg')),
      step('v1', '先发布 V1，再开 V2 草稿', '配置初始 Parts 并批准发布。让 OC Owner 用 V1 Complete 一个 Soul，再回 Maker Creator 开 V2 草稿。', '已发布 V1、绑定 V1 的 Soul 与可编辑 V2 草稿可分别核对。', target('01a-v1-published-v2-draft.jpg', at('/ac/studio', generated, { wallet: maker + ' → ' + owner + ' → ' + maker }))),
      step('parts', '用原 Parts 工作区调整 V2', '在同一个 Maker 的草稿里选 Part，编辑 PNG 并检查合成画布。', '选中部件、预览可见性和发布配置分别可读。', target('02-parts-workspace.jpg', at('/ac/studio', generated))),
      step('slots', '设定槽、容量和准入', '打开 Composable Items，区分固定层和槽，核对默认款与准入。', '草稿显示准确目标槽；已有 V1 绑定保持原配置。', target('03-composable-slots.jpg', at('/ac/studio', generated))),
      step('review', '通过预检并复核发布', '补齐缺失默认、素材和费用，核对即将发布的版本，再分段批准。', '审核显示同一 Maker 和版本，成功时两段均有回执。', target('05-v2-ready-for-wallet.jpg', at('/ac/studio', generated))),
      step('receipt', '从 V2 回执交接公开版本', '用作者钱包打开发布回执，记下 Maker ID 和 V2。也可以在回执打开 Player 后直接在许可中切钱包。', 'OC Owner 用同一 Maker ID 和版本打开公开 Player，核对 V2 许可和设置。', target('06-published-v2-receipt.jpg', at('/requests', '使用 Maker Creator 钱包打开自己的发布回执。', { handoffs: [to('04-player', 'license', 'Player · 选择公开版本', '切到 OC Owner 后打开当前步骤入口，在公开版本页选择作者给出的 Maker ID 和 V2，再进入 Player。', { route: '/ac/templates/releases', wallet: owner })] }))),
      step('v1-readback', '回到旧 Soul 核对 V1', '用 OC Owner 在 Owned 找到前面创建的 V1 Soul，点 Manage → Open Wardrobe。实际换一个槽后刷新。', '旧 Soul 仍读回原 Maker V1 和新装扮。', target('08-old-soul-v1-wardrobe.jpg', at('/so/mine', generated, { wallet: owner }))),
    ]),
  role('04-player', 'Player', player, owner,
    '核对 Maker 许可与 Pack 权益，完成和导出 OC，再在 Soulidity 使用同一个角色的衣柜。', [
      step('license', '确认 Maker 版本与许可', '打开已发布版本，核对作者、用途和价格，再点 Start making。', 'Player 画布与所选版本一致。', target('02-v1-license.jpg', at(player, '此链接打开 TINY V1。若接自作者回执，保留回执里的版本。'))),
      step('pack-locked', '在 Gear 核对 Pack 条款', '从 Gear 看锁定样式和 Pack 入口，核对一次性访问与 Complete 条款。', '保留原来已选部件，看到购买的准确 Pack。', target('03-gear-pack-locked.jpg', at(player))),
      step('pack-buy', '取得 Pack 并回到原版本', '审批准确 Pack 的购买，在同一钱包取得 pass 后回 Player。', 'pass 属于当前钱包，父版和已有选配可读回。', target('03b-pack-payment-and-return.jpg', at('/so/pack/PACK-ARCHIVE', '此固定入口为 Archive Pack。接自 Pack 作者时用该作者回执给出的 Pack。'))),
      step('pack-style', '选用 Pack 样式', '在同一 Player 的 Gear 找 Pack 样式并实际选中。', '选配和合成画布显示已应用的样式。', target('04-gear-pack-owned.jpg', at(player, '使用已持有 pass 的钱包，并保留 Pack 的准确父版本。'))),
      step('identity', '填写身份与内容', '填写角色名、描述、Persona 和 Memory。', '重开同一版本后，草稿仍属于当前钱包。', target('04b-identity-and-content.jpg', at(player))),
      step('export', '导出与核对 Complete', '在 Preview & export 下载 PNG 或 Recipe；再单独发起 Complete 审核。', '审核显示锁定的配方与两段费用。', target('05-export-separate-actions.jpg', at(player))),
      step('receipt', '从原请求回执打开 OC', '依次确认存储和发行，再从原请求进入 My Souls。', '回执显示新 Soul 与 OC ID。', target('06b-complete-receipt.jpg', at('/requests', generated))),
      step('wardrobe', '为同一 OC 实际换装', '在 Owned 点新 Soul 的 Manage，在详情点 Open Wardrobe。换 Body 后刷新，再回看原成图。', '换过的 Body 和原有 Pack Gear 可读回，原成图单独查看。', target('07-same-oc-in-wardrobe.jpg', at('/so/mine', generated, { handoffs: [to('07-wearer', 'inventory', '装备持有人 · 在衣柜选槽', '保留当前钱包。在 Owned 对刚完成的 Soul 点 Manage，再从详情点 Open Wardrobe。', { route: '/so/mine' })] }))),
    ]),
  role('05-item-author', '装备作者', itemStudio, owner,
    '从已发布版本发出 Product，经准入后发行独立 Item，由收件钱包完成穿戴。官方 Base 由 Maker 控制钱包发布。', [
      step('entry', '选择已发布 V1 与创作身份', '外部作者从公开 V1 进入 Item Studio。发官方 Base 时切到 Maker Creator。', '看到 V1 的部位、尺寸与准入要求。', target('P01B-published-external-entry.jpg', at(itemStudio))),
      step('artwork', '选 Part 并核对 PNG', '选 Gear 后添加外部样式，检查素材尺寸和样式预览。', '有效 PNG 能重新读回，审核携带 V1 和 Gear。', target('P02B-external-artwork.jpg')),
      step('publish', '签署 Product 定义', '复核样式、版本、Part 与费用，批准 Product 发布。', '得到 Product ID，已发行 Item 数仍为零。', target('P03-review-publication.jpg')),
      step('pending', '把待准入 Product 交给审核者', '从回执打开 Product，记下 ID。若为受准入管理的外部样式，切 Maker Creator 打开同一个 Product。', '作者能看到等待状态；只有对应 Maker 的控制钱包可准入。', target('P04A-author-pending.jpg', at('/requests', generated, { handoffs: [to('06-reviewer', 'product', 'Maker 准入审核者 · 审这个 Product', '切 Maker Creator，在原 Product 核对 ID、V1 和 Gear。')] }))),
      step('issue', '由 Product 控制钱包选择收件人', '准入成功后切回提交该 Product 的钱包。明确选择收件人，审核发行。', '发行审核同时显示 Product、版本、Part、收件钱包与费用。', target('P05-order-review.jpg', at('/requests', '回到已准入的原 Product，确认页头钱包是 Product 控制者。', { wallet: '发布此 Product 的钱包（OC Owner 或 Market Buyer）' }))),
      step('receipt', '核对独立 Item 与收件钱包', '确认发行后，从回执记录独立 Item ID 和收件钱包。', 'Product ID 与 Item ID 可分别查到。收件人的 Components 出现同一 Item。', target('P06-delivery-receipt.jpg', at('/requests', generated, { handoffs: [to('07-wearer', 'receipt-wallet', '装备持有人 · 到收件钱包查件', '切到回执所示收件钱包，打开 Components 中同一 Item。')] }))),
      step('equipped', '由收件人穿戴并刷新', '收件钱包从 Item 进入兼容且未挂牌的 Soul，选 Gear 和刚收到的款式，确认后刷新。', '当前槽、角色立绘和回执都指向同一 Item。', target('P08-equipped-result.jpg', at(components, '若收件钱包没有匹配 V1 的 Soul，先在该钱包取得或完成兼容 Soul。', { wallet: '回执所示收件钱包' }))),
    ]),
  role('06-reviewer', 'Maker 准入审核者', itemStudio, maker,
    '核对 Product 或 Pack 的素材、版本及部位，完成准入或撤销，并在接续角色中读回影响。', [
      step('queue', '从精确版本找待审对象', '进入 V1 Item Studio，按作者提供的 ID 找 Product，或按 Pack ID 打开 Pack。', '待审对象和提交者可辨认。', target('01-review-queue-desktop.png')),
      step('product', '复核 Product 素材与范围', '打开交接中那个 Product，确认 PNG、V1、Gear、发布者和发行数。', '可审核目标与作者提供的 Product 一致。', target('13-product-material-desktop.png', at(itemStudio, '优先沿用作者回执中已生成的 Product ID。'))),
      step('approval', '签署准确 Product 的准入', '以 Maker Creator 核对原请求的状态、作用域和费用。', '批准后准入切到 Open，发行数与 Product 控制钱包可读回。', target('03-product-approval-mobile.png', at('/requests', generated))),
      step('return-product', '把已准入 Product 交回发布者', '从准入回执打开同一 Product，再切回 Product 控制钱包。', '原发布者现在可审核发行；批准动作没有自动发行 Item。', target('03b-product-open-handoff-mobile.png', at('/requests', generated, { handoffs: [to('05-item-author', 'issue', '装备作者 · 发行这个 Product 的 Item', '切回 Product 上列出的发布者钱包，并选择收件人。')] }))),
      step('pack', '审核同一版本的 Pack', '打开 Pack 作者提供的 release，核对 Gear、素材和精确 V1，再批准。', '该 Pack 可由玩家获取；审核钱包的 pass 不变。', target('09-pack-approval-mobile.png', at('/ac/packs/MAKER-TINY/v1', '从 Pack 发布回执进入准确 release，再以 Maker Creator 审核。', { handoffs: [to('08-pack-author', 'offer', 'Pack 作者 · 检查已准入的报价', '沿用刚审核的 Pack ID，再切到 Market Buyer。')] }))),
      step('revoke', '撤销 Product 准入', '审核并批准撤销同一 Product，核对对已穿戴件的影响。', 'Product 为 Revoked；已装备的 Item 保留到持有人卸下。', target('05-revoke-admission-mobile.png', at(itemStudio, '继续操作场景里已发行且穿戴的 Product。', { handoffs: [to('07-wearer', 'revoked', '装备持有人 · 核对撤销后穿戴', '切到该 Item 回执所示收件钱包，从 Components 找同一 Item，再打开其实际装备的 Soul。', { route: components, wallet: '该 Item 的当前持有人' })] }))),
      step('reinstall-blocked', '持有人卸下后验证不能重装', '切 OC Owner，在原衣柜核对旧装扮，然后卸下并刷新。', 'Gear 为空，原 Item 留在钱包，当前准入禁止重装。', target('07-unequipped-reinstall-blocked-desktop.png', at(wardrobe, '此步需要已穿戴的 Product 被撤销。', { wallet: owner }))),
    ]),
  role('07-wearer', '装备持有人', wardrobe, owner,
    '从 Soul 或钱包进入兼容衣柜，试穿、替换、卸下，读回立绘、槽位、Item 与回执。', [
      step('soul-entry', '从同一 Soul 打开衣柜', '从 Soul 详情的 Wardrobe 打开实际衣柜。', '确认资产、V1 来源和当前占用槽。', target('01-soul-entry.png', at(starfarer + '/wardrobe'))),
      step('receipt-wallet', '从收件钱包找到独立 Item', '在 Components 打开收件回执中的 Item，查看兼容 Soul。', 'ID 与发行回执一致，可进入适用部位。', target('01b-wallet-entry.png', at(components, '沿用发行回执中的收件钱包和 Item ID。', { wallet: 'OC Owner（或发行回执所示收件钱包）' }))),
      step('inventory', '选中目标槽与样式', '在同一个 Soul 打开 Gear，查看钱包组件和 Maker 样式，选 Item。', '已穿戴项、可选库存与拟穿戴样式可辨认。', target('02-inventory.png', at(wardrobe, '此链接打开演示 Starfarer。接自其他旅程时从对方的同一 Soul 进入。'))),
      step('try-on', '比较试穿前后', '试穿所选项，核对当前和候选外观。', '只改变候选预览，确认前保留现有装备。', target('03-try-on.png')),
      step('review', '审核变更和费用', '核对变更槽、Item 与回钱包去向，再批准。', '保存请求对应同一 Soul 及选中的 Item。', target('04-review.png')),
      step('equipped', '读回立绘与装备回执', '确认后重开衣柜，查槽、钱包行、立绘和交易回执。', '都指向同一个穿戴结果。', target('05-equipped.png')),
      step('replace', '替换成第二件装备', '在同槽选第二件，复核前后 ID 并确认。', '新 Item 出现在槽和画布；旧 Item 返回钱包。', target('07-replaced.png')),
      step('empty', '卸下后刷新核对空槽', '卸下 Gear 并确认，再刷新。', 'Gear 为空，固定层和其他槽保留，钱包仍持有卸下的装备。', target('09-empty.png')),
      step('revoked', '已穿戴 Item 的准入被撤销', 'Maker 撤销后回原衣柜核对旧层，卸下后再试重装。', '旧层在卸下前可见；卸下后同一 Item 留在钱包但无法重装。', target('13-revoked.png', at(wardrobe, '此分支从已穿戴并已撤销准入的状态开始。'))),
    ]),
  role('08-pack-author', 'Pack 作者', '/ac/packs/MAKER-TINY', owner,
    '为已有 Maker 版本的 Parts 加样式，设定两类费用和配额，让玩家实际选用并 Complete。', [
      step('entry', '从已发布版本进入 Pack Studio', '使用已发布的 TINY V1，核对它的 Parts 和 Expansion Pack 入口。', '打开独立 Pack 项目，同时保留精确父版。', target('p01-maker-entry.jpg', at('/ac/packs/MAKER-TINY/v1'))),
      step('project', '确认父版本并选项目', '选 V1 和新建或继续的草稿。', '看到草稿 ID、尺寸和只读父版。', target('p02-parent-project.jpg', at('/ac/packs/MAKER-TINY/v1'))),
      step('artwork', '向既有 Parts 添加样式', '在 Gear 或 Body 上传匹配尺寸的 PNG，检查合成预览。', '重新打开草稿能找到同一 Style 和预览。', target('p03-artwork-preview.jpg', at('/ac/packs/MAKER-TINY/v1'))),
      step('terms', '设定访问价、Complete 价和配额', '在条款页分开填访问、Complete 与配额，再复核。', '审核同时显示版本、样式数与实际条款。', target('p04-commerce.jpg')),
      step('publish', '审核并发布精确 release', '核对项目和 V1 后分段确认；签后待查时回原请求。', '同一原请求生成一个 Pack release。', target('p05-publication-review.jpg')),
      step('pending', '交给 Maker 完成适用准入', '从作者回执打开 Pack，查看当前发布和准入状态。', '需要准入时，Maker 控制钱包能在同一 release 审核。', target('p06-author-pending.jpg', at('/requests', generated, { handoffs: [to('06-reviewer', 'pack', 'Maker 准入审核者 · 审这个 Pack', '切 Maker Creator，打开作者回执中的同一 Pack。')] }))),
      step('offer', '买家获得同一 Pack 的 pass', '切到 Market Buyer，打开作者回执所示 Pack 的报价并确认。', '买家钱包查到 pass、准确父版和费用。', target('p06c-buyer-acquire.jpg', at('/so/market/packs', '接续时从市场打开刚发布并准入的同一 Pack。', { wallet: buyer, handoffs: [to('04-player', 'pack-style', 'Player · 用这个 Pack 选样', '保留购买 pass 的钱包和父版本，从 Pack 入口回 Player。', { wallet: buyer })] }))),
      step('complete', '实际选样并完成角色', '从同一 Pack 打开兼容 Player，选样并 Complete。', '画布、成品 Soul 和回执能核对选中的样式与配额使用。', target('p08b-completed-soul.jpg', at('/requests', generated, { wallet: buyer }))),
    ]),
  role('09-resale', '二手 Soul 买家', '/so/pack/PACK-ARCHIVE', buyer,
    '接手同一个挂牌 Soul，核对交付范围和两边钱包，再实际穿戴并保存买家的搭配。', [
      step('seller-pack', '准备卖家的 Pack 与装扮', '由 OC Owner 先买 Pack，给 Starfarer 附加并穿戴，再保存一套搭配。', '卖家持有 pass 和当前装备；可从钱包与衣柜交叉核对。', target('p02-seller-equipped.jpg', at('/so/pack/PACK-ARCHIVE', '先用卖家钱包准备挂牌资产。', { wallet: owner }))),
      step('listing', '确认卖家挂牌和卸下范围', '在同一个 Soul 上确认挂牌，查看独立 Item、pass 与槽的去向。', '挂牌后买家从同一资产核对报价。', target('p03-seller-authorize.jpg', at(starfarer, '先完成卖家准备，或从 18 的挂牌步骤接续。', { wallet: owner }))),
      step('fresh-quote', '买家核对当前报价', '以 Market Buyer 从挂牌详情核对现价、费用和交付。旧价作废时打开新的报价。', '买家可以复核改价后的同一个 Soul，再签署新请求。', target('p04-buyer-review.jpg', at(starfarer, '此步需要 OC Owner 已挂牌 SOUL-DEMO-TINY。'))),
      step('delivery', '确认同一 Soul 的交付', '批准新报价，从回执进详情，比较原成图和空装备槽。', '买家获得同一 Soul 和永久 V1 衣柜，原成图可看。', target('p05-delivery.jpg', at('/requests', generated, { handoffs: [to('07-wearer', 'inventory', '装备持有人 · 用买家钱包打开衣柜', '保留 Market Buyer，从交割回执进同一 Soul。', { wallet: buyer })] }))),
      step('wallets', '分别查两边钱包', '买家在 Owned 找到收到的 Soul，经 Manage → Open Wardrobe 查空槽。切回卖家后查 Pack access、Components 和 Activity。', '资产与钱包凭证的归属可分别读回。', observed('round-3-prototypes/p06-wallets.jpg', at('/so/mine', '在同一浏览器切换两个演示钱包。', { wallet: buyer + ' → ' + owner }))),
      step('wardrobe', '买家实际换装并保存搭配', '切回 Market Buyer，在买到的 Soul 衣柜使用可用的 Maker 款，保存新搭配并刷新。', '买家的外观及新搭配保留，卖家的付费 pass 仍归卖家。', target('p09-buyer-uses-wardrobe.jpg', at(wardrobe, '先完成交割，再用 Market Buyer 打开买入的 Starfarer。'))),
    ]),
  role('10-oc-grow', '自用 OC 养成者', '/so/create/create', owner,
    '为自己的同一个 Soul 配衣柜、反复换装并管理私有搭配，还能独立回看原图和维护角色内容。', [
      step('wardrobe', '从自己的 Soul 进入衣柜', '在 My Souls → Owned 对自己的 Soul 点 Manage，核对 Soul ID 和原封面。在详情选择 Set up wardrobe 或 Open Wardrobe。', '出现同一资产的设置或打开衣柜入口。', proposed('P01-wardrobe-entry.png', at('/so/mine', '已有 Soul 可从钱包接续；新用户先从本角色 H5 起点创建。'))),
      step('layers', '设置可换槽与固定底图', '为尚未配置的 Soul 上传分层 PNG，选默认款，核对效果和图层顺序。', '原封面与合成预览可分别核对。', proposed('P02-layer-policy.png', at('/so/mine', generated))),
      step('enable', '批准永久启用', '复核同一 Soul 和两段费用，从原请求确认。', '回到原 Soul，衣柜可用，原封面仍可读回。', proposed('P03-permanent-approval.png', at('/requests', generated))),
      step('try-and-replace', '试穿并实际替换', '选目标槽和候选，核对预览再确认更换。', '当前立绘与槽位读回新款，原封面仍在。', proposed('P04-try-on-and-loadouts.png', at('/so/mine', generated))),
      step('save', '保存自己的搭配', '在同一衣柜按界面解锁 Named loadouts，为当前装扮命名并保存。', '搭配库显示刚保存的名称和外观。', proposed('P05-save-approval.png', at('/so/mine', generated))),
      step('refresh', '刷新后比较原图、当前与两套搭配', '保存另一款后刷新，分别查看原图、当前和两个私有存档。', '原图可单独回看，同一 Soul 读到两套私有搭配。', proposed('P06-four-appearance-views.png', at('/so/mine', generated))),
      step('apply', '应用旧搭配并回看当前外观', '选择旧搭配，复核差异后应用。签后待查时查询原请求。', '当前外观按已确认的应用结果更新，两个私有存档和原图保留。', proposed('P07-apply-old-look.png', at('/so/mine', generated))),
      step('owner-gate', '查私有搭配与内容权限', '切其他钱包检查私有搭配门槛，再切回持有人。若需要协作，从该 Soul 的 Access 授予指定范围。', '持有人能管理自己的搭配和内容权限。接收钱包的访问或追加能力取决于独立授权。', proposed('P08-owner-gate.png', at('/so/mine', '继续当前 Soul。15 和 16 使用预置 Wayfinder 演示同类权限操作。', { wallet: owner + ' → 其他钱包 → ' + owner, handoffs: [
        to('15-memory-collaborator', 'grant', '持有人 · 准备追加授权', '从同一 Soul 的 Access 为收件人授予 Append Memory。'),
        to('16-content-reader', 'owner-grant', '持有人 · 准备读取权限', '从同一 Soul 的 Access 配置对应内容范围。'),
      ] }))),
    ]),
  role('11-oc-import', '已有 OC 迁移者', '/so/create/import', owner,
    '把本地 OC 资料映射并迁入 Soul，检查来源、两阶段回执以及发行后的同一角色。', [
      step('source', '选择迁移来源', '从 Import Soul 选 JSON file，并准备有效的本地 OC JSON。', '来源选择后可进入上传。实跑可选 JSON 和 CSV；目标图中的额外格式支持待核验。', proposed('01-source-formats.png')),
      step('invalid', '检查坏替换文件提示', '尝试用损坏文件替换旧来源，检查当前待导入的文件；恢复为有效 JSON。', '目标是明确显示失败文件、旧来源及下一步。历史实跑出现了旧档仍可继续的情况。', proposed('02-replacement-blocked.png')),
      step('map', '映射资料、封面和内容', '选择对应字段，上传并裁切封面，加入角色文本与创始记忆。', '映射后的字段和两份 Living Content 可读回。', proposed('03-map-cover-living.png')),
      step('preview', '预览将发行的 OC', '核对角色名、原封面、来源文件及映射后资料。', '能判断哪个角色会被发行；完整映射摘要属于目标设计。', proposed('04-preview-mapping.png')),
      step('resume', '查询同一笔待查发行', '批准存储后，若发行签名结果未知，从 Saved requests 用原钱包查询。', '已确认的存储收据和原发行请求继续有效。', proposed('05-issue-unknown.png', at('/requests', generated))),
      step('receipt', '核对成功回执与 My Souls', '发行成功后点 View Soul 或 My Souls，打开导入角色。', '两个阶段已确认，钱包持有同一个 Soul。', proposed('06-receipt-success.png', at('/requests', generated))),
      step('holding', '从 My Souls 打开导入角色', '在 OC Owner 的 My Souls → Owned 找到回执所示角色，点该行的 Manage。', '持仓卡可辨识 Import 来源，并指向同一 Soul。', observed('prototypes/07-my-souls.png', at('/so/mine', generated))),
      step('readback', '在详情读回原始资料', '从 My Souls → Owned 点该角色的 Manage，核对角色名、内容及来源文件。', '能继续使用同一 Soul；逐项字段映射的详情展示待复验。', proposed('08-overview-mapping.png', at('/so/mine', generated, { handoffs: [to('10-oc-grow', 'wardrobe', '自用 OC 养成者 · 使用刚迁入的 Soul', '保留 OC Owner 和导入回执中的 Soul ID。')] }))),
    ]),
  role('12-nft-join', '将现有 NFT 关联为 Soul 的持有人', '/so/create/join', nft,
    '用 NFT Holder 给已有 NFT 关联 Soul，从同一回执读回原 NFT 与新 Soul，以及角色和记忆。', [
      step('entry', '从 Personal Join 开始', '从 Soulidity 的 + New 进入 Personal Join。', '落在已有 NFT 关联流程。', proposed('01-entry.png')),
      step('select', '核对钱包和原 NFT', '选择 NFT Holder，再选 TINY Starfarer Original。', '原 NFT ID 是 NFT-STARFARER-001，持有人是当前钱包。', proposed('02-wallet-and-nft.png')),
      step('content', '填写关联的角色与记忆', '为所选 NFT 填写人格和创始记忆。', '内容和原 NFT 的关联上下文可核对。', proposed('03-living-content.png')),
      step('review', '核对关联对象和原持有人', '查看原 NFT、持有人、准备创建的 Soul 和内容。', '原请求锁定目标 NFT 和当前钱包。', proposed('04-review-relation.png')),
      step('approval', '分开核对存储与发行', '确认存储和正式发行两段，核对原 NFT 仍是同一对象。', '同一请求能读到前一阶段及待确认金额。', proposed('05-two-phase-review.png', at('/requests', generated))),
      step('recover', '签后待查用原钱包查询', '若结果未知，打开 Saved requests 查询原签名。', '继续同一个请求，已确认阶段可读回。', proposed('06-query-original.png', at('/requests', generated))),
      step('receipt', '确认关联回执', '分段确认后，从原回执打开新关联的 Soul。', '回执能核对新 Soul ID 和原 NFT ID。', proposed('07-join-receipt.png', at('/requests', generated))),
      step('linked', '核对同一 Soul 和原 NFT', '在 Owned 点新 Soul 的 Manage，读 Overview、Soul Character 和 Memory。', '原 NFT 的 ID 和原钱包持有状态保留，新 Soul 中可读到已发行的内容。', proposed('08-linked-soul.png', at('/so/mine', generated, { handoffs: [to('10-oc-grow', 'wardrobe', '自用 OC 养成者 · 继续管理关联 Soul', '保留 NFT Holder，继续用刚关联的 Soul；衣柜按该 Soul 的实际状态配置。', { wallet: nft })] }))),
    ]),
  role('13-collection-author', 'Collection 系列发行者', '/so/create/collection', owner,
    '创建系列与成员，恢复部分完成的原批次，交接 Right 后验证创建者仍可添加成员。', [
      step('info', '填写系列、容量和 Right 条款', '从 Create Collection 设定名称、封面、容量、底价、版税及 Right 是否可交易。', '系列信息仍在草稿中，可进入成员阶段。', proposed('t01-collection-info.png')),
      step('members', '导入目录中的成员', '从 Bulk create from a folder 上传带 CSV 和编号子目录的文件夹。', '成员对应各自素材，可逐个核对角色、封面和内容。', proposed('t02-upload-members.png')),
      step('review', '审核系列和成员发行', '核对 Right 的挂牌条件、各成员及费用，再分阶段批准。', '原请求有系列与逐个成员的发行阶段。', proposed('t03-review-launch.png')),
      step('resume', '保留已完成成员并恢复原批次', '从 Saved requests 找原请求；结果未知时查原签名再继续。', '已完成的系列和成员保留 ID，未完成成员能继续。', proposed('t04-resume-same-batch.png', at('/requests', generated))),
      step('query', '查询已签但结果未知的成员', '当成员发行签名结果未知，从原批次查询该阶段的原交易。', '已确认的成员保留，查询不会重复发行。', proposed('t05-query-signed-result.png', at('/requests', generated))),
      step('receipt', '核对系列 ID 与成员 Soul ID', '从确认回执打开新 Collection，与成员卡逐个核对。', '每个成员的独立 Soul ID 可以读回。', proposed('t06-issued-members.png', at('/requests', generated))),
      step('right', '交接刚发行的 Collection Right', '由 Market Buyer 在该 Collection 详情审核 Right 报价并确认。', 'Right 持有人变更，创建者与各成员归属可分别核对。', proposed('t07-right-purchase.png', at('/so/market/collections', '从发行回执或市场打开同一个 Collection ID。', { wallet: owner + ' → ' + buyer, handoffs: [to('14-collection-right', 'quote', 'Collection Right 经营者 · 核对本系列报价', '切 Market Buyer，并保留新发行的 Collection ID。', { route: '/so/market/collections' })] }))),
      step('add', '作者在 Right 交接后继续加成员', '切回 OC Owner，从原 Collection 使用剩余容量添加第三位成员。', '新成员可见，创建者与 Right 持有人仍分别显示。', proposed('t08-collection-in-use.png', at('/so/mine/collections', generated))),
    ]),
  role('14-collection-right', 'Collection Right 经营者', '/so/collection/COLL-ARCHIVE', buyer,
    '买入系列经营权，等成员发生独立转售，再核对分成和提取到账。', [
      step('market', '从市场找到系列 Right', '从 Market → Collections 搜索 TINY Archive Couriers，打开详情。', '能核对 COLL-ARCHIVE、Right 持有人和 5% 版税。', proposed('01-market.png', at('/so/market/collections'))),
      step('detail', '查看系列详情和分成条款', '在 Collection 详情核对创建者、Right 持有人和成员列表。', '能区分经营权报价和独立成员的报价。', proposed('02-right-detail.png')),
      step('quote', '复核 Right 交付范围和金额', '点 Buy Collection Right，核对购买对象和 18.00 demo USDC。', '确认交易只交付 Right；成员 Soul 仍有自己的持有人。', proposed('03-right-quote.png', at('/so/collection/COLL-ARCHIVE', '此链接是预置系列。接自 13 时沿用新发行的 Collection。'))),
      step('receipt', '确认 Right 回执', '以 Market Buyer 确认购买，核对交付的 Right 编号。', '原回执记录交付，同钱包可进入 Collections。', proposed('04-right-receipt.png', at('/requests', generated))),
      step('wallet', '确认持有并查看作者权限边界', '批准后打开钱包 Collections，核对同一 Right 和 Collection。', 'Market Buyer 持有 Right；Add member 仍由创建者管理。', proposed('05-wallet-right.png', at('/so/mine/collections'))),
      step('member', '由另一钱包买入成员 Soul', '切 OC Owner，在同系列打开挂牌成员并核对 Soul 买入报价。', '成交将独立交付成员，Collection 分成归当前 Right 持有人。', proposed('06-member-quote.png', at(wayfinder, '此链接用于预置系列的 Wayfinder。接自其他系列时按实际成员打开。', { wallet: owner }))),
      step('earnings', '读回成员成交分成', '切回 Market Buyer，从 My Souls → Activity 核对实际收益。', '预置演示中 12.00 × 5% = 0.60 demo USDC。分成以实际成交回执为准。', proposed('07-earnings.png', at('/so/mine/activity'))),
      step('withdraw', '确认收益提取到账', '从同一钱包提取，查原请求和余额，再刷新。', '已提金额和余额可读回，待提余额归零。', proposed('08-withdraw-result.png', at('/so/mine/activity'))),
    ]),
  role('15-memory-collaborator', '获邀追加记忆的人', wayfinder + '/access', buyer,
    '持有人给指定钱包追加权限；受邀钱包在同一 Soul 提交一条记忆，持有人读回正文。', [
      step('grant', '持有人准备 Append Memory 授权', '先用 Maker Creator 在 Wayfinder → Access 填 Market Buyer 地址，只选 Append Memory。', '授权范围为追加记忆，Memory 读取权限仍单独判断。', proposed('p01-owner-access.png', at(wayfinder + '/access', '预置 Wayfinder 由 Maker Creator 持有。接续其他 Soul 时用实际持有人。', { wallet: maker }))),
      step('grant-review', '核对收件钱包和有效期', '确认同一个 Soul、接收钱包、作用域和有效期，然后批准。', '在当前持有钱包看到新增授权和原请求回执。', proposed('p02-grant-review.png', at(wayfinder + '/access', undefined, { wallet: maker }))),
      step('handoff', '从授权回执交给受邀钱包', '保留同一 Soul，告知接收人打开 Memory；在演示页切到 Market Buyer。', '能核对授予的地址与 Append Memory 范围。', proposed('p03-grant-receipt-and-handoff.png', at('/requests', generated, { wallet: maker, handoffs: [to('15-memory-collaborator', 'compose', '获邀协作者 · 打开同一 Soul 的 Memory', '切 Market Buyer。若另有读取授权，再从 16 核对读取。')] }))),
      step('compose', '受邀钱包填写一条记忆', '从同一 Wayfinder 打开 Memory，填写一条新记忆并准备提交。', '能追加，既有记忆仍受读取权限检查。', proposed('p04-buyer-compose.png', at(wayfinder + '/memory', '先由持有人为此钱包授予 Append Memory。'))),
      step('append', '受邀钱包签署追加请求', '核对 Soul ID、追加内容和费用，再确认。', '同钱包的 Saved requests 可见追加成功回执。', proposed('p05-append-review.png', at('/requests', generated))),
      step('receipt', '确认追加已写入', '在 Market Buyer 的原请求检查确认阶段，再切回持有人。', '原请求显示同一 Soul 的追加确认。', proposed('p06-append-receipt.png', at('/requests', generated))),
      step('readback', '持有人读回新增正文', '以 Maker Creator 回 Wayfinder → Memory，展开新增记忆。', '持有人看到已追加正文。受邀钱包仍按自己的读取授权判断。', proposed('p07-owner-readback.png', at(wayfinder + '/memory', undefined, { wallet: maker }))),
      step('revoked', '撤销后核对追加和读取边界', '持有人撤销授权，再用 Market Buyer 打开原 Memory。', '新的追加被拦截，既有正文保留在 Soul。持有人可另授予 Memory 读取。', proposed('p08-append-blocked.png', at(wayfinder + '/memory', '先由持有人在同一 Soul 的 Access 撤销该授权。', { wallet: maker + ' → ' + buyer, handoffs: [to('16-content-reader', 'owner-grant', '内容读者 · 检查独立读取授权', 'Memory 读取需要单独作用域。')] }))),
    ]),
  role('16-content-reader', '获权或付费的内容读者', wayfinder + '/character', buyer,
    '以同一钱包取得明确范围内的内容读取权，从原内容页查看正文与下载。', [
      step('locked', '普通钱包打开受限 Character', '以 Market Buyer 打开 Wayfinder 的 Soul Character。若报价未配置，先由当前持有人在 Access 保存报价。', '只显示获权前可见内容，有报价时可进入付款审核。', proposed('p01-locked-character-offer.png', at(wayfinder + '/character'))),
      step('quote', '核对内容范围、费用和时长', '点 Buy reading access，确认该 Soul 的 Character、时长与金额。', '总额和权限范围对应当前内容。', proposed('p02-review-reading-quote.png')),
      step('sign', '用同一读者钱包签名', '准备阅读请求，确认对象、钱包和费用。', '正常确认后得到该项内容的读取权。', proposed('p03-wallet-signature.png', at('/requests', generated))),
      step('recover', '有待查签名时恢复原请求', '切回准备请求的同一个 Market Buyer，查询原签名。', '确认后读回原回执，同一笔购买只确认一次。', proposed('p04-recover-original-request.png', at('/requests', generated))),
      step('receipt', '从回执回到购买的内容', '从回执或同一 Soul 详情回 Character。', '读者到达同一对象和作用域，正文可显示。', proposed('p05-receipt-to-content.png', at(wayfinder + '/character', '先在本钱包确认读取请求。'))),
      step('read', '阅读并下载同一正文', '打开角色正文与下载文件，另查未授权的 Memory。', '已购买的 Character 可读，独立权限范围可核对。', proposed('p06-read-and-download.png')),
      step('owner-grant', '持有人直接授予 Memory 读取', '在独立授权分支切 Maker Creator，从 Access 给指定钱包勾选 Memory。', '只有读取得到授权，追加权限单独判断。', proposed('p07-holder-grants-memory.png', at(wayfinder + '/access', '接续其他 Soul 时，用该 Soul 的实际持有人和受邀地址。', { wallet: maker, handoffs: [to('16-content-reader', 'read-grant', '内容读者 · 打开已授权的 Memory', '切 Market Buyer，在同一 Soul 打开 Memory。')] }))),
      step('read-grant', '受邀钱包直接读回 Memory', '切 Market Buyer，打开同一 Soul 的 Memory，检查既有记忆。', '获权的钱包能读到正文；仅有 Memory 权限时没有追加操作。', baseline('e07-memory-after-grant.png', at(wayfinder + '/memory', '先由持有人授予同一钱包 Memory 读取。'))),
      step('expiry', '过期或撤销后重新核对', '在权限到期或持有人撤销后，重开对应内容页。', '读取与下载受限；如存在有效报价，可重新审核同一内容。', proposed('p08-expired-access.png')),
    ]),
  role('17-component-trader', '独立装备买家与转卖者', '/so/market/components', buyer,
    '买入、实际穿戴并转卖同一独立 Item，同时核对原 Soul 和新持有人衣柜的版本限制。', [
      step('market', '从 Components 找独立 Item', '打开 Components 市场，定位卖家已挂牌的 Item。', '市场卡指向有独立 Item ID 的交易实例。', proposed('t01-market.png', at('/so/market/components', '完整 V2 演示需先按角色报告准备 Product、挂牌 Item 和买家的兼容 Soul。也可用 OC Owner 在预置 V1 市场购买种子件。', { wallet: 'Market Buyer（角色报告中的 V2）／OC Owner（预置 V1）' }))),
      step('detail', '分辨 Item 实例、Product 与兼容范围', '打开 Item 详情，核对 ID、持有人、准确版本、部位和 Product 准入。', '可判定独立装备的交易资格及使用条件。', proposed('t02-detail.png')),
      step('buy', '由 Market Buyer 买入同一 Item', '从 Item 详情核对报价、卖家和交付范围，再审批。', '回执显示交付的独立 Item ID。', proposed('t03-purchase.png')),
      step('inventory', '从自己的 Components 查看到账', '在买家钱包打开回执里的 Item，选择兼容 Soul。', 'Item 出现在当前钱包，版本相符且未挂牌的 Soul 才可选。', proposed('t04-wallet.png', at(components, generated, { handoffs: [to('07-wearer', 'receipt-wallet', '装备持有人 · 为兼容 Soul 选款', '保留 Market Buyer，进入本场景买家持有的 V2 Soul。', { wallet: buyer, route: components })] }))),
      step('style', '在匹配版本的 Gear 选样并穿戴', '从 Item 进入对应 Gear，选有效款式，试穿并确认。', '同一 Item ID 在当前槽和立绘可见，刷新能读回。', proposed('t05-style.png', at(components, generated))),
      step('equipped', '核对同一个 Item 的使用结果', '回衣柜确认 Item ID、Gear 和立绘，再回 Item 详情。', '当前装备和独立持有人分别能读回。', proposed('t06-equipped.png', at(components, generated))),
      step('relist', '核对卸装影响并挂牌', '在 Item 详情核对占用 Soul、Gear、挂牌金额，再签署。', '确认后 Item 进入挂牌，旧 Soul 的该槽释放。', proposed('t07-list-review.png', at(components, generated))),
      step('resold', '新买家买入并核对两边资产', '切 OC Owner 买同一 Item，再分别打开两个钱包。', 'Item 到新钱包；原 Soul 仍由 Market Buyer 持有。V2 Item 在 OC Owner 的 V1 衣柜不可穿。', proposed('t08-delivered.png', at('/so/market/components', generated, { wallet: owner + ' → ' + buyer }))),
    ]),
  role('18-soul-seller', 'Soul 卖家', starfarer, owner,
    '从持有人管理页挂牌、撤单与改价，确认买家交割，再在卖家钱包核对留存资产和收益。', [
      step('manage', '检查准备出售的同一个 Soul', '以 OC Owner 打开 Starfarer 管理，核对永久衣柜、当前装备、Pack 和私有搭配。', '知道将出售的 Soul ID 和当前槽的状态。', proposed('01-seller-overview.png')),
      step('listing', '复核挂牌及卸装影响', '在 Owned 对 Starfarer 点 Sell。输入挂牌价，核对要卸下的槽、钱包保留的 Item 和 Pack pass，再继续钱包审核。', '签名前仍是原装扮，确认后挂单和卸装一起生效。', proposed('02-listing-impact.png', at('/so/mine', '使用 OC Owner，在 Owned 对未挂牌的 Starfarer 点 Sell。'))),
      step('sign', '确认挂牌或取消审核', '在准备请求的钱包确认对象与费用。可先取消验证旧装扮仍在，再回原资产审核。', '成功后当前挂牌可买，Gear 与 Body 按实际卸装清单更新。', proposed('03-wallet-approval.png', at('/requests', generated))),
      step('delist', '验证撤单，再为成交重新挂牌', '用卖家钱包在 Owned 点 Manage listing → Delist。撤单后经 Manage 检查衣柜，再从 Owned 点 Sell。', '撤单恢复持有人操作；先前卸下的件仍留钱包。', proposed('04-delist-receipt.png', at('/so/mine', '使用 OC Owner，在已挂牌的 Starfarer 行点 Manage listing。'))),
      step('reprice', '改价并交给买家重新核价', '请买家先在同一挂牌留存旧报价，再切回 OC Owner，从 Owned 的 Manage listing 点 Change price。', '新价格读回，旧买家报价失效。', proposed('05-change-price.png', at('/so/mine', '沿用同一 Soul，买家准备旧报价后再由卖家改价。', { handoffs: [to('09-resale', 'fresh-quote', '二手 Soul 买家 · 核对同一挂牌的新报价', '切 Market Buyer，保留同一 Soul ID，再开新的报价。')] }))),
      step('buyer-quote', '买家重新核对当前报价', '切 Market Buyer，先检查旧请求失败，再从同一 Soul 开新报价。', '旧请求未扣费，新报价显示正确现价与交付范围。', proposed('06-refresh-buyer-quote.png', at(starfarer, '先保留旧报价并由卖家改价。', { wallet: buyer }))),
      step('delivery', '买家接收同一 Soul 和永久衣柜', '以 Market Buyer 批准准确报价，从回执打开该 Soul。', '买家持有同一 Soul，V1、原成图和永久衣柜仍可用。', proposed('07-fresh-purchase.png', at(starfarer, '先让 OC Owner 完成挂牌。', { wallet: buyer, handoffs: [to('09-resale', 'delivery', '二手 Soul 买家 · 查交付回执', '保留 Market Buyer，并在刚买入的 Soul 打开衣柜。')] }))),
      step('settlement', '卖家核对留存与成交收益', '切回 OC Owner，核对 Components、Pack access 与 Activity。提取后从原请求及余额读回。', '独立 Item 和 pass 仍在卖家钱包，成交收益和提取各有状态。', proposed('08-seller-settlement.png', at('/so/mine/activity'))),
    ]),
]
