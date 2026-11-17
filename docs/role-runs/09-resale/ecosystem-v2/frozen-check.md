# 09 · 7ff6408 冻结归档专项复验

2026-11-17。归档 `a3da3f8687fd4df6978df1bedf869e307644f21635953165efcde01891457181` 从集成交付解出到 09 的临时副本，回环端口 18863。HTTP 的 app、theme、两种入口、两种 catalog 和 manifest 与冻结记录一致。以产品提交 `7ff640852ada1efd62ec36f37b5b1da9411e75ae` 的 `qa/journey-integrated.mjs` 跑指定角色。使用 Chrome 157，逐场景新上下文。历史 C03 单独载入归档对应的旧版本夹具，额外与本角色用旧 05c0cea 实际生成的同类夹具交叉核对。

[冻结指纹及夹具散列](evidence/freeze/freeze.json) · [实跑回执与对象](evidence/freeze/results.json)

| 条目 | 归档复验读回 |
| --- | --- |
| 09 买家恢复 | Market Buyer 原请求 `REQ-00101` 遇 Maker Creator 改价，旧批准入口关闭。复审后以 `REQ-00103` 签名，刷新查回原请求，唯一成功回执交付同一 `SOUL-WAYFINDER`，Owned 查到原件。[确认](evidence/freeze/09-buyer-confirmed.jpg) · [Owned](evidence/freeze/09-buyer-owned.jpg) |
| C01 · 18→09 | OC Owner 付费取得 `PASS-00102`，附加 `PACK-ARCHIVE`（`REQ-00103`）并实穿，同一 Soul 也使用独立 `ITEM-BODY-B`。挂牌 `REQ-00109` 后买方以 `REQ-00110` 得 `SOUL-DEMO-TINY`，进入原 V1 衣柜换装。旧独立 Item、Pass 和历史归卖方，卖方 Activity 读回提取 13.37 demo USDC。[挂牌前实穿](evidence/freeze/C01-pack-applied-seller.jpg) · [买方实穿](evidence/freeze/C01-buyer-reopened-and-equipped.jpg) |
| J02 / J04 | 自上传 `SOUL-00102` 确认永久衣柜并实装读回。另从 Market Buyer 发布 `PRODUCT-00102`，将 `ITEM-00104` 直发给 OC Owner，收件人进入 `SOUL-DEMO-TINY` V1 Gear 实装，Product 控制仍属原作者。[自上传](evidence/freeze/02-uploader-outcome.png) · [同实例实装](evidence/freeze/05-item-author-equipped.jpg) |
| C02 | 发布 V2，OC Owner 精确 V2 许可 `REQ-00102`，取得新 `SOUL-00104`。原 Starfarer 保持 V1，用兼容 V1 Item `ITEM-00110` 实穿，错版 `ITEM-00114` 受限。[旧 Soul 上新穿戴](evidence/freeze/C02-v1-soul-equipped-after-v2.jpg) |
| C03 · 改前与改后 | 以 05c0cea 实际生成的 `PRODUCT-00102 / ITEM-00105 / SOUL-DEMO-TINY` 迁移。改前 `7ec8ccf` 保留 Revoked 和原装，却允许卸下后重新实装，修订 2→3→4。改后 `7ff6408` 保留原装、允许卸下、禁再次穿戴，修订 2→3→3。归档夹具另验旧产品不能新发，转售 `REQ-00113` 后，同 V1 的新买家在 `SOUL-00111` 仍被同一撤销规则挡住。[改前重装](evidence/pre-freeze/legacy-c03-reapplied-390.png) · [同源档改后](evidence/freeze/legacy-c03-detached-own-fixture-390.png) · [禁发行](evidence/freeze/C03-revoked-issuance-blocked.jpg) · [新买家禁装](evidence/freeze/C03-compatible-new-holder-still-blocked.jpg) |

六条专项通过。角色入口在 1440、390、320 验布局，运行器按旅程指定宽度执行操作。现有新冻结包已可供验收统一复跑。独立 A02/A03 的签收仍归验收任务。S09 受赠、M06 服务端待索引与 M15 原生整包继续等待相应环境和对象。[交接条件](handoff.md)
