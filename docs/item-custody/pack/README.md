# Pack 赠品与 Soul 转售验收

浏览器端在两个全新 Chrome 会话完成。两轮开头和结束均核对完整 H5 的 app.js 指纹 `d5ffba56b3848fd469149c7dd9878082afc4e17ee112074161ca9bec6abc79c3`。每轮使用两个演示钱包。账本读取仅用于确认，作者发布、领取、存入、取回、穿戴与交易全部经过 H5 控件。

| 验收步骤 | 桌面，1440 × 940 | 手机，390 × 844 |
| --- | --- | --- |
| 创建或发现 | 从 Market → Packs 选择原有 Signal Back Pack，指定 TINY Starfarer。 | Maker Creator 在 Pack Studio 选 TINY V1 声明的 Back signal，使用 Expedition Gear C 固定款，另外从自己的 Signal beacon Product 选 Teal signal 作为赠品。发布免费 Pack。 |
| 领取及实装 | OC Owner 支付 5 demo USDC；可重复使用 Amber signal，获得便携青色 Item `ITEM-00103`。穿戴后挂牌，清单中为 Worn。 | OC Owner 为同一兼容 Soul 免费领取，获得便携青色 Item `ITEM-00105`。进入衣柜实装并挂牌。 |
| 变更交付 | 下架，取回钱包，将赠品单独挂牌，另一个钱包单独购买该件。再挂 Soul 时显示原领取 ID 和 Taken out · excluded。 | 下架后取回、放回衣柜，以 13.50 挂牌时显示 In wardrobe。再次下架后取回，以 14 重新挂牌时显示同一 ID 与 Taken out · excluded。 |
| 买方收货 | Market Buyer 以 14 买下 Soul，Pack、Back signal 和 Amber signal 随 Soul 到手。实际穿戴 Amber signal。单独购买的赠品仍在买方钱包。 | Maker Creator 买下 Soul，解锁槽和 Expedition Gear C 随 Soul 到手并成功穿戴。独立 Item 留在 OC Owner 钱包。 |
| 重开原 Pack | 买方可打开衣柜，见同一笔领取历史，不能重复领取。Product 总发行数仍为 1。 | 同一 Soul 不能再领免费赠品。刷新记录后，原 ID、固定 Style、持有人和快照均一致。 |

**桌面截图**　[Pack 选择](round-1/02-pack-offer.jpg) · [原始领取回执](round-1/03-gift-receipt.jpg) · [穿戴中挂牌](round-1/04-list-worn.jpg) · [赠品单卖后重新挂牌](round-1/05-final-listing.jpg) · [买家交割清单](round-1/06-buyer-delivery.jpg) · [接手后的 Pack 入口](round-1/07-buyer-pass.jpg) · [十笔交易记录](round-1/readback.json)

**手机截图**　[作者配置](round-2/01-author-fixed-gift.jpg) · [免费 Pack](round-2/02-pack-offer.jpg) · [原始领取回执](round-2/03-gift-receipt.jpg) · [穿戴中挂牌](round-2/04-list-worn.jpg) · [放回衣柜的交付清单](round-2/05a-stored-included.jpg) · [再次取回后的清单](round-2/05-final-listing.jpg) · [买家交割](round-2/06-buyer-delivery.jpg) · [接手后的 Pack](round-2/07-buyer-pass.jpg) · [十三笔交易记录](round-2/readback.json)

本地复跑可从仓库根目录运行 `node docs/item-custody/pack/replay.mjs <H5 地址> <证据目录>`。可通过 `SLOT_CHROME` 指定浏览器。

## Move VM 独立核对

用配对的 Animacraft Runtime 与 Soulidity Adapter 在 Sui 1.83.1 测试 VM 跑过 17 项，包含真实发布、原生 Soul 完成、Pack 领取、使用 Kiosk 挂牌和跨地址交割。免费 Pack 的赠品留在衣柜时买家可取出原 Item，付费 Pack 的赠品预先取回时原卖家继续持有同一 Item，买家仍可读取已购买的 Pass。另行验证了不能跨 Soul 借用 Pass、不能重复领、直接发行与赠品消耗同一份额度；额度充足时第二个 Soul 可独立领取新 ID。另有三项专门验证 Maker 的预留槽。Pack 在另一部位提供永久款式时，赠品仍可交付到已预留的 Back 槽；Pack 不能绑定 Maker 未预留的部位，在购买前也不能把独立物品存入保留槽。其余用例验证 Maker 铸造时原子交付固定赠品、共享限量、报价变化与停止赠送，以及公开免费单的领取和撤回。另已验证 Maker Mint 必须兑现当前赠品、关闭后可恢复普通 Mint、过期报价不能成交，以及免费挂牌可领取或撤回原编号。运行使用测试币。匹配的合约、测试和 CLI 指纹见[运行记录](move-vm/result.json)与[完整测试输出](move-vm/gift.log)。
