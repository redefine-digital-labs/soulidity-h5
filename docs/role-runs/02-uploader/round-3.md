# 02 · 上传者 · 第三轮独立实跑与目标原型

## 汇总

2026-11-09（莫斯科时间）。**Create、Import JSON、已有 Soul 后补三条正向链路都跑到了实装、刷新读回和卸空。原 Markdown Import 分支在 H5 受阻。** 最需要先处理的是样例覆盖已上传封面和姓名、Import 替换失败仍可继续使用旧文件，以及裁切对话框的键盘焦点。手机还出现长名称挤压按钮、试穿画面离开视口和当前进度项不可见。

- 审计版本 `h5-v1.4.0`，提交 `d92cd1b0267db7e8e4d000b69c21810f387918a8`。HTTP 实测 `app.js` SHA-256 为 `d38d0d0370ec5e7774ccb7a6d3564b070b3d8b0f85256e7e734894f263d3582e`。从角色工作树运行 `python3 -m http.server 8782 --bind 127.0.0.1 --directory outputs/round-2-v1.4.0/dist`。
- 桌面为 Chrome 156.0.8078.80 的 1440 × 960。手机用独立干净的同版本触摸视口 390 × 844，补测 320 × 740 的裁切、长样式名和衣柜。截图前缀 `d-` 为桌面、`m-` 为手机。主角色 **OC Owner**，权限分支切 **Market Buyer**。两次完整复跑均无页面异常、控制台错误、HTTP 错误或外部请求。
- 从真实入口取同样的路径，本地地址为 `127.0.0.1:8782`。本报告的 Soul / OC / 请求号来自独立模拟账本，截图中展示的审批也使用本地演示钱包。系统文件选择器取消、真实移动设备与生产交易留待对应环境验证。[私有 Create Soul](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/so/create/create) · [私有 Import Soul](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/so/create/import) · [私有 My Souls](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/so/mine)
- 沿用第一轮的实际 OC 封面、固定底图和 Teal / Amber PNG，另用生成的 32 × 32 有效 PNG、不可解码 PNG、1200 × 640 色块封面及 640 × 400 分层色块测边界。裁切取消、试穿取消、后补审核取消、已确认存储后的取消与恢复均实际执行。[素材和填写步骤](round-1.md#素材)

## 参照口径

下文的参照根目录为 `output/user-guide-confirmed-ui/`。**沿用**表示能追到原控件和行为，**合理改编**表示有设计依据且保留原操作目的，**偏离**表示可确认的结构、入口、格式或行为差异，**无可用参照**表示没有同场景的原组件或截图。按手册的 `kind` 区分原页面、原组件的受控补验、建议设计。J35 的原衣柜用受控钱包和状态；V03–V09 是衣柜建议方案。上传任意 PNG 为已有 Soul 配置新衣柜是 H5 扩展。[参照规范](../../../../../user-guide-confirmed-ui/SPEC.md) · [证据维护规则](../../../../../user-guide-confirmed-ui/SOURCE_MAINTENANCE.md) · [原页面与步骤索引](../../../../../user-guide-confirmed-ui/bilingual/new-steps.en.json) · [建议视觉步骤](../../../../../user-guide-confirmed-ui/bilingual/visual-steps.en.json) · [受控恢复步骤](../../../../../user-guide-confirmed-ui/releases/v3/recovery-steps.en.json)

## 逐屏实跑

除标明卖家或买家外，下列操作使用 OC Owner。Create、Import、后补配置均从正常入口执行。两条创建分支各用真实封面控件上传裁切后的文件，后补从仅封面且未挂牌的 Soul 开始。

| H5 路由与屏幕 | 操作与实际结果 | 参照和判断 | 桌面 / 手机证据 |
| --- | --- | --- | --- |
| `#/so/create/create` · Basic Info 与 Crop cover | 填名称与简介，打开 1200 × 640 封面，取消后无缩略图，Continue 提示缺封面。重开同一文件，Zoom 调至 1.25×，确认输出 1024 × 1024，刷新读回像素一致。最后换用项目封面。320 下两个裁切按钮均可见。Tab、Escape 与关闭后的焦点见 UP-304。 | J24–J24B · `screens/dc01-basic-top.png`、`dc02-cover-crop.png`、`dc03-basic-actions.png` · `baseline/so-exact/web/app/create/page.tsx`、`web/components/ui/cover-image-picker.tsx`。裁切沿用，已上传态与提示偏离。 | [桌面基础表单](round-3-screens/d-01-basic.jpg) · [390 基础表单](round-3-screens/m-01-basic.jpg) · [桌面裁切](round-3-screens/d-02-wide-crop.jpg) · [390 裁切](round-3-screens/m-02-wide-crop.jpg) · [320 裁切](round-3-screens/m-02b-320-wide-crop.jpg) |
| `#/so/create/create` · Living Content | 填 Character / Founding Memory。独立校准草稿中点 `Load sample content`，返回 Basic Info 时自定义长名和封面被替换，见 UP-301。 | J25–J25A · `screens/dc04-living-character-memory.png`、`dc05-living-skills-actions.png` · `baseline/so-exact/web/app/create/content/page.tsx`。原内容卡到通用表单属偏离，允许直接编辑文本是改编。 | [桌面内容](round-3-screens/d-03-living.jpg) · [390 内容](round-3-screens/m-03-living.jpg) · [覆盖后的桌面](round-3-screens/d-25-content-sample-overwrites-basic.jpg) · [覆盖后的 390](round-3-screens/m-25-content-sample-overwrites-basic.jpg) |
| `#/so/create/create` · Appearance & wardrobe | 选分层模式。缺底图时没有添加 Part 操作，Continue 给出配置提示。传 `oc-look-a.png` 后用 32 × 32 图层和损坏 PNG 触发两类错误，列表保留原数据。传入两款 800 × 800，重复文件同名新增第三条，移除后保留两款。 | 无同屏原参照。原 `web/components/ui/upload-zone.tsx` 可作上传交互参照。V01 是素材说明。 | [缺底图](round-3-screens/m-04a-missing-base.jpg) · [桌面错尺寸](round-3-screens/d-04-wrong-size.jpg) · [390 错尺寸](round-3-screens/m-04-wrong-size.jpg) · [重复](round-3-screens/m-04b-duplicate.jpg) |
| `#/so/create/create` · 槽策略、层顺序、草稿 | `Base artwork` 固定，`Trail signal` 为可选槽、容量 1、默认 Teal。刷新，Back 到 Basic Info，再 Continue，配置、封面和分层画布保持。独立 640 × 400 校准用两个相交透明层，画布按加入顺序叠加。 | 无上传者同屏原参照。已定的 Maker Parts 可参考 `baseline/ac-exact/maker-v8-creator-tracks.js`，但该实现面向 Maker。 | [桌面槽策略](round-3-screens/d-05-fixed-slot.jpg) · [390 槽策略](round-3-screens/m-05-fixed-slot.jpg) · [桌面像素校准](round-3-screens/d-26-ordered-composition.jpg) · [390 像素校准](round-3-screens/m-26-ordered-composition.jpg) |
| `#/so/create/create` → `#/request/REQ-00101` · 预览、审批、收据 | 预览区分原封面与分层画布。批准存储后仍无新 Soul，第二阶段提示发行同时永久开启衣柜。批准后回执显示 `SOUL-00102` / `OC-00102`，从 View Soul 的 Wardrobe 页签或收据可打开衣柜。 | J26–J27E · `screens/dc06-preview-top.png`、`dc10-gas-actions.png`、`dc12-result-actions.png` · `baseline/so-exact/web/app/create/{preview,gas,success}/page.tsx`。预览、两阶段和结果沿用原任务顺序，分层预览与模拟回执为合理改编。 | [桌面预览](round-3-screens/d-06-creation-preview.jpg) · [390 预览](round-3-screens/m-06-creation-preview.jpg) · [桌面审批](round-3-screens/d-07-a-issuance.jpg) · [390 审批](round-3-screens/m-07-a-issuance.jpg) · [桌面结果](round-3-screens/d-08-create-result.jpg) · [390 结果](round-3-screens/m-08-create-result.jpg) |
| `#/so/wardrobe/SOUL-00102` · 选槽、试穿、替换、卸空 | 点槽位按钮再点 Amber，出现未保存画布。取消试穿，账本与当前画布一致。再试穿并点 `Replace selected`，原地保存修订 2，刷新读回 Amber。点 `Unequip Trail signal`，刷新读回修订 3、`No equipment in this slot`，固定底图可见，卸下禁用。查收据命中本次卸下；原封面与裁切产物像素一致。 | J35/J35F · `screens/so30-wardrobe.png`、`w07-original-current-actions.png` · `baseline/so-exact/web/components/souls/native-wardrobe.tsx`（原组件受控）。V03/V05 · `screens/v01-current-en.png`、`v03-compare-en.png`（建议）。槽位板属合理改编，比较构图偏离 V05。 | [桌面试穿](round-3-screens/d-09-a-try-on.jpg) · [390 试穿](round-3-screens/m-09-a-try-on.jpg) · [桌面刷新读回 Amber](round-3-screens/d-10-a-replaced.jpg) · [390 刷新读回 Amber](round-3-screens/m-10-a-replaced.jpg) · [320 衣柜](round-3-screens/m-10b-320-wardrobe.jpg) · [桌面空槽](round-3-screens/d-11-a-empty.jpg) · [390 空槽](round-3-screens/m-11-a-empty.jpg) |
| `#/so/soul/SOUL-00107/wardrobe` · 已有 Soul、挂牌分支 | 仅封面发行后从 My Souls → Manage → Wardrobe 进入，未挂牌持有人能开始配置。额外用同规格 1440px 会话挂牌为 7 demo USDC，卖家看到 `Use Delist above to enable setup`；切 Market Buyer 看到购买入口。切回卖家撤单后，回同一 ID 可上传并完成开启。 | 已有资产详情可对照 `screens/dc14-detail-tabs.png`。挂牌与未挂牌的分层设置没有原产品同屏参照。 | [桌面仅封面](round-3-screens/d-12-b-cover-only.jpg) · [390 仅封面](round-3-screens/m-12-b-cover-only.jpg) · [桌面挂牌卖家](round-3-screens/d-27-listed-owner.jpg) · [桌面挂牌买家](round-3-screens/d-27b-listed-buyer.jpg) |
| `#/so/wardrobe-setup/SOUL-00107` → `#/request/REQ-00108` · 后补 | 空表单审核按钮禁用；Market Buyer 直达配置页看持有人提示，上传控件不可用。切回 OC Owner，传同一底图、错误尺寸及两款正确层。Save and exit 后从同一详情返回，分层草稿读回。审核框列原 ID、原封面保留、画布与槽。Escape 关闭。再次审核后批存储，取消、刷新并恢复原请求，游标仍为 1。两个标签页打开同一请求，在第一个确认后，第二个同步到成功且审批按钮消失。 | 无原分层后补参照。对话框和两段审批为合理改编。受控恢复路径只作为取消和恢复参照。 | [非持有人](round-3-screens/d-12b-nonowner.jpg) · [390 错尺寸](round-3-screens/m-13-b-wrong-size.jpg) · [桌面审核框](round-3-screens/d-14-b-same-soul-modal.jpg) · [390 审核框](round-3-screens/m-14-b-same-soul-modal.jpg) · [桌面永久审批](round-3-screens/d-15-b-permanent-approval.jpg) · [390 永久审批](round-3-screens/m-15-b-permanent-approval.jpg) |
| `#/so/soul/SOUL-00107/wardrobe` → `#/so/wardrobe/SOUL-00107` · 后补读回 | `View same Soul` 核对 ID、OC ID、原封面像素、Character、Memory、State ID 和持有人。进入衣柜完成 Teal → Amber → Empty，修订 1 → 2 → 3；重开设置路由仍为已有衣柜，并能返回同一空槽。 | 身份与当前外观区分可参考 J35B；后补后的永久状态无同屏原参照。 | [桌面同一 Soul](round-3-screens/d-15b-b-enabled.jpg) · [390 同一 Soul](round-3-screens/m-15b-b-enabled.jpg) · [桌面空槽](round-3-screens/d-16-b-empty.jpg) · [390 空槽](round-3-screens/m-16-b-empty.jpg) |
| `#/so/create/import` · Source / Upload | 默认 JSON，从空文件点 Continue 得到缺文件提示；坏 JSON 被拒绝，Markdown 被拒绝。传有效 JSON，映射姓名和简介；在上传页再选坏文件仍可继续进入旧 JSON 的映射。最后重新明确上传有效 JSON 走通。 | I01–I04 · `screens/im14-source-actions.png`、`im15-upload-actions.png`、`im17-parsed-actions.png` · `baseline/so-exact/web/app/import/{page.tsx,upload/page.tsx}`、`web/lib/import/file-parser.ts`。入口和格式偏离。 | [桌面入口](round-3-screens/d-17-import-source.jpg) · [390 入口](round-3-screens/m-17-import-source.jpg) · [390 拒绝态](round-3-screens/m-18-import-error.jpg) · [桌面旧源仍可继续](round-3-screens/d-18b-import-stale-source.jpg) · [390 旧源仍可继续](round-3-screens/m-18b-import-stale-source.jpg) |
| `#/so/create/import` → `#/request/REQ-00112` · Map / Preview / Fee / Result | 核对字段映射、上传另一项目封面、底图与 Teal / Amber，仍拒绝 32 × 32。刷新映射和预览保留。审批存储后模拟发行失败，按 `Resume original request` 回同一 ID 和 1/2，批准后成功，保留源文件名。 | I05–I14 原步骤；I15–I22 属 `releases/v3/recovery-steps.en.json` 受控原页面。原布局中的文件与层卡被重排，恢复行为合理改编。 | [桌面映射](round-3-screens/d-20-import-map.jpg) · [390 映射](round-3-screens/m-20-import-map.jpg) · [390 导入预览](round-3-screens/m-21-import-preview.jpg) · [桌面失败](round-3-screens/d-22-import-confirmed-failure.jpg) · [390 失败](round-3-screens/m-22-import-confirmed-failure.jpg) · [桌面回执](round-3-screens/d-23-import-success.jpg) · [390 回执](round-3-screens/m-23-import-success.jpg) |
| `#/so/wardrobe/SOUL-00113` · 导入后实际使用 | 从导入结果打开同一 Soul，试穿后取消再试，保存 Amber、刷新确认、卸下、再次刷新到空槽和修订 3。原封面仍可单独读取，固定底图与 A/B 空槽画布一致。 | J35 原衣柜和 V05 建议设计分开使用，与直接创建的衣柜判断相同。 | [桌面空槽](round-3-screens/d-24-import-empty.jpg) · [390 空槽](round-3-screens/m-24-import-empty.jpg) |

像素校准使用 640 × 400 固定底图、半透明红边和不透明绿层。底图、半透明边、红色实心和重叠区域采样分别为 RGBA `16,32,48,255`、`136,16,24,255`、`255,0,0,255`、`0,255,0,255`。画布显示为桌面 418 × 261、390px 手机 328 × 205，接近素材原 1.6 宽高比。测试使用已对齐的全画布 PNG。

| 路径 | Soul / OC | 收据（1440 和 390 独立会话所得一致） |
| --- | --- | --- |
| Create 分层 | `SOUL-00102` / `OC-00102` | 创建 `REQ-00101`，替换 `REQ-00104`，卸下 `REQ-00105` |
| 后补 | `SOUL-00107` / `OC-00107` | 仅封面创建 `REQ-00106`，后补 `REQ-00108`，替换 `REQ-00110`，卸下 `REQ-00111` |
| Import 分层 | `SOUL-00113` / `OC-00113` | 导入失败后恢复同一 `REQ-00112`，替换 `REQ-00115`，卸下 `REQ-00116` |

## 与原参照逐项比较

| 屏幕 | 设计事实 | 本轮视觉与操作判断 |
| --- | --- | --- |
| Create Basic Info / 裁切（J24–J24B） | 原裁切含方形取景框、九宫格、拖动、Zoom、双 Cancel、Use this crop。原已选图卡显示名称、大小、格式与 Replace；原表单含 royalty 四档和铸造后的 Basic Info 锁定说明。 | H5 裁切构图和原组件一致，桌面取景 360px，窄屏缩小后确认按钮仍可操作。H5 已选图只显示通用名称和 Clear，原有的文件识别信息、替换动作和锁定提示缺失。键盘问题出现在沿用的裁切组件上。 |
| Living Content（J25–J25A） | 原 Character、Memory、Skills 各自是有必填 / 可选提示、用途说明和已就绪文件态的卡片。原成功态可显示具体文件名与大小。 | H5 将文本框和文件控件连续排在同一容器，在手机需顺序阅读多个相似控件才到外观。直接输入有便利，但上传后与手填状态难区分；优先恢复文件名、用途和必填层级。 |
| Import Upload / Map（I01–I06） | 原 `Local File` 源卡需要显式选择；上传页使用大拖放区、15 MB 格式提示、解析后文件卡与 Review Fields；原解析器支持 JSON、`.character` 和 Markdown。 | H5 直接给 JSON/CSV 选项和浏览器文件行，格式能力有实质差异。映射仍保留字段 → 目的的操作关系。390 下成功条与错误条同屏，不能靠视觉优先级判断下一步会使用哪个文件。 |
| Wardrobe（J35/J35F 和 V05） | 受控原衣柜显示当前修订、来源和卸下。建议 V05 把当前和试穿放在同一比较区域并贴近确认动作。 | H5 的槽位按钮和独立库存是合理改编。1440px 的 450px 双画布纵排，第二张从 y≈916px 起。390px 选择 Amber 后，试穿画布相对当前视口为 −312 至 −118px；动作与当前构图分离。 |
| 后补确认与回执（H5 扩展） | 沿用 H5 的 `Modal`、`Notice`、`Meta` 和两阶段收据。原资料无同屏。 | 审核框把保留项和原 Soul ID 放在操作前，方向正确。最终阶段仍用通用 `Approve and continue`；针对永久写入标清动作能让两种确认更容易分辨。 |

## 本轮新增发现

| ID / 优先级 | 复现和影响 | 建议沿用与复验标准 |
| --- | --- | --- |
| **UP-301 · 重要** | 两端均复现。Basic Info 上传自定义封面并填 80 字符内名称 → Living Content → `Load sample content` → Back。名称变为 `TINY Starfarer`，原封面像素哈希改变。用户只点了 Living Content 的样例，可能发行样例身份和封面。 | 保留原内容分层，令按钮只填写已声明的 Character/Memory；核对返回和刷新后原姓名、描述、封面哈希及 royalty。证据见本轮内容行。 |
| **UP-302 · 重要** | 两端均复现。Import 上传有效 JSON，再选坏 JSON。红色解析错误、旧的已解析成功卡和可点 Continue 同时出现，下一页使用旧文件。误导替换操作并可能提交旧版本。 | 用原 Import 已选文件卡和 `Review Fields` 状态。替换失败显示失败文件名；显式选用旧文件或成功上传新文件后才允许继续。证据见本轮 Import 上传行。 |
| **UP-303 · 阻断（原 Markdown 分支）** | JSON 模式的 accept 是 `.json`，另一个模式为 CSV。把有效 `valid-soul.md` 经文件控件提交，两端都报 Invalid JSON。可用 JSON 走完全链路。原 I02 的 Markdown 与 `.character` 入口及 15 MB 提示与 H5 范围不一致；`.character` 和大文件阈值本轮依据源码比对。 | 复用原 `UploadZone`、文件解析分支和格式说明；以同一 Markdown 样本重新从上传跑到映射，检查可见提示与接受格式一致。 |
| **UP-304 · 重要** | 两端用 Enter 打开真实文件选择后，焦点仍在背景上传按钮。Tab 可到 Cancel，Escape 不关闭；点取消后焦点回到 body。另从背景 textarea 打开时，Tab 仍能进入背景控件。键盘用户可能误操作背景字段或失去返回位置。沿用的裁切源码也使用自定义 `role=dialog`。 | 保留原 Crop 布局，用现有 `Modal` 的原生对话框行为或等效焦点管理。复验打开后焦点进框、Tab 循环、Escape 关闭、焦点回上传 / Replace，背景无法交互。 |
| **UP-305 · 一般** | 底图成功后原生输入仍显示 `No file chosen`，只有小字文件名。三条样式行中缩略图数为 0，同名同文件重复后出现两条肉眼相同的 `Teal trail`。透明文件难辨，误删风险增高。 | 复用 CoverPicker 已选图卡和现有 Wardrobe Style 缩略图；接受后显示缩略图、文件名和尺寸。重复时显式提示或给唯一可辨标签。错误选择保留先前图层。 |
| **UP-306 · 一般** | 320px 输入长的无空格样式名，Remove 变为 38 × 144px、逐字母折行。390px 长 Part 名让 capacity/default 标签互相覆盖。实际 Soul/OC/State ID 为模拟生成的短 ID。 | 复用现有紧凑删除控件，动作保持单行、长内容独立折行。以长样式名、Part 名与长文件名在 320/390 检查每个动作仍可辨、可点且无列重叠。[320 长样式名](round-3-screens/m-04d-320-long-layer.jpg) · [390 长 Part 名](round-3-screens/m-26-ordered-composition.jpg) |
| **UP-307 · 一般** | 手机槽位与画布并列，390px 画布宽 194px，320px 仅 137px。点 Amber 时手机视口中看不到刚变化的画布，Replace 位于下方库存底部。用户可在没核对试穿时付费保存。 | 借用 V05 的临近比较与确认，保留现有槽按钮、Style 及装备动作。390 选款后需在一屏内同时看到试穿、明确的未保存态及替换入口；320 允许垂直切换但避免截断。 |
| **UP-308 · 一般** | 手机 `FlowBar` 可横滚但默认 `scrollLeft=0`。390px Create Pay Fee 当前项在 x≈486，Import Result 在 x≈679，当前步完全在视口外，成功页上方仍主要显示前三步。 | 沿用 `FlowBar`，每次跳步将当前项滚入可见区域并为辅助技术提供当前步状态。390 和 320 刷新成功页仍能看见当前步。 |
| **UP-309 · 一般** | 640 × 400 两个透明层按添加顺序正确绘制，但上传表单只有当前 Part 下拉框，用户看不见全局的前后顺序。重叠有可能遮住用户以为在最上的装备。 | 在 `Part layers` / 合成预览旁显示从底到顶的固定层与 Slot 顺序，明确目前顺序规则。用同一红绿重叠样本核对图层列表和实际像素顺序。 |
| **UP-310 · 一般** | 同一个已挂牌 Soul 的 Wardrobe 页签同时显示 `Setup available` 和 `Use Delist above to enable setup`。卖家要回页面上部找 Delist；买家看到通用状态徽标。实跑桌面已撤单后回同一 Soul 完成配置。 | 沿用现有 Delist / Buy Soul 审核入口。槽区明确列状态及单一下一步，卖家去撤单、买家去查看购买。撤单后原 ID 变为可配置。 |
| **UP-311 · 润色** | 原封面已选态保留缩略图，但只写 `Current cover image / Saved profile cover`，按钮为 Clear。与原 J24B 的名字、大小、格式及 Replace 不同；没有铸造后封面锁定提示。 | 复用原 CoverImagePicker 的文件就绪态和锁定提示，刷新后仍可读文件信息，替换取消可保留当前封面。 |

## 已知边界和延续项

- 第二轮已知的后补永久提示同时显示在存储和最终阶段，本轮仍复现。第二次确认才写入，取消与恢复后仍只写一次。第二轮修复的 `No equipment in this slot`、现有 Soul 文案与衣柜内直接卸下继续成立。
- 手机为 Chromium 的触摸视口。覆盖了有效图、缺图、错误尺寸、不可解码 PNG 和原 UI 的取消。像素校准覆盖透明边、叠放、非方画布比例和裁切缩放。跨身份测试使用本地演示钱包，双标签页测试覆盖的是同一已准备请求的同步完成。挂牌分支在桌面实跑了卖家撤单和买家读视图。

## 目标原型

以下画板是建议界面。使用实际 H5 组件、主题和上传素材，在隔离页面内临时调整布局和文案后截图。操作底稿经过真实本地 Create、装备、刷新、挂牌、撤单及后补。目标画板里的新增控件与逻辑为待实现的设计。现状证据统一放在上面的实跑目录。

| 画板与操作入口 | 用户看见和操作什么 | 完成判据与来源 |
| --- | --- | --- |
| [01 · 上传封面](round-3-prototypes/01-create-cover.jpg) · `#/so/create/create` | 上传并确认方形裁切后，文件名、尺寸、格式和缩略图在同一张卡，可点 Replace。下一步写明 Living Content。 | 确认裁切后读到已保存的封面。沿用 J24A/B 的 CoverImagePicker 与文件就绪态；单独提示封面与换装底图为 H5 建议。 |
| [01B · 填写内容](round-3-prototypes/01b-living-content-scope.jpg) · 同一路由的 Living Content | 清楚标示样例只填角色与创始记忆，旁边可见已保存的姓名和封面。 | 返回或刷新后，姓名、封面和其他 Basic Info 可读回。延用 J25 的分层任务；样例动作范围提示是建议（UP-301）。 |
| [02 · 配置分层](round-3-prototypes/02-layer-setup.jpg) · 同一路由的 Appearance & wardrobe | 看底图、每款 PNG 的缩略图与尺寸、可选槽及默认值。错图状态紧跟上传按钮，已接受的两款仍可见。右边看合成效果和叠放顺序，点 Continue to preview。 | 800 × 800 的两款可替换，固定底图保留，错误文件可更换。复用 H5 的 PNG 策略、预览和按钮，图层卡及顺序提示为建议（UP-305/306/309）。 |
| [02B · 预览并核对两段费用](round-3-prototypes/02b-preview-and-storage.jpg) · `#/so/create/create` 的 Preview & Confirm | 从 02 点 Continue to preview。并排核对 Archive Courier 的原封面和初始装扮，确认固定底图、Trail signal 可选槽和默认 Teal。费用分为存储 0.04 与发行 0.06 demo USDC。点 Continue to storage approval，进入同一请求的 Review storage cost，批准第一段后到 03。 | 存储收据显示 1 of 2 confirmed，衣柜在下一段批准后开启。沿用 J26–J27、H5 预览与分段审批，两段费用同屏核对为建议。 |
| [03 · 批准创建与永久开启](round-3-prototypes/03-permanent-creation-review.jpg) · `#/request/REQ-00101` 第二阶段 | 承接 02B 的存储审批，在同一请求的第二阶段确认创建 Archive Courier 并永久开启衣柜，点 Approve creation。 | 批准前可取消，批准后生成一个 Soul 并带可用槽。沿用 J27 两阶段、H5 Notice 和收据字段，阶段专用文案为建议。 |
| [04 · 发行成功并进入衣柜](round-3-prototypes/04-create-receipt-open-wardrobe.jpg) · 同请求结果页 | 看 Soul / OC ID、永久状态和默认款，主操作 Open Wardrobe；View Soul 与 My Souls 可查同一资产。 | 直接进入刚创建的 Soul 衣柜。使用 J27E 的成功后续与现有结果按钮，按钮优先级为建议。 |
| [05 · 手机选槽和试穿](round-3-prototypes/05-mobile-try-on.jpg) · `#/so/wardrobe/SOUL-00102` | 点 Trail signal 槽，再点 Amber。选择后让比较区进入视口。同区显示当前 Teal / 试穿 Amber，紧邻有标费的 Replace 与 Cancel。 | 替换前的账本仍是 Teal；可当场看到试穿状态和替换入口。保留现有槽位、样式、两张画布及动作，借用 V05 建议构图（UP-307）。 |
| [06 · 替换并刷新](round-3-prototypes/06-mobile-refreshed-amber.jpg) · 同衣柜 | 点 Replace 后点 Refresh，槽位、库存、画布均显示 Amber，确认修订 2。可查看原封面或查装备收据。 | 同一 Soul 重开仍显示 Amber；当前外观和原封面可分别读取。源自 J35B 的读回目标与 H5 实跑，读回说明卡为建议。 |
| [07 · 卸下并读回空槽](round-3-prototypes/07-mobile-empty.jpg) · 同衣柜 | 点 Unequip 再刷新，当前槽为 Empty，按钮禁用，仍显示固定底图和可装备样式。 | 修订 3、底图保留、衣柜可再进入。沿用 H5 已发布空槽状态，归拢可操作项为建议。 |
| [08 · 已有未挂牌 Soul](round-3-prototypes/08-existing-unlisted-entry.jpg) · `#/so/soul/SOUL-00107/wardrobe` | 从 My Souls → Manage → Wardrobe。持有人看到原封面和 ID，可点 Set up wardrobe for this Soul。配置复用 02，预览核对复用 02B，并显示已有 Soul ID、原封面和内容保留。 | 在同一 ID 的设置页上传层，沿用资产详情和后补按钮，保留项文案为建议。 |
| [09 · 挂牌卖家](round-3-prototypes/09-existing-listed-entry.jpg) · 同详情路由 | 已挂牌持有人看到 Delist required、价位和 Delist to continue。设置按钮禁用。 | 撤单后回到 08，同一 ID 和封面仍在。沿用既有 Delist 动作与权限，衣柜区快捷入口为建议（UP-310）。 |
| [10 · 挂牌买家](round-3-prototypes/10-existing-listed-buyer.jpg) · 同详情路由切 Market Buyer | 可查看价格与 Review purchase。页面解释取得持有人权限后可配置同一 Soul。 | 当前买家没有上传入口。已验证买家读视图，购买后入口用持有人规则表达。沿用 Buy Soul 和现有交易审核，衣柜区入口为建议。 |
| [11 · 后补最终审批](round-3-prototypes/11-existing-permanent-review.jpg) · `#/so/wardrobe-setup/SOUL-00107` 审核后的第二阶段 | 在复用 02B 的核对后，先批准 0.04 demo USDC 的图层存储，再到本阶段。核对原 Soul ID、封面、OC ID 和内容，点 Enable Wardrobe permanently，批准 0.06 demo USDC 的开启费用。 | 只在最终批准时开启；回执能查看同一 Soul。沿用 H5 的审核和两段流程，后补专用动作标签为建议。 |
| [12 · 后补生效](round-3-prototypes/12-existing-enabled.jpg) · 同详情的 Wardrobe 页签 | 原封面与 ID 仍在，标 Permanently enabled，点 Open Wardrobe 走 05–07。 | 同一 Soul 的实际衣柜可保存装备。沿用已发布状态和回跳，强化保留项为建议。 |
| [13 · Import 替换失败](round-3-prototypes/13-import-invalid-replacement.jpg) · `#/so/create/import` 的 Upload | 失败明确指向 `replacement.json`，旧文件单独标记为 retained。选有效新文件或点 Keep previous file 后才允许 Review fields。 | 失败时不误用旧文件；继续前可确认将使用的名字。借用 I02–I04 的文件卡与 Review Fields，显式保留分支为建议（UP-302）。 |
