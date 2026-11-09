# 第一轮 · 角色边界与实证

2026-11-09（莫斯科时间）。设计自审与产品实跑使用不同入口。原型主题来自 H5 发布包，设计截图以 `design-` 开头。实证以 `h5-` 开头，每张都来自本轮独立 Chrome 上下文的真实界面。

## H5 实跑

H5 源 commit 为 `05c0cea16454531ff5a633e914e33830e9aaf287`，私有 Sites 发布记录为 `cc5cf99`。将该 commit 的 `dist` 解到只读测试目录，在 8860 服务。 `GET /app.js` 返回 HTTP 200，SHA-256 为 `7fffc3ae87fc4492d6b918b9573d908a128b7a6d795853acf499ec94b69873ca`，与发布记录一致。Chrome 156 从 [Create Soul](http://127.0.0.1:8860/#/so/create/create) 切 OC Owner 创建专用样例，随后回 [My Souls](http://127.0.0.1:8860/#/so/mine)。本轮跑的是该发布包的产品路由；独立目录与此前的 8759 实跑另有各自证据。

| 子情境 | 实际操作和检查 | 实证 |
| --- | --- | --- |
| E03.01、S08.01、S08.05 | 从新账本创建 **Wayfinder · Field Journal**，请求 `REQ-00101`。在 **My Souls → Manage** 读同一 `SOUL-00102 / STATE-00102 / OC-00102`。卡片动作是 **Manage / Sell**。上传原固定底图与 800 × 800 Teal/Amber 图层。错尺寸被拒，`REQ-00103` 只批存储时未开，确认装备状态后显示 **Permanently enabled**，封面与原 ID 读回一致。My Souls 无按 ID 控件，详情无 Showcase。 | [Owned](screens/h5-owned.png) · [永久确认](screens/h5-permanent.png) |
| W13.01、.02、.03、.07 | 私有 `MAKER-00104 · V1`，Teal→Amber→Teal 分别进入装备修订 2、3。分别保存 `Amber Archive` 与 `Teal Patrol`（`REQ-00106`、`REQ-00109`）。刷新与同浏览器关页重开后解锁，两个捕获修订、原成图及当前状态可分别读。旧 Amber 用 `REQ-00111` 模拟签后未知，刷新查询原请求后装备修订 4。改名 `REQ-00112` 取消第二阶段并恢复同原请求，删除另一引用 `REQ-00113`。仅存 Amber Field Notes，库修订 4，原成图与当前 Amber 像素不变。 | [两套读回](screens/h5-two-loadouts.png) · [未知状态](screens/h5-unknown.png) · [最终库](screens/h5-final-library.png) |
| W13.06、C12.04 | Market Buyer 直开同一 Wardrobe 看不到搭配，原保存请求要求准备钱包，私有 Creator 源也拒绝。以原准备者下载本轮合成的加密便携包，在全新浏览器上下文读取原 ID 起初为 **Soul unavailable**。错误钱包恢复被拒；切原钱包，用正确口令恢复 `REQ-00112` 及本地附件。390 视口回原 Wardrobe 解锁，查到 Amber Field Notes，当前和原图与先前 Canvas 匹配。此包是浏览器模拟的完整账本与附件，生产 Seal 或跨设备同步需独立验证。 | [私有源门槛](screens/h5-source-denied.png) · [全新上下文恢复](screens/h5-cold-restore.png) |
| C01.01–03、C12.01 | **Soul Character → Download soul.md**，实读原字节摘要，页面无版本写入口。**Memory → Append memory** 对 `REQ-00114` 模拟明确失败，版本数仍为一；按原编号恢复并确认，读到新记录和创始记录。 | [创始原文](screens/h5-character.png) · [记忆追加](screens/h5-memory.png) |
| C13.01–05 | 无合法 Sprite 配对时 Append 禁用。另用真实 PNG 配坏 JSON 确认同样禁用，换回匹配的 JSON 后恢复可提交，校验阶段无新增版本。使用随包 PNG／JSON 追加私有 V1；先读到未绑定，设 Active 后重开核对指定版本。预览打开期间在同账本另一页切钱包，私有预览关闭。回 owner 追加 Public V2，V1 仍 Active；Market Buyer 只能打开 V2。两次下载 PNG 与原样本摘要相同。清除 Active 后两个历史版本均在。样本为单帧，动画运行时待真实多帧用例。 | [两版与绑定](screens/h5-sprite-history.png) · [公开版读取](screens/h5-sprite-public.png) |
| C14.01、C14.03 | **Skills → Upload skill package → Save skill package**。同一 Soul 下载 ZIP，字节与发布包样本一致。无 Scope 钱包既无下载也无管理；owner 回来移除后读到无当前包。另在隔离的恢复副本中提交不同 ZIP，刷新后下载原字节与第二包一致，非 ZIP 提示 Select a ZIP file 并阻断保存。此 H5 流程验证当前指针。 | [技能包](screens/h5-skills.png) |
| C12.02／.03、跨角色 15/16 | 从同一原请求恢复的测试账本继续原 Soul。OC Owner 在 Access 授予 Market Buyer **Append Memory**（`REQ-00124`），对方能追加 `REQ-00126`、读不到既有正文。Owner 展开新正文并撤销 `REQ-00128`，旧追加仍在，受邀者再开不能追加。单独授予 **Memory** `REQ-00129`，对方能读，衣柜与追加仍受限。 | [同一 Soul，仅追加](screens/h5-append-only.png) |
| S08.03／.04、跨角色 18/09 | 同一测试 Soul 从 **Sell** 审核，以 12 demo USDC 挂牌 `REQ-00131`，卡片变为 **Manage / Manage listing**，衣柜只读。Market Buyer 购买 `REQ-00132`，成交后以同一 Soul ID、同封面和原始选择读回，epoch 0→1。新钱包解锁空搭配库，旧 Grant 不带入，前 owner 被挡在衣柜门外。此为 H5 本体成交，native bundle 不在此实证内。 | [挂牌卡片](screens/h5-listed.png) · [买家新库](screens/h5-new-owner.png) |

按同一 Chromium 渲染的 Canvas PNG data URL 字符串取 SHA-256，原图始终为 `ee7a7e364172423afa6d96c88920177c42aa4b3a69b74bb0c0bf90cfc16fa831`。文件下载的原字节 SHA-256 如下。

- `soul.md` `4a7abf1d10c189727695957c1e0d23c71749c0acba7355fff93c6f6609169323`
- Sprite PNG `9d1019de1cec1038eab2ad762985fa2525a36ea4b1a20aab3244cafe81e1e775`
- `skills.zip` `37dd28499dc795fcee0e2c5b88aaf232268ff5fd4c811a48efc8b5445c33cb45`
- 技能替换的合成 ZIP 原字节 `257e5d86560ce027dc000d55966ff4b3f70bd31bb76191fa47ad7ca23da68749`

1440×1050 执行完整主线。390×844 与 320×740 用同一账本验证原图、当前、两套引用与旧搭配审阅，Back 后仍是修订 3，横向宽度与视口一致。320 的审阅中 Changed 徽标分行，确认与返回需往下滚动。受限操作未发生链上广播。[390 搭配库](screens/h5-loadouts-390.png) · [320 审阅](screens/h5-review-320.png)

## 设计自审

从每个 `#子编号/屏序号` 在 1440、390、320 打开画面，核对标题、钱包、图片可解码、主面板无横向溢出、按钮和所指向画面可达。每种宽度检查 130 个分镜和 231 处按钮指向，另实际点击主要路径。这些数字只描述本稿的检查规模。实际点击 Owned / Manage、输入坏 ID 与恢复、解锁四视图、换回同修订、签后未知重开查原请求、公开展示预览及撤回、仅追加后切回持有人、公开 Sprite 下载。设计证据使用原角色素材，H5 截图按实拍归档。[按 ID 设计](screens/design-lookup.png) · [四视图设计](screens/design-four-views.png) · [访客展示设计](screens/design-showcase.png) · [手机 Sprite 设计](screens/design-sprite-390.png) · [手机技能设计](screens/design-skills-390.png)

本轮可确定的产品差距是 H5 缺按 ID 查回入口、私有搭配仍位于 Pack 区且没有统一的四视图，Showcase 没有可用的发布与撤回链路。已发布目录的 10→15/16 使用预置 Wayfinder 路由；本轮验证的同对象授权由原 Soul 的 Access 直接接续。生产按 ID 只读证据、真 owner 冷读、候选版本删除／purge 与 H5 操作均分开记账。新集成候选由独立任务复验，见[交接](handoff.md)。
