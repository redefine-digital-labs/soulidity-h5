# 新增验收子情境

进入条件包含当前操作者及目标。操作列按箭头串起验收画面，每一步沿用该功能的组件和动作词。关联旧屏用于核对布局和按钮，图中的结果只代表图上所标版本。新版截图、精确入口和实际结果由主责任务交付后挂接。

| 子编号 | 情境 | 主责 | 进入条件 | 操作与画面 | 验收结果与恢复 | 分类 | 旧屏参考 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| E05.01 | 挂牌已开启且允许公开试穿 | 01 | 访客打开带公开样式的已开启 Soul | 详情显示已开启 → 进公开试穿 → 选样 → 退出 | 试穿可逆，刷新读回挂牌原状态，资产、已装和修订均无变化 | 可达，需新版 | 01-visitor/listing 01-visitor/try-on |
| E05.02 | 尚未开启衣柜的挂牌 | 01 | 买家打开兼容且尚未开启的同一 ID | 挂牌详情 → 看原图与报价 → 买入，接 S10.01 | 买前无 Wardrobe 试穿入口 | 试穿不可达，报价可达 | 01-visitor/listing 01-visitor/quote |
| E05.03 | 已开启且素材或预览权限受限 | 01 | 非持有人打开已开启、公开素材不足或不可读的挂牌 | 挂牌详情 → 显示已开启和公开预览受限 → 买入，接 S10.02 | 无公开试穿，无私有层、当前私有搭配或管理入口 | 独立访问门禁 | 01-visitor/listing |
| S10.01 | 买入后首次配置衣柜 | 09＋07 | 买家完成仅含本体的订单，Soul 原先未开启且支持配置 | 原回执 → 同一 Soul → Set up wardrobe → 检查层/槽 → 确认或取消 → Open Wardrobe | 取消保留未开启，同一钱包从原阶段继续。开启后同 ID 永久保留，重新打开读回 | 可达，需新版 | 01-visitor/receipt 01-visitor/setup 01-visitor/equipped |
| S10.02 | 买入已开启衣柜的 Soul | 09＋07 | 新持有人接收 E05.01 或 E05.03 的同一 ID | 原回执 → 同一 Soul → Open Wardrobe → 读回版本、原图与装备状态 | 无首次开启按钮。公开预览权限独立，按新 owner 验可读资源及实际交割，旧钱包受保护动作关闭 | 同一买后入口，保留来源样例 | 18-soul-seller/delivery 09-resale/wardrobe |
| S10.03 | 买入后来源不支持配置 | 09＋07 | 新持有人收到不支持衣柜的源对象 | 原回执 → Manage → 能力说明 | 不能开启；保留原 ID、原图及其他受支持能力，显示原因 | 开启不可达 | 01-visitor/receipt |
| M03.01 | Soul 本体买卖 | 09＋18 | 同一有效订单，卖家和买家分别连接 | 卖家挂牌确认 → 买家从 Soul 报价 → 原回执 → 两边 Owned/Activity | 验同一 ID、到账和分账，按实列出留存的独立资产。Pack 购买、使用和卖家准备不作为本流程步骤 | 可达，需新版 | 18-soul-seller/listing 09-resale/fresh-quote 09-resale/delivery 09-resale/wallets |
| M06.01 | 已成交，Owned 尚未索引 | 09 | 交易成功及交付对象可证明，同钱包列表未出现 | 订单回执 → View asset / 按 ID 找 → 同钱包读持有，稍后重载列表 | 原收据只读；仅补发现。禁止重复支付。若原结果未确认走 G09.01 | 可达需候选或受控夹具 | 09-resale/delivery 09-resale/wallets |
| W01.01 | 未开启且配置能力可用 | 07 | 同钱包持有未开启、支持衣柜的 Soul | Manage → Set up wardrobe → 槽与画布 → Review → 原阶段回执 | 已开启后的下一入口同 W02；卸空也保持开启 | 可达，需新版 | 10-oc-grow/wardrobe 10-oc-grow/layers 10-oc-grow/enable |
| W01.02 | 来源不支持配置 | 07 | 同钱包持有当前谱系不支持衣柜的 Soul | Manage → 能力说明 | 不给设置或签名按钮。保留受支持操作 | 开启不可达，权限不同于 W01.01 | 10-oc-grow/wardrobe |
| I02.01 | Maker 已开放的自愿外部供给 | 05＋06＋07 | 外部作者选已发布 Maker Release 与允许槽，满足配置 | 从公开 Release → Product/PNG/槽校验 → 作者签发布 → 独立实例发行 → 收件钱包穿戴 | 用户已确认无人工审核者；Product ID 与 Item ID 分开，保留收件人、槽和版本 | 新 H5 规则，原协议差异待决 | 05-item-author/entry 05-item-author/artwork 05-item-author/publish 05-item-author/issue 05-item-author/receipt 07-wearer/inventory |
| I10.01 | Maker 未开放或来源槽不匹配 | 06＋05 | 同一外部作者，目标 Release 未开放或槽/尺寸无效 | 目标选择 → 显示精确失败原因 → 换目标或保留草稿 | 无待审、发行或扣费结果。分别保存关闭、错版、错误槽和素材的可区分反馈 | 发行不可达，按原因拆分 | 05-item-author/entry 05-item-author/artwork |
| I05.01 | Maker 更改兼容政策后的旧实例 | 06＋07 | 已发行，分别放置未装备、当前已装备、卸下待重装样例 | 查旧实例和当前精确规则 → 核对新发行、新装、已装、卸下和重装 | 逐谱系给证据。人工撤销画面保留为历史参考，当前兼容变更对旧装备的效果待规格确认 | 政策与已持权利待决 | 06-reviewer/revoke 06-reviewer/reinstall-blocked 07-wearer/revoked |
| P07.01 | 基础 Maker 游玩，不加购 DLC | 04 | 当前钱包通过对应 Maker Release 资格，没有目标 Pack | Player → Base 配方 → 导出或审阅 Complete | 目标 Pack 资格/使用费用为空。Maker 和协议费用按实际政策 | 可达，需新版 | 04-player/license 04-player/export |
| P07.02 | 可选加购 DLC | 04＋08 | 当前 Release 可用，目标 Pack 可售且同钱包未持 Pass | Player → Pack offer → 核价及原回执 → 回原 Release | 钱包获得精确 Pack Pass，配方保持未选，到账未索引先查原请求 | 可达，需新版 | 04-player/pack-locked 04-player/pack-buy 08-pack-author/offer |
| P08.01 | DLC 已买后主动选用 | 04 | 精确 Pass，版本和槽满足 | 回原 Release → 选 Pack Style → 配方 → 核价 → Complete / 移除选样 | 购买价和使用费分开；取消只改当前配方，原 Pass 保留。额度或错版有独立阻断 | 可达，需新版 | 04-player/pack-style 04-player/export 04-player/receipt |
| B02.01 | 外部 Pack 发布与 Maker 配置 | 08＋06 | 外部作者有公开父 Release，选中该版本已开放范围 | Pack Studio → 精确父版本与 Parts → 价格/使用费/额度 → 发布回执 → Player 读取 | 保留原 Pack Studio 和发布回执。把 8772 的直接发布实现与旧规格准入列开，正式谱系和旧待审迁移待确认 | 原型可核对，协议待决 | 08-pack-author/entry 08-pack-author/project 08-pack-author/terms 08-pack-author/publish 08-pack-author/pending |
| G06.01 | 冻结读回与目录完整性 | 验收＋集成 | 验收者持精确提交、包指纹、入口和角色交付 | 读回 5 个关键文件与包哈希 → 打开目录和每屏 → 看 H5 入口及 handoff → 留版本证据 | 缺画面、散列不一致、状态文案陈旧或路由断链都留缺口。冻结变化另记一轮 | 现有冻结可读，新候选待交付 | 01-visitor/market 11-oc-import/readback |
| G06.02 | 候选视觉和手机复验 | 验收＋集成 | 每屏有角色、目标、候选图和真实入口 | 逐屏和原组件对照 → 桌面 1440 / 手机 390 和 320 → 复核操作/弹窗/键盘/换角 | 主操作、返回、错误、下一站可见，图片标签真实；留截图、布局和控制台记录 | 待新候选，旧版仅有抽查 | 03-maker/parts 08-pack-author/artwork 18-soul-seller/manage |
| G06.03 | 正式版本只读对照 | 验收＋发布 | 精确站点版本、网络、对象、原摘要或控制权限证明 | 核对只读证据与影响清单 → 区分钱包实跑/只读/模拟 → 登记发布门禁 | 真钱包写入由发布任务凭授权执行，模拟数据和截图只作为 H5 证据 | 正式写入证据待发布任务 | |
| G08.01 | 取消应用审核 | 原业务主责＋验收 | 本阶段尚未请求钱包，前序可能已付费 | 审核 → Cancel review → Saved requests → Resume original request → 同一阶段 | 保留快照、原 actor 和前序成功阶段；当前无签名或扣费 | 可达 | 02-uploader/approval 18-soul-seller/sign |
| G08.02 | 钱包拒签且确定未广播 | 原业务主责＋验收 | 本阶段钱包明确返回拒绝，前序可能已完成 | 钱包 → Signature declined → 关页重开 → 原审核 | 同请求与费用快照可找回，无本阶段收据。签名回调缺失时走 G09.01 | 可达，与取消不同反馈 | 18-soul-seller/sign 16-content-reader/sign |
| G08.03 | 未广播且需重建陈旧报价 | 18＋09＋验收 | 旧审核未签，卖家改价、撤单或代际已变 | 回原审核 → 具体失效原因 → Review updated quote 或退出 | 无扣款。新报价展示新对象版本、费用和新确认；不允许签旧摘要 | 旧确认不可达 | 18-soul-seller/reprice 09-resale/fresh-quote |
| G09.01 | 已签后未知或 RPC 覆盖不足 | 原业务主责＋验收 | 原钱包持摘要，查询超时/无结果或日志范围不足 | Saved requests → Result unknown → Query original transaction → 仍待查 | 保留原引用和已完成阶段，不重签、不停用、不 rebase、不扣新费用 | 可达，终态未知 | 11-oc-import/resume 12-nft-join/recover 16-content-reader/recover |
| G09.02 | 查原摘要后确认成功 | 原业务主责＋验收 | 原交易效果已可证明，列表可仍延迟 | 查原摘要 → 原回执 → 从回执打开同一目标 → 刷新复查 | 只读回或补索引，原请求一条收据、一次扣款、同资产 ID；列表未到见 M06.01 | 可达 | 09-resale/delivery 11-oc-import/receipt 12-nft-join/receipt |
| G09.03 | 查到已确认失败 | 原业务主责＋验收 | 原失败效果可证明，前序阶段可能有效 | 查原摘要 → 失败原因及实际费用 → 修复 → 重审可执行阶段 | 当前阶段无成功交割，记录网络实收和已付存储；禁止重复计入 | 可达需候选终态夹具 | 11-oc-import/resume 13-collection-author/query |
| G09.04 | 覆盖有效期后证实未执行 | 原业务主责＋验收 | 可信历史或归档覆盖原有效期，能证明未执行 | 查原摘要及覆盖范围 → 原尝试安全退休 → 重报价 → 新签名 | 记录原/新尝试关联。仅超时、过期提示或单点 NOT_FOUND 时停在 G09.01 | 现有旧 H5 缺此生产证据 | 12-nft-join/recover |
| G09.05 | 同批次部分已发，当前成员未知 | 13＋验收 | Collection ID 已存在，至少一个成员已确认，下一成员已签未知 | 原请求 → 已发及剩余成员清单 → 查当前成员 → 仅继续剩余 | 已发成员保留精确 ID，无重复发放/收费；成功与失败按成员分开 | 可达，需批次证据 | 13-collection-author/resume 13-collection-author/query 13-collection-author/receipt |
| G10.01 | 同钱包冷重开 | 原业务主责＋验收 | 保存原请求后重开，同网络同钱包 | 打开 Saved requests → 查看同一快照和阶段 → 继续/查回执 | 路由、请求 ID、对象和确认阶段一致。浏览器本地持久与跨设备分别记录 | 可达 | 11-oc-import/resume 12-nft-join/recover |
| G10.02 | 切错钱包、断开或错网络 | 原业务主责＋验收 | 打开别人原请求的深链，或同钱包网络不符 | 进入请求 → 遮蔽数据、关闭签名和查询 → 切回正确上下文 | 换回后原状态未变，错误钱包无内容/写入能力；网络阻断需单独覆盖 | 错上下文写入不可达 | 09-resale/wallets 10-oc-grow/owner-gate |
| G10.03 | 同对象并发或快照已过时 | 04＋07＋10＋18＋验收 | 两标签或前后操作者改变价格、装备修订、搭配库或 owner epoch | 第二次确认 → 原提交尚未知时阻断，待查 → 确定终态后重新读回对象与权限 → 重审 | 旧操作无覆盖写入；仅支持的库变更可明确 rebase，所有权已变则关闭旧管理 | 过期提交不可达 | 18-soul-seller/reprice 10-oc-grow/refresh |
| G10.04 | 跨浏览器或设备导入恢复文件 | 原业务主责＋验收 | 有恢复包，目标浏览器无原本地记录 | 导入 → 核对原摘要、网络、钱包和阶段 → 选择同请求查询 | 区分导入有效、错钱包、损坏、版本不匹配。无凭证泄露，已完成阶段不重复 | 原手册有受控证据，需新候选 | 11-oc-import/resume 12-nft-join/recover 13-collection-author/resume |
