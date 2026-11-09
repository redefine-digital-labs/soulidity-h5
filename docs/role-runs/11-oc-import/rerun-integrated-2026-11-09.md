# 11 · 已有 OC 迁移者 · 冻结候选复跑

2026-11-09（莫斯科时间）。**手动校正映射后，JSON 导入、存储、发行、原请求恢复和 My Souls 读回通过。换档仍存在串用旧资料的缺口。** 坏 JSON 已不能沿用旧来源继续。随后选择一个有效的新 JSON 时，旧姓名和简介仍留在表单，且在已填封面和 Living Content 的情况下可进入预览。正式发行前重新选择了两条映射，结果只生成一个 Lantern Keeper。

本次以 `e272e25c77d5982c87e3b03c18e0b6afb172f670` 为冻结基线。最初在 8759 取得两份匹配的 HTTP 200 响应。运行前再次校验时，8759 的应用哈希仍匹配，但入口 HTML 已变为 `4ac01a86cf7a8f0c070330648b143e97ad948037fd777b2b447598caf8d0ca08`。从 `site-coordination/outputs/h5-18-candidate/preview-reviewed-e272e25-frozen` 只读启动 18811，两份冻结文件均重新校验为 HTTP 200。浏览器全程走该副本的实际入口。[本轮角色入口](http://127.0.0.1:18811/journeys/index.html#11-oc-import) · [原角色旅程与八张目标图](journey.md)

| 冻结文件 | 18811 实际 SHA-256 |
| --- | --- |
| `app.js` | `5bbd450ddd3c977b6ca2c5f067bf6ee0f89761112d4d7368f0c985441151b687` |
| `journeys/index.html` | `2d5c76e952445f9014d5066ed06f11e0513243f8f2f78d88c6a7820ae16683fb` |
| `journeys/catalog.json` | `a2b53b5c21039ae7962ce8c3b611cb617201ec029f077b95e8a6026a435e7a9e` |

Chrome 156.0.8078.80 分别使用全新隔离的 1440 × 960 和 390 × 844 浏览器会话，从目录点 **打开 H5 起点**，进入 `#/so/create/import`。入口场景自动选 **OC Owner**，每个会话初始均有 1 个预置持仓、100.00 demo USDC、空导入草稿和空请求列表。320 × 760 补查坏替换和详情映射。操作仅写入各自会话的模拟账本。

## 逐屏对照与证据

| 原目标图 | 冻结候选实跑与差异 |
| --- | --- |
| [T01 来源](prototypes/01-source-formats.png) | **Continue** 进入 **Upload source data**。当前 **Source format** 仍仅有 JSON file 和 CSV row，JSON 文件选择器接受 `.json`。原版组件另用独立会话从 **Local File → Next: Upload File** 上传 Markdown 和嵌套 JSON 的 `.character`，两者均解析 2 个字段、经 **Review Fields** 进入映射，后者显示 `character.name`。H5 的 Living Content 仍可分别上传 Markdown。 |
| [T02 坏替换](prototypes/02-replacement-blocked.png) | 先用截断 JSON 验证空草稿的拦截，再上传有效旧档 **Old Harbour Scout**。重新选截断档时，出现含失败文件名的警告，旧档解析成功提示消失，账本的活动源、文件名和映射清空。**Continue** 仍可点，点击后提示必须先选有效文件，并停在上传页。320 下警告与按钮可见。[01 · 坏替换](screens-rerun-integrated/01-bad-replacement-320.png) |
| [T03 映射与内容](prototypes/03-map-cover-living.png) | 选 `lantern-keeper-oc.json`，确认 **Parsed 3 fields**，手动把 `character_title → Name`、`short_bio → Description`，将 `world_note` 留为 Skip。填标签，保留 5% 版税，用原成图 `oc-wayfinder.png` 实际上传并点击 **Use this crop**。通过两个文件控件上传 `soul.md` 和 `memory.md`，角色与创始记忆均来自本地文件。封面模式、未挂牌。[03 · 手机封面裁切](screens-rerun-integrated/03-crop-390.png) |
| [T04 预览](prototypes/04-preview-mapping.png) | 预览读到正确封面、文件名、姓名、简介、钱包、版税。展开两份 Living Content 可核对原文。**Back** 返回映射，**Review fees & continue** 创建存储请求。目标图里的源键与目标字段摘要仍未出现在预览。[02 · 旧值串入预览](screens-rerun-integrated/02-stale-identity-in-preview-1440.png) · [04 · 修正后的预览](screens-rerun-integrated/04-corrected-preview-1440.png) |
| [T05 两段审批与恢复](prototypes/05-issue-unknown.png) | 批准 **Review storage cost**（0.04），进度为 1/2、持仓未增加。取消第二阶段，从 **Saved requests** 打开原请求，点 **Resume original request**。选择 **Sign · result unknown** 后刷新，仍为 **Result unknown**。切 **Market Buyer** 后原请求页要求切回准备钱包，Saved requests 为空。切回 **OC Owner** 并点 **Query original transaction**，同一签名结算为发行回执。[05 · 待查询的原请求](screens-rerun-integrated/05-original-request-1440.png) |
| [T06 回执](prototypes/06-receipt-success.png) | `REQ-00101` 变为 **2 of 2 confirmed**。存储为 `REQ-00101/1/1`，发行 0.06 为 `REQ-00101/2/1`，仅出现一个新 Soul。余额 99.90，钱包持仓 1 → 2。**View Soul** 指向回执中的 Soul，本轮实际从 **My Souls** 跟到持仓。[06 · 两笔回执](screens-rerun-integrated/06-success-receipt-1440.png) |
| [T07 持仓](prototypes/07-my-souls.png) | Lantern Keeper 卡显示 **Import**，**Manage** 打开 `SOUL-00102`，与回执一致，`OC-00102` / `STATE-00102`，持有人为 OC Owner。旧候选未发行。 |
| [T08 详情](prototypes/08-overview-mapping.png) | **Overview** 显示 `lantern-keeper-oc.json`。展开 **Imported field mapping** 后可见 `character_title → name`、`short_bio → description`、`world_note → Skipped`。**Soul Character** 能查看并下载与上传逐字相同的 `soul.md`，**Memory** 刷新后仍读到创始记忆。Market Buyer 无法读私有人格正文，却能展开来源和映射，和目标要求的持有人可见范围有差异。[07 · 手机读回来源与映射](screens-rerun-integrated/07-imported-mapping-390.png) |

正式主线使用同一组独立本地文件，每个浏览器会话均完成上传与发行。[有效 JSON](fixtures/lantern-keeper-oc.json) · [旧候选](fixtures/old-candidate.json) · [坏替换](fixtures/broken-replacement.json) · [人格](fixtures/soul.md) · [记忆](fixtures/memory.md)

## 换档缺口的复现与验收

在 1440 会话先打开旧候选的映射页，使用 **Load sample content** 填齐封面和 Living Content，再点 **Change source**。选截断 JSON 后，按 **Continue** 仍停在上传页。接着选有效的 `lantern-keeper-oc.json`。进入 **Field Mapping** 时三个新源字段全为 **Skip**，但 **Soul Name** 仍为 `Old Harbour Scout`、**Description** 仍为 `A different OC. Do not issue this one.`。直接点 **Continue** 可到 **Ready to Import**，其 **Source file** 已是新文件，显示的却是旧角色，并且 **Review fees & continue** 可用。此次在预览返回，重新映射与上传后才创建请求。[串档证据](screens-rerun-integrated/02-stale-identity-in-preview-1440.png)

| 判定 | 验收标准 |
| --- | --- |
| 坏替换的流程保护通过，按钮状态仍不符合 T02 | 错误或解析期间不得进入映射。失败时移除旧文件的成功提示，显示失败文件名，禁用 Continue，直到重新解析出有效来源。 |
| 旧角色值可串入新来源，阻断换档验收 | 更换来源后清除旧文件自动带入的姓名、简介及映射。需明确保留旧封面或 Living Content 时，在预览前显示并要求用户确认。若新源全为 Skip 且姓名未人工确认，不得进入预览。 |
| 发行前无法查完整映射，待补 T04 | 预览同时显示源文件名、源键、目标字段、最终值及 Skip。**Back** 返回同一草稿修改。 |
| T08 映射功能通过，权限验收仍有差异 | 按既有目标的持有人范围，其他钱包应无法读本地文件名和映射键。角色名、公开简介仍按详情权限显示，私人人格保持锁定。 |
| Markdown / `.character` 仍缺入口 | 若 H5 按 T01 补齐，标准文件选择器需接收这两种格式，解析出字段后进入可编辑映射。原版实测路径是 **Local File → Upload File → Review Fields**。 |

## 目录证据版本

在 1440 通过目录的 **下一步** 依次打开 8 张目标图，图像均成功加载。7 张与本角色现有原件逐字节相同。冻结目录中的 T04 是较早版本，底部重复导航盖住审批按钮，和本角色提交中能读到 **Back / Review fees & continue** 的原图不同。本次依据正式页面验证两按钮和转场。[当前角色 T04 原图](prototypes/04-preview-mapping.png)

## 交接到同一 Soul 的衣柜

1440 会话在目录 T08 点击 **自用 OC 养成者 · 使用刚迁入的 Soul**，到角色 10 的衣柜步骤，保留来自角色 11 的接续说明。点 **打开此步的 H5 入口** 后，打开同一浏览器会话的 My Souls。钱包仍为 OC Owner，刚发行的卡片仍在。点击该卡片的 **Set up wardrobe**，路由为 `#/so/wardrobe-setup/SOUL-00102`。切换 Market Buyer 时设置表单被拦截，切回 OC Owner 后上传同尺寸的底图和 Teal signal 图层，设置 **Lantern signal** 为一个可穿戴槽。

在 **Review wardrobe setup → Create Soul equipment** 核对永久提示，完成 `REQ-00103` 的 **Review layer storage → Create equipment state for this Soul**。首段确认后仍未开启，第二段确认后 **View same Soul → Wardrobe** 显示 **Permanently enabled**，刷新后保持。**Open Wardrobe → View original export** 仍显示该 Soul 的原封面。Soul ID、OC ID、State ID、持有人、原封面引用、源文件名、映射、人格和创始记忆均保持一致，持仓总数不变。新建的私有分层来源为 `MAKER-00104 · V1`，属于 OC Owner。没有额外发行 Soul。[08 · 同一 Soul 的衣柜](screens-rerun-integrated/08-same-soul-wardrobe-1440.png)

1440 和 390 均从真实目录入口完成导入与读回。两次都核对了目录、来源、裁切、映射、预览、请求恢复与详情的页面宽度和主要操作控件。320 补查坏档警告、继续按钮和详情来源、映射展开控件，页面没有横向溢出。两次主线均未出现浏览器页面异常、控制台错误或 HTTP 错误。
