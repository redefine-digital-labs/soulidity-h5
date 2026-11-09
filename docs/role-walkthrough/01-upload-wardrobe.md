# 01 · 上传者给自己的 Soul 开启换装

**演示钱包**　OC Owner

**固定入口**　[Create Soul](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/so/create/create) · [My Souls](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/so/mine)

**目标**　通过真实文件控件上传封面、固定底图和可替换 PNG，发行同一个 Soul。确认换装、刷新、全部卸下以后，仍能进入它的 Wardrobe。

## 1. 上传封面和基础资料

从 `+ New → Create Soul` 进入。切到 **OC Owner**，填 `Soul Name` 和简介。上传封面，裁切界面点 `Use this crop`，然后点 `Continue`。

**验收**　Basic Info 显示裁切后的封面。此次演示在文件控件上传了本地样例，并将角色命名为 `Field Notes Soul`。 [封面与固定底图样例](../../dist/assets/oc/oc-look-a.png)

![A01 · OC Owner 在 Create Soul 上传和裁切封面后的界面](screens/a01-upload-cover.jpg)

## 2. 选择分层并校验文件

在 `Living Content` 填 `Soul Character` 和 `Founding Memory`。在 `Appearance mode` 选 `Set up wardrobe from PNG layers`。先点 `Upload base PNG` 上传固定底图，再点 `Add layer Part`，将 Part 命名为 `Trail signal`。给样式命名，使用 `Upload aligned Part PNG` 上传图层。

**验收**　基准画布为 800 × 800。实际上传 32 × 32 文件时，页面提示 `PNG must match the Maker canvas 800 × 800 px.`。随后上传同尺寸的 `Teal trail` 和 `Amber trail`，两条样式都出现在该 Part 中。 [Teal PNG](../../dist/assets/wardrobe-demo/signal-teal.png) · [Amber PNG](../../dist/assets/wardrobe-demo/signal-amber.png)

![A02 · PNG 尺寸不匹配时的真实错误提示](screens/a02-dimensions.jpg)

## 3. 设置固定底图和可替换槽

打开 `Enable Soul wardrobe`。保留 `Base artwork → Fixed in base`，将 `Trail signal → Wardrobe Slot`。本例用 1 个位置，槽为可选。若把槽设为 Required，先为它选一个可用的内置默认样式。

**验收**　设置区显示 `1 equipment Parts` 和 1 个位置。固定底图和可替换槽分别显示，满足条件后可以继续。

![A03 · 固定底图与 Trail signal 槽位设置](screens/a03-slot.jpg)

## 4. 核对预览并确认发行

点 `Continue` 核对封面、装备 Part 和分层预览。点 `Review fees & continue`，按顺序确认存储和 Soul 发行两阶段。

**验收**　预览显示封面与分层装备预览。第二阶段出现永久开启的确认提示，完成后出现 `Create Soul · Success` 和本次 Soul ID。截图示例为 `SOUL-00102`。

![A04 · 创建前的封面与衣柜预览](screens/a04-creation-review.jpg)

![A05 · 发行前提示确认后衣柜永久开启](screens/a05-permanent-confirm.jpg)

## 5. 从 Soul 详情进入衣柜并应用

结果点 `View Soul → Wardrobe → Open Wardrobe`。在 `Equipment slot` 选 `Trail signal`，点 `Amber trail`。检查试穿后，点 `Review & apply look → Review equipment request`，核对槽位再确认。回到衣柜并刷新。

**验收**　详情显示 `Permanently enabled`，源是该 Soul 的分层版本。试穿时显示 `Unsaved preview`。确认后，刷新仍显示 `Current · Amber trail`；Soul ID、OC ID 与原封面一致。

![A06 · 从该 Soul 的 Wardrobe 页签进入](screens/a06-wardrobe-tab.jpg)

![A07 · 当前装备与未确认试穿并列](screens/a07-try-on.jpg)

![A08 · 刷新后读回当前 Amber trail](screens/a08-current-equipment.jpg)

## 6. 卸下最后一件装备

点 `Unequip Trail signal`，按上一步重新审核并确认，随后刷新。

**验收**　页面显示 `Wardrobe is enabled. Equipment slots are empty, and fixed layers stay visible.`。固定底图保留，衣柜仍可打开。本次装备修订从发行时的 1 更新到 3。

![A09 · 卸下后衣柜继续开启且保留固定层](screens/a09-empty-still-enabled.jpg)

## 已上传过封面的 Soul 怎么补

从 [My Souls](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/so/mine) 打开自己持有的未挂牌 Soul。进入 `Wardrobe → Set up wardrobe`，按步骤 2 和 3 上传底图和同尺寸 PNG。点 `Review wardrobe setup → Create Soul equipment`，依次确认存储和创建装备状态。挂牌中的 Soul 先撤单。已有公开例子可先从 [Wayfinder 的 Wardrobe 页签](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/so/soul/SOUL-WAYFINDER/wardrobe) 直接试穿，再核对挂牌提示。

**验收**　审核弹窗显示原 Soul ID 和 `Original cover · Retained`。点结果中的 `View same Soul`，前后的 Soul ID、OC ID 与封面一致，衣柜已开启。

![A10 · 给先前只传封面的 Soul 补配置时审核同一 Soul](screens/a10-existing-soul-review.jpg)


## 在 Wayfinder 先体验换装

打开 [Wayfinder → Wardrobe](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/so/soul/SOUL-WAYFINDER/wardrobe)，页签内直接点 `Teal signal`、`Amber signal` 或 `Remove overlay`，对照原封面与试穿。挂牌期间也可以试穿。

- 挂牌持有人要保存装备，先从 `Go to listing controls` 撤单。买家从 `Go to purchase` 完成购买后成为持有人。
- 持有人回到该页签，选中想用的叠层，点 `Use demo layers to set up`。想用自己的文件则点 `Set up with my own PNGs`。如果已经有配置草稿，继续原草稿。
- 审核并确认永久开启后，点 `Open Wardrobe` 进入真正可保存的衣柜。

**验收**　v1.3.1 实跑核对了挂牌期间切换叠层时的画面和选中状态，试穿期间演示账本未写入。买家买入后从同一 Soul 的页签进入，所选 Amber 成为设置草稿的默认样式，确认后可换装。

![Wayfinder · v1.3.1 页签内直接选择 Amber signal 并与原封面对照](screens/wayfinder-v1.3.1-try-on.jpg)
