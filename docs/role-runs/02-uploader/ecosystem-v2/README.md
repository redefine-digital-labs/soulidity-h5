# 02 · 原生 Soul 创建与首次接收

2026-11-09（莫斯科时间）。S01 原生建档、S02 带图层创建均从发布 H5 的角色入口实际走到 Owned 接收。普通 Soul 的持有人重新打开同一资产，下载并核对角色原文，读回创始记忆。带图层的 Soul 在同一衣柜替换、刷新、卸空，交给角色 10 后继续读到原 ID 和修订。错钱包、取消、拒签、确认失败、未知查询、跨标签同步、已付归档和挂牌卡分支均另跑。

[打开可浏览原型](prototype.html) · [细分与覆盖](coverage.md) · [集成、独立验收和生产交接](handoff.md)

11-17 在冻结 `7ff6408` 上补齐了同一上传 Soul 从永久开启到独立 External Item 的发行、收件、实装和 07／10 接续。角色 02 沿用原创建入口，上传 V1 在自愿公开后成为准确的兼容目标。该包的装备归属和付费 Pack 仍按历史规则，11-17 已定规则及新版复验见交接。[实跑与证据](continuation-2026-11-17.md) · [兼容实例原型](prototype.html#s02-external-start)

11-15 续审补齐了普通自上传 Soul 收件后从同一对象独立开启衣柜、换装、卸空、再装和角色 10 接续。另实跑上传 V1 的精确版本发布，并核对其独立装备策略。[本轮证据](continuation-2026-11-15.md) · [后开原型](prototype.html#s02-later-off)

## 证据口径

| 层次 | 版本与范围 |
| --- | --- |
| 管理台账 | 私有 `codex/ecosystem-role-atlas`，`0b3cfce9846f7b82834777f15490f33134bb15ab` 的 S01、S02，任务 02。 |
| H5 本轮实拍 | 已发布产品 Git `05c0cea16454531ff5a633e914e33830e9aaf287`，发布记录 `cc5cf99f71f1ae359f617a3e1f972f538744a93d`。冻结包 SHA-256 `b88458f09be2d331278cecaecd66d6a3b997cb26259f5569c9baf8d2ecdc1856`。本轮使用 HTTP 200 的独立回环端口 8922，入口 `/journeys/index.html#02-uploader`。应用 SHA-256 `7fffc3ae87fc4492d6b918b9573d908a128b7a6d795853acf499ec94b69873ca`，入口 SHA-256 `2d5c76e952445f9014d5066ed06f11e0513243f8f2f78d88c6a7820ae16683fb`。本轮实拍在 `screens/`。 |
| 设备与账号 | 全新 Chrome 156.0.8078.80，独立 1440 × 960 与 390 × 844 两组本地账本。另测 320 × 740 裁切和衣柜。主钱包 OC Owner，对照钱包 Market Buyer。新标签仍在同浏览器配置；第二标签同步覆盖已知请求状态。 |
| 目标原型 | 原型里标为「本轮 H5 实拍」的画面来自上述跑测，按钮下方是可点击的原型路径。标为「生产目标 · 设计补图」的屏以本次首发规格与 J24 执行单为依据，用同一项目画材和 H5 表单／回执结构描述门禁。它们没有生产回执。 |
| 生产 | 已有历史证据、较新官网只读复核和待放行候选分别列在交接。此轮无真钱包、广播、Walrus、Seal 或主网状态变更。下一轮须独立验收新的冻结候选。 |

使用原型时，桌面从左侧选择场景，手机用「旅程步骤」下拉框。每屏底部操作跳到对应目标状态，桌面与手机原图可展开。站内路由中的编号取自对应实跑，正式复跑时用自己的回执 ID。资产使用沿用原 Create、My Souls、详情、装备板和审批组件。

原型首轮 52 屏及续审新增 8 屏均按 1440、390 和 320 检查图像、按钮去向和横向溢出。[首轮记录](evidence.json)和[续审记录](2026-11-15/evidence.json)包含桌面及手机实拍路径、SHA-256、回执及结果。生产画板单独标明。

## S01 原生创建及首次接收

前提是有公开封面以及角色与创始记忆素材。用入口中的 OC Owner 从 Create Soul 直接创建。S01 的回执来源为 Direct create，无 Maker 绑定。以发起钱包为首次持有人。

| 顺序 | 本轮点击与状态变化 | 原型与实拍 |
| --- | --- | --- |
| 1. 开始、裁切 | 角色起点 → Basic Info，填名称和简介。未选封面点 Continue 会被挡回。选真实 1200 × 640 PNG，1.25× 裁切得到 1024 × 1024。Escape 取消、替换取消和刷新后读回均验证。用项目封面继续。 | [入口](prototype.html#s01-entry) · [封面](prototype.html#s01-cover) · [裁切](prototype.html#s01-crop) · [320px](screens/m-02b-320-wide-crop.jpg) |
| 2. 写入内容、预览 | Living Content 用文件控件传合成 `soul.md`、`memory.md`。使用上传封面，跳过可选技能。Continue → Ready to Mint，核对名称、封面、原文和 5% 版税，保留未挂牌。 | [内容](prototype.html#s01-content) · [预览](prototype.html#s01-preview) |
| 3. 两阶段 | Review fees & continue → Review storage cost，批准 0.04 demo USDC 后仍无 Soul。第 2 阶段 Create Soul 显示 0.06 demo USDC，确认成功才发行。H5 的金额分屏出现。 | [存储](prototype.html#s01-storage) · [发行](prototype.html#s01-mint) |
| 4. 首次接收 | 同一 `REQ-00101` 成功后点 My Souls，从 Owned 自动看到 `SOUL-00102`，外侧仅 Manage 和 Sell。Manage 打开同一 Soul，读到 `OC-00102`、`STATE-00102`、原封面、Direct create、原持有人。 | [回执](prototype.html#s01-receipt) · [Owned](prototype.html#s01-owned) · [同一详情](prototype.html#s01-overview) |
| 5. 实际使用与退出 | 新标签从 My Souls 再开原 ID，持有人下载 `soul.md`，字节等于上传文件。Memory 页初始文本等于输入。切 Market Buyer，两文均受保护、公共封面可读，Owned 无该目标。换回后重新读到原权限。Wardrobe 显示可设置；既有 Soul 后补属角色 10。 | [新标签](prototype.html#s01-cold) · [Character](prototype.html#s01-character) · [Memory](prototype.html#s01-memory) · [非持有人](prototype.html#s01-nonowner) · [衣柜未开](prototype.html#s01-no-wardrobe) |

存储/发行演示收据 `REQ-00101/1/1` 与 `REQ-00101/2/2`，合计 0.10 demo USDC。收据、Owned 和 Manage 的 ID 一致。Character 输入和下载 SHA-256 均为 `7919b39b979ccc945749cf847f9856aa4aa2df904876c7bca01f5c20ea14ef77`。Memory 的合成输入 SHA-256 为 `cfa11618d01bc0c83d5cc53490986d0a54f3bcf141a1c91adb8e04b1cf679084`，本轮另核本地账本文本及页面正文相等。Memory 的生产独立下载/原字节验证继续列为门禁。

S01 另一成功分支是创建时挂牌。在普通预览勾选 List this Soul at launch、填 7 demo USDC，走同两段审核。原钱包在 Owned 首次看到 `SOUL-00104`，仍是 owner。卡片显示 Manage 与 Manage listing；后者打开同一资产 `/listing` 的交易区。挂牌是发布状态，未发生买入、交付或成交费。角色 18 接续撤单与交易。[报价选择](prototype.html#s01-launch) · [挂牌 Owned](prototype.html#s01-listed) · [交易区](prototype.html#s01-listing-controls)

## S02 创建即永久开启衣柜

S02 沿用同一个原生创建入口。用 `oc-look-b.png` 裁切为原封面、`oc-look-a.png` 作固定底图，上传 Teal / Amber 两张 800 × 800 叠层。选择文件和合成使用已发布 H5 的 LayerSetup。此上传路径的私有来源不等同 Creator/Player Complete 的来源。

| 顺序 | 本轮点击与状态变化 | 原型与实拍 |
| --- | --- | --- |
| 1. 图层及槽 | Living Content → Set up wardrobe from PNG layers。空配置的 Continue 不推进；32 × 32 被拒。传入底图及正确叠层，设置固定底图和可选 Trail signal。必选槽清空默认时不能提交，重新选默认可恢复。刷新草稿后图层合成等于刷新前。 | [图层](prototype.html#s02-layers) · [错尺寸](prototype.html#s02-size) · [缺默认](prototype.html#s02-default) |
| 2. 预览与不可逆确认 | Ready to Mint 分开显示原封面与初始装扮，带图层时无创建时挂牌。先批准 0.04 存储，原账本未生成 Soul；随后 0.06 发行和永久开启提示，第二次确认才写入。 | [预览](prototype.html#s02-preview) · [存储](prototype.html#s02-storage) · [最终审批](prototype.html#s02-mint) |
| 3. 同一 ID 进 Owned | `REQ-00105` 生成 `SOUL-00106`。从回执点 My Souls，Owned 卡只有 Manage / Sell。Manage → Wardrobe 显示 Permanently enabled 与私有 `MAKER-00107 · V1`，原封面像素相同。Open Wardrobe 看到 Teal、修订 1、固定底图。 | [回执](prototype.html#s02-receipt) · [Owned](prototype.html#s02-owned) · [详情](prototype.html#s02-detail) · [初始衣柜](prototype.html#s02-initial) |
| 4. 保存、刷新、卸空 | 点 Amber，试穿与当前分别可见，Cancel try-on 无写入。再试穿并 Replace selected，0.02 demo USDC，点 Refresh 和浏览器刷新都读回 Amber、修订 2。Unequip 再扣 0.02，刷新读空槽和固定底图，修订 3。原封面可单独打开，设置直链显示已有衣柜。 | [试穿](prototype.html#s02-try) · [刷新 Amber](prototype.html#s02-equipped) · [空槽](prototype.html#s02-empty) · [320px 衣柜](screens/m-26b-320-wardrobe.jpg) |
| 5. 角色交接 | 在目录「替换、刷新和卸下」进入 `#10-oc-grow/wardrobe?from=02-uploader/equipped`，点此步入口。继续 OC Owner，从 My Souls 的同一资产 Manage → Wardrobe，仍是 `SOUL-00106`、修订 3 和空槽。 | [交接](prototype.html#s02-handoff) · [接续者 Owned](prototype.html#s02-handoff-owned) |

另开独立本地账本测试容量 2。第一位置是必选且有默认 Teal，替换后 Restore included default 把它恢复。第二位置从空槽装入 Amber 再卸空，第一位置仍为 Teal。四笔装备变更后修订 5、底图保留。这是和主案例不同的夹具，画面上的 `SOUL-00102` 只在该独立账本内对应必选槽。[必选位置](prototype.html#s02-required) · [可选第二位置](prototype.html#s02-position) · [两位恢复](prototype.html#s02-restored)

## 失败与恢复

| 分支 | 实际结果与可用下一步 |
| --- | --- |
| 未连接、另一个钱包、错钱包续签 | 断连隐藏写表单；Market Buyer 在同一 Create 路由看到自己的空草稿，换回 OC Owner 读回原草稿。Market Buyer 直开 `REQ-00101` 时只见切回准备钱包提示，不能 Approve 或 Resume。连回 OC Owner 可继续原请求。[未连接](prototype.html#s01-disconnected) · [错钱包](prototype.html#s01-wrong-wallet) |
| 第 1 段取消 | Cancel review 后是 0/2，余额不变，原请求恢复到存储。[取消](prototype.html#s01-cancel) |
| 存储已付、拒签或确认失败 | 拒签与确认失败分别用 Simulated wallet response 执行。均保持同请求 1/2、原存储支出和零发行。恢复只回 Create Soul，确认失败时 attempt 变更，历史保留。[拒签](prototype.html#s01-declined) · [确认失败](prototype.html#s01-failed) |
| 发行签后结果未知、刷新与跨标签 | 选 Sign · result unknown。刷新后原签名引用仍在，Retry same request 未创建或扣费；Stop retrying 被拒。Query original transaction 对原请求结算，另一标签同步成功；两个阶段总计两条收据、仅一个新 Soul。[未知](prototype.html#s01-unknown) |
| 已知未发行且已付，主动停止 | 在另一夹具确认存储后取消审核，再确认 Stop retrying。Archived 保留 1/2 和原费用，未出现 Soul，未发生自动退款。后继处理按实际状态重审。[归档](prototype.html#s01-archive) |

未知的生产结果须查原交易、effects 和已付资源，候选尚需实际故障与恢复验收。H5 的本地查询结算只能证明交互与模拟账本一致。[生产未知与读回画板](prototype.html#p-unknown)

原产品画面依据是原 J24/J25 上传与内容表单、J26–J27E 预览和回执、J35 受控原衣柜，以及 V1-04/05/07/11。候选中的既有差异及需集成的操作在交接文档单列。
