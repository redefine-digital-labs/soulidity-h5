# 02 · 上传者 · 第二轮复验

2026-11-09（莫斯科时间）。**通过**。复验覆盖创建时开启衣柜、已有 Soul 后补，以及两条路径从槽位按钮试穿、替换、卸下和刷新读回。

- 最终候选为 v1.4.0，提交 `d92cd1b0267db7e8e4d000b69c21810f387918a8`。页脚显示 `Journey Preview · v1.4`。解包文件和本地 HTTP 响应的 `app.js` SHA-256 均为 `d38d0d0370ec5e7774ccb7a6d3564b070b3d8b0f85256e7e734894f263d3582e`。
- 从上传者工作树运行 `python3 -m http.server 8772 --bind 127.0.0.1 --directory outputs/round-2-v1.4.0/dist`。在全新的 Playwright Chrome 156.0.8078.80 会话（1280 × 960）进入 Create Soul，切换演示钱包 **OC Owner**。审批和写入都使用本地模拟账本。[本地 Create Soul](http://127.0.0.1:8772/#/so/create/create) · [私有 Create Soul 入口](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/so/create/create)
- 两条路径均通过真实文件控件裁切上传封面。A 用 `oc-wayfinder.png`，B 用 `oc-look-b.png`。共同的固定底图为 `oc-look-a.png`，可替换图层为 `signal-teal.png` 和 `signal-amber.png`，均为 800 × 800。另用有效的 32 × 32 PNG 检查尺寸校验。[素材与表单填写步骤](round-1.md#素材)

## 创建时开启

1. 在 `Create Soul` 填写 `Upload Audit · At Creation` 的资料并裁切封面。到 `Living Content` 选择 `Set up wardrobe from PNG layers`。上传底图，添加 `Trail signal`，从 `Upload aligned Part PNG` 先提交 32 × 32 图层。实跑出现 `PNG must match the Maker canvas 800 × 800 px.`，错图未进入样式列表。随后上传 `Teal trail` 和 `Amber trail`，两款均可用。[01 尺寸校验](screens-round-2/01-a-wrong-size.jpg)
2. 打开 `Enable Soul wardrobe`，保留 `Base artwork → Fixed in base`，将 `Trail signal` 设为可选 `Wardrobe Slot`，容量 1，默认 `Teal trail`。点 `Continue → Review fees & continue`。首次批准存储，第二阶段仍提示发行会永久开启衣柜。批准发行后点 `View Soul → Wardrobe`，读到 `Permanently enabled`，再点 `Open Wardrobe`。[02 创建审批](screens-round-2/02-a-issuance.jpg)

## 已有 Soul 后补

1. 回到 Create Soul 点 `Start another Soul`，用 B 的封面创建 `Upload Audit · Add Later`，外观选 `Use the uploaded cover`，保留未挂牌。完成存储与发行后，从 `My Souls → Manage → Wardrobe → Set up wardrobe` 进入。上传同一底图并添加 `Later signal`。32 × 32 图层被拒绝，随后两张 800 × 800 图层均成功加入。沿用 A 的固定层、可选槽、容量和默认值。[06 后补时的尺寸校验](screens-round-2/06-b-wrong-size.jpg)
2. 点 `Review wardrobe setup → Create Soul equipment`，批准 `Review layer storage`，停在 `Create equipment state for this Soul`。页面显示 `This confirms permanent Wardrobe access for the current Soul. The owner can still change its equipped items.`。存储审批也显示同一提示，实际在第二次批准时才开启衣柜。点 `View same Soul` 后，核对原 Soul ID、OC ID、原封面像素、`Soul Character` 和 `Memory`，账本的 State ID、持有人和 Soul 总数也一致。到 `Wardrobe` 看到 `Permanently enabled`，点 `Open Wardrobe`。[07 后补审批新文案](screens-round-2/07-b-permanent-approval.jpg) · [08 开启后的同一 Soul](screens-round-2/08-b-same-soul-enabled.jpg)

## 两条路径的衣柜操作

1. 在 `Equipment slots` 点击 `Trail signal` 或 `Later signal` 槽位按钮，核对按钮为选中态且右侧 `Inventory` 指向该槽。修订 1 为 `Current · Teal trail`。点击 `Amber trail` 出现 `Unsaved preview`，当前图层和账本装备保持原值。[03 槽位和试穿](screens-round-2/03-a-slot-and-try-on.jpg)
2. 点 `Replace selected`。当前页立即读到 `Current · Amber trail` 和修订 2。刷新浏览器后，读到相同状态，当前画布与先前的 Amber 试穿一致。[04 刷新后的 Amber](screens-round-2/04-a-replaced-in-wardrobe.jpg)
3. 点 `Unequip Trail signal` 或 `Unequip Later signal`。衣柜内直接保存到修订 3。刷新后槽位按钮显示 `Empty`，库存行显示 `Current · Empty` 和 `No equipment in this slot`，卸下按钮禁用。固定底图仍可见。替换和卸下各生成一笔已完成的装备收据，各扣 0.02 demo USDC。点 `Query last equipment receipt` 可从衣柜查到本次卸下收据。[05 A 的空槽](screens-round-2/05-a-empty-readback.jpg) · [09 B 的空槽](screens-round-2/09-b-empty-readback.jpg)
4. 点 `View original export`，两条路径均能读回裁切后的原封面。返回 Soul 详情核对 `Permanently enabled`，再打开衣柜仍为空槽。重访原设置路由 `#/so/wardrobe-setup/<Soul ID>`，页面提示已有衣柜并可打开。

| 路径 | 本轮 Soul / OC | 私有绑定 | 本轮收据 |
| --- | --- | --- | --- |
| 创建时开启 | `SOUL-00102` / `OC-00102` | `MAKER-00103 · V1` | 创建 `REQ-00101`，替换 `REQ-00104`，卸下 `REQ-00105` |
| 已有 Soul 后补 | `SOUL-00107` / `OC-00107` | `MAKER-00109 · V1` | 原创建 `REQ-00106`，后补 `REQ-00108`，替换 `REQ-00110`，卸下 `REQ-00111` |

最终复跑期间浏览器没有记录页面异常、控制台错误、HTTP 错误或外部请求。两条路径均走完。
