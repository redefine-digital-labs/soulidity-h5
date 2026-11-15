# 02 · 2026-11-15 续审

角色 02 在 `90aef3c` 的交付上补跑已有自上传 Soul 后开衣柜。此路径把创建和永久开启分成两个请求。目标是保留已经接收的 Soul、原封面和原文，再实际换装并让角色 10 读回同一对象。创建时启用的 S02.01 和首次接收的 S01.01 有独立旧证据。

使用发布基线 `05c0cea16454531ff5a633e914e33830e9aaf287` 和发布记录 `cc5cf99f71f1ae359f617a3e1f972f538744a93d`。从原冻结包提取到独立临时目录，用本机 8952 的 `/journeys/index.html#02-uploader` 点击「打开 H5 起点」。app、theme、入口、catalog 和 manifest 均 HTTP 200，SHA-256 与发布记录一致。Chrome 157.0.8103.78 的 1440 × 960 和 390 × 844 分别从新账本开始，移动端另查 320 的永久开启确认。两套账本的 ID 生成相同，彼此独立。全程使用 OC Owner 的模拟余额和合成文本。[构建、环境及截图校验值](2026-11-15/evidence.json)

| 子情境 | 逐步操作与读回 | 画面 |
| --- | --- | --- |
| S01.01 → S02.10 | 实际上传并裁切项目封面、上传合成 `soul.md`、`memory.md`。由 `REQ-00101` 两段确认收到普通 `SOUL-00102`。回执 → My Souls → Owned，卡外只有 Manage 与 Sell。核对 `OC-00102`、`STATE-00102`，进入 Wardrobe 时为 Setup available。 | [开启前](prototype.html#s02-later-off) |
| S02.10 · 取消与续做 | 执行 Set up wardrobe，传项目的 800 × 800 固定底图与 Teal/Amber 文件。启用 Trail signal 槽。Review wardrobe setup 显示永久开启和原封面保留。Back → Save and exit 后原 Soul 账本相等，重新进入时两个样式仍在。 | [审核桌面和手机](prototype.html#s02-later-review) · [320 确认](2026-11-15/m-02-review-permanent-320.jpg) |
| S02.10 · 两段写入 | Create Soul equipment 发出 `REQ-00103`。0.04 demo USDC 的存储回执后，原 Soul 仍未开衣柜。0.06 的第二段确认才生成衣柜状态、绑定 `MAKER-00104 · V1`，回执仍指 `SOUL-00102`。持有人、Soul/OC/State、原封面保持一致。 | [存储审核](prototype.html#s02-later-storage) |
| S02.07 / S02.10 · 实装和退出 | Open Wardrobe 读到当前 Teal、修订 1。试穿 Amber → Replace selected，刷新显示当前 Amber、修订 2。Unequip Trail signal → 刷新为空槽、修订 3，固定层和开启状态仍在。从空槽选 Teal → Equip selected，刷新读当前 Teal、修订 4。保存每次 0.02 demo USDC。 | [试穿](prototype.html#s02-later-try) · [已装](prototype.html#s02-later-equipped) · [卸空](prototype.html#s02-later-empty) |
| S02.09 · 角色 10 接续 | 从目录实际点击 `#10-oc-grow/wardrobe?from=02-uploader/equipped` 的步骤入口，继续 OC Owner。Owned → Manage 再进同一 Soul 的 Wardrobe，读取永久开启、当前 Teal 和修订 4。另打开 Character 下载 `soul.md` 并核对原字节，Memory 页找到原输入正文。 | [同对象接续](prototype.html#s02-later-handoff) |
| S02.11 · 独立发行门禁 | Publish wardrobe source 的 `REQ-00108` 两阶段完成，只激活原上传 `MAKER-00104 · V1`。此版本的独立 Base 实例化关闭且 External admission 为 Disabled。Publish equipment in Item Studio 跳准确 V1，但切换两种 Product type 都读到资格提示，审核禁用。上述穿戴的对象是上传的 Maker Style。独立 Item 的发行与实际穿戴需另用合格的精确 Release。 | [External 门禁](prototype.html#s02-later-item) · [Base 门禁](2026-11-15/m-09-base-policy-disabled.jpg) |

清单 J02 缺独立实例在合适的自上传来源上的可执行路径。如果产品允许上传 Soul 在原绑定上使用独立装备，集成需要给出合法的 Maker 绑定与 Release/Part 兼容规则和接续入口。现有 H5 的一般独立装备可用角色 17 的 TINY V1 夹具复验，配套来源的 C02、C03 与 Maker/Pack 责任线见交接。C01 的购入、附加、已装和交割采用角色 18 的分阶段夹具。各项各自保留实跑范围。[角色 17 同版装备与撤销](https://github.com/redefine-digital-labs/soulidity-h5/blob/0ce36b0/docs/role-runs/17-component-trader/ecosystem-v2/diagnostics-2026-11-15.md) · [角色 18 交付分支](https://github.com/redefine-digital-labs/soulidity-h5/tree/codex/role-18-soul-seller/docs/role-runs/18-soul-seller/ecosystem-v2) · [接续与缺口](handoff.md#2026-11-15-接续)

本轮是旧冻结包上的角色一审补证。独立验收仍需新全站制品、入口指纹、双向交接与实跑回执。生产真钱包、同对象索引、Walrus 及 Seal 冷会话沿既有门禁复验。
