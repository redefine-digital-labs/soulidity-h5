# 03｜新全站冻结专项复跑

2026-11-17（莫斯科时间）。集成提交 `7ff640852ada1efd62ec36f37b5b1da9411e75ae`，冻结交付 `727ee8b`。以原归档重新解包至独立目录，回环 `127.0.0.1:8968`。校验同一归档 SHA-256、七项 HTTP 指纹和 C03 历史夹具的 SHA-256。各主线使用新的 Chrome 浏览器上下文，C03 恢复集成提供的准确历史账本。 [冻结核对](evidence/freeze-7ff6408.json) · [业务回读](evidence/freeze-7ff6408-priority.json) · [Maker 双视口](evidence/freeze-7ff6408-maker.json)

| 验收 | 实际可用结果 | 截图 |
| --- | --- | --- |
| **J03 / R06 · Maker → Player → Soul** | 从角色目录选公开 V2，OC Owner 购权并 Complete。另用 Maker Creator 创建 `MAKER-00101` 后先开 V1 会话，V2 `REQ-00106` 仍直达 /v2。OC Owner 的 `SOUL-00105` 来源仍到 /v1，第二槽 Amber offset 修订 1→2 并刷新。V2 新 Soul `SOUL-00109` 仅一个 Signal 槽。 | [公开 V2 到成品](screens/7ff6408/03-maker-oc-owner-v2-complete-390.jpg) · [V2 收据](screens/7ff6408/390-receipt-v2.jpg) · [旧 V1 刷新](screens/7ff6408/390-old-slot-reload.jpg) |
| **C02 · 两版同名组件** | 同一 Maker 下，V1 Soul 仅列 `PACK-00113`，附加并实穿后刷新。V2 Item `ITEM-00127` 版本不符，改装 V1 `ITEM-00119` 落 revision 5。V2 Soul 反向仅列 `PACK-00121`，V1 Item 版本不符，装 V2 Item 刷新至 revision 3。两个实例都由 OC Owner 持有，各自 Soul 读回独立。 | [V1 Pack](screens/7ff6408/1440-c02-pack-equipped.jpg) · [V2 Item 被挡](screens/7ff6408/1440-c02-item-version.jpg) · [V1 实例](screens/7ff6408/1440-c02-item-reload.jpg) · [V2 实例](screens/7ff6408/1440-c02-v2-after-reload.jpg) |
| **J02 / R03 · 自上传后永久衣柜** | OC Owner 创建 `SOUL-00102`，在 Owned 的 Manage 中开永久衣柜，私有来源 `MAKER-00104`；实际把 Amber 换入并刷新同一 Soul。 | [自上传成品](screens/7ff6408/02-uploader-outcome.jpg) |
| **J04 · 发给另一钱包并实装** | Market Buyer 发布 `PRODUCT-00102`，发行 `ITEM-00104` 给 OC Owner。收件钱包从持仓进入同一 `SOUL-DEMO-TINY` 的 Gear，实际装备，Product 管控仍在作者。 | [实际装备](screens/7ff6408/05-item-author-equipped.jpg) |
| **C01 / R04 · 付费 Pack 后实际卖 Soul** | OC Owner 购买 `PACK-ARCHIVE` 取得 `PASS-00102`，在 `SOUL-DEMO-TINY` 附加、实装。挂牌 `REQ-00109`，成交 `REQ-00110` 后原 Pass 和拆出的 Item 归卖家，买家在同一 Soul 和 V1 衣柜内换装刷新。卖家模拟提取 13.37。 | [卖前已装](screens/7ff6408/C01-pack-applied-seller.jpg) · [买家继续换装](screens/7ff6408/C01-buyer-reopened-and-equipped.jpg) |
| **C03 / R07 · 撤销后的已装、卸下、再装** | 重放从 `05c0cea` 产生的历史夹具。`PRODUCT-00102`、`ITEM-00105` 与旧 Soul 已装保留，卸下成功，再装和原控制者再发行被拦。成交 `REQ-00113` 后到买方同版新 Soul `SOUL-00111`，仍以撤销为由阻止新装。 | [已装](screens/7ff6408/C03-old-equipment-preserved.jpg) · [卸下及拦重装](screens/7ff6408/C03-removed-and-reinstall-blocked.jpg) · [再发行拦截](screens/7ff6408/C03-revoked-issuance-blocked.jpg) · [新持有人](screens/7ff6408/C03-compatible-new-holder-still-blocked.jpg) |

两个缺口在新冻结上仍可复现。Manage 的 **Open in Player** 进入未固定版本的地址，恢复 V1 会话。选择默认 **Amber overlay** 后，账本正确保存第二槽的 Amber Item，Style key 隐式，刷新却把默认和 **Amber offset** 都标 **Equipped**。非默认款的读回始终只有一张卡标 **Equipped**。 [通用入口落点](screens/7ff6408/1440-manage-unpinned.jpg) · [双标签](screens/7ff6408/390-double-equipped-label.jpg) · [双标签读回](evidence/freeze-7ff6408-default-style.json)

这是角色 03 对全站归档的独立解包复跑，给验收任务核对 A02/A03/A04。全站 53 行及最终关口由独立验收汇总。ZIP 的冷重开由原版桥接实测，归档、控制权交割与真实金库待目标 Runtime 双钱包验收。 [接续条件](handoff.md)
