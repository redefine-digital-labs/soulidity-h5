# 九个用户角色的独立旅程

[第三轮完整旅程与审计](round-3-summary.md) · [九个角色的目标原型图](round-3-prototypes.md)

第一轮由九个独立 Codex 任务在 v1.3.1（Git `4709aaa`）上运行。每个任务使用单独工作树、Git 分支、端口和浏览器账本。以下角色按用户目标区分，演示钱包可扮演多个角色。

九个任务各自用最终提交 `d92cd1b` 的同一份 v1.4.0 构建完成第二轮。各报告记录实际 HTTP 返回的构建哈希，包含桌面、窄屏、刷新、不同钱包和请求读回。总任务另外跑了 37 项浏览器检查与 16 项模型测试，并在原私有站点核对 Pack 工作台与 Wayfinder 穿戴。

| 角色 | 入口与 GitHub | 第一轮 | 第二轮核对 |
| --- | --- | --- | --- |
| 01 · 访客 | [H5](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/so/soul/SOUL-WAYFINDER/wardrobe) · [独立分支](https://github.com/redefine-digital-labs/soulidity-h5/tree/codex/role-01-visitor) | [操作与截图](01-visitor/round-1.md) | [独立复验](01-visitor/round-2.md) · 浏览、购买与管理门槛；访客可练习装备，待签请求只归准备钱包。 [实测](../equipment-audit/round-2.json) |
| 02 · 上传者 | [H5](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/so/create/create) · [独立分支](https://github.com/redefine-digital-labs/soulidity-h5/tree/codex/role-02-uploader) | [操作与截图](02-uploader/round-1.md) | [独立复验](02-uploader/round-2.md) · 实际上传同尺寸 PNG，创建或给原 Soul 开启衣柜；空槽、原图、修订可回读。 [实测](../../qa/equipment-result.json) |
| 03 · Maker 作者 | [H5](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/ac/studio) · [独立分支](https://github.com/redefine-digital-labs/soulidity-h5/tree/codex/role-03-maker) | [操作与截图](03-maker/round-1.md) | [独立复验](03-maker/round-2.md) · 发布 V2 后旧 Soul 继续使用 V1；发布回执打开对应 Player。 [实测](../../qa/conflict-round-4.json) |
| 04 · Player | [H5](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/ac/player/MAKER-TINY/v1) · [独立分支](https://github.com/redefine-digital-labs/soulidity-h5/tree/codex/role-04-player) | [操作与截图](04-player/round-1.md) | [独立复验](04-player/round-2.md) · Pack 权益、OC 导出及两段发行；断开钱包先选钱包；NFT Holder 独立补验。 [实测](../../qa/browser-result.json) |
| 05 · 装备作者 | [H5](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/ac/items/MAKER-TINY/v1) · [独立分支](https://github.com/redefine-digital-labs/soulidity-h5/tree/codex/role-05-item-author) | [操作与截图](05-item-author/round-1.md) | [独立复验](05-item-author/round-2.md) · Base 与 External 的 Product 和 Item 分开，最终签名前能确认版本、Part 和收件人。 [实测](../../qa/equipment-result.json) |
| 06 · Maker 准入审核者 | [H5](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/ac/items/MAKER-TINY/v1) · [独立分支](https://github.com/redefine-digital-labs/soulidity-h5/tree/codex/role-06-reviewer) | [操作与截图](06-reviewer/round-1.md) | [独立复验](06-reviewer/round-2.md) · 审核者可查待审素材；已装备的撤销与暂停、旧版本隔离、Pack 暂停报价。 [实测](../../qa/conflict-round-4.json) |
| 07 · 装备持有人 | [H5](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/so/wardrobe/SOUL-DEMO-TINY) · [独立分支](https://github.com/redefine-digital-labs/soulidity-h5/tree/codex/role-07-wearer) | [操作与截图](07-wearer/round-1.md) | [独立复验](07-wearer/round-2.md) · 槽位、可用装备、立绘与钱包占用同步；实装、替换、卸下、刷新、窄屏。 [实测](../equipment-audit/round-2.json) |
| 08 · Pack 作者 | [H5](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/ac/packs/MAKER-TINY) · [独立分支](https://github.com/redefine-digital-labs/soulidity-h5/tree/codex/role-08-pack-author) | [操作与截图](08-pack-author/round-1.md) | [独立复验](08-pack-author/round-2.md) · 父版 Parts、合并预览、独立草稿、费用和额度、精确版本发布。 [实测](../equipment-audit/round-2.json) |
| 09 · 二手 Soul 买家 | [H5](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/so/pack/PACK-ARCHIVE) · [独立分支](https://github.com/redefine-digital-labs/soulidity-h5/tree/codex/role-09-resale) | [操作与截图](09-resale/round-1.md) | [独立复验](09-resale/round-2.md) · 同一 Soul 的买卖双方分别核对 Pack 凭证、私有搭配与 Collection Right。 [实测](../../qa/conflict-round-4.json) |

[版本与审计对照](../equipment-audit/README.md) · [私有源库](https://github.com/redefine-digital-labs/soulidity-h5)

访客复验须先从默认的 Maker Creator 演示角色断开钱包。Pack 作者复验中，无效母版本已拦截发布，禁用的版本选择器仍可能显示列表第一项。详见各自报告。
