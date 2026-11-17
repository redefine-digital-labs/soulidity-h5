# 13｜Collection 创建、发行与成员管理

最新角色回归在 fa692e8 冻结包上完成，7ff6408 保留为历史证据，新版同成员双钱包步骤见 [冻结版回归与新版交割接续](restart-2026-11-17.md)。下文记录 05c0cea 历史流程。

范围是 Q01 空系列、Q02 批量发行和恢复、Q03 成员新增、Q04 单一成员持有人。原型用本轮 H5 的原截图。D01、D02 是沿原组件补的待集成状态。[打开可浏览原型](prototype/index.html) · [八轴覆盖与等价关系](coverage.md) · [集成及独立验收](handoff.md)

## 依据和运行入口

本轮本地服务从已发布 H5 的只读制品 h5-18-owned-trade-05c0cea/preview 启动于 8913。入口和应用返回 HTTP 200。应用提交 **05c0cea16454531ff5a633e914e33830e9aaf287**，发布记录 **cc5cf99f71f1ae359f617a3e1f972f538744a93d**。应用 SHA-256 为 7fffc3ae87fc4492d6b918b9573d908a128b7a6d795853acf499ec94b69873ca，旅程入口为 2d5c76e952445f9014d5066ed06f11e0513243f8f2f78d88c6a7820ae16683fb。角色目录的 **打开 H5 起点** 进入 /?journey=13-collection-author#/so/create/collection，自动选择 OC Owner。两个独立的 1440/390 浏览器配置都从空请求账本开始。320 补查目录、未知请求、Right 报价和满员详情。额外边界用 1440 的独立新账本测试。[本地角色 13 入口](http://127.0.0.1:8913/journeys/index.html#13-collection-author) · [私有 H5 发布入口](https://soulidity-18-role-journeys-h5.hixiaopai.chatgpt.site/journeys/index.html#13-collection-author)

H5 ID、费用、签名、备份均为演示。拆包候选分别存在 Collection、Right、Soul 对象，Collection 关联 Right ID 和当前 holder/kiosk。H5 用同一个 COLL 编号标记系列和 Right，交易按资产类型、Creator、Right holder 和成员 Soul ID 区分。生产交接要逐项核真实对象 ID、账户/Kiosk、报价版本和回执。[候选和生产证据](handoff.md)

| 钱包对当前对象的关系 | Add member | 管理或独立出售成员 | Right 交易和收益 |
| --- | --- | --- | --- |
| Creator，同时持有 Right 和该成员 | 有余量时可 | 只限当前持有成员 | 以 Right 持有人身份操作；绑定时禁售 |
| Creator，Right 已转手，仍持部分成员 | 有余量时可 | 只限自己仍持有的成员 | 可在 Created by me 找系列；新集合版税去当前 Right holder |
| Market Buyer，仅持 Right | 否，直达也拦 | 无其他成员的 Manage 或 Sell | Acquired Soul Collection Rights 与 View royalty activity |
| NFT Holder，仅买入 Starfarer | 否 | Owned → Manage / Sell 打开同一 SOUL-00103 | 没有该系列 Right 或集合版税 |
| 前成员持有人 | 按现 Creator 关系判断 | 旧交易/衣柜写入口受限，原请求历史按其钱包读取 | Right、钱包道具、凭证和既有收入分别核对 |

## Q01 · 空系列也有独立发行结果

