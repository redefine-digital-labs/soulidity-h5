/* Stable child IDs, indexed under the unchanged global B IDs. */
const tiers = {
  'C':'候选 H5 · 浏览器', 'M':'候选 H5 · 模型 / 源码', 'L':'发布版 H5 · 历史回放',
  'N':'原 Runtime · 合约可读，待部署验收', 'S':'原规格 / 候选缺口 · 待产品验收'
}
const groups = {
  B01:'母版官方作者', B02:'外部 Pack 作者', B03:'定价、领取与使用额度',
  B05:'失败、旧准入与恢复', B06:'生命周期', B07:'转出控制权', B09:'接手控制权'
}
const F = {
  entry:'d01-external-entry', invalid:'d02-invalid-version', art:'d03-external-artwork',
  quota:'d04-invalid-quota', stale:'d05-stale-draft', review:'d06-paid-review', cancel:'d07-cancelled',
  declined:'d08-declined', failed:'d09-failed', unknown:'d10-unknown', wrong:'d11-wrong-wallet',
  receipt:'d12-published-receipt', release:'d13-external-handoff', parent:'d14-parent-not-controller',
  pass:'d15-wallet-pass', pause:'d16-pause-review', quote:'d17-stale-quote', held:'d18-paused-holder',
  soul:'d19-holder-soul', resume:'d20-resumed-offer', completeQuote:'d21-holder-complete-quote',
  wardrobe:'d22-same-soul-wardrobe', mobileWrong:'m05-official-wrong-wallet',
  v1:'v01-select-v1', offline:'v02-disconnected-studio', v1Art:'v03-v1-artwork', v1Player:'v04-player-v1', v2Gate:'v05-player-v2-gate', badPNG:'v06-invalid-png', fixed:'d23-fixed-face',
  official:'m01-official-artwork', freeReview:'m02-free-stop-review', officialReceipt:'m03-official-receipt',
  claim:'m04-official-free-entry', legacy:'b01-legacy-pending', admission:'b02-legacy-admission'
}
const S = (action, frame, title, effect) => ({ action, frame: F[frame] || '', title, effect })
const J = (id,title,tier,actor,pre,entry,steps,result,accept,branches=[]) =>
  ({id,title,tier,actor,pre,entry,steps,result,accept,branches})
