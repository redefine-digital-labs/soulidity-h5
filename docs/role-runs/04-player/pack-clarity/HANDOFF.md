# Pack 清晰度修复 · 集成交接

从 `0d5e420` 接入本角色分支 `codex/role-04-player-pack-clarity` 的最终代码 `2c5dd2b3c706e89918e1c17b4d94ec9e696c4bb6`。主责是购买前的具体阻因和原 Pack 的连续旅程。 [首轮和前后证据](README.md) · [五个源码文件的统一补丁](implementation.patch) · [单列的 main 续接补丁](main-continuation.patch) · [冻结清单](freeze.json)

| 提交 | 修改范围 | 接入要点 |
| --- | --- | --- |
| `e3d24bb` | `src/equipment.js`、`src/equipment-ui.jsx` | `soulPackIssue` 为原有兼容判断提供具体原因，`soulPackCompatible` 继续作为模型的布尔入口。Pack 页显示当前钱包的全部 Soul，并按来源、版本、衣柜、槽位、挂牌和持有人给下一步。免费与内含策略在操作前说明。 |
| `8147b93` | `src/main.jsx`、`src/soulidity.jsx` | 复用 `6b1eb3a` 及角色 01 的原 Pack 续接思路。Complete 回执与市场取得 Soul 的回执都能回原商品。main 部分已单列补丁，方便合并总任务对请求结果的其他修改。 |
| `0bd8370` | `src/animacraft.jsx` | Studio、Review/Publish、Player 中的用户文案统一为 Pack/Packs。旧请求 kind 和记录 ID 按原值读取。 |
| `d02a5ec`、`f4f9aa2` | `dist/app.js`、两份浏览器脚本 | 主创建旅程、36 项门槛和取得组合，含实际穿戴读回。 |
| `e6e2d58` | `src/main.jsx`、`src/soulidity.jsx`、构建 | 无兼容挂牌时仍可创建。继承已有资格的 Soul 能继续原 Pack，新的购买是否开放按当前商品策略判断。 |
| `2c5dd2b` | `src/equipment-ui.jsx`、构建 | 衣柜未启用时指向原 Pack 的兼容来源。 |

统一补丁已经合并上表的最终源码状态，可在基线执行 `git apply --check` 后应用。集成分支若已改同文件，以本表范围和单列 main 补丁适配，再由集成构建。角色衣柜的 **Replace selected / Choose slot for this Style** 是本候选现有文案，统一动作语义由角色 07 接入，相关浏览器定位器随最终文案更新。

## 原 Pack 与来源返回约定

沿用请求已有的 `returnTo` 保存来源返回路径。创建路径为 `/ac/player/{makerId}/v{version}/{packId}`，完整保留 Maker、发布版本和 Pack。Complete 回执从结果读取刚创建的 `results.soulId`，确认当前持有和适配后生成 `/so/pack/{packId}/{soulId}`。

取得路径为 `/so/market/souls/{packId}` → `/so/soul/{soulId}/{tab}/{packId}`。Soul 详情切 tab 时保留 Pack。买入回执从 `results.assetId` 读取同一只 Soul，验证类型是 Soul、当前持有人和适配来源，再生成同样的 Pack 目标路径。撤单从 `/so/soul/{soulId}/listing/{packId}` 返回时采用相同检查。

Pack 页的目标选择直接更新上述商品路由，所以刷新、切钱包、重开原回执均能恢复目标。两只同钱包 Soul 的资格分别从 `soul.packPasses[packId]` 读取。原 Pass 随 Soul 的交割、旧付款钱包的回执归属和撤销后的历史穿戴继续由现有模型验证。

## 与角色 01 的语义差异

已核对角色 01 的 `5b8631782cb91c6b9b60593332c31dbcbef948d6`。接入时保留该版本的匿名首会话和重置后的未连接状态，显式角色演示入口继续按选定角色进入。保留 WardrobeSetup 的业务说明，以及 Pack 不存在时的 **Browse Packs** 恢复入口。

01 的市场取得链接采用 `/so/soul/{id}/pack/{packId}`，04 采用 `/so/soul/{id}/{tab}/{packId}` 并在切 tab 时携带原 Pack。04 的回执解析兼容两个格式，还能在撤单后回原 Pack。采用 04 作为主路径时，01 的原链接仍有对应的返回语义。

01 对无衣柜的同一 Soul 提供 **Set up wardrobe**。该入口可保留，设置后须按实际绑定的 Maker、版本和槽位重新核对原 Pack。当前上传式 `bindWardrobe` 会创建独立来源，所以完成设置本身不产生原 Pack 的兼容资格。错 Maker 或错版本时继续给精确来源原因和兼容创建入口。

04 额外覆盖了买入已带 Pack 的 Soul 后实际试穿、保存和刷新，购买计数为 0。已继承的有效 Pass 在新购买暂停时仍可继续使用。免费 Pack 和 Maker 内含 Pack 的钱包资格沿既有策略读取，内含资格的 **Get Maker access** 入口和实际费用单独有回执。

## 集成验证

角色首轮已经在 1440、390 和 320 三种宽度跑完从 Market 首次进入的创建与购买。门槛、普通取得和继承取得用显式演示夹具各跑 12 项。候选归档又在独立本地服务和新浏览器中按同一指纹读回。

集成冻结时，更新本角色脚本的统一动作文案，先跑从 Market 创建和单独购买，再跑买入既有 Soul 和继承已有 Pack 两种取得路径。继承分支需要实穿、保存、刷新并查 Pack 购买请求为 0。独立验收针对集成同一归档记录第二轮。正式前端和合约配套继续保留各自的代码版本、部署和真钱包回执。
