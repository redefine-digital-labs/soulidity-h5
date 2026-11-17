# 10 · 自用 OC 养成者

2026-11-09（莫斯科时间） · Soulidity H5 v1.4.0 · 主线实测通过

用 **OC Owner** 新建一个未挂牌的 OC，为同一 Soul 永久开启衣柜。先后保存 **Amber Archive** 和 **Teal Patrol**，刷新后读回原成图、当前装备和两套存档。应用旧搭配后，当前回到 Amber。改名、删除引用后，原图和当前外观均通过像素比对。**Market Buyer** 在同一浏览器账本内看不到私有搭配或 OC Owner 的保存收据。私有源另有一个 Creator 直链的只读缺口，见[钱包交接](#钱包交接与私有源)。

[H5 起点 · Create Soul](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/so/create/create) · [本地同一路由](http://127.0.0.1:8800/#/so/create/create) · [逐屏目标画面](#逐屏目标画面) · [实测记录](run-result.json)

## 开始状态与权限

从全新的 Chrome 上下文打开本地 H5，在顶部钱包菜单选 **OC Owner**。初始账本没有本轮的 Soul、衣柜或存档。发布包来自 `d92cd1b`，实测 GET `app.js` 返回 HTTP 200，SHA-256 为 `d38d0d0370ec5e7774ccb7a6d3564b070b3d8b0f85256e7e734894f263d3582e`。Chrome 156 桌面视口为 1440 × 1050，手机关键屏用同一账本的 390 × 844 视口实跑。签名、费用、存储与账本均由 H5 模拟。搭配的隐私验收范围是正常页面及直链的钱包权限。

在本角色工作树启动本地包：

```sh
python3 -m http.server 8800 --bind 127.0.0.1 --directory outputs/round-2-v1.4.0/dist
```

当前持有人可设置衣柜、换装并管理本持有期的私有搭配。原成图来自创建时裁切确认的封面。当前装备是可变状态，命名搭配引用保存当时的装备选择和修订号。查看存档只读，应用才写入当前装备。整个流程使用上传的私有图层，Maker 发布、挂牌和买 Pack 均为独立操作。

## 逐屏实跑

| 步骤 | v1.4.0 实际操作 | 看到的结果 |
| --- | --- | --- |
| 01 · 创建并认领身份 | 在 **Create Soul** 填 `Wayfinder · Field Journal`，上传封面后点 **Use this crop**。**Continue** 到 **Living Content**，填写 **Soul Character** 和 **Founding Memory**，保留 **Use the uploaded cover**。到 **Preview & Confirm** 保持 **List this Soul at launch** 未选，点 **Review fees & continue**。两次批准后点 **View Soul → Wardrobe**。 | `SOUL-00102` / `OC-00102` / `STATE-00102`，持有人 OC Owner，持有期 0。衣柜显示 **Setup available**。[实证 01](screens/01-same-soul-entry.png) |
| 02 · 给同一 Soul 加衣柜 | **Set up wardrobe → Upload base PNG**。**Add layer Part** 命名 `Signal overlay`，用 **Upload aligned Part PNG** 依次加入 `Teal signal`、`Amber signal`。打开 **Enable Soul wardrobe**，固定 **Base artwork**，把 **Signal overlay** 设成 **Wardrobe Slot**，容量 1，默认 Teal。**Review wardrobe setup → Create Soul equipment**。 | 800 × 800 画布，1 个可换槽。32 × 32 的错图被拒，可留在表单换回正确图层。审阅弹窗展示同一 Soul ID、封面保留与永久开启提醒。[设置画面](prototypes/P02-layer-policy.png) |
| 03 · 批准永久开启 | 先批准 **Review layer storage**（0.04 demo USDC），再批准 **Create equipment state for this Soul**（0.06）。成功后点 **View same Soul → Wardrobe → Open Wardrobe**。 | 首次批准后衣柜仍未开启，第二次才见 **Permanently enabled**。Soul、OC、State、持有人、持有期、原封面及人格文本相同。装备修订 1，当前 Teal，来源 `MAKER-00104 · V1 · Private source`。[实证 02](screens/02-permanent-approval.png) |
| 04 · 换装并保存第一套 | 点 **Signal overlay** 槽，再点 **Amber signal**。对比 **Current** 和 **Try-on** 后点 **Replace selected**。向下到 **Pack content** 中的 **Named loadouts**，点 **Unlock private loadouts**，填 `Amber Archive`，点 **Save current loadout**。 | 试穿时当前仍是 Teal，替换后才变 Amber（装备修订 2，0.02 demo USDC）。保存先批 **Review private storage cost**（0.02），再批 **Approve private library update**（0.02）。回衣柜解锁，读到 Amber Archive 引用修订 2。[实证 03](screens/03-try-and-replace.png) · [保存审批](prototypes/P05-save-approval.png) |
| 05 · 换装并保存第二套 | **Signal overlay → Teal signal → Replace selected**。再次进入 **Named loadouts**，保存 `Teal Patrol`，同样批准两阶段，点 **Return to original page**。 | 当前 Teal，装备修订 3。Teal Patrol 引用修订 3，Amber Archive 仍引用修订 2。私有库修订 2。 |
| 06 · 刷新并逐个读回 | 刷新浏览器。先点 **View original export**，再点 **View current appearance**。向下 **Unlock private loadouts**，分别点 Teal Patrol、Amber Archive 卡的 **View**。 | 原成图没有叠加框，当前是 Teal 框。两张存档卡分别显示捕获的装备修订 3 和 2。实测 **View** 只展开槽引用详情。手机视口看到两个存档，打开旧搭配审阅后点 **Back**，当前仍是修订 3。[实证 05](screens/05-two-saved-after-reload.png) · [实证 07 · 手机](screens/07-mobile-loadout-readback.png) |
| 07 · 再穿旧搭配 | 钱包交接复验后切回 **OC Owner**。解锁后 **Amber Archive → View → Apply to Soul**。审阅同一 Soul 和 `Teal signal → Amber signal`，点 **Review equipment request**。本轮选择 **Sign · result unknown**，刷新后点 **Query original transaction**，成功后点 **Return to original page**。 | 查询前装备仍是 Teal。原请求 `REQ-00111` 查得成功后，当前是 Amber、装备修订 4，渲染与首次 Amber 相同。原图与建档时一致，两个存档仍在。[沿用审阅](prototypes/P07-apply-old-look.png) · [实证 08 · 应用后的装备](screens/08-applied-old-look.png) · [实证 04 · 同时读回的原图](screens/04-original-after-apply.png) |
| 08 · 管理存档引用 | **Amber Archive → Rename → Save name**，改为 `Amber Field Notes`。首阶段后取消第二阶段，刷新并用 **Resume original request** 继续确认。再对 **Teal Patrol → Delete**，按原 UI 直接进入两段审阅并确认。刷新再解锁。 | 旧引用 ID 和捕获修订 2 保留，只更新名称。删除后只剩 Amber Field Notes。私有库修订 4，装备仍为 Amber、修订 4。读回的原封面和当前装备分别与前一步的像素相同。 |

**复现素材。** 路径均相对于发布包的 `assets/`。封面和固定底图均取 `oc/oc-wayfinder.png`。封面经原裁切控件输出，底图使用 800 × 800 的原样本。可换图层用 `wardrobe-demo/signal-teal.png` 和 `wardrobe-demo/signal-amber.png`，分别呈现青色和琥珀色的取景标记。

| 读回时点 | 装备修订与当前选择 | 私有库修订与引用 |
| --- | --- | --- |
| 开启衣柜 | 1 · Teal | 0 · 空 |
| 第一次替换并保存 | 2 · Amber | 1 · Amber Archive → 2 |
| 第二次替换、保存并刷新 | 3 · Teal | 2 · Amber Archive → 2，Teal Patrol → 3 |
| 应用旧搭配后 | 4 · Amber | 2 · 两个引用仍在 |
| 改名、删除并刷新 | 4 · Amber | 4 · Amber Field Notes → 2 |

截图来自同一发布包的两次执行。上传图层的内部键每轮生成，完整复验记录保存第二轮的键。封面比对将实际显示的原图解码到画布，换装比对使用 H5 渲染出的 Canvas。九笔请求及同一浏览器生成的图像数据摘要见[实测记录](run-result.json)。

## 钱包交接与私有源

- **私有搭配。** 保留两套存档时从顶部钱包菜单切 **Market Buyer**，打开同一衣柜并刷新。直链显示 **Connect the current owner to view or change equipped appearance**，没有搭配区、名称或解锁按钮。Soul 详情的 **Wardrobe** 可读状态，但没有 **Open Wardrobe**。打开 Amber Archive 的原收据 `#/request/REQ-00106` 只提示 **Switch to the preparing demo wallet**。切回 **OC Owner → Unlock private loadouts**，两套名称重新出现。[实证 06](screens/06-other-wallet-blocked.png)
- **私有源。** OC Owner 在衣柜展开 **Soul and source details**，核对 `MAKER-00104 · V1 · Private source`。以 Market Buyer 查 Templates 无此版本，打开 `#/ac/player/MAKER-00104/v1` 也无法开始制作。另试 `#/ac/maker/MAKER-00104/composable`，**仍可只读看到源标题及 Signal overlay 图层，发布按钮禁用**。这是 Creator 直链的读权限缺口，和已通过的搭配页面权限是两个边界。目标验收时，私有源直链应先判断来源所有者身份，错钱包只显示切换入口。[来源模型](../../../src/model.js#L177) · [Player 门槛](../../../src/animacraft.jsx#L507) · [Creator 直链读取](../../../src/animacraft.jsx#L121)

## 恢复与持有人分支

- **审批暂停。** 改名在第二阶段点 **Cancel review** 后刷新。通过原请求的 **Resume original request** 继续，仍在 **Approve private library update**，首阶段保留。也可从顶部 **Saved requests** 用准备请求的演示钱包找回同一编号。
- **签名结果未知。** 应用旧搭配时出现 **Result unknown**，用 **Query original transaction** 查询原编号，读到成功后回同一衣柜核对修订和当前外观。若仍未知，继续查该笔或用 **Retry same request**。
- **入口分支 · 已导入的 OC。** **+ New → Import Soul**，选 JSON 或 CSV，映射名称和描述并补封面、Persona 与初始 Memory。选择封面模式的导入结果从 **My Souls → Manage → Wardrobe** 汇入步骤 02。若导入时已确认衣柜，从步骤 04 开始。此入口按源码核对，本轮实际采用 Create Soul。[Import Soul](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/so/create/import)
- **持有人分支 · 内容维护与授权。** 在 **My Souls → Manage** 选 **Memory → New memory → Append memory**，或到 **Skills / Sprite** 管理对应内容。到 **Access → Grant access** 填地址、范围及可选到期时间，再点 **Authorize**。确认后切收件钱包验收授权范围，切回持有人可在 **Current grants** 撤销。内容权限和搭配解锁分别检查。此分支是持有人入口说明，本轮未执行额外内容写入或授权。

## 逐屏目标画面

“沿用”是原 H5 实测画面。“建议”从原衣柜 CSS、控件结构和实测素材生成，展示待实现的状态。图下链接标明按钮到达的下一屏及返回路径。

<a id="p01"></a>
### P01 · 同一 Soul 的衣柜入口 · 沿用

![P01 Soul 详情中的 Wardrobe 标签与 Set up wardrobe 按钮](prototypes/P01-wardrobe-entry.png)

**Set up wardrobe** → [P02](#p02)。已开启的同一入口显示 **Permanently enabled / Open Wardrobe**，直达 [P04](#p04)。错钱包进入 [P08](#p08)。

<a id="p02"></a>
### P02 · 固定底图、可换槽与默认样式 · 沿用

![P02 已配置 Signal overlay、默认 Teal 和 Review wardrobe setup 按钮](prototypes/P02-layer-policy.png)

**Review wardrobe setup → Create Soul equipment → Approve and continue**（图层存储）→ [P03](#p03)。审阅弹窗 **Back** 回本表单。**Save and exit** 回 [P01](#p01)，同钱包重进可继续设置。尺寸错误在上传控件旁提示，换图后再审阅。

<a id="p03"></a>
### P03 · 永久开启的最终确认 · 沿用

![P03 最终阶段显示永久开启警告及 Approve and continue](prototypes/P03-permanent-approval.png)

**Approve and continue → Open Wardrobe** → [P04](#p04)，见装备修订 1。**View same Soul** 回详情，衣柜状态更新为 **Permanently enabled**。**Cancel review** 保留同一请求，从原请求恢复这一阶段。

<a id="p04"></a>
### P04 · 当场对比并换装 · 建议

![P04 同屏显示当前 Teal、试穿 Amber、Replace selected 和独立的 Private loadouts 入口](prototypes/P04-try-on-and-loadouts.png)

保留装备槽与样式卡。**Amber signal** 只改变试穿。**Replace selected** 成功后，本屏当前变 Amber、修订 2，第二次换回 Teal 后修订 3。**Private loadouts** → [P06](#p06)，进入独立于 Pack 的私有区。**Cancel try-on** 留在当前屏并收起试穿。替换失败时留在当前修订，显示错误并允许重新试穿或恢复原请求。

<a id="p05"></a>
### P05 · 只批准私有库的变更 · 沿用

![P05 保存私有搭配的第二阶段 Approve private library update](prototypes/P05-save-approval.png)

从 [P06](#p06) 的 **Save current loadout** 进入同一请求的两个阶段。最终 **Approve and continue → Return to original page**，解锁后回 [P06](#p06)，显示新增存档。改名、删除沿用对应操作名和两阶段审阅。**Cancel review** 后可回原请求继续，已确认阶段保留。

<a id="p06"></a>
### P06 · 原图、当前与两套存档 · 建议

![P06 同一区域可切原图、当前、Amber Archive、Teal Patrol，展示当前 Teal 与选中的 Amber](prototypes/P06-four-appearance-views.png)

刷新后先 **Unlock private loadouts** 才显示名称。四个视图按钮都留在本屏，明确标出原图、当前修订和选中的存档修订。截图选中了 Amber Archive，右侧显示其槽位。**Apply to Soul** → [P07](#p07)。**Rename** 打开名称编辑，**Delete** 进入库更新审阅，**Save current loadout** 从当前装备取值。三者通过 [P05](#p05) 完成后回本屏。若当前钱包不匹配则到 [P08](#p08)。

<a id="p07"></a>
### P07 · 应用旧存档前核对差异 · 沿用

![P07 旧搭配的真实审阅，显示 Teal signal 到 Amber signal](prototypes/P07-apply-old-look.png)

**Review equipment request → Approve and continue → Return to original page**。回 [P06](#p06) 时当前应是 Amber、修订 4；现版在衣柜的 **View current appearance** 查看。[实测使用结果](screens/08-applied-old-look.png) **Back** 回存档，当前不写入。若引用不可用，应留在审阅中显示原因并禁用提交。结果未知时从原请求查询，见步骤 07。

<a id="p08"></a>
### P08 · 错钱包的衣柜权限提示 · 沿用

![P08 Market Buyer 看到连接当前持有人的提示，页面未展示存档](prototypes/P08-owner-gate.png)

**Switch demo wallet → OC Owner** → [P04](#p04) 或 [P06](#p06) 的待解锁状态。**Soul details** 回同一 Soul 的详情和公开状态。

画面依据是 v1.4.0 发布包及 [SOURCES.md](../../../SOURCES.md) 记录的原导航、表单、装备和 Named loadouts 组件。后补 PNG 私有源及模拟账本属于 H5 演示扩展。目标画面只针对自用流程的入口、试穿对比与存档切换补交互。
