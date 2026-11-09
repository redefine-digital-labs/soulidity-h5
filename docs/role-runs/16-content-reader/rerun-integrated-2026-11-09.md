# 16 · 获权或付费的内容读者 · 冻结候选复跑

**2026-11-09，莫斯科时区。两条路线都走到使用结果，未发现阻断。** Market Buyer 付费后返回同一 Wayfinder Character 页阅读并实际下载。Maker Creator 单独授予 Memory 后，Market Buyer 在同一 Soul 展开起始记忆。付款、权限、请求隔离、资产去向和过期收回均通过。目标图中关于报价提示、原请求入口、回执及过期状态的几处交互仍有差异，见下文。

## 入口和冻结版本

- 冻结提交 `e272e25c77d5982c87e3b03c18e0b6afb172f670`。最初在 [8759 角色入口](http://127.0.0.1:8759/journeys/index.html#16-content-reader) 核对 HTTP 200、入口和应用指纹，点 **打开 H5 起点** 进入 Market Buyer 的预置报价。随后 8759 仍返回 200，但入口 HTML 指纹变为 `4ac01a86cf7a8f0c070330648b143e97ad948037fd777b2b447598caf8d0ca08`，应用指纹未变。
- 完整复跑从 [8816 冻结角色入口](http://127.0.0.1:8816/journeys/index.html#16-content-reader) 开始。由 `soulidity-h5-preview.tar.gz` 解包到独立临时目录，只提供静态文件。归档 SHA-256 为 `d26eaf114500c55c7710cd5a1de05becfbcb96d468a1e12589af8c1cb2a08bf3`，与冻结清单一致。
- Chrome 的三个视口均实际收到 HTTP 200。入口 HTML SHA-256 为 `2d5c76e952445f9014d5066ed06f11e0513243f8f2f78d88c6a7820ae16683fb`，应用 SHA-256 为 `5bbd450ddd3c977b6ca2c5f067bf6ee0f89761112d4d7368f0c985441151b687`。每个视口用全新隔离上下文，从角色页点击真实起点链接，未导入上一轮账本。1440 和 390 各走完整付费与授权撤销；320 补走正常批准、回执、下载、到期及历史回执。
- 角色页逐一点开 9 个步骤，验证 8 张目标图和原有 Memory 读回图均可解码，且与本角色已提交图像字节一致。原件对照 v3 手册 J33/J34、`so05-grants.png`、`so06-open-character.png`、`so07-memory-expanded.png`。原件中的按范围授权、付费配置和原请求回查分别对应候选的 **Access** 和 **Saved requests**。原件的链上授权及加密正文属于不同执行环境，本轮验收是候选的浏览器模拟流程。 [原件索引](../../role-images/J33.jpg) · [上一轮旅程和原目标图](journey.md)

[实测角色入口](screens/rerun-integrated-2026-11-09/i01-role-entry-1440.png)

## 付费路线 · Character

| 步骤 | 实测动作与结果 |
| --- | --- |
| 1 · 锁定内容 | 点角色页 **打开 H5 起点**。实际进入 `#/so/soul/SOUL-WAYFINDER/character`，已连接 **Market Buyer**，余额 100.00 demo USDC，原请求与授权均为空。Character 正文和下载受限，预置 **Buy reading access · 2.00 demo USDC**。同页上方 12.00 的 **Buy Soul** 是独立入口。 [受限内容](screens/rerun-integrated-2026-11-09/i02-locked-character-1440.png) |
| 2 · 报价和最终签名 | 在 **Review paid reading access** 核对 TINY Wayfinder、**Soul Character**、**24 hours**、**2.00 demo USDC**，其中协议费 0.05。**Cancel** 关闭报价且账本一致。重新打开并点 **Prepare access request**。最终签名屏显示 Market Buyer、`SOUL-WAYFINDER`、`character`、24 小时和金额，待签请求为 `REQ-00101`。 [320 报价](screens/rerun-integrated-2026-11-09/i03-quote-320.png) · [最终签名](screens/rerun-integrated-2026-11-09/i04-final-wallet-review-1440.png) |
| 3 · 原请求恢复 | 在 1440 和 390 先做取消及拒签，均可恢复同一 ID，余额 100.00、零收据。再选 **Sign · result unknown**，显示原签名 `REQ-00101/1/1`。**Retry same request** 仍停在待查；回 Character 重走 **Buy reading access → Prepare access request** 也只打开原 ID。切 **NFT Holder**，原请求页只提示切回准备钱包，Saved requests 也不列此单。切回 **Market Buyer → Saved requests** 打开原 ID，点 **Query original transaction**。 [390 原请求待查](screens/rerun-integrated-2026-11-09/i05-recover-original-390.png) |
| 4 · 回执与同页使用 | `REQ-00101` 变为 1/1 确认，收据引用仍是 `REQ-00101/1/1`。刷新并从 **Saved requests** 重开后，付款和授权快照一致。点回执主按钮 **Read unlocked content**，准确回到 `#/so/soul/SOUL-WAYFINDER/character`。读 Identity 和 Core Truths，点 **Download soul.md**，浏览器保存 843 字节，和页面正文及账本原文一致。320 视口另用 **Approve and confirm** 完成正常签名并下载。 [回执](screens/rerun-integrated-2026-11-09/i06-receipt-1440.png) · [390 下载](screens/rerun-integrated-2026-11-09/i07-reader-download-390.png) |
| 5 · 付款、范围和资产 | 同笔请求、收据和买家活动各 **1**。余额 **100.00 → 98.00**，Maker Creator 待提收益 +1.95，协议 +0.05 demo USDC。钱包取得 `GRANT-00102`，仅 `character`，以确认时间起算 24 小时。Access 中仅 Character 为 Granted，Memory、Append Memory、Skills、Sprite、Audio 均 Restricted；打开 Memory、Skills 和 Sprite 仍受限。换 NFT Holder 立即隐藏 Character 正文和下载，换回恢复。My Souls 为 **0 个 Soul／0 个 Pack release**，Wayfinder 仍归 Maker Creator，持有期为 0、挂牌为 12.00。 |
| 6 · 到期和回执 | 在 320 保持同一 Character 路由，推进浏览器虚拟时钟到到期后约 1.5 秒，无需刷新即隐藏正文和下载。原报价恢复可用；刷新和重开回执均保留原付款记录。历史回执仍显示 **Read unlocked content**，点击后进入已经锁定的 Character。 [320 到期原页](screens/rerun-integrated-2026-11-09/i08-expired-in-place-320.png) |

三种视口下载同一份文件。文件 SHA-256 为 `ab11f5912af5c3eea91c8520180e237a8a2e0ac20a2870e8af0967ed00523716`。

## 直接授权路线 · Memory

1. 在同一 H5 账本从 **Market Buyer** 切到 Wayfinder 当前持有人 **Maker Creator**。进入 **Access → Grant access**，点 **Use Market Buyer address**，只勾 **Memory**，留空 Expiry。签名前核对 `SOUL-WAYFINDER`、收件地址 `0xd4d4…d4d4`、`memory`、**No expiry**、0.02 demo USDC。签完 `REQ-00103`，Access 出现单独的 `GRANT-00104`，读者余额仍为 98.00。 [390 授权审核](screens/rerun-integrated-2026-11-09/i09-memory-grant-review-390.png)
2. 在 1440 也走了角色目录的 **持有人直接授予 Memory 读取 → 内容读者 · 打开已授权的 Memory → 打开此步的 H5 入口**。新标签直接打开同一 `/memory`，沿用账本和当前 Maker Creator 钱包。按步骤提示切回 **Market Buyer**，展开 **Founding memory**，读到 Emerald Matrix 正文。390 在同一 H5 标签切钱包后点 Memory，结果相同。读者有展开/收起，界面没有追加操作或 Memory 下载。 [390 读回 Memory](screens/rerun-integrated-2026-11-09/i10-read-authorized-memory-390.png)
3. 持有人撤销 Memory 记录（**Revoke all**，`REQ-00105`）。切回读者，Memory 重新锁定，付费 Character 仍可读。持有人再对 Character 点 **Revoke purchaser access**（`REQ-00106`）。切回读者，Character 正文和下载都消失，报价可重审，买家余额仍 98.00，原收据一张。Memory 的 **No expiry** 表示无定时到期，仍可由持有人撤销。

## 报价更新和窄屏

撤销后，1440 下以买家准备旧报价 `REQ-00107`，切 Maker Creator 在 Access 把 Character 报价从 2.00／24 小时改到 3.00／12 小时并签 `REQ-00108`。切回买家批准旧报价，出现 **The access quote changed.**，买家仍为 98.00，旧请求零收据。点 **Review updated quote** 返回同一 Character 并归档旧请求。重新报价生成 `REQ-00109`，待签数据为 3.00／12 小时；保留待审，避免另做一次购买。 [旧报价失败及更新入口](screens/rerun-integrated-2026-11-09/i11-stale-quote-1440.png)

| 视口 | 关键操作验证 |
| --- | --- |
| 1440 × 1000 | 角色目录 9 步与同 Soul 的 Memory 交接，付费、取消、拒签、查回、下载、授予、撤销及报价更新。 |
| 390 × 844 | 付费查回、下载、独立授权和两项撤销。报价、签名、查询、回执和下载都能滚动到并点击，页面宽度为 390 px。 |
| 320 × 740 | 付费报价、签名、回执、下载和到期锁定。报价弹窗横向边界 x=14–306，准备按钮 x=30–216，页面宽度为 320 px。 |

## 逐图验收与待对齐项

| 目标／原件 | 候选结果 | 可复验的验收条件 |
| --- | --- | --- |
| [P01 入口](prototypes/p01-locked-character-offer.png) | **主线通过，提示有差异。** 原页可买，时长进入弹窗才出现。签后未知时原页仍呈现购买按钮。 | 受限卡片显示当前钱包和该项时长。已有同钱包、同 Soul、同内容的未结请求时，原页直接提供打开原请求的入口，命中原 ID。 |
| [P02 报价](prototypes/p02-review-reading-quote.png) | **核价通过，条款有差异。** 报价只显示 Soul 名、内容名、费用、协议费和 24 小时。Soul ID、付款钱包、确认起算和撤销条款在报价弹窗缺失。 | 在准备请求前同屏核对对象 ID、付款钱包、总价和确认起算的有效期，并说明持有人可撤销以及撤销后的付款处理。 |
| [P03 签名](prototypes/p03-wallet-signature.png) | **通过。** 最终签名前已补 `Object ID`、`Content scope`、`Duration`，金额、钱包和范围与原报价一致。报价更新后旧请求会失败并提供直接重审。 | 批准前保持这些字段可见；旧报价失败时零扣款、零收据，只能在新报价明确确认后付款。 |
| [P04 待查](prototypes/p04-recover-original-request.png) | **账本通过，恢复按钮有差异。** **Query original transaction** 可完成回读；同屏仍有 **Retry same request** 和 **Stop retrying request**。实点 Retry 停在待查且账本一致。 | 保持原签名引用和原请求可回查。查询完成前聚焦查询，其他操作应明确其可用条件。 |
| [P05 回执](prototypes/p05-receipt-to-content.png) | **回跳通过，摘要有差异。** 主按钮 **Read unlocked content** 已直达原内容。回执摘要列 Soul/OC ID，支付额在展开的阶段记录，未显示内容范围与到期时间。 | 摘要显示交付的内容、付款钱包、已付总额、到期时间；回执历史可展开核对原引用。 |
| [P06 阅读下载](prototypes/p06-read-and-download.png) | **使用通过，状态说明有差异。** 正文和文件一致，Character 区域没有有效期或原回执入口。原 `so06-open-character.png` 也强调打开文档前重新检查访问权限。 | 在同页显示当前钱包的有效期及对应回执入口，读取或下载前检查当前权限。 |
| [P07 授权](prototypes/p07-holder-grants-memory.png) 与 [E07 Memory 读回](screens/e07-memory-after-grant.png) | **通过。** 延续原 J33/J34 的授权和报价分区，单勾 Memory，持有人签名，接收钱包在同一 Soul 读回。 | 核对地址和单一范围；读回与追加分开；撤销这条授权只关闭 Memory。 |
| [P08 到期或撤销](prototypes/p08-expired-access.png) | **权限通过，状态和历史按钮有差异。** 到期和撤销均重新锁定；原页显示通用受限提示，历史回执仍标为 **Read unlocked content**。 | 在受限页区分到期与撤销，当前有报价时提供重审和原回执入口；历史回执的内容按钮应反映当前权限。 |

范围限于角色目录的模拟钱包和本地账本。使用 **付费 Character** 和 **直接授权 Memory** 两条路线；未另购 Memory 或发起真实链上交易。
