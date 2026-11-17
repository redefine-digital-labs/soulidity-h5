# 原物件状态与管理线回归处置

2026-11-17。只读核查与发布准备；本单未签名、未解除、未入柜。

## 原 Player 的 Base

发布线通过官方 GraphQL 主网 checkpoint `346298035`（`2026-11-17T18:29:45.106Z`）独立读取以下三个实际对象，原件与版本/digest 见 [读回](original-player-item-preflight-live.json) / [原查询](original-player-item-preflight-query.json)。三者 AddressOwner 均为已确认 A。

| 对象 | 当前状态 |
| --- | --- |
| Base `0x529a7c762afe7d6865a6e33aeaa72a600d37378b9c502536d96654afc298a9a0` | 原 `OwnedBaseItemV8`，part `base` / item `default`。仍为 A 的钱包对象；equip_lock 指向下述 Player，selection_index 0，equip_revision 5。不是 Soul 衣柜子对象。 |
| Player `0x42091adaa7dc8a9b7ebda561f25991547dd529e0a7c5e302083507b87c3b05f6` | 原 `MakerLoadoutV8`，当前 revision **6**；selection 0 的 access_subject 是上述同一 Base。Item 锁中的 equip_revision **5** 与此当前 revision **6** 分开使用，不能混成同一个预期修订。 |
| Azure `0x150866407857133d6fa7392cb9a96003885836e0b89084ecbedde3f64fc3d9c2` | 原 `OwnedBaseItemV8`，part `gear` / item `azure`；equip_lock 为 null，仍为 A 的钱包对象，未证明已入柜。 |

它们均使用所选原 Runtime `0x3c2d…83710` 的旧类型，root `0x44bc…33608`、definitions 和 PackRegistry 与已选 P1 谱系相符。

Base 的对应入柜路径先准备原 Player 的准确解除入口、对象引用、费用和未签名报文，经持有人确认后执行。未知结果查原摘要；成功后从链上读回同一 Base 无锁、原 Player 同槽位已更新，再用新鲜对象引用准备衣柜入库。入库后核真实 child owner、库存成员和同一 ID。解锁与入柜分别留 effects、费用和回执，不能以测试夹具的入柜状态代替原实例。Azure 的无锁状态也不等于授权或已入柜。

## 管理线完整回归

管理线冻结提交 `a4e7b45957d2bc441ee41f33ec58830c81cc3aea`，30 文件 patch SHA `af41f960b6312ca614faf084227eef6c8e526c8fbd4f484089153c7ed07bc57e`。完整 Web 490 文件中 487 通过/3 失败，共 11811 项通过/3 失败；相关 80 文件 2184 项全过，Web/SDK 类型检查及 Vite 构建通过。日志指纹和原基线复现来源见 [最新管理交接副本](management-a4e7b45-handoff.json)。

| 失败用例 | 独立阅读发现 | 放行前处置 |
| --- | --- | --- |
| `collection-create-ui.test.ts` / single-soul success listing outcome | 源码守卫期望 `ctx.publishResult.listingStatus` 和旧成功页文案；当前成功页先取恢复后的 `result`，仍有 `result.listingStatus === 'listed'`，同一 Soul 的详情/My Souls 链接和 listing ID/price 展开记录。原基线复现同一失败。 | 最终官网核创建/恢复结果中的同一 Soul、挂牌信息和链接；按当前确认页语义修订过时断言或引用已有行为回归，不能只据旧源字符串宣告产品故障或已通过。 |
| `private-bookmark-pages.test.tsx` / owned-listed actions | 期望旧文案 `Listed on Sui` 与 `Delist`；当前为 `Listed` / `Manage listing`，管理链接同一 Soul 的 `#soul-listing`。原基线亦如此；后续旧 `Delist` 断言也需处置。 | 最终候选按实际卡片行为验证 Owned/Listings、同一 ID、Manage 与挂牌管理去向及统计，保留权限/不可用状态。 |
| `success-effect-loop-regressions.test.ts` / create provider rerenders | 期望旧依赖串含 `showToast`；当前效果依赖已无该变量，仍有 `completedDigestRef` 同 digest 提前返回的去重守卫。原基线复现同一失败。 | 核真实成功/恢复与 provider 重渲染不会重复记录成功、跳转或引起新请求；按现有有效行为验证处置旧源码断言。 |

三项涉及本轮首条旅程，已交唯一官网工程作最终候选处置与回归。当前不记录为全 Web 通过；基线复现只说明不是管理 patch 新引入，不能代替最终候选验收。原基线第二份日志还包含旧 desktop `@mysten/seal` 缺包的 suite 错误，须与上述第三条断言分开登记；管理候选已说明其配套依赖设置，不将环境缺包虚报为新产品逻辑失败。
