# 09 买方清晰度交接

基线 `0d5e420d8bfe4ea8b9a0705c27c4e17405c82a69`。独立分支 `codex/role-09-buyer-clarity` 和工作树 `09-buyer-clarity`。

| 提交 | 范围 | 集成方式 |
| --- | --- | --- |
| `269b253` | 形象、清单组件、历史展示快照、trade 调用、专用 CSS、模型回归 | 共用展示入口保留 `WardrobeDeliveryDetails({ delivery, presentation, historical })`。单独传 delivery 继续兼容旧请求，展示名来自原快照。 |
| `ea0fdba` | RequestPage 的买方审核／成功页和下一步 | 给负责 src/main.jsx 的集成任务参考。自行合并接口即可，无须替换整文件。 |
| `8853302`、`803d143`、`ad8a84c` | H5 构建、原实跑脚本中的可选断言、新的买方检查模块 | 用 `BUYER_CLARITY_MODE=after` 验审核、隐藏对象字段、同一历史图片与清单；正常脚本不加变量可按原流程跑。 |

`4805bc1` 是本角色完整构建冻结提交，`qa/freeze-buyer-clarity.py` 会将生成的目录随 dist 一起打包。21 项模型检查和两次从角色目录进入的 09、18、C03 浏览器复跑已通过，第二次使用同一归档另行解包和 390 宽度。完整记录与前后图见 [角色报告](README.md)。首轮/第二次均为本角色执行，统一全站的独立 A02/A03 请由验收任务另签收。

可点击的本地 H5 为 [Market](http://127.0.0.1:19012/#/so/market) 和 [角色目录](http://127.0.0.1:19012/journeys/index.html#09-resale)。原型即当前可运行 H5，图中动作由真实演示状态驱动。

## 数据与组件

`makeRequest` 对新准备的 Soul 挂牌、改价和购买，从当时状态填充 `payload.assetSnapshot`。字段为 name、cover、id、ocId、makerId、makerVersion、appearance、worn、items、packs、returnedItems。appearance 包含已冻结的 look、选中 PNG/source、尺寸和变换参数，复用现有 Composition 绘制。新成交保存 `results.assetSnapshot` 和已有的 `results.wardrobeDelivery`。查看旧回执时从该请求读取，避免使用实时持仓重算历史名称、图片和穿戴。

共用 `WardrobeDeliveryDetails` 仍位于 src/trade.jsx，内部复用 src/soul-sale-summary.jsx 的 DeliveryInventory。delivery 是原交付对象，presentation 可传 assetSnapshot，historical 可标回执。通过 `presentation` 可得到图片、人名、排除项和折叠技术详情，默认兼容旧记录。源记录没有图或渲染快照时，只展示历史现有字段。

买方主摘要可直接使用 `SoulSaleSummary({ presentation, name, price, split, seller, delivery, historical })`。审核期 presentation 取 p.assetSnapshot，成功页优先 r.results.assetSnapshot，price 和 split 取原请求。Asset ID、Pass ID、revision 和精确选择放 Object details，原请求与回执放 Transaction details，价款分配放 Price breakdown。

当下版本在“Stays with the seller”里仅列已完成从该 Soul 取回、当前仍在卖方钱包的实例。任意钱包库存不会被混列为已取回项。卖家与买家实际交付仍由原 wardrobeDelivery 校验。

## 接续

整合 18 的卖方确认主体时，共用该组件和 assetSnapshot。不要把当前新名称补到旧交易。已有正式前端、合约、托管和真钱包验收资料继续按原入口和顺序处理。本目录是 H5 演示复验，统一候选全站两轮和访问 URL 由集成及验收任务提供。
