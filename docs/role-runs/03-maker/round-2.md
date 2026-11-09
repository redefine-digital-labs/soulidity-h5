# 03 · Maker 作者 · 第二轮复验

## 本次复验 · 总任务冻结版 `081a373`

2026-11-09（莫斯科时间）。在 `codex/role-03-maker` 记录 [127.0.0.1:8763 的 Creator Studio](http://127.0.0.1:8763/#/ac/studio) 实跑结果。服务提供总任务冻结版 `081a3733889ada6d2f61fe540edd98f2bb7b3225`，实测前后 `app.js` 的 HTTP SHA-256 均为 `521a40a82379f1f5755812fb3170b3e5d221fa1a2cc7a837766b5b5148a0956a`，与 [总任务冻结清单](https://github.com/redefine-digital-labs/soulidity-h5/blob/2959578/docs/role-runs/integrated-audit-follow-up.json) 一致。桌面 1440 × 1080 和手机 390 × 844 各用一个全新的 Chrome 156 配置；起步时 Cookie、Local Storage、Session Storage 和 IndexedDB 均为空。所有操作使用 H5 模拟钱包，账本仅用于只读核对。

| 验收项 | 桌面与手机实测结果 | 截图 |
| --- | --- | --- |
| 先建立作者的 V1 会话 | **通过。** Maker Creator 发布 `MAKER-00101` 的 V1（`REQ-00102`），从收据点 **Open in Player → Start making**，确认钱包已有保存的 V1 会话。随后 OC Owner 购买 V1 access（`REQ-00103`），用 **Player Complete**（`REQ-00104`）生成旧 Soul `SOUL-00105`。V1 的 Signal 有两个槽，第一槽为 Teal，第二槽为空。 | [桌面 · 作者 V1 会话](round-2-screens/8763-081a373/desktop/01-maker-creator-v1-session.jpg) · [手机](round-2-screens/8763-081a373/mobile/01-maker-creator-v1-session.jpg) |
| V2 收据直达 V2 | **通过。** 切回 Maker Creator，确认已保存的 V1 会话仍在。把同一 Maker 的 Signal 改为一槽，默认改为 **Amber beacon V2**，发布 V2。收据 `REQ-00106` 的 **Open in Player** 直接打开 `#/ac/player/MAKER-00101/v2`，页眉为 **V2**，可点 **Start making** 继续。V1 发布快照保持原样。 | [桌面 · V2 收据](round-2-screens/8763-081a373/desktop/02-v2-receipt.jpg) · [桌面 · V2 Player](round-2-screens/8763-081a373/desktop/03-v2-from-receipt.jpg) · [手机 · V2 Player](round-2-screens/8763-081a373/mobile/03-v2-from-receipt.jpg) |
| 旧 Soul 的 Source Maker 仍打开 V1 | **通过。** 切回 OC Owner，从旧 Soul 的 **Wardrobe → Open Wardrobe → Soul and source details → Source Maker** 点版本链接，实际地址为 `#/ac/player/MAKER-00101/v1`，页眉为 **V1**，可见旧版 **Amber signal**。 | [桌面 · 旧 Soul 绑定](round-2-screens/8763-081a373/desktop/04-old-soul-bound-v1.jpg) · [桌面 · 来源 Player](round-2-screens/8763-081a373/desktop/05-old-soul-source-player-v1.jpg) · [手机 · 来源 Player](round-2-screens/8763-081a373/mobile/05-old-soul-source-player-v1.jpg) |
| 第二槽换装整页刷新后仍有效 | **通过。** 选空的 **Signal · 2 → Amber signal · Amber offset**，经 **Review & apply look → Review equipment request → Approve and continue** 成功（`REQ-00107`）。从收据返回并整页刷新，再选第二槽：**Current · Amber signal**，仅 **Amber offset** 标为 **Equipped**，账本也读回所选 Style。装备修订号 `1 → 2`；第一槽仍为 Teal，固定层仍为 Archive base，Soul、OC、State、原封面引用和 Maker V1 绑定均未变化。 | [桌面 · 换装审核](round-2-screens/8763-081a373/desktop/06-second-slot-review.jpg) · [桌面 · 换装收据](round-2-screens/8763-081a373/desktop/07-second-slot-receipt.jpg) · [桌面 · 刷新后](round-2-screens/8763-081a373/desktop/08-second-slot-after-reload.jpg) · [手机 · 刷新后](round-2-screens/8763-081a373/mobile/08-second-slot-after-reload.jpg) |

[桌面与手机的只读核对结果](round-2-screens/8763-081a373/readback.json)。两次浏览器运行均未捕获页面错误、控制台错误或外部资源请求。冻结源码的 `npm test` 16 项通过。

补查：另一次从空白配置选择默认 **Amber overlay** 时，第二槽的 Amber 也在刷新后保留，但 **Amber overlay** 和 **Amber offset** 两张卡都标了 **Equipped**。上表用非默认 Style 再跑，单独核对了实际保存的样式和标签。 [默认样式的标签截图](round-2-screens/8763-081a373/mobile/default-style-labels-after-reload.jpg)

## 历史记录 · 最初复验 `d92cd1b`

2026-11-09（莫斯科时间）。在 `codex/role-03-maker` 合入总任务候选 `d92cd1b0267db7e8e4d000b69c21810f387918a8`（H5 **v1.4.0**，界面显示 **v1.4**）。用全新的 Chrome 156 配置在 1440 × 1080 视口实测。本地 `127.0.0.1:8763` 提供 Maker 工作树的 `dist`。HTTP 返回的 `app.js` 和总任务单独解包的构建指纹一致。

```text
app.js SHA-256
d38d0d0370ec5e7774ccb7a6d3564b070b3d8b0f85256e7e734894f263d3582e
```

[本地 Creator Studio](http://127.0.0.1:8763/#/ac/studio) · [第一轮素材、钱包和配置步骤](round-1.md)

### 1. V2 发布收据直达 V2 · 通过

1. 用 **Maker Creator** 从空白创建 `Signal Archive Maker`。配置固定的 `Archive base` 和容量为 2 的必填 `Signal` Slot，默认 `Teal signal`，准入 **Certified + open**，Access fee 为 2。发布 V1 后，从收据 `REQ-00102` 点 **Open in Player → Start making**，确认同一作者钱包的 V1 会话已保存。 [作者的 V1 会话](round-2-screens/01-maker-creator-v1-session.jpg)
2. 切到 **OC Owner**，打开 V1 Player，购买 V1 access（`REQ-00103`），用 **Player Complete** 创建 `Archive Scout V1`（`REQ-00104`）。生成 `SOUL-00105`，绑定 `MAKER-00101 · V1`。
3. 切回 **Maker Creator**，保留已开始的 V1 会话。将同一 Maker 的 `Signal` 容量改为 1，默认改为重命名后的 `Amber beacon V2`，准入改为 **Certified only**，关闭独立 Item 资产，Access fee 改为 3。批准两阶段发布。在 V2 成功收据 `REQ-00106` 确认 **Published version 2** 后点 **Open in Player**。 [V2 发布收据](round-2-screens/02-v2-receipt.jpg)

实际地址为 `#/ac/player/MAKER-00101/v2`，页眉显示 **V2**。点 **Start making** 后在 V2 继续制作，显示 V2 描述和琥珀色默认外观。

![从 V2 收据打开的 Maker Creator Player](round-2-screens/03-v2-from-receipt.jpg)

### 2. 旧 Soul 的 Source Maker 打开 V1 · 通过

切回 **OC Owner**，打开 `#/so/soul/SOUL-00105/wardrobe`。页面提示 Maker 已发布 V2，该 Soul 的 **Bound Maker release** 为 `MAKER-00101 · V1`。点 **Open Wardrobe → Soul and source details → Source Maker** 下的版本链接。实际地址为 `#/ac/player/MAKER-00101/v1`，页眉显示 **V1**，`Signal` 下可选 V1 的 `Amber signal`。 [旧 Soul 的绑定版本](round-2-screens/04-old-soul-bound-v1.jpg) · [从 Source Maker 打开的 V1 Player](round-2-screens/05-old-soul-source-player-v1.jpg)

### 3. 旧 Soul 第二槽换装刷新后保留 · 通过

1. 返回 `SOUL-00105` 的衣柜。装备面板保留 `Signal · 1` 和 `Signal · 2`。选择空的 `Signal · 2`，选 `Amber signal · Amber overlay`，点 **Review & apply look → Review equipment request → Approve and continue**。收据 `REQ-00107` 显示 **Apply equipment · Success**，目标仍为 `SOUL-00105`。 [换装确认](round-2-screens/06-second-slot-review.jpg) · [换装收据](round-2-screens/07-second-slot-receipt.jpg)
2. 从收据点 **Return to original page**，执行浏览器整页刷新，再选 `Signal · 2`。该槽显示 **Current · Amber signal**，样式标为 **Equipped**。第一槽仍为 `Teal signal`，固定层仍为 `Archive base`。装备修订号从 1 增至 2。只读核对确认绑定版本 V1、Soul ID、OC ID、State ID 和原封面引用与换装前一致。

![刷新后的 V1 衣柜与已装备的第二槽](round-2-screens/08-second-slot-after-reload.jpg)

`npm test` 的 16 项模型测试全部通过。该浏览器运行未捕获页面错误、控制台错误或外部资源请求。