**Collection Info** 填名字、封面、容量、底价、系列版税，选 Right 可交易或永久绑定。**Continue → Add Souls → Launch empty · add members later → Continue**。在 **Ready to Launch** 核对 Members 0。永久绑定没有启动挂牌选项；可交易可保留未挂牌。**Review fees & continue** 后用 OC Owner 确认存储 0.04 和系列发行 0.06，合计 0.10 demo USDC。**View Collection** 打开 0/8 和权利状态；创建者可点 **Add member**。绑定分支冷重开仍是 0/8 和 Permanently bound，Market Buyer 无购买、无补员动作。可交易分支另有 **List Collection Right**。额外验证了空系列随发行挂牌，市场权利可独立买入。编辑时 Back 回政策和方式，签前取消回原请求。独立账本之间的演示序号可以重合。[绑定空系列](screens/1440-28-empty-bound.png) · [可交易空系列](screens/1440-29-empty-tradable.png) · [Q01 原型](prototype/index.html#Q01.01/1)

## Q02 · 两个真实目录成员，部分发行续同一批

**Add Souls → Bulk create from a folder → Choose member folder**。实际上传发布包中的 template.csv、1/ 与 2/ 各自的 image.png、soul.md、memory.md，七份文件与 v3 原件逐一核对哈希。分别展开 TINY Starfarer 和 TINY Wayfinder，核对不同封面、角色与创始记忆。本次容量 3、底价 4、版税 5%。只给 Right 勾启动挂牌，报价 10。**Review fees & continue** 建立 **REQ-00101**。换用缺 2/memory.md 的目录时，本版会清空旧成员，Continue 停在 Add Souls，重选正确目录才可进入审核。上一轮的残留未再现。断开钱包、缺名称或封面、两位超过容量 1 都在各自阶段拦截，无新请求。[无效替换](screens/1440-03-invalid-directory.png) · [审核两张卡](screens/1440-04-member-review.png)

| 请求状态 | 同屏动作、资产和费用 | 下一步 / 反向 |
| --- | --- | --- |
| Review cancelled / Signature declined | 先 Cancel review，刷新，Resume 后再选 Decline signature，两次均 0/4 和零回执。 | Resume original request 回同阶段。[取消](screens/1440-06-cancelled.png) · [拒签](screens/1440-07-declined.png) |
| Confirmed failure · 0/4 | 首阶段模拟失败，未付存储、没有新资产。 | Resume 只回存储。[首阶段失败](screens/E01-storage-failed.png) |
| Confirmed failure · 1/4 | 先确认存储，再令系列发行失败。有 0.04 的回执，系列和 Right 尚未产生。 | 保留存储，只续发行。[存储后失败](screens/E02-issue-failed-after-storage.png) |
| Confirmed failure · 3/4 | 已付 0.13，余额 99.87。COLL-00102 和 Starfarer SOUL-00103 已发，Wayfinder 待办。 | 刷新 → Choose Creation Recovery / Saved requests → 同 ID。Query 读回 3/4，Resume 只回 Wayfinder。Stop retrying 被拦。[390 部分失败](screens/390-08-partial-failure.png) |
| 余额不足 / Request archived | 另一账本先花 99.95 买 Right，剩 0.05。空系列付存储后余 0.01，发行 0.06 失败。 | 停止该未发行请求，0.04 的历史回执保留，系列未创建。[余额不足](screens/E18-balance-guard.png) · [归档结果](screens/E19-storage-only-archived.png) |
| Result unknown | Wayfinder 已签，引用 REQ-00101/4/2。Retry same request 给出待查询提示，阶段与签名保持。 | Query original transaction 查原签名。Market Buyer 的列表不显示该请求，直达只能切回 OC Owner。[320 未知](screens/320-unknown-request.png) · [错钱包](screens/1440-10-wrong-wallet.png) |
| Create Collection · Success | 4/4、2/2，合计 0.16，余额 99.84。最后回执复用原签名。 | 点回执里的 SOUL-00103 / SOUL-00104，或 View Collection → 成员卡 → Collection member 返回。[成功回执](screens/1440-11-batch-receipt.png) |

**跨浏览器**用独立两席账本，在已签未知时导出包含演示账本和附件的加密备份。全新浏览器用同 OC Owner 恢复 REQ-00101，查询 REQ-00101/4/3。保留同一个已发成员，取得第二位，回执复用签名，两张封面均可解码。此操作复制演示状态。生产接续查原摘要和远端唯一对象状态。[新浏览器恢复确认](screens/E03-portable-restore-review.png)

## Q03 · Right 交接后仍由原作者管理

角色 13 的 Right 步骤点进角色 14 报价，从 Market → Collections 搜实际 **COLL-00102**。Market Buyer 用 **Buy Collection Right → Prepare purchase request → Approve and continue → View Collection Right**。REQ-00105 支付 10，卖方 9.75，协议 0.25。Right holder 变为 Market Buyer，Creator 仍是 OC Owner。原两位成员仍属 OC Owner。买家在 My Souls 的 **Acquired Soul Collection Rights** 找系列，Owned 无这两个 Soul。详情无 Add member，直接打开 /so/create/member/COLL-00102 也无提交。[报价](screens/1440-12-right-quote.png) · [权限门禁](screens/1440-14-add-denied.png)

切回 OC Owner，从同系列点 **Add member → Basic Info → Living Content → Ready to Mint**。Relaykeeper 独立命名、裁切原素材库封面，写自己的角色与记忆。**Review fees & continue** 两阶段 0.04 + 0.06。REQ-00106 的 **View member Soul** 打开 **SOUL-00107**，**View Collection** 回到 **3/3**。容量用尽后无 Add，Creator 直达也无 Continue。H5 把错钱包和已满放在同一条提示里。已有补员回执时，用 **Start another Soul** 开下一位草稿。带衣柜分支在 Living Content 选 layers，用真实同尺寸基底和叠层配置槽。审核显示永久能力和合成预览，发行后从同一 Soul 打开 Wardrobe。[补员回执](screens/1440-18-add-receipt.png) · [390 满员](screens/390-24-full-collection.png) · [带衣柜审核](screens/E07-layered-issue-review.png) · [发行后直接用同一衣柜](screens/E21-layered-at-issue-use.png)

- **Q02.12 容量争用。** 容量 2，Starfarer 已发，Wayfinder 已签未知。系列仍显示 Add member。原作者另外发 SOUL-00105 后变为 2/2，回原批查询显示 **This Collection is already full**。原批既不能完成，Stop retrying 也被拒。D01 在剩余席位已被原批需要时给出 **Resume original batch**。[实际阻断](screens/E06-original-batch-blocked.png) · [D01](prototype/index.html#Q02.12/4)
- **Q03.06 随发挂牌绕过底价。** 系列 floor 4，在封面成员审核勾 **List this Soul at launch** 填 1，确认后确实以 1 挂牌。独立 Sell 会在报价处校验最低价。D02 提示修价或取消随发挂牌后重审。确认阶段也需要按当前系列规则校验。[现状](screens/E05-add-launch-below-floor.png) · [D02](prototype/index.html#Q03.06/3)

## Q04 · 当前持有人在同一个 Soul 使用

OC Owner 从 **My Souls → Owned → Sell** 审核 Starfarer 12，以 NFT Holder 批准 REQ-00109。NFT Holder 的 Owned 仅出现 SOUL-00103，卡外仅 **Manage** 和 **Sell**。Manage 打开同一 Soul，**Collection member** 回原系列。该钱包无 Add 或对应 Right 收益入口。Market Buyer 从系列点 **View royalty activity**，看到 0.60 demo USDC 的集合版税，来源行同时显示 SOUL-00103 和 COLL-00102。成交价内分账为成员创作者 0.60、Right 持有人 0.60、协议 0.30、卖方 10.50。提款交角色 14。[Owned](screens/1440-21-member-owned.png) · [同 ID Manage](screens/1440-22-member-manage.png) · [版税来源](screens/1440-23-royalty.png)

在独立的成员转手账本，当前 NFT Holder 从 **Manage → Set up wardrobe** 上传 800×800 原图及独立 Signal PNG，配置固定底层和可换槽。审核显示同一 Soul ID、保留封面、永久开启。批准 0.04 存储和 0.06 启用。**Open Wardrobe** 后把初始款换为 Teal Signal，确认 0.02 的装备变更并刷新读回。**Owned → Sell** 显示卸装范围。取消保留当前装备，确认挂牌按审核卸装，**View Wardrobe** 只读。**Manage listing → Delist** 恢复可编辑，之前的卸装结果仍在。再次挂牌后由 Market Buyer 买入，读回同 ID、封面、绑定 V1 和永久能力。原 NFT Holder 再开旧衣柜直链会遇持有人门禁。独立 Item、付费 Pass、旧授权的持有人和生命周期由对应角色另验。[永久审核](screens/E08-permanent-review.png) · [当前装备](screens/E09-current-equipment.png) · [挂牌只读](screens/E11-listed-readonly.png) · [买方读回](screens/E12-new-holder-wardrobe.png) · [前持有人](screens/E13-former-holder-denied.png)

第一轮实跑读回已发成员链接，补员回执也已去掉不适用的 0 of 0。两项需集成问题是容量争用和随发挂牌底价。满员门禁理由和成员卡持有人是另外两处可核对的画面差异。[后续独立验收](handoff.md)

2026-11-17 接续到原成员实际用装备、历史撤销退出、V2 后继续用 V1 Pack 和转手后的买卖双方读回。已补 Q04.06–08 的逐屏原型，以及 7ec8ccf 定向诊断。[接续记录](continuation-2026-11-17.md)
