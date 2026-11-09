# 09 · 二手 Soul 买家 · 汇总候选整链复跑

2026-11-09 · 冻结候选 `e272e25c77d5982c87e3b03c18e0b6afb172f670` · `codex/role-09-resale`

**主链通过，0 阻断。** 1440px 和 390px 都从角色入口重走到 Market Buyer 实际装备并保存搭配。同一 Starfarer 以 **13.75 demo USDC** 成交，旧 **10.00** 报价未扣款，永久衣柜和原封面随 Soul。卖家保留 Pack pass、独立装备和自己的回执。候选已支持在旧价失败后直接归档并重开报价，但识别到旧价时仍让买家先点一次无效的批准。目录主起点与第一步需要的钱包也有差异。

## 候选与复现方式

- [角色入口（原端口）](http://127.0.0.1:8759/journeys/index.html#09-resale) 初查为 HTTP 200，两个指定指纹匹配。复跑期间该端口的入口 HTML 变为 `4ac01a86cf7a8f0c070330648b143e97ad948037fd777b2b447598caf8d0ca08`，正式证据统一在独立端口 **8799** 重跑采集。
- 从协调工作树的 `outputs/h5-18-candidate/soulidity-h5-preview.tar.gz` 解包到临时目录。归档 SHA-256 为 `d26eaf114500c55c7710cd5a1de05becfbcb96d468a1e12589af8c1cb2a08bf3`。用 Python 静态 HTTP 服务绑定 `127.0.0.1:8799`，打开 [冻结副本的角色入口](http://127.0.0.1:8799/journeys/index.html#09-resale)。入口和应用均返回 HTTP 200。
- HTTP 读回 `/app.js` SHA-256 `5bbd450ddd3c977b6ca2c5f067bf6ee0f89761112d4d7368f0c985441151b687`，`/journeys/index.html` SHA-256 `2d5c76e952445f9014d5066ed06f11e0513243f8f2f78d88c6a7820ae16683fb`。目录与样式也匹配归档冻结清单。
- Chrome 156.0.8078.80，两套全新的 Playwright 上下文分别跑 **1440×960** 与 **390×844**。在 390px 会话切换到 **320×700** 检查挂牌、购价、恢复和收益。实际签名与支付为本地演示，使用只读本地账本复核扣款、回执、所有权和版本。报价并发用同源第二标签页，不预填账本。
- 原参照相对于 `output/user-guide-confirmed-ui`。目标图、来源分类和上一轮测试见 [round-3.md](round-3.md)。以下截图均为本轮候选实跑。

## 从入口到买家使用

| 角色与路线 | 操作与实测结果 | 目标图、原件与截图 |
| --- | --- | --- |
| 目录 · `/journeys/index.html#09-resale` | 两种宽度各从角色入口点 **打开 H5 起点**，进入 `#/so/pack/PACK-ARCHIVE`，已连接 **Market Buyer**。再点第一步的 **打开此步的 H5 入口**，新页仍为 Market Buyer。手动切成 **OC Owner** 后才开始卖家准备。桌面能用步骤侧栏，390px 能用「下一步」走完六步。 | 对照 P01、P02。第一步显示 OC Owner 的目标结果，入口缺钱包切换引导。 [1440 目录](rerun-integrated-screens/d-00-entry.jpg) · [390 目录](rerun-integrated-screens/m-00-entry.jpg) · [390 打开第一步实际钱包](rerun-integrated-screens/m-49-step1-wallet.jpg) |
| OC Owner · Pack 和衣柜 | 点 **Review Pack purchase**，付 4.00 买 `PACK-ARCHIVE`，收到 `PASS-00102`（`REQ-00101`），Pack 和 Maker 均定位 V1。先附加定义，原 Gear 保留，选 Pack 样式后才替换。另购 `ITEM-BODY-B` 并装备 Body，保存 `Seller Expedition`（`REQ-00107`），衣柜读回 Body、Gear、Attached、修订 4。 | P01、P02。J35 `screens/so30-wardrobe.png` 与 J38 `screens/so34-loadout-view.png` 的当前外观和搭配语义保留。 [1440 Pack 回执](rerun-integrated-screens/d-02-pack-receipt.jpg) · [1440 卖家装备](rerun-integrated-screens/d-04-seller-equipped.jpg) · [390 Pack 附加和搭配](rerun-integrated-screens/m-05-seller-attached-and-saved.jpg) |
| OC Owner · Starfarer 详情与挂牌 | 对 `SOUL-DEMO-TINY` 报 10.00，审核列出 `ITEM-BODY-B` 和 `PACK-ARCHIVE`。取消 `REQ-00109` 保留原装备；恢复同请求并批准才卸下两槽。挂牌的衣柜写操作禁用，卖家当期仍有附加和搭配。**Delist** 保留所有者且不会自动穿回装备，再以 10.00 上架。 | P03。J44/J45 `screens/so52-native-sell.png`、`screens/so53-native-authorize.png` 的范围和卸装边界保留，分段和窄屏布局仍有差异。 [1440 挂牌](rerun-integrated-screens/d-06-listing-review.jpg) · [390 取消](rerun-integrated-screens/m-07-listing-cancelled.jpg) · [320 挂牌](rerun-integrated-screens/s-40-listing-320.jpg) |
| Market Buyer ↔ OC Owner · 两标签改价 | 买家从市场打开同一 Starfarer，准备 10.00 请求 `REQ-00112`。切另一标签为 OC Owner，买家请求在原标签立即受保护，刷新后仍要求切回准备钱包。卖家 **Change price** 确认 13.75，Soul 仍挂牌并属于 OC Owner。切回买家，原请求显示旧 10.00 与当前 13.75。点击批准被拒，买家余额仍为 100、回执数为 0。随后 **Review updated quote** 归档旧请求并返回同一 Soul，再点 **Buy Soul** 即为新价。 | P03B、P04、P07 左卡。J46 `screens/so49-update-price.png` 与 C25 固定请求核对。 [1440 改价确认](rerun-integrated-screens/d-48-reprice-success.jpg) · [390 钱包隔离](rerun-integrated-screens/m-27-pending-other-wallet.jpg) · [1440 已知旧价仍可批准](rerun-integrated-screens/d-46-stale-before-approve.jpg) · [390 拒绝后](rerun-integrated-screens/m-29-stale-failed.jpg) · [320 重审入口](rerun-integrated-screens/s-38-stale-request-320.jpg) |
| Market Buyer · 13.75 新报价、签名待查 | 核对同一 ID 与 Maker V1，准备新请求 `REQ-00114`。模拟 **Sign · result unknown** 后刷新，**Retry same request** 保持待查，余额 100。点击 **Query original transaction** 完成，刷新仍仅有一笔回执 `REQ-00114/1/1`，余额 86.25。 | P04、P07 右卡。J43 `screens/so42-buy-review.png` 对照总额与按钮层级，C25/C26 对照固定签名回查。 [390 新报价](rerun-integrated-screens/m-09-buyer-quote.jpg) · [320 报价首屏](rerun-integrated-screens/s-31-fresh-quote-320.jpg) · [320 内滚后](rerun-integrated-screens/s-39-fresh-quote-scrolled-320.jpg) · [390 待查与重试](rerun-integrated-screens/m-33-unknown-retry.jpg) |
| Market Buyer · 回执、原封面、永久衣柜 | **Buy Soul · Success → View asset → Wardrobe → Open Wardrobe**。读回相同 `SOUL-DEMO-TINY`、`OC-DEMO-TINY`、`STATE-DEMO-TINY`、Maker V1、同一原封面和五固定层，持有期 1、修订 7。点 **View original export** 显示 `oc-look-a.png`，切到当前外观后 Body、Gear 仍为空。目录交付步的「装备持有人 · 用买家钱包打开衣柜」也带 Market Buyer 到相同衣柜。 | P05 与 J35 原件。原图/空槽能力通过，回执本身仍是简版。 [1440 交付回执](rerun-integrated-screens/d-10-soul-receipt.jpg) · [390 原封面和空槽](rerun-integrated-screens/m-45-original-export.jpg) · [390 目录交接](rerun-integrated-screens/m-52-catalog-handoff.jpg) |
| 两钱包 · My Souls、Pack access、Components、Activity | 买家有 Starfarer、0 Pack、0 Component，衣柜为 **Access required** 和 **No saved loadouts yet.**。卖家 0 Soul，仍有 `PASS-00102`、`ITEM-BODY-B`，Activity 可打开 `REQ-00107` 的两段原回执。切回买家直接打开该回执，只见切换到准备钱包提示。 | P06 与 J38、上轮归属表。钱包凭证、资产、持有期的区别通过。 [390 买家空搭配](rerun-integrated-screens/m-13-buyer-pack-and-library.jpg) · [1440 卖家 Pack](rerun-integrated-screens/d-14-seller-pack-wallet.jpg) · [390 独立 Item](rerun-integrated-screens/m-15-seller-component-wallet.jpg) · [390 卖家原回执](rerun-integrated-screens/m-16-seller-history-receipt.jpg) |
| Market Buyer · 实际装备和保存 | 切回买家，在同一衣柜选 **Archive Courier A** 和 **Phantom Scope B**，点 **Apply loadout**（`REQ-00117`）。刷新立绘与两槽仍在，修订 8。保存 **Buyer First Look**，两段确认（`REQ-00118`），重开后仅见买家自己的搭配。卖家 pass 仍有效，买家 Pack 附加为空。 | P09 与 J35/J38。买到资产后的实际使用通过。 [1440 买家装备](rerun-integrated-screens/d-42-buyer-equipped.jpg) · [390 买家装备](rerun-integrated-screens/m-42-buyer-equipped.jpg) · [390 新搭配](rerun-integrated-screens/m-43-buyer-saved-new-look.jpg) |
| 三钱包 · Collection Right 补验 | 买家用 18.00 买 `COLL-ARCHIVE`，预置 Wayfinder 仍由 Maker Creator 持有。OC Owner 以 12.00 独立购买 Wayfinder。报价和 Right 钱包的 **Available** 增量均为 **0.60**；收益新增来源行，显示 `SOUL-WAYFINDER · COLL-ARCHIVE` 并可回资产。买家不能 Add member，Maker Creator 仍能打开表单。 | P08 与 C24–26 `screens/co30-purchase-full-review.png`、`screens/co28-purchase-recovery.png`。金额、收益溯源与权限通过。 [390 Wayfinder 报价](rerun-integrated-screens/m-20-wayfinder-royalty-quote.jpg) · [320 Right 钱包收益](rerun-integrated-screens/s-41-activity-320.jpg) |

## 仍需收口的画面

| 编号 · 位置 | 复现与影响 | 验收标准 |
| --- | --- | --- |
| **I09-01 · 重要 · 旧报价待签** | 改价后切回 `REQ-00112`，界面已经知道 10.00 过期、当前 13.75，**Approve and continue** 却仍可用。买家必须触发一次失败才出现 **Review updated quote**。无扣款，原 v1.4 的反复恢复死路已解除。 | 发现旧价时直接显示 P07 的旧价/新价与未确认付款，首要操作打开新报价。旧价不可批准，新价仍需新签名。 |
| **I09-02 · 一般 · 角色入口/钱包** | 目录第一步写 OC Owner，但角色主起点和其后点击的该步入口实际仍是 Market Buyer，页面立即可购买 Pack。未核对页头就操作时，会给准备买 Soul 的钱包买 pass。手动切钱包可完成。 | 第一步入口明确要求用 OC Owner 或让用户确认切换。用全新会话点击，打开 Pack 时能确认是卖家，前置步骤与角色主起点的区别清楚。 |
| **I09-03 · 一般 · 目录跳过卖家改价** | 六步目录的第 02 步目标 P03 报 10.00，第 03 步直接展示 P04 的 13.75，动作只说买家打开新报价。卖家何时改价、用哪个钱包，在目录的这两步之间没有入口或说明。P03B 可在角色报告找到。 | 在两步之间接 P03B 或直接列出「OC Owner → Change price → 13.75 → Market Buyer 重新核价」，并从旧价分支回到 P04。 [390 目录买家步骤](rerun-integrated-screens/m-catalog-fresh-quote.jpg) |
| **I09-04 · 一般 · 交付信息分散** | 实际成功首屏只列对象 ID 和 `soul`，金额在折叠阶段里，需进详情和衣柜才能看原封面及空槽。衣柜切到原图后小标题/图注说 Original，但大标题仍是 **Current equipped appearance**。P05 的原封面主图、付款与槽位摘要未合在交付画面。 | 在交付首屏同一区域核对实际支付、同一 Soul、原成图和 Body/Gear 空槽，能直接打开衣柜。切换到原图时标题与图注一致，原封面中画出的装备不表示随售装备。 |
| **I09-05 · 一般 · 窄屏和报价层级** | 320px 的挂牌弹窗底 y658，继续按钮初始顶 y1167，单选的出售范围文字被截断。320px 买价的按钮初始顶 y891，需内滚 292px，之后可点击且无横向溢出。390px 买价按钮在首屏，但总额与分账同权，主按钮没有金额。 | 对照 J44/J45 风险清单和 J43、P04 的总额层级。范围可换行，窄屏能定位下一步，总额及授权动作在视觉上突出。 |
| **I09-06 · 一般 · 待查与键盘** | 待查仍可点 **Retry same request**，不改变状态也无反馈；实际须查询原引用。Esc 现已能回到 **Buy Soul**，但点准备购买后新请求页焦点落到 BODY。 | 待查把 **Query original transaction** 设为明确动作，恢复后只结算一次。新请求页将焦点带到审核标题或摘要，键盘操作可以继续。 |

本轮通过了跨钱包保护、旧报价拒绝、原签名查询只结算一次、P05 的资产交付边界、P06 钱包资产隔离、P08 收益来源与创建者权限，以及 P09 的实际使用。阻断项为 0。320px 是重点画面检查，完整交易链在 1440px 和 390px 各实跑一次。
