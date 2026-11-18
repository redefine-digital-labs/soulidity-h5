# 完整 H5 装备流程验收

[完整 H5](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/) · [33 张实跑截图](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/slot-audit/index.html)

| 角色 | 原有 H5 入口 | 第一轮 · 桌面 | 第二轮 · 手机 | 详细步骤与记录 |
| --- | --- | --- | --- | --- |
| 自传 OC | [My Souls](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/so/mine) | 在已有 Soul 上启用衣柜、采用公开 Gear 规格并穿戴外部装备 | 在创建分层 OC 时开槽、买装备、实装后追加私有槽 | [OC 报告](oc/README.md) |
| 装备作者 | [Maker](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/ac/maker/MAKER-TINY/composable) · [Pack](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/ac/packs/MAKER-TINY/v1) | 针对原生 Gear 槽发布并向另一钱包发行 | 针对 Pack 扩展的 Back signal 槽发布并交付 | [作者报告](author/README.md) |
| 装备买家 | [市场 Components](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/so/market/components) | 在自己持有的 Soul 上试穿、购买及保存已有 Gear | 试穿并购买另一钱包新发行挂牌的 Item，刷新核对穿戴 | [买家报告](buyer/README.md) |

六轮均使用独立 Chrome 会话，验收浏览器演示钱包。客户端脚本 SHA-256 为 `3c0954a07c9c8abf46226d748f6fd9dbfb7e87c4ea5dace75f34ae7e73e03dbb`。可在各角色报告中查操作顺序、回执和重跑方法。回归测试由 `npm test` 运行，24 项通过。
