# 18 · Soul 卖家 · 冻结候选独立复验

2026-11-09 · 候选 `e272e25c77d5982c87e3b03c18e0b6afb172f670` · 角色分支 `codex/role-18-soul-seller`

从卖家的 Starfarer 管理页实跑到成交入账和提现。主线可完成。待售汇总、挂牌前的 Pack 与搭配去向说明，以及旧报价恢复入口仍有缺口，见逐屏对照。

[复验使用的冻结入口](http://127.0.0.1:8818/journeys/index.html#18-soul-seller) · [本角色原报告与 P01–P08 目标图](journey.md)

## 构建与测试边界

| HTTP 资源 | 状态 | SHA-256 |
| --- | --- | --- |
| `/journeys/index.html` | 200 | `2d5c76e952445f9014d5066ed06f11e0513243f8f2f78d88c6a7820ae16683fb` |
| `/app.js` | 200 | `5bbd450ddd3c977b6ca2c5f067bf6ee0f89761112d4d7368f0c985441151b687` |

初查 8759 的首页、角色入口和应用均返回 200，入口与应用指纹匹配。实跑期间 8759 的入口 HTML 更新为 `4ac01a86…d0ca08`。最终结果来自原冻结归档 `soulidity-h5-preview.tar.gz` 在独立端口 8818 的完整重跑。归档 SHA-256 为 `d26eaf114500c55c7710cd5a1de05becfbcb96d468a1e12589af8c1cb2a08bf3`。8818 的入口、应用及角色目录均返回 200，角色目录指纹也匹配冻结清单 `a2b53b5c…9a9e`。Chrome 156.0.8078.80 通过 Playwright 从两个各自全新的隔离账本进入，分别跑 1440 × 1050 桌面和 390 × 844 手机。手机在挂牌弹窗与钱包审核临时切到 320 × 700，再回到 390 完成余下动作。每次从目录点 **打开 H5 起点**，由入口选中 OC Owner；资产、请求、钱包切换和提现通过 H5 控件操作，账本用于读回验证。复验图来自该候选，原件对照为确认手册中的 `so40-sell-price`、`so41-sell-authorize`、`so49-update-price`、`so50-delist`、`so47-my-activity` 和 `so52-native-sell`。金额单位均为 demo USDC。

## 逐屏复验

| 目标与原件对照 | 候选操作及实测结果 |
| --- | --- |
| **P01 · 卖家管理** | 目录的 **打开 H5 起点** 在新标签打开 `SOUL-DEMO-TINY`，钱包已是 OC Owner。点 **My Souls → Manage** 回同一资产，核对持有人、原图、`OC-DEMO-TINY`、`STATE-DEMO-TINY`、绑定 `MAKER-TINY · V1`。衣柜购买并附加 Archive Expedition Pack 后给 Gear 换上其 Style，再买入并装备 Body 的 `ITEM-BODY-B`，保存私有搭配 `Seller Expedition`。装备修订 4、持有期 0、卖家余额 92.40；Pack pass `PASS-00102` 在钱包，定义在当前衣柜，Player Complete 用量为空。管理页要进衣柜才能核对占用与搭配。 [候选管理页](rerun-integrated-screens/10-management-overview-1440.png) · [候选衣柜](rerun-integrated-screens/02-prepared-wardrobe-1440.png) |
| **P02 · 挂牌范围** · so40、so52 | **List Soul** 以 10.00 报价，候选表单显示对象、V1、装备修订 4，卸装清单为 `body · ITEM-BODY-B, gear · PACK-ARCHIVE`。它说明原图、版本和永久衣柜随 Soul，独立 Item 和已付费 pass 归卖家。320px 的弹窗内容区宽 290px，横向滚动宽也是 290px。纵向滚动可点 **Continue to wallet review**。 [候选挂牌审核](rerun-integrated-screens/03-listing-review-1440.png) · [320px 操作区](rerun-integrated-screens/04-listing-actions-320.png) |
| **P03 · 取消并确认同一请求** · so41 | 钱包审核显示对象 ID、修订 4、两槽卸装和费用 0.02。先点 **Cancel review**，`REQ-00109` 为 0 确认，回衣柜两槽仍穿戴，Pack 附加、搭配和余额 92.40 均保留。回详情 **Resume market request → Resume original request → Approve and continue**，确认同一请求。挂牌 10.00，修订 5，Body 和 Gear 为空，衣柜装备按钮禁用。 |
| **P04 · 撤单和重挂** · so50 | 卖家点 **Delist → Continue to wallet review → Approve and continue**，`REQ-00110` 成功。**View asset** 回到同一 Soul 后挂牌价消失，卖家持有期仍为 0。衣柜修订仍是 5，两槽仍空，Pack 附加和搭配留在当期。选 Arctic Vanguard B 后 **Equip selected** 可用。取消试穿，再按 10.00 确认挂牌 `REQ-00111`，装备修订变为 6。 [390px 撤单后可装备](rerun-integrated-screens/05-delisted-can-equip-390.png) |
| **P05 · 改价并交接** · so49 | 先切 Market Buyer 为同一 Soul 准备 10.00 的 `REQ-00112`，停在审核。切回 OC Owner 查看此请求会收到钱包隔离提示。卖家回详情点 **Change price**，填 12.00 并确认 `REQ-00113`。挂牌修订 3 → 4，装备修订仍为 6。原件 so49 在弹窗分列当前价和新价，候选以当前价预填输入，改写后的表单显示新价。目录的买家交接链接到 09 的 **买家核对当前报价**，点该步 H5 入口打开同一 Soul，保留当前 OC Owner 钱包。按交接提示手动切 Market Buyer，再点 **Resume market request** 回旧请求。买家看不到卖家挂牌、改价和撤单按钮。 [390px 交接页](rerun-integrated-screens/01-handoff-390.png) |
| **P06 · 旧报价失效** | 候选在签名前已显示 **This request has no confirmed payment. Current price: 12.00 demo USDC.**，旧请求仍处于审核中。点 **Approve and continue** 后显示 **Confirmed failure**，0 个确认阶段、无回执。买家余额保持 100.00、卖家收益 0.00、Soul 仍归 OC Owner。点 **Review updated quote** 归档旧请求并回到同一 Soul，再点 **Buy Soul** 打开 12.00 新报价。 [签名前已识别失效](rerun-integrated-screens/09-stale-warning-before-approval-1440.png) · [失败后的恢复入口](rerun-integrated-screens/06-stale-request-1440.png) |
| **P07 · 买家签收** | 新报价显示买家付 12.00、卖家所得 10.86。确认新请求 `REQ-00114` 后买家余额 88.00。目录的交付交接进入 09 的收据步骤，H5 入口打开买家的 **Saved requests**，可以进同一收据。**View asset → Wardrobe** 读到 Market Buyer、原封面、同一 Soul／OC／State、V1 和永久衣柜，持有期 1、修订 7。两槽为空，原固定层可见。私有库解锁后为空，原 Pack 显示 **Access required**。 |
| **P08 · 卖家结算** · so47 | 切回 OC Owner，**My Souls** 显示 0 个 Soul。**Pack access** 仍显示 `PASS-00102`；**Components** 的 `ITEM-BODY-B` 仍归 OC Owner、无装备占用且可单独挂牌。买家打开卖家的 `REQ-00107` 会被拦截，切回卖家可查原保存回执。**Activity → Sale proceeds and royalty sources** 对同一 Soul 分列 10.86 销售所得和 0.60 创作者版税，两者共 11.46 可提取。另有 0.24 给 Maker、0.30 给协议，Collection 分成为 0。**Withdraw earnings → Approve and continue** 完成 `REQ-00115`，刷新后 Available 0.00、Previously withdrawn 11.46、余额从 92.32 变为 103.78。两条收入均标 **Withdrawn**，可点回同一提现回执。 [提现前收益](rerun-integrated-screens/07-seller-earnings-1440.png) · [390px 提现读回](rerun-integrated-screens/08-withdrawal-390.png) |

## 画面对照与验收

- **P01 · 待售准备信息分散。** 完成两槽装备、附加 Pack 和保存搭配后，从衣柜点 **Soul details → Overview**。候选管理页可开衣柜与挂牌，V1 在详情，但目标图中的 **Sale readiness** 区块缺失。现有路径能核对数据。验收时应在挂牌入口附近同时读到绑定 V1、装备修订及两槽占用、Pack pass 与当期附加，以及私有搭配数量。 [候选管理页](rerun-integrated-screens/10-management-overview-1440.png)
- **P02 / P04 · 交易前的生命周期说明不足。** 带已附加 Pack 和已保存搭配的 Soul 点 **List Soul**，候选列出卸装和钱包留存，却只在其他页面提供附加定义和搭配的线索。撤单弹窗的 **Equipment previously removed stays in inventory** 也将 Pack 样式与独立 Item 混在一起。验收以同一例子核对：取消保留穿戴；挂牌卸下两槽；撤单解除锁定但槽仍空；当期 Pack 定义和私有搭配在成交才清理；独立 Item 和 Pack pass 继续归卖家。说明应在确认挂牌或撤单前可读。 [挂牌画面](rerun-integrated-screens/03-listing-review-1440.png)
- **P06 · 已知旧价失效后仍要尝试确认。** 按 P05 保留 10.00 请求并改价到 12.00，切回买家继续旧请求。候选在付款前就能检测价格变化，但 **Approve and continue** 仍可点，**Review updated quote** 要在一次已知会失败的确认之后才出现。验收应在首次检测到已失效且尚未付款时即可走最新报价的入口，旧请求零扣款，新价需要买家另行确认。签后结果未知的原请求应保留查询路径。 [签名前](rerun-integrated-screens/09-stale-warning-before-approval-1440.png) · [失败后](rerun-integrated-screens/06-stale-request-1440.png)
- **P08 · 收益明细已实现，留存资产分标签查看。** P08 目标图把成交、留存资产和历史放在一起。候选 Activity 已可核对两笔收入及提现，Pack 和 Item 分别在原钱包标签，旧搭配请求在 Activity。验收可按上述独立路径逐项读回，并从卖家自己的收益行打开资产及提现回执。 [当前收益明细](rerun-integrated-screens/07-seller-earnings-1440.png)

主线及钱包权限、资产交付和结算通过。两档主视口走完整路径。320px 检查覆盖挂牌弹窗和钱包审核。以上目标差异均有现版操作路径。本轮结果限于 H5 演示账本。
