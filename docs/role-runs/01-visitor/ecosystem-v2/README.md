# 01 · 访客、钱包连接与资产发现

2026-11-17 在原访客工作树完成一审补证。市场搜索和筛选在连接后保留，空持仓与市场空结果可区分，钱包切换后只显示对应钱包的持仓和权限。新测购买恢复从同一笔请求走到了同一 Soul 接管。通用入口仍默认连接 Maker Creator，隔离补丁已通过本地构建与浏览器回归，待集成合入。错网、异步索引及公开钱包档案接入仍待验证。

[可点原型](prototype.html) · [验收清单与覆盖矩阵](coverage.md) · [后续责任与验收条件](handoff.md)


新版付费 Pack 的访客门禁、创建和接收接续见 [Pack 购买前置](pack-entry/README.md)。

## 构建与环境

| 项目 | 实测值 |
| --- | --- |
| 发布制品 | `05c0cea16454531ff5a633e914e33830e9aaf287`，发布记录 `cc5cf99f71f1ae359f617a3e1f972f538744a93d`，`site-coordination/outputs/h5-18-owned-trade-05c0cea/soulidity-h5-05c0cea.tar.gz` |
| 归档 SHA-256 | `b88458f09be2d331278cecaecd66d6a3b997cb26259f5569c9baf8d2ecdc1856` |
| 实际 HTTP | 独立解包，Python 静态服务 `127.0.0.1:8891`。app、theme、目录 HTML、catalog、manifest 响应 200，指纹与冻结清单一致 |
| 浏览器 | Chrome 157.0.8103.79。桌面 1440 × 960，手机 390 × 844 和 320 × 720，使用相互独立的空白上下文 |
| 运行范围 | 本机 H5 模拟钱包和本地账本。证据日期 2026-11-17，新生态集成制品待冻结 |

[实际浏览器结果、各资源及截图指纹](evidence/evidence.json)

## 新跑路径

