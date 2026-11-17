# 全站 H5 · 第一轮集成验收

2026-11-09 · **18 条主线已实跑，独立第二轮待复验。** 静态候选保持冻结，待复验通过后才可发布独立私有预览。

| 交接对象 | 值 |
| --- | --- |
| 构建 Git | `e272e25c77d5982c87e3b03c18e0b6afb172f670` · `codex/journey-prototype-h5` |
| 复验入口 | [冻结包本地预览](http://127.0.0.1:8759/journeys/index.html) · 原始产品入口为同源根目录 |
| `app.js` SHA-256 | `5bbd450ddd3c977b6ca2c5f067bf6ee0f89761112d4d7368f0c985441151b687` |
| `theme.css` SHA-256 | `5d6a3eff0f99c62d626590ca358fa11565839be574debbec1ef57f0969427ff3` |
| `journeys/index.html` SHA-256 | `2d5c76e952445f9014d5066ed06f11e0513243f8f2f78d88c6a7820ae16683fb` |
| `journeys/catalog.json` SHA-256 | `a2b53b5c21039ae7962ce8c3b611cb617201ec029f077b95e8a6026a435e7a9e` |
| `journeys/manifest.json` SHA-256 | `be435864623d35bb57416e10404a556b59e6b8da4fec249d9d54a1a71b688f70` |
| 预览归档 SHA-256 | `d26eaf114500c55c7710cd5a1de05becfbcb96d468a1e12589af8c1cb2a08bf3` |

[预览归档](../../outputs/h5-18-candidate/soulidity-h5-preview.tar.gz) · [18 角色实跑 JSON](../../outputs/h5-18-candidate/evidence/logs/product-journeys.json) · [候选清单](../../outputs/h5-18-candidate/manifest.json) · [入口数据](../../src/journey-scenes.json) · [导航实跑 JSON](../../outputs/h5-18-candidate/evidence/logs/entry-checks.json)

## 18 个入口和读回结果

实测从 `/journeys/index.html#<角色 ID>` 点击 **打开 H5 起点**，在实际打开的同源页面继续。每条主线用独立浏览器上下文起步。同一条旅程中的身份切换和标签页共享账本，编号只在该上下文内有意义。所有入口均留存 1440、390、320 像素实拍。02、07、09、15、16 的端到端主线用 390 像素操作，其余主线用桌面视口。每条结果图记录流程中的最后一个核对画面。

| 角色 | 起点钱包 | 操作与最终核对 | 候选结果图 |
| --- | --- | --- | --- |
| 01 已连接钱包的访客 | Market Buyer | Market 进入 Wayfinder，练习试穿不写账本，Character 仍锁。买入后在同一 Soul 开启永久衣柜并读回 Amber。 | [01](../../outputs/h5-18-candidate/evidence/screens/01-visitor-outcome.png) |
| 02 上传者 | OC Owner | 真文件裁切与回读，内容示例保留已选封面及姓名。为新 Soul 上传底图和两款同尺寸 PNG，开启衣柜并刷新读回 Amber。 | [02](../../outputs/h5-18-candidate/evidence/screens/02-uploader-outcome.png) |
| 03 Maker 作者 | Maker Creator | Creator Studio 发布 V1 并用精确版本打开 Player。补充回归走了空白 Maker、上传 Part、Required Slot 及新版不改变旧 Soul 绑定。 | [03](../../outputs/h5-18-candidate/evidence/screens/03-maker-outcome.png) |
| 04 Player | OC Owner | 精确 TINY V1 读许可，取得 Archive Pack 钱包凭证，回同一 Player 选择 Pack Style，Complete 到同一 Soul 的衣柜。 | [04](../../outputs/h5-18-candidate/evidence/screens/04-player-outcome.png) |
| 05 装备作者 | OC Owner | 上传 Gear PNG、经存储和认证发布 External Product。切入 06 的入口并审批同一 Product ID，补充回归走了官方 Base 发行。 | [05](../../outputs/h5-18-candidate/evidence/screens/05-item-author-outcome.png) |
| 06 Maker 准入审核者 | Maker Creator | 对精确 V1 / Gear Product 批准和撤销。作者发行给持有人，已实装件撤销后仍显示，卸下后无法重新实装。 | [06](../../outputs/h5-18-candidate/evidence/screens/06-reviewer-outcome.png) |
| 07 装备持有人 | OC Owner | 当前款无法提交收费。选择 Gear B，先看原槽和试穿，再签名并刷新读回 B。补充回归核对独立 Item ID 和多槽。 | [07](../../outputs/h5-18-candidate/evidence/screens/07-wearer-outcome.png) |
| 08 Pack 作者 | OC Owner | 从已发布 Maker 的 Expansion Pack 页签进入。双标签变更阻断旧审核，新审核发布，Maker Creator 准入，Market Buyer 买入并选定同名款中明确标识的 Pack 来源。 | [08](../../outputs/h5-18-candidate/evidence/screens/08-pack-author-outcome.png) |
| 09 二手 Soul 买家 | Market Buyer | 核对钱包凭证后转到 Soul 市场，卖家改价使旧报价失效。买家从原请求进新报价，签后未知查询只成交一次，在同一 Wayfinder 开启衣柜。 | [09](../../outputs/h5-18-candidate/evidence/screens/09-resale-outcome.png) |
| 10 自用 OC 养成者 | OC Owner | 创建、追加记忆、激活 Sprite，并为同一 Soul 配置衣柜和保存搭配。切换钱包清掉打开的私有 Sprite，私有 Maker 直链和搭配库均受限。切回后读回原搭配。 | [10](../../outputs/h5-18-candidate/evidence/screens/10-oc-grow-outcome.png) |
| 11 已有 OC 迁移者 | OC Owner | 先解析有效档，再选坏替换档，旧候选失效。上传正确文件后映射、发行并在同一 Soul 读回文件名、跳过字段与映射。 | [11](../../outputs/h5-18-candidate/evidence/screens/11-oc-import-outcome.png) |
| 12 将现有 NFT 关联为 Soul 的持有人 | NFT Holder | 为 `NFT-STARFARER-001` 创建一层 Soul，详情读取原 NFT 和角色内容。再次进入 Join 打开原结果，账本仍只有一个绑定。 | [12](../../outputs/h5-18-candidate/evidence/screens/12-nft-join-outcome.png) |
| 13 Collection 系列发行者 | OC Owner | 用同一批次发行两个成员，最后阶段未知时刷新并查询原请求，读到两个不同成员和四个阶段回执。补充回归走了失败续办及补发第三位。 | [13](../../outputs/h5-18-candidate/evidence/screens/13-collection-author-outcome.png) |
| 14 Collection Right 经营者 | Market Buyer | 买入 Right，仍不能添加成员。OC Owner 独立买入 Wayfinder 后，Right 钱包读到该成员贡献的 0.60 demo USDC 版税并提取。 | [14](../../outputs/h5-18-candidate/evidence/screens/14-collection-right-outcome.png) |
| 15 获邀追加记忆的人 | Maker Creator → Market Buyer | Owner 仅授予 Append Memory；受邀人提交后仍无读取权。切回持有人读到新正文，撤权后受邀编辑器消失。 | [15](../../outputs/h5-18-candidate/evidence/screens/15-memory-collaborator-outcome.png) |
| 16 获权或付费的内容读者 | Market Buyer | 核对 24 小时 Character 报价，签后未知用原请求查询，下载 `soul.md`。Memory 及其他钱包的 Character 仍受限。 | [16](../../outputs/h5-18-candidate/evidence/screens/16-content-reader-outcome.png) |
| 17 独立装备买家与转卖者 | OC Owner → Market Buyer | 买入精确 TINY V1 的独立装备，装到 Starfarer。原子卸下并挂牌，再由新钱包买入同一 Item ID，原 Soul 继续存在。 | [17](../../outputs/h5-18-candidate/evidence/screens/17-component-trader-outcome.png) |
| 18 Soul 卖家 | OC Owner → Market Buyer | 同一 Starfarer 挂牌前同时装备 Pack 样式和独立 Item 并保存搭配。买家接手永久 V1 衣柜；原钱包读回 Pack pass、Item、私有历史与 13.37 demo USDC 实际提取。 | [18](../../outputs/h5-18-candidate/evidence/screens/18-soul-seller-outcome.png) |

## 保留与修复

- 原 Soulidity 导航顺序、Animacraft Maker/Pack 工作区、原 PNG 和角色 Canvas 继续使用 v1.4 实现。手机头部按空间折行，320 像素的槽位缩略图列缩窄，避免款名逐字断裂。封面裁切仍沿用原组件的方形取景和输出，仅改原生弹窗、键盘焦点及选中文件信息。
- 已连、切换、断开及授权有效期均重新判断页面可见范围。跨钱包和撤权后关闭私有预览，领取或交易不会继承卖家的钱包凭证。私有 Maker 源直链对错钱包隐藏图层。
- 发布与交易审核保留当时的对象、版本、内容和费用。旧报价可回当前资产重新审核；已签待查用原交易引用。Player 恢复页读回原 OC 成品。衣柜显示原槽、新选择、来源与卸下去向，未改动的槽保留引用。
- 编号 06 与 16 的直接独立首跑各使用一个明确的准备样例。已使用的浏览器账本保留其原 Product、授权和报价。所有支付、权限、存储和交易均是浏览器本地模拟。图册内的历史实拍、目标图和本轮候选实拍各自标记。

独立复验初次尝试暴露了封面保存时序与 Player 许可窗口切钱包的断点。当前冻结包已修正这两处，并从总入口重跑 18 条主线。

## 同一候选的复验命令

在构建工作树中执行。使用归档复验时，可从任意目录解包，再把服务器目录指向解包目录。

```sh
npm run build
python3 -m http.server 8759 --bind 127.0.0.1 --directory dist
```

另开终端执行：

```sh
npm test
PREVIEW_URL=http://127.0.0.1:8759/ node qa/journey-integrated.mjs
JOURNEY_URL=http://127.0.0.1:8759/ node qa/journey-entry.mjs
PREVIEW_URL=http://127.0.0.1:8759/ node qa/browser.mjs
PREVIEW_URL=http://127.0.0.1:8759/ node qa/equipment-browser.mjs
PREVIEW_URL=http://127.0.0.1:8759/ node qa/equipment-game-browser.mjs
AUDIT_ROUND=4 PREVIEW_URL=http://127.0.0.1:8759/ node qa/conflict-browser.mjs
```

第一轮包括 18 条角色主线、16 项模型检查和 37 项既有浏览器回归，以及导航的 141 步、22 个交接链接和 47 个可达 H5 路由。独立入口任务应在记录相同 `app.js`、入口和清单指纹后，按真实控件验证 05 → 06、08 → 04、18 → 09、15 与 16 的钱包及权限交接。若修复导致静态指纹变化，需生成新候选并重新登记。
