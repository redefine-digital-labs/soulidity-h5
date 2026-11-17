# 02 · 上传者 · 第一轮实跑

2026-11-09（莫斯科时间）。基线为 Soulidity H5 v1.3.1，提交 `4709aaa97cb7dee0f0c2dd90f5c3ed057ef1e770`。两条路径通过，另有两处界面文案待复验。

- 私有在线入口为 [Create Soul](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/so/create/create)。未登录的只读检查返回 HTTP 401。下列操作和截图均来自本地。
- 从此工作树运行 `python3 -m http.server 8762 --bind 127.0.0.1 --directory dist`，打开 [本地 Create Soul](http://127.0.0.1:8762/#/so/create/create)。使用全新的 Playwright Chrome 156.0.8078.80 会话，视口 1280 × 960，保留同一会话完成 A 和 B。请求限于本机，审批和存储均为浏览器内模拟。
- 点页首的钱包按钮，在 `Demo wallet` 选择 **OC Owner**（`0xa1a1a1a1…a1a1a1`）。后补入口为 [本地 My Souls](http://127.0.0.1:8762/#/so/mine) 中目标 Soul 的 `Manage → Wardrobe → Set up wardrobe`。

## 素材

| 用途 | 文件 |
| --- | --- |
| A 的封面 | [oc-wayfinder.png](../../../dist/assets/oc/oc-wayfinder.png) |
| B 的封面 | [oc-look-b.png](../../../dist/assets/oc/oc-look-b.png) |
| 两条路径的固定底图（800 × 800） | [oc-look-a.png](../../../dist/assets/oc/oc-look-a.png) |
| 两款可替换的同画布 PNG（800 × 800） | [signal-teal.png](../../../dist/assets/wardrobe-demo/signal-teal.png)、[signal-amber.png](../../../dist/assets/wardrobe-demo/signal-amber.png) |
| 错尺寸样本 | 任意有效的 32 × 32 PNG。本轮用浏览器 Canvas 生成 `wrong-size-32x32.png`，再经文件控件提交。也可将任意 PNG 缩放为该尺寸。 |

## A · 创建时开启衣柜

1. 在 `Basic Info` 填 `Soul Name` 为 `Upload Audit · At Creation`、`Description` 为 `Uploader audit · Upload Audit · At Creation`。点 `Click to upload cover image` 选择 A 的封面，保持默认裁切，点 `Use this crop`。确认看到封面缩略图，再点 `Continue`。实际输出为 1024 × 1024。[01 封面裁切](screens/01-cover-crop.jpg)
2. 在 `Living Content` 填 `Soul Character` 为 `Courier persona · Upload Audit · At Creation`、`Founding Memory` 为 `Founding note · Upload Audit · At Creation`。在 `Appearance mode` 选 `Set up wardrobe from PNG layers`。用 `Upload base PNG` 上传固定底图，确认画布标记为 800 × 800。点 `Add layer Part`，填 `Layer Part name` 为 `Trail signal`。从 `Upload aligned Part PNG` 先传 32 × 32，再分别填 `New layer name` 为 `Teal trail`、`Amber trail` 并上传对应 PNG。错尺寸时出现 `PNG must match the Maker canvas 800 × 800 px.`，样式列表为空。上传正确尺寸后出现两款，错误消失。[02 错尺寸](screens/02-a-wrong-size.jpg)
3. 打开 `Enable Soul wardrobe`。保留 `Base artwork → Fixed in base`，给 `Trail signal` 选 `Wardrobe Slot`，容量选 1，保留 `Teal trail` 默认值，`Require a default in this Part` 保持未勾选。确认有 1 个装备 Part、1 个位置。点 `Continue`，`Ready to Mint` 同时显示上传的封面和分层装备预览。[03 固定层与槽](screens/03-a-fixed-and-slot.jpg) · [04 发行预览](screens/04-a-mint-preview.jpg)
4. 点 `Review fees & continue`，对 `Review storage cost` 点一次 `Approve and continue`。在 `Create Soul` 阶段看到 `1 of 2 confirmed` 和永久开启提示，此时账本中还没有该 Soul。第二次批准后显示 `Create Soul · Success`。点 `View Soul → Wardrobe`，看到 `Permanently enabled`，再点 `Open Wardrobe` 执行下方换装步骤。[05 创建时的永久开启审批](screens/05-a-permanent-approval.jpg)

## B · 给已有 Soul 补配置

1. 回到 `Create Soul` 点 `Start another Soul`，按 A 的基础资料步骤上传 B 的封面。把名称改为 `Upload Audit · Add Later`，简介、人设和创始记忆沿用 A 的格式并换成该名称。在 `Living Content` 保留 `Use the uploaded cover`，预览保持 `List this Soul at launch` 未勾选。分别批准存储和发行。收据点 `My Souls`，对该卡片点 `Manage`，再选 `Wardrobe` 页签。实跑显示 `Setup available`，原封面可见。[09 后补前的同一 Soul](screens/09-b-cover-only.jpg)
2. 点 `Set up wardrobe`。空白配置的 `Review wardrobe setup` 为禁用。重复 A 的底图、错尺寸及两款有效 PNG 上传，将 Part 命名为 `Later signal`，保持同样的固定层、可选槽、容量和默认值。再次确认错误出现、错图未进入列表、正确尺寸可继续。[10 后补时的错尺寸](screens/10-b-wrong-size.jpg)
3. 点 `Review wardrobe setup`。审核框标题为 `Review uploaded wardrobe`，列出原 Soul ID、`Original cover · Retained`、800 × 800 和 `Later signal`。点 `Create Soul equipment`，先批准 `Review layer storage`，再批准 `Create equipment state for this Soul`。第一次批准后，账本中的同一 Soul 尚未开启衣柜。第二次批准后显示 `Set up wardrobe · Success`，收据的 Soul ID 与原来一致。[11 同一 Soul 的审核](screens/11-b-same-soul-review.jpg) · [12 后补审批](screens/12-b-permanent-approval.jpg)
4. 点 `View same Soul`，核对原封面、Soul ID、OC ID、`Soul Character` 和 `Memory`。本地账本中的 State ID、持有人和 Soul 总数也保持一致。回 `Wardrobe` 页签确认 `Permanently enabled`，再点 `Open Wardrobe` 执行下方换装步骤。[13 开启后的同一 Soul](screens/13-b-same-soul-enabled.jpg)

## 两条路径的换装与空槽验收

1. 衣柜在修订 1 显示 `Current · Teal trail`。从 `Equipment slot` 选目标槽，点 `Amber trail`。向上看当前与试穿的并排画布。右侧显示 `Unsaved preview`，颜色由青变橙。比较画布与账本，只有试穿图变化，当前装备记录在审批前保持原值。[06 两款实际渲染](screens/06-a-try-on.jpg)
2. 点 `Review & apply look → Review equipment request → Approve and continue`。成功后点 `Return to original page`，用浏览器刷新。读到 `Current · Amber trail`、修订 2，且当前画布与刚才试穿的 Amber 画布一致。[07 刷新后读回 Amber](screens/07-a-amber-readback.jpg)
3. 点 `Unequip Trail signal` 或 `Unequip Later signal`，重复审核、批准和刷新。两条路径都读到 `Current · Empty`、修订 3 和提示 `Wardrobe is enabled. Equipment slots are empty, and fixed layers stay visible.`。两条路径的空槽画布一致，固定底图继续显示。[08 A 的空槽与底图](screens/08-a-empty-readback.jpg) · [14 B 的空槽与底图](screens/14-b-empty-readback.jpg)
4. 点 `View original export`，与裁切后的封面像素比对。两条路径都一致。点 `Soul details`，确认 `Permanently enabled`，再点 `Open Wardrobe` 回到空槽。直接重访该 Soul 的 `#/so/wardrobe-setup/<Soul ID>`，显示已有衣柜并可回到同一空槽。

| 路径 | 本轮 Soul / OC | 绑定来源 | 本轮收据 | 装备修订 |
| --- | --- | --- | --- | --- |
| A · 创建时开启 | `SOUL-00102` / `OC-00102` | `MAKER-00103 · V1`，私有 | 创建 `REQ-00101`，换装 `REQ-00104`，卸下 `REQ-00105` | 1 → 2 → 3 |
| B · 已有 Soul 后补 | `SOUL-00107` / `OC-00107`，`STATE-00107` | `MAKER-00109 · V1`，私有 | 原创建 `REQ-00106`，后补 `REQ-00108`，换装 `REQ-00110`，卸下 `REQ-00111` | 1 → 2 → 3 |

浏览器执行期间没有页面异常、控制台错误或 HTTP 错误。现有 `npm test` 通过 16/16。截图是此次 Chrome 会话的画面，ID 来自本次干净会话。

## 第二轮复验

1. **后补审批的动作描述。** 跑 B 至 `Review wardrobe setup → Create Soul equipment`，批准存储，停在 `Create equipment state for this Soul`。基线同时显示 `Confirming issuance permanently enables Wardrobe for this Soul`，会让持有人误以为需要重新发行。复验时检查后补审批明确指向「为当前 Soul 永久开启衣柜」。确认后通过 `View same Soul` 核对原 Soul ID、OC ID 和封面，并保留 A 在发行时的永久开启提示。[12 基线文案](screens/12-b-permanent-approval.jpg)
2. **空槽来源标签。** 在任一路径保存 `Amber trail`，再卸下并确认，刷新后滚到 `Equipment slots`。基线在 `Current · Empty` 下仍标 `Maker style`。复验时检查来源标签与空槽一致，`Unequip` 禁用，底图可见，回详情仍可重新打开衣柜。[15 空槽行](screens/15-b-empty-slot-row.jpg)
3. **共有修复后的回归。** 在全新本地会话按 A、B 各上传一次 32 × 32 和两张 800 × 800 图层，复核错图不入列表、两款图层可用、两段审批后永久开启。分别换装并卸下，刷新确认 `Teal trail → Amber trail → Empty` 和修订 `1 → 2 → 3`。B 的后补收据应指向创建的同一 Soul。两条路径刷新后都应保留固定底图。
