# 12 · NFT 关联、托管与兼容接收

从 NFT 持有人、第三方产物接收者、Kiosk 操作者和 Account 控制者各自的入口，走到能使用同一个资产。保留全局图谱 S05、S06、S07、S12、S13，新增子编号。 [按子情境复走](journeys.md) · [状态覆盖、等价和不可达](coverage.md) · [集成与独立验收交接](handoff.md)

## 2026-11-17 · 实际持有人与 Pack

在同一关联 Soul 的 Overview 或 Wardrobe 查看兼容性。目标原型独立读回原 NFT、Soul 托管、当前实际持有人，并从所选兼容 Soul 核购买与交割。7ff6408 保留钱包绑定 Pass 的历史行为。fa692e8 已实跑关联 Soul、永久开启私有衣柜和错钱包时的付费 Pack 门禁。 [角色验收路线与截图](pack-owner-2026-11-17/README.md) · [Pack 购买](prototype/index.html#S05.09/01) · [托管与交割](prototype/index.html#S12.08/01)

## 打开原型和现状 H5

- 可点击目标图使用 H5 05c0cea 的原样式表、原 Soulidity 图标、Starfarer 原图及原有卡片、表单和审核布局。下拉选择情境，步骤页可以核对对象、状态、费用、按钮去向和返回。样例切换与表单写在浏览器会话中，画面标明 H5 行为对照、源码、候选或设计门禁。 [本地原型入口](http://127.0.0.1:8823/prototype/#S05.01/01) · [原型源](prototype/index.html)
- 现状从角色目录的 **打开 H5 起点** 进入，然后从桌面 **+ New → Personal Join** 或手机 **Open menu → Expand to Soul** 复走。此轮在 8822 只读提供已发布的 05c0cea 冻结文件。 [现状 H5 角色入口](http://127.0.0.1:8822/journeys/index.html#12-nft-join) · [私有发布入口](https://soulidity-18-role-journeys-h5.hixiaopai.chatgpt.site/journeys/index.html#12-nft-join)

在角色工作树启动本地原型。第二条命令检查画面、动作目标及分支。

```sh
python3 -m http.server 8823 --bind 127.0.0.1 --directory docs/role-runs/12-nft-join/ecosystem-v2
# 另开终端，从角色工作树运行
node docs/role-runs/12-nft-join/ecosystem-v2/audit-prototype.mjs
```

## 本轮实际 H5 证据

冻结产品为 `05c0cea16454531ff5a633e914e33830e9aaf287`，发布记录 `cc5cf99f71f1ae359f617a3e1f972f538744a93d`。8822 的入口与应用均返回 HTTP 200，入口 SHA-256 `2d5c76e952445f9014d5066ed06f11e0513243f8f2f78d88c6a7820ae16683fb`，应用 SHA-256 `7fffc3ae87fc4492d6b918b9573d908a128b7a6d795853acf499ec94b69873ca`。主题、目录和清单也与发布指纹一致。 [逐项浏览器记录](h5-run.json)

| 分支 | 观察与结果 | 实际画面 |
| --- | --- | --- |
| 角色入口与钱包 | 四个全新 Chromium 上下文从角色入口起步。桌面验证菜单、未连、错钱包、选 NFT 后旧提示未消。选择了样例 NFT Holder 与同一个原 NFT。 | [角色入口](screens/01-integrated-role-entry.png) · [错钱包](screens/02-wrong-wallet.png) · [选中及旧提示](screens/03-original-nft.png) |
| 内容与两次审核 | 填入本轮独有的人格与创始记忆，返回再进保持原草稿。存储 0.04、发行 0.06 demo USDC。本轮基线两段费用页和完成回执均显示原 NFT ID。 | [填写](screens/content.png) · [预览](screens/preview.png) · [发行](screens/04-issuance-review.png) · [成功回执](screens/05-receipt.png) |
| 真正使用 | 只有一个关联 Soul `SOUL-00102`，原对象 `NFT-STARFARER-001`。从原请求 `REQ-00101` 和 My Souls 进入同一 Soul，刷新 Overview 并读回本轮两段正文。未挂牌，Owned 卡实际只有 Manage、Sell。 | [刷新同一 Soul](screens/06-soul-after-refresh.png) · [390 记忆读回](screens/390-memory-readback.png) |
| 重复、取消、拒签、失败与未知 | 重复打开原回执，新增请求/扣款/资产均为 0。取消存储为 0/2，发行拒签或明确失败为 1/2、余额 99.96。失败后重审，发行签名未知保留 `REQ-00101/2/2`，重开后用原钱包查询得到同一发行回执和余额 99.90。错钱包无法续签或读私有 Memory。 | [重复](screens/duplicate-blocked.png) · [拒签](screens/signature-declined.png) · [未知](screens/09-unknown.png) |
| 手机及跨角色 | 390 完成至读回，320 从原菜单走到发行审核。无整页溢出。角色 12 的目录交接打开角色 10 的 wardrobe 步，从 My Souls 保留 NFT Holder，经 Manage 到同一个 Soul 的 Wardrobe。此 Soul 仍为 Setup available。 | [390 导航](screens/390-mobile-menu.png) · [320 选择](screens/320-select.png) · [320 发行](screens/320-issue.png) · [同对象交接](screens/10-handoff-same-soul.png) |

当前 H5 仍缺选择/内容页的原持有人摘要及选中态反馈，上传后读到内容但没有导入反馈，详情返回原回执要经 Saved requests。签名未知仍有无效果的 Retry same request。原型把未知操作收敛到原查询，并将原对象、费用和结果核对放在各自阶段。H5 样例的静态 NFT 不证明链上托管。

## 目标画面索引

| 分支 | 可操作步骤 | 目标截图 |
| --- | --- | --- |
| Join 发行及恢复 | S05.01/05、S05.04 | [审核中同一 NFT、准备钱包与存储回执](screens/p-s05-issuance.png) |
| 已关联、无法安全定位详情 | S06.05/02 | [原关联冲突门禁](screens/p-s06-conflict.png) |
| 兼容生产者接收 | S07.01/02、S07.04/01 | [原生产者证明](screens/p-s07-verify.png) · [390 信封待终结](screens/p-s07-envelope-390.png) |
| 托管退出 | S12.05/01 | [受保护来源退出审核](screens/p-s12-withdraw.png) |
| Account 重绑 | S13.04/01、S13.05/01 | [空旧配对审阅](screens/p-s13-rebind.png) · [320 非空阻断](screens/p-s13-nonempty-320.png) |

原工作树的 [上一轮旅程](../journey.md) 保留，原产品手册入口与流程 P01–P18 见 [v3 索引](../../../../v3-index.json)。

2026-11-17 补测关联 Soul 的实际图层上传、永久开启、穿戴、清空与刷新，并登记了初始穿戴及卸下费用两处差异。 [复验记录](follow-up-2026-11-15/README.md) · [验收清单逐项映射](coverage.md#验收清单映射)
