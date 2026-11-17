# 衣柜、橱窗与 Pack 交割验收

冻结 H5 取自 `9b91ed4d299f472ee5dd73096046b599fa4b1bd4`。第二轮在另一端口从归档重新解包，以空 Chromium 上下文复跑同一组业务，先核对归档和七项 HTTP 指纹。两个演示钱包在同一场景内使用同一演示账本。历史 `7ff6408` 和 `fa692e8` 的记录按原版本保留。[最终入口](http://127.0.0.1:8771/journeys/index.html) · [冻结清单](freeze.json) · [解包核对](round-2-integrity.json) · [首轮](round-1/results.json) · [第二轮](round-2/results.json)

## 衣柜与橱窗

- Wayfinder 的挂牌只有原封面，可在买前核价。成交在同一 Soul 出现 **Set up wardrobe**。当前持有人用分层示例完成两段确认后选择 Amber，刷新保持原封面和换装。该分层来源保持私有，橱窗关闭。[设置入口](../../../01-visitor/round-3-screens/current-wardrobe-off-owner.jpg)
- Trail Scout 作为有衣柜的挂牌示例，由当前持有人控制橱窗开关。访客使用 **Try on styles** 试穿公开 Maker 样式时，刷新还原，账本没有变化。关窗时详情和直链都没有试穿，挂牌仍可购买。320 和 390 px 均实查。[访客试穿](../../../01-visitor/round-3-screens/current-wardrobe-on-preview-320.jpg) · [持有人开关](../../../07-wearer/round-3-screens/current-wardrobe-showcase-owner-open-320.jpg)
- Trail Scout 成交保留 Soul ID、原封面、衣柜和来源版本。橱窗在成交时关闭，新持有人重新挂牌仍保持关闭，原持有人只能以访客身份查看。只有当前持有人可再次开窗。[成交后入口](../../../01-visitor/round-3-screens/current-wardrobe-on-buyer.jpg)

## PACK-UI-01

Pack 市场已经明确，付费 Pack 须购买给已持有的兼容 Soul，并随该 Soul 交割。免费与随 Maker 附带的 Pack 各用对应规则。320 和 390 px 检查市场标签完整可见。390 px 从空浏览器验证无 Soul 和错钱包时的阻断，再完成 Player Complete，核对同钱包两只兼容 Soul 的精确绑定和刷新读回。[市场实拍](round-2/04-pack-market-soul-binding.jpg) · [精确绑定记录](pack/results.json) · [原发现](https://github.com/redefine-digital-labs/soulidity-h5/blob/ca3bbb2a2c9ff64dac4d1cf339b42d0bc785cc1d/docs/role-runs/journey-entry/ecosystem-v2/evidence/frozen-fa692e8/pack-market-copy/README.md)

## 装备交割与历史撤销

- OC Owner 与 Market Buyer 使用同一 Soul 跑完撤单、取回、改价和重新买入。旧报价失效。实际穿戴和收纳的两件 Item 随 Soul 交付，卖家钱包保留取回件和只试穿的 Item。买家同一衣柜读回原 Pack Pass，可继续换装，Pack 只记一笔付款。[第二轮 18 卖家与买家交割](round-2/results.json)
- C03 使用原夹具。旧 Product 的发行受限；买家收到同一已穿戴 Item，主动卸下前看到提示，取回前后重新穿戴受限。另一轮在 320 px 先卸下再挂牌，Item 在收纳状态交割，买家同样不能重新穿戴。[原穿戴交割](round-2/results.json) · [先收纳再交割](c03-stored/results.json)

两轮各通过 17 条角色旅程及 C03。总入口保留原角色顺序及原步骤相对顺序，核对 129 步、18 处角色交接和 47 个 H5 路由。生态目录核对 61 条，Q17 实查切钱包和刷新。20 项模型测试通过。[总入口检查](entry/entry-checks.json) · [320 px](entry/entry-mobile-320.png) · [390 px](entry/entry-mobile-390.png) · [生态目录](ecosystem/results.json) · [模型测试](model.tap)
