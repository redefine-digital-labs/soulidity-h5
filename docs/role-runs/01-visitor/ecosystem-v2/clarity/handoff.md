# 01 · 首次进入 Pack 的清晰度修复

基线 `0d5e420d8bfe4ea8b9a0705c27c4e17405c82a69`。代码提交 `86eff04` 与 `5b86317` 在 `codex/visitor-pack-clarity`。此工作树保留原访客分支中的工程交接，H5 增量在独立工作树完成。

- `src/equipment-ui.jsx` 负责 PackOffer 与 WardrobeSetup。未连接、无 Soul、其他持有人、不同版本、衣柜未开、部位不兼容和挂牌均有独立原因和动作。可选当前钱包已有 Soul，已购资格按该 Soul 重新核对。免费和内含 Pack 在操作前说明钱包与 Maker 的资格。内部 Prototype extension 提示已改成永久开启说明。返回、标题使用 Pack。
- `src/main.jsx` 的本次范围为初始匿名会话、匹配市场路由和买入回执的 `receivedPackLinks`。创建后的 Player 回执逻辑由 04 负责。这里的辅助函数为市场买入回执检查相同 Pack 和已收到的 Soul。集成保留 04 对 `resultLinks(record,state)` 的扩展，并在最终链接组合中保留 `receivedPackLinks(record,app.state)`。
- `src/soulidity.jsx` 只修改 AssetTile 和 Market，衣柜正文留给 07。市场 Pack 标签、相容筛选及空结果的创建动作已补。Pack → `/so/market/souls/PACK-ID` → 合格挂牌的 `/so/soul/SOUL-ID/pack/PACK-ID` → 买入回执 → 原 `/so/pack/PACK-ID/SOUL-ID`。通用市场不带 Pack 时仍照原资产路径。
- Pack → 创建沿 04 的固定协议 `/ac/player/MAKER-ID/vN/PACK-ID`，Complete 原请求保留该返回路径，回执校验当下钱包仍持有相容 Soul、Pack 可售后进入 `/so/pack/PACK-ID/SOUL-ID`。本地组合预览复用 04 已提交的 `6b1eb3a` 的 resultLinks 段，独立变更随证据提供。
- 对无衣柜的旧 Soul，只能启动其实际配置。原 Maker 和新配置不匹配时仍需重新选兼容 Soul。未推导任意自上传来源可使用所有 Pack。

[专项执行与证据](README.md) · [可点画面](prototype.html)

统一集成接续 `codex/h5-clarity-20261117` 时，合入上述两个代码提交并重建。QA 从普通 Market 起点实点 Pack，不用角色目录预先接好钱包。新候选一审与同包双钱包独立二审仍由集成、验收执行。生产真钱包沿已交接的顺序等待工程配套。
