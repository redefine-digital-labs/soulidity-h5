# 16 · 权利状态与覆盖

管理基线 `0b3cfce9846f7b82834777f15490f33134bb15ab`。C02、C04、C07、C08、C10、C15 继续使用原编号。新增的 `Cxx.nn` 标识同一任务里可区分的情境，入口、按钮、付款、权限或恢复结果不同时才拆分。一个钱包能经过多个情境；已有 168 条情境不能用于推断覆盖已经完备。

[逐屏旅程](journeys.md) · [点阅原型](prototype/index.html) · [首轮证据](audit.md) · [11 月 17 日补验](follow-up-2026-11-17.md) · [集成与独立验收](handoff.md)

## 先确定哪一种判断正在发生

| 状态轴 | 进入判定 | 必须保留的差异 |
| --- | --- | --- |
| 主体与权限 | 匿名、普通钱包、受邀地址、付款钱包、当前 owner、前 owner；网络与登录状态 | 公开元数据、读取、下载、追加、定价、撤销、交易、查询证据各自判定。读取只需合法读路径；定价和撤销需要当前管理能力。 |
| 所有权 | 当前 Soul 根／持有期、他人 Soul、换手、控制权未核对或托管 | 资产所有权和读权限分别呈现。相同名字、可见封面或同一 Collection 不能代替根 ID。旧持有人或受托身份要验证真实控制。 |
| 对象生命周期 | 内容未创建、可用、隐藏、已删／清除、不可恢复、等索引或服务暂不可用 | 空内容、权限不足、文件不可用和交易未知分别给下一步。挂牌、撤单与真正换手分开。 |
| 资格与付费 | 公开、Owner、手动 Grant、付费、并存；无报价、有效报价、已撤、Kind 不支持 | 有效 Grant 或已有访问先读，不误触重复付费。付费是按 Kind、买家和代际记录的独立权益。 |
| 使用与锁定 | 只公开预览、可打开、可下载、无实际文件、拒绝、有限期、无定时到期、已到期、已撤销 | 同一个打开器只在明确允许时展示正文。到期、撤销和换手原因分开；历史收据和本地导出可分别保留。 |
| 来源与版本 | 原生、Maker 输出、导入、NFT 关联或兼容生产者；根、状态/内容 ID、Kind、Name、具体版本、链/包 | 来源标签不能扩大权限。版本筛选不得重排发布版本号；候选实际策略、存储与类型身份绑定需逐版核验。 |
| 交易与授权 | 首购、主动重购、明确续期、授予、撤价、撤 scope、撤 paid、资产转移 | 当前报价与原付款是不同记录。改报价不撤既有权利。原交易确认、金额、Kind 和收件钱包准确配对。 |
| 成功／失败／恢复 | 未签取消、钱包拒签、确认失败、签后未知、确认待索引、储存故障、重新打开 | 已签未知只查原引用，零额变更须可核。切错钱包不展示该钱包私有请求。已结算时不通过换钱包、刷新或重复打开制造新扣款。 |

判定顺序为 **核环境与根／版本 → 核可见策略和当前钱包 → 核现有读权及文件可用性 → 核当前报价／管理动作 → 核原请求状态**。同一时间拥有多个资格时，读取用一个真实有效路径即可；每个来源和历史回执仍需独立标记，撤掉一条后重新核剩余来源。

## 已分解的可达或待验情境

