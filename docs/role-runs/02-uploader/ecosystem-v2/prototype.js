const create = '#/so/create/create';
const owned = '#/so/mine';
const req1 = '#/request/REQ-00101';
const req2 = '#/request/REQ-00105';
const soul1 = '#/so/soul/SOUL-00102';
const soul2 = '#/so/soul/SOUL-00106';
const wardrobe = '#/so/wardrobe/SOUL-00106';
const shared = 'S01 · 原生建档';
const recover = 'S01 · 权限与恢复';
const layers = 'S02 · 图层与衣柜';
const existing = 'S02 · 已有 Soul 后开';
const compatible = 'S02 · 同一上传 Soul 实装独立装备';
const production = '生产门禁 · 设计补图';

const shots = [
  ['s01-entry',shared,'角色入口','/journeys/index.html#02-uploader','00-role-entry','点击打开 H5 起点，连接场景钱包 OC Owner。',['打开 Create','s01-cover']],
  ['s01-cover',shared,'Basic Info 与原封面',create,'02c-cover-file-card','真实文件裁切为 1024 × 1024。取消替换保留旧图。继续前须有名称和封面。',['Continue','s01-content'],['查看裁切','s01-crop'],['断开钱包','s01-disconnected']],
  ['s01-crop',shared,'裁切与缩放',create,'02-wide-crop','1200 × 640 输入以 1.25× 取景。Use this crop 后读回已存文件，Cancel 返回原草稿。',['Use this crop','s01-cover'],['Cancel','s01-cover']],
  ['s01-content',shared,'角色与创始记忆',create,'03-s01-content','上传合成 soul.md、memory.md。选择现有封面模式；本次未添加可选技能包。',['Continue','s01-preview'],['Back','s01-cover'],['配置衣柜图层','s02-layers']],
  ['s01-preview',shared,'预览普通 Soul',create,'04-s01-preview','核对封面、角色文本、创始记忆和版税。保持未挂牌。',['Review fees & continue','s01-storage'],['发售选项','s01-launch'],['Back','s01-content']],
  ['s01-storage',shared,'存储审核',req1,'05-s01-storage','0/2；第 1 段 0.04 demo USDC。批准后扣一次存储费，尚无 Soul。',['Approve and continue','s01-mint'],['Cancel review','s01-cancel']],
  ['s01-mint',shared,'确认创建普通 Soul',req1,'05c-s01-mint','1/2；第 2 段 0.06 demo USDC。确认同一意图后创建一次。',['Approve and continue','s01-receipt'],['Decline signature','s01-declined'],['Confirmed failure','s01-failed'],['Sign · result unknown','s01-unknown']],
  ['s01-receipt',shared,'同一请求的创建回执',req1,'10-s01-receipt','2/2，SOUL-00102 / OC-00102。两阶段合计 0.10 demo USDC。',['My Souls','s01-owned']],
  ['s01-owned',shared,'Owned 首次接收',owned,'11-s01-owned','在 Owned 自动找到回执 ID。外侧仅 Manage 和 Sell，管理动作进入同一 Soul。',['Manage','s01-overview'],['新标签重开','s01-cold']],
  ['s01-overview',shared,'管理同一原生 Soul',soul1,'11b-s01-overview','Overview 核对 SOUL-00102、OC-00102、Direct create、原封面及持有人。',['Soul Character','s01-character'],['Wardrobe','s01-no-wardrobe']],
  ['s01-cold',shared,'同浏览器新标签读回',owned,'12-s01-fresh-tab','在无创建页内存的新标签从 My Souls 找到同一 ID；沿用浏览器本地账本。',['Manage','s01-overview'],['生产冷读门禁','p-seal']],
  ['s01-character',shared,'持有人读取角色文件',soul1+'/character','13-s01-owner-character','点击 Download soul.md，实跑字节与上传的合成文件一致。',['Memory','s01-memory'],['切换非持有人','s01-nonowner']],
  ['s01-memory',shared,'持有人读取创始记忆',soul1+'/memory','14-s01-owner-memory','初始 Memory 正文读回一致。此 H5 屏只有正文核对。',['Wardrobe','s01-no-wardrobe']],
  ['s01-no-wardrobe',shared,'普通 Soul 的衣柜边界',soul1+'/wardrobe','16-s01-wardrobe-off','Setup available。首次接收只开管理和原文；已有 Soul 的后补交接给角色 10 / W01–W02。',['回 Owned','s01-owned']],
  ['s01-launch',shared,'普通 Soul 发行时挂牌',create,'27-s01-launch-quote','勾选 List this Soul at launch，输入 7 demo USDC。两段确认后原钱包仍持有，产生挂牌。',['两段确认后查看 Owned','s01-listed'],['取消挂牌选择','s01-preview']],
  ['s01-listed',shared,'挂牌状态的首次接收',owned,'28-s01-listed-owned','SOUL-00104。Owned 只保留 Manage 与 Manage listing；后者打开同一 Soul 的挂牌区。',['Manage listing','s01-listing-controls'],['返回普通接收','s01-owned']],
  ['s01-listing-controls',shared,'同一 Soul 的挂牌管理区','#/so/soul/SOUL-00104/listing','28b-s01-listing-controls','Manage listing 打开原 ID 的交易区。改价与撤单由角色 18 接续。',['回挂牌 Owned','s01-listed']],
  ['s01-disconnected',recover,'未连接钱包',create,'01-s01-disconnected','断开后草稿按钱包保存，写表单和签名需重新连接。',['连接原钱包','s01-cover']],
  ['s01-cancel',recover,'存储审核取消',req1,'05b-s01-cancelled','原请求保持 0/2，余额无变动；同钱包恢复原审核。',['Resume original request','s01-storage'],['切错钱包','s01-wrong-wallet']],
  ['s01-wrong-wallet',recover,'切错准备请求的钱包',req1,'06-s01-wrong-wallet','Market Buyer 无权查看该钱包的审批或续签。连接原 OC Owner 后仍是同一请求。',['Switch to the preparing demo wallet','s01-cancel']],
  ['s01-declined',recover,'存储已付，铸造拒签',req1,'07-s01-declined','保留已付存储和 1/2，未创建 Soul。恢复只回发行阶段。',['Resume original request','s01-mint']],
  ['s01-failed',recover,'发行确认失败',req1,'08-s01-failed','保留存储回执。确认失败后重审原意图，H5 增加 attempt，未重复收费。',['Resume original request','s01-mint']],
  ['s01-unknown',recover,'原发行结果未知',req1,'09-s01-unknown','保留签名引用，刷新仍未知。Retry same request 不发送新提交；停止亦被拒。先查原交易。',['Query original transaction','s01-receipt']],
  ['s01-archive',recover,'已付存储后停止重试','#/request/REQ-00108','34-s01-archived-paid','终态 Archived，保留已付存储回执。此次未生成 Soul，余额没有退回。',['查看原回执后回入口','s01-entry']],
  ['s01-nonowner',recover,'非持有人只读公开面',soul1+'/character','15-s01-nonowner-content','无 grant 的 Market Buyer 可读原封面，不能读取 Character 或 Memory；Owned 无目标。',['换回 OC Owner','s01-character']],
  ['s02-layers',layers,'配置真实固定层与可换槽',create,'20-s02-layer-draft','800 × 800 底图固定；Trail signal 为可选槽，默认 Teal。上传同尺寸 Amber，可按槽替换。',['Continue','s02-preview'],['错尺寸 PNG','s02-size'],['必选槽缺默认','s02-default']],
  ['s02-size',layers,'拒绝不匹配的 PNG',create,'18-s02-wrong-size','32 × 32 图层不进入 800 × 800 草稿；可重新选同尺寸文件。',['上传正确 PNG','s02-layers']],
  ['s02-default',layers,'必选槽缺默认',create,'19-s02-required-default','必选槽无内含默认时不能提交。设默认再继续，或将槽设为可选。',['修正后继续','s02-layers'],['查看已发行的必选槽','s02-required']],
  ['s02-preview',layers,'原封面与分层外观',create,'21-s02-preview','固定层和默认款的合成等于草稿。带图层时创建页不提供立即挂牌。',['Review fees & continue','s02-storage'],['Back','s02-layers']],
  ['s02-storage',layers,'图层存储审批',req2,'21b-s02-storage','存储 0.04 demo USDC；确认后只有存储回执，仍无新 Soul。',['Approve and continue','s02-mint'],['返回草稿核对','s02-preview']],
  ['s02-mint',layers,'创建并永久启用',req2,'22-s02-permanent','同一请求 1/2，发行 0.06 demo USDC；只有最终确认才启用，之后可改款或清空可选槽。',['Approve and continue','s02-receipt']],
  ['s02-receipt',layers,'带衣柜的创建回执',req2,'23-s02-receipt','SOUL-00106。私有上传来源 MAKER-00107 · V1；普通建档和首次接收资产 ID 的口径相同。',['My Souls','s02-owned'],['Open Wardrobe','s02-initial']],
  ['s02-owned',layers,'先在 Owned 查同一 Soul',owned,'24-s02-owned','SOUL-00106 的卡片显示衣柜状态，只提供 Manage / Sell。',['Manage → Wardrobe','s02-detail']],
  ['s02-detail',layers,'同一 Soul 的 Wardrobe 页签',soul2+'/wardrobe','24b-s02-detail','Permanently enabled，绑定私有上传 V1。原封面与 Soul/OC ID 在同一详情。',['Open Wardrobe','s02-initial']],
  ['s02-initial',layers,'当前装扮与可选样式',wardrobe,'24c-s02-initial','修订 1，当前 Teal；固定底图与初始预览相同。',['点击 Amber trail','s02-try']],
  ['s02-try',layers,'在同一 Soul 试穿',wardrobe,'25-s02-try-on','未保存时当前为 Teal，试穿 Amber。取消不改账本，Replace 会提交 0.02 demo USDC。',['Replace selected','s02-equipped'],['Cancel try-on','s02-initial']],
  ['s02-equipped',layers,'刷新读回实装',wardrobe,'26-s02-equipped','修订 2；确认 Amber 且可读回。可选槽卸下另提交 0.02 demo USDC。',['Unequip 并刷新','s02-empty']],
  ['s02-empty',layers,'空槽与永久开启',wardrobe,'29-s02-empty','修订 3；固定底图、原封面、Soul ID 和私有 V1 保留。仍可再次使用衣柜。',['交接给自用 OC 养成者','s02-handoff'],['返回同一 Owned','s02-owned']],
  ['s02-handoff',layers,'目录交接给角色 10','/journeys/index.html#10-oc-grow/wardrobe?from=02-uploader/equipped','29b-s02-handoff','保留 OC Owner，使用步骤入口继续已有资产。',['打开此步的 H5 入口','s02-handoff-owned']],
  ['s02-handoff-owned',layers,'接续者在 Owned 找到原对象',owned,'29c-s02-handoff-owned','同一浏览器账本的 SOUL-00106。Manage 后衣柜仍是修订 3 和 Empty。',['Manage → Wardrobe','s02-detail']],
  ['s02-required',layers,'必选槽替换后可还原','#/so/wardrobe/SOUL-00102','31-s02-required-replaced','独立夹具。第一位置为必选槽；替换后显示 Restore included default，不能卸成空。',['Restore included default','s02-restored'],['检查第二位置','s02-position']],
  ['s02-position',layers,'同 Part 的可选第二位置','#/so/wardrobe/SOUL-00102','32-s02-second-position','独立夹具。第二位置独立选款，可卸空；第一位置保留默认。',['卸下第二位置','s02-restored']],
  ['s02-restored',layers,'按位恢复并保留固定底图','#/so/wardrobe/SOUL-00102','33-s02-default-restored','第一位置回 Teal，第二位置 Empty，固定层保留。四次装备操作后修订 5。',['回 S02 创建入口','s02-layers']],
  ['s02-later-off',existing,'普通 Soul 的衣柜可配置','#/so/soul/SOUL-00102/wardrobe','01-owned-wardrobe-off','从创建回执进 Owned，Manage 后打开同一对象的 Wardrobe。Setup available 表示尚未开启。',['Set up wardrobe → 审核','s02-later-review'],['看创建时开启','s02-layers']],
  ['s02-later-review',existing,'审核同一 Soul 的永久开启','#/so/wardrobe-setup/SOUL-00102','02-review-permanent','上传固定底图、Teal 与 Amber。审核后的 Back → Save and exit 保留草稿，Soul 与费用状态保持原样。',['Create Soul equipment','s02-later-storage'],['Back → Save and exit','s02-later-off']],
  ['s02-later-storage',existing,'先存储，再创建衣柜状态','#/request/REQ-00103','03-layer-storage','第一段 0.04 仅存储，第二段 0.06 才创建同一 Soul 的装备状态。完成时绑定上传 V1，回执可打开 Wardrobe。',['两段确认 → Open Wardrobe','s02-later-try']],
  ['s02-later-try',existing,'比较当前 Teal 与试穿 Amber','#/so/wardrobe/SOUL-00102','04-try-on','使用上传来源的原样式，通过当前槽保存。保存一次收 0.02 demo USDC。',['Replace selected','s02-later-equipped']],
  ['s02-later-equipped',existing,'刷新读回实际装备','#/so/wardrobe/SOUL-00102','05-equipped','当前显示 Amber，装备修订 2。该样式来自绑定的 Maker，钱包独立 Item 需另外发行取得。',['Unequip Trail signal','s02-later-empty']],
  ['s02-later-empty',existing,'卸空后仍为永久衣柜','#/so/wardrobe/SOUL-00102','06-empty','刷新显示空槽、修订 3、固定层。选 Teal 并 Equip selected，再从角色 10 打开原 Soul。',['再装 Teal → 角色 10','s02-later-handoff']],
  ['s02-later-handoff',existing,'角色 10 重开同一 Soul','#/so/soul/SOUL-00102/wardrobe','07-handoff','目录接续 OC Owner；Owned → Manage → Wardrobe 仍永久开启。打开衣柜为 Teal、修订 4；两份原内容仍可读。',['查精确上传 V1 的发行资格','s02-later-item'],['回当前装备','s02-later-equipped']],
  ['s02-later-item',existing,'绑定上传 V1 的独立发行门禁','#/ac/items/MAKER-00104/v1','08-pinned-release-disabled','从发布来源回执进入同一 V1 的 Item Studio。原策略关闭 Base 实例化和 External 准入，审核禁用。用另有兼容权利的精确 Release 接续独立装备测试。',['回当前 Soul','s02-later-handoff']],
  ['s02-external-start',compatible,'同一原生 Soul 尚未开启衣柜',soul1+'/wardrobe','01-owned-wardrobe-off','从角色 02 的 Create 上传封面和两文，从创建回执进入 Owned。Manage → Wardrobe 保留同一 Soul；启用前显示 Wardrobe not enabled。',['Set up wardrobe → Review','s02-external-enable']],
  ['s02-external-enable',compatible,'永久开启同一 Soul 的衣柜','#/so/wardrobe-setup/SOUL-00102','02-review-permanent','上传固定底图与 Teal／Amber，将 Trail signal 设置为装备槽。确认两段 0.04＋0.06 demo USDC 后，衣柜永久开启、来源为私有 V1。',['Create Soul equipment → 两段确认','s02-external-private'],['Back → Save and exit','s02-external-start']],
  ['s02-external-private',compatible,'私有上传来源可先使用内含样式',soul1.replace('/soul/','/wardrobe/'),'08-private-source','在原上传素材内试穿和换装，未公开的来源无法作为第三方 Item Studio 目标。若用户愿意公开，Publish wardrobe source 激活原绑定 V1。',['Publish wardrobe source → Open Item Studio','s02-external-base'],['保留私有并换装','s02-external-local']],
  ['s02-external-local',compatible,'继续使用私有衣柜内含样式','#/so/wardrobe/SOUL-00102','05-equipped','用原上传素材保存 Amber 后刷新，读取同一 Soul 的修订 2。保留私有也可继续更换样式。',['查看来源及发布选项','s02-external-private']],
  ['s02-external-base',compatible,'公开 V1 的 Base 实例化仍关闭','#/ac/items/MAKER-00104/v1','09-base-policy-disabled','核对准确上传 V1；Base Item 要求版本启用独立 Base 策略。该版关闭。已发布的可用槽仍可走 External Item。',['切 Market Buyer → External Item','s02-external-product']],
  ['s02-external-product',compatible,'第三方为准确版本与槽发布 Product','#/ac/items/MAKER-00104/v1','10-external-review','Market Buyer 上传匹配 800 × 800 的素材，审核 MAKER-00104 · V1 和 Trail signal。Product 是后续发行的定义。',['确认发布 → 发行给 OC Owner','s02-external-receipt']],
  ['s02-external-receipt',compatible,'独立 Item 到账','#/request/REQ-00111','11-item-receipt','发行回执显示 ITEM-00112。07 从目录进入 Components 时沿用当前钱包，按回执切到 OC Owner 才会找到这件实例。',['切收件钱包 → 从 Components 打开','s02-external-match']],
  ['s02-external-match',compatible,'核对 Item 的唯一兼容 Soul','#/so/item/ITEM-00112','12-compatibility','实例与 Product、Maker V1、槽准确相符，目标为刚上传的 November 17 Field OC。钱包内的 TINY Soul 不在兼容入口。',['November 17 Field OC · Wardrobe','s02-external-preview']],
  ['s02-external-preview',compatible,'在同一槽选择实例的样式','#/so/wardrobe/SOUL-00102/ITEM-00112','13-instance-try-on','Select Style 打开同一实例。提交前读回当前 Soul 与试穿前相等。',['Equip component','s02-external-worn'],['取消 → Item 详情','s02-external-match']],
  ['s02-external-worn',compatible,'实装并刷新读回同一实例','#/so/wardrobe/SOUL-00102/ITEM-00112','14-instance-equipped','装备回执 REQ-00113，费用 0.02 demo USDC。刷新后 Trail signal 仍显示 ITEM-00112，修订 5。此冻结版把实例所有者记在钱包。',['从角色 10 重新打开','s02-external-role10']],
  ['s02-external-role10',compatible,'角色 10 在同一 Soul 继续使用','#/so/wardrobe/SOUL-00102','15-role10-same-component','保留原 OC Owner，从 Owned → Manage → Wardrobe 重开，永久衣柜和已穿戴实例均可读。',['查看角色 07 的装备结果','s02-external-worn']],
];

