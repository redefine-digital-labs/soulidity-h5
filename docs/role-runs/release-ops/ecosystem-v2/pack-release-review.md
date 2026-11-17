# 付费 Pack 与 Soul 交割发布审查

2026-11-17 · [产品经理交接](https://github.com/redefine-digital-labs/soulidity-h5/blob/d02c6925a3e8fc4666407553e47e481622207b42/docs/ecosystem-roles/产品经理交接.md) · [已定规则](https://github.com/redefine-digital-labs/soulidity-h5/blob/6942c3c54d2c2b8a7663789d860715e2a1765962/docs/ecosystem-roles/Soul-Pack-衣柜与交割.md) · [Drive 验收](https://docs.google.com/spreadsheets/d/1ul4bwOFgcwEU5rnDq1Ayd5FIpKSHDsXXF3FWCCn-OHs/edit#gid=1974111704)

| 版本与环境 | 已具备的证据 | 签收状态 |
| --- | --- | --- |
| 已发布私有 H5 `05c0cea`，发布记录 `cc5cf99` | 历史 Owned、Manage 和交易路径。 | 保留原已发布结果。 [发布记录](../../publication-05c0cea.json) |
| 已发布私有 H5 `e272e25c77d5982c87e3b03c18e0b6afb172f670` | 已核原站发布收据和独立复验后的 Sites 部署 `appgdep_6af2333946308191a3a858db4f920908`。独立复验报告记录 18 条角色、15 处产品交接。发布侧重算打包目录 799 个服务文件的哈希，全部一致。 | 原部署与独立私有部署的版本、归档、访问范围和回执原样留存。 [历史发布读回](historical-e272e25-readback.json) |
| 历史冻结 H5 `7ff640852ada1efd62ec36f37b5b1da9411e75ae` · 浏览器演示 | 集成首轮及独立二审绑定同一 SHA-256 `a3da3f8687fd4df6978df1bedf869e307644f21635953165efcde01891457181`。发布侧重新读回 350 个文件的归档、7 个制品指纹及实际回环响应，与独立验收原归档和 C01 补验匹配。 | 两轮结论归 7ff6408。C01 演示中卖家保留旧钱包 Pass 与独立 Item，成交清除附加。C03 保留历史装配、允许卸下并拒绝再装及新发。 [首轮](https://github.com/redefine-digital-labs/soulidity-h5/blob/d7345b14c284c4ea52817295fcef3f0bc0eea854/docs/role-runs/integration/ecosystem-v2/handoff.md) · [二审](https://github.com/redefine-digital-labs/soulidity-h5/blob/baa9ada8aa867a0227f11380144d83e309ae63cf/docs/role-runs/journey-entry/ecosystem-v2/handoff.md#7ff6408-冻结-h5-第二轮结果) · [发布侧读回](pack-freeze-provenance-2026-11-17.json) |
| 新规则 · 冻结 H5 `fa692e894aa3e8ac562912f68478d678920de0a7` | 集成首轮 `7acdf16` 与独立二轮 `5945b45` 分别从归档运行 17 条角色主旅程及 C03，18 项各自通过。发布侧核 archive/HTTP 的 7 项指纹，并核 Git 内 app、主题、C03 夹具和依赖锁。归档 SHA-256 `f3c874086a654c85add32692402f0603e16638cb7681260b6c750a99bcdc452c`，352 个文件。 | **双钱包业务通过，H5 放行待修正文案。** 归档位于集成工作树 `outputs/soul-pack-fa692e894aa3e8ac562912f68478d678920de0a7/preview.tar.gz`，打开解包后的 `/journeys/index.html`。 [集成首轮](https://github.com/redefine-digital-labs/soulidity-h5/tree/7acdf1668967932bc88de1d7343e464dc5f74af4/docs/role-runs/integration/ecosystem-v2/soul-pack) · [独立二轮](https://github.com/redefine-digital-labs/soulidity-h5/tree/5945b4538034ec433ba64531729498d98b11fa52/docs/role-runs/journey-entry/ecosystem-v2/evidence/frozen-fa692e8) · [发布侧证据索引](pack-freeze-fa692e8.json) |
| 修正文案的发布候选 `fbdcff801efcc8541b2920d18d9de96fb2621c83` | 已冻结 352 个文件，归档 SHA-256 `c80ad439d646033bcd89a1625e3845216fc608f7e5c4cd6161402455d5ebc095`。发布侧执行 18 项业务和 20 项模型检查，并从干净检出重建同一归档。 | 市场提示与购后样式通过。**320 与 390 px 首屏的市场标签裁切待补**，之后验收最终归档。 [冻结及回执](pack-copy-candidate-fbdcff8.json) · [精确 Git 源码包](pack-copy-source-fbdcff8.bundle) |
| 橱窗分支冻结 `9b91ed4d299f472ee5dd73096046b599fa4b1bd4` | 归档 SHA-256 `75bc8709c1b6fa58aa5f74f537915b941f70cbfe94f868064143f5edc55f3369`，368 文件。两轮均为 18 项业务通过，C01 仍读回同一 Soul、Pack Pass、装备和 13.37 demo USDC。 | 市场手机入口完整，仍复现已购样式提示需获取权限。两轮回执归原橱窗归档。 [原验收](https://github.com/redefine-digital-labs/soulidity-h5/blob/c47a1ee5864d17917483bc42825fc03e7699fba8/docs/role-runs/integration/ecosystem-v2/showcase-9b91ed4/README.md) · [候选对照](pack-showcase-comparison-2026-11-17.json) |
| Pack 与橱窗统一冻结候选 `0d5e420d8bfe4ea8b9a0705c27c4e17405c82a69` | 归档 SHA-256 `b298745cc805b0495e6c9249b9d5573de4311987faef015f7676801fd0a051ab`，368 文件。从源码包干净检出重建逐字节一致。集成首轮、独立第二轮从各自解包的回环地址读回同一归档和八项指纹。 | **演示 H5 两轮同包通过，固定制品具备演示范围的放行证据。** 归档页保留冻结时的待复验标注，最终验收以本发布记录为准。 [集成首轮](https://github.com/redefine-digital-labs/soulidity-h5/blob/ffe1b2767c81cb03dde69295f699215480f565de/docs/role-runs/integration/ecosystem-v2/pack-showcase/round-1/README.md) · [独立二轮](https://github.com/redefine-digital-labs/soulidity-h5/blob/c1a0ab2bf8f07799c86e1b4548460ab7ea7fd16a/docs/role-runs/journey-entry/ecosystem-v2/evidence/unified-0d5e420/README.md) · [核对及回执](pack-showcase-candidate-0d5e420.json) |
| 正式官网与协议 | 沿 11-17 只读记录保留正式构建与其回退部署的路径及脚本指纹。新产品模型需要消费方绑定准确 ABI、对象、事件、权限与生产钱包实跑。 | 本轮候选按 H5 审查。正式交易、部署和运营放量依各自授权及回执。 [官网和回退只读回执](rollback-readback-2026-11-17.json) |

预跑先后出现角色 08 实装失败、角色 18 装备样式输入和原请求恢复失败，以及 C01 试穿预览定位超时。冻结版在集成与独立 Chrome 均复验通过。独立验收的早期购后超时来自用链接定位实际按钮，校正脚本后在冻结版重新点进衣柜并保存。 [早期预跑](pack-freeze-provenance-2026-11-17.json) · [冻结前 C01 超时](https://github.com/redefine-digital-labs/soulidity-h5/blob/5945b4538034ec433ba64531729498d98b11fa52/docs/role-runs/journey-entry/ecosystem-v2/evidence/frozen-fa692e8/round-1/pre-freeze-c01-failure.json)

## 发布侧抽验与放行

- **双钱包交割。** A（OC Owner）为 `SOUL-DEMO-TINY` 付款 `REQ-00103`，Pass 为 `PASS-00104`。重新挂牌 `REQ-00121`，旧报价 `REQ-00118` 被拒。B（Market Buyer）在成交 `REQ-00122` 接收同一 Soul、原 Pass、实穿件 `ITEM-BODY-B` 和收纳件 `ITEM-GEAR-C`。B 实际穿收纳件再换回 Pack，换回后刷新仍可读，原购买仅有一笔。试穿件 `ITEM-00115` 和取回件 `ITEM-00113` 仍在 A，原购买回执仍由 A 读回。两轮各自生成的数据恰好显示相同 ID。 [两轮回执](pack-freeze-fa692e8.json)
- **撤销。** 历史撤销 `REQ-00108` 的 `ITEM-00105` 以同一 Gear 槽随 Soul 交付。买家卸下前收到提示，卸下后禁止重装，取回合法；旧 Product 禁新发行。独立二轮用另一账本在 320px 实验先收纳再成交，收件人能查看原实例，新装仍被拦。 [C03 独立收纳变体](https://github.com/redefine-digital-labs/soulidity-h5/blob/5945b4538034ec433ba64531729498d98b11fa52/docs/role-runs/journey-entry/ecosystem-v2/evidence/frozen-fa692e8/c03-stored/results.json)
- **对账。** 发布侧从精确提交重放模型，复核 Pack 4.00 demo USDC 分给作者 3.90、协议 0.10；Soul 成交 14.00 分给卖方 12.67、Soul 创作者 0.70、Maker 0.28、协议 0.35。此例卖方也是 Soul 创作者，合计 13.37，吻合两轮浏览器实测。原 Pack 请求重复查询仍只有一笔付款。 [逐笔余额差与实际分账](pack-rollback-fa692e8.json)
- **放行待修。** 390px 浏览器在 `#/so/market/packs` 仍把所有 Pack 写作钱包权益。购买完付费 Pack 后，商品详情的样式仍提示 “Get Pack access to use this style”，同时页面已允许打开同一 Soul 的衣柜。发布侧实际使用付费样式后完全关闭 Chrome，再用同一隔离演示档案重开，读回同一个 Soul、样式、Pass 和唯一付款。集成应让市场说明区分付费 Pack 与钱包权益，并让已购样式文案按选中 Soul 的 Pass 判断。重新冻结，按新指纹从市场进商品、购前购后、错钱包、同钱包另一 Soul、非付费 Pack 和交割后买方走查，再签 H5 放行。 [冷重开与两处文案回执](pack-market-readback-fa692e8.json)
- **修正已在隔离环境验证。** 使用独立验收的市场提示补丁，再让已购样式显示 “Available for this Soul”。购前和切换错钱包仍提示需取得权限，换回原持有人可用，实际穿戴后关闭 Chrome 再重开仍读回唯一付款和同一搭配。20 项模型检查通过。隔离 app 指纹以 `9707014f` 开头，保留正式冻结 `fa692e8` 的原报告。 [市场补丁与验收记录](https://github.com/redefine-digital-labs/soulidity-h5/tree/ca3bbb2a2c9ff64dac4d1cf339b42d0bc785cc1d/docs/role-runs/journey-entry/ecosystem-v2/evidence/frozen-fa692e8/pack-market-copy) · [已购样式补丁](pack-owned-style-copy.patch) · [合并后隔离验证](pack-copy-fix-probe-fa692e8.json)

## 统一候选的两轮验收与放行

- 统一冻结包在发布工作树 `outputs/pack-showcase-unified-0d5e420d8bfe4ea8b9a0705c27c4e17405c82a69/preview.tar.gz`。以含 `9b91ed4` 的干净检出导入 [Git 源码包](pack-showcase-source-0d5e420.bundle)，以同一 [重建工具](reproduce-pack-archive.py) 和 [统一冻结回执](pack-showcase-candidate-0d5e420.json) 重建。与 `9b91ed4` 原包逐文件比对，只改应用脚本、入口的验收状态、原验收记录的版本说明和指纹清单。
- 同一个统一归档通过 320 与 390 px 市场标签、按 Soul 显示购后样式、错误钱包拒绝、C01 交割三态和 C03 的两种撤销交割。访客试穿保持只读，当前持有人可关窗，成交后原衣柜保留、橱窗关闭。C01 两方仍读到 `SOUL-DEMO-TINY` 和 `PASS-00104`，卖家收入 13.37 demo USDC。原包两轮和统一候选的复跑都保留各自的归档证据。 [双钱包与橱窗回执](pack-showcase-candidate-0d5e420.json)
- 两轮正式报告均通过 17 条角色及 C03、129 个目录步骤、18 处交接、47 个 H5 入口、61 个生态目录情境与 20 项模型测试。发布侧重新读取两分支的原始 Git 对象，核对两份证据目录的散列、分别启动的浏览器回环地址及业务读回。首轮的 Overview 按钮定位、手机脚本等待无效跳转和目录启动参数三次初跑问题已留档；修正后在原制品通过。 [首轮原始证据](https://github.com/redefine-digital-labs/soulidity-h5/blob/ffe1b2767c81cb03dde69295f699215480f565de/docs/role-runs/integration/ecosystem-v2/pack-showcase/round-1/README.md) · [二轮原始证据](https://github.com/redefine-digital-labs/soulidity-h5/blob/c1a0ab2bf8f07799c86e1b4548460ab7ea7fd16a/docs/role-runs/journey-entry/ecosystem-v2/evidence/unified-0d5e420/README.md)
- 两轮的同一组演示回执各自记录了 `REQ-00103/1/1` 的 4.00 与 `REQ-00122/1/1` 的 14.00。成交款分为卖家款 12.67、Soul 创作者 0.70、Maker 0.28、协议 0.35。卖家与 Soul 创作者为同一钱包，到账 13.37。旧报价 `REQ-00118` 无扣款；原买家使用继承 Pass 时仅有两笔各 0.02 的换装操作费，这只 Soul 只产生一笔付费 Pack 购买。 [双轮签收与对账](pack-showcase-candidate-0d5e420.json)
- 发布候选只改市场和已购样式两个文案渲染点。对两份归档内全部 352 个文件逐一比对，只有 `app.js` 和记录其指纹的 `journeys/manifest.json` 变化。使用仓库中含 `fa692e8` 的隔离副本，校验并导入 [源码包](pack-copy-source-fbdcff8.bundle)，可从包的 HEAD 取到精确源码提交。冻结归档和原始报告位于发布工作树的 `outputs/pack-copy-candidate-fbdcff801efcc8541b2920d18d9de96fb2621c83/`，解包后服务入口为 `/journeys/index.html`。归档、源码包和七项静态与 HTTP 指纹已核。 [发布候选回执](pack-copy-candidate-fbdcff8.json)
- 390px 用三个干净账本分别验证只购、选样未保存、实际穿戴三种交割。前两种交付原穿戴，第三种保留 Pack 穿戴。三种买家都能使用同一个原 Pass，账本各只有一笔 Pack 购买。前两种仅有后续换装操作费 0.02 demo USDC。错钱包和同钱包另一 Soul 维持购买门槛。用标明的样例实际领取免费 Pack，0.00 的权益随钱包。C03 实穿交割和 320px 撤销后收纳交割，以及发布/收件、上传、旧版匹配和目录回归均通过。 [逐项双钱包及费用回执](pack-copy-candidate-fbdcff8.json)
- Pack 单独交付可从 `fbdcff8` 合入 `00b5486` 的市场标签换行改动。两条来源的原差异和合入前验证有单独回执。 [两份冻结包与隔离补丁实测](pack-showcase-comparison-2026-11-17.json)
- 交付时使用此精确归档、源提交和两轮回执。前端文字、功能、配置或场景夹具如改动，记录新的归档身份并复验受影响路径。正式网站部署、主网执行、原持有人确认和生产对账凭实际授权及链上回执接续。

### 从源码重建 fbdcff8 冻结包

在含 `fa692e8` 对象的新检出运行以下命令。将 `RELEASE_OPS_DOCS` 设为本目录路径。Node `v22.22.0`、npm `10.9.4`、Python `3.9.6` 与 zlib `1.2.12` 已实测重出与原包逐字节一致的制品。脚本核对提交、树、锁文件、C03 夹具、七项文件指纹、总数和最终归档散列。散列错误时无输出文件。 [重建工具](reproduce-pack-archive.py) · [重建回执](pack-copy-candidate-fbdcff8.json)

```sh
git bundle verify "$RELEASE_OPS_DOCS/pack-copy-source-fbdcff8.bundle"
git fetch "$RELEASE_OPS_DOCS/pack-copy-source-fbdcff8.bundle" HEAD
git switch --detach FETCH_HEAD
npm ci
npm run build
python3 "$RELEASE_OPS_DOCS/reproduce-pack-archive.py" \
  "$RELEASE_OPS_DOCS/pack-copy-candidate-fbdcff8.json" "$PWD" "$PWD/../preview.tar.gz"
```

## 同一冻结包的放行与对账

| 对应清单及长旅程 | 两轮都应留下的账本与操作证据 |
| --- | --- |
| R04、R06、J06、C04 · 付费 Pack 门槛 | 给出兼容 S1、同钱包兼容 S2 和错版 Soul。无 Soul、错钱包和错版各自保留拒绝原因与零扣款。当前钱包 A 只为 S1 付款，保存 Pack、Release、Pass、购买回执、付款钱包、目标 Soul ID 和币种。S2 没有 S1 的资格。Player Complete 与这笔单独付款分别留回执。 |
| R02–R05、J05–J07、C01、C06 · 衣柜和交割 | A 试穿一件留钱包、转入一件收纳、一件穿戴，另从衣柜取回一件。挂牌和买方报价用同一份含对象 ID 的清单及 revision。撤单修改后旧报价被拒。B 成交后接同一 S1、永久衣柜、已购付费 Pack、收纳件和当前穿戴。B 在衣柜实际使用 Pack、保存并刷新。A 保留已取回/未转入的对象和旧回执。 |
| R07、C03 · 历史撤销 | 保留同一旧实例、有效穿戴及撤销 Product。B 换手后读回同一穿戴，卸下前可见重新装备限制。卸下后新装按当前准入检查，另核收纳未装、取回再装、旧 Product 新发行、未付款失败。 |
| J19、U04–U06 · 对账与恢复 | 每个阶段记录原交易/请求、币种原子金额、费率来源、前后余额、收款方和对象状态。购买与成交逐笔核，已结算历史收益与新收入按收款资格。失败/未知按原请求查证。A 读回原交易与收益，B 实际使用已有 Pass 后核没有发生第二次 Pack 购买。应收金额以对应报价/合约或演示账本为准。 |
| A01–A05 · 两轮验收与证据 | 集成首轮、独立验收分别给候选完整 Git SHA、归档 SHA、7 个入口/制品指纹、夹具 hash、运行入口、A/B 钱包、实际 ID、报价及回执、逐屏截图和失败状态。两轮必须对上同一份归档与行为。后续只改运行器时核产品文件和归档一致。 |

历史钱包 Pass 对应哪只 Soul、旧付款如何承接，以及适用退款策略由产品与交易主责单独评估。迁移回执、授权和影响范围进入 R10，保留前代已确认的付款和权利记录。免费 Pack、Maker 资格及其他权益继续按各自协议。 [产品规则](https://github.com/redefine-digital-labs/soulidity-h5/blob/6942c3c54d2c2b8a7663789d860715e2a1765962/docs/ecosystem-roles/Soul-Pack-衣柜与交割.md)

## 回退审查

1. **回退候选的身份。** `7ff6408` 为旧规则 H5 参考制品。实际回退须核目标归档及入口指纹、部署标识、支持的数据版本与引入的新写入。官网生产回退目标沿其精确部署和最新读回单独确认。
2. **禁止向旧 H5 可写回退。** 本地重放两份精确 Git 提交的模型。旧版执行挂牌会清空实穿，执行新版挂牌的成交会清掉附加并把收纳和实穿实例留在卖家钱包。新版交付后的买家进入旧版可再次扣 4.00，生成钱包 Pass。旧版还会沿原未知请求把存量待结算付款写成钱包 Pass，原 Soul 拿不到 Pass。保留旧 H5 历史和新账本，禁止旧页面处理新版数据的付款、挂牌、成交或原请求查询。 [可复跑脚本](replay-pack-rollback.mjs) · [回退演练回执](pack-rollback-fa692e8.json)
3. **文案版本间的受控回退。** 用相同演示档案完全关闭 Chrome，在同一地址依次读取 `fbdcff8 → fa692e8 → fbdcff8`。买家持有、实穿件、收纳件、原 Pass 和两边历史回执均保持。切到 `fa692e8` 时，A 按原引用 `REQ-00125/1/1` 恢复另一只 Soul 的付款，只扣 4.00，作者加 3.90，协议加 0.10，买家余额和卖家成交收益保持。切回后可读原回执。回退到 `fa692e8` 会恢复旧文案，适用演示账本的受控恢复。 [双向切换与原交易回执](pack-copy-rollback-fbdcff8.json)
4. **统一候选的受控回退。** 同地址、同隔离演示档案冷切 `0d5e420 → 9b91ed4 → 0d5e420`，保留原付款、成交、Pass、两个衣柜实例和买家重新开启的橱窗。原钱包在回退版按原引用查证另一只 Soul 的 4.00 demo USDC 付款，成功一次。复核作者入账 3.90、协议 0.10、买家余额与卖家原成交收益均保持。前一橱窗版本将恢复旧购后文案。 [统一候选回退回执](pack-showcase-rollback-0d5e420.json)
5. **止写后的恢复。** 记录配置、原对象、余额、原请求和合法退出。发布运维与工程主责按 G11.03 从保留新状态的只读前端或向前修复继续。用两钱包复核相同 Soul、已购权益、穿戴与收纳、付款和撤销记录及合法退出，再签放行。正式官网的安全切换仍需原批准，以及当前合约、合法退出和真实钱包证据。
