# 09 · 买方确认与继承后使用

本轮修复评审第 3 项。基线 `0d5e420`，产品提交 `bc8f766d5b5779a62ec45876c02f0915a3e3f418`，独立分支 `codex/role-09-buyer-clarity`。确认页优先展示角色形象、名称、总价和交付结果。买家成交后由 Manage Soul 进入同一对象，使用收到的装备及原付费 Pack。回执保留成交时的形象和清单，用户后来换装仍能查原交易。

[本地角色目录](http://127.0.0.1:19014/journeys/index.html#09-resale) · [本地 Market](http://127.0.0.1:19014/#/so/market) · [冻结指纹](freeze.json) · [集成接口与提交](handoff.md)

## 修复与前后图

| 买家要完成的事 | 本轮改动 | 证据 |
| --- | --- | --- |
| 判断买到的角色和总价 | 确认首屏显示已冻结的当前形象、名称和 14.00 demo USDC 总额，文字说明已含版税和协议费。 | [原确认 1440](evidence/before/buyer-review-before-1440.jpg) · [新确认 1440](evidence/round-1/buyer-review-after-1440.jpg) · [原确认 390](evidence/before/buyer-review-before-390.jpg) · [新确认 390](evidence/round-2/buyer-review-after-390.jpg) |
| 看懂 Pack、穿戴、收纳和排除项 | Paid Packs、Currently worn、Stored in the wardrobe、Stays with the seller 各有图片和名称。已穿戴实例只在穿戴区出现。已取回的装备说明留在卖家钱包。 | [390 交付结果](evidence/round-2/buyer-review-after-390.jpg) · [320 确认](evidence/round-2/buyer-review-after-320.jpg) |
| 精确核查 ID 与费用 | Object details 折叠 Soul、OC、Maker 版本、Item、Pass、revision、epoch、原选择和排除项。Price breakdown 折叠分账。总价保持直接可见。 | [展开对象明细](evidence/round-1/buyer-object-details.jpg) · [320 操作按钮](evidence/round-2/buyer-action-after-320.jpg) |
| 成交后开始使用 | 回执显示已付与 What you received，给出 Manage Soul、My Souls、Open Wardrobe。从同一 ID 的 Manage 到衣柜，B 实穿收到的收纳件，再换回原付费 Pack 并刷新。 | [购买回执](evidence/round-2/buyer-receipt.jpg) · [实穿收到的收纳件](evidence/round-2/C01-buyer-used-stored-item.jpg) · [衣柜读回](evidence/round-2/C01-buyer-wardrobe-390.jpg) |
| 换装后查原交易 | 新请求保存 assetSnapshot，内容包含名称、原图、当时的图层与变换、Pack、实装和收纳，以及已取回件。成功回执读取这份历史数据。B 装上另一件 Gear 后重开回执，文本、PNG 像素和合成人物像素均与原回执一致。 | [换装后重开原回执](evidence/round-2/historical-receipt-after-wardrobe-change.jpg) · [原请求与回执](evidence/round-2/historical-transaction-details.jpg) |
| 历史撤销装备交割后继续使用 | B 签收同一已装实例并刷新。主动卸下前看到限制提示，卸下后仍归衣柜，重新装备被准入拦截。旧撤销 Product 的新发行门禁继续校验。 | [换手后原穿戴](evidence/round-2/C03-buyer-inherited-original-worn-item.jpg) · [卸下确认](evidence/round-2/C03-removal-confirmation.jpg) · [卸下后禁再装](evidence/round-2/C03-removed-and-reinstall-blocked.jpg) |

## 首次进入和双钱包结果

实跑从生成的角色目录点击进入 H5。09 进入 Market 后点击 Wayfinder，准备购买时遇到卖家改价，回原报价重审，并从签后未知状态刷新查询同一请求。18 场景在同一账本准备 Pack、钱包库存、转入、取回和挂牌，让买家 B 接续。C03 从指定历史夹具进入实际已穿戴状态，后续挂牌、签收和退出均经 H5 操作。

| 路径 | 实际对象、费用和结果 |
| --- | --- |
| A → B 的清单 | Soul `SOUL-DEMO-TINY`，原 Pack `PACK-ARCHIVE / PASS-00104`，A 购买请求 `REQ-00103` 花 4.00。转入实穿 `ITEM-BODY-B`、收纳 `ITEM-GEAR-C`。取回 `ITEM-00113` 后以 14.00 重新挂牌 `REQ-00121`，仅试穿的 `ITEM-00115` 也留在钱包。 |
| 买家恢复和签收 | 原请求 `REQ-00118` 因重新挂牌失效，没有确认支付。B 重审 `REQ-00122/1/1`，按 14.00 买入同一个 Soul。回执的 wardrobeDelivery 和 assetSnapshot 与卖家原挂牌数据一致。B 管理同一对象、实穿收纳件，再用原 Pack，无第二次 Pack 购买。A 查原付款回执、钱包保留件和该场景收益 13.37。 |
| 历史撤销 | 夹具来自 `05c0cea`，`PRODUCT-00102 / ITEM-00105 / REQ-00108`。A 挂 `REQ-00109`，B 以 `REQ-00110` 接手原 Soul 和穿戴。B 卸下后收纳、禁再装，并能取回到当前钱包。 |
| 布局和隔离 | 首轮 1440 宽度操作，第二次以 390 宽度操作，确认页和按钮另检 320。新建浏览器上下文、模拟钱包和本地账本。错钱包访问原请求或旧管理入口被隔离。 |

本分支 22 项模型检查通过，包含两条展示快照回归：买家修改 Soul 名称、封面、装备和 Item 名称后，原成交展示仍保持原结果；没有衣柜的 Wayfinder 买入后，当前对象改名、换封面和设置衣柜，原回执仍保留购买时的名称与原图。两次浏览器运行各通过 09、18、C03，页面错误均为 0。[模型检查](evidence/model-tests.txt) · [首轮原始结果](evidence/round-1/results.json) · [第二次原始结果](evidence/round-2/results.json)

## 冻结、重放与验收映射

最终构建已包含 `99acb60` 的 cover-only 报价字段一致性修正。模型原有 `makeRequest` 已为所有 Soul 挂牌、改价和购买固定快照，因此本次补充并不代表旧路径已确认丢失历史形象；现在 UI quote 也显式独立传入 assetSnapshot，wardrobeDelivery 仍按实际衣柜可用性传入。

完整包包含构建生成的角色目录，共 368 文件。首轮实际服务端口为 19014，第二次从同一压缩包重新解到另一目录并在 19015 服务，逐文件集合和 SHA-256 与首轮相同。两次 HTTP 应用、样式、入口、目录数据和清单五项指纹一致。压缩包摘要与命令在冻结记录里。[冻结记录](freeze.json) · [逐文件清单](archive-files.json)

在本提交检出后执行：

```sh
npm run build
python3 qa/freeze-buyer-clarity.py /tmp/role09-clarity-package
python3 -m http.server 19014 --bind 127.0.0.1 --directory /tmp/role09-clarity-package/site
```

另开终端：

```sh
BUYER_CLARITY_MODE=after BUYER_CLARITY_WIDTH=390 \
PREVIEW_URL=http://127.0.0.1:19014/ JOURNEY_QA_OUTPUT=/tmp/role09-buyer-replay \
node qa/journey-integrated.mjs 09-resale 18-soul-seller C03
```

| 清单 | 本角色贡献与接续 |
| --- | --- |
| R02、R04、R05 / J07 / C01 / U04 | 同一历史清单、相同 Soul ID、接手后实穿和原 Pack 使用；排除已取回件。 |
| R07 / C03 | 保留已生效穿戴、卸下预警、收纳仍归原 Soul、新装门禁。 |
| U01、U02、U03、U07 | 复用原组件和图层，Owned 保留 Manage 与交易，回执到同一对象有操作入口，1440/390/320 检查。 |
| U05、U06、U08 | 旧报价、签后未知、换钱包、刷新，图片与历史一致。 |
| A01、A04、A05 | 分支实现、两次同包浏览器复跑、源与归档指纹、前后图和原对象。统一全站候选的 A02/A03 由集成与独立验收任务登记。 |

本轮属于角色 09 的本地候选验证，正式前端、合约配套和真钱包验收继续按原版本及用户顺序接续。统一 H5 的可分享发布入口由集成汇总后提供。

开发期间保留了 QA 诊断记录。局部断言曾因作用域、动态 Blob URL 和重复回执定位而中止，改为读取加载完的图片像素及限定 Transaction details 后通过。初版归档漏了构建生成的目录，已用完整 dist 的确定性包重做两次最终运行。[诊断历史](evidence/diagnostics/) · [截图摘要](evidence/screenshot-hashes.json)
