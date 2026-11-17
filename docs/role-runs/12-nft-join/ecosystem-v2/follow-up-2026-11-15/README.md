# 角色 12 · 关联 Soul 接续永久衣柜

2026-11-17 续跑 11 月 15 日未完成项。角色 12 的 NFT Holder 从 Personal Join 发行关联 Soul，再经 My Souls 的 **Manage** 把同一 Soul 交给角色 10 的衣柜路径。上传实际 PNG，确认后卸下、穿戴、刷新，再清空可选槽。 [交互原型 S05.08](../prototype/index.html#S05.08/01)

测试使用本机只读发布制品 `05c0cea16454531ff5a633e914e33830e9aaf287`。应用和角色入口响应 HTTP 200，SHA-256 分别为 `7fffc3ae87fc4492d6b918b9573d908a128b7a6d795853acf499ec94b69873ca`、`2d5c76e952445f9014d5066ed06f11e0513243f8f2f78d88c6a7820ae16683fb`。1440、390 和 320 px 各用独立 Chromium 上下文、各自从空账本启动。相同编号来自演示账本的同一初始序列。 [角色入口](http://127.0.0.1:8822/journeys/index.html#12-nft-join) · [原始结果](result.json) · [复现脚本](replay.mjs)

| 步骤 | 实际按钮与效果 | 画面 |
| --- | --- | --- |
| 关联并交给管理 | 角色入口 → **打开 H5 起点** → 在 NFT Holder 选 `NFT-STARFARER-001` → 填人格和记忆 → 两次确认。**My Souls** 中 `SOUL-00102` 卡片只有 **Manage** 和 **Sell**。沿角色 12 目录终点的接续链接进入角色 10 的 Wardrobe 步，继续使用 NFT Holder，在 **My Souls → Manage → Wardrobe → Set up wardrobe** 打开同一 Soul。 | [入口和回执沿用的已验流程](../README.md) |
| 配置可选槽 | 上传发布包的 `oc-look-a.png` 底图及独立 `signal-teal.png` 图层。添加 Trail signal，设置为 **Wardrobe Slot**，选 **No default**。固定层单独保留。 | [桌面原始设置](screens/1440-setup-no-default.png) · [390](screens/390-setup-no-default.png) · [320](screens/320-setup-no-default.png) |
| 永久开启审核 | **Review wardrobe setup** 显示同一 Soul ID 和永久开启提示。**Back → Save and exit** 后衣柜未开，再进可找回图层配置。提交后确认存储 0.04，再在启用段取消，刷新仍读到原取消状态和未启用衣柜。**Resume original request** 在同一请求确认剩下的 0.06。 | [桌面审核](screens/1440-permanent-review.png) · [390](screens/390-permanent-review.png) · [320](screens/320-permanent-review.png) |
| 开衣柜与初始外观 | 成功回执打开同一 `SOUL-00102`，由 NFT Holder 控制，新增私有 `MAKER-00104 · V1` 图层来源。该版本实际把第一款 Northern signal 穿上，尽管可选槽设为 **No default**。 | [桌面初始穿戴](screens/1440-initial-style-without-default.png) · [390](screens/390-initial-style-without-default.png) · [320](screens/320-initial-style-without-default.png) |
| 实际穿戴 | 先 **Unequip Trail signal**，再选 **Northern signal → Review & apply look → Review equipment request** 并确认。成功后返回原衣柜，刷新保持穿戴。Soul ID、原 NFT、封面引用、人格和记忆保持原值。 | [桌面当前穿戴](screens/1440-equipped-after-refresh.png) · [390](screens/390-equipped-after-refresh.png) · [320](screens/320-equipped-after-refresh.png) |
| 再卸下与权限回读 | **Unequip Trail signal** 后刷新，槽空、底图还在、衣柜仍开。回设置入口只给 **Open Wardrobe**。切到 OC Owner 后出现 owner 门禁，切回 NFT Holder 恢复已开启状态。 | [桌面空槽](screens/1440-empty-wardrobe-permanent.png) · [390](screens/390-empty-wardrobe-permanent.png) · [320](screens/320-empty-wardrobe-permanent.png) |

模拟钱包余额从 100.00 到 99.74 demo USDC。Join 0.10，衣柜设置 0.10，三次装备变更各 0.02。Join、开启、主动穿戴分别由 `REQ-00101`、`REQ-00103`、`REQ-00106` 读回。两次 **Unequip** 在现状 H5 直接记账，各扣 0.02，按钮当下未单独提示费用或进入审核。

目标原型逐屏检查覆盖三种宽度，并点击了存储后取消、重开、继续和穿戴结果。

## 待决与下轮通过条件

- **S05.08 · R03 / R10 · 初始装备。** `05c0cea` 的 `starterSelection` 在没有默认款时回退第一款，`bindWardrobe` 直接把它写入初始外观及当前装备。07、10 与集成需确认可选槽的规则。如果 **No default** 表示初始留空，应保证预览、首次开启、重开和初始外观的口径一致。如果初始穿第一款属于既定规则，应在选择和签前准确披露。FIXED、REQUIRED 和明确默认款另测。
- **S05.08 · J05 / U04 · 直接卸下费用。** 07、10 与集成核对既有规格。若该动作收费，出手前要能看见金额、币种、目标槽及影响。取消应不改变余额、槽和装备；重复点击不得叠加请求。新冻结包上重跑直接卸下、先付存储后取消和跨钱包读回。
- **关系及来源边界。** 私有图层来源的穿戴是该 Soul 的 Maker Style 使用。独立 Item 发行、Pack Pass 和外部准入分别有自己的对象、版本和检查。当前 H5 样例不能作为兼容第三方接收或 Kiosk/Account 实际进出的凭证。 [跨任务映射](../coverage.md#验收清单映射) · [接续依赖](../handoff.md#2026-11-17-增量交接)
