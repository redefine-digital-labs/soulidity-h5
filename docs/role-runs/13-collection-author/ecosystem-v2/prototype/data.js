const screens = {
  info: ['1440-01-info','Collection Info','容量、底价、版税和 Right 策略'],
  folder: ['1440-02-import','Add Souls','原目录选择器和两张独立成员卡'],
  invalid: ['1440-03-invalid-directory','目录校验失败','上一批已清空，修复目录后重新选'],
  preview: ['1440-04-member-review','Ready to Launch','展开两卡核封面、Persona、Memory'],
  fee: ['1440-05-wallet-review','Pay Fee','当前阶段、金额、钱包和回复选项'],
  cancel: ['1440-06-cancelled','Review cancelled','同请求停留，可继续或在未发行时停止'],
  decline: ['1440-07-declined','Signature declined','无签名，保留草稿及已确认阶段'],
  partial: ['1440-08-partial-failure','Confirmed failure','一位已发行，一位待办，保留原 ID'],
  unknown: ['1440-09-unknown','Result unknown','保存原签名；查询决定下一步'],
  unknown320: ['320-unknown-request','320 · Result unknown','窄屏原签名与查询动作'],
  wrong: ['1440-10-wrong-wallet','Saved request · 钱包门禁','切回请求的准备钱包'],
  receipt: ['1440-11-batch-receipt','Create Collection · Success','已确认四阶段，回执直达两位成员'],
  rightQuote: ['1440-12-right-quote','Review purchase · Collection Right','对象、支付和收件范围'],
  rightHeld: ['1440-13-right-holder','Collection · Right 买家视角','Right holder 和 Creator 分开'],
  addDenied: ['1440-14-add-denied','Add Collection member · 门禁','买家直链也没有提交入口'],
  addInfo: ['1440-15-add-basic','Add member · Basic Info','目标系列固定，填写第三位独立资料'],
  addContent: ['1440-16-add-content','Add member · Living Content','分别提供角色和创始记忆'],
  addReview: ['1440-17-add-review','Add member · Ready to Mint','封面、资料、挂牌选择'],
  addReceipt: ['1440-18-add-receipt','Add Collection member · Success','同一 Collection 和新成员 Soul'],
  sell: ['1440-19-member-list-review','List Soul · 成员报价','审核成员自己的价格和分账'],
  buy: ['1440-20-member-buy-review','Buy Soul · 成员报价','收件标的是 Soul，系列版税单列'],
  owned: ['1440-21-member-owned','My Souls → Owned','卡外只有 Manage 与 Sell'],
  manage: ['1440-22-member-manage','Member Soul · Manage','读同一 ID、来源和持有人'],
  royalty: ['1440-23-royalty','View royalty activity','同一成员与系列 ID 作为来源'],
  full: ['1440-24-full-collection','Collection · 3 / 3','三个 Soul 可分别打开；已满无 Add member'],
  fullGate: ['1440-25-full-gate','满员直达门禁','通用拒绝文案；无提交'],
  emptyReview: ['1440-26-empty-review','Ready to Launch · Empty','0 位、永久绑定、无启动挂牌'],
  emptyReceipt: ['1440-27-empty-receipt','空系列回执','确认存储和系列发行两阶段'],
  bound: ['1440-28-empty-bound','Collection · Permanently bound','空系列详情、创建者可补员'],
  tradable: ['1440-29-empty-tradable','Collection · Tradable','空系列可由 Right 持有人另挂牌'],
  fail0: ['E01-storage-failed','存储阶段确认失败','0 个已确认阶段、无已发行对象'],
  fail1: ['E02-issue-failed-after-storage','存储后系列发行失败','存储已确认，系列和 Right 尚未产生'],
  restore: ['E03-portable-restore-review','Restore this demo session?','新浏览器恢复原请求与附件前的确认'],
  raceEntry: ['E04-partial-add-visible','部分发行的 Collection','现状仍显示 Add member，最后一席可能被占'],
  lowFloor: ['E05-add-launch-below-floor','Ready to Mint · 低于底价','现状允许选 1，系列底价为 4'],
  raceFail: ['E06-original-batch-blocked','原批次容量冲突','已满，最后一位仍未发，原批次不能停止'],
  layersIssue: ['E07-layered-issue-review','带衣柜发行审核','真实图层合成、永久提示和独立槽'],
  permanent: ['E08-permanent-review','Review uploaded wardrobe','原 Soul ID、保留封面、永久开通'],
  equipped: ['E09-current-equipment','Current equipped appearance','保存后的同一 Soul 有当前效果'],
  unload: ['E10-unload-list-review','挂牌前审核卸装','勾勒被清除的选择和保留资产范围'],
  locked: ['E11-listed-readonly','已挂牌 Wardrobe','只读，撤单才能再次修改'],
  received: ['E12-new-holder-wardrobe','买方读回同一 Wardrobe','原封面和永久能力保留'],
  former: ['E13-former-holder-denied','前持有人旧 Wardrobe 直链','提示换当前持有人'],
  disconnected: ['E14-disconnected','未连接钱包','连接前没有创建提交动作'],
  missing: ['E15-missing-info','名称或封面缺失','补齐后再进入 Add Souls'],
  over: ['E16-over-capacity','有效两行超容量','容量校验不同于文件缺项'],
  tradableReview: ['E17a-empty-tradable-review','Ready to Launch · Tradable','空系列仍可选启动挂牌'],
  emptyList: ['E17-empty-launch-listing','空系列启动挂牌','价格独立于成员和底价'],
  balance: ['E18-balance-guard','确认失败 · 余额不足','存储已付，系列尚未发行'],
  archived: ['E19-storage-only-archived','Request archived','停止的是请求，保留已确认存储回执'],
  delisted: ['E20-delisted-empty','已撤单 · 空槽','可重新选择，原装备不会自动装回'],
  issuedLayered: ['E21-layered-at-issue-use','同一新成员的 Wardrobe','发行时启用，直接用真实原层和槽'],
  surveyWardrobe: ['continuation-2026-11-17/1440-01-permanent-review','Review uploaded wardrobe','同一成员、原封面与永久能力'],
  surveyProduct: ['continuation-2026-11-17/1440-02-product-review','Review Item Product','准确 V1、Signal Part 和 Product 定义'],
  surveyIssue: ['continuation-2026-11-17/1440-03-recipient-review','Issue owned Item','实例接收者为 OC Owner'],
  surveyEquip: ['continuation-2026-11-17/1440-04-item-equipped','V1 Item 已穿戴','刷新后仍在同一成员槽'],
  surveyV2: ['continuation-2026-11-17/1440-05-maker-v2','Publish Maker · V2','同 Maker 有新发布版，成员仍绑定 V1'],
  surveyV2Pack: ['continuation-2026-11-17/1440-11b-v2-pack-no-target','V2 Pack 无旧成员入口','V1 成员不能用 V2 Pack'],
  surveyRevoked: ['continuation-2026-11-17/1440-09-revoked-equipped','Product 准入撤销 · 已装备','当前实例继续显示'],
  surveyUnequipped: ['continuation-2026-11-17/390-10-revoked-unequipped','卸下后不能再装','390 下仍读到真实拒绝原因与 Item ID'],
  surveyPack: ['continuation-2026-11-17/1440-11-pack-publication','Review Expansion Pack','精确父版、样式、购买费用和 Complete 规则'],
  surveyPaid: ['continuation-2026-11-17/1440-12-paid-access','Purchase Pack access','付费购买属于钱包的 Pass'],
  surveyUnattached: ['continuation-2026-11-17/1440-12b-purchased-unattached','Access held · 未附加','已付费后还需要选择是否附加'],
  surveyPackEquip: ['continuation-2026-11-17/1440-13-v1-pack-equipped','V1 Pack 已装备','附加和装备分别完成后读当前效果'],
  surveySell: ['continuation-2026-11-17/1440-14-seller-disclosure','List Soul · 已装备 Pack','核同 Soul、卸下范围和挂牌动作'],
  surveyBuy: ['continuation-2026-11-17/1440-15-buyer-disclosure','Buy Soul · 同一个成员','核成交对象与分账'],
  surveyBuyer: ['continuation-2026-11-17/390-17-buyer-actual-use','新持有人使用永久衣柜','原 V1 可换装，已实际保存'],
  surveyPass: ['continuation-2026-11-17/1440-18-seller-pass','卖家 Pack access','付费 Pass 仍由 OC Owner 持有'],
  dRace: ['D01-partial-capacity','待确认设计 · 优先续原批次','用原 Collection 画面保留该席并给原请求入口','design'],
  dFloor: ['D02-member-floor','待确认设计 · 启动挂牌底价','保留原审核面，在报价字段标明系列底价','design']
};

