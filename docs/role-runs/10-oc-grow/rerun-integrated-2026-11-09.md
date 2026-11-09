# 10 · 自用 OC 养成者 · 冻结候选独立复跑

2026-11-09（莫斯科时间） · `e272e25c77d5982c87e3b03c18e0b6afb172f670`

**主线通过。** OC Owner 从新建的封面 Soul 开始，在同一资产上永久开启衣柜、两次换装并各存一套。刷新、关页重开后读回四种状态，应用旧搭配、改名和删除引用后按像素核对原成图。另一钱包无法查看私有搭配、原保存请求或私有来源。**未达到目标图与交接验收的是 P04/P06 的搭配入口和统一预览，以及目录到角色 15/16 时未带上当前 Soul。** 同一 Soul 的内容授权操作可以从资产详情完成，见下文。

## 实际入口与构建

先检查 [8759 角色入口](http://127.0.0.1:8759/journeys/index.html#10-oc-grow)。首次两份响应都为 HTTP 200 且指纹正确；浏览器启动前二次校验时，8759 的入口 HTML 变成 `4ac01a86cf7a8f0c070330648b143e97ad948037fd777b2b447598caf8d0ca08`。磁盘的 `preview-final/app.js` 也不是指定版本。本轮从只读 `preview-reviewed-e272e25-frozen` 目录在 8859 启动，实际打开 [冻结角色入口](http://127.0.0.1:8859/journeys/index.html#10-oc-grow)。以下为 8859 的 GET 响应：

| 文件 | HTTP | SHA-256 |
| --- | --- | --- |
| `app.js` | 200 | `5bbd450ddd3c977b6ca2c5f067bf6ee0f89761112d4d7368f0c985441151b687` |
| `journeys/index.html` | 200 | `2d5c76e952445f9014d5066ed06f11e0513243f8f2f78d88c6a7820ae16683fb` |

Chrome 156 全新 Playwright 上下文，从目录点击 **打开 H5 起点**，由 `?journey=10-oc-grow` 进入 Create Soul 并自动切为 **OC Owner**。新账本的请求列表为空。目录八张目标图逐张解码，并与角色目录中的原图逐字节比对。桌面为 1440 × 1050，另在同一账本核对 390 × 844 与关键屏 320 × 740。费用、权限和签名结果均为 H5 浏览器账本行为。可对照[上一轮旅程和原件](journey.md)。

## 从入口到使用结果

| 顺序 | 本轮实际操作 | 读回结果 |
| --- | --- | --- |
| 1 · 新建 | **Create Soul** 填 `Wayfinder · Field Journal`，上传 `oc/oc-wayfinder.png` 后用 **Use this crop**，紧接着 **Continue**。填 **Soul Character** 与 **Founding Memory**，保留封面模式和未挂牌选项。**Review fees & continue**，完成存储与创建两阶段。 | `REQ-00101` 发行 `SOUL-00102`，OC `OC-00102`、State `STATE-00102`、持有期 0。裁切封面已保存，进入详情的 Wardrobe 时为 **Setup available**。 |
| 2 · 永久开启 | **Wardrobe → Set up wardrobe**。固定底图为 `oc/oc-wayfinder.png`，加入 `wardrobe-demo/signal-teal.png`、`signal-amber.png`。将 `Signal overlay` 设为 **Wardrobe Slot**，容量 1，默认 Teal。**Review wardrobe setup → Create Soul equipment**，分别确认存储和装备状态。 | 错尺寸 32 × 32 PNG 被拒，换 800 × 800 后继续。只批存储时衣柜未开启；`REQ-00103` 第二阶段确认后，**View same Soul → Wardrobe** 显示 **Permanently enabled**。Soul、OC、State、持有人、持有期、封面、人格和创始 Memory 读回相同。衣柜从装备修订 1 的 Teal 开始。[最终确认](screens-integrated-2026-11-09/01-permanent-approval.png) |
| 3 · 换两次、存两次 | 在 **Signal overlay** 槽选 **Amber signal → Replace selected**。到页面下方 **Pack content → Named loadouts → Unlock private loadouts**，保存 **Amber Archive**。换回 **Teal signal**，同法存 **Teal Patrol**。每套各批 **Review private storage cost** 与 **Approve private library update**。 | 第一次试穿未写入，替换后装备修订 2，`REQ-00105`。保存 `REQ-00106` 产生引用 `LOOK-00107`。第二次替换为修订 3，`REQ-00108`。保存 `REQ-00109` 产生引用 `LOOK-00110`。私有库到修订 2，两次保存均保留当时的装备修订。[试穿画面](screens-integrated-2026-11-09/02-try-on.png) |
| 4 · 刷新和重开 | 刷新页面，切 **View original export**、**View current appearance**；向下解锁，分别点两张存档的 **View**。关闭 H5 标签页，在同一隔离上下文重开该 Soul 的 Wardrobe 并再次解锁。 | 原图无叠加框，当前是 Teal。两套存档分别引用 2 与 3，点 **View** 只读引用。重开后当前 Canvas 与两条引用均可读。390 与 320 也能打开两套详情；从旧搭配审阅点 **Back** 后仍为修订 3。[桌面读回](screens-integrated-2026-11-09/03-loadouts-desktop.png) · [390 存档](screens-integrated-2026-11-09/04-loadouts-390.png) · [320 审阅](screens-integrated-2026-11-09/05-review-320.png) |
| 5 · 应用旧搭配 | **Amber Archive → View → Apply to Soul**，审阅 `Teal signal · Maker style → Amber signal · Maker style`。**Review equipment request** 后模拟 **Sign · result unknown**，刷新并点 **Query original transaction**。 | 查询前仍为 Teal、修订 3。`REQ-00111` 查得成功，回衣柜为 Amber、装备修订 4，两个私有引用仍在。Amber 画布与第一次穿戴逐像素相同。[应用后的当前](screens-integrated-2026-11-09/08-applied-amber.png) · [应用后独立回看原图](screens-integrated-2026-11-09/09-original-art.png) |
| 6 · 改名、删除并再次刷新 | **Amber Archive → Rename → Save name**，改为 **Amber Field Notes**。存储确认后取消第二阶段，刷新并 **Resume original request**，继续确认。删除 **Teal Patrol**，完成两阶段后刷新并解锁。 | 改名 `REQ-00112` 保留引用 ID 和捕获修订 2。删除 `REQ-00113` 后只余 Amber Field Notes。私有库修订 4，当前仍为 Amber、装备修订 4。原成图与初建时一致，当前画布与删除前一致。[最终搭配库](screens-integrated-2026-11-09/10-final-library.png) |

同一浏览器的 Canvas PNG data URL 字符串摘要（SHA-256）：

| 画面 | 对比点 | SHA-256 |
| --- | --- | --- |
| 原成图 | 创建后详情、开启后、刷新、应用旧搭配、改名、删除及内容分支结束 | `ee7a7e364172423afa6d96c88920177c42aa4b3a69b74bb0c0bf90cfc16fa831` |
| Teal 装备 | 开启后的默认款、第二次换装、刷新、关页重开 | `4868f82ca717659a1bdcf77e6803e943f2e934ac7fafb0c5ae4ec719c052b939` |
| Amber 装备 | 第一次替换、应用旧存档、改名和删除后 | `c6e261ace1ab2486b413527782a9c1e6c3ec73d9022600d66589d31308b6350c` |

两套存档都在时切 **Market Buyer** 并刷新同一衣柜直链。页面要求连接当前持有人，既无搭配名称也无解锁入口；详情 Wardrobe 标签只显示状态。直开 `REQ-00106` 要求切回准备钱包。回 OC Owner 解锁可再次读两套。资产一直归 OC Owner，仍未挂牌、未附加 Pack，也未发行或占用独立 Component。换装用的是私有 V1 的上传样式，不需要发布 Maker、买 Pack 或买 Maker access。[另一钱包的衣柜](screens-integrated-2026-11-09/06-other-wallet.png)

**私有源另验。** OC Owner 展开 **Soul and source details**，看到 `MAKER-00104 · V1 · Private source`。Market Buyer 在 Templates 查不到该来源，打开 Player 直链无法开始。再打开 `#/ac/maker/MAKER-00104/composable`，只见 **Maker unavailable to this wallet.**，图层、来源标题与发布按钮均未呈现。点 **Switch demo wallet** 切回 OC Owner，才恢复私有草稿界面，直接 **Publish** 禁用。旧版 Creator 直链曾让他钱包看到只读图层，这一候选已修复。[Creator 直链被挡](screens-integrated-2026-11-09/07-private-source-denied.png)

## 目标图逐张对照

| 原目标图 | 本轮对照 |
| --- | --- |
| [P01 入口](prototypes/P01-wardrobe-entry.png) | 同一 OC 的详情 Wardrobe 能进入设置，永久启用后能打开衣柜。目录步骤入口是 **My Souls**，用本轮资产的 **Manage** 进入。 |
| [P02 图层策略](prototypes/P02-layer-policy.png) | 固定底图、可换槽、默认款、画布校验和 **Review wardrobe setup** 均可用，预览可见。 |
| [P03 永久确认](prototypes/P03-permanent-approval.png) | 审阅与两段批准保留。第二阶段明确提示同一 Soul 永久启用，确认后回原 Soul。目录的 **Saved requests** 可按原编号找回审批。 |
| [P04 试穿与搭配入口](prototypes/P04-try-on-and-loadouts.png) | **Replace selected** 可用，试穿与当前在实际衣柜中上下排列，提交动作位于预览下方。顶部只有 **Refresh / Component Market**，无目标图的 **Private loadouts** 入口。 |
| [P05 保存审批](prototypes/P05-save-approval.png) | 两阶段批准、取消后恢复同一请求和确认后再次解锁均通过。 |
| [P06 四种外观](prototypes/P06-four-appearance-views.png) | 四种状态均可读；原图与当前在上方预览，两个 **View** 位于下方 Pack 区，只展示槽引用、没有存档图。旧搭配图可从 **Apply to Soul** 的审阅看到。 |
| [P07 应用旧搭配](prototypes/P07-apply-old-look.png) | 审阅显示同一 Soul、当前修订、槽位差异和预览。签后未知可查询同一请求，成功后装备修订递增。 |
| [P08 钱包门槛](prototypes/P08-owner-gate.png) | 他钱包衣柜与保存请求均受限，切回持有人可恢复。Creator 私有源直链也受限。 |

## 持有人分支与跨角色交接

在同一新建的 `SOUL-00102` 上，OC Owner 到 **Memory → Append memory** 增补一条记录（`REQ-00114`）。然后到 **Access** 给 Market Buyer 仅授予 **Append Memory**（`REQ-00116`）。切 Market Buyer 可提交新记忆（`REQ-00118`），但读不到既有 Memory。OC Owner 回读追加内容后撤销（`REQ-00120`），Market Buyer 不再能追加。再单独授予 **Memory**（`REQ-00121`），Market Buyer 能读原记忆，仍不能追加或打开衣柜。最终原 Soul 有三条记忆，搭配库和装备仍各为修订 4。[追加权限实证](screens-integrated-2026-11-09/12-append-only.png)

目录 P08 的两条交接链接能进入 15 的 `grant` 与 16 的 `owner-grant`，但后续 H5 链接均是 `#/so/soul/SOUL-WAYFINDER/access`，页面说明也切到预置 Wayfinder / Maker Creator。实点两个 H5 链接均打开 `SOUL-WAYFINDER`；实际钱包仍是 OC Owner，因此目标页没有 **Grant access**。样例需另切 Maker Creator，无法直接延续本轮新建的 Soul。需要继续本轮资产时，从 **My Souls → Manage → Access** 手动返回同一 ID。[目录交接证据](screens-integrated-2026-11-09/11-handoff-fixture.png) · [实际落点](screens-integrated-2026-11-09/13-handoff-actual-destination.png)

## 缺口与验收条件

| 级别 | 精确复现 | 验收条件 |
| --- | --- | --- |
| 目标交互未齐 · P04/P06 | 打开未挂牌自用 OC 的 Wardrobe，选样式试穿，再往下滚动到 **Pack content → Named loadouts**。顶部没有私有库入口，当前与试穿须上下看，解锁后的 **View** 只有引用字段，不能在同一预览区切四种外观。[试穿](screens-integrated-2026-11-09/02-try-on.png) · [存档读回](screens-integrated-2026-11-09/03-loadouts-desktop.png) | 持有人可从衣柜顶部直达私有区。同一预览区能切原图、当前与两套存档；浏览不提交，旧存档仍须经差异审阅才应用。保存和管理搭配不经过 Pack 权益操作。 |
| 同一资产的自动交接阻断 · P08 → 15/16 | 点击目录第 8 步两条角色交接，再点 **打开此步的 H5 入口**，目标是预置 `SOUL-WAYFINDER`，非本轮资产。[目录交接](screens-integrated-2026-11-09/11-handoff-fixture.png) | 能从角色 10 的已完成上下文接续当前 Soul 的 Access，保留该 Soul ID 并明确当前持有人钱包。若目录仅提供样例，链接要明确标成预置样例，并给出返回本人资产的入口。 |
| 320 可读性 · P07 | 320 宽打开 **Apply to Soul** 审阅，`Changed` 徽标断成两行，**Back** 与提交键需在弹窗内继续滚动；实际可操作，页面无横向溢出。[320 审阅](screens-integrated-2026-11-09/05-review-320.png) | 320 宽保持状态词完整，窄屏内仍可访问取消与确认，弹窗无横向裁切。 |

复跑范围为从新建 OC 到使用结果，以及上述同一 Soul 的 Memory 分支。导入入口由角色 11 独立验收。
