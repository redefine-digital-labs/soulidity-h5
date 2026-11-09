# 08 · Pack 作者 · 第二轮

2026-11-09（Europe/Moscow），以全新 Chrome 会话实跑 H5 v1.4.0。核心流程通过。无效版本路径的发布拦截生效，但下拉框显示值仍可能误导。

- 候选提交 `d92cd1b0267db7e8e4d000b69c21810f387918a8`
- `app.js` SHA-256 为 `d38d0d0370ec5e7774ccb7a6d3564b070b3d8b0f85256e7e734894f263d3582e`。Git blob、本地解包文件和 HTTP 响应三者一致。页面页脚标为 `v1.4`。
- **OC Owner**（`0xa1…a1`）创建草稿及发布，**Maker Creator**（`0xca…ca`）发布母版 V2 及准入 Pack，**Market Buyer**（`0xd4…d4`）购买并验证 Complete。
- 截图来自 1440 × 1000 的本地 Chrome 视口。浏览器复验全部使用页面控件，读取演示账本核对项目 ID、版本和回执。首轮差异及原 Pack Studio 参考见 [第一轮报告](round-1.md)。

在角色工作树运行以下命令，用空白浏览器配置打开 [本地 Pack Studio](http://127.0.0.1:8778/#/ac/packs/MAKER-TINY)。步骤中的 PNG 位于候选包的 `outputs/round-2-v1.4.0/dist/assets/` 下。

```sh
python3 -m http.server 8778 --bind 127.0.0.1 --directory outputs/round-2-v1.4.0/dist
```

## 复验步骤与结果

| 检查项 | 实际操作 | 观察结果 |
| --- | --- | --- |
| 原编辑器外壳与 Parts | 切 **OC Owner**。在 `Artwork` 左栏点 Background，用眼睛按钮隐藏再恢复。点 `New Pack draft`，命名 `Signal Expedition R2`（A）。在 Gear 上传 `layers/gear-c.png`，标签 `R2 Expedition Visor`。在 Body 上传 `layers/body-c.png`，标签 `R2 Archive Armor`。分别在两行下选择对应的 Pack Style 卡片。 | 7 个母版 Part 带原缩略图、选中和预览显隐控件，定义均为只读。Background 无上传控件。Gear 和 Body 可新增 PNG Style。800 × 800 合并画布分别渲染两张 Style，固定背景可隐藏并恢复。草稿、上传和预览阶段没有生成发布请求、扣费或更改母 Maker 数据。[Gear 合并预览](screens-round-2/01-merged-preview.jpg) |
| 同版本多草稿及刷新 | 在 A 的 `Access & completion` 设 `Paid once` 7.50、`Free quota then paid` 2.00、免费次数 1、总上限 2，点 `Save draft`。再次点 `New Pack draft`，命名 `Teal Survey R2`（B），在 Gear 上传 `wardrobe-demo/signal-teal.png`，标签 `R2 Teal Signal`，设访问价 5.00，保存后刷新。用 `Pack draft` 切回 A，再换 Maker Creator 和 OC Owner。 | 刷新恢复 B 及其 5.00 价格，重选 Teal Style 得到与上传时相同的画布。A 恢复自己的两张 PNG 和四项策略。两份 V1 项目 ID 分别为 `d09556b3` 和 `a75ed32b`。Maker Creator 看到自己钱包的默认表单，切回 OC Owner 恢复 A。[刷新后的草稿 B](screens-round-2/02-second-draft-after-reload.jpg) |
| V1/V2 草稿切换 | 切 **Maker Creator**，打开 `#/ac/maker/MAKER-TINY`，点 `Publish → Continue to publish` 并确认两阶段，发布 V2（`REQ-00101`）。切回 **OC Owner**，从无后缀入口切到 V2，创建 `V2 Scout R2`（C），在 Gear 上传 `layers/gear-b.png`，标签 `R2 V2 Scope`，设访问价 6.00 并保存。来回切 V1/V2，分别刷新，再直开 `#/ac/packs/MAKER-TINY/v1`。 | V2 回到项目 C（`19df3ad8`）和 6.00，V1 回到 A 和原策略，两张 Style 均可重选。无后缀入口与 `/v1` 读到同一 A；`/v1` 的版本选择器锁定。Body 合并画布与上传时像素一致。[回到 V1 后的 Body 预览](screens-round-2/03-returned-v1-draft.jpg) |
| 无效母版本 | 已有 V1 和 V2 时，打开 `#/ac/packs/MAKER-TINY/v999`。 | **发布拦截通过，提示仍有偏差。** 顶部提示选择已发布 Maker，绑定徽章为 `Parent · V—`，无画布，新建及审核按钮禁用。禁用的 `Compatible Maker release` 下拉框却显示 V1，提示也未点名 V999。[无效版本截图](screens-round-2/04-invalid-parent-version.jpg) |
| 无效额度与发布确认 | 从 `/v1` 回到 A 的 `Access & completion`，把免费次数改为 3，保留总上限 2，再刷新。随后改回 1 并点 `Review Pack publication`。 | 3/2 组合在刷新前后均禁用审核，显示 `The total completion cap must cover the free quota per wallet.`。改回 1/2 后，审核框列出 V1、两张 Style、访问价 7.50、Complete 单次费 2.00、免费次数 1、总上限 2。另从候选提交提取模型，向 `publishPack` 单独送入 3/2 负例，确认最终发布阶段拒绝，无新 Pack 和该阶段扣款。[额度拦截](screens-round-2/05-quota-rejected.jpg) · [审核确认](screens-round-2/06-publication-review.jpg) |
| 发布、恢复与回读 | 在 A 的确认框点 `Publish Pack`，确认资产存储。第二阶段选 `Sign · result unknown` 并继续。刷新，点 `Query original transaction → Open Pack release`，再刷新。 | 查询同一 `REQ-00102` 后只生成 `PACK-00103`。两阶段回执为 `REQ-00102/1/1`、`REQ-00102/2/1`。读回两张 PNG、`TINY man · V1`、两项价格及额度，状态为 `Awaiting Maker admission`。逐字段比对确认 Pack 操作未改母版 V1 快照与母草稿，A/B/C 的草稿仍独立。[发布详情](screens-round-2/07-release-readback.jpg) |
| 准入、版本隔离与实际扣额 | 切 **Maker Creator** 执行 `Review Pack admission`，确认指定 Pack 和 V1。切 **Market Buyer** 购买访问，再点 `Open compatible Player → Start making → Expansion Packs`。在本 Pack 卡片点 `Show Pack Styles`，依次选 Gear 的 Visor 和 Body 的 Armor。用 `Export & Complete → Player Complete` 完成，每次经 `Return to Player → Export & Complete → Start another OC` 开下一轮，第三次检查完成按钮。另开 `#/ac/player/MAKER-TINY/v2` 的 `Expansion Packs`。 | 准入 `REQ-00104`。购买 `REQ-00105` 以 7.50 得到 V1 的 `PASS-00106`。V1 Player 显示 `Eligible`，V2 显示 `No Packs match this Maker version.`。买家两次 Complete（`REQ-00107`、`REQ-00109`）的 Pack 费分别为 0、2.00。第三次因总上限禁用；同时使用两个 Part 的本 Pack Style，每次仍只计一次。[第三次达到上限](screens-round-2/08-player-cap.jpg) |

**本版范围**　作者在母版既有的 Wardrobe Slot 上上传、选取、改名或移除 Pack Style。合并预览将当前选中的一张 Pack Style 与母版其余默认图层合成。Pack 自建 Part 或 Item 属于原 Studio 的更广编辑范围，本 H5 候选仅验收既有 Slot 的 Style。

候选提交的 `npm test` 通过 16/16。浏览器实跑无页面错误、控制台错误或外部资源请求。