const planned = [
  ['p-network','签名前核网络和发版身份','/create','连接钱包准备提交','错网络或版本漂移时关闭签名，切回指定网络后重新读报价。',[['网络','当前网络与冻结 Sui mainnet 一致才继续'],['构建','校验 release、前端配置、package、类型来源和 Gate'],['结果','只读准备，已付资源与 Soul 归属无变化']],['核对同一意图','p-eligibility'],['回 H5 钱包对照','s01-wrong-wallet']],
  ['p-eligibility','当前网络正确，写入条件待核','/create · 签前检查','Wallet A · 网络正确','按当前 Release 判断创建开关、托管与 Cap、Gas 和存储预算。只有缺项解决后才提交。',[['资格','核 Registry / Gate / Policy 与 Kiosk / Account'],['报价','按实时交易币种与上限；过期重新报价'],['状态','保留草稿和已付原操作']],['条件齐备 · 核存储','p-register']],
  ['p-register','Walrus 登记与存储报价','/create · Review Creation Transaction','Wallet A · 专用验收钱包','检查精确币种、预算、Blob、期限及归属。执行须绑定原 attempt 和已审批签名。',[['存储','REGISTER / Pay for storage'],['费用','显示实时 WAL、SUI gas、Relay tip，分别核对'],['结果','确认后只记录登记、付款和已付 Blob 指针']],['查已付原尝试','p-certify']],
  ['p-certify','沿同一尝试认证并铸造','/create · Certify content & mint Soul','Wallet A · 已确认原存储阶段','查询原登记、认证与 mint 状态。核对 sender、有效对象和未铸造状态后才允许签。',[['待提交','CERTIFY_MINT · 同 attempt，核交易字节'],['归属','核当前 Kiosk / Account、Cap、Soul/State/Content'],['结果','确认未知查原交易，成功只读回']],['结果未知 · 原摘要','p-unknown'],['确认成功 · 查索引','p-index']],
  ['p-unknown','真实广播后结果未知','Check Transaction','Wallet A · 原摘要','暂时无法确定结果。保留钱包活动、原意图和已付 Blob，暂停冲突签名。',[['当前','等待原交易查询'],['费用','按 effects 对账'],['下一步','终态失败才重审；成功只继续读回']],['同摘要已确认 · 查读回','p-index']],
  ['p-index','已确认，Owned 暂未读到','/my-souls · Owned','Wallet A · 原回执与托管证明','把链上确认与 Owned 自动索引区分。重新查询只核对象；按 ID 打开仅用于诊断。',[['确认','原摘要、checkpoint、effects 和归属留存'],['列表','待索引或读回故障，记录耗时'],['操作','重查原摘要和刷新 Owned']],['索引已发现 · 新会话验内容','p-seal']],
  ['p-seal','新会话读取两份原文','/my-souls → Manage','Wallet A · 新 Seal 持有人会话','在没有创建缓存的浏览器用同一钱包查同 ID；分别比较 Kind、版本、字节与 SHA-256。',[['角色文本','soul.md · 独立验证'],['创始记忆','memory.md · 独立验证'],['无权限对照','Wallet B 和断连分别无明文、无有效密钥']],['查看错钱包设计','p-denied'],['回 H5 同浏览器示例','s01-cold']],
  ['p-denied','错钱包或 Seal 授权无效','/my-souls → Manage','Wallet B、断连、错代际或过期','展示公开封面与原因。受保护的文件和历史权限不随旧会话重新发放。',[['当前','私有正文与下载入口受限'],['继续','换正确钱包，按当前权限重新建立会话']],['切回 Wallet A','p-seal']],
  ['p-layers','生产分层能力待验','/create 或受支持的衣柜入口','当前创建者 · 无 S02 放行证据','先查来源、Release、Gate 和写权限。保留普通建档路径；分层能力启用按候选与真实回执另验。',[['来源','上传图层需要可验证的绑定与版本'],['门禁','需获得原 Soul、适用托管和装备写能力的证据'],['生产结果','本轮未执行签名、铸造或开启']],['回直接 Create','p-network'],['看 H5 图层实跑','s02-layers']],
];

