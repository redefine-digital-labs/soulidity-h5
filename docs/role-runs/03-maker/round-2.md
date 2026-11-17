# 03 · Maker 作者 · 第二轮复验

2026-11-09（莫斯科时间）。在 `codex/role-03-maker` 合入总任务候选 `d92cd1b0267db7e8e4d000b69c21810f387918a8`（H5 **v1.4.0**，界面显示 **v1.4**）。用全新的 Chrome 156 配置在 1440 × 1080 视口实测。本地 `127.0.0.1:8763` 提供 Maker 工作树的 `dist`。HTTP 返回的 `app.js` 和总任务单独解包的构建指纹一致。

```text
app.js SHA-256
d38d0d0370ec5e7774ccb7a6d3564b070b3d8b0f85256e7e734894f263d3582e
```

[本地 Creator Studio](http://127.0.0.1:8763/#/ac/studio) · [第一轮素材、钱包和配置步骤](round-1.md)

## 1. V2 发布收据直达 V2 · 通过

1. 用 **Maker Creator** 从空白创建 `Signal Archive Maker`。配置固定的 `Archive base` 和容量为 2 的必填 `Signal` Slot，默认 `Teal signal`，准入 **Certified + open**，Access fee 为 2。发布 V1 后，从收据 `REQ-00102` 点 **Open in Player → Start making**，确认同一作者钱包的 V1 会话已保存。 [作者的 V1 会话](round-2-screens/01-maker-creator-v1-session.jpg)
2. 切到 **OC Owner**，打开 V1 Player，购买 V1 access（`REQ-00103`），用 **Player Complete** 创建 `Archive Scout V1`（`REQ-00104`）。生成 `SOUL-00105`，绑定 `MAKER-00101 · V1`。
3. 切回 **Maker Creator**，保留已开始的 V1 会话。将同一 Maker 的 `Signal` 容量改为 1，默认改为重命名后的 `Amber beacon V2`，准入改为 **Certified only**，关闭独立 Item 资产，Access fee 改为 3。批准两阶段发布。在 V2 成功收据 `REQ-00106` 确认 **Published version 2** 后点 **Open in Player**。 [V2 发布收据](round-2-screens/02-v2-receipt.jpg)

实际地址为 `#/ac/player/MAKER-00101/v2`，页眉显示 **V2**。点 **Start making** 后在 V2 继续制作，显示 V2 描述和琥珀色默认外观。

![从 V2 收据打开的 Maker Creator Player](round-2-screens/03-v2-from-receipt.jpg)

## 2. 旧 Soul 的 Source Maker 打开 V1 · 通过

切回 **OC Owner**，打开 `#/so/soul/SOUL-00105/wardrobe`。页面提示 Maker 已发布 V2，该 Soul 的 **Bound Maker release** 为 `MAKER-00101 · V1`。点 **Open Wardrobe → Soul and source details → Source Maker** 下的版本链接。实际地址为 `#/ac/player/MAKER-00101/v1`，页眉显示 **V1**，`Signal` 下可选 V1 的 `Amber signal`。 [旧 Soul 的绑定版本](round-2-screens/04-old-soul-bound-v1.jpg) · [从 Source Maker 打开的 V1 Player](round-2-screens/05-old-soul-source-player-v1.jpg)

## 3. 旧 Soul 第二槽换装刷新后保留 · 通过

1. 返回 `SOUL-00105` 的衣柜。装备面板保留 `Signal · 1` 和 `Signal · 2`。选择空的 `Signal · 2`，选 `Amber signal · Amber overlay`，点 **Review & apply look → Review equipment request → Approve and continue**。收据 `REQ-00107` 显示 **Apply equipment · Success**，目标仍为 `SOUL-00105`。 [换装确认](round-2-screens/06-second-slot-review.jpg) · [换装收据](round-2-screens/07-second-slot-receipt.jpg)
2. 从收据点 **Return to original page**，执行浏览器整页刷新，再选 `Signal · 2`。该槽显示 **Current · Amber signal**，样式标为 **Equipped**。第一槽仍为 `Teal signal`，固定层仍为 `Archive base`。装备修订号从 1 增至 2。只读核对确认绑定版本 V1、Soul ID、OC ID、State ID 和原封面引用与换装前一致。

![刷新后的 V1 衣柜与已装备的第二槽](round-2-screens/08-second-slot-after-reload.jpg)

`npm test` 的 16 项模型测试全部通过。该浏览器运行未捕获页面错误、控制台错误或外部资源请求。