const flows = {
  'Q01.01': ['永久绑定的空系列','OC Owner 已连接，无系列草稿。先决定容量、底价、集合版税及 Right 类型。','2 次确认共 0.10 demo USDC，0/8，Right 绑定创建者，仍可补员。',[
    ['info','Continue → Add Souls，保留 Launch empty · add members later'],
    ['emptyReview','Review fees & continue'],
    ['fee','Approve and continue ×2：存储 0.04 → 系列/Right 0.06'],
    ['emptyReceipt','View Collection'],
    ['bound','Add member → 打开补员草稿','Q03.01']
  ]],
  'Q01.02': ['可交易的空系列','同一入口开启 Collection rights are tradable，保留空系列，不选启动挂牌。','0/8，可由 Right 持有人另发起挂牌；创建者另有 Add member。',[
    ['info','Continue → Add Souls，保留 Launch empty'],
    ['tradableReview','核对 0 位与 Tradable，启动挂牌保留未勾选'],
    ['fee','批准两阶段，共 0.10'],
    ['emptyReceipt','View Collection'],
    ['tradable','List Collection Right → 交角色 14；Add member → 原系列','Q03.01']
  ]],
  'Q01.03': ['可交易 Right 随发行挂牌','选 Tradable，预览时勾 List Collection Right at launch。','挂牌的是 Right，成员各自未挂牌；是否有成员和挂牌是两轴。空系列和批量启动挂牌均在演示跑过。',[
    ['info','Continue → Add Souls，选空或批量'],
    ['emptyList','勾 List Collection Right at launch → 核价格 → Review fees & continue'],
    ['fee','确认到 Issue Collection and right，回同一详情'],
    ['rightQuote','市场按 Collection ID 找 Right；这张报价来自 10 的批量主线','Q03.02']
  ]],
  'Q01.04': ['未连接和空白信息','公开打开 Create Collection，或进入后断开演示钱包。','无效钱包或缺基本信息都不会发请求、扣费或创建资产。',[
    ['disconnected','Switch demo wallet → 选 OC Owner'],
    ['missing','补名称和封面，核容量/版税字段 → Continue'],
    ['info','继续选空或真实目录','Q01.01']
  ]],
  'Q02.01': ['真实目录与分段发行','OC Owner，容量 ≥2。选完整 members 目录；CSV 行 i 对应编号目录 i。','每张卡各自可展开，回执可直达两个 Soul；费用 0.04 + 0.06 + 0.03 + 0.03。',[
    ['info','Continue → Add Souls'],
    ['folder','Choose member folder → Continue'],
    ['preview','展开两张卡 → Review fees & continue'],
    ['fee','逐阶段 Approve and continue'],
    ['receipt','View Collection 或点单个 Soul ID','Q04.01']
  ]],
  'Q02.02': ['更换目录失败','先导入好目录，再选缺 2/memory.md 的目录。','旧 Ready 卡清空，Continue 被校验拦截。重新选正确目录后两张卡才回归。',[
    ['folder','Choose member folder → 选缺项目录'],
    ['invalid','Continue → 停留；Choose member folder → 选正确目录'],
    ['folder','核对两卡才继续','Q02.01']
  ]],
  'Q02.03': ['容量不足或零行校验','容量 1 对两行或没有可用成员。','退回调容量或修文件；未建请求，未扣费。文件/容量分别判定。',[
    ['info','输入容量 1 → Continue'],
    ['folder','选两行 → Continue 受容量校验'],
    ['over','Load members that fit the Collection capacity → Back'],
    ['info','Back → 修容量，或返回合法目录','Q02.01']
  ]],
  'Q02.04': ['用户取消审核','原请求已建，尚未签当前阶段。','当阶段无扣款；已确认阶段在后续取消时仍保留。零阶段时可停请求。',[
    ['fee','Cancel review'],
    ['cancel','刷新或 Saved requests → 同 ID → Resume original request'],
    ['fee','继续该阶段；如需退出，从取消页 Stop retrying request','Q02.01']
  ]],
  'Q02.05': ['拒签','原请求当前阶段选择 Decline signature。','无此阶段回执；与 Cancel 区分结果原因，共用恢复路径。',[
    ['fee','Decline signature → Approve and continue'],
    ['decline','Resume original request'],
    ['fee','重新审核同阶段','Q02.01']
  ]],
  'Q02.06': ['存储未确认失败','对首个存储阶段模拟确认失败。','0/4，未收 0.04，无 Collection/Right 或成员。',[
    ['fee','Simulate confirmed failure'],
    ['fail0','Resume original request'],
    ['fee','仍从存储开始','Q02.01']
  ]],
  'Q02.07': ['存储确认后发行失败','先确认 0.04，再模拟系列阶段失败。','1/4，有存储回执，无新 Collection/Right。续发不重复存储。',[
    ['fee','Approve 存储 → Simulate confirmed failure'],
    ['fail1','Query original transaction → Resume original request'],
    ['fee','继续 Issue Collection and right','Q02.01']
  ]],
  'Q02.08': ['已发行成员后续办','系列与 Starfarer 已确认，Wayfinder 阶段确认失败。','余额 99.87；3/4，保留 Starfarer 的直达链接；只再收 Wayfinder 的 0.03。',[
    ['fee','前三阶段通过，第四阶段模拟失败'],
    ['partial','刷新 → Choose Creation Recovery 或 Saved requests → 原 ID'],
    ['partial','Query original transaction 后 Resume original request'],
    ['fee','只批准 Wayfinder，或测试签后未知','Q02.09']
  ]],
  'Q02.09': ['签后未知与回读','同请求的 Wayfinder 已签，持原签名 REQ-00101/4/2。','Retry same request 会提示先查。查询成功复用原签名，4/4、总扣 0.16。',[
    ['fee','Sign · result unknown → Approve and continue'],
    ['unknown','Query original transaction'],
    ['receipt','点成员 ID 或 View Collection','Q04.01']
  ]],
  'Q02.10': ['错钱包无法恢复','带同一未知请求切 Market Buyer。','Saved requests 不显示 OC Owner 的请求，直链无 Query；切回继续。',[
    ['unknown','切 Market Buyer，打开同一请求 ID'],
    ['wrong','Switch to the preparing demo wallet → OC Owner'],
    ['unknown320','Query original transaction','Q02.09']
  ]],
  'Q02.11': ['新浏览器恢复已签批次','原钱包导出加密备份并勾 Include demo ledger；新账本接同一准备钱包。','恢复同请求、同签名和附件；已确认成员保留，查询只完成剩余位。',[
    ['unknown','Encrypted backup and recovery → Include demo ledger → Download'],
    ['restore','新浏览器 Saved requests → 选择文件与口令 → Restore encrypted session'],
    ['unknown','Query original transaction'],
    ['receipt','View Collection，核两张封面可读','Q02.09']
  ]],
  'Q02.12': ['独立补员抢占待发行容量','容量 2，Starfarer 已发，Wayfinder 已签未回读。原作者从系列另发一位。','当前原请求卡住：查询发现已满，既不能完成，也不能停止。设计补图待集成。',[
    ['raceEntry','现状 Add member → 独立占用最后一席'],
    ['addReview','批准单独补员，再回原 REQ'],
    ['raceFail','Query original transaction → full；Stop retrying 也被拒'],
    ['dRace','拟定 Resume original batch → 只继续原签名','Q02.09/2']
  ]],
  'Q02.13': ['已付存储但余额不足，合法停止','独立账本用 99.95 买 Right，OC Owner 剩 0.05；开始空系列，确认存储 0.04。','剩 0.01 无法确认发行 0.06。停止后保留原 0.04 回执，无新 Collection。',[
    ['fee','Approve 存储 → 再批准系列发行'],
    ['balance','若余额足够可 Resume；本次点 Stop retrying request → Confirm stop retrying'],
    ['archived','核对原回执、无新对象；回创建入口处理后续需求','Q01.01']
  ]],
  'Q03.01': ['从空系列补一位封面成员','当前 Creator，系列仍有空位。成员的封面、角色、记忆和 creator royalty 单独填。','2 阶段共 0.10；新 Soul 进创建者钱包，原 Collection 成员数 +1。',[
    ['bound','Add member'],
    ['addInfo','Continue'],
    ['addContent','Continue'],
    ['addReview','Review fees & continue → 批准 0.04 和 0.06'],
    ['addReceipt','View member Soul 或 View Collection','Q04.01']
  ]],
  'Q03.02': ['卖掉 Right 后原作者仍补员','先用同一 Collection 完成 Right 交接，再切回 Creator；保留至少一席。','买方只接 Right，原作者仍能提交；成员新发给实际发行者。',[
    ['rightQuote','Prepare purchase request → Market Buyer 确认'],
    ['rightHeld','切 OC Owner → Add member'],
    ['addInfo','Continue → 独立 Living Content'],
    ['addContent','Continue → Review fees & continue'],
    ['addReview','批准存储和创建'],
    ['addReceipt','View Collection，核 Creator / Right holder / 新 Soul','Q03.04']
  ]],
  'Q03.03': ['Right 买家或单成员持有人尝试补员','钱包持 Right 或成员 Soul，但不是原 Creator。','无 Add member；直链也不能提交，资产可按各自的角色入口使用。',[
    ['rightHeld','直接访问 /so/create/member/<Collection ID>'],
    ['addDenied','Back to Collection 或切到合法 Creator'],
    ['rightHeld','保留独立 Right 所有权；成员持有人从 Manage 进入','Q04.01']
  ]],
  'Q03.04': ['创建者遇到系列满员','Creator，容量 3，第三位已确认。','详情无 Add member；手动直达无 Continue。通用提示未把容量单列。',[
    ['full','查看 Members 3/3；用直达路由验证禁写'],
    ['fullGate','Back to Collection → 仍可打开已发成员','Q04.01']
  ]],
  'Q03.05': ['成员发行时配置永久衣柜','Creator、有余量、真实同尺寸 PNG 与固定层/槽。','出厂带 Wardrobe，当前不提供随发行挂牌；先完成发行，再独立审核交易。',[
    ['addInfo','Continue'],
    ['addContent','Appearance mode → layers，上传对齐图层或使用原演示层'],
    ['layersIssue','Review fees & continue → 0.04/0.06'],
    ['addReceipt','View member Soul → Open Wardrobe'],
    ['issuedLayered','使用已配置的当前 Wardrobe；无须重复启用','Q04.03']
  ]],
  'Q03.06': ['创建成员时选低价挂牌','成员底价 4，封面模式，勾 List this Soul at launch 后填 1。','现状发行并以 1 挂牌；以后独立 Sell 才有最低价校验。修复需要 UI 与确认阶段双层校验。',[
    ['addReview','List this Soul at launch → 输入低于底价'],
    ['lowFloor','当前可批准，错误产生挂牌'],
    ['dFloor','拟定修价格或取消随发挂牌 → 重新审核','Q03.01']
  ]],
  'Q04.01': ['只持一位成员的买家与 Manage','NFT Holder 从独立 Soul 报价购买 Starfarer。以 My Souls → Owned 核对原 Soul。','仅交付该 Soul 和所属系列关系。无 Right、他人 Soul 或 Add member；卡外只留 Manage 与 Sell。',[
    ['buy','Prepare purchase request → 批准'],
    ['owned','Manage'],
    ['manage','Collection member → 同系列；使用进入 Soul 内','Q04.02']
  ]],
  'Q04.02': ['未挂牌成员永久启用并实际装备','当前成员持有人，封面 Soul 未挂牌，源 PNG 合法。','同 ID、封面和内容保留，付 0.10 启用，另付 0.02 确认装备。刷新仍是当前效果。',[
    ['manage','Set up wardrobe → 上传同尺寸 PNG、配置槽'],
    ['permanent','Create Soul equipment → 批准两阶段 → Open Wardrobe'],
    ['equipped','选 Teal Signal → Equip or replace → 刷新读回','Q04.03']
  ]],
  'Q04.03': ['取消挂牌、确认挂牌和撤单','当前持有，已启用且有当前装备。Owned 的 Sell 打开同一 Soul 的交易审核。','取消不卸；确认挂牌按审核卸，挂牌期间只读；撤单后可编辑但不会自动恢复原装备。',[
    ['owned','Sell'],
    ['unload','Cancel 保留；或 Continue to wallet review → 批准'],
    ['locked','返回 Owned → Manage listing → Delist → 批准'],
    ['delisted','回同一 Wardrobe，重新选择后才会装备','Q04.02']
  ]],
  'Q04.04': ['成员转手后由买家使用，旧持有人受限','已启用的成员处于有效挂牌，买家与卖家钱包独立。','同 Soul、永久衣柜和绑定源随本体；旧私有搭配、Wallet Pass、独立 Item 各按自身规则。',[
    ['unload','挂牌确认，旧持有人退出编辑'],
    ['buy','切买家 → Prepare purchase request → 批准'],
    ['received','Open Wardrobe，核同 ID；再用原钱包打开旧直链'],
    ['former','切现持有人 → 恢复同 Soul 的合法入口','Q04.01']
  ]],
  'Q04.05': ['成员交易和 Right 分成的交接','Right 已归 Market Buyer，成员 Starfarer 仍由 OC Owner 独立挂牌。','NFT Holder 得成员；Market Buyer 的分成行保留 Soul 与 Collection ID，角色 14 接对账。',[
    ['sell','Continue to wallet review → 批准挂牌'],
    ['buy','NFT Holder 确认 12'],
    ['owned','同一 Soul 落 NFT Holder 的 Owned'],
    ['royalty','Right 持有人 View royalty activity 核 0.60 与两个 ID']
  ]],
  'Q04.06': ['自上传成员启用后，接收并实装外部装备','OC Owner 持新发的 SOUL-00104。成员绑定上传源 V1，Market Buyer 发布一个兼容 External Product。','同一成员刷新仍显示已装实例；Product 控制和 Item 所有权分别核对。',[
    ['surveyWardrobe','Manage → Set up wardrobe，核永久提示 → Create Soul equipment，确认 0.10'],
    ['surveyProduct','Open Wardrobe → Publish wardrobe source，确认 0.10 → Item Studio，按 V1/Signal 发布 Product'],
    ['surveyIssue','OC Owner 审核原版准入后，Market Buyer Issue to OC Owner，确认 0.04'],
    ['surveyEquip','OC Owner 从 My Souls → Components → View，进同一成员 Wardrobe，Select Style → Equip component，刷新核 ID','Q04.07']
  ]],
  'Q04.07': ['新 Release 后的旧成员、已装与撤销退出','同一成员仍绑定 V1，V2 已发布，V1 外部实例仍在当前 Signal 槽。','历史准入版的已装结果保留。卸下后原实例回到可持有状态，不能重新放置。',[
    ['surveyV2','Maker workspace → Publish，确认 0.10，读回 V2；返回同成员仍是 V1'],
    ['surveyV2Pack','V2 Pack 对 V1 成员无对应 Wardrobe 按钮；回同成员评估 V1'],
    ['surveyRevoked','旧版 Maker Owner 在 Product 执行 Review revocation，刷新同成员查看已装'],
    ['surveyUnequipped','Unequip Signal，确认 0.02 后核槽和 Item；Select Style 已禁用','Q04.08']
  ]],
  'Q04.08': ['旧 V1 成员付费使用 Pack 后转手','Market Buyer 发布 Pack，OC Owner 持 V1 成员，NFT Holder 购买该成员。','Pass 留卖方，成交清本期附加。Soul、成员关系和永久 Wardrobe 随本体；买家在原 V1 保存新装备。',[
    ['surveyPack','原 Pack Studio → Review Pack publication；旧版由 Maker 控制者确认准入'],
    ['surveyPaid','从原成员进入 Open Pack offer → Review Pack purchase，付 4'],
    ['surveyUnattached','Open Wardrobe → Attach Pack definition，付 0.02，槽保持空'],
    ['surveyPackEquip','选 Pack Signal V1 → Equip selected，付 0.02，刷新'],
    ['surveySell','Owned → Sell；核卸装 → Continue to wallet review，成交前附加仍可读'],
    ['surveyBuy','切 NFT Holder → Buy Soul → Prepare purchase request，确认 12'],
    ['surveyBuyer','View asset → Open Wardrobe → Amber Signal → Equip selected，刷新同 ID'],
    ['surveyPass','切回 OC Owner → My Souls → Pack access；旧 Wardrobe 写入受限']
  ]]
};
