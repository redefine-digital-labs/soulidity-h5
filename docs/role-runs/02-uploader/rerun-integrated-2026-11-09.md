# 上传者 · 冻结集成候选复跑

2026-11-09（莫斯科时间）。**创建即开启、已有 Soul 撤单后补、同钱包交接，以及买家接手并实装均通过。** 1440 × 960 与 390 × 844 各用独立的全新 Chrome 156.0.8078.80 会话，从角色目录走到刷新读回。320 × 740 补测裁切、长样式名和衣柜。两端均复现预览未列费用和挂牌入口表述冲突，窄屏另有布局问题。主链路均可完成。写入均为本地演示账本。

- 基线提交 `e272e25c77d5982c87e3b03c18e0b6afb172f670`。应用 SHA-256 `5bbd450ddd3c977b6ca2c5f067bf6ee0f89761112d4d7368f0c985441151b687`，角色入口 HTML SHA-256 `2d5c76e952445f9014d5066ed06f11e0513243f8f2f78d88c6a7820ae16683fb`。
- 起初 8759 的入口和应用均返回 HTTP 200 并匹配。随后浏览器读取 8759 时入口变为 `4ac01a86cf7a8f0c070330648b143e97ad948037fd777b2b447598caf8d0ca08`。改用原始 `soulidity-h5-preview.tar.gz`，其 SHA-256 `d26eaf114500c55c7710cd5a1de05becfbcb96d468a1e12589af8c1cb2a08bf3` 匹配冻结记录。独立解包并从 `http://127.0.0.1:8782/journeys/index.html#02-uploader` 点击开始。两个会话再次核对 HTTP 200、入口和应用的冻结指纹，均一致。通过期间没有页面异常、控制台错误或 4xx/5xx 请求。
- 截图前缀 `d-`、`m-` 分别为桌面和手机，`320` 为 320px 补测。以实际回执 ID 跟踪两份 Soul，未用角色目录示意图上的 ID 执行。此次范围是角色 02 的 Create 和已有 Soul 分支；Import 属角色 11。

## 从目录到换装