| 场景与目标 | 逐屏操作、结果与异常恢复 | 实拍 |
| --- | --- | --- |
| E01.01 · 从公开市场开始 | 空白浏览器直达 Market，无 `?journey=` 参数。首开及刷新均显示 Maker Creator，浏览器账本键仍不存在。历史失败见 [上轮截图](../round-2-05c0cea-screens/01-cold-open.jpg)。手动 Disconnect 可进入公开浏览，隔离补丁结果见下。 | [入口对照](prototype.html#entry) |
| E02.02 · 找回市场结果 | 匿名 Market 填入无匹配词，显示 **No matching listings**，无账本变化。改为 Wayfinder，打开 **Filters**，从页头连接 **Market Buyer**。留在原 Market，搜索词和筛选区均保留。早先 e272e25 的 I01 在 05c0cea 桌面已通过回归。 | [市场筛选空结果](evidence/01-market-filter-empty.jpg) |
| E02.01 · 发现对应钱包资产 | Market Buyer → 页头 **My Souls** → **Owned** → **Refresh**，读回空持仓。换 OC Owner，出现 `SOUL-DEMO-TINY` 且卡片仅有 Manage / Sell。换 Maker Creator，出现挂牌的 `SOUL-WAYFINDER`，卡片仅有 Manage / Manage listing。Disconnect 立即清空持仓卡片，刷新仍提示连接。 | [买家空持仓](evidence/02-buyer-empty-holdings.jpg) · [卖家挂牌持仓](evidence/03-creator-listed-holding.jpg) |
| E04.01 · 找到实际衣柜的正确钱包 | 匿名或 Market Buyer 打开 `#/so/wardrobe/SOUL-DEMO-TINY`，仅能看到所有者门槛。点 **Switch demo wallet → OC Owner**，不换路由，读取 **Current equipped appearance**，账本持有人与同一 ID 对应。公开 Wayfinder 练习一直可另行访问。 | [衣柜门禁](evidence/04-wardrobe-owner-gate.jpg) · [同一直链读回](evidence/05-wardrobe-owner-readback.jpg) |
| E06.01–03 · 公开来源与版本 | 匿名 Wayfinder → **Collection member**，看到 `COLL-ARCHIVE` 的 Right 和成员区，点成员返回相同 Soul，无 Add member。Animacraft 的 `MAKER-TINY/v1` 显示 Personal use，未连接不能 Start making。V999 明确不可用，**Templates** 可返回。**Social profile** 为交接页，可接 My Souls。 | [Collection](evidence/06-public-collection.jpg) · [Maker V1](evidence/08-public-maker-v1.jpg) · [Social profile](evidence/07-social-profile-handoff.jpg) |
| E04.04 · 取消、拒签、失败 | Market Buyer 从 Market 点 Wayfinder → **Buy Soul**。关闭报价逐字节保留账本。再准备 12.00 demo USDC，产生 `REQ-00101`。依次走 **Cancel review**、**Decline signature**、**Simulate confirmed failure**，每次均从原请求恢复，阶段数、收据、余额和归属保持原值，拒签后刷新可续。 | [拒签](evidence/10-signature-declined.jpg) · [失败](evidence/11-confirmed-failure.jpg) |
| E04.02/04 · 签后未知和原签名恢复 | 对原请求选择 **Sign · result unknown**，得到 `REQ-00101/1/2`，仍零确认。刷新点 **Retry same request**，原引用不变。切到 OC Owner 时原页收回明细。切回 Market Buyer 点 **Query original transaction**，同一引用成为唯一收据。余额 100.00 → 88.00，只记一笔成交，刷新保持。准备阶段的三钱包和断开对照保留在 [旧复验](../round-2.md#总任务集成版补验--05c0cea)。 | [签后未知](evidence/12-result-unknown.jpg) · [原签名到账](evidence/13-recovered-receipt.jpg) |
| E02.04/E04.05 · 买卖双方读回 | 回执 → **My Souls → Manage**，买家进入同一 `SOUL-WAYFINDER`，Owned 只有 Manage / Sell，详情出现 Set up wardrobe。切回 Maker Creator 刷新，失去该动作，打开旧 `/listing` 直链要求当前持有人。永久开启后的真实换装用早先同对象轨迹，完整 C01 交割另走角色 18/09。 | [买家同对象](evidence/14-buyer-same-soul.jpg) · [原卖家旧入口](evidence/15-former-seller-gate.jpg) · [永久衣柜原实跑](../rerun-integrated-2026-11-09.md#七步实走与现有目标对照) |
| U07 · 窄屏钱包入口 | 320 和 390 在断开状态下 **Open menu** 按钮边界都在视口内，实点 **Login** 打开钱包选择。旧 I04 菜单裁切通过本次回归。 | [320 登录](evidence/09-wallet-menu-320.jpg) · [390 登录](evidence/09-wallet-menu-390.jpg) |

## 冷启动补丁

[补丁](cold-start.patch) 基于 05c0cea 的浏览器入口 `src/main.jsx`。新会话、缺失账本回退和 Reset demo 使用同一未连接初始会话。已保存的连接选择继续读回，目录中显式启动角色仍选择该角色的钱包。集成可在对应源码版本执行 `git apply --check`、应用补丁并重新构建。

隔离目录执行 `npm test` 和 `npm run build`，17 项模型测试通过。局部构建实际提供的 app SHA-256 为 `b490b21a584fb93234737cb33284054ec3c8fe18e38579b4544ddd08d7ad1cfd`。三个新的 Chrome 上下文分别打开根入口、Market 和 Wayfinder Wardrobe，首开和刷新都显示 **Connect demo wallet**。Wayfinder 无持有人操作，匿名 Equip Amber 后存储键依旧不存在。显式角色入口仍选 Market Buyer，其刷新和 Reset demo 后的断开态都实测。另复跑上表市场、发现、钱包切换、320/390 登录及请求从失败到一次交割，结果一致。

[未连接试穿实拍](evidence/patch-cold-wardrobe.jpg) · [隔离补丁构建和回归结果](evidence/patch-regression.json)

目标使用原界面的钱包选择、市场、交易和衣柜画面。错网仅有本地目标稿，所需连接/网络及真实持仓索引接口见 [交接](handoff.md)。旧实测与设计图及其来源见 [第三轮旅程](../round-3.md)。