const sceneList = [
  ...shots.map(([id, group, title, route, photo, summary, ...actions]) => ({ id,group,title,route,photo,summary,actions })),
  ...planned.map(([id,title,route,wallet,summary,fields,...actions]) => ({ id,group:production,title,route,wallet,summary,fields,actions })),
];
const byId = new Map(sceneList.map(scene => [scene.id, scene]));
const groups = [...new Set(sceneList.map(scene => scene.group))];
const root = document.getElementById('scene');
const sidebar = document.getElementById('scene-nav');
const select = document.getElementById('scene-select');
function make(tag, value, className) {
  const el = document.createElement(tag);
  if (value) el.textContent = value;
  if (className) el.className = className;
  return el;
}
function link(text, url) {
  const a = make('a',text);
  a.href = url;
  return a;
}
for (const group of groups) {
  sidebar.append(make('h2',group));
  const optgroup = make('optgroup');
  optgroup.label = group;
  for (const scene of sceneList.filter(item => item.group === group)) {
    const a = link(scene.title,'#'+scene.id);
    a.dataset.scene = scene.id;
    sidebar.append(a);
    optgroup.append(new Option(scene.title,scene.id));
  }
  select.append(optgroup);
}
select.addEventListener('change',() => { location.hash = select.value; });

function render(focus) {
  const scene = byId.get(location.hash.slice(1)) || sceneList[0];
  const plannedScene = Boolean(scene.fields);
  const version = scene.group === compatible ? '7ff6408' : '05c0cea';
  const publisherScene = ['s02-external-product','s02-external-receipt'].includes(scene.id);
  const title = make('h1',scene.title);
  title.id = 'scene-title';
  title.tabIndex = -1;
  const facts = make('dl','', 'info');
  facts.append(make('dt','站内位置'),make('dd',scene.route),make('dt','钱包 / 条件'),make('dd',scene.wallet || (publisherScene || scene.id.includes('nonowner') || scene.id.includes('wrong-wallet') ? 'Market Buyer' : scene.id.includes('disconnected') ? '未连接' : 'OC Owner')));
  root.replaceChildren(make('div',scene.group,'eyebrow'),title,make('span',plannedScene?'生产目标 · 设计补图':version+' · H5 实拍',plannedScene?'pill design':'pill'),facts,make('p',scene.summary));
  if (plannedScene) {
    const gate = make('section','', 'gate');
    const art = make('img');
    art.src = '../../../../dist/assets/oc/oc-wayfinder.png';
    art.alt = '示意封面素材';
    const rows = make('dl');
    for (const [key,value] of scene.fields) {
      const row = make('div');
      row.append(make('dt',key),make('dd',value));
      rows.append(row);
    }
    gate.append(art,make('h2',scene.title),rows,make('p','目标状态示意。这里的按钮仅切换原型。'));
    root.append(gate);
  } else {
    const figure = make('figure');
    const picture = make('picture');
    const gallery = scene.group === compatible ? '2026-11-17/' : scene.group === existing ? '2026-11-15/' : 'screens/';
    const narrow = make('source');
    narrow.media = '(max-width:720px)';
    narrow.srcset = gallery+'m-'+scene.photo+'.jpg';
    const img = make('img');
    img.src = gallery+'d-'+scene.photo+'.jpg';
    img.alt = scene.title+'的实际 H5 画面';
    picture.append(narrow,img);
    figure.append(picture,make('figcaption','点击下方操作切换状态。截图中的钱包和资产编号来自本轮本地账本。'));
    const variants = make('div','', 'variants');
    variants.append(link('桌面原图',img.src),link('390px 原图',narrow.srcset));
    root.append(figure,variants);
  }
  const actions = make('nav','', 'actions');
  actions.setAttribute('aria-label','本屏后续操作');
  for (const [label,dest] of scene.actions) {
    if (dest !== scene.id) actions.append(link(label,'#'+dest));
  }
  if (scene.id !== 'p-network') actions.append(link(plannedScene?'生产门禁入口':'生产门禁对照','#p-network'));
  root.append(actions);
  select.value = scene.id;
  sidebar.querySelectorAll('[data-scene]').forEach(a => {
    if (a.dataset.scene === scene.id) a.setAttribute('aria-current','step');
    else a.removeAttribute('aria-current');
  });
  if (focus) title.focus();
}
window.addEventListener('hashchange',() => render(true));
render(false);