| 步骤与路线 | 实际操作和结果 | 新证据 |
| --- | --- | --- |
| 角色目录 `/journeys/index.html#02-uploader` | 核对 9 个步骤的目标图逐一加载，点击「打开 H5 起点」。新标签通过 `?journey=02-uploader#/so/create/create` 进入表单，自动连接 OC Owner。 | [桌面目录](rerun-integrated-2026-11-09-screens/d-00-role-entry.jpg) · [390 目录](rerun-integrated-2026-11-09-screens/m-00-role-entry.jpg) |
| 创建 · 封面、内容 | 从真实上传控件选择 1200 × 640 PNG。取消、缺封面提示、1.25× 裁切、1024 × 1024 结果和刷新像素一致均通过。已选后点 Replace，取消保留旧图，重新选择 `oc-wayfinder.png` 并确认，显示 `oc-wayfinder.webp`、大小和裁切尺寸。随后填 Character 和 Founding Memory。另起草稿实点 Load sample content，返回后自填姓名、简介、封面像素仍相同。 | [桌面文件卡](rerun-integrated-2026-11-09-screens/d-02c-cover-file-card.jpg) · [390 文件卡](rerun-integrated-2026-11-09-screens/m-02c-cover-file-card.jpg) · [320 裁切](rerun-integrated-2026-11-09-screens/m-02b-320-wide-crop.jpg) · [390 内容](rerun-integrated-2026-11-09-screens/m-03-living.jpg) |
| 创建 · 固定层与可换槽 | 选择分层模式，空配置 Continue 提示缺槽。传 `oc-look-a.png` 作固定层。32 × 32 和不可解码 PNG 均被拒绝，两张 800 × 800 的 Teal/Amber 被接受。将 `Trail signal` 设为 1 个可选槽、默认 Teal。刷新草稿并返回基础页再进，图片与画布读回一致。 | [390 缺图](rerun-integrated-2026-11-09-screens/m-04a-missing-base.jpg) · [桌面错尺寸](rerun-integrated-2026-11-09-screens/d-04-wrong-size.jpg) · [390 错尺寸](rerun-integrated-2026-11-09-screens/m-04-wrong-size.jpg) · [桌面槽](rerun-integrated-2026-11-09-screens/d-05-fixed-slot.jpg) · [390 槽](rerun-integrated-2026-11-09-screens/m-05-fixed-slot.jpg) |
| 创建 · 预览、两段审批和回执 `#/request/REQ-00101` | Ready to Mint 保留封面缩略图与分层外观。点 Review fees & continue，先批准 0.04 demo USDC 的存储，账本此时没有新 Soul。第二阶段是同一请求，显示 1/2、0.06 demo USDC 与永久开启提示。第二次批准生成 `SOUL-00102` / `OC-00102`，从收据 Open Wardrobe 打开同一资产。 | [桌面预览](rerun-integrated-2026-11-09-screens/d-06-creation-preview.jpg) · [390 预览](rerun-integrated-2026-11-09-screens/m-06-creation-preview.jpg) · [390 存储](rerun-integrated-2026-11-09-screens/m-06b-a-storage.jpg) · [390 发行](rerun-integrated-2026-11-09-screens/m-07-a-issuance.jpg) · [桌面回执](rerun-integrated-2026-11-09-screens/d-08-create-result.jpg) |
| 创建 · 衣柜 `#/so/wardrobe/SOUL-00102` | 点槽和 Amber，试穿时当前 Teal 和账本未改，取消可回原装。再点 Amber 并 Replace selected，衣柜内保存，点 Refresh 和浏览器刷新都读回 Amber，修订 2。点 Unequip，刷新读到空槽和固定底图，修订 3。打开原封面、核对像素及永久状态；重开设置页显示已有衣柜，可回同一空槽。 | [桌面试穿](rerun-integrated-2026-11-09-screens/d-09-a-try-on.jpg) · [390 试穿](rerun-integrated-2026-11-09-screens/m-09-a-try-on.jpg) · [390 Amber](rerun-integrated-2026-11-09-screens/m-10-a-replaced.jpg) · [320 衣柜](rerun-integrated-2026-11-09-screens/m-10b-320-wardrobe.jpg) · [390 卸空](rerun-integrated-2026-11-09-screens/m-11-a-empty.jpg) |
| 同钱包角色交接 `#10-oc-grow/wardrobe?from=02-uploader/equipped` | 在目录「替换、刷新和卸下」点交接，进入自用 OC 养成者。点该步 H5 入口到 My Souls，OC Owner 钱包内找到刚创建的 `SOUL-00102`，打开后读到修订 3 和空槽。 | [桌面交接](rerun-integrated-2026-11-09-screens/d-11b-handoff.jpg) · [390 交接](rerun-integrated-2026-11-09-screens/m-11b-handoff.jpg) |

## 已有 Soul 与挂牌两侧

