# 16 · 逐屏旅程与交互

旧主编号保留，点开子编号可从该情境逐屏点阅。每屏附环境标记。原型的按钮链接展示目标和结果；要实际发起操作，先从冻结 H5 场景起点进入，再走文中站内路由。

[可浏览原型](prototype/index.html) · [冻结 H5 场景](http://127.0.0.1:8866/journeys/index.html#16-content-reader) · [覆盖判断](coverage.md) · [交接和独立复验](handoff.md)

- [C02.01 · 匿名读公开 Sprite 并取出配对文件](prototype/index.html#C02.01/1)
- [C02.02 · 公共身份可见，保护正文按当前报价引导](prototype/index.html#C02.02/1)
- [C02.03 · 公开历史保留真实版本编号](prototype/index.html#C02.03/1)
- [C02.04 · 同时有公开 Sprite 和私有 Kind 报价](prototype/index.html#C02.04/1)
- [C04.01 · 收到 Character 限定读取并下载](prototype/index.html#C04.01/1)
- [C04.02 · 收到 Memory 读权并读到起始记忆](prototype/index.html#C04.02/1)
- [C04.03 · 受邀读私有 Sprite 或其他已配置 Kind](prototype/index.html#C04.03/1)
- [C04.04 · 同一钱包用错 Soul 或 Kind](prototype/index.html#C04.04/1)
- [C04.05 · 错钱包、断连或网络变化后回到正确读权](prototype/index.html#C04.05/1)
- [C04.06 · 旧版本或错误根引用不能串读](prototype/index.html#C04.06/1)
- [C04.07 · 手动 Grant 到期或部分撤销](prototype/index.html#C04.07/1)
- [C04.08 · Soul 换手导致旧 Grant 不再生效](prototype/index.html#C04.08/1)
- [C04.09 · 成交后新持有人向原读者重授 Memory](prototype/index.html#C04.09/1)
- [C04.10 · 同一 Soul 的内容付款、Pack 交付与历史回执](prototype/index.html#C04.10/1)
- [C07.01 · 首次购买 Character 并在同页实际下载](prototype/index.html#C07.01/1)
- [C07.02 · 单独购买 Memory 并打开起始记忆](prototype/index.html#C07.02/1)
- [C07.03 · 报价取消、钱包审核取消或拒签](prototype/index.html#C07.03/1)
- [C07.04 · 签后结果未知，从原请求查询并回同内容](prototype/index.html#C07.04/1)
- [C07.05 · 确认失败或支付不足，保持零交付](prototype/index.html#C07.05/1)
- [C07.06 · 付款准备后获得同项 Grant，抑制重复购买](prototype/index.html#C07.06/1)
- [C07.07 · 打开另一钱包的待查／待签请求](prototype/index.html#C07.07/1)
- [C07.08 · 用加密备份跨浏览器恢复原阅读请求](prototype/index.html#C07.08/1)
- [C08.01 · 有效付费回访直接读取，仍可查原凭证](prototype/index.html#C08.01/1)
- [C08.02 · 改价或撤下报价后仍用未到期内容](prototype/index.html#C08.02/1)
- [C08.03 · 已持无定时到期读权](prototype/index.html#C08.03/1)
- [C08.04 · 独立授权与付款重叠，历史版本单独校验](prototype/index.html#C08.04/1)
- [C08.05 · 已确认付款但读回或存储服务尚不可用](prototype/index.html#C08.05/1)
- [C10.01 · 当前持有人按 Kind 发布或调整报价](prototype/index.html#C10.01/1)
- [C10.02 · 撤下新报价并保留已购访问和收款](prototype/index.html#C10.02/1)
- [C10.03 · 旧报价失效与同值新修订](prototype/index.html#C10.03/1)
- [C10.04 · 无合格 Kind、无管理权或输入无效](prototype/index.html#C10.04/1)
- [C10.05 · 按记录管理 scope，与定价和付费撤销分离](prototype/index.html#C10.05/1)
- [C10.06 · 持有人撤销单项付费访问](prototype/index.html#C10.06/1)
- [C15.01 · 到期且有有效报价，主动重购](prototype/index.html#C15.01/1)
- [C15.02 · 到期无报价，退出或查历史](prototype/index.html#C15.02/1)
- [C15.03 · 显式提前续期或过期续期 · 原站／拆包候选](prototype/index.html#C15.03/1)
- [C15.04 · 撤销或换手后按当前权利重走](prototype/index.html#C15.04/1)
- [C15.05 · 期限结束后保留合法本地导出与历史](prototype/index.html#C15.05/1)

## C02.01 · 匿名读公开 Sprite 并取出配对文件

断开钱包；同一 Soul 的 Sprite V1 私有、V2 公开；来源为站内上传。

站内入口 `#/so/soul/SOUL-WAYFINDER/sprite`。 [从本情境打开原型](prototype/index.html#C02.01/1)

| 步骤／画面 | 当屏动作 | 状态和结果 | 按钮指向 |
| --- | --- | --- | --- |
| 1 · [公开 Sprite 清单现状](screens/h5/h01-public-version.png) · H5 · 05c0cea 实测 | 从 Soul 公共详情点 Sprite，在版本列表选择唯一公开项。 | 现状列表只返回公开条目；H5 标作 V1，实际是第二次提交。 | [Open](prototype/index.html#C02.01/2) |
| 2 · [公开 Sprite 打开与下载](screens/h5/h02-public-open.png) · H5 · 05c0cea 实测 | 打开版本后分别点 Download PNG 和 Download config。 | PNG 892822 字节，配置 214 字节；相同可见规则也用于已连接无 Grant 的访客。 | Download PNG · 查看本步结果 · Download config · 查看本步结果 · [私有版本边界](prototype/index.html#C02.03) · [返回上一步](prototype/index.html#C02.01/1) |

**验收**　公开读和下载零扣款、无钱包签名；核对 PNG 与配置同一版本，私有文件不进入公开结果。

## C02.02 · 公共身份可见，保护正文按当前报价引导

访客或普通钱包；可看封面、Soul ID 和公开简介；未获 Character 读权。

站内入口 `#/so/soul/SOUL-WAYFINDER/character`。 [从本情境打开原型](prototype/index.html#C02.02/1)

| 步骤／画面 | 当屏动作 | 状态和结果 | 按钮指向 |
| --- | --- | --- | --- |
| 1 · [角色目录入口](screens/h5/i01-role-entry-1440.png) · H5 · 05c0cea 实测 | 从角色目录打开 H5 起点，或从公共详情进入 Character。 | 同一 Soul 显示公有摘要和受限正文区域。 | [打开 H5 起点](prototype/index.html#C02.02/2) |
| 2 · [已连接的受限 Character](screens/h5/i02-locked-character-1440.png) · H5 · 05c0cea 实测 | 看当前 Kind 有没有报价；有报价可审，断连先开钱包选择。 | 原页没有正文或下载。没有报价时仅保留 Access 路径。 | [Buy reading access](prototype/index.html#C02.02/3) · [已连接直接核价](prototype/index.html#C07.01/2) · [无有效报价的受限页](prototype/index.html#C15.02) · [返回上一步](prototype/index.html#C02.02/1) |
| 3 · [匿名点付费后的钱包选择](screens/h5/h20-anonymous-wallet-gate.png) · H5 · 05c0cea 实测 | 在钱包选择连接正确读者钱包，或关闭弹窗继续公开浏览。 | 弹窗本身不创建付款请求。 | [连接 Market Buyer 后核价](prototype/index.html#C07.01/2) · [关闭 · 保留公共浏览](prototype/index.html#C02.02/2) · [返回上一步](prototype/index.html#C02.02/2) |

**验收**　公共信息不带来私有历史、追加或管理。匿名点付费只开钱包选择，零请求、零扣款。

## C02.03 · 公开历史保留真实版本编号

匿名或无 Grant；同 Kind 混合公开与私有；以版本身份而非列表位置识别。

站内入口 `#/so/soul/SOUL-WAYFINDER/sprite`。 [从本情境打开原型](prototype/index.html#C02.03/1)

| 步骤／画面 | 当屏动作 | 状态和结果 | 按钮指向 |
| --- | --- | --- | --- |
| 1 · [公开 Sprite 清单现状](screens/h5/h01-public-version.png) · H5 · 05c0cea 实测 | 核对公开条目的文件名和 Sprite ID，再对照持有人两条历史。 | 公开 V2 被 H5 重编号为 V1。 | [查看稳定版本图](prototype/index.html#C02.03/2) |
| 2 · [保留发布时的公开版本号](screens/design/d01-stable-public-version.png) · 设计补图 · 沿用 H5 组件 | 目标列表按真实版本号显示公开 V2，点 Open 核对对应文件。 | 未授权的 V1 不出现在公共列表。 | [Open](prototype/index.html#C02.01/2) · [错误历史直链](prototype/index.html#C04.06) · [返回上一步](prototype/index.html#C02.03/1) |

**验收**　同一公开 ID 在持有人和访客看到相同版本号；筛选不泄漏私有条目或把 V2 当成 V1。

## C02.04 · 同时有公开 Sprite 和私有 Kind 报价

普通钱包；公开 V2、私有 V1；持有人另设 Sprite 读价 1.00 demo USDC／12 小时。

站内入口 `#/so/soul/SOUL-WAYFINDER/sprite`。 [从本情境打开原型](prototype/index.html#C02.04/1)

| 步骤／画面 | 当屏动作 | 状态和结果 | 按钮指向 |
| --- | --- | --- | --- |
| 1 · [公开清单遮住私有 Sprite 购买入口](screens/h5/h12-public-hides-private-offer.png) · H5 · 05c0cea 实测 | 在 Access 看 Sprite 显示 Paid access available，再点 Sprite。 | 现状只有公开版本，私有读取报价入口被版本清单遮掉。 | [查看报价入口设计](prototype/index.html#C02.04/2) |
| 2 · [公开清单保留受保护 Kind 的报价入口](screens/design/d14-protected-sprite.png) · 设计补图 · 沿用 H5 组件 | 从同一 Sprite 页区分 Open 公开版与 Review protected Sprite access。 | 免费打开公开文件；受保护读走独立核价。 | [Review protected Sprite access](prototype/index.html#C02.04/3) · [Open](prototype/index.html#C02.01/2) · [返回上一步](prototype/index.html#C02.04/1) |
| 3 · [受保护 Sprite 报价](screens/design/d30-sprite-quote.png) · 设计补图 · 公开与保护并存 | 确认受保护 Sprite Kind、同一 Soul、1.00／12 小时。 | 打开原付费审核。 | [Prepare access request](prototype/index.html#C02.04/4) · [Cancel · 退回同一 Sprite](prototype/index.html#C02.04/2) · [返回上一步](prototype/index.html#C02.04/2) |
| 4 · [受保护 Sprite 钱包审核](screens/design/d35-sprite-sign.png) · 设计补图 · 公开与保护并存 | 同一钱包核对同一 Soul、Sprite Kind、金额和期限后批准。 | 只交付适用范围的 Sprite 读权。 | [Approve and continue](prototype/index.html#C02.04/5) · [返回上一步](prototype/index.html#C02.04/3) |
| 5 · [受保护 Sprite 成功回执](screens/design/d36-sprite-receipt.png) · 设计补图 · 公开与保护并存 | 回执回同一 Sprite，选择已获权版本。 | 确认后进入实际使用；当前混合页面付款链路待集成。 | [Open Sprite](prototype/index.html#C02.04/6) · [返回上一步](prototype/index.html#C02.04/4) |
| 6 · [授权钱包打开私有 Sprite](screens/h5/h13-authorized-private-sprite.png) · H5 · 05c0cea 实测 | 点 Open，实际结果为读取私有版本并下载其 PNG／配置。 | 此图仅实证手动 Sprite Grant 可使用；混合页的付费读回待独立验收。 | Download PNG · 查看本步结果 · [回公开版本](prototype/index.html#C02.01/2) · [返回上一步](prototype/index.html#C02.04/5) |

**验收**　不得把公开版和付费范围混在一起；受保护版本实际可读仍按发布策略、Kind 和授权逐项验证。

## C04.01 · 收到 Character 限定读取并下载

Maker Creator 授权 Market Buyer；同一 Soul，Character scope；可填期限。

站内入口 `#/so/soul/SOUL-WAYFINDER/character`。 [从本情境打开原型](prototype/index.html#C04.01/1)

| 步骤／画面 | 当屏动作 | 状态和结果 | 按钮指向 |
| --- | --- | --- | --- |
| 1 · [只授予 Character 的表单](screens/design/d17-grant-character.png) · 设计补图 · 沿用 H5 组件 | 持有人从同一 Soul 的 Access 填受邀地址，只勾 Soul Character，再 Authorize 并签。 | 持有人付模拟操作费 0.02；读者无购买扣款。 | [Authorize](prototype/index.html#C04.01/2) |
| 2 · [Character 单项授权审核](screens/h5/h14-character-grant-review.png) · H5 · 05c0cea 实测 | 核对 SOUL-WAYFINDER、Market Buyer、character 和期限后批准。 | 原授权请求只生成一条记录。 | [Approve and continue](prototype/index.html#C04.01/3) · [返回上一步](prototype/index.html#C04.01/1) |
| 3 · [Character 正文与下载](screens/h5/i07-reader-download-390.png) · H5 · 05c0cea 实测 | 在同一对象切回 Market Buyer，打开 Soul Character 并下载。 | 浏览器保存 843 字节 soul.md；Memory、Skills、其他对象另行判断。 | Download soul.md · 查看本步结果 · [核对错 Kind 或对象](prototype/index.html#C04.04) · [核对限期失效](prototype/index.html#C04.07) · [返回上一步](prototype/index.html#C04.01/2) |

**验收**　只给目标内容读权，读者无写入、改价、交易或转移资格。文件与当前正文一致。

## C04.02 · 收到 Memory 读权并读到起始记忆

Maker Creator 给 Market Buyer；同一 SOUL-WAYFINDER；仅 Memory，期限可留空。

站内入口 `#/so/soul/SOUL-WAYFINDER/memory`。 [从本情境打开原型](prototype/index.html#C04.02/1)

| 步骤／画面 | 当屏动作 | 状态和结果 | 按钮指向 |
| --- | --- | --- | --- |
| 1 · [Memory 授权的钱包审核](screens/h5/i09-memory-grant-review-390.png) · H5 · 05c0cea 实测 | Access → Grant access → 只勾 Memory → Authorize；核对 Soul ID、地址、scope 和 expiry。 | 签完持有人 Access 出现独立记录；读者余额原值。 | [Approve and continue](prototype/index.html#C04.02/2) |
| 2 · [同一 Soul 的 Memory 正文](screens/h5/i10-read-authorized-memory-390.png) · H5 · 05c0cea 实测 | 通过角色目录交接或直接切 Market Buyer，进入同一 Soul 的 Memory，展开 Founding memory。 | 读到 Emerald Matrix，H5 没有追加表单或 Memory 下载按钮。 | Founding memory · 查看本步结果 · [持有人撤销选择](prototype/index.html#C10.05) · [返回上一步](prototype/index.html#C04.02/1) |

**验收**　读 Memory 不产生 Append Memory；移除该 Grant 后 Memory 锁定，独立 Character 付费仍可读。

## C04.03 · 受邀读私有 Sprite 或其他已配置 Kind

持有人已发行私有 Sprite；Market Buyer 精确获 Sprite scope；其他 Kind 按各自部署能力和内容是否存在判定。

站内入口 `#/so/soul/SOUL-WAYFINDER/sprite`。 [从本情境打开原型](prototype/index.html#C04.03/1)

| 步骤／画面 | 当屏动作 | 状态和结果 | 按钮指向 |
| --- | --- | --- | --- |
| 1 · [只授予 Sprite 的表单](screens/design/d18-grant-sprite.png) · 设计补图 · 沿用 H5 组件 | 持有人在 Access 只勾 Sprite，Authorize 后核对目标钱包和 scope。 | 读者收到 Sprite 访问；不扩展 Character、Memory 或运行技能。 | [Authorize](prototype/index.html#C04.03/2) |
| 2 · [授权钱包打开私有 Sprite](screens/h5/h13-authorized-private-sprite.png) · H5 · 05c0cea 实测 | 切回 Market Buyer，从历史选中原来受限的私有 V1，点 Open 并下载配对文件。 | 实走取出私有 PNG；没有版本时显示空内容，而不是购买或生成一份。 | Download PNG · 查看本步结果 · [内容服务暂不可用](prototype/index.html#C08.05) · [返回上一步](prototype/index.html#C04.03/1) |

**验收**　Sprite 成对文件需校验版本；Skills 有独立下载、无包时空态；Audio 没有此 H5 读取页，另按 C10.04。

## C04.04 · 同一钱包用错 Soul 或 Kind

Market Buyer 只持 Wayfinder Character Grant；Starfarer 是不同根，Wayfinder Memory 是不同 Kind。

站内入口 `#/so/soul/SOUL-DEMO-TINY/character`。 [从本情境打开原型](prototype/index.html#C04.04/1)

| 步骤／画面 | 当屏动作 | 状态和结果 | 按钮指向 |
| --- | --- | --- | --- |
| 1 · [另一 Soul 的 Character 仍受限](screens/h5/h04-wrong-root.png) · H5 · 05c0cea 实测 | 打开 SOUL-DEMO-TINY/character，再核对 Wayfinder 的 Memory。 | 两处都无正文和下载。 | [查看来源恢复设计](prototype/index.html#C04.04/2) |
| 2 · [错对象／版本的来源校验](screens/design/d03-mismatch-version.png) · 设计补图 · 沿用 H5 组件 | 用原链接核对对象与 Kind，再选择返回来源 Soul。 | 指向原对象的同一内容；不购买其他对象。 | [Return to source Soul](prototype/index.html#C04.04/3) · [返回上一步](prototype/index.html#C04.04/1) |
| 3 · [Character 正文与下载](screens/h5/i07-reader-download-390.png) · H5 · 05c0cea 实测 | 返回 SOUL-WAYFINDER/character，用同一钱包打开原授权内容。 | 只有原对象与原 Kind 可读；不产生新请求。 | Download soul.md · 查看本步结果 · [返回上一步](prototype/index.html#C04.04/2) |

**验收**　正确钱包也不可跨 Soul／Kind；无权时不暴露另一对象的受保护标题或文件。

## C04.05 · 错钱包、断连或网络变化后回到正确读权

原权利归 Market Buyer；当前为 NFT Holder 或未连接；错误网络属于真实钱包环境。

站内入口 `#/so/soul/SOUL-WAYFINDER/character`。 [从本情境打开原型](prototype/index.html#C04.05/1)

| 步骤／画面 | 当屏动作 | 状态和结果 | 按钮指向 |
| --- | --- | --- | --- |
| 1 · [切至 NFT Holder 后锁定](screens/h5/i12-wrong-wallet-1440.png) · H5 · 05c0cea 实测 | 从已解锁页切 NFT Holder，或 Disconnect。 | H5 立即清掉正文与下载；报价与公开字段仍按当前资格。 | [查看钱包引导设计](prototype/index.html#C04.05/2) |
| 2 · [错钱包回到正确会话](screens/design/d02-wrong-wallet.png) · 设计补图 · 沿用 H5 组件 | 使用站内钱包按钮；网络不符时连接原网络并校验后回同一内容。 | 切回 Market Buyer 且权限有效，恢复同一页；错网 UI 待集成。 | [Switch demo wallet](prototype/index.html#C04.05/3) · [返回上一步](prototype/index.html#C04.05/1) |
| 3 · [有效读权、期限与原回执入口](screens/design/d04-active-read.png) · 设计补图 · 沿用 H5 组件 | 再次打开对应正文并查看已持有效期。 | 无新付款；钱包变更期间的请求见独立门禁。 | [打开原请求门禁](prototype/index.html#C07.07) · [返回上一步](prototype/index.html#C04.05/2) |

**验收**　只在身份和环境重新核验后解锁；切换不会把旧钱包请求或私有数据传给当前钱包。

## C04.06 · 旧版本或错误根引用不能串读

从明确的原引用进入；根、内容 ID、Kind、Name、版本或可见策略有一项不符。

站内入口 `#/so/soul/SOUL-WAYFINDER/sprite`。 [从本情境打开原型](prototype/index.html#C04.06/1)

| 步骤／画面 | 当屏动作 | 状态和结果 | 按钮指向 |
| --- | --- | --- | --- |
| 1 · [错对象／版本的来源校验](screens/design/d03-mismatch-version.png) · 设计补图 · 沿用 H5 组件 | 核对原引用；误选时返回来源 Soul，查看其真实可访问版本列表。 | 跨根、跨版本、删除／清除和没有权限需在可见信息内说明；不返回受保护原文。 | [Return to source Soul](prototype/index.html#C04.06/2) |
| 2 · [保留发布时的公开版本号](screens/design/d01-stable-public-version.png) · 设计补图 · 沿用 H5 组件 | 按真实版本号选择当前确实可读的项目。 | 可读公开版本可打开；私有版本继续验权。 | [Open](prototype/index.html#C02.01/2) · [原来已付的版本与当前政策](prototype/index.html#C08.04) · [返回上一步](prototype/index.html#C04.06/1) |

**验收**　候选要求匹配根、状态、内容、Kind、Name、版本与策略；H5 仅能实测不同 Soul／Sprite 可见历史，不能验证 Seal 版本拒绝。

## C04.07 · 手动 Grant 到期或部分撤销

Market Buyer 曾获 Character／Memory／Sprite；部分撤销选定记录；手动期限与付费分别维护。

站内入口 `#/so/soul/SOUL-WAYFINDER/access`。 [从本情境打开原型](prototype/index.html#C04.07/1)

| 步骤／画面 | 当屏动作 | 状态和结果 | 按钮指向 |
| --- | --- | --- | --- |
| 1 · [持有人 Access 的剩余授权](screens/h5/h03-scope-owner.png) · H5 · 05c0cea 实测 | 持有人用 Revoke Docs，确认受影响组后回 Current grants。 | 本轮 Character/Memory 被移除，Sprite 留在原记录；限期单项到点自动锁定。 | [核对当前读权](prototype/index.html#C04.07/2) |
| 2 · [持有人已撤销读权](screens/design/d15-revoked.png) · 设计补图 · 沿用 H5 组件 | 回读受影响内容的门禁，并检查剩余 scope 和同地址其他独立 Grant。 | 已合法下载的文件仍在本地；新取正文要凭当前权限。 | [Check current Access](prototype/index.html#C10.05) · [View original receipt · 若另有付款](prototype/index.html#C15.05/3) · [返回上一步](prototype/index.html#C04.07/1) |

**验收**　不得把 H5 的 Revoke Docs 当单项 Memory 撤销；本轮另以单项 Memory Grant 的 Revoke all 证明只影响该记录。

## C04.08 · Soul 换手导致旧 Grant 不再生效

SOUL-WAYFINDER 持有期 0→1；NFT Holder 买到原 Soul，Market Buyer 曾获旧持有人授权。

站内入口 `#/so/soul/SOUL-WAYFINDER/character`。 [从本情境打开原型](prototype/index.html#C04.08/1)

| 步骤／画面 | 当屏动作 | 状态和结果 | 按钮指向 |
| --- | --- | --- | --- |
| 1 · [换手后同一 Soul 旧权限受限](screens/h5/h09-new-epoch-locked.png) · H5 · 05c0cea 实测 | 从同 ID 复开旧内容链接，确认当前持有人是 NFT Holder。 | 旧 Grant/报价不迁移；旧持有期读者不得新取正文。 | [Check current Access](prototype/index.html#C04.08/2) |
| 2 · [Soul 换手后旧访问失效](screens/design/d09-revoked-or-transferred.png) · 设计补图 · 沿用 H5 组件 | 按当前代际查新报价或由新持有人授权。 | 新持有人可读，旧持有人按普通读者处理；旧收据仍在原付款钱包。 | [View original receipt](prototype/index.html#C15.05/3) · [由新持有人配置](prototype/index.html#C10.01) · [新持有人单项授权](prototype/index.html#C04.09) · [返回上一步](prototype/index.html#C04.08/1) |

**验收**　同一 Soul ID、不同 ownership epoch；刷新不会恢复旧权。H5 样例是真实模拟成交，托管或转移候选另验。

## C04.09 · 成交后新持有人向原读者重授 Memory

同一 SOUL-WAYFINDER。Maker Creator 曾授 Memory，Market Buyer 曾购 Character，NFT Holder 已买入并成为第 1 持有期的 owner。

站内入口 `#/so/soul/SOUL-WAYFINDER/access`。 [从本情境打开原型](prototype/index.html#C04.09/1)

| 步骤／画面 | 当屏动作 | 状态和结果 | 按钮指向 |
| --- | --- | --- | --- |
| 1 · [前持有人仅见访问状态](screens/2026-11-17/07-former-owner-access-390.png) · H5 · 05c0cea · 2026-11-17 实测 | 在成交后切回 Maker Creator，刷新同一 Soul 的 Access。 | 授予和定价表单均消失。 | [切 Market Buyer 查付款历史](prototype/index.html#C04.09/2) |
| 2 · [旧付款回执返回现已锁定的 Character](screens/2026-11-17/12-locked-after-sale-390.png) · H5 · 05c0cea · 2026-11-17 实测 | Market Buyer 在 Saved requests 查旧收据并点 Read unlocked content。 | 旧付款记录可查，同一 Character 的当前读取已锁定。 | [切 NFT Holder 并审新 Grant](prototype/index.html#C04.09/3) · [返回上一步](prototype/index.html#C04.09/1) |
| 3 · [新持有人审核 Memory 授权](screens/2026-11-17/11-new-owner-grant-review-390.png) · H5 · 05c0cea · 2026-11-17 实测 | NFT Holder 从同一 Access 仅勾 Memory，点 Authorize，审核后批准。 | 新授权只针对同一 Soul、Market Buyer 和 Memory。 | [Approve and continue](prototype/index.html#C04.09/4) · [返回上一步](prototype/index.html#C04.09/2) |
| 4 · [新授权后实际读回 Memory](screens/2026-11-17/08-new-owner-memory-grant-390.png) · H5 · 05c0cea · 2026-11-17 实测 | 切回 Market Buyer，在同一 Memory 刷新并读 Founding memory。 | 读到起始记忆，追加仍受限，原 Character 付款也未恢复读权。 | Founding memory · 查看本步结果 · [核对旧 Character](prototype/index.html#C04.09/2) · [同时已有付费 Pack](prototype/index.html#C04.10) · [返回上一步](prototype/index.html#C04.09/3) |

**验收**　核对持有期 0→1、原付款单一收据与余额 98.00；新授权只打开 Memory。

## C04.10 · 同一 Soul 的内容付款、Pack 交付与历史回执

OC Owner 持有 Starfarer 并买付费 Pack；Market Buyer 先买 Character 阅读，再买同一 Soul。以下为新规则冻结包的角色实测，独立二审待交接。

站内入口 `#/so/soul/SOUL-DEMO-TINY/character`。 [从本情境打开原型](prototype/index.html#C04.10/1)

| 步骤／画面 | 当屏动作 | 状态和结果 | 按钮指向 |
| --- | --- | --- | --- |
| 1 · [Starfarer Character 的原付费回执](screens/pack-content-handover/new-freeze-reader-receipt.png) · H5 · fa692e8 · 角色实测 | 由 OC Owner 在 Access 定价。Market Buyer 审核 2.00 demo USDC／24 h，签后读回同一 Character。 | 只获得 Character 读权，实际下载 820 字节。Pack 和 Soul 均未取得。 | [切 OC Owner 为此 Soul 购买 Pack](prototype/index.html#C04.10/2) |
| 2 · [卖家为同一 Starfarer 买 Pack](screens/pack-content-handover/new-freeze-pack-receipt.png) · H5 · fa692e8 · 角色实测 | 选 SOUL-DEMO-TINY，为 MAKER-TINY V1 买 PACK-ARCHIVE，打开原衣柜并穿戴。 | 4.00 demo USDC 对应 PASS-00105，一张 Pack 回执。 | [从 Owned 挂牌并切买方成交](prototype/index.html#C04.10/3) · [返回上一步](prototype/index.html#C04.10/1) |
| 3 · [同一 Soul 的成交回执](screens/pack-content-handover/new-freeze-sale-receipt.png) · H5 · fa692e8 · 角色实测 | Market Buyer 审核并买入同一 Soul，再从 Owned → Manage 进入。 | 成交付 14.00，持有期 0→1。已购 Pack 随 Soul，旧内容授权和报价失效。 | [Manage → Access](prototype/index.html#C04.10/4) · [返回上一步](prototype/index.html#C04.10/2) |
| 4 · [成交后买家查看当前内容权限](screens/pack-content-handover/new-freeze-buyer-access.png) · H5 · fa692e8 · 角色实测 | 分别打开 Soul Character 和 Access，核对当前 owner 与读到的原文。 | 当前持有人可下载原文件。历史内容回执仍是原付款钱包可查的独立记录。 | [查看这个 Soul 的 Pack](prototype/index.html#C04.10/5) · [返回上一步](prototype/index.html#C04.10/3) |
| 5 · [买家读回同一 Soul 已购 Pack](screens/pack-content-handover/new-freeze-buyer-pack.png) · H5 · fa692e8 · 角色实测 | 在当前 Soul 的 Pack 页点 Open Soul wardrobe。 | 看到同一 PASS-00105 和原穿戴，无需再买。 | [Open Soul wardrobe](prototype/index.html#C04.10/6) · [返回上一步](prototype/index.html#C04.10/4) |
| 6 · [买家实际重新装备并刷新](screens/pack-content-handover/new-freeze-buyer-reapplied-pack.png) · H5 · fa692e8 · 角色实测 | 切换到普通 Gear 款，再选 Archive Expedition Pack，刷新衣柜。 | 同一 Soul 读回该 Pack 款和原 Pass。两次换装各 0.02，Pack 购买一笔。 | [切 OC Owner 从 Saved requests 开旧 Pack 回执](prototype/index.html#C04.10/7) · [返回上一步](prototype/index.html#C04.10/5) |
| 7 · [原付款钱包仍可查 Pack 回执](screens/pack-content-handover/new-freeze-seller-old-pack-receipt.png) · H5 · fa692e8 · 角色实测 | OC Owner 开原 Pack 回执。另查买家旧内容回执，确认当前钱包看不到。 | 原 Pack 回执仍归原付款钱包；旧按钮仍显示 Open Soul wardrobe。 | [Open Soul wardrobe](prototype/index.html#C04.10/8) · [返回上一步](prototype/index.html#C04.10/6) |
| 8 · [旧 Pack 回执打开衣柜后受限](screens/pack-content-handover/new-freeze-seller-wardrobe-denied.png) · H5 · fa692e8 · 角色实测 | 从原回执进衣柜，并回同一 Character。 | 两个页面均按当前持有人和访问权判定。原买家可查自己的内容付款，原卖家可查自己的 Pack 付款。 | [返回旧 Pack 回执](prototype/index.html#C04.10/7) · [旧读者换手后重授对照](prototype/index.html#C04.09) · [返回上一步](prototype/index.html#C04.10/7) |

**验收**　同一 Soul 交付原 Pack、原穿戴并可再次使用。分别核当前读权与两个钱包的历史回执。复验时原卖家的回执应指向可访问的当前入口。

## C07.01 · 首次购买 Character 并在同页实际下载

Market Buyer 余额 100.00；当前 Wayfinder 报价 2.00 demo USDC／24 h。

站内入口 `#/so/soul/SOUL-WAYFINDER/character`。 [从本情境打开原型](prototype/index.html#C07.01/1)

| 步骤／画面 | 当屏动作 | 状态和结果 | 按钮指向 |
| --- | --- | --- | --- |
| 1 · [已连接的受限 Character](screens/h5/i02-locked-character-1440.png) · H5 · 05c0cea 实测 | 点 Buy reading access。 | 原页正文隐藏，Buy Soul 是独立的 12.00 挂牌。 | [Buy reading access](prototype/index.html#C07.01/2) |
| 2 · [Character 报价 · 320 px](screens/h5/i03-quote-320.png) · H5 · 05c0cea 实测 | 核对 Soul Character、24 小时、2.00 总额及其中 0.05 协议费，再准备请求。 | 待审不扣款。原站内置 soul_doc 不支持付费读取；可售 Kind 的费用与网络 gas 按当次报价。 | [Prepare access request](prototype/index.html#C07.01/3) · [返回上一步](prototype/index.html#C07.01/1) |
| 3 · [付费钱包审核](screens/h5/i04-final-wallet-review-1440.png) · H5 · 05c0cea 实测 | 核对 SOUL-WAYFINDER、character、钱包、金额和期限，再批准。 | 确认一次生成一张读权收据。 | [Approve and continue](prototype/index.html#C07.01/4) · [取消未签](prototype/index.html#C07.03) · [签后结果未知](prototype/index.html#C07.04) · [报价变化](prototype/index.html#C10.03) · [返回上一步](prototype/index.html#C07.01/2) |
| 4 · [Character 付款成功回执](screens/h5/i06-receipt-1440.png) · H5 · 05c0cea 实测 | 用 Read unlocked content 回同一 Character。 | 收据 REQ-00101/1/1；余额 98.00，持有人收益 1.95，协议 0.05。 | [Read unlocked content](prototype/index.html#C07.01/5) · [返回上一步](prototype/index.html#C07.01/3) |
| 5 · [Character 正文与下载](screens/h5/i07-reader-download-390.png) · H5 · 05c0cea 实测 | 阅读并下载 soul.md。 | 保存 843 字节；其他 Kind 锁定，钱包没有取得 Soul 或 Pack。 | Download soul.md · 查看本步结果 · [回访有效读权](prototype/index.html#C08.01) · [返回上一步](prototype/index.html#C07.01/4) |

**验收**　核对一请求、一收据、一买家活动、一笔付款；拥有者与挂牌不变。

## C07.02 · 单独购买 Memory 并打开起始记忆

Maker Creator 配 Memory 1.00 demo USDC／1 小时；Market Buyer 未获任何 Memory／Append 权。

站内入口 `#/so/soul/SOUL-WAYFINDER/memory`。 [从本情境打开原型](prototype/index.html#C07.02/1)

| 步骤／画面 | 当屏动作 | 状态和结果 | 按钮指向 |
| --- | --- | --- | --- |
| 1 · [Memory 报价的逐屏重现](screens/design/d19-quote-memory.png) · 设计重现 · 金额与时长取自本轮实测 | 从同一 Memory 点报价，核对 Memory、1 小时和 1.00。 | 创建 memory scope 的原请求；待审不扣款。 | [Prepare access request](prototype/index.html#C07.02/2) |
| 2 · [Memory 付费钱包审核](screens/h5/h16-memory-wallet-review.png) · H5 · 05c0cea 实测 | 核对同一 Soul、memory、1 小时、1.00 和付款钱包后签名。 | 确认后仅该 Kind 获权。 | [Approve and continue](prototype/index.html#C07.02/3) · [返回上一步](prototype/index.html#C07.02/1) |
| 3 · [Memory 付费回执的逐屏重现](screens/design/d20-receipt-memory.png) · 设计重现 · 原请求数据取自本轮实测 | 签同一请求后从回执点 Read unlocked content。 | Market Buyer 余额 100.00→99.00；Read unlocked content 指向 /memory。 | [Read unlocked content](prototype/index.html#C07.02/4) · [返回上一步](prototype/index.html#C07.02/2) |
| 4 · [付费后实际打开 Memory](screens/h5/h07-paid-memory.png) · H5 · 05c0cea 实测 | 展开 Founding memory 并阅读。 | H5 购买取得 Memory 读取，仍无追加和下载按钮；生产内置 Memory 没有付费读取模式。 | Founding memory · 查看本步结果 · [到期重购](prototype/index.html#C15.01) · [返回上一步](prototype/index.html#C07.02/3) |

**验收**　Memory 报价不能打开 Character 或把读取变成追加；无下载控件时以实际读回为完成。

## C07.03 · 报价取消、钱包审核取消或拒签

未发生链上广播或 H5 确认；原钱包仍可接续同一请求。

站内入口 `#/so/soul/SOUL-WAYFINDER/character`。 [从本情境打开原型](prototype/index.html#C07.03/1)

| 步骤／画面 | 当屏动作 | 状态和结果 | 按钮指向 |
| --- | --- | --- | --- |
| 1 · [Character 报价 · 320 px](screens/h5/i03-quote-320.png) · H5 · 05c0cea 实测 | 报价中 Cancel 关弹窗；重新打开才 Prepare。 | 取消报价无请求。 | [Prepare access request](prototype/index.html#C07.03/2) · [Cancel · 回内容页](prototype/index.html#C07.01) |
| 2 · [付费钱包审核](screens/h5/i04-final-wallet-review-1440.png) · H5 · 05c0cea 实测 | 钱包审核点 Cancel review。 | 只保存原请求；零确认。 | [Cancel review](prototype/index.html#C07.03/3) · [返回上一步](prototype/index.html#C07.03/1) |
| 3 · [取消未签付款](screens/design/d22-cancelled.png) · 设计重现 · 本轮已走原状态 | 选 Cancel review 后用 Resume original request。 | 原 ID、零收据和原余额保留。 | [Resume original request](prototype/index.html#C07.03/4) · [返回上一步](prototype/index.html#C07.03/2) |
| 4 · [付费钱包审核](screens/h5/i04-final-wallet-review-1440.png) · H5 · 05c0cea 实测 | 恢复后选 Decline signature，点 Approve and continue 模拟拒签。 | 请求变为 Signature declined。 | [Approve and continue](prototype/index.html#C07.03/5) · [返回上一步](prototype/index.html#C07.03/3) |
| 5 · [钱包拒签后保留原请求](screens/design/d23-rejected.png) · 设计重现 · 本轮已走原状态 | 从拒签页恢复原 ID，或退出回内容。 | 拒签标签不同；下一步依然回原审核。 | [Resume original request](prototype/index.html#C07.01/3) · [返回上一步](prototype/index.html#C07.03/4) |

**验收**　未签的取消和拒签都无付款、无访问权；报价陈旧按 C10.03 重新审。

## C07.04 · 签后结果未知，从原请求查询并回同内容

同一 Market Buyer、同一对象、原签名引用。余额、权限和是否到账暂按确认结果判断。

站内入口 `#/requests`。 [从本情境打开原型](prototype/index.html#C07.04/1)

| 步骤／画面 | 当屏动作 | 状态和结果 | 按钮指向 |
| --- | --- | --- | --- |
| 1 · [原请求签后待查](screens/h5/i05-recover-original-390.png) · H5 · 05c0cea 实测 | 从 Saved requests 打开原 ID，点 Query original transaction。 | 待查状态的 Retry 在 H5 不改变账本；切错钱包先回原钱包。 | [Query original transaction](prototype/index.html#C07.04/2) · [切错钱包](prototype/index.html#C07.07) · [查询得到失败](prototype/index.html#C07.05) · [换浏览器恢复](prototype/index.html#C07.08) |
| 2 · [Character 付款成功回执](screens/h5/i06-receipt-1440.png) · H5 · 05c0cea 实测 | 核对回执引用与签名一致，刷新后重新打开该 ID。 | 同一单仅扣一次，有且仅有一个确认结果。 | [Read unlocked content](prototype/index.html#C07.04/3) · [返回上一步](prototype/index.html#C07.04/1) |
| 3 · [Character 正文与下载](screens/h5/i07-reader-download-390.png) · H5 · 05c0cea 实测 | 回同一 Character 阅读并下载。 | 付款结果真正用于对应 scope。 | Download soul.md · 查看本步结果 · [返回上一步](prototype/index.html#C07.04/2) |

**验收**　未知时不得生成替代付款或自动归档。原站可查公开链上证据的权限与 H5 私有 Saved requests 分别验收。

## C07.05 · 确认失败或支付不足，保持零交付

原请求 REQ-00102；实走 Simulate confirmed failure；余额不足或 gas 不足按真实钱包校验。

站内入口 `#/so/soul/SOUL-WAYFINDER/memory`。 [从本情境打开原型](prototype/index.html#C07.05/1)

| 步骤／画面 | 当屏动作 | 状态和结果 | 按钮指向 |
| --- | --- | --- | --- |
| 1 · [原付款请求确认失败](screens/h5/h06-confirmed-failure.png) · H5 · 05c0cea 实测 | 查原请求确认失败，查看已确认付款数。 | 本轮余额 100.00、零收据、零读权；真实失败网络 gas 另计。 | [Resume original request](prototype/index.html#C07.05/2) |
| 2 · [Memory 付费钱包审核](screens/h5/h16-memory-wallet-review.png) · H5 · 05c0cea 实测 | 确认当前报价仍有效后重试同一请求，或退出到原内容。 | 本轮第二次尝试才结算。 | [Approve and continue](prototype/index.html#C07.05/3) · [返回上一步](prototype/index.html#C07.05/1) |
| 3 · [Memory 付费回执的逐屏重现](screens/design/d20-receipt-memory.png) · 设计重现 · 原请求数据取自本轮实测 | 核对第二次尝试的唯一成功收据，回到原 Memory。 | 收据 REQ-00102/1/2。 | [Read unlocked content](prototype/index.html#C07.05/4) · [返回上一步](prototype/index.html#C07.05/2) |
| 4 · [付费后实际打开 Memory](screens/h5/h07-paid-memory.png) · H5 · 05c0cea 实测 | 实际展开起始记忆。 | 只使用已确认成功的范围。 | Founding memory · 查看本步结果 · [返回上一步](prototype/index.html#C07.05/3) |

**验收**　确认失败和未知各有状态；不因临时失败默扣新单。报价已变化时先按 C10.03 重审。

## C07.06 · 付款准备后获得同项 Grant，抑制重复购买

Market Buyer 已准备 Character 订单；持有人另给同钱包同内容有效 Grant。

站内入口 `#/so/soul/SOUL-WAYFINDER/character`。 [从本情境打开原型](prototype/index.html#C07.06/1)

| 步骤／画面 | 当屏动作 | 状态和结果 | 按钮指向 |
| --- | --- | --- | --- |
| 1 · [付费钱包审核](screens/h5/i04-final-wallet-review-1440.png) · H5 · 05c0cea 实测 | 停在原付款审核，持有人另从 Access 授予该项读权；切回买家。 | 报价本身未改，权利已获得。 | [Approve and continue](prototype/index.html#C07.06/2) |
| 2 · [签名前获得 Grant，付款失败](screens/h5/h10-already-access.png) · H5 · 05c0cea 实测 | 原付款确认时显示 This wallet already has access to this content。 | 付款请求无收据，余额仍 100.00。 | [Return to original page](prototype/index.html#C07.06/3) · [返回上一步](prototype/index.html#C07.06/1) |
| 3 · [Character 正文与下载](screens/h5/i07-reader-download-390.png) · H5 · 05c0cea 实测 | 回同一 Character 下载。 | 通过独立 Grant 使用内容。 | Download soul.md · 查看本步结果 · [返回上一步](prototype/index.html#C07.06/2) |

**验收**　确认前再次检查资格，不产生第二笔扣款；不撤销新增的授权或关闭历史记录。

## C07.07 · 打开另一钱包的待查／待签请求

原请求由 Market Buyer 准备；当前 NFT Holder 或未连接；原 ID 已知。

站内入口 `#/requests`。 [从本情境打开原型](prototype/index.html#C07.07/1)

| 步骤／画面 | 当屏动作 | 状态和结果 | 按钮指向 |
| --- | --- | --- | --- |
| 1 · [原请求的错钱包门禁](screens/design/d24-wallet-request-gate.png) · 设计重现 · 本轮已走原状态 | 直达原请求或查 Saved requests。 | H5 只显示切回准备钱包的门禁，原记录不列出。 | [Switch to the preparing demo wallet](prototype/index.html#C07.07/2) |
| 2 · [原请求签后待查](screens/h5/i05-recover-original-390.png) · H5 · 05c0cea 实测 | 切回 Market Buyer，再打开同一 ID。 | 原签名状态和原金额可查；待签、待查入口分别恢复。 | [Query original transaction](prototype/index.html#C07.04) · [待签时继续审核](prototype/index.html#C07.01/3) · [返回上一步](prototype/index.html#C07.07/1) |

**验收**　不给错误钱包原请求详情或签名控制。原站无需钱包的公开摘要查询必须独立标注，不能据此放开钱包私有列表。

## C07.08 · 用加密备份跨浏览器恢复原阅读请求

05c0cea 模拟，SOUL-WAYFINDER/character。1440 px 的 Market Buyer 导出待查请求，390 px 的全新会话恢复原签名。

站内入口 `#/requests`。 [从本情境打开原型](prototype/index.html#C07.08/1)

| 步骤／画面 | 当屏动作 | 状态和结果 | 按钮指向 |
| --- | --- | --- | --- |
| 1 · [已签待查 · 导出完整演示账本](screens/2026-11-17/01-export-pending-1440.png) · H5 · 05c0cea · 2026-11-17 实测 | 打开 Encrypted backup and recovery，填演示备份口令，勾选 Include demo ledger for a fresh browser，点击 Download encrypted recovery。 | 在完整加密备份中保存待查 REQ-00101。关闭来源会话。 | [正确钱包和完整备份 · 确认恢复](prototype/index.html#C07.08/5) · [只含请求的文件](prototype/index.html#C07.08/2) · [错误口令](prototype/index.html#C07.08/3) · [错钱包](prototype/index.html#C07.08/4) |
| 2 · [新会话拒绝只含请求的备份](screens/2026-11-17/02-request-only-cold-390.png) · H5 · 05c0cea · 2026-11-17 实测 | 导入只含请求的文件并点 Restore original request。 | 全新账本拒绝恢复，维持零请求。 | [完整备份 · 查看错口令示例](prototype/index.html#C07.08/3) · [用正确口令和钱包](prototype/index.html#C07.08/5) · [返回上一步](prototype/index.html#C07.08/1) |
| 3 · [错误口令拒绝导入](screens/2026-11-17/09-wrong-passphrase-390.png) · H5 · 05c0cea · 2026-11-17 实测 | 用错误口令导入完整备份。 | 提示备份或口令无效，账本零变更。 | [正确口令 · 查看错钱包示例](prototype/index.html#C07.08/4) · [用正确口令和钱包](prototype/index.html#C07.08/5) · [返回上一步](prototype/index.html#C07.08/2) |
| 4 · [导入时切回原钱包](screens/2026-11-17/03-wrong-wallet-390.png) · H5 · 05c0cea · 2026-11-17 实测 | 当前 NFT Holder 时用正确口令导入。 | 提示连接准备请求的钱包，账本零变更。 | [切回 Market Buyer](prototype/index.html#C07.08/5) · [返回上一步](prototype/index.html#C07.08/3) |
| 5 · [导入完整演示账本确认](screens/2026-11-17/04-restore-confirmation-390.png) · H5 · 05c0cea · 2026-11-17 实测 | 在 Market Buyer 导入完整备份，点 Restore encrypted session。 | 原 ID、签名、角色和范围恢复。先取消可验证未导入。 | [Restore encrypted session](prototype/index.html#C07.08/6) · Cancel · 保留空账本 · [返回上一步](prototype/index.html#C07.08/4) |
| 6 · [恢复的原请求仍待查](screens/2026-11-17/10-restored-pending-390.png) · H5 · 05c0cea · 2026-11-17 实测 | 刷新原请求，核对 REQ-00101/1/1，点 Query original transaction。 | 重开后仍为同一待查请求。查原单后余额 100.00→98.00。 | [Query original transaction](prototype/index.html#C07.08/7) · [返回上一步](prototype/index.html#C07.08/5) |
| 7 · [恢复后的原付款回执](screens/2026-11-17/05-original-receipt-390.png) · H5 · 05c0cea · 2026-11-17 实测 | 核对一张原收据，点 Read unlocked content。 | 同一 Character 获读权。重复导入原待查备份只重开已结算记录。 | [Read unlocked content](prototype/index.html#C07.08/8) · [返回上一步](prototype/index.html#C07.08/6) |
| 8 · [同一 Character 的实际下载](screens/2026-11-17/06-read-original-390.png) · H5 · 05c0cea · 2026-11-17 实测 | 下载原 Character 的 soul.md。 | 下载 843 字节，逐字节与页面一致。 | Download soul.md · 查看本步结果 · [返回上一步](prototype/index.html#C07.08/7) |

**验收**　错钱包、错口令、取消均无写入。一个恢复账本只结算一次，原请求、同号收据和同一内容可对照。

## C08.01 · 有效付费回访直接读取，仍可查原凭证

同一钱包、Soul、Kind、当前代际；24 h 尚未到期。

站内入口 `#/so/soul/SOUL-WAYFINDER/character`。 [从本情境打开原型](prototype/index.html#C08.01/1)

| 步骤／画面 | 当屏动作 | 状态和结果 | 按钮指向 |
| --- | --- | --- | --- |
| 1 · [Character 付款成功回执](screens/h5/i06-receipt-1440.png) · H5 · 05c0cea 实测 | 从 Saved requests 重开已付款记录，核对一个原签名。 | 回执仍指向原内容，不重新付款。 | [Read unlocked content](prototype/index.html#C08.01/2) |
| 2 · [有效读权、期限与原回执入口](screens/design/d04-active-read.png) · 设计补图 · 沿用 H5 组件 | 打开正文、查看当前到期和原回执；按当前授权下载。 | 有效回访零新扣款。 | [Download soul.md](prototype/index.html#C07.01/5) · [View access receipt](prototype/index.html#C07.01/4) · [显式提前续期 · 候选](prototype/index.html#C15.03) · [返回上一步](prototype/index.html#C08.01/1) |

**验收**　有效回访与显式续期分开；H5 已有效时无第二次购买按钮。

## C08.02 · 改价或撤下报价后仍用未到期内容

同钱包持付费 Memory 1 h；Maker Creator 修改或撤下 Memory 报价。

站内入口 `#/so/soul/SOUL-WAYFINDER/memory`。 [从本情境打开原型](prototype/index.html#C08.02/1)

| 步骤／画面 | 当屏动作 | 状态和结果 | 按钮指向 |
| --- | --- | --- | --- |
| 1 · [持有人 Access 的付费定价](screens/h5/h05-owner-pricing.png) · H5 · 05c0cea 实测 | 持有人在 Access 改价或 Remove pricing，确认后切回读者。 | 未来新报价变化，当前有效访问仍保留。 | [打开原 Memory](prototype/index.html#C08.02/2) |
| 2 · [付费后实际打开 Memory](screens/h5/h07-paid-memory.png) · H5 · 05c0cea 实测 | 在原 Memory 展开正文，核对原付款记录。 | 到期前继续读，余额不变；无报价时到期后退出。 | Founding memory · 查看本步结果 · [过期无报价](prototype/index.html#C15.02) · [返回上一步](prototype/index.html#C08.02/1) |

**验收**　撤下新报价与撤销买家访问是两个动作；当前 access 和原历史收款单独保留。

## C08.03 · 已持无定时到期读权

候选 H5 Duration 填 0／空得到 No expiry；付费资格对应同钱包和同代际。

站内入口 `#/so/soul/SOUL-WAYFINDER/character`。 [从本情境打开原型](prototype/index.html#C08.03/1)

| 步骤／画面 | 当屏动作 | 状态和结果 | 按钮指向 |
| --- | --- | --- | --- |
| 1 · [已持有无定时到期的读权](screens/design/d21-no-expiry-held.png) · 设计补图 · 沿用 H5 组件 | 打开原 Character，读到 No scheduled expiry；推进时钟再回访。 | H5 推进 48 h 后仍可下载，无重复购买。 | [Download soul.md](prototype/index.html#C08.03/2) |
| 2 · [Character 正文与下载](screens/h5/i07-reader-download-390.png) · H5 · 05c0cea 实测 | 实际保存合法正文，留原收据可查。 | 未来仍可被持有人撤销或因换手失效。 | [View access receipt](prototype/index.html#C07.01/4) · [换手失效](prototype/index.html#C04.08) · [返回上一步](prototype/index.html#C08.03/1) |

**验收**　无定时到期不代表永久不可撤。原站空期限与填零语义不同，按具体协议验，不能沿用 H5 的 0。

## C08.04 · 独立授权与付款重叠，历史版本单独校验

同一 Market Buyer 同时有有效付费 Memory 和手动 Memory Grant；版本权限绑定当前内容策略。

站内入口 `#/so/soul/SOUL-WAYFINDER/memory`。 [从本情境打开原型](prototype/index.html#C08.04/1)

| 步骤／画面 | 当屏动作 | 状态和结果 | 按钮指向 |
| --- | --- | --- | --- |
| 1 · [同 Kind 的手动和付费两条记录](screens/h5/h18-overlap-grants.png) · H5 · 05c0cea 实测 | 从持有人 Access 区分手动 Grant 与付费访问，撤销其中一条。 | 实走移除手动 Grant 后，付费仍可读。 | [打开原 Memory](prototype/index.html#C08.04/2) |
| 2 · [付费后实际打开 Memory](screens/h5/h07-paid-memory.png) · H5 · 05c0cea 实测 | 回同一 Memory 验证剩余权限；选择已有合法版本再打开。 | 另一来源仍有效才读；付款记录不能覆盖当前版本策略。 | Founding memory · 查看本步结果 · [错误或无效版本](prototype/index.html#C04.06) · [返回上一步](prototype/index.html#C08.04/1) |

**验收**　每个有效来源单独失效；无剩余来源时关闭新读取。H5 Memory 展开历史，真实 per-version Seal 需独立验。

## C08.05 · 已确认付款但读回或存储服务尚不可用

原付款确认；索引待同步，或权限已知有效但 Blob／Seal 暂不可用；生产／候选设计。

站内入口 `#/so/soul/SOUL-WAYFINDER/character`。 [从本情境打开原型](prototype/index.html#C08.05/1)

| 步骤／画面 | 当屏动作 | 状态和结果 | 按钮指向 |
| --- | --- | --- | --- |
| 1 · [支付已确认，访问待读回](screens/design/d12-pending-readback.png) · 设计补图 · 沿用 H5 组件 | 先读原回执，然后刷新访问资格，不发新购买。 | 原支付已确认；读权同步完成后再尝试打开。 | [Refresh access](prototype/index.html#C08.05/2) · [View access receipt](prototype/index.html#C07.01/4) |
| 2 · [读权有效，正文暂时不可用](screens/design/d11-storage-recovery.png) · 设计补图 · 沿用 H5 组件 | 权限已有效仍取不到时，重试同一根、版本和合法文件。 | 恢复后在同一页打开；删／清除或策略拒绝时走版本门禁。 | [Retry opening content](prototype/index.html#C08.05/3) · [版本失效](prototype/index.html#C04.06) · [返回上一步](prototype/index.html#C08.05/1) |
| 3 · [有效读权、期限与原回执入口](screens/design/d04-active-read.png) · 设计补图 · 沿用 H5 组件 | 重新核钱包与当前权限后读回。 | 恢复结果必须是原版本真实正文。 | [View access receipt](prototype/index.html#C07.01/4) · [返回上一步](prototype/index.html#C08.05/2) |

**验收**　待索引、暂时不可用、无权和版本失效不是同一个结果；真实 Blob 与 Seal 服务未实跑。

## C10.01 · 当前持有人按 Kind 发布或调整报价

Maker Creator 或确认后的当前持有人；同一 Soul 的 Access。报价按支持的内容 Kind。

站内入口 `#/so/soul/SOUL-WAYFINDER/access`。 [从本情境打开原型](prototype/index.html#C10.01/1)

| 步骤／画面 | 当屏动作 | 状态和结果 | 按钮指向 |
| --- | --- | --- | --- |
| 1 · [持有人 Access 的付费定价](screens/h5/h05-owner-pricing.png) · H5 · 05c0cea 实测 | 从 Owned 的 Manage 进入同一 Soul 的 Access；选 Kind，填价格和时长，Save pricing 并签。 | H5 持有人付 0.02 操作费。买家无扣款；新报价按此 Kind 显示。 | [Save pricing](prototype/index.html#C10.01/2) |
| 2 · [定价确认](screens/design/d25-owner-pricing-sign.png) · 设计重现 · 本轮已走原状态 | 核对当前持有人、对象、Kind、时长和操作费后批准。 | 完成后同一 Access 显示当前报价。 | [Approve and continue](prototype/index.html#C10.01/3) · [返回上一步](prototype/index.html#C10.01/1) |
| 3 · [Memory 报价的逐屏重现](screens/design/d19-quote-memory.png) · 设计重现 · 金额与时长取自本轮实测 | 切 Market Buyer，到同一 Memory 核对报价和时长。 | 只有该 Kind 使用此价格，Character 不继承 Memory 报价。 | [Prepare access request](prototype/index.html#C07.02) · [旧签名价格冲突](prototype/index.html#C10.03) · [返回上一步](prototype/index.html#C10.01/2) |

**验收**　发布／改价复用表单；签名前验证当前管理权和 Kind。Owned 卡入口沿用 Manage 与交易入口。

## C10.02 · 撤下新报价并保留已购访问和收款

当前持有人且该 Kind 有报价；已有买家尚在有效期内。

站内入口 `#/so/soul/SOUL-WAYFINDER/access`。 [从本情境打开原型](prototype/index.html#C10.02/1)

| 步骤／画面 | 当屏动作 | 状态和结果 | 按钮指向 |
| --- | --- | --- | --- |
| 1 · [持有人 Access 的付费定价](screens/h5/h05-owner-pricing.png) · H5 · 05c0cea 实测 | 选择相同 Kind 点 Remove pricing，原钱包审核确认。 | 当前报价关闭；既有买家凭证和收据保留。 | [Remove pricing](prototype/index.html#C10.02/2) |
| 2 · [撤价确认](screens/design/d26-remove-pricing-sign.png) · 设计重现 · 本轮已走原状态 | 核对所选 Kind 和持有人操作费后批准撤价。 | 回 Access 确认原 Kind 当前没有报价。 | [Approve and continue](prototype/index.html#C10.02/3) · [返回上一步](prototype/index.html#C10.02/1) |
| 3 · [付费后实际打开 Memory](screens/h5/h07-paid-memory.png) · H5 · 05c0cea 实测 | 切原买家，在原 Memory 实际读取。 | 到期前可用，之后无新报价时锁定。 | Founding memory · 查看本步结果 · [已到期且无报价](prototype/index.html#C15.02) · [返回上一步](prototype/index.html#C10.02/2) |

**验收**　新买家看不到可签旧报价；历史收款与已授权访问分别读回，撤价不替代撤权。

## C10.03 · 旧报价失效与同值新修订

持有人报价变更后买家重开待签旧请求；另有撤下后以相同金额及时长重发的情境。

站内入口 `#/so/soul/SOUL-WAYFINDER/character`。 [从本情境打开原型](prototype/index.html#C10.03/1)

| 步骤／画面 | 当屏动作 | 状态和结果 | 按钮指向 |
| --- | --- | --- | --- |
| 1 · [金额／时长变化的旧请求](screens/h5/i11-stale-quote-1440.png) · H5 · 05c0cea 实测 | 旧报价金额／时长发生变化，原审核显示 The access quote changed。 | 批准按钮消失，旧请求零付款。 | [Review updated quote](prototype/index.html#C10.03/2) |
| 2 · [Character 当前新报价](screens/h5/h21-updated-character-quote.png) · H5 · 05c0cea 实测 | 返回原内容，打开当前报价；复核新请求 ID、金额和期限。 | 改为 3.00／12 h 后新请求待签。 | [查看同值重发对照](prototype/index.html#C10.03/3) · [返回上一步](prototype/index.html#C10.03/1) |
| 3 · [撤价再同价上架后旧请求仍成交](screens/h5/h11-same-value-old-paid.png) · H5 · 05c0cea 实测 | 另做撤价并同值重发，重开旧审核后确认。 | H5 旧请求仍扣 2.00 并成交，暴露缺少报价修订的缺口。 | [查看修订门禁设计](prototype/index.html#C10.03/4) · [返回上一步](prototype/index.html#C10.03/2) |
| 4 · [同值新修订也要重新审核](screens/design/d13-revision-changed.png) · 设计补图 · 沿用 H5 组件 | 按报价修订及候选快照拦截同值重发旧请求。 | 应重新确认当前报价，原记录仍可查。 | [Review updated quote](prototype/index.html#C07.01/2) · [已签未知时查询原单](prototype/index.html#C07.04) · [返回上一步](prototype/index.html#C10.03/3) |

**验收**　变更金额、时长、代际、已支持的报价修订／手续费策略分别做对照。同值重发的旧 H5 审核已复现错误成交，集成必须补验。

## C10.04 · 无合格 Kind、无管理权或输入无效

旧持有人／普通读者尝试管理，或 Kind 无付费读取能力；部署政策与 H5 表单分开核对。

站内入口 `#/so/soul/SOUL-WAYFINDER/access`。 [从本情境打开原型](prototype/index.html#C10.04/1)

| 步骤／画面 | 当屏动作 | 状态和结果 | 按钮指向 |
| --- | --- | --- | --- |
| 1 · [错钱包回到正确会话](screens/design/d02-wrong-wallet.png) · 设计补图 · 沿用 H5 组件 | 进入同一 Soul 的 Access，先确认当前钱包与持有期。 | 非持有人只看到权限行，不能进入定价签名。 | [Switch demo wallet](prototype/index.html#C10.04/2) |
| 2 · [所选 Kind 无合格付费读取入口](screens/design/d16-unsupported-kind.png) · 设计补图 · 沿用 H5 组件 | 持有人选择没有合格付费入口的 Kind，显示原因，回表单选择支持项。 | H5 Audio 可在配置中选，但无 Audio 内容入口；真实候选按 Kind 注册表裁决。 | [Choose another content kind](prototype/index.html#C10.04/3) · [返回上一步](prototype/index.html#C10.04/1) |
| 3 · [持有人 Access 的付费定价](screens/h5/h05-owner-pricing.png) · H5 · 05c0cea 实测 | 校验可定价 Kind、金额精度、当前报价与期限字段后再保存。 | 不合法字段保留草稿，零扣款。 | [Save pricing](prototype/index.html#C10.01) · [返回上一步](prototype/index.html#C10.04/2) |

**验收**　不能售卖无使用结果的 Kind；H5 空／0 小时与原站/拆包候选的 0 不等价，未核准不开放。

## C10.05 · 按记录管理 scope，与定价和付费撤销分离

当前持有人；同钱包可能有多条 manual／paid 记录。15 负责写入和代理。

站内入口 `#/so/soul/SOUL-WAYFINDER/access`。 [从本情境打开原型](prototype/index.html#C10.05/1)

| 步骤／画面 | 当屏动作 | 状态和结果 | 按钮指向 |
| --- | --- | --- | --- |
| 1 · [持有人 Access 的剩余授权](screens/h5/h03-scope-owner.png) · H5 · 05c0cea 实测 | 定位同 Soul、同 grantee、同记录，核对 Revoke Docs／Assets／all 的影响范围。 | 实走 Revoke Docs 后 Sprite 留存；仅有 Memory 的单条记录可整体撤销。 | [查看精确影响](prototype/index.html#C10.05/2) |
| 2 · [精确 scope 的撤销影响](screens/design/d10-scope-selection.png) · 设计补图 · scope 映射待定 | 候选精确撤销前先审核要移除的权限和保留的权限。 | 只有有可靠 Kind/scope 映射时才显示细粒度按钮。 | [Review scope change](prototype/index.html#C10.05/3) · [返回上一步](prototype/index.html#C10.05/1) |
| 3 · [Memory 授权撤销后锁定](screens/design/d33-revoked-memory.png) · 设计补图 · 沿用 H5 组件 | 原钱包确认后用受邀钱包逐项回读。 | 撤销项锁定；其他来源或 scope 各自有效。 | [Check current Access](prototype/index.html#C04.07) · [撤销独立付费条目](prototype/index.html#C10.06) · [返回上一步](prototype/index.html#C10.05/2) |

**验收**　H5 的 Docs/Assets 组合不等于生产 mask。最后一个 scope 与撤整条分开，读写委托交 15 复核。

## C10.06 · 持有人撤销单项付费访问

Maker Creator 管理该 paid entry；原买家已付款，可能另有独立读取 Grant。

站内入口 `#/so/soul/SOUL-WAYFINDER/access`。 [从本情境打开原型](prototype/index.html#C10.06/1)

| 步骤／画面 | 当屏动作 | 状态和结果 | 按钮指向 |
| --- | --- | --- | --- |
| 1 · [持有人撤销独立 Character 付费访问](screens/design/d34-paid-character-management.png) · 设计重现 · 本轮已走原状态 | 在同一 Soul Access 找到买家对应 paid Kind，点 Revoke purchaser access 并签。 | 撤销只终止此付费条目的未来读取，不清旧收据。 | [Revoke purchaser access](prototype/index.html#C10.06/2) |
| 2 · [持有人已撤销读权](screens/design/d15-revoked.png) · 设计补图 · 沿用 H5 组件 | 切回买家回到同一内容，核对仍有无其他合法来源。 | 无其他来源时重新锁定；原付款余额保持。 | [View original receipt](prototype/index.html#C15.05/3) · [Check current Access](prototype/index.html#C08.04) · [返回上一步](prototype/index.html#C10.06/1) |

**验收**　仅针对当前管理权和该条访问；独立 Grant 保持独立。真实退款机制需按业务能力，现有 revoke 不自动退款。

## C15.01 · 到期且有有效报价，主动重购

已付费 Memory 到期，或 Character 24 h 到期；没有其他有效来源。

站内入口 `#/so/soul/SOUL-WAYFINDER/memory`。 [从本情境打开原型](prototype/index.html#C15.01/1)

| 步骤／画面 | 当屏动作 | 状态和结果 | 按钮指向 |
| --- | --- | --- | --- |
| 1 · [到期后同一 Character 锁定](screens/h5/i08-expired-in-place-320.png) · H5 · 05c0cea 实测 | 停留原页直到到期，核对正文和下载收回。 | 320 px 实走无需刷新。H5 通用受限提示。 | [查看当前报价入口](prototype/index.html#C15.01/2) |
| 2 · [到期且可重购](screens/design/d07-expired-offer.png) · 设计补图 · 沿用 H5 组件 | 在当前内容查有效报价和原回执，主动重审。 | H5 新购买从新确认起算，不把旧付款当续期。 | [Review current offer](prototype/index.html#C15.01/3) · [View original receipt](prototype/index.html#C15.02/2) · [返回上一步](prototype/index.html#C15.01/1) |
| 3 · [到期后 Memory 新报价](screens/h5/h15-repurchase-memory-quote.png) · H5 · 05c0cea 实测 | Memory 实例核对现价 1.25／2 h，再准备新请求。 | 沿用原内容 Kind，按最新报价。 | [Prepare access request](prototype/index.html#C15.01/4) · [返回上一步](prototype/index.html#C15.01/2) |
| 4 · [到期后 Memory 新请求审核](screens/h5/h17-repurchase-memory-sign.png) · H5 · 05c0cea 实测 | 钱包审核明确批准 REQ-00109。 | 保留旧请求 REQ-00102；没有自动扣款。 | [Approve and continue](prototype/index.html#C15.01/5) · [返回上一步](prototype/index.html#C15.01/3) |
| 5 · [新购 Memory 回执](screens/h5/h19-repurchase-memory-receipt.png) · H5 · 05c0cea 实测 | 核对新收据并打开同一 Memory。 | 余额 99.00→97.75，两笔明确购买各一张收据；新期限按新确认。 | [Read unlocked content](prototype/index.html#C15.01/6) · [返回上一步](prototype/index.html#C15.01/4) |
| 6 · [付费后实际打开 Memory](screens/h5/h07-paid-memory.png) · H5 · 05c0cea 实测 | 读同一 Memory 的 Founding memory。 | 真正恢复原内容的使用。 | Founding memory · 查看本步结果 · [返回上一步](prototype/index.html#C15.01/5) |

**验收**　无自动续费；确认当前报价、不同原请求和两次各自明确的付款；展示历史和当前资格。

## C15.02 · 到期无报价，退出或查历史

旧访问已经到期；报价撤下、未重发或 Kind 不可售；原付款记录可查。

站内入口 `#/so/soul/SOUL-WAYFINDER/memory`。 [从本情境打开原型](prototype/index.html#C15.02/1)

| 步骤／画面 | 当屏动作 | 状态和结果 | 按钮指向 |
| --- | --- | --- | --- |
| 1 · [到期且本内容无在售报价](screens/h5/h08-expired-no-offer.png) · H5 · 05c0cea 实测 | 从同一内容页核对报价已撤，正文和下载不可用。 | 无可签新报价；原账本历史独立。 | [View original receipt](prototype/index.html#C15.02/2) |
| 2 · [到期历史回执与当前权限](screens/design/d05-history-expired.png) · 设计补图 · 沿用 H5 组件 | 从 Saved requests 查看旧付款和当前资格。 | 历史只说明已结算；可返回原内容的当前状态。 | [View current access](prototype/index.html#C15.02/3) · [返回上一步](prototype/index.html#C15.02/1) |
| 3 · [到期且无报价](screens/design/d08-no-offer.png) · 设计补图 · 沿用 H5 组件 | 退回 Access 或退出，等待当前持有人重新提供策略。 | 无再扣款、无内容可取。 | [Check Access](prototype/index.html#C10.01) · [返回上一步](prototype/index.html#C15.02/2) |

**验收**　历史收据保留且不重新解锁。H5 旧回执仍误标 Read unlocked content，点击后实际上被拦。

## C15.03 · 显式提前续期或过期续期 · 原站／拆包候选

同一买家、同一 Kind、当前代际的有限期记录；以支持付费策略的 Sprite 为例。有效报价及钱包确认；无到期条目不适用。

站内入口 `#/so/soul/SOUL-WAYFINDER/sprite`。 [从本情境打开原型](prototype/index.html#C15.03/1)

| 步骤／画面 | 当屏动作 | 状态和结果 | 按钮指向 |
| --- | --- | --- | --- |
| 1 · [有效读权中的显式续期入口](screens/design/d27-renewal-entry.png) · 设计补图 · 候选续期 | 在原内容查当前到期；通过可用入口选择明确续期。 | 普通回访直接读；续期是额外主动请求。 | [Review renewal](prototype/index.html#C15.03/2) · [无定时到期](prototype/index.html#C08.03) |
| 2 · [显式续期报价](screens/design/d06-review-explicit-renewal.png) · 设计补图 · 依据原站与拆包候选 | 核对 Sprite、价格、费用、支付方、现到期与新期限起算。 | 同代际有限期以 max(执行时钟，旧到期) 为基点；活跃追加剩余，已过期从执行时起。 | [Continue to wallet review](prototype/index.html#C15.03/3) · [返回上一步](prototype/index.html#C15.03/1) |
| 3 · [续期的最终审核](screens/design/d28-renewal-sign.png) · 设计补图 · 候选续期 | 钱包最终确认同一对象、付款钱包和预计到期。 | 签名之后才有额外付款。 | [Approve and continue](prototype/index.html#C15.03/4) · [返回上一步](prototype/index.html#C15.03/2) |
| 4 · [续期后新期限读回](screens/design/d29-renewal-receipt.png) · 设计补图 · 候选续期 | 签名后核对新的到期、原报价身份和独立收据。 | 读回同一内容。候选续期需另取证。 | [Open Sprite](prototype/index.html#C15.03/5) · [返回上一步](prototype/index.html#C15.03/3) |
| 5 · [授权钱包打开私有 Sprite](screens/h5/h13-authorized-private-sprite.png) · H5 · 05c0cea 实测 | 按新期限打开同一受保护 Sprite 并获取对应 PNG／配置。 | 打开器采用 H5 手动授权读回图作对照；候选付费版本需另取证。 | Download PNG · 查看本步结果 · [View prior receipt](prototype/index.html#C15.03/4) · [返回上一步](prototype/index.html#C15.03/4) |

**验收**　仅原站源码和拆包候选支持该语义，H5 无提前续期。费用示例不是生产费率；集成先绑定部署和当前报价。

## C15.04 · 撤销或换手后按当前权利重走

买家有旧收据，当前原因是持有人撤销或代际变化，而非自然到期。

站内入口 `#/so/soul/SOUL-WAYFINDER/character`。 [从本情境打开原型](prototype/index.html#C15.04/1)

| 步骤／画面 | 当屏动作 | 状态和结果 | 按钮指向 |
| --- | --- | --- | --- |
| 1 · [持有人已撤销读权](screens/design/d15-revoked.png) · 设计补图 · 沿用 H5 组件 | 持有人撤销后回同一内容，查看当前 Access 和旧收据。 | 原付款保留，读权按独立来源计算。 | [Check current Access](prototype/index.html#C15.04/2) · [换手场景](prototype/index.html#C04.08) |
| 2 · [新代际的 Access 再核对](screens/design/d31-new-epoch-access.png) · 设计补图 · 沿用 H5 组件 | 若是 Soul 换手，核对新 owner 和当前代际再查报价。 | 旧期不能拿旧请求续期；本轮 H5 换手后报价和授权清空。 | [View original receipt](prototype/index.html#C15.05/3) · [当前有效报价](prototype/index.html#C07.01) · [返回上一步](prototype/index.html#C15.04/1) |

**验收**　撤销和换手给具体原因；只有当前持有人提供当前策略后，才可另发合法请求。

## C15.05 · 期限结束后保留合法本地导出与历史

读者曾合法下载 soul.md，随后到期、撤销或换手。

站内入口 `#/so/soul/SOUL-WAYFINDER/character`。 [从本情境打开原型](prototype/index.html#C15.05/1)

| 步骤／画面 | 当屏动作 | 状态和结果 | 按钮指向 |
| --- | --- | --- | --- |
| 1 · [Character 正文与下载](screens/h5/i07-reader-download-390.png) · H5 · 05c0cea 实测 | 有效期内下载并校验本地文件。 | 文件已保存到设备。 | [回到到期状态](prototype/index.html#C15.05/2) |
| 2 · [到期后同一 Character 锁定](screens/h5/i08-expired-in-place-320.png) · H5 · 05c0cea 实测 | 到期后回同一页验证新下载被收回；从 Saved requests 进入原付款。 | 另在 390 px 保存并撤销后读回同一 843 字节本地文件，页面新下载受阻。 | [View original receipt](prototype/index.html#C15.05/3) · [返回上一步](prototype/index.html#C15.05/1) |
| 3 · [Character 旧付款与当前权限](screens/design/d32-history-character.png) · 设计补图 · 沿用 H5 组件 | 核对历史及当前锁定状态。 | 从当前政策选择重购、授权或退出。 | [View current access](prototype/index.html#C15.05/2) · [返回上一步](prototype/index.html#C15.05/2) |

**验收**　V1-07 要求停止新的保护读取；已经合法复制的明文不承诺远程收回。
