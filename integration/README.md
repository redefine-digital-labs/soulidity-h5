# Soulidity 与 Animacraft 装备验收

[完整 H5](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/so/mine) · [两个创作入口](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/#/ac/studio) · [33 张实际截图与逐步回读](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/item-custody/) · [图文设计规则](https://github.com/redefine-digital-labs/soulidity-h5/blob/codex/ecosystem-role-atlas/docs/ecosystem-roles/equipment-supply/README.md)

## 已验收的行为

| 角色与入口 | 操作及结果 |
| --- | --- |
| 自传 OC 的现持有人，My Souls → Manage | 原 Soul 可在未挂牌时永久开启衣柜。普通自传、Maker 原生 Mint、导入、关联外部 NFT 使用各自的来源证明。采用一个公开 Maker 槽只获得该槽的兼容性，采用者不会因此获得 Maker 权限或 Pack 权益。 |
| Maker 作者，Creator Studio → New Maker | 确定版本的固定层、普通槽和可由 Pack 开启的预留槽。额外的 Mint 赠品需有对应 Product 的发行权，启用赠品后原生 Mint 在同一交易中建立新衣柜并交付固定款。报价变化、库存耗尽均中止本次交易。 |
| 装备作者，Creator Studio → New Item | 针对一个已公开的装备规格制作款式。发给自己、指定收件人或销售都使用实例编号。固定 Style 跟随该编号，停售影响新发行。 |
| Pack 作者与买家，Maker → Pack 或 Market → Packs | Pack 绑定已有的兼容 Soul；永久款式及预留槽解锁随该 Soul。单独附赠的具体 Item 消耗真实发行额度。同一个 Soul 转手或取走赠品后不能再领。 |
| 持有两只 OC 的玩家 | 卸下回本 Soul 衣柜。只有可流通件能直接取回钱包，然后进入另一个已启用、规格相同的槽。目标不兼容时保留钱包内的原件。 |
| 挂牌者和接手者 | 衣柜与穿戴按实例 ID 去重，穿戴为位置属性。挂牌前可以取回；挂牌后冻结清单。撤单后再挂牌会生成新清单。接手后按最新所有权核验，旧卖家的草稿和操作请求不能继续执行。 |

## 证据与发布边界

- H5 在手机和桌面两个独立浏览器会话分别完成了跨 OC 与赠品转售。入口为原完整 H5，账本和钱包为浏览器演示。另以 390 px 手机窗口独立重跑付费 Pack，完成购买、取走和单卖赠品、挂牌并交割原 Soul，再以买方钱包使用权益，核对同一领取记录与实例编号。[手机付费实拍和成交回读](evidence/paid-pack-phone/round-1/)。最终应用字节的 SHA-256 为 `d5ffba56b3848fd469149c7dd9878082afc4e17ee112074161ca9bec6abc79c3`。
- [原生 Move 联合测试](evidence/native-acceptance.log)覆盖 Kiosk、真实对象 ID、已穿戴实例、旧持有人与接手者、更换报价和 Pack 失效条件。[Runtime 单元回归](evidence/runtime-tests.log)和[Maker、Pack 赠品专项](evidence/maker-and-pack-gifts.log)使用同一组真实协议模块。[普通自传 OC 用例](evidence/direct-upload/README.md)列出允许的来源、接手后的权利和公开规则。
- [Animacraft 产品实拍与记录](animacraft/docs/item-custody/)使用本地候选产品，通过只读连接发现已发布 Maker。真实 Soulidity 前端和 SDK 已保存为[私有客户端版本](https://github.com/redefine-digital-labs/soulidity-h5/commit/b05187b9d216ab01a9e9e217adf08dcfb40d27e5)。[前端回归结果](evidence/product-regressions.md)覆盖两套产品以及混合装备钱包。
- 配对的 Move 回归结果为联合验收 255/255，Runtime 253/253，Soulidity 445/445。
- 原生候选尚未升级主网。仓库按每包 102,400 字节验收。生产字节码测得 Runtime 110,166 字节，Soulidity 115,263 字节，分别超过 7,766 和 12,863 字节。[Runtime 生产测量](evidence/runtime-package-size.json) · [Soulidity 生产测量](evidence/soulidity-package-size.json) · [上一版 Runtime](evidence/previous-runtime-package-size.json)。升级前需要对超限的功能拆包或缩减，通过原有体积和升级兼容检查，重新生成匹配新字节码的发布包。旧签名包不能用于本版。本轮浏览器截屏与 Move VM 成交均不代表主网成交。

## 复核源码

Animacraft 产品与七个 Move 包在 `animacraft/`，配对的 Soulidity 原生合约在 `soulidity/move/soulidity/`。源版本分别基于 Animacraft 7e21fc1 和 Soulidity 611a7988，并接入先前通过衣柜联测的成套源码。原主网地址与线上升级签名包须在发布时重新核验。

在 `integration/animacraft` 下安装锁定依赖后，使用 `SOULIDITY_WORKSPACE=../soulidity npm test` 运行产品测试。原生回归使用 `node scripts/native-soul-test-graph.mjs --check acceptance --soulidity-root ../soulidity --sui <仓库锁定的 Sui 1.80.1 路径>`。专项使用 `node test/harness/native-soul-v8/run-wardrobe-pack-gift.mjs ../soulidity <Sui 1.83.1 路径>`。保留每次运行的源码及工具链核对记录。

### 原创槽的供货与转售

自传者可以采用公开 Maker 规格，也可以在自己的槽上明确公开授权的对齐参考。装备作者从 Creator Studio → New Item → Use a public OC slot 打开对应工坊；从槽的分享链接进入会直接定位该规格。核对画布，上传公开 PNG，发布固定款和发行上限，然后定向发行，或将钱包里这一件按固定价格挂牌。买方查看同一编号、卖方和价格。个人槽的规格、作品发行权及被穿戴的 Soul 分别核验。个人槽不消费 Maker Pack，Maker Mint 的 Soul 继续使用其版本声明的槽。

另一只自传 Soul 可以采用第一只 Soul 的公开个人槽。同一件编号在两只独立自传 OC 间流转，两只 OC 各自保留自己的默认外观和原创者，款式作者与发行上限沿用原记录。个人槽专项 36/36、Maker 与 Pack 发行专项 17/17，见[两份 Move 验收记录](evidence/)。

原生普通市场与个人装备市场都要求手续费按最小单位取整后至少为 1，定价下限为 40 个原子单位。协议费为 2.5%，其余给卖家。公开免费送出有独立的托管及领取操作。自传衣柜支持真正可移交的外部实例，官方 Base 装备另有按钱包登记的库存，仍走 Maker 衣柜及原装备市场。

### 正式域名发布前的工程条件

配对候选同时超出 Runtime 与 Soulidity 的生产包体上限。两个包必须分别完成缩减或拆分、旧调用兼容复核、整套精确字节码复测与新签名包生成。可复用的拆分方向是保留实例类型、原生持有人证明和托管在其原有定义域，将无状态的计算及新市场编排移到有容量且依赖方向正确的模块。部署后才能用两个独立真钱包复核成交、交割与撤销。当前 H5 提供浏览器内演示；真实客户端按已部署包的类型来源和权限开关开放签名操作。
