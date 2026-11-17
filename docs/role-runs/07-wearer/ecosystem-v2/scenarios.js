const old = '../round-3-screens/'
const r2 = '../round-2-replay/'
const prototype = '../round-3-prototypes/'
const upload = 'screens/uploaded-handoff/'
const version = 'screens/version-pack/'
const revoke = 'screens/revocation-compatible/'
const sale = 'screens/sale/'
const custody = 'pack-wardrobe/1440/'
const step = (title, instruction, image, next) => ({title, instruction, image, next})

window.wearerScenarios = [
  ['W08.02', '试穿、转入与实装', 'R05 · J04 · J05 · U04', '07 角色候选实测', 'OC Owner 持有五个准确实例，目标 SOUL-DEMO-TINY 绑定 TINY V1。', [
    step('钱包试穿', '从 Owned 的 Manage 打开同一 Soul 和 Gear。选 ITEM-00109 的 Try from wallet，画布显示预览，实例仍在钱包，应用不可用。', custody+'wallet-preview-without-transfer.jpg','Transfer into Wardrobe'),
    step('确认转入', '选 ITEM-00105 转入。审核列实例、Soul ID、0.02 demo USDC 与交付效果。取消原请求不改变任何归属，可恢复原请求。', custody+'transfer-confirmation.jpg','Approve and continue'),
    step('转入后先收纳', '确认后从 Wardrobe components 读取 Stored in Wardrobe。已有槽保持原样。', custody+'transferred-but-not-equipped.jpg','Select Style → Equip component'),
    step('穿戴后刷新', 'Gear 指向同一个 ITEM-00105。预览、实际转入和已生效穿戴各有独立读回。', custody+'confirmed-wear.jpg','去挂牌确认')
  ], 'W12.03'],
  ['W09.02', '收纳与取回钱包', 'R05 · J05 · U04', '07 角色候选实测', 'ITEM-00105 在 Gear 槽，ITEM-GEAR-C 在同一衣柜收纳。', [
    step('只脱下并收纳', 'Store in Wardrobe 清除穿戴槽。该实例仍归同一 Soul，继续列在 Wardrobe components 和交付清单。受限实例在确认前提示再装门槛。', custody+'confirm-removal-keeps-storage.jpg','查看取回钱包'),
    step('明确取回', '对未挂牌 Soul 的可取回实例点 Take back to wallet 并确认。同一 ITEM-GEAR-C 回到钱包，随后重新挂牌时从清单移除。永久绑定实例不提供取回动作。', custody+'returned-item-in-wallet.jpg','转入交割')
  ], 'W12.03'],
  ['W12.03', '挂牌及两钱包交割保留穿戴', 'R02 · R05 · J05 · J07 · C01 · C06', '07 角色候选实测到装备交付', 'OC Owner 挂牌 SOUL-DEMO-TINY，Market Buyer 核对同一份交付清单。', [
    step('第一次挂牌', '确认含已装 ITEM-00105、收纳 ITEM-BODY-B 和 ITEM-00107，以及待取回的 ITEM-GEAR-C。保持当前穿戴。', custody+'seller-original-delivery.jpg','Manage listing → Delist'),
    step('取回后重挂', '撤单后取回 ITEM-GEAR-C，重新挂牌。收纳和穿戴仍在清单，原钱包试穿实例 ITEM-00109 继续留在钱包。', custody+'seller-reviewed-delivery.jpg','切钱包 → Buy Soul'),
    step('买家核同一交付范围', '买家确认时看到相同的 Worn Component 与 Stored Component。对照对应 ID 后继续付款。冻结集成版还须列并交割付费 Pack。', custody+'buyer-same-delivery.jpg','买家 Owned → Manage'),
    step('同一 Soul 的当前穿戴', '成交后刷新，买家看到同一个 Gear 实例，同时可管理收纳。切回 OC Owner 只能维护仍在自己钱包的物件。', custody+'buyer-wears-inherited-instance.jpg','查看撤销后的行为')
  ], 'W11.03'],
  ['W11.03', '历史撤销装备保留，退出后禁再装', 'R07 · J05 · J07 · C03', '07 角色候选实测', '旧准入 Product 已撤销，ITEM-00105 历史合法穿戴，ITEM-00107 已转入收纳。', [
    step('买家接手后先读已装', '切 Market Buyer，刷新同一 Soul。同一 ITEM-00105 继续穿戴，收纳 ITEM-00107 可见但不可新装。', custody+'buyer-wears-inherited-instance.jpg','Store in Wardrobe'),
    step('确认卸下前的后果', '对当前已穿戴实例说明：撤销期间一旦离开槽位就无法再装。继续确认，实例仍在衣柜。', custody+'confirm-removal-keeps-storage.jpg','Confirm equipment change'),
    step('收纳与再装门禁', '刷新后两件撤销实例均无法选款。对可取回实例可另行退回买方钱包，原 Product 仍禁止新发行。', custody+'stored-revoked-reequip-blocked.jpg','返回情境')
  ]],
  ['W01.01', '自上传 Soul 永久开启衣柜', 'R03 · J02 · U04', '无审批候选实测', 'OC Owner 持有自上传 Soul。准备同画布的固定底层和 Signal 叠层。', [
    step('Owned → Manage', '打开原 Soul，进入 Set up wardrobe。填入固定底层与 Signal 叠层，设 Signal 为 Wardrobe Slot。', prototype+'01-soul-entry.png','Review wardrobe setup'),
    step('Review uploaded wardrobe', '核对原 Soul ID、可装备部位、费用及不可逆说明。可取消钱包审核并从原请求恢复。', upload+'01-permanent-wardrobe-review.jpg','Confirm setup'),
    step('同一 Soul 的衣柜', '审批后刷新，原封面、持有人和 Soul ID 保持。私有来源可发布精确 V1，再由另一钱包发行兼容实例。', upload+'02-private-source.jpg','查看发行到实装')
  ], 'W08.01'],
  ['W01.02', '未开启时的挂牌与错钱包', 'R02 · R03 · C06 · U06', '旧 H5 实测与设计复核', '持有未开启衣柜的挂牌 Soul，或以另一钱包打开原详情。', [
    step('挂牌练习', 'Wayfinder 可试穿 Amber，移除叠层后刷新回 Teal。槽为空且修订及请求无变化。', r2+'r2-replay-15-wayfinder-reload.jpg','看开启条件'),
    step('管理权限与开启条件', '持有人先撤单再回 Manage。若缺固定底层或至少一个有效槽，补齐素材后再审核。错钱包切回当前持有人。', null,'返回情境')
  ]],
  ['W02.01', '试穿、保存和刷新', 'J05 · U03 · U07', '旧 H5 实测', '未挂牌、衣柜已开启，Gear 有当前修订。', [
    step('试穿', '从 Gear 选样式。当前形象和 Unsaved preview 同时可见。可取消或刷新回当前。', prototype+'03-try-on.png','Review & apply look'),
    step('审核', '核对原装备、目标与 0.02 demo USDC 保存费后提交。', r2+'r2-replay-01-wallet-replacement-review.jpg','Approve and continue'),
    step('刷新读回', '成功后回衣柜并刷新。槽位、钱包标签和当前立绘从同一确认修订读回。', r2+'r2-replay-02-replaced-and-reloaded.jpg','返回情境')
  ]],
  ['W02.02', '取消、失败与已签未知', 'U05 · U06 · A04', '历史 H5 证据与设计复核', '原申请关联钱包、Soul、修订及报价。', [
    step('原请求审核', '取消或拒签后回原请求；确认失败先读失败结果，修正输入后才重试。', prototype+'04b-wallet-approval.png','查看已签未知'),
    step('查原请求', '已签未知先查询原请求，由原准备钱包恢复。切其他钱包时禁止查询写入或提交。跨页重试前读当前已确认状态。', old+'23-concurrent-unknown-lock.jpg','返回情境')
  ]],
  ['W03.01', '按准确版本选择 Maker Reference', 'R05 · R06 · J05', '准入语义见原规范，旧 H5 验证选择', '同一 Soul 的 Maker V1 允许 Gear 选款。Reference 是来源选择。', [
    step('Maker and attached Pack Styles', '选择 Maker 样式和来源允许的颜色。预览中可取消，确认后回读当前槽的 Maker style。', prototype+'03-try-on.png','读当前样式'),
    step('当前来源', '选样记录留在当前装配。H5 实测 Maker Style 不产生独立实例。颜色能力按来源样式字段给出，未提供时用 Original。', sale+'04-buyer-uses-v1.png','返回情境')
  ]],
  ['W04.01', '购买资格和附加是两步', 'R04 · J06 · C01 · U04', '旧 H5 实测', 'OC Owner 持有绑定 MAKER-TINY V1 的 Soul，尚无 Archive Pack Pass。', [
    step('购买资格', '从衣柜的 Find paid and free Packs 进准确版本的 Pack，核对 4.00 demo USDC。购买成功后先读 Pass。', sale+'07-seller-keeps-own-pass.png','Attach Pack definition'),
    step('附加到同一 Soul', '从准确 Pack 回原衣柜。附加收 0.02，附加后未选款时 Gear 仍为旧值。', old+'16-phone-pack-attached.jpg','查看样式')
  ], 'W05.01'],
  ['W04.02', '生命周期改变后的资格与使用', 'R04 · C08 · U06', '规则待核对', '分别准备无 Pass、已购未用、已应用的同版本对象。', [
    step('当前 Pack 状态', '复核停售/暂停/归档后的认领、已持资格、已附加和现用样式；用 08 的发行策略确定允许动作。', old+'15-desktop-pack-locked.jpg','查看恢复'),
    step('资格或入口受限', '在选样之前提示具体策略。保留合法历史读回与退出，归档/暂停的恢复资格和 Complete 费用随实际谱系核对。', null,'返回情境')
  ]],
  ['W05.01', '附加后选用 Pack Style', 'R04 · J06 · C01', '旧 H5 实测', '准确 Pass 已持有，Pack 已附加。', [
    step('Gear 试穿', '从 Maker and attached Pack Styles 看 Pack 标签、确认试穿或取消。保存前 Gear 仍为旧值。', old+'17-phone-pack-slot.jpg','Replace selected'),
    step('应用后读回', '刷新读到相同 Pack Gear。本次购买 4.00，附加 0.02，保存 0.02；Player Complete 配额未增加。', sale+'01-seller-pack-equipped.png','查看转手分支')
  ], 'W12.02'],
  ['W06.01', '替换或移除已用的 Pack 样式', 'R04 · J05 · C08', '旧 H5 历史证据与设计复核', '同一槽已有 Pack 样式。', [
    step('当前槽和附加状态', '查看 Gear 的来源和准确 Pack。退出选用时读回空槽或准确目标，另读附加状态及 Pass。', sale+'01-seller-pack-equipped.png','查看退出结果'),
    step('刷新与再用检查', '普通换款不改变 Pass。取消、替换与卸下采用正常装备请求；合法再选取决当前策略。整 Soul 出售另核对附加重置。', prototype+'09-empty.png','返回情境')
  ]],
  ['W07.01', 'Soul-bound 从造型移除', 'R05 · C10', '设计与规则，待原生夹具', '持有 Soul 及准确绑定组件，当前槽已选择该组件，权限允许退出。', [
    step('绑定组件详情', '显示绑定 Soul、Part、样式、版本与当前修订。详情动作是替换或移除样式。', null,'移除当前样式'),
    step('卸下后的归属', '槽位按当前规则归空或恢复包含的默认项，组件绑定仍在原 Soul。另一 Soul 与单独挂牌无有效入口。随整 Soul 交付须核实际清单。', null,'返回情境')
  ]],
  ['W08.01', '发行收件后实际穿戴', 'J02 · J04 · J16 · R05', '无审批候选实测', 'Market Buyer 发行，OC Owner 收到与已开启上传衣柜匹配的实例。', [
    step('Components → Item', '先切收件钱包，从同一个 Item ID 打开准确 Soul 的衣柜。', upload+'03-exact-uploaded-source-item.jpg','Select Style → Equip component'),
    step('穿戴结果', '刷新，原 Soul 的 Signal 只指向该实例，修订递增。持有与装备仍可从独立入口查看。', upload+'04-issued-item-equipped-after-reload.jpg','Unequip Signal'),
    step('退出并回 Owned', '刷新后原 ID 退回钱包，Signal 可选槽回空，并从原 Soul 的 Manage 继续用永久衣柜。', upload+'05-empty-slot-wardrobe-still-enabled.jpg','返回情境')
  ]],
  ['I09.01', '同名款式按实例 ID 选择', 'R05 · J05 · C10', '旧 H5 历史证据', '样式名称、外观可重复，实例 ID 和来源版可不同。', [
    step('库存与选择', '分开 Maker、Pack、钱包三类来源。钱包行读 Item ID、持有人、版本和占用。', old+'02-desktop-gear-wallet.jpg','核对审核里的 ID'),
    step('确认准确对象', '审核以准确实例替换，预览相同也不能合并 ID。不同 Maker 或版本按各自限制。', old+'04-review-identical-names.jpg','返回情境')
  ]],
  ['W09.01', '替换、退出与申请挂牌', 'R05 · J05 · J16', '旧 H5 实测', '当前占用原实例，收件钱包有目标实例。', [
    step('确认替换', '确认后新 Item 装备，旧 ID 回当前钱包。未确认的试穿不释放锁。', r2+'r2-replay-02-replaced-and-reloaded.jpg','Unequip Gear'),
    step('确认卸下', '同一实例回库存，Gear 为空。必选槽按谱系恢复包含的默认项。', r2+'r2-replay-03-unequipped-and-reloaded.jpg','查看挂牌'),
    step('Review unequip and list', '持有人可先卸再挂牌。旧 H5 也提供同单卸下并挂牌，确认页列准确 Soul、槽和实例。', r2+'r2-replay-07a-item-listing-quote.jpg','返回情境')
  ]],
  ['W10.01', '同 Item 被其他槽或 Soul 占用', 'J05 · C05 · U05', '旧 H5 实测', '已确认的实例装在 Gear 1，另有 Gear 2 或另一 Soul。', [
    step('第二格选款被拦截', 'Equipped in another slot。Select Style 禁用，未生成试穿或请求。第一格未保存试穿也不释放占用。', r2+'r2-replay-04-duplicate-blocked-at-selection.jpg','查看另一 Soul'),
    step('另一 Soul 同样拦截', 'Equipped on another Soul 时回原槽，先保存卸下，再回目标准备装配。', r2+'r2-replay-06-other-soul-blocked.jpg','查看移槽读回'),
    step('确认后只占一格', '保存卸下和装入共两次确认。刷新第一格为空，第二格唯一引用原 ID。Player 配方的同对象锁另做冻结复验。', r2+'r2-replay-05-duplicate-moved-after-release.jpg','返回情境')
  ]],
  ['W10.02', '独立 Item 已挂牌', 'J05 · J16', '旧 H5 实测', '持有人钱包仍有关联，但 Item 市场单有效。', [
    step('Listed 的钱包行', 'Item 处于 Listed，选款禁用。去同 Item 详情撤单。', r2+'r2-replay-07-listed-item.jpg','Delist'),
    step('撤单后重验', '原 ID 回 In wallet，Gear 空。刷新后重新核对版本及其他锁。', r2+'r2-replay-07b-item-delisted.jpg','返回情境')
  ]],
  ['W11.01', '撤销后保留、退出、禁止再装', 'R07 · C03 · J16', '旧 H5 实测', 'Maker Creator 撤销 MAKER-TINY V1 的同一 External Product，OC Owner 的 Item 正在使用。', [
    step('已装读回', '刷新保留已确认外观与实例，当前提示撤销。', revoke+'02-revoked-item-still-equipped.jpg','Unequip Gear'),
    step('退出后禁止新装', '同 ID 回钱包，Select Style 禁用。Use 与 trade 分开读。', revoke+'03-revoked-item-reequip-blocked.jpg','查看转手后的同版目标'),
    step('买方同版仍禁装', '买方支付后持有同 ID，打开其 V1 Gear。撤销原因仍在，且没有新增槽位引用。', revoke+'06-matching-buyer-cannot-reequip.jpg','返回情境')
  ]],
  ['W11.02', '旧撤销进入无审批候选', 'R07 · R10 · C03 · A04', '冲突待定', '旧 ledger 含 Revoked 的 Product、已发实例及历史请求，使用精确迁移样例。', [
    step('历史 Product 与实例', '旧 H5 选款门禁指向当前准入。05 的受控迁移看到新版重新开放操作入口。', revoke+'01-maker-revoked-product.jpg','查看待定决议'),
    step('等确定迁移政策', '集成明示哪些旧撤销继续约束实例，用相同 ledger 验证已装读回、卸下、新装、控权和交易。旧外观读回与新的输出证明分别验。', null,'返回情境')
  ]],
  ['W12.01', '挂牌中的衣柜只读', 'R02 · C06 · U02', '旧 H5 实测', 'Owned 行只有 Manage 与 Sell 或 Manage listing。', [
    step('Manage → Wardrobe', '挂牌时可看 Maker 试穿，钱包选款与应用禁用。挂牌前确认准确卸装清单。', r2+'r2-replay-09-listed-soul-blocked.jpg','Manage listing → Delist'),
    step('撤单后重新进入', 'Gear 仍为空，原封面与永久衣柜保留，恢复可操作。内容权限由 10 单独核验。', r2+'r2-replay-09a-soul-delisted.jpg','返回情境')
  ]],
  ['W12.02', '付费 Pack 已使用后卖 Soul', 'R02 · R04 · J06 · J07 · C01', '旧 H5 实测', 'OC Owner 已付费、附加并实际穿戴 Pack Gear。Market Buyer 目标为同一个 Soul。', [
    step('Owned → Sell', '确认原封面、V1、衣柜留在 Soul，挂单卸下 body 与 Pack Gear。旧版直到成交才清除旧附加。', sale+'02-gear-listed-in-quote.png','挂牌并由买家签收'),
    step('买家 Manage → Wardrobe', '同一个 Soul 刷新 Gear 为空，衣柜可用。Pack 显示 Access required，旧 Pass 仍在原卖家钱包。', sale+'03-buyer-pack-required.png','购买自己的 Pass'),
    step('买家实际用回 Pack 样式', '买家可先保存 V1 Maker 样式。另付 4.00 买新 Pass 后附加并保存 Pack Gear，刷新后仍使用。切回卖家复核旧 Pass 和管理限制。', sale+'05-buyer-uses-own-pack.png','返回情境')
  ]],
  ['W15.01', 'V2 发布后继续用旧 V1 Soul', 'R06 · C02 · J04', '无审批候选实测', '钱包同时持有 V1 Gear 与 V2 Body。旧 Starfarer 绑定 V1。', [
    step('V2 Body 的资格校验', 'Item 详情无原 Soul 的衣柜入口，V1 Body 行显示 Different Maker or release。', version+'02-v2-body-blocked-on-v1.jpg','选择 V1 Gear'),
    step('V1 实装及来源读回', '从 V1 Item 进入旧 Soul 并确认，刷新仍是 V1 及同一 Gear ID。', version+'03-v1-gear-equipped-after-v2-release.jpg','Browse Pack access'),
    step('V1/V2 Pack 选择', '同一旧 Soul 只列 V1。发布在 V2 的 Body Pack 详情没有旧 Soul 衣柜入口。', 'screens/version-pack/04-v1-wardrobe-excludes-v2-pack.jpg','购买、附加并保存 V1 样式'),
    step('V1 Pack 再用结果', '刷新后旧 Soul 仍绑定 V1。实际 Gear 改为 Pack Style，原 Item 退出槽位，Complete 配额未变。', 'screens/version-pack/05-v1-pack-applied-after-v2.jpg','返回情境')
  ]],
  ['W15.02', '固定部位、错误 Part 或缺准确准入', 'R06 · R10 · C02', '规则差异待合并', '先读目标 Maker ID、Release、Part、所持 Pass 及旧修订。', [
    step('兼容与固定层', '缺目标槽或版本时去兼容目标。H5 固定层不出换装槽。原 v8 FIXED 阻独立 External，Base 与已准入官方 Pack 仍按该版定义选择。', null,'读取匹配原因'),
    step('当前资格与恢复动作', '区分错钱包、错 Part、缺准确版本 access、满槽及排斥规则。重读准确目标后再报价。跨谱系默认项和证明另验。', null,'返回情境')
  ]]
]
