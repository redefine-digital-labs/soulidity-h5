# 角色 15 · 2026-11-17 续验

在发布基线 `05c0cea16454531ff5a633e914e33830e9aaf287` 的两个独立浏览器账本上，走通了自建 Soul 的追加和读取交接，以及成交后从旧付费回执重开同一 Memory。发现两项集成缺口：角色目录丢失自建 Soul 的 ID，旧付费回执仍提示 **Read unlocked content**。对应原型分别为 [C03.07](prototype/index.html#C03.07/1) 和 [C09.08](prototype/index.html#C09.08/1)。

[验收映射](coverage.md#验收清单映射) · [集成与第二轮交接](handoff.md#11-月-17-日交接) · [重跑脚本](audit-handoffs.cjs)

## 10 → 15 → 16 · 同一自建对象

| 操作者与前提 | 实际操作 | 可用结果 |
| --- | --- | --- |
| OC Owner，从角色 10 的 H5 起点进入创建 | 上传并裁剪封面，填写两份私有内容，确认存储和发行。回执 `REQ-00101` → **My Souls** → 查看 `SOUL-00102`。 | 资产卡只有 **Manage** 与 **Sell**。创建费 0.10 demo USDC，原对象与上传封面可读回。 |
| OC Owner 管理 `SOUL-00102` | **Manage → Access**，授予 Market Buyer **Append Memory**，确认 `REQ-00103`。 | 持有人付 0.02。切到 Market Buyer，Access 显示追加已授权、读取受限。 |
| Market Buyer 仅获追加 | 在同一 **Memory** 输入并预览 `Meridian Observatory log: the northern lamp is ready.`，确认 `REQ-00105`。**Open Memory** 回原 ID。 | 付 0.02，历史仍锁定。切 OC Owner 后展开 **Memory 1** 即可读回同一正文。 |
| OC Owner 撤追加，再授读取 | 回同一 **Access**，撤销追加的原授权行 `REQ-00107`，然后勾选 **Memory** 发独立读取 `REQ-00108`。 | 每笔持有人付 0.02。Market Buyer 的读取获权、追加受限，刷新后仍可在 `SOUL-00102` 读到创始和新条目。总余额为持有人 99.84、受邀钱包 99.98。 |

在同一账本实际点击目录的 **10 → 15** 和 **15 → 16**，两次都进入预置 `SOUL-WAYFINDER/access`，钱包仍是 OC Owner。Wayfinder 的授权列表仍为空。自建对象的手动接续已实跑。新版目录的验收条件是把实际 `SOUL-00102` 传到两个目的入口，并保持当前账本，接收人再按具体步骤切钱包。 [目录实际去向](evidence/2026-11-17/1440-directory-handoff-to-fixture.png) · [持有人读回](evidence/2026-11-17/1440-new-soul-holder-readback.png) · [受邀者手机读回](evidence/2026-11-17/390-new-soul-delegated-readback.png)

## 18 → 15／16 · 成交与旧付费回执

1. Maker Creator 为 `SOUL-WAYFINDER` 发独立追加 Grant，把 24 小时读取报价设为 2.50 demo USDC。Market Buyer 支付 `REQ-00104`，成功追加 `REQ-00106` 后可读回新增正文，余额为 97.48。
2. OC Owner 花 12.00 demo USDC 买入 `REQ-00108`。**View asset → Memory** 打开同一 ID 和原来的两条正文。持有期由 0 到 1，报价和前一持有期两项授权清空。Maker Creator 重开已无授权按钮和私有正文。
3. Market Buyer 从 **Saved requests** 打开原付费回执，仍见 **Read unlocked content**。点击进入同一 Memory，实际读取和追加均受限，旧报价入口消失。刷新结果相同。历史回执保留一张且余额仍为 97.48。新版应继续提供原对象入口，并按当前状态表达读取资格，避免历史成功提示让人误以为现时仍可读。

[成交后原付费回执](evidence/2026-11-17/1440-old-paid-receipt.png) · [实际受限页面](evidence/2026-11-17/1440-old-paid-receipt-destination.png) · [手机受限页面](evidence/2026-11-17/390-old-paid-receipt-destination.png)

## 证据与待验

Chrome 157.0.8103.79，Europe/Moscow，应用与角色目录从 05c0cea 提取，用已发布的应用、主题、入口、目录四项指纹校验，均 HTTP 200。1440×1000、390×844、320×700 各自执行两条新增流程，图片和对象/请求号分别在日志中。由角色作者执行，属于已发布 H5 的补充自审证据。 [桌面日志](evidence/2026-11-17/readback-1440.json) · [390 日志](evidence/2026-11-17/readback-390.json) · [320 日志](evidence/2026-11-17/readback-320.json)

两条新增原型在三个宽度逐屏点击，核对对象 ID 和去向，也验证编辑过的正文会跟随确认、查询原请求和持有人回读。[原型检查](evidence/2026-11-17/prototype-readback.json) · [同对象读回设计](evidence/2026-11-17/390-design-same-object.png) · [旧回执设计](evidence/2026-11-17/390-design-old-paid-receipt.png)

全站第二轮需要新冻结版本接通动态同对象交接并由独立验收任务重跑。真实 Agent 还需已启用的客户端、API 与合约组合，当前 C11／X07 保持源码依据与设计状态。
