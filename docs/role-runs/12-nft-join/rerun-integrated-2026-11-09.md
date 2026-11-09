# 12 · Personal Join 集成候选复跑 · 2026-11-09

**结论：桌面和 390 px 主线通过，320 px 关键屏通过。** 两次确认后，原回执打开唯一的 `SOUL-00102`。刷新后仍可从详情核对 `NFT-STARFARER-001`、`Personal Join` 和 NFT Holder，并读回本次填写的人格和创始记忆。错钱包、返回、重复进入、拒签、未知后查询及 12 → 10 交接均已跑通。**界面验收仍有缺口**：两次签名前及成功回执都不能直接核对原 NFT ID，签名未知时页面仍提供一个无效果的重试动作。

## 冻结版本与入口

基线为 `e272e25c77d5982c87e3b03c18e0b6afb172f670`。约定的 [8759 角色入口](http://127.0.0.1:8759/journeys/index.html#12-nft-join) 首次返回两份匹配的文件。浏览器启动前二次核对发现入口 HTML 已变为 `4ac01a86cf7a8f0c070330648b143e97ad948037fd777b2b447598caf8d0ca08`。因此从同一冻结包的只读副本 `preview-reviewed-e272e25-frozen` 在 8812 提供文件，浏览器从 [8812 角色入口](http://127.0.0.1:8812/journeys/index.html#12-nft-join) 的 **打开 H5 起点** 实际进入。未使用上一轮 v1.4.0 替代。 [角色入口实测](screens-integrated-2026-11-09/01-integrated-role-entry.png)

| 8812 实际响应 | HTTP | SHA-256 |
| --- | --- | --- |
| `/journeys/index.html` | 200 | `2d5c76e952445f9014d5066ed06f11e0513243f8f2f78d88c6a7820ae16683fb` |
| `/app.js` | 200 | `5bbd450ddd3c977b6ca2c5f067bf6ee0f89761112d4d7368f0c985441151b687` |

样式、目录 JSON 和清单的 HTTP 响应也匹配冻结记录。四个 Chromium 上下文各从空账本启动，分别用于 1440 × 1000 主线、390 × 844 主线、320 × 740 关键屏和 1440 恢复分支。目录入口打开 `/?journey=12-nft-join#/so/create/join`，预选 **NFT Holder**，并从 URL 消耗场景参数。各上下文独立起算演示编号。

## 对照原件与目标图

目录的 8 步前进与返回均有实际导航，8 张图片成功加载，标记为「目标画面」，且逐一与本角色 [上一轮目标原图](journey.md#逐屏走法) 按字节一致。下面对照冻结候选实际 UI 和原手册 P01–P18。目录中审核、恢复、回执的单步入口都指向 **Saved requests**，结果单步指向 **My Souls**，须沿用自己的账本和请求。 [原手册画面索引](../../../v3-index.json)

| 对照 | 这轮实际动作与结果 | 实测画面 |
| --- | --- | --- |
| **T01** · 原件 P01 | 先打开集成角色入口，再回 Soulidity 首页。桌面点 **+ New → Personal Join**，390 和 320 由 **Open menu → Expand to Soul** 进入。两路均落在 `#/so/create/join`。 | [集成入口](screens-integrated-2026-11-09/01-integrated-role-entry.png) · [390 原导航](screens-integrated-2026-11-09/390-mobile-menu.png) |
| **T02** · P02–P03 | 桌面主动断开钱包，再接 **OC Owner**，两种状态都无可选 NFT 和继续按钮。切回 **NFT Holder**，在钱包弹窗核对 `0xb2b2b2b2…b2b2b2`。未选先点继续会拦截，错误搜索无结果，按 ID 搜到并选中 **TINY Starfarer Original** 后能继续。卡片显示名称、ID 和勾选，仍缺目标图的持有人提示，先前的「请选择」提示也会暂留。 | [错钱包](screens-integrated-2026-11-09/02-wrong-wallet.png) · [选中后旧提示](screens-integrated-2026-11-09/03-original-nft.png) · [320 选择](screens-integrated-2026-11-09/320-select.png) |
| **T03** · P04–P05 | 直接填写 **Soul Character**，上传只含创始记忆的 `memory.md`，保持原图。**Back → Continue** 仍是已选 NFT 和两段内容。页面尚无目标图的原 NFT 与钱包摘要，上传后能看到已读正文，文件控件本身回到空状态。 | [Living Content](screens-integrated-2026-11-09/07-living-content.png) |
| **T04** · P06–P07 | **Ready to Join** 显示 `Path = Personal Join`、`Owner = NFT Holder`、`Original NFT = NFT-STARFARER-001`。回编辑再继续保留内容。现有 Owner 字段未区分原 NFT 持有人与待创建 Soul 的持有人，且无目标图的原持有人地址。点 **Review fees & continue** 才建立未付请求。 | [关联预览](screens-integrated-2026-11-09/08-preview.png) |
| **T05** · P09、P11 | 同一 `REQ-00101` 先走 **Review storage cost**，后走 **Issue Soul layer**。发行审核展开 **Review phases and receipts** 可见已付的存储回执。两段的 **Target** 都只写 `TINY Starfarer`，签名前无法在当前审核页核对原 NFT ID。 | [发行审核与存储回执](screens-integrated-2026-11-09/04-issuance-review.png) · [320 发行审核](screens-integrated-2026-11-09/320-issue.png) |
| **T06** · P10、P13、P15–P16 | 拒签后按 **Resume original request** 继续发行。签后未知时回原页、刷新、从 **Saved requests** 重新进入，仍是原请求和原签名引用。**Query original transaction** 取回回执。目标图只保留查询，现有候选仍显示无效果的 **Retry same request**，停止重试也会被门槛拦截。 | [签后未知](screens-integrated-2026-11-09/09-unknown.png) |
| **T07** · P08、P18 | 回执显示 `2 of 2 confirmed`、`SOUL-00102`、`OC-00102` 和两笔确认。**View Soul** 打开同一对象。回执还缺目标图中的原 NFT ID 和原持有人，须打开详情才可核对关联。 | [完成回执](screens-integrated-2026-11-09/05-receipt.png) |
| **T08** · P08、P18 | 刷新 **Overview** 后，顶部保留当前持有人，在 **Origin and identity** 核对原 NFT ID，切 **Soul Character** 和 **Memory** 读回两段本次文本。详情缺目标图的直接回执按钮，现有返回路径为 **Saved requests** 或再次进 Join 后点 **Open latest result**。 | [刷新后同一 Soul](screens-integrated-2026-11-09/06-soul-after-refresh.png) · [390 记忆读回](screens-integrated-2026-11-09/390-memory-readback.png) |

## 状态、权限与交接

- **状态与资产去向。** 预览发起请求时为 0/2、余额 100.00 demo USDC。存储回执 `REQ-00101/1/1` 确认后为 1/2、余额 99.96，无关联 Soul。发行回执 `REQ-00101/2/1` 确认后为 2/2、余额 99.90，只新增一个 Soul。账本关联为 `NFT-STARFARER-001 → SOUL-00102 → STATE-00102`，持有人为 `nft`、持有期 `0`、未挂牌。原图仍是 Starfarer 样例图，原 NFT 按演示归属继续在 NFT Holder。刷新、回执重开和再次进入 Join 都读到同一关系，重复进入增加 0 个请求、0 费用、0 个 Soul。
- **返回与恢复。** 存储审核点 **Cancel review** 为 0/2，点 **Return to original page → Resume saved request** 可回原请求。存储确认后选择 **Decline signature**，发行未扣款，已有存储回执保留。再次进入发行并选择 **Sign · result unknown** 后停在 1/2，原签名引用为 `REQ-00101/2/1`。用原钱包查询一次，恢复为 2/2；存储引用和发行签名引用都未变，余额为 99.90，只创建一次。OC Owner 的 **Saved requests** 为空，直达请求必须切回准备钱包。在结果的 **Memory** 页切为 OC Owner，正文及追加动作均不可见。
- **12 → 10 交接。** 在角色 12 的「核对同一 Soul 和原 NFT」点「自用 OC 养成者 · 继续管理关联 Soul」，抵达角色 10 的 wardrobe 步。该步打开 `#/so/mine` 并保留 **NFT Holder**。**Manage → Wardrobe** 到 `#/so/soul/SOUL-00102/wardrobe`，出现 **Set up wardrobe**。原图模式的 Soul 此时尚未启用衣柜，交接保留同一 ID 和持有人。 [交接实测](screens-integrated-2026-11-09/10-handoff-same-soul.png)
- **屏宽。** 390 实跑至两段确认、详情刷新和内容读回。320 补查目录、手机菜单、钱包弹窗、选 NFT、内容、预览及两段费用，执行到发行审核。所查画面的页面宽度分别等于 1440、390 或 320 的视口宽度，无整页横向溢出。各运行无浏览器页面或控制台错误。

## 待验收项

| 缺口 | 可复现路径 | 通过标准 |
| --- | --- | --- |
| **签前与回执缺关联身份** | 选 `NFT-STARFARER-001` 后走到存储审核、发行审核和成功回执。前两页只出现通用目标名，成功页只有 Soul/OC ID。 | 两个确认页各自显示完整原 NFT ID 和原持有人/准备钱包，发行页可读到同一请求下已确认的存储；回执同时显示原 NFT ID 与新 Soul ID，**View Soul** 打开的详情与两端 ID 一致。 |
| **未知状态存在无效果动作** | 先确认存储，发行选择 **Sign · result unknown**，点 **Retry same request** 后原状态、签名引用、确认数和余额均不变，且无推进反馈。 | 未知时突出 **Query original transaction**，重签或停止动作不可用并说明条件。刷新仍能从原钱包取回原请求。查询确认只增加一个发行回执和一个 Soul。 |
| **选择与填表的反馈不完整** | 未选时点 **Continue**，再选正确 NFT。旧提示仍留在勾选卡下，卡片无程序可读的选中态；继续到内容页后看不到原 NFT ID。上传记忆后可读正文，文件输入显示空。 | 选中时清除旧错误，选中态对辅助技术可读。选择和内容页明确显示同一原 NFT 与持有人，文件读入后有成功反馈，返回仍保留选择和两段内容。 |
| **详情回执需经中转** | 刷新 **Overview**，原 NFT 在 **Origin and identity** 中，原回执须从 **Saved requests** 或 Join 再找。 | 同一详情可直接定位原 NFT 及其持有人，并用 **Open original Join receipt** 打开同一请求。 |

本轮完成的是 H5 演示环境验收。真实链上持有查询、真实签名、转手后持有人规则以及原件 P12、P14、P17 的专项失败、到期或密文导出不在本轮实测范围。旧旅程、旧截图与共享候选均保留。
