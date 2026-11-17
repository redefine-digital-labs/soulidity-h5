# 付费 Pack、衣柜与 Soul 交割

首轮和独立第二轮均通过同一冻结 H5。源码为 `fa692e894aa3e8ac562912f68478d678920de0a7`，原归档有 352 个文件，SHA-256 为 `f3c874086a654c85add32692402f0603e16638cb7681260b6c750a99bcdc452c`。独立轮重新解包，在单独端口核对七项 HTTP 指纹，对应第一轮和第二轮的 18 条业务结果完全一致。 [冻结清单](freeze.json) · [独立复验](https://github.com/redefine-digital-labs/soulidity-h5/blob/5945b4538034ec433ba64531729498d98b11fa52/docs/role-runs/journey-entry/ecosystem-v2/evidence/frozen-fa692e8/README.md)

首轮在桌面、390px 和 320px 检查了共 17 条角色旅程、C03 历史撤销用例、126 步、14 处目录交接、47 个 H5 链接、61 个生态情境与 Q17 私人收藏的换钱包隔离及刷新恢复。20 项模型检查通过。独立轮另通过 390px 付费 Pack 精确购买和 320px 的历史撤销件收纳后交割。 [本地 H5](http://127.0.0.1:8933/journeys/index.html) · [生态入口](http://127.0.0.1:8933/journeys/ecosystem/index.html) · [模型检查](round-1/model.tap)

依据产品决定 `6942c3c`。新 H5 的按钮和票据统一称 Pack。上轮 `7ff6408` 的运行与截图保留在原冻结和原目录。 [产品规则](https://github.com/redefine-digital-labs/soulidity-h5/blob/6942c3c/docs/ecosystem-roles/Soul-Pack-%E8%A1%A3%E6%9F%9C%E4%B8%8E%E4%BA%A4%E5%89%B2.md)

两个演示钱包使用同一浏览器账本。A 为 OC Owner，B 为 Market Buyer。每条路径从新浏览器上下文开始。钱款、签名与对象 ID 由演示账本生成。

| 验收行 | 首轮步骤和读回 |
| --- | --- |
| J02 / R03 / J04 | A 从上传创建，按回执在 Owned 进同一 Soul。开启永久衣柜并保存 Amber。A 明确发布原绑定来源的精确版本，B 为该来源的 Trail signal 槽发布对齐 PNG Product 并发行给 A。A 从 Components 转入并穿戴，刷新核对同一 Soul、原封面和实例。 [实际穿戴](screens/J02-uploaded-same-soul-worn-component.jpg) |
| R04 / J06 / C04 / U05 | Player 先完成角色，付费 Pack 在 Player 展示预览和购买去向。兼容 Soul 由当前付款钱包指定。无匹配 Soul、错钱包和错版本时只可浏览。付款前可取消。原请求签后未知时换回发起钱包查询一次，付费回执只对应一只 Soul。另一只同钱包兼容 Soul 的资格独立。 [付费回执](screens/C01-purchase-receipt.jpg) · [另一只 Soul](screens/C01-second-soul-no-pack-access.jpg) · [错版](screens/C02-wrong-version-pack-purchase-blocked.jpg) |
| C01 / R02 / R04 / R05 / J05 / J07 / U02 / U04 | A 的 Starfarer 买 Pack 并实际使用。把一件转入实穿、一件放入衣柜收纳，第三件转入后取回，第四件只试穿。B 提前开旧报价。A 撤单、取回后重新挂牌，B 的旧报价失效。B 核最新同一份清单，买入同一 Soul，在 Owned 点 Manage 读回原穿戴和收纳。B 实际穿了原收纳 Item，又切回已购 Pack 样式，无第二笔 Pack 付款。A 查钱包保留件、Pack 原回执及结算。 [卖家审核](screens/C01-seller-delivery.jpg) · [买家审核](screens/C01-buyer-delivery.jpg) · [买家衣柜](screens/C01-buyer-wardrobe-readback.jpg) |
| R06 / C02 | 同一账本发布 V2 后，V1 Soul 仍可选择旧版本的 Pack 和 Item。直接打开 V2 付费 Pack 指向 V1 Soul 时购买受限。V2 Item 在 V1 衣柜显示错版。 [错版购买](screens/C02-wrong-version-pack-purchase-blocked.jpg) |
| R07 / C03 | 加载原 `c03-legacy-fixture.json`。用 A 打开已装仍显示的 Item。A 挂牌并交付同一个 Soul，B 用新持有人钱包刷出同一 Gear 实例。B 主动卸下前看到撤销提示，卸下后留在收纳，尝试重新选款被拦截，也可以取回到钱包。原 Product 控制钱包的发行受限。 [买家继承](screens/C03-buyer-inherited-original-worn-item.jpg) · [卸下确认](screens/C03-removal-confirmation.jpg) · [发行门禁](screens/C03-revoked-issuance-blocked.jpg) |

历史钱包 Pack 保留原钱包记录和购买回执。没有可确认的 Soul ID 时，当前 Soul 资格不从历史 Pass 推断。退款、人工迁移及生产发布另待政策签收。历史已经有效穿戴且有唯一同持有人的 Item 引用迁入对应衣柜。发生过不一致的旧账本继续保留供排查。历史请求按原编号读取。已经签名但结果未知的旧请求按现行门禁查询，避免自动执行旧报价。

复验时从仓库根目录运行。使用源码 SHA 对应的 `qa/journey-integrated.mjs` 和随包提供的静态 `dist/assets`。角色 11 还需同提交的 `docs/role-runs/11-oc-import/fixtures/`。C03 仅读取原夹具，脚本在独立上下文载入它，并通过 UI 执行之后的所有操作。

```sh
PREVIEW_URL=http://127.0.0.1:8933/ JOURNEY_QA_OUTPUT=outputs/soul-pack-independent \
  node qa/journey-integrated.mjs 02-uploader 03-maker 04-player 05-item-author 08-pack-author 09-resale 17-component-trader 18-soul-seller C03
```

[冻结清单](freeze.json) · [业务实跑](round-1/product.json) · [角色目录核对](round-1/entry.json) · [生态目录核对](round-1/ecosystem.json) · [上轮与本轮接续](../handoff.md)
