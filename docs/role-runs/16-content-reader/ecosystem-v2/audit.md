# 16 · 第一轮实走与边界核对

## 构建和复现

管理基线 `0b3cfce9846f7b82834777f15490f33134bb15ab`。本轮使用 H5 产品包 `05c0cea16454531ff5a633e914e33830e9aaf287`，发布记录 `cc5cf99`。从同一已校验包的只读 `preview` 目录在 8846 提供静态文件。每组从角色入口打开真实 H5 场景，以新隔离 Chrome 上下文实走，使用页面钱包选择和真实表单。Sprite 用包内原 PNG 和配置分别提交两个文件名与权限策略，下载后检查文件字节；测试数据留在各自模拟账本。

- HTTP 200，`app.js` SHA-256 `7fffc3ae87fc4492d6b918b9573d908a128b7a6d795853acf499ec94b69873ca`。
- HTTP 200，`journeys/index.html` SHA-256 `2d5c76e952445f9014d5066ed06f11e0513243f8f2f78d88c6a7820ae16683fb`。
- 角色目录 SHA-256 `917c3c878cd898932c4a013f4c25a80a9e3c07d95bb48a3db5796788a427c9b8`。用桌面逐步加载目录中原有 9 帧，8 张旧设计图和 1 张 Memory 原实测参考与其历史文件字节一致。本轮行为证据来自新截取的 `screens/h5`，设计重现和缺口样例在 `screens/design`。
- 1440 × 1000、390 × 844 各走 Character 付费、取消、拒签、签后未知、正确钱包查回、同页实际下载、Memory 授权和分别撤销。320 × 740 独立走正常批准、下载、时钟到期及过期回执。另开上下文验证公开和私有 Sprite、按组撤销、错根／Kind、重购、无期限、换手与报价边界。 [H5 场景](http://127.0.0.1:8846/journeys/index.html#16-content-reader) · [入口实测](screens/h5/i01-role-entry-1440.png)

本机从 `soulidity 合约/output/role-audit-worktrees/site-coordination/outputs/h5-18-owned-trade-05c0cea` 复现时运行以下命令，并核对上述两个 HTTP 指纹。

```sh
python3 -m http.server 8846 --bind 127.0.0.1 --directory preview
```

## 首轮结果

| 场景 | 本轮结果 | 证据 |
| --- | --- | --- |
| C02.01–.03 公开／受保护 | 匿名仅见公开 Sprite，实际下载 PNG 892822 字节和配置 214 字节；私有 V1 不出现。公开的第二次提交 `SPRITE-00104` 被标成 V1。匿名点受保护 Character 的报价先开钱包选择，正文不可见。 | [公开列表](screens/h5/h01-public-version.png) · [打开器](screens/h5/h02-public-open.png) · [钱包选择](screens/h5/h20-anonymous-wallet-gate.png) |
| C02.04 公开与私有报价同时存在 | Access 的 Sprite 行为 `Paid access available`，切 Sprite 只见公开文件，1.00／12 h 购买入口消失。由持有人另授予 Sprite 后，Market Buyer 可打开和下载私有 V1。 | [无购买入口](screens/h5/h12-public-hides-private-offer.png) · [私有版本实际打开](screens/h5/h13-authorized-private-sprite.png) |
| C04.01–.08 授权、隔离、期限、换手 | 单项 Character Grant 后下载 843 字节；同钱包去 Starfarer/Character 或 Wayfinder/Memory 锁定。Revoke Docs 将 Character 和 Memory 从一条多项 Grant 移除，Sprite 保留。另一单项 Character 到期后原页锁定。独立 Memory Grant 读回起始记忆且无追加。错钱包正文和下载消失；切回恢复。另做 NFT Holder 按 12.00 买入同一 Wayfinder，owner 代际 0→1，旧 grants/quotes 清空，Market Buyer 原付费收据仍为一张，原付款余额为 98.00。 | [Character 审核](screens/h5/h14-character-grant-review.png) · [剩余 scope](screens/h5/h03-scope-owner.png) · [错根](screens/h5/h04-wrong-root.png) · [错钱包](screens/h5/i12-wrong-wallet-1440.png) · [390 Memory 读回](screens/h5/i10-read-authorized-memory-390.png) · [换手锁定](screens/h5/h09-new-epoch-locked.png) |
| C07.01–.04 付款及恢复 | Character `REQ-00101` 的同一签名和回执均为 `REQ-00101/1/1`。拒签、取消、签后待查都未扣款，待查刷新和重开仍为原单；切错钱包只见门禁，切回从 Saved requests 查询一次并确认。成功后买家余额 100.00→98.00，持有人收益 +1.95，协议 +0.05，一条买家活动、一张收据。Owned (0) 及 Pack (0)，Wayfinder 所有者和挂牌原值。Character 直接回原页下载；Memory 独立购买后展开正文。 | [320 报价](screens/h5/i03-quote-320.png) · [桌面最终审核](screens/h5/i04-final-wallet-review-1440.png) · [390 签后查回](screens/h5/i05-recover-original-390.png) · [成功回执](screens/h5/i06-receipt-1440.png) · [390 下载](screens/h5/i07-reader-download-390.png) · [Memory 使用](screens/h5/h07-paid-memory.png) |
| C07.05–.07 失败、先获 Grant 与错请求钱包 | Memory 模拟确认失败余额 100.00、零收据；恢复后以原请求的第二次尝试确认，唯一收据 `REQ-00102/1/2`。另一轮在待签 Character 时先由持有人授予该 Kind，原付款以 `This wallet already has access to this content.` 失败，余额 100.00，受邀者已可下载。NFT Holder 的原买家待查请求不可见。 | [确认失败](screens/h5/h06-confirmed-failure.png) · [已获权拒付](screens/h5/h10-already-access.png) · [原门禁重现](screens/design/d24-wallet-request-gate.png) |
| C08 有效访问、重叠和撤价 | 刷新、重开回执、下载均未再次结算。Memory 手动授权与付费并存，撤手动授权后付费仍可读。持有人撤价不撤既有付费，等到期限后才锁。另用 No expiry Character 推进 48 h 并刷新，仍可下载且没有重复购买入口。真实索引、存储和版本策略列为候选待验。 | [独立权限行](screens/h5/h18-overlap-grants.png) · [撤价后到期](screens/h5/h08-expired-no-offer.png) |
| C10 定价和旧报价 | 持有人改 2.00／24 h 至 3.00／12 h，原请求在打开时已无批准入口且零扣款，`Review updated quote` 后生成新审核。同值撤价重发未改变 H5 的比对字段，旧请求 `REQ-00101` 仍成交、余额 98.00。 | [定价](screens/h5/h05-owner-pricing.png) · [旧报价门禁](screens/h5/i11-stale-quote-1440.png) · [3.00／12 h](screens/h5/h21-updated-character-quote.png) · [同值重发错误成交](screens/h5/h11-same-value-old-paid.png) |
| C15 到期与回访 | 320 px 页内时钟过期后正文和下载收回；历史回执仍标 `Read unlocked content`，实际进入锁定页。Memory 1.00／1 h 到期且无报价时没有新购买。再发布 1.25／2 h，主动签新 `REQ-00109` 后读回原 Memory。余额 100→99→97.75，两张对应各自付款的独立收据。另以 390 px 保存原 soul.md 到独立本地文件，撤销后该文件仍为原 843 字节，网页的新下载已受限。 | [320 原页到期](screens/h5/i08-expired-in-place-320.png) · [无报价](screens/h5/h08-expired-no-offer.png) · [新报价](screens/h5/h15-repurchase-memory-quote.png) · [新回执](screens/h5/h19-repurchase-memory-receipt.png) |

本轮 Character 下载 SHA-256 为 `ab11f5912af5c3eea91c8520180e237a8a2e0ac20a2870e8af0967ed00523716`，三种宽度下载字节与页内正文一致。付费、授权及跨角色接续均发生于本轮 H5 模拟账本，不能用于确认真实钱包交易。

## 图与操作核对

逐条比较原件、H5 实测和补图。原件 `so05-grants.png` 的授权、付费配置和恢复分别保留，`so06-open-character.png` 关注先验权再打开文档，`so07-memory-expanded.png` 关注展开并读取相应版本。目标状态在真实 05c0cea 页面结构里用临时 DOM 补标签、按钮和确认字段，不改变产品源码。界面已经复用原 Soul 封面、钱包、Access、钱包审核、下载和回执样式。用 Chrome 在 1440、390、320 px 分别打开原型的 35 个情境、106 个步骤，逐图解码并核对页面无横向溢出。三个宽度均从付费入口点至签后未知、查询、回执与下载结果。

[逐屏差异](journeys.md) · [需要独立验证的门禁](handoff.md)