| 原编号 | 子情境与证据 | 实质差异与同屏归并 |
| --- | --- | --- |
| C02 | [公开文件 C02.01](prototype/index.html#C02.01) · [公有摘要／受保护入口 C02.02](prototype/index.html#C02.02) · [历史序号 C02.03](prototype/index.html#C02.03) · [公开与私有报价并存 C02.04](prototype/index.html#C02.04) | 匿名和已连接无额外授权共用公开清单；连接后的支付是另一动作。筛选只改可见集合，不改版本号。混合公开与受保护时，同屏要有各自的打开和核价入口。H5 匿名能下载公开示例；原站 public Seal 读取仍可能需钱包会话签名。 |
| C04 | [Character C04.01](prototype/index.html#C04.01) · [Memory C04.02](prototype/index.html#C04.02) · [Sprite C04.03](prototype/index.html#C04.03) · [错根／Kind C04.04](prototype/index.html#C04.04) · [错钱包／断连 C04.05](prototype/index.html#C04.05) · [错版本 C04.06](prototype/index.html#C04.06) · [期限／部分撤销 C04.07](prototype/index.html#C04.07) · [换手 C04.08](prototype/index.html#C04.08) · [新持有人单项授权 C04.09](prototype/index.html#C04.09) · [内容与 Pack 交割 C04.10](prototype/index.html#C04.10) | Grant、owner、付费能复用同内容打开器，读写权及账本来源保持可区分。Memory 展开、Character 下载与 Sprite 双文件是真正不同的结果。错根／Kind／版本用同受限骨架，返回目标不同；错钱包可以切回，过期和撤销只能检查新资格。错钱包的具体引导仅在本会话已知原身份时出现，公共直达只显示当前权限，不泄露其他钱包的权利或记录。 |
| C07 | [Character 付费 C07.01](prototype/index.html#C07.01) · [Memory 付费 C07.02](prototype/index.html#C07.02) · [取消／拒签 C07.03](prototype/index.html#C07.03) · [已签未知 C07.04](prototype/index.html#C07.04) · [确认失败 C07.05](prototype/index.html#C07.05) · [先获得 Grant C07.06](prototype/index.html#C07.06) · [错请求钱包 C07.07](prototype/index.html#C07.07) · [跨浏览器恢复 C07.08](prototype/index.html#C07.08) | 只改 Kind 时复用报价和签名表单，交付页按 Kind。取消报价无请求，取消审核及拒签有原 ID；未知必须查原签名，确认失败可按实际条件恢复。两种文本付费是 H5 模拟用例。 |
| C08 | [有效回访 C08.01](prototype/index.html#C08.01) · [撤价后有效 C08.02](prototype/index.html#C08.02) · [无定时到期 C08.03](prototype/index.html#C08.03) · [来源重叠与历史版本 C08.04](prototype/index.html#C08.04) · [索引／存储 C08.05](prototype/index.html#C08.05) | 有限与无定时到期使用同打开器，状态标签和续期资格不同。仍有合法来源可继续读，当前版本策略独立。已付款待读回与已获权但取件失败用同恢复卡骨架，CTA 分别是刷新访问或重试读取。 |
| C10 | [设置／调整 C10.01](prototype/index.html#C10.01) · [撤价 C10.02](prototype/index.html#C10.02) · [旧报价 C10.03](prototype/index.html#C10.03) · [资格／Kind／输入 C10.04](prototype/index.html#C10.04) · [scope 管理 C10.05](prototype/index.html#C10.05) · [撤 paid C10.06](prototype/index.html#C10.06) | 发布和更新共用一表单，撤价与撤读权分开签。数量/价格变化与同值新修订共用旧报价门禁；H5 同值重挂仍可成交。scope 分组原样标出，精确影响预览属于待核能力。 |
| C15 | [到期重购 C15.01](prototype/index.html#C15.01) · [无报价 C15.02](prototype/index.html#C15.02) · [显式续期 C15.03](prototype/index.html#C15.03) · [撤销／换手 C15.04](prototype/index.html#C15.04) · [本地导出 C15.05](prototype/index.html#C15.05) | 到期后共用原页骨架；当前报价决定可重审或退出。提前续期有现期叠加规则，H5 到期重购按新确认起算。撤销或换手不当作自然到期续期。 |

## 不可达、未证和规格差异

| 组合 | 当前判定和依据 |
| --- | --- |
| 旧钱包／旧根／过期权利 → 新取受保护正文 | 禁止。H5 已在错钱包、错 Soul、自然到期和已成交换手验证；候选读端要求根、类型、内容及版本绑定，另验真实新取明文。 |
| 付款记录 → 追加、改价、买入 Soul 或 Pack | 禁止。付款只给读取；H5 实走 Memory 无 Append，买家 Owned (0) 和 Pack (0)；15 独立验追加。 |
| 同一有效订单再签／把签后未知归档并开新单 | 普通回访直接读。H5 同一待结请求复用，签后未知必须先查；显式续期是当前 Kind 允许的新动作，须核原记录和费用。 |
| 内置 Character／Memory／Skills 在原站或拆包注册表中公开或付费 | 不可达。原站和拆包候选的注册表只给内置 `soul_doc`、`memory`、`skill` owner/grant 读模式。Sprite 和 Audio 的注册表允许四模式，具体 slot 仍须选择相应策略；H5 Character/Memory 付费不可当生产放行。 |
| Audio 在 05c0cea 从配置到购买及实际播放 | 当前 H5 不可完成。Access 可配置 Audio，但 Soul 详情没有 Audio 读取页；候选 Audio 支持仍需实际端到端证据。 |
| 同代际无定时到期的 paid entry → 续期 | 原站与拆包候选都拒绝。仍可按协议撤销，转移后按代际失效。 |
| 到期且无报价 → 自动扣款／凭旧收据读 | 不可达。H5 锁住正文；目前历史 CTA 的措辞需修正。 |
| 过期、撤销、换手 → 收回合法本地副本或自动退款 | 已合法复制的明文不可追溯撤回。原站撤销函数不退款，拆包撤销不执行支付退回；另行退款能力未获本轮证据。 |
| 目录含旧／私有版本 → 凭摘要或文件名打开 | 不可达。候选按当前版本策略和封装取件，删除／清除不读；H5 不具备真实 Seal 链路。 |
| NFT 关联、托管、兼容外部生产者的同类正文 | 可复用读取/门禁画面，实际链路待 12 和集成验根、包谱系、持有/控制和可见策略。无证据时保持当前入口的不可用说明。 |
| 只撤 Memory read，独立保留同 Kind 的追加 | 05c0cea 的 Memory 与 Append Memory 是独立 UI scope；Revoke Docs 实际批量撤掉四项。原站／拆包的 scope mask 与操作能力不能直接套用 H5 字符串。具体 per-operation 映射待 15 和集成确认；d10 仅画审核和影响。 |
| 无定时到期与零时长／零价 | H5 空或 0 小时显示 No expiry，价格至少 0.01。原站空 duration 表无定时到期，零值另有语义；拆包候选要求显式 duration 大于 0。零价禁售／停用方式按部署确认。 |
| 错网络、真实支付不足、Blob／Seal、索引延迟和真实版本撤权 | 设计和源码判断，未在本地模拟链上运行。独立候选使用真实 fixture 和真实钱包网络才可列通过。 |

## 11 月 17 日验收清单映射

下表按 Drive 清单行号登记证据。这里的 **清单 C07** 是出售后旧授权与旧入口，角色子编号 **C07.xx** 是付费读取及恢复。行名以 53 行本地构建数据 `drive-acceptance/data.json` 为依据，SHA-256 `afe964c56ff987f8107a3b68474326cbdee52e21d1da0280f19ca634559bea07`。状态由独立验收任务统一回填。 [Drive 清单](https://docs.google.com/spreadsheets/d/1ul4bwOFgcwEU5rnDq1Ayd5FIpKSHDsXXF3FWCCn-OHs/edit)

| 清单行 | 角色 16 对应情境和证据 | 独立验收接续 |
| --- | --- | --- |
| R08 · 内容授权边界 | C02.01–.04、C04.01–.09、C07.01–.02、C08.03–.04、C10.05–.06、C15.01–.05。核对公开、读、追加、付费、到期、撤销、换手及本地导出。 [首轮](audit.md) · [换手重授](follow-up-2026-11-17.md#c0409--成交后由新持有人重新授予同一读者) | 10、15 与 16 使用同一 Soul 和地址；实际验证读／写组合、当前持有期、Kind 与真实版本。 |
| J15 · 授权与付费读取 | C02.01 公开 Sprite 实际下载，C04.01–.03 读取获授权内容，C07.01–.02 付款后返回同一内容，C10.03 旧报价，C15.01–.03 到期或续用。 [逐屏](journeys.md) · [首轮证据](audit.md) | 新候选从入口走到真实文件或正文，重验公开／受保护并存。生产内置 Character 和 Memory 只按 owner／Grant 读，付费使用实际允许的 Kind。 |
| 清单 C07 · 出售后旧授权与旧入口 | C04.08–.09、C15.04–.05。390 px 补验前持有人、旧读者与新持有人，旧收据回到已锁定的 Character，重授只打开 Memory。 [补验](follow-up-2026-11-17.md) | 与 09、15、18 共用成交回执和同一 Soul ID。补独立协作者的旧追加入口及刷新读回，核对旧付款与新权限。 |
| 清单 C10 · 覆盖矩阵与不可达组合 | 本页状态轴、同屏归并与不可达理由，连到 C02/C04/C07/C08/C10/C15 子编号。 | 验收按变化的对象、权限、费用和使用结果逐项取证。 |
| U01、U03、U08 · 原版、入口、画面一致 | 原导航、Access、钱包、Saved requests 和原内容打开器。新增 C04.09、C07.08 使用 05c0cea 的原控件截图，能从角色目录进入。 [原型](prototype/index.html) · [补验](follow-up-2026-11-17.md) | 比对新冻结目录路由、原型按钮、实际操作和录屏标签。生产与模拟分别登记。 |
| U05 · 失败、未知与重复点击 | C07.03–.08。新增证据涵盖错口令、错钱包、取消导入、刷新原单、查原签名和重复导入已在本账本结算的请求。 [恢复结果](evidence/portable-recovery-05c0cea.json) | 在新候选重验有效／旧报价、未知、失败和恢复后的一笔付款。模拟账本去重与真实交易幂等分别验。 |
| U06 · 换钱包与缓存隔离 | C04.04–.05、C04.08–.09、C07.07–.08。恢复界面以原准备钱包判定，成交后前持有人刷新仍无读权和管理项。 [恢复结果](evidence/portable-recovery-05c0cea.json) · [交割结果](evidence/ownership-handover-05c0cea.json) | 01、15 与 16 核对断连、错钱包、错网络和无缓存状态；真实生产凭证单独测试。 |
| U07 · 手机和桌面 | 旧首轮有 1440、390、320，11 月 17 日新增 1440 导出、390 恢复与交割；新增原型 12 屏按三种宽度核对。 [首轮](audit.md) · [本次补验](follow-up-2026-11-17.md) | 在同一个新冻结版本复跑桌面/手机，补候选钱包弹窗和实际下载。 |
| R10、A04 · 冲突与回归 | C02.03–.04 版本号及入口，C10.03 同值重发，C15.02 历史收据按钮。保留现状证据及修复后的验证条件。 [交接](handoff.md) | 集成提供修复提交，验收按原用例回归并验证两种 Sprite 最终打开／下载。 |
| A01、A05 · 首轮与追溯 | 首轮 `deaf6ac` 含 35 个子情境，增量保留原 ID 并补 C04.09、C07.08。H5 构建散列、钱包、同一 Soul、回执和文件摘要见两份证据 JSON。 [补验](follow-up-2026-11-17.md) | 总控和验收登记本次增量提交，保持首轮来源版本。 |
| A02、A06 · 独立冻结复验与最终验收 | 新版 Pack 冻结包已做角色补验；独立验收依据同包证据另登记。受保护 Sprite 的真实付费及链上权限仍需对应环境。 | 验收与集成接续，现有记录保留历史状态。 |

清单 J07、J13、J14 分别由交易、内容维护与委托任务负责。16 提供同一 Soul 的成交后旧访问、公开预览、单项读权对照。清单 J02/J04、C01–C03 及 A03 的衣柜、装备和 Pack 验收由各行负责方提供，16 参与 C07 的内容侧交接。 [交接与接续方](handoff.md)

## 重启轮 · 同一 Soul 的内容读取和付费 Pack

- **R08、J15、清单 C07** 对应 C04.08–.10 与 C15.04。旧内容 Grant 和付费授权按持有期失效时，原始付款回执可查。买方凭当前持有者权限读到原文。若原读者不是新 owner，仍需具备新的读取资格。
- **R04、J06、J07、清单 C01** 作为角色 16 的交接证据，正式 Pack 结论由 04、07、08、09、18 复跑。新版付费 Pack 绑定目标 Soul 并在成交后供新持有人继续使用，原付款回执仍由付款钱包查阅。按同一 Soul 对照新旧冻结包，分别保留实测。 [交割对照](pack-content-handover-2026-11-17.md)
- **U03、U06、U08、A01–A05** 复查从原付款或成交回执回到当前权限。原卖家旧 Pack 回执仍指向需当前 owner 的衣柜，角色预检已留证，正式结论待集成和独立验收。 [接续条件](handoff.md)

## 规格定位

- `05c0cea:src/soulidity.jsx` 的 Character、Memory、Sprite 和 Access，`src/model.js` 的 `requestQuoteIssue`、`buyContent`、`canRead`、Soul 成交，以及 `src/main.jsx` 的回执、恢复和到期重新渲染。
- 原站基线 `0cfb60a29b2b378dd9fbf31970b324b2ef2e301e`，本机原手册的 `so05-grants.png`、`so06-open-character.png`、`so07-memory-expanded.png`。原站 `move/soulidity/sources/content_kind_registry.move`、`paid_access.move`，以及 `web/lib/soulidity/browser-content-access.ts` 和 `browser-content-open.ts` 规定 Kind、实际授权、Seal 会话与版本。网页 `paid-access-controls.tsx`、`soul-access-recovery.tsx` 提供报价和原单接续参考。
- 拆包候选 `release/sprint-01/contract-source/move/soulidity_content/sources/paid_access.move`（SHA-256 `25feb968f2362871835572dc56b515aed478616b284c4a9aaec7ade11a6807cb`）与同目录 `authorization.move`、`document.move`。Kind 注册表见 `soulidity_content_kinds/sources/content_kind_registry.move`。报价与 entry 校验含修订、费率和快照，续期基点为执行时钟与旧有限期的较大者。该源码目录未提供可用 Git HEAD，凭路径和文件指纹标识。
- 首发口径 `mainnet-v1-product-spec-20261017/SPEC.md` 的 V1-07 与 G4，要求真实版本读取、失效后不得新取明文、合法本地副本保留。 [角色管理基线](https://github.com/redefine-digital-labs/soulidity-h5/tree/0b3cfce9846f7b82834777f15490f33134bb15ab/docs/ecosystem-roles)
