# e272e25 原冻结包 · 第二轮独立复验

**通过。** 2026-11-09 20:47:17–20:47:36 UTC，用 Chrome `156.0.8078.80` 和独立的空浏览器上下文实际执行。证据记录本次运行的模拟钱包、对象、回执、宽度与画面。

| 核对项 | 本次结果 |
| --- | --- |
| 冻结版本 | `e272e25c77d5982c87e3b03c18e0b6afb172f670`，原归档 SHA-256 `d26eaf114500c55c7710cd5a1de05becfbcb96d468a1e12589af8c1cb2a08bf3`。对照解包，799 个服务文件的路径集合、大小和 SHA-256 全匹配。归档另含 868 个 AppleDouble 元数据成员，识别为 macOS 解包元数据。应用、样式、入口、目录数据、清单的五项指纹均与原冻结一致。 |
| 业务 | 18/18 角色，实走 15 处同一账本内的交接。新会话读回原对象、精确版本、授权、成交及恢复结果。22 组业务实拍分别含桌面和对应手机宽度。 |
| 入口 | 原入口 v1.0.0 的 18 个角色起点、141 个步骤及画面、22 个目录交接、47 个不同 H5 链接均通过。逐角色在 320、390 下复验图和目录布局。桌面与手机的 Soulidity、Animacraft 导航顺序均与原顺序一致。 |
| 封面裁切 | 上传者在确认本地裁切后立即点 Continue，完成发行并读回原封面与同一 Soul。OC 导入在裁切后继续填写内容和发行，读回本地封面及正确字段映射。 |
| 精确 V2 | Maker 发布回执打开 `#/ac/player/MAKER-TINY/v2`。在许可弹窗内切到 OC Owner 后 URL 仍是精确 V2，Complete 记录的 Maker 版本为 2。旧 Soul 的来源仍为 V1。 |

[原冻结 H5 入口](http://127.0.0.1:8773/journeys/index.html) · [结构化结果和实拍散列](result.json) · [归档校验](archive-readback.json) · [产品逐角色结果](product/product-round-2.json) · [逐入口结果](navigation/entry-checks.json)

[320 目录](navigation/entry-mobile-320.png) · [390 目录](navigation/entry-mobile-390.png) · [裁切后发行及同一衣柜](product/02-uploader-same-soul-replacement-390.png) · [导入映射](product/11-oc-import-mapped-fields-from-correct-source-320.png) · [V2 许可切钱包](product/03-maker-wallet-switch-in-pinned-license-320.png)

复验运行器位于入口分支 `371c8d4` 的 `qa/journey-entry-round-2.mjs`（`JOURNEY_FAST_CROP=1`）与 `qa/journey-entry.mjs`。本次结论对应指定旧冻结包的浏览器本地演示行为，生态 v2 和 Sites 发布是各自独立的验收项。
