# 11 · 已有 OC 迁移者

**发行与持仓读回通过。换档保护和映射溯源有缺口。** 用本地 JSON 迁入 Lantern Keeper，完成一笔存储和一笔发行，从 OC Owner 的 My Souls 打开同一 Soul。当前详情能读到来源文件名和映射后的角色名、简介，演示账本也保留了映射关系。详情没有显示 JSON 键与目标字段的对应关系。坏文件覆盖有效文件时，当前 H5 会同时提示错误和旧档解析成功，还能进入旧角色的映射页。

- [打开 H5 · Import Soul](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/so/create/import) · [本地实跑入口](http://127.0.0.1:8801/#/so/create/import)。站内从 Soulidity 导航点 **+ New → Import Soul**。站点入口的未认证请求返回 401，本次操作用本地发布构建完成。
- 2026-11-09（莫斯科时间），v1.4.0 / `d92cd1b`。从工作树运行 `python3 -m http.server 8801 --bind 127.0.0.1 --directory outputs/round-2-v1.4.0/dist`。发布文件及 HTTP 200 响应的 `app.js` SHA-256 均为 `d38d0d0370ec5e7774ccb7a6d3564b070b3d8b0f85256e7e734894f263d3582e`。
- 全新 Chrome 桌面会话（Chrome 156.0.8078.80，1140 × 960）默认连接 **Maker Creator**。从右上角切 **OC Owner** 后开始。这个钱包有 100.00 demo USDC、1 个预置 Soul、空导入草稿、空请求历史。草稿、请求、费用和发行均在浏览器模拟账本里。**Market Buyer** 只用于检查原请求和私有角色内容的权限，操作后切回 **OC Owner**。

## 准备角色材料

| 文件 | 用法 |
| --- | --- |
| [lantern-keeper-oc.json](fixtures/lantern-keeper-oc.json) | 有效迁移源。三个顶层文本字段，其中两项手动映射。 |
| [old-candidate.json](fixtures/old-candidate.json) → [broken-replacement.json](fixtures/broken-replacement.json) | 先选一个有效的不同 OC，再选故意截断的 JSON，复现换档。 |
| `oc-wayfinder.png` | 发布包 `assets/oc/` 内的原成图。下载为本地文件后经封面控件上传、裁切。可从本地服务打开。[封面原图](http://127.0.0.1:8801/assets/oc/oc-wayfinder.png) |
| [soul.md](fixtures/soul.md) 和 [memory.md](fixtures/memory.md) | 分别通过 Living Content 的两个真实文件控件上传。角色与创始记忆分别读回。 |

## 逐屏旅程

[T01 选格式](#t01) → [T02 换档](#t02) → [T03 映射与内容](#t03) → [T04 预览](#t04) → [T05 审批与恢复](#t05) → [T06 回执](#t06) → [T07 My Souls](#t07) → [T08 角色读回](#t08)

目标画面沿用发布版控件。标为「目标」的画面有临时补入的内容，标为「沿用」的画面来自实跑。每步的继续和返回链接可跳到对应画面。

<a id="t01"></a>

### T01 · 选择来源

切到 **OC Owner**，保持 **JSON file**，点 **Continue** 进入上传。目标画面沿用步骤条和 Source format，补出 Markdown 和 `.character` 两种可选格式。当前 H5 实际菜单只有 JSON file 与 CSV row。点 **Cancel** 回 Soulidity Home，再从 **+ New → Import Soul** 进入。[T02 上传](#t02)

![T01 目标：在原来源格式控件标明支持的本地文件类型](prototypes/01-source-formats.png)

<a id="t02"></a>

### T02 · 上传、替换和恢复

首次选择坏文件时，当前 H5 报 **Invalid JSON**，继续仍会停在上传页。改选 `old-candidate.json` 后出现解析 2 个字段的提示。此时再选坏文件，错误与旧档成功提示会并存。实际点 **Continue** 打开了旧档的 **Old Harbour Scout**，证明旧源仍有效。此次只走到映射，随后点 **Change source** 回上传，选择正确的 `lantern-keeper-oc.json`。看到该文件名和 **Parsed 3 fields** 后再点 **Continue** 进入映射。[T03 映射](#t03) · [实测：错误与旧档成功提示并存](screens/01-broken-replacement-stale.png)

目标状态显示失败文件名，清除旧的有效来源和解析状态，禁用 **Continue**。用户用 **Source file** 重选同一修好的文件或另一份有效文件。成功后显示实际活动文件名，才可进入 T03。点 **Back** 更换格式。解析中同样锁住继续，后一次选择取代较早的解析结果。更换来源后需要重新核对由旧档带入的映射和内容。[T01 选格式](#t01)

![T02 目标：坏文件名、清除旧来源和禁用的 Continue](prototypes/02-replacement-blocked.png)

<a id="t03"></a>

### T03 · 映射字段，确认封面和 Living Content

用三个 **Destination** 下拉项完成以下选择。H5 仅把 JSON 顶层字符串列入映射，对非标准键默认选 **Skip**。

| JSON 键 | Destination | 读回值 |
| --- | --- | --- |
| `character_title` | Name | Lantern Keeper |
| `short_bio` | Description | A night archivist who relights the lost route markers. |
| `world_note` | Skip | 源文件里的 Lower Lantern Pier 未导入。 |

核对自动填好的 Soul Name 与 Description，标签填写 `oc, lantern-pier`，Creator royalty 保留 5%。从封面控件选 `oc-wayfinder.png`，点 **Use this crop**，返回 T03 后能看到封面缩略图。裁切 **Cancel** 回 T03 重选。用 **Upload soul.md** 和 **Upload memory.md** 上传两份文档，核对各自文本框。技能包留空，Appearance mode 保持 **Use the uploaded cover**。[实测：原封面裁切控件](screens/02-cover-crop.png)

点底部 **Continue** 进入预览。姓名、封面、人格或创始记忆缺失时会留在 T03 补齐。**Change source** 或底部 **Back** 回到上传。画面较长，可点开原图看页末控件。[T04 预览](#t04) · [T02 上传](#t02) · [打开 T03 原图](prototypes/03-map-cover-living.png)

![T03 沿用：字段映射、封面、两份 Living Content 和继续按钮](prototypes/03-map-cover-living.png)

<a id="t04"></a>

### T04 · 审查将要发行的角色

查看角色封面、名称、简介、`lantern-keeper-oc.json`、OC Owner、5% 版税。展开 **Soul Character** 和 **Founding Memory** 逐份确认。保持 **List this Soul at launch** 未勾选。当前预览已经能读到这些值。目标画面加上字段映射摘要，可核对两条对应关系和一条跳过项。发现错误点 **Back** 回到映射。点 **Review fees & continue**，由 OC Owner 创建一笔待审批请求。[T03 映射](#t03) · [T05 审批](#t05) · [实测预览：展开两份文档](screens/04-preview.png)

![T04 目标：在原预览中补入源字段、目标字段与跳过项](prototypes/04-preview-mapping.png)

<a id="t05"></a>

### T05 · 分两段审批，查询原请求

在同一请求中先确认 **Review storage cost**（0.04 demo USDC），从 0/2 到 1/2，持仓尚无新 Soul。下一段 **Create Soul** 为 0.06 demo USDC。正常点 **Approve and continue** 即进入 T06。本次先点 **Cancel review**，回原页点 **Resume saved request → Resume original request**，储存回执和 1/2 进度仍在。接着选 **Sign · result unknown** 并提交，刷新仍显示 **Result unknown** 和签名引用。

在 **Market Buyer** 下打开同一请求，只看到切回准备钱包的提示。切回 **OC Owner** 后点 **Query original transaction**，原签名结算到同一个请求。如从页面离开，从 **Saved requests** 用准备钱包打开原请求。对于取消或拒签，用 **Resume original request** 回到未完成阶段。对于已签未知，先查询原交易。当前演示里 **Retry same request** 对未知状态不会重提签名。[T06 回执](#t06)

![T05 沿用：保留首段回执，查询已签但结果未知的发行](prototypes/05-issue-unknown.png)

<a id="t06"></a>

### T06 · 发行回执

同一请求到 **Import Soul · Success / 2 of 2 confirmed**。展开 **Review phases and receipts**，分别看到存储和发行回执。本次实跑点 **My Souls**。**View Soul** 可直接打开同一详情。若没到 2/2，从请求页继续恢复 T05。发行成功后 OC Owner 的持仓从 1 个变为 2 个，余额为 99.90 demo USDC，旧候选没有发行。[T07 My Souls](#t07) · [T08 角色详情](#t08) · [T05 审批与恢复](#t05)

![T06 沿用：两个阶段的回执，View Soul 与 My Souls](prototypes/06-receipt-success.png)

<a id="t07"></a>

### T07 · 在持仓里找到这次迁入的卡片

在 **My Souls → Owned** 找到 **Lantern Keeper**，持仓行显示原封面、Import 来源和 Soul ID。点该行的 **Manage**，核对回执里的 Soul ID。若找不到，用顶部钱包切回 **OC Owner**，再点 **Refresh**。也可从原请求的回执点 **View Soul**。[T08 角色详情](#t08) · [T06 回执](#t06)

![T07 当前 H5 实拍，Lantern Keeper 的 Import 来源、Manage 和 Sell](prototypes/07-my-souls.png)

<a id="t08"></a>

### T08 · 在同一 Soul 读回来源与角色

**Overview → Origin and identity** 的 **Import source** 为 `lantern-keeper-oc.json`。页首可核对 **Lantern Keeper**、已映射的简介与持有人 **OC Owner**。目标画面在 Overview 补 **Import field mapping**，用同一条发行记录显示两条映射和一条跳过项。映射区随持有人权限显示。原始 JSON 的完整内容留在用户的本地文件中，发行记录保留文件名和字段映射。

点 **Soul Character** 查看并下载 `soul.md`，点 **Memory** 展开创始记忆，点 **Overview** 回到来源和映射。点 **My Souls** 返回持仓。若角色内容受限，切回当前持有人 **OC Owner**。封面模式的 **Set up wardrobe** 可在日后给同一 Soul 加衣柜，本次迁移在角色读回结束。[T07 My Souls](#t07)

![T08 目标：在同一 Soul 的 Overview 显示文件名和字段映射](prototypes/08-overview-mapping.png)

用同一组输入和相同 Soul ID 重建发行后账本，在独立会话补验详情、人格下载、记忆与手机显示。复验使用发布包里的原方形封面，桌面主线的真实上传裁切见 T03。[详情与手机断言记录](fixtures/readback-check.json)

![手机实测：打开同一 Soul 的 Soul Character 并读到上传的人格](screens/08-mobile-character.png)

## 原版和 H5 对照

| 路径 | 原版 UI 与解析 | H5 v1.4.0 |
| --- | --- | --- |
| 导入入口 | 手册 I01–I04、原 `/import → /import/upload → /import/map`。从 **Local File → Next: Upload File** 进入。上传接受 `.json/.md/.txt/.character`，原解析器把 Markdown 标题拆为字段，将 `.character` 作为 JSON，并能展开部分嵌套键。原入口大小上限为 15 MB。 | **Source format** 仅 JSON file 和 CSV row。JSON 文件控件的 accept 为 `.json`，导入解析上限 1 MiB，只映射顶层文本。Living Content 可单独传 Markdown。 |
| 换坏档 | 原上传页成功条件包含当前文件与解析结果且无解析错误。解析失败后返回上传状态，**Review Fields** 不可用。 | 从已有有效文件替换为无效 JSON 时，旧文件名、旧解析提示和 Continue 保持有效。 |
| 回读映射 | 原入口的字段建议和来源摘要依据原文件解析。 | 预览与详情显示源文件名，已映射值可读，映射键值仅在本地账本。T04/T08 补上 UI 溯源。 |

原版基线 `0cfb60a29b2b378dd9fbf31970b324b2ef2e301e`。工作区证据位于 `output/user-guide-confirmed-ui`，对应 `screens/im14-source-actions.png`、`im16-invalid-file.png`、`im17-parsed-actions.png`，以及 `baseline/so-exact/web/app/import/upload/page.tsx` 和 `web/lib/import/file-parser.ts`。另用原版组件的本地浏览器页面分别上传 Markdown 与嵌套 JSON 的 `.character`，两份均解析出 2 个字段并打开映射页。[原版入口复验记录](fixtures/original-format-check.json) · [SOURCES.md](../../../SOURCES.md)

## 成功与恢复验收

| 验收项 | 预期与实测 |
| --- | --- |
| 防止串档 | 首次坏档没有进入映射，通过。替换已解析旧档时必须阻断继续，发布版未通过，T02 给出目标行为。正式请求实际使用修正后的新源。 |
| 发行与恢复 | `REQ-00101` 的存储回执 `REQ-00101/1/1` 保留，查询发行签名 `REQ-00101/2/1` 后生成一个 `SOUL-00102` / `OC-00102`，只扣两段费用。异钱包不能继续该请求。 |
| 同一角色与溯源 | 发行回执、My Souls 卡和详情使用同一 ID。详情显示同一文件名及映射后的 Name、Description。浏览器账本保留三条选择，包括 Skip。界面内查阅映射关系待补，见 T08。 |
| 内容权限 | OC Owner 读回上传的人格与创始记忆，可下载原人格文本。Market Buyer 不具备该私有角色正文的读取权限。 |
| 窄屏 | 390 × 844 手机模拟，从 My Souls 打开同一角色，核对来源文件名、角色正文及刷新后的显示。[手机实证](screens/08-mobile-character.png) |