| 路线 | 实际操作和结果 | 新证据 |
| --- | --- | --- |
| 原 Soul 未开启 `#/so/soul/SOUL-00107/wardrobe` | 另建仅封面 Soul，保留 `OC-00107`，从 My Souls → Manage → Wardrobe 能进入后补设置。 | [桌面入口](rerun-integrated-2026-11-09-screens/d-12-b-cover-only.jpg) · [390 入口](rerun-integrated-2026-11-09-screens/m-12-b-cover-only.jpg) |
| 同一 Soul 挂牌 · 卖家 OC Owner | 挂牌 7 demo USDC 后，卖家看到顶部 Delist，衣柜区提示先撤单。直达设置路由也无上传权限。回详情实际撤单，仍是原 ID，Set up wardrobe 恢复。 | [桌面卖家](rerun-integrated-2026-11-09-screens/d-12b-listed-seller.jpg) · [390 卖家](rerun-integrated-2026-11-09-screens/m-12b-listed-seller.jpg) |
| 同一 Soul 挂牌 · Market Buyer | 对同一待配置的 Soul 切买家，看到 Buy Soul，衣柜区说明须先取得持有人权限。直接打开设置页只有钱包提示，文件控件不可用。下方另用已开启衣柜的 A 实际成交。 | [桌面买家](rerun-integrated-2026-11-09-screens/d-12c-listed-buyer.jpg) · [390 买家](rerun-integrated-2026-11-09-screens/m-12c-listed-buyer.jpg) · [直达权限守卫](rerun-integrated-2026-11-09-screens/d-12b-nonowner.jpg) |
| 后补 `#/so/wardrobe-setup/SOUL-00107` → `#/request/REQ-00110` | OC Owner 撤单后从原入口上传，32 × 32 被拒，两款 800 × 800 可用。Save and exit 后从详情重进，草稿和画布仍在。Review uploaded wardrobe 列原 ID、原封面保留和 Later signal，Escape 取消时账本无写入。再次进入，0.04 存储后取消，刷新后 Resume original request 仍在同一请求 1/2。两标签同时打开该请求，只在一页批准 0.06，另一页同步到成功。 | [390 错尺寸](rerun-integrated-2026-11-09-screens/m-13-b-wrong-size.jpg) · [桌面核对](rerun-integrated-2026-11-09-screens/d-14-b-same-soul-modal.jpg) · [390 核对](rerun-integrated-2026-11-09-screens/m-14-b-same-soul-modal.jpg) · [390 存储](rerun-integrated-2026-11-09-screens/m-14b-b-storage.jpg) · [390 最终确认](rerun-integrated-2026-11-09-screens/m-15-b-permanent-approval.jpg) |
| 后补结果与实装 `#/so/wardrobe/SOUL-00107` | View same Soul 读回原 ID、OC/State ID、持有人、封面像素、Character、Memory；Soul 总数一致。状态为 Permanently enabled。打开衣柜完成 Teal → Amber → Empty，分别刷新，修订为 1 → 2 → 3。 | [桌面同一 Soul](rerun-integrated-2026-11-09-screens/d-15b-b-enabled.jpg) · [390 同一 Soul](rerun-integrated-2026-11-09-screens/m-15b-b-enabled.jpg) · [390 Amber](rerun-integrated-2026-11-09-screens/m-15c-b-replaced.jpg) · [390 卸空](rerun-integrated-2026-11-09-screens/m-16-b-empty.jpg) |
| 已开启的 A 挂牌、买入、刷新 | OC Owner 在 `SOUL-00102` 重装 Teal，挂牌审批列出要卸下的槽。挂牌后槽空，固定底图留存，卖家可预览但保存禁用。Market Buyer 点 Buy Soul，审批前 owner 仍为卖家；批准后 View asset 回同一 Soul，新持有人为 Market Buyer，epoch 变为 1。原 OC/State ID、封面、角色内容、固定层及 Maker V1 保留，衣柜仍永久开启。买家从空槽装 Amber 并刷新至修订 7。切回卖家，直达衣柜只能看到持有人提示。 | [桌面挂牌移除核对](rerun-integrated-2026-11-09-screens/d-17-a-list-removal.jpg) · [390 挂牌禁用](rerun-integrated-2026-11-09-screens/m-17b-a-listed-save-disabled.jpg) · [390 买入核对](rerun-integrated-2026-11-09-screens/m-18-a-buyer-review.jpg) · [桌面新持有人](rerun-integrated-2026-11-09-screens/d-19-a-buyer-owner.jpg) · [390 买家实装](rerun-integrated-2026-11-09-screens/m-20-a-buyer-equipped.jpg) |

| 对象 | 同一会话里的收据 |
| --- | --- |
| `SOUL-00102` / `OC-00102` / `MAKER-00103 · V1` | 创建 `REQ-00101`，替换 `REQ-00104`，卸下 `REQ-00105`，挂牌 `REQ-00115`，买入 `REQ-00116` |
| `SOUL-00107` / `OC-00107` / `STATE-00107` / `MAKER-00111 · V1` | 仅封面创建 `REQ-00106`，挂牌 `REQ-00108`，撤单 `REQ-00109`，后补 `REQ-00110`，替换 `REQ-00112`，卸下 `REQ-00113` |

## 目标图与原件对照

目标图沿用上一轮 01–12 和补入的 02B。原件按原产品截图、受控原衣柜和建议设计区分，详见[上一轮来源索引与画板](round-3.md)。

