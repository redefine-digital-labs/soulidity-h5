# 组件和原件来源

资料基线在同一工作区的 `output/user-guide-confirmed-ui/`。v3 手册中 222 步来自中英 release-steps，恢复、Sprite 和 Named loadouts 的边界以 `releases/v3/recovery-steps.*.json`、`loadout-state/steps.*.json`、`oc-integration/steps.*.json` 及其 README 为准。没有在页面上使用标注截图或手册上的控件编号。

## 代码复用

| 交付文件 | 原路径 | 复用方式 |
| --- | --- | --- |
| `src/vendor/maker-editor-shell.js` | `baseline/ac-exact/maker-editor-shell.js` | 原组件，Creator 用 React portal 将状态接入原顶部栏、工具页签、部件、画布和检查器 |
| `src/vendor/maker-definition-editor.js` | `baseline/ac-exact/maker-definition-editor.js` | 原 Parts 列表模型、行、缩略图、操作和顺序渲染。由 `src/maker-parts.jsx` 接入本地素材与草稿状态 |
| `src/studio.css` | `baseline/ac-exact/styles.css` | 原编辑器结构规则节选，`journey.css` 补窄屏 |
| `src/product.css` | `baseline/so-exact/web/app/globals.css` | 原双品牌 tokens、Tailwind 主题和页面样式，字体本地回退 |
| `src/vendor/{button,tag,alert,input,cover-image-picker,upload-zone}.tsx` | `baseline/so-exact/web/components/ui/` | 原组件；封面实用原裁切和导出 |
| `src/vendor/{flow-bar,tab-strip,filter-tabs,nav-create-menu}.tsx` | `baseline/so-exact/web/components/nav/` | 原步骤、标签和 New 菜单，Next 路由接到本地 Hash 路由 |
| `src/vendor/soulidity-navbar.tsx` | `baseline/so-exact/web/components/nav/navbar.tsx` | 原导航、Logo、创建菜单和窄屏行为。账户区接入演示钱包和品牌切换 |
| `src/vendor/section-header.tsx` | `baseline/so-exact/web/components/layout/section-header.tsx` | 原组件 |
| `src/vendor/native-loadouts.tsx` | `baseline/so-exact/web/components/souls/native-loadouts.tsx` | 原控件和交互，本地 hook 适配，备份区接入演示恢复 |
| `src/vendor/{persona-sprite,metadata}.ts` | `baseline/so-exact/packages/soulidity-sdk/src/` | 原 Sprite 配对校验和 JSON 解析，补图幅与帧范围检查 |
| `src/vendor/named-loadout.ts` | `baseline/so-exact/web/lib/animacraft/named-loadout.ts` | 原名称校验和数量上限 |
| `src/{creation,soulidity,trade,animacraft}.jsx` | `baseline` 原页面、`screens/`、`site-create`、`site-branches`、`site-detail`、`site-wardrobe`、`site-v3-recovery` 和 `site-v3-loadouts` | 按原控件、语义与页面结构接入共享演示状态。局部 harness 为核对来源 |

基线提交：Animacraft `65b4218012b54c37966a5ad88e803a9d66185ff4`；Soulidity `0cfb60a29b2b378dd9fbf31970b324b2ef2e301e`。

## 视觉与资料

- `dist/assets/layers/` 的 A/B 及五个固定图层、原 Maker Manifest 来自 `releases/v3/oc-integration/site-v3-oc/assets/`。C 的身体和头部来自 ZIP 的 `wardrobe-reference/assets/`。
- `dist/assets/oc/` 的 A/B/C 原成图、Wayfinder、配方和导入样本来自 `releases/v3/Soulidity_OC_and_Wardrobe_Visuals_v3.zip` 的 `assets-oc/`。
- `dist/assets/members/` 来自 ZIP `assets-oc/collection-input/`；Starfarer 与 Wayfinder 各用自己的 cover、soul.md、memory.md。
- `dist/assets/sprite/` 来自 `releases/v3/oc-integration/sprite-upload/`。网页显示绑定状态，版本历史提供打开和下载。
- `dist/assets/soulidity.svg` 是 Soulidity 原应用图标。Animacraft 使用其原渐变品牌标记 CSS。
- [assets.sha256.json](assets.sha256.json) 记录部署素材的逐文件哈希。官方入口核对使用只读加载，记录在 `qa/official-entrypoints.json`。

## 补设计与适配边界

独立演示的共用钱包、请求和回执页面、可移植加密备份、跨品牌导航、资产卡交易结果、Pack 作者工作台、试穿 A/B/C 对照和局部无数据说明属于原型适配。原始 PNG 由 Canvas 按 Part 顺序实时合成。原成图固定保留，装备和已存搭配分别以修订和引用读取。原 v3 需要真实网络的许可、交易到期与存储行为，在这里使用可重放的演示阶段。Creator 和 Player 的品牌、编辑器和具体配置保留原入口，签名、上传和资产状态通过浏览器演示服务完成。

## v1.1 依据

- Creator 的 Fixed、Composable、Slot、Required default、容量、第三方准入与独立 Item 对照 `baseline/ac-exact/maker-workspace-v8-view.js` 的 Composable Items 区和 `maker-workspace-i18n.js`。外部 Product 的存储、认证、准入、钱包发行及生命周期对照 `maker-v8-composable-controller.js`。实现位于 `src/equipment-ui.jsx` 和 `src/equipment.js`。
- Pack 独立访问政策、完成费用与额度来自 `baseline/ac-exact/maker-v8-pack-controller.js`。Wardrobe 内附加定义与装备分离，对照 `baseline/so-exact/web/components/souls/native-wardrobe.tsx`、J36/J36B 与 `screens/so31-pack-access.png`、`screens/so32-pack-content.png`。
- 直接上传图层启用已有 Soul、公开只读试穿和将私有源激活为可复用版本属于原型扩展。Wayfinder 原成图仍用原 ZIP，演示 Signal overlay 由 `qa/wayfinder_overlays.py` 生成，来源在资产清单单列。配置后的私有源仍属于创建它的钱包，Soul 转售转移该 Soul 的使用权。


## v1.3 审计依据

- [角色旅程](ROLE-JOURNEYS.md) 与 [图像来源清单](docs/role-images/sources.json) 分开记录正式原界面与 H5 演示扩展。
- 外部 Product 的准入、撤销、生命周期、装备和独立转让对照 `baseline/ac-exact/move/animacraft_v8_runtime/sources/runtime_v8.move` 中的 `revoke_external_product_v8`、`admit_external_product`、`assert_external_access`、`unequip_external_style_v8` 与独立 Item 交易入口。撤销保留已装备选择，卸下后重新装备检查当下状态。
- Pack 的钱包访问凭证与 Soul 当前持有期的定义附加单独建模。定义附加增加衣柜修订。H5 在换手时清理上一持有期的附加和私有搭配，卖家的购买凭证、独立 Item 及可查询的历史请求留在原钱包。
