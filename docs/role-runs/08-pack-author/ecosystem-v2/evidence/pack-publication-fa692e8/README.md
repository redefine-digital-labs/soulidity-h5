# Pack Studio 发布交接复验

冻结 H5 `fa692e894aa3e8ac562912f68478d678920de0a7` 的两轮业务和独立证据已登记在验收分支 `5945b4538034ec433ba64531729498d98b11fa52`。两轮的归档 SHA-256 同为 `f3c874086a654c85add32692402f0603e16638cb7681260b6c750a99bcdc452c`，HTTP `app.js` 同为 `d46ba3e3a9fda10750becf9acf6043ffb57df8dab7919bfe00f0cfd2fabb23e0`。两轮 08 的读回均为 `PACK-00102 → PASS-00106 → SOUL-00104`，该流程从精确 V1 Studio 发布并在另一个钱包新建的 V1 Soul 实穿。买卖 C01、错版本 C02、按 Soul 购买 C04 和撤销 C03 分别有正式冻结证据。[两轮冻结验收](https://github.com/redefine-digital-labs/soulidity-h5/blob/5945b4538034ec433ba64531729498d98b11fa52/docs/role-runs/journey-entry/ecosystem-v2/evidence/frozen-fa692e8/README.md)

额外回归检查发布回执是否同屏列 Maker / 版本，并从 **Open buyer page** 打开同一商品。原冻结构建能通过 **Open Pack release** 到详情，仍需在详情读版本。我们把源码归档到独立目录，以相同构建命令做前后对照。[结果、请求与响应指纹](results.json)

| 独立目录对照 | 读回 |
|---|---|
| 原 `fa692e8`，HTTP app `d46ba3e3…` | 发布成功，`REQ-00101` 显示 Pack ID。新增的 V1 回执断言未通过，页面缺买家直达动作。[冻结回执](baseline-receipt.png) |
| 同源码叠加 [回执补丁](../../pack-publication-receipt.patch)，HTTP app `d5e5998b…` | 1440、390 均从回执读回 `MAKER-TINY · V1`，按钮到 `#/so/pack/PACK-00102`。无兼容 Soul 时受限，Player 完成后为同一 V1 Soul 买 Pass、打开衣柜并实际穿戴。[桌面回执](patched-receipt-1440.jpg) · [手机回执](patched-receipt-390.jpg) · [手机穿戴](patched-wardrobe-390.jpg) |
| 补丁回归 | 04 Player、18 买卖和 C03 历史装配在桌面通过，20 项模型测试通过。 |

在独立 checkout 检出 `fa692e8`，用 `git apply` 应用 [断言补丁](receipt-replay.patch)，运行 `npm run build` 并通过 8991 端口提供 `dist`。用以下命令先复现原回执缺字段。再应用回执补丁并重新构建，另设输出目录复跑。默认宽度 1440，设 `PACK_REPLAY_WIDTH=390` 可执行手机业务路径。

```sh
PREVIEW_URL=http://127.0.0.1:8991/ JOURNEY_QA_OUTPUT=/tmp/pack-receipt-readback \
  node qa/journey-integrated.mjs 08-pack-author
```

回执补丁和断言已核对可应用到集成分支。叠加构建的额外结果单独留档，方便合入后做指纹变更回归。