| 目标画板 | 原件参照 | 此候选核对 |
| --- | --- | --- |
| 01 与 01B | J24A/B 的[裁切框](../../../../../user-guide-confirmed-ui/screens/dc02-cover-crop.png)、[封面就绪卡](../../../../../user-guide-confirmed-ui/screens/dc03-basic-actions.png)，J25 的[内容卡](../../../../../user-guide-confirmed-ui/screens/dc04-living-character-memory.png) | 裁切框、缩放、确认和原就绪文件名已见。打开裁切时焦点在框内，Tab 留在框内，Escape 关闭并回上传入口。Load sample content 保留 Basic Info；按钮名和内容卡仍为现有简化版。 |
| 02 | 原有 `UploadZone` 提供文件交互参照，上传者分层为 H5 扩展 | 画布尺寸、固定层、可选槽和合成可操作。与画板相比，成功后的分层文件行没有缩略图，叠放顺序没有摘要，重复同名图层可进入列表。 |
| 02B、03、04 | J26–J27E 的[原预览](../../../../../user-guide-confirmed-ui/screens/dc06-preview-top.png)、[费用页](../../../../../user-guide-confirmed-ui/screens/dc10-gas-actions.png)和[收据](../../../../../user-guide-confirmed-ui/screens/dc12-result-actions.png)。双段费用同屏为目标补充 | 预览、存储、发行和回执都可按按钮串起。预览未列金额，第一阶段才显示存储费、第二阶段才显示发行费。回执的 View Soul 仍是主按钮，Open Wardrobe 可直接进入同一资产。 |
| 05–07 | J35/J35F 的[受控原衣柜](../../../../../user-guide-confirmed-ui/screens/w07-original-current-actions.png)，V05 的[比较构图](../../../../../user-guide-confirmed-ui/screens/v03-compare-en.png)是建议设计 | 390 选款后试穿和替换按钮可见，较上轮改善。当前和试穿仍纵排，单幅宽约 194px；320 单幅约 137px。替换、刷新、卸空和原封面读回都通过。 |
| 08–12 | `dc14-detail-tabs.png` 为原资产页参照，后补、挂牌分流和专用 CTA 为目标补充 | 已有 Soul ID 与原封面核对明确，保留项和永久状态可复验。挂牌两侧实际分流正确，衣柜内的 Delist / Review purchase 快捷入口仍集中在详情上部。第二段 CTA 仍是 Approve and continue。 |

## 差异与验收标准

| ID | 实际画面与影响 | 验收标准 |
| --- | --- | --- |
| INT-UP-01 · 重要 | 创建 Ready to Mint 未显示 0.04 或 0.06，用户需进入两个审批画面才看到各自金额。已有 Soul 的第一段仍显示永久开启提示，而账本在第二段才生效。 | 02B 同屏列出两段费用；存储明确只保存素材，最终审批明确区分发行新 Soul 与给原 Soul 开启。批准第二段前，身份与开启状态保持原值。 |
| INT-UP-02 · 一般 | 待后补的挂牌 Soul 上，卖家和买家均看见 `Setup available`，但设置操作受限。已开启的挂牌 Soul 可在衣柜试穿，保存禁用后只提示需未挂牌且兼容的 Soul，原因须回详情才能确认。 | 在对应身份的衣柜区直接解释「挂牌需撤单」或「购买后可配置」，并连接相应现有审批入口。保留挂牌时写入禁用。 |
| INT-UP-03 · 一般 | 同文件同名的 Teal 上传两次会新增同文案的行，底图和样式行均没有缩略图。320 下长名把 Remove 挤成约 38 × 144px 的逐字折行。 | 已上传行以文件名、尺寸、缩略图区分；同名重复有明确反馈。320 上长名独立折行，Remove 仍一行且可点。[重复](rerun-integrated-2026-11-09-screens/m-04b-duplicate.jpg) · [320 长名](rerun-integrated-2026-11-09-screens/m-04d-320-long-layer.jpg) |
| INT-UP-04 · 一般 | 390 上发行和结果步骤在横向进度条的 x≈486 和 x≈594，初始滚动为 0，当前步不在视口。正文仍可完成审批。 | 390 和 320 的进度条初次打开和刷新时均能显示当前项。证据见 390 发行图。 |
| INT-UP-05 · 润色 | 裁切取消已修复，试穿动作已靠近画布。目标 05 的并排比较和按钮处费用、04 回执优先打开衣柜、11 的开启专用 CTA 仍待对齐。 | 390 在同一比较区辨认两款与确认费用；回执主动作到同一衣柜；后补最终按钮说明永久开启。 |