const D = '桌面夹具 · External Signal Atlas · PACK-00102 / MAKER-TINY V1'
const U = '移动夹具 · TINY Official Signal · 独立浏览器库'
Object.assign(F, {
  purchasedOnly:'x1440-pass-only', unselected:'x1440-unselected-quote', sellerEquipped:'x1440-seller-v1-equipped',
  listQuote:'x1440-list-confirmation', saleQuote:'x390-sale-confirmation', buyerGate:'x390-buyer-access-required',
  buyerEquipped:'x390-buyer-v1-equipped', sellerGate:'x390-seller-owner-gate', sellerPass:'x390-seller-retains-pass'
})
Object.assign(F, {
  paidTerms:'paid-1440-terms', paidPublish:'paid-390-publish', noSoul:'paid-390-no-soul', paidPlayer:'paid-1440-player',
  paidPurchase:'paid-1440-purchase', otherSoul:'paid-390-other-soul', wrongRelease:'paid-390-wrong-version', paidListing:'paid-1440-listing',
  paidBuyerConfirm:'paid-390-buyer-confirm', paidReceived:'paid-390-received',
  cancelledPurchase:'paid-1440-cancelled', paidReapplied:'paid-390-reapplied'
})
const paidFixture = '角色构建 f53147b · PACK-00102 / MAKER-TINY V1 / SOUL-DEMO-TINY'
const handoffFixture = '7ec8ccf · SOUL-DEMO-TINY / MAKER-TINY V1 / PACK-ARCHIVE，桌面与手机各自从空账本开始。'
const native = '原版原型 / Runtime；H5 未接入此管理动作'
const studio = 'Animacraft → TINY man → Expansion Pack → Open Expansion Pack Studio'
const offer = 'Soulidity → Paid Packs / Pack release → 精确 Pack ID'
const player = 'Soulidity Pack release → Open compatible Player → Maker V1 / Pack ID'
const replay = [
J('B01.01','官方作者发布免费 Pack','C','Maker Creator',U+'；母版已发布，Gear 是 Slot，PNG 可预览。',studio,[
 S('', 'official','官方作者工作区','Gear 上传后保存，刷新再选该 Style 仍重现合成。'),
 S('Review Pack publication','freeReview','确认 V1、Gear 和免费策略','领取 0；每钱包一次免费 Complete，然后停止；全局上限 2。'),
 S('Publish Pack → 切到 Market Buyer','mobileWrong','错误钱包停在 Saved request','买家不能签这笔发布；请求仍属于 Maker Creator。'),
 S('切回 Maker Creator → 刷新 → Approve and continue ×2','officialReceipt','发布回执','同一 Request 的两段模拟确认生成独立 Pack，母版无变化。'),
 S('Open Pack release → 切换 Market Buyer → 打开该 Pack','claim','买家领取入口','Claim free Pack 可用；领取交给 04。')
], 'Published；作者与 Maker owner 同一钱包，母版保持原样。','390 px；确认回执与买家页都指向同一个 V1 Pack，固定 Part 不可上传。',['B01.02','B03.01','B06.01']),
J('B01.02','选已发布旧版，避免随母版最新版漂移','C','Maker Creator → OC Owner → Market Buyer', '独立版本夹具：同一 Maker 先由 03 发布 V2；V1 仍可组装。Pack PACK-00103 钉住 V1。',studio,[
 S('','v1','从最新版 V2 显式选择 V1','冻结 Maker ID、版本、Slot 和图层。'),
 S('New Pack draft → Upload Pack PNG → Save draft','v1Art','外部作者在 V1 作图','保存、刷新、复选后合成像素一致；发布不改 Maker 历史。'),
 S('Review Pack publication → 发布 → 买家 Open compatible Player','v1Player','精确 V1 Player 显示该 Pack','PACK-00103 对应 MAKER-TINY / v1；买家尚未购买。'),
 S('Open V2 Player → Start making → Expansion Packs','v2Gate','V2 不列 V1 Pack','V1 访问权不能用于 V2；不静默升级或重新计费。')
], 'V2 已发布，V1 Pack 仍绑定 V1。返回精确 V1 或为 V2 另建 Pack。','浏览器中 V1/V2 同时存在并分别打开；模型另核对 V2 有 Maker access 也不能使用 V1 Pack。',['B02.02','B02.04','B03.10']),
J('B01.03','Maker V2 上线后，旧 V1 Soul 继续换装','C','Maker Creator → OC Owner → Market Buyer',handoffFixture,'Maker → Publish；Pack 详情 → Open Wardrobe · TINY Starfarer',[
 S('','purchasedOnly','核对旧 Pack 绑定 V1','Maker 最新已是 V2。Pack 和已有 Soul 都仍用 V1。'),
 S('Open Wardrobe → Attach Pack definition → 选 Gear → Review equipment request','sellerEquipped','旧 Soul 实际穿上 V1 Pack','原钱包附加与装备分两笔，各 0.02 demo USDC。刷新到原 Soul，装备修订为 3。'),
 S('完成 B06.08 交易 → 买家另购 Pass → 在同一 Soul 重新装备','buyerEquipped','新主人也走原 V1','原封面、原配方和永久衣柜保留。买家附加后实际装备，刷新修订为 7。')
], '同一 Soul 保持 V1，并在两个持有期内分别保存同一兼容样式。','连同 B01.02 的 V2 Player 负例核对。错版本改走精确 V1，禁止自动重绑。',['B01.02','B06.08']),
J('B02.01','外部作者直接发布并交给买家','C','OC Owner（外部作者）',D+'；Maker Creator 是母版所有者，作者钱包有模拟发布费用。',studio,[
 S('','entry','从公开 Maker 找到 Studio','公开母版只供读取，进入外部 Pack 草稿。'),
 S('Open Expansion Pack Studio → New Pack draft → Save draft','art','绑定 V1 Gear 并保存','使用原 Expedition Gear C PNG，刷新复选可恢复。'),
 S('Review Pack publication','review','确认发布范围和条款','Maker V1、Gear、Style；领取 7.50，首次免费后 2.00，每钱包 1 次免费，全局 2。'),
 S('Publish Pack → Approve and continue ×2','receipt','取得 Pack 发布回执','两段后 Published；无等待母版审批。'),
 S('Open Pack release','release','核对同一 Pack 发布页','H5 回执可达 Animacraft Pack，但缺少直接去买家报价的动作；交接保留精确 V1。'),
 S('切换 Market Buyer → 打开 Soulidity Pack → Review Pack purchase → My Pack access','pass','04 接手后回读钱包 Pass','独立支付 7.50 demo USDC；PASS-00104 绑定 Buyer、PACK-00102、MAKER-TINY V1。')
], '独立 Pack、原 Maker 发布快照不变；作者与买家入口同一 ID。工作区仍误写须 Maker 审核，见交接。','断言母版整对象无变化；没有 Review Pack admission，作者和母版主人是不同钱包。',['B02.02','B02.03','B03.02','B05.02','B06.03']),
J('B02.02','公开 / 固定 / 错版本的来源门槛','C','任意作者','已知 Maker；目标版本可能不存在、未发布或非可组装；部分 Part 为 Fixed。',studio,[
 S('','invalid','指定无效 V999','无画布或上传；不静默跳去当前版本。'),
 S('Open V1 Pack Studio → Face','fixed','显式切回 V1：固定 Face','固定 Face 不提供上传。私有、未发布和整版 fixed 的拒绝由模型验证。'),
 S('选择 Gear → 上传 PNG','art','在合格 Slot 继续','仅在合格的 Gear Slot 上传；母版部件定义只读。')
], '拒绝的路径无请求、扣费或 Pack；仅显式选择合格发布版和 Slot 可继续。','浏览器：V999 / Face；模型：私有、未上架、固定整版、越权 Slot。',['B02.01','B01.02']),
J('B02.03','草稿所属钱包与签名权限','M','准备者 OC Owner / 另一个钱包','两个钱包打开同一 Maker 版本；持有原草稿或原请求地址。',studio,[
 S('','art','原作者保存草稿','草稿按作者、Maker 与版本读取；切钱包只能进入该钱包工作区。'),
 S('切换钱包 → 打开原 Request','wrong','不能读写别人的请求','实际浏览器回放验证 Request 隔离；草稿隔离另看候选键。')
], '换回准备钱包恢复草稿或请求；另一钱包可以独立发布自己的合法 Pack。','核对草稿键、草稿数据、请求 ID 和两钱包余额无串用。',['B05.05','B05.07']),
J('B02.04','未连接钱包可浏览，不能编辑或发布','C','未连接 → OC Owner','目标是公开且可组装的 V1；站内已断开演示钱包。',studio,[
 S('','offline','公开来源可读，编辑禁用','Review 禁用且无上传；只读查看不创建请求。'),
 S('Connect demo wallet → 选择 OC Owner','v1Art','作者恢复自己的草稿域','连接与具体作者权限分开；若打开了他人请求，仍按 B05.06 处理。')
], '只有连上合法作者钱包才能写自己的草稿；母版仍只读。','浏览器断开后 UI 拦截；签名请求还需准备钱包；检查没有新请求。',['B02.03','B05.06']),
J('B02.05','PNG 导入失败，换合规原图重试','C','作者','合法 V1 Gear 草稿；先试损坏 PNG，后用原 800×800 Gear PNG。',studio+' → Artwork / Gear',[
 S('','badPNG','损坏 PNG 被拒绝','文件解码失败，不插入 Style，不创建请求或收费。源码另校验 MIME、12 MB、16–2048 px、与母版画布同尺寸及草稿 12 个 Style 限额。'),
 S('更换 PNG → Save draft → 刷新重选','v1Art','回到实际合成','合法上传后出现 Style；仍须单独评审、确认才发布。')
], '原草稿保留，修复素材后继续。H5 合成成功不等于 Native 内容承诺/可用性已证。','浏览器复现损坏 PNG + 合法原图恢复；其他输入等价门槛由源码确认。',['B02.01','B03.09','B05.10']),
J('B02.06','发布付费 Pack 并交给兼容 Soul 持有人','C','Maker Creator → Market Buyer',paidFixture,'Pack Studio → Access & completion',[
 S('','paidTerms','复核兼容版本、槽与每只 Soul 的报价','Gear 绑定准确 V1，6.00 demo USDC。购买者须为兼容 Soul 当前持有人。'),
 S('Publish Pack → 分两段确认','paidPublish','发布回执交接','存储和发布各 0.04。读回 Pack ID、Maker V1 与 Open buyer page。'),
 S('Open buyer page → 切换 Market Buyer','noSoul','游客只有浏览与创建／市场入口','当前钱包无匹配 Soul。显示商品和兼容要求。')
], '作者回执可直达商品。没有兼容 Soul 的访客经 Player 完成后再购买。','无兼容 Soul 的钱包看不到购买和创建者操作。',['B03.13','B06.09']),
J('B03.01','FREE：领取费用与后续费用分开','C','作者配置；04 买家领取',U+'；未持有 Pack 的 Market Buyer。',offer,[
 S('','freeReview','Review：FREE','领取 0；独立显示 Complete 规则。'),
 S('打开发布页 → Claim free Pack','claim','无领取价','本屏验证可领取；结算后应只有一个钱包 Pass，领取不消耗 Complete 次数。')
], '进入领取请求；如已持有，显示权益而非重复领取。','浏览器验证 FREE CTA；模型验证 0 支付、一次交付和钱包隔离。',['B03.04','B03.07','B03.08']),
J('B03.02','PAID：一次领取费与单次使用费','C','作者 / 04 买家',D+'；未持有，余额足够，报价 revision 匹配。',offer,[
 S('','review','发布锁定初始经济条款','一次领取 7.50 demo USDC；Complete 按使用策略单独报价。'),
 S('Review Pack purchase → Approve and continue → My Pack access','pass','付款后回读精确 Pass','钱包持有；同价不同 Pack 或不同钱包不能借用。')
], '7.50 只结算一次；未支付不授予 Pass；选择并 Complete 才记使用量。','检查持有人、付费金额和 Pack / Maker V1；领取没有自动装备。',['B03.06','B06.03','B06.04']),
J('B03.03','INCLUDED_WITH_MAKER：精确母版权益','M','作者 / 有或无对应 Maker access 的钱包','目标为收费 Maker V1；对比持 V1、仅 V2、无权益。免费 Maker 的判断另见说明。',studio+' → Access & completion',[
 S('','','选择 Included with Maker','不向买家出第二笔 Pack 领取价；候选按目标版本的 Maker access 派生使用权。'),
 S('打开精确版 Pack / Player','','核对钱包与版本','无正确权益先去对应 Maker Access；获得后再回 Pack。正常界面不为此单独发 Pack Pass。')
], '精确权益才允许选样；候选中 offer pause 未撤销派生资格。原 Runtime 的单独发 Pass 见 B06.05。','收费 V1/V2 模型验证版本隔离；合成直接领取请求可绕过校验，列为集成缺口。',['B03.04','B06.05']),
J('B03.04','UNLIMITED_FREE：可重复，无 Complete 费','M','持有资格的 Player','匹配来源、已持有/派生访问；无全局上限（0）。',player,[
 S('','','Export & Complete','费用 0；不受单钱包免费次数限制。'),
 S('Player Complete → 读回同一个 Pack 的使用量','','重复完成','成功才计数；失败不计数。若配置了全局 cap，仍会在 B03.08 被挡。')
], '重复可成功，钱包的使用统计仍递增。','同钱包多次预检均为 0；全局 cap=0 不锁定。',['B03.08','B06.03']),
J('B03.05','PAID_EVERY_TIME：每次 Complete 报价','M','有权使用的 Player','同 Pack 已持有，选中其 Style，钱包可支付单次价。',player,[
 S('','','第一次 Export & Complete','立即显示单次费；没有免费额度。'),
 S('Player Complete → 再次 Export & Complete','','第二次同一 Pack','再次报价同一单价；确认失败或余额不足时不发结果、不记用量。')
], '每次成功独立结算使用费，领取不会再次结算。','模型校验首次和第二次报价，集成再验钱包余额与作者收入。',['B03.06','B03.08','B05.04']),
J('B03.06','FREE_QUOTA_THEN_PAID：免费后按次付','C','作者 / Market Buyer',D+'；首次使用、然后用量达到每钱包阈值 1。',player,[
 S('','review','条款固定阈值','每钱包 1 次免费，超额 2.00，全局最多 2。'),
 S('Player Complete → Open in Soulidity','soul','首次免费实际生成 Soul','SOUL-00108 使用 Atlas Visor；Pack Fee 0；buyer usage=1。'),
 S('再次 Export & Complete','','达到免费阈值','模型验证同一钱包再次报价 2.00；桌面证据只覆盖第一次成功。')
], '额度不是 Pass 数；不同钱包在全局仍有额度时拥有各自免费次数。','验证真实第一次使用；剩余分支以模型隔离验证，第二次付款留待集成回放。',['B03.07','B03.08']),
J('B03.07','FREE_QUOTA_THEN_BLOCK：额度用完即停止','M','作者 / 同一钱包 Player',U+'；每钱包 1 次，cap=2。移动浏览器有发布设置回执，完成阻断来自模型。',player,[
 S('','freeReview','发布停止策略','不提供超额加价入口。'),
 S('Export & Complete → 达到免费限额','','同一钱包再试','拒绝带这个 Pack 的新 Complete；换可用 Style 或移除 Pack。')
], '旧 Pass 和既有成果保留；另一有权钱包仍受自己的额度及全局上限约束。','第一单 0；第二次被挡无付费、无新 Soul；钱包与全局两种门槛分别核对。',['B03.08','B06.03']),
J('B03.08','跨钱包总上限、同 Pack 多 Style 去重','M','两个有权钱包','同 Pack 可覆盖多个 Slot；或同一 Pack 的全局计数已满。',player,[
 S('','','多 Style 同时用于一个 Complete','按唯一 Pack ID 报价并计数一次；不同 Pack 各自计算。'),
 S('Player Complete → 另一钱包打开同 Pack 报价','','合计达到上限','新请求被拒；旧报价提交也要重新校验，既有 Pass 不受影响。')
], '全局上限跨钱包，先耗尽则覆盖单钱包剩余权益；无无限重试。','验证去重、同钱包额度、跨钱包全局 cap、不同 Pack 各自结算。',['B03.09','B06.04']),
J('B03.09','非法费率、额度或素材在提交前拦截','C','草稿作者','PAID/按次费、额度或 Slot/PNG 不合规。',studio+' → Access & completion',[
 S('','quota','Review 禁用','浏览器中 free quota 3 > cap 2，修复前不能创建签名请求。'),
 S('修正为 1 → Review Pack publication','review','按最新条款重新核对','缺名、缺图、无效价格、非法额度及 Slot 分支用模型验证。')
], '未创建请求、未扣费；恢复进入正常发布。','确认 invalid→valid；上限 100 demo USDC、每钱包 1–100、总量 0–1000 属 H5。',['B05.07','B03.10']),
J('B03.10','已发布 Pack 条款固定；新版另建','M','原作者 / 原持有人','已有 Pack ID、已交付权益和历史回执；作者想改价格、素材或兼容版本。',offer,[
 S('','release','确认发布详情','候选没有对已发布 Pack 的编辑价格、Slot、素材或版本动作。'),
 S('返回 Studio → New Pack draft → Review Pack publication','','另建发布','新 Pack ID；旧 Pass / Complete 引用继续指向旧版本，无静默迁移。')
], '新旧条款并存；暂停旧购买属于 B06.01，归档属于 B06.06。','原对象只允许改 offer 状态和 revision，旧回执、Pass 和源版本未被覆盖。',['B01.02','B06.01','B06.06']),
J('B03.11','余额不足：发布、领取与使用分段失败','M','作者 / 买家 / Player','准备钱包余额不足；先区分存储、发布、领取、Complete 当前步骤。',studio+' / 原 Request',[
 S('','','发起当前步骤 → 明确失败','当前段无扣款/交付；发布若已付存储，保留已成功的 0.04 回执。'),
 S('核对余额与报价 → Resume original request','','修复后续签当前段','金额或额度变更需回原入口评审；未知结果仍先查询原交易。')
], '未成功段不发 Pack/Pass/Soul 或用量，先前成功段不自动撤销。','用少于 0.04 的当前发布余额验证原游标；独立验证 7.50 领取、2.00 Complete 不足的回滚。',['B03.02','B05.04','B05.05']),
J('B03.12','已购 Pass，尚未使用 Pack Style','C','OC Owner',handoffFixture+' 买下已有 V1 Pack。','Pack 详情 → Review Pack purchase → Approve and continue',[
 S('','purchasedOnly','钱包取得 PASS-00103','领取 4.00 demo USDC。既有 Soul 装备未改、定义尚未附加。'),
 S('Open compatible Player → Start making → Export & Complete','unselected','未选 Pack 的 Complete 报价','没有 Pack completion fees 行，Pack 用量未开始计数。'),
 S('Continue editing','','返回 Player 编辑','只退出评审。主动选样后另行计价和提交。')
], '钱包资格可在原详情使用。并行打开 Soul，穿戴仍走附加与装备两个明确动作。','读取同一钱包 Pass、Soul 的当前 Gear 和附加列表，核对原账本无 Complete 消费。',['B03.02','B06.08','B01.03']),
J('B03.13','先有兼容 Soul，再为精确目标购买付费 Pack','C','Market Buyer → OC Owner',paidFixture+'。OC Owner 有两只 V1 和一只 V2。','商品详情 → Create a compatible Soul / Compatible Soul',[
 S('','paidPlayer','Player 可看样式，再 Complete','按准确 V1 创建 Soul。该付费 Pack 从衣柜另购，Complete 无付费 Pack 行。'),
 S('从新 Soul 的衣柜回商品 → 选择目标 → Review Pack purchase','paidPurchase','购买评审列 Soul ID 和 Pack release','原持有人将为 SOUL-DEMO-TINY 支付 6.00。'),
 S('Cancel review','cancelledPurchase','取消后可恢复同一请求','刷新后恢复 REQ-00110。取消阶段未扣款、未发 Pass。签后结果未知时先用原钱包查询，得到唯一 PASS-00111。'),
 S('Resume original request → 查询原请求 → 选择同钱包第二只 V1 Soul','otherSoul','另一只 Soul 仍有自己的购买资格','第一只已购可开衣柜，第二只仍须按自己 ID 买。V2 不出现在目标中。'),
 S('打开带 V2 Soul 的商品地址','wrongRelease','不兼容说明与目标重选','该 Pack 绑定 V1。商品说明需选择准确 Maker 版本，购买动作保持关闭。')
], '新 Pass 绑定最先选择的 Soul。购买记录属准备钱包。','无 Soul、换钱包、错版、两只兼容 Soul 与未知结果逐项复核。',['B02.06','B06.09']),
J('B05.01','发布版：外部 Pack 等待 Maker 准入','L','外部作者 → 06 Maker owner → 04 买家','独立旧版浏览器库；发布两段成功，仍无销售资格。','旧版 Animacraft Pack 发布回执 → Open Pack release',[
 S('','legacy','Awaiting Maker admission','外部作者没有审批按钮；未持有的买家没有购买入口。'),
 S('切换 Maker Creator → Review Pack admission','admission','06 的审批评审','必须能读回准确 Pack 与 V1；当前回放止于评审，不替 06 签。')
], '等待与拒绝不是同一状态；本旧 H5 没有拒绝 / 撤销 UI。','确认仅 Maker owner 看得到此入口，另由 06 验审批成功与权限负例。',['B05.08','B05.09','B02.01']),
J('B05.02','取消评审后恢复原请求','C','OC Owner','发布评审创建了 Request，尚未签首段。','Review Pack publication → Publish Pack → Request',[
 S('','review','原发布评审','保存精确价格、兼容性、图层。'),
 S('Publish Pack → Cancel review','cancel','Review cancelled','余额与 Pack 均不变；刷新保留请求。'),
 S('Resume original request','','回到原请求的当前步骤','恢复后才可批准首段。首段已确认后的拒签分支见 B05.03。')
], '继续原 REQ-00101；若要改草稿，先读回并离开原请求，再评审新草稿。','刷新恢复且没有第二条发布请求。',['B05.03','B05.04','B05.05']),
J('B05.03','钱包拒签后保留前序回执','C','OC Owner','第一段确认；第二段尚未授权。','原 Request → Simulated wallet response',[
 S('','declined','Signature declined','本段没有付款或交付；保留首段回执。'),
 S('Resume original request','','恢复第二段','继续同一请求；不得重复首段收费。')
], '回到当前步骤；换钱包不允许续签。','游标=1、已完成段回执=1、本次余额不变。',['B05.04','B05.05','B05.06']),
J('B05.04','确认失败后恢复当前步骤','C','OC Owner','第一段确认，模拟第二段返回失败。','原 Request → Simulated wallet response',[
 S('','failed','Confirmed failure','本段未交付、未扣费；已完成段仍存在。'),
 S('Resume original request','','按当前步骤重新确认','恢复前检查失败原因与原 Request；报价变化时回原页面刷新。')
], '不会因失败自动补发 Pack 或退款已成功段。','单段无副作用、首段回执保留、原钱包可恢复。',['B05.05','B06.04']),
J('B05.05','结果未知：查询原交易，再读回同一对象','C','OC Owner','末段已发出但结果未知；保持原钱包与 Request ID。','原 Request → Result unknown',[
 S('','unknown','Result unknown','保留上下文；先查询这笔，不另建发布。'),
 S('刷新 → Query original transaction','receipt','Publish Expansion Pack · Success','原 REQ-00101 只生成一次 PACK-00102；两个回执。')
], '回读成功才交付给买家；如果链/索引未同步，按 B05.10 处理。','刷新、查原交易、只有一个 Pack，无重复收费。',['B05.06','B05.10','B02.01']),
J('B05.06','未知请求打开在错误钱包','C','Maker Creator → 原 OC Owner','拿到原 Request 地址，当前钱包不是准备者。','原 Request 地址',[
 S('','wrong','Saved request','隐藏原 Pack 名称、批准和查询入口。'),
 S('切回 OC Owner → 刷新','unknown','原状态可查询','改回精确准备钱包后才可恢复，不用相同地址的其他角色替代。'),
 S('Query original transaction','receipt','核对原交易与 Pack','同一请求只结算一次。')
], '权限和结果分开，错误钱包不触发付款或状态写入。','跨钱包页面不泄露原草稿名称；切回仍是原 ID。',['B02.03','B05.05']),
J('B05.07','双标签草稿过期：重新评审','C','同一作者两个标签','A 打开 Review，B 修改同钱包同版本草稿。',studio+' → Review Pack publication',[
 S('','stale','旧 Review 保持旧摘要，Publish 禁用','不会以新内容使用旧摘要；请求数仍为 0。'),
 S('Close → 回到最新草稿 → Review Pack publication','review','核对新摘要','再次评审才能提交。')
], '未收费、未生成 Pack；兼容版本与政策按最新草稿读回。','双标签真实复现并断言未创建请求。',['B03.09','B05.02']),
J('B05.08','候选迁移：旧审批请求退役','M','迁移前准备旧审批的 06 / 旧作者','旧本地状态有 Awaiting Pack 或未结算审批请求。','打开新版 H5 → 原 Pack / 旧 Request 地址',[
 S('','legacy','旧状态输入','该图属于发布版，仅用作迁移前参照。'),
 S('在候选读回原 Pack ID 和旧 Request','','Published；旧审批请求 archived','模型升级保留 ID、权益、费用，旧流程不再可签；归档对象是请求。')
], '用同一个 Pack 的买家入口；新作者不要补跑旧准入。','候选单测验证迁移与旧装备，交接补真实旧库到冻结候选的跨版验收。',['B02.01','B05.09','B06.06']),
J('B05.09','原 Runtime 准入拒绝 / 撤销门槛','N','06 当前 Root Admin；作者只读','精确 Registry / Pack / 当前 CAS；作者没有 Admin 权限。',native+' → Registry / Release',[
 S('','','缺准入或撤销后停止新动作','无有效 admission 不可领取、选样或新证明；撤销不改 Pack 本体或既有 Pass。'),
 S('查看当前 Registry / 原回执','','修复准入按所部署版本','所读 v8 永久保留语义 ID；撤销后不能用同 ID 重准入。没有作者“驳回申诉”实现可点。')
], '权限交 06；记录明确的拒绝原因、旧回执与是否需要新语义 release，禁止候选与 Runtime 混用。','需部署 ABI / 管理钱包与撤销前后链上读回；不把设计态写成链上结果。',['B05.01','B06.05','B06.06']),
J('B05.10','签名成功但尚未读到发布或索引','S','准备者 / 04 接收者','已有原交易或回执，精确 Pack / 索引尚不可见。','原 Request → 回执 → 精确 Pack 详情',[
 S('','receipt','H5 有回执出口；本地模拟读回即时','原版产品需要分别核对交易成功、对象及买家入口。'),
 S('保留原交易 → 查询 / 重开精确发布地址','','等对象与索引同步','不能重发或把可买写成已验收；若最终失败，回到确认失败分支。')
], '只有对象、版本、可达目标钱包和原交易一致时标为可交接。','需要能注入确认成功而索引延迟的冻结环境；现有 H5 未覆盖。',['B05.05','B02.01']),
J('B05.11','Pack 准入撤销后清除旧选择和门禁','N','06 Maker Root Admin → 原 PackPass / Loadout holder','原 Runtime v8 同一 Root、Registry、Pack、Pass、已有选择及 Loadout revision。','原 Pack Registry → 撤销 → 原 Loadout',[
 S('','','撤销 Registry 记录','revocation 更新 Registry revision，保留原 Pass 与 Loadout 引用。先读取撤销前后的对象。'),
 S('查看原 Loadout','','区分保留和证明','现有选择引用可读。新选样与选择证明查准入。装备型定义校验独立，不能代替选择或 Complete 证明。'),
 S('清除原 Pack 选择','','原持有人按当前修订清除','clear_non_external_selection_v8 校验持有人与修订，对 Pack 选择无需 active admission。'),
 S('再次选同一 Pack Style','','同一 Pass 仍受已撤销准入门槛','合约门槛为已撤销。核对旧 Pass ID、清除后空槽和失败时修订。')
], '控制者撤销，新动作按当前状态验证。历史显示、重新渲染、证明和可卸下的产品入口仍需部署实跑。','C03 的 External Item 是独立资产，沿角色 17 的同 Item 证据复验。候选 H5 已退役旧审批，Native 本轮只读核对。',['B05.09','B06.05','B06.06']),
J('B06.01','当前作者暂停和恢复新购买','C','OC Owner（该 Pack creator）',D+'；新 offer 打开，掌握原控制钱包。',offer,[
 S('','release','当前 Pack 发布页','只有精确 creator 可见管理按钮。'),
 S('Pause new purchases','pause','评审暂停','仅关掉新的购买或领取，Pack 仍 Published；暂停、恢复各 0.02 demo USDC。'),
 S('Approve and continue → Open Pack release → 刷新 → 切到持有人','held','回读暂停','New claims paused；图示从同一 Pack 的持有人视角观察。'),
 S('Resume new purchases → Approve and continue','resume','同 ID 恢复新购买','offer revision 递增；旧报价不能恢复原价签名，重新报价。')
], '保持原 Pass 与已成功使用；候选不执行 Native PAUSED。','同一 PACK-00102、刷新、不同钱包、原旧报价和已有用量。',['B06.02','B06.03','B06.04','B06.05']),
J('B06.02','母版主人或持有人不能管理别人的 Pack','C','Maker Creator / 买家','外部 Pack creator 为 OC Owner；母版是 Maker Creator。',offer,[
 S('','parent','母版主人仍是买家视角','允许按普通报价购买，无暂停、恢复、归档、转让入口。'),
 S('切换精确作者钱包','release','管理入口恢复','对应外部 Pack 的 creator 权限；不取决于母版所有者。')
], '无管理副作用；伪造的旧管理请求也须通过 actor 与 offerRev。','验证按钮、精确对象、creator 校验。',['B06.01','B07.01','B09.02']),
J('B06.03','暂停后，持有人与新买家的行为分流','C','Market Buyer / NFT Holder / 07 Soul 所有者',D+'；Buyer 有 PASS-00104，NFT Holder 未持有。',offer,[
 S('','held','持有人仍可进入兼容 Player','Access held；新领取关闭。NFT Holder 不可开新报价。'),
 S('Open compatible Player → Start making → Show Pack Styles → Atlas Visor → Export & Complete','completeQuote','实际选择该 Pack Style','进入 MAKER-TINY/v1/PACK-00102，不能拿另一版本或别钱包 Pass。'),
 S('Player Complete → Open in Soulidity','soul','成果回读：SOUL-00108','实际使用 Pack Gear，0 Pack Fee、buyer usage=1，刷新仍可打开。'),
 S('作者恢复销售 → 买家打开原 Pack → Open Wardrobe → Unequip Gear → Atlas Visor → Review equipment request','wardrobe','07 同一 Soul 的 Wardrobe','恢复销售后在 07 回读：Complete 已附加精确 Pack；卸下再装回，刷新 revision 3，Complete 用量仍为 1。')
], '04 负责购买/Complete；07 接收同一 Soul 与 Pack，额外从既有未附加 Soul 验 Attach、以及挂牌／转手限制。','已证同 Pack 的 Pass、Complete、同 Soul 卸下再装备；07 的独立 Attach 和 B08 的后续资格待冻结版联验。',['B06.04','B06.05','B09.03']),
J('B06.04','暂停或恢复使旧报价过期','C','NFT Holder 准备者 / OC Owner','旧买家报价尚未确认付款；作者改变 offer revision。',offer+' → View prior Pack quote',[
 S('','quote','旧报价无批准入口','暂停期间无新报价；显示无已确认付款。'),
 S('作者恢复 → 原买家 Review updated quote','resume','归档旧 Request，返回新报价入口','REQ-00105 archived；没有向 NFT Holder 交付 Pass。')
], '买家需重新评审；不复用旧请求，也不删除 Pack。','对比旧 Request ID、余额/权益和原 Pass；复核 revision。',['B05.04','B06.01']),
J('B06.05','原 Runtime PAUSED 与候选 offer pause 区分','N','当前 PackAdminCap / 持有人 / 06 Registry 管理员','原 v8：已准入、ACTIVE、精确 Pack / Cap / owner epoch；区分持有原 Pass 与新资格。',native+' → Pack lifecycle',[
 S('','','Pause Pack release','ACTIVE → PAUSED。新发放、新选样、新证明均需 ACTIVE 和有效准入；已发行 Pass 不消失。'),
 S('Resume Pack release → 查询 Registry 与 Pack','','恢复原发布','PAUSED → ACTIVE 仍需有效准入。若撤销，按 B05.09；终态不能恢复。')
], '既有成果和回执仍可核对；旧预览能否重新解密、重新渲染或证明须按实际入口复测。','同一链上 Pack、当前准入、持有人新操作负例与恢复后正例。',['B06.01','B06.06','B05.09']),
J('B06.06','归档原 Pack：终态与已有成果','N','当前 PackAdminCap；04 / 07 / 18 回读','原 v8 目标为 ACTIVE 或 PAUSED，已有 Pass / Soul / Loadout / receipt。',native+' → Archive Pack release',[
 S('','','确认 Archive 的影响','归档是终态；新领取、新选样、新证明停止。历史引用不等于可重发或重证。'),
 S('Archive Pack release（待签）→ 只读回执','','验收读回：ARCHIVED','回读链上同一 Pack；无 Resume。未提供部署及安全测试 Cap，按钮为原型路径。')
], '原 Cap 仍可按许可移交；历史领取、持有、作品与交易可按原 ID 回读，不承诺新使用。','验证失败 / 刷新 / 权限，见 B07 与 04/07/18；候选未提供 Pack archive。',['B06.07','B07.01','B09.03']),
J('B06.07','归档后未提取金库与历史收入分开','N','当前 Cap 控制者；18 收据 / 收益','原 v8 同一 Pack Treasury，区分未提余额、已提历史与费用来源。',native+' → Treasury',[
 S('','','回读原 Treasury 对象和余额','归档不把余额移到另一个 Pack；读取当前 owner/Cap 及匹配 Treasury。'),
 S('查已提历史 → 核对当前提款权限','','不执行演示提款','原 v8 当前精确控制者可走提款；历史已提资金、已发生付款与回执不移动。')
], '18 分开显示历史资金和当前对象可提款范围；H5 收益不替代链上 Treasury。','需链上 Treasury ID、交易前后币种余额、错误 Cap 和原回执。',['B07.01','B09.03']),
J('B06.08','付费 Pack 已装，出售 Soul 后重新取得使用资格','C','OC Owner → Market Buyer → 原 OC Owner',handoffFixture,'My Souls → Owned → 同 Soul 的 Sell',[
 S('','sellerEquipped','出售前已装同一 Pack','卖家自持 PASS-00103。原 V1 Soul 已附加并实际穿上 Pack。'),
 S('Sell','listQuote','核对将移除 Gear，再确认挂牌','Cancel review 保留原装。续签挂牌 0.02，清除槽选择，原附加直到交割才清除。'),
 S('切换 Market Buyer → Market → View → Buy Soul','saleQuote','独立购买 Soul','买家确认 10.00。交易评审可再提前说明旧 Pack 附加与钱包 Pass 的去向。'),
 S('Prepare purchase request → Approve and continue → My Souls → Manage → Open Wardrobe','buyerGate','同 Soul 入买家钱包，Pack 显示 Access required','原封面、配方、版本及衣柜保留。持有期 0→1，旧附加清空。买家已有独立权益时可按当前版本重新附加。'),
 S('Open Pack offer → Review Pack purchase → Attach → 选 Gear → 保存','buyerEquipped','买家按本人 Pass 实际穿戴','另付 4.00 得 PASS-00109。附加与保存各 0.02。刷新为原 Soul 的 Gear 与修订 7。'),
 S('切回 OC Owner → Pack access','sellerPass','原 Pass 仍在卖家','卖家失去同一 Soul 的写入口，仍持 PASS-00103。出售所得和原创版税合计 9.55，Maker 得 0.20。')
], '08 把 Pack、版本、访问和费用交给 04 / 07 / 09 / 18。买家自主选择重新购买，Soul 成交和 Pack 访问是独立请求。','按出售前、挂牌后、交割后、再购与穿戴分别对照。两边 Pass、原 Soul、版本、权益、用量和余额逐项回读。',['B03.12','B01.03','B06.03','B09.03']),
J('B06.09','同一 Soul 交割保留付费 Pack 和穿戴','C','OC Owner → Market Buyer → OC Owner',paidFixture+'。卖方已用 PASS-00111 穿戴 Atlas Visor。','My Souls → Owned → Sell',[
 S('','paidListing','挂牌确认列已购 Pack 与当前穿戴','挂牌 0.02 demo USDC。Atlas Visor 保持在原 Gear 上。'),
 S('切换 Market Buyer → Market → 同一 Soul → Buy Soul','paidBuyerConfirm','买家核对同一 Pack 和标记','确认买入 10.00，交付清单仍标出当前穿戴。'),
 S('Prepare purchase request → 确认 → View asset → Open Wardrobe','paidReceived','买家直接看到同一穿戴和 Pass','原 SOUL-DEMO-TINY、V1 和 PASS-00111 保留。卖方可查旧回执，原衣柜要求切到当前主人。'),
 S('Unequip Gear → 选择 Atlas Visor → Review equipment request → 刷新','paidReapplied','买家用同一 Pass 重新穿戴','卸下和再装各 0.02 demo USDC。Gear 恢复 Atlas Visor，修订 6→8。只有原购买请求。')
], '新主人直接使用原 Soul 的付费 Pack。自己的另一只兼容 Soul 仍要单独购买。','同一 Pass、当前 Style、两个钱包、费用与旧回执逐项读回。',['B03.13','B06.08','B05.11']),
J('B07.01','原控制者移交 Pack 管理权','N','当前 PackAdminCap owner','原 v8 精确 release、AdminCap、owner/epoch；有效且不同的接收地址；允许 Active / Paused / Archived。',native+' → Pack controller',[
 S('','','检查当前控制范围','核对同一个 Pack，保留 Maker ID/版本、Slot/价格/政策；准备接收钱包。'),
 S('Review transfer','','复核接收地址和权限边界','转的是 Pack 控制与同一 Cap；不转母版、Pass、已完成结果或已提历史收入。'),
 S('Transfer control（待签）→ 查询原交易','','等待可核对的移交','原 Runtime 路径要求回读 Pack owner 和 Cap owner，epoch +1，ID 不变。无本轮链上成功截图。')
], '收到相同 Cap 的新钱包走 B09；原钱包失去管理能力；未提 Treasury 仍属同一 Pack。','链上执行需确切 deployment 与双方授权测试钱包；签后未知先查询原 tx digest。',['B07.02','B07.03','B09.01']),
J('B07.02','错误 Cap、自己、零地址或旧 epoch','N','旧/错误控制者、当前控制者','与相同 release 比对；试自转、零地址、错误 Cap、过期 epoch。',native+' → Transfer review',[
 S('','','拒绝提交 / 合约拒绝','目标地址与当前 owner 不同且非零；Cap 和 owner epoch 必须是当前的。'),
 S('刷新并读回 Pack / Cap','','分流恢复','未签可取消；拒签/明确失败保留原控制；未知先查原交易，切原钱包核验，不重复签。')
], '失败不改 owner、Cap、epoch、Pass、价格或 Treasury。','需要区分本地输入校验、合约拒绝和 RPC/索引未知；同一对象前后对照。',['B07.01','B09.02']),
J('B07.03','付费买卖 Pack 控制权的范围门槛','S','卖方 / 买方 / 18','J27 提到控制交易；当前 Native 源码仅核对到直接控制移交。',native+' → 控制范围说明',[
 S('','','付费挂牌尚无入口证据','未核对 Pack 专用 listing / escrow / 交割和分账；不复用 Collection Right、Item 或 Pack Pass 的购买按钮。'),
 S('打开直接移交评审','','已知边界','可评审 B07.01 范围；若要付费交易，先明确交易对象、收款与原子结算。')
], '暂无 Pack 售价、资金与控制权原子交换的可执行证据。','需要真实 Pack market ABI、报价、买方扣款、卖方到账及失败退款证据。',['B07.01','B09.01']),
J('B09.01','接收者打开原 Pack 并回读控制权','N','接收地址的钱包','B07 同一个 Pack/Cap 与原交易 digest；读回 owner、epoch 后操作。',native+' → Pack release / Cap',[
 S('','','接收者回读同一对象','须确认 Pack.owner 与 Cap 持有者同时变为接收地址，epoch 只增加一次。'),
 S('打开原 Pack release → 检查当前生命周期','','权限按原状态可用','Active 可暂停，Paused 可在准入有效时恢复，Archived 不可恢复；对应提款按当前 Cap。')
], '接手只授予 Pack 管理范围；不成为 Maker owner 或普通 PackPass 持有人。','核对双方钱包和同一 ID；若索引未更新，从原 tx effects 与对象所有权查起。',['B09.02','B09.03','B06.07']),
J('B09.02','移交后原控制者的入口与旧请求失效','N','原钱包、接收钱包和其他钱包','B07 完成且链已确认；保留旧控制请求。',native+' → 同一 Pack controller',[
 S('','','切回旧钱包检查权限','原钱包不可 Pause/Resume/Archive/Transfer/Withdraw；旧 Cap 或 epoch 签名失效。'),
 S('切换接收钱包 → 重新读回','','控制权与已购权限独立','原钱包如独立持有 Pass，仍可按 Pack 生命周期使用；无 Pass 不凭旧控制者身份继续用。')
], '权限依据当前链上对象，不依据历史作者或前端缓存。','新旧钱包分别验证按钮和强制交易失败，旧请求不能产生副作用。',['B07.02','B09.01','B09.03']),
J('B09.03','交接后 Pass、用量、成果和收入对照','N','新旧控制者 / 04 持有人 / 07 Soul Owner / 18','同 Pack、Pass、Maker V1、Soul、Loadout、原交易、Treasury；两个控制钱包。',native+' → 原 Pack / My Pack access / Treasury',[
 S('','','回读移交前后的对象','对照兼容性、条款、额度、Pass、历史证明和作品；控制移交不重写它们。'),
 S('用既有 Pass 从原入口继续 → 核对当前状态','','按实际生命周期验用','ACTIVE 且准入有效才可新选样/证明；归档时只验历史可回读。未提金库仍是同一对象，已提资金与回执留历史。')
], '04/07/18 复用原对象数据；移交、使用、提款是独立授权路径。','要求同一链上对象集在两控制钱包和原持有钱包分别读回，不能用另一个示例拼接。',['B06.03','B06.06','B06.07'])
]
