# C01 付费 Pack 后卖 Soul · 冻结 H5 独立补验

2026-11-17 08:14:51–08:14:58（莫斯科时间），Chrome 157.0.8103.79。从原归档重新解包，用独立回环端口启动。归档共 350 个文件，SHA-256 为 `a3da3f8687fd4df6978df1bedf869e307644f21635953165efcde01891457181`，七项文件指纹匹配。产品提交 `7ff640852ada1efd62ec36f37b5b1da9411e75ae`，测试脚本提取自 `39cf780718ec17b8869bb4d0079d481a59cd60c9`，两者在 `src/` 和 `dist/` 无差异。[归档校验](archive-readback.json) · [运行退出状态](status.json)

从角色 18 的站内起点分别用新 Chrome 进程和空账本跑两次。两次都是 OC Owner 卖、Market Buyer 买，挂牌价为 14.00 demo USDC。

| 卖方 Pack 状态 | 挂牌与成交 | 独立结论 |
| --- | --- | --- |
| M01.05 只买 Pass | 无附加回执。挂牌 REQ-00107，成交 REQ-00108。挂牌前后均未附加 PACK-ARCHIVE。 | 通过。[挂牌前](purchased/C01-pack-state-before-listing.jpg) · [买家实装及刷新](purchased/C01-buyer-reopened-and-equipped.jpg) · [卖家提款回执](purchased/18-soul-seller-outcome.png) · [结果](purchased/results.json) |
| M01.06 已附加未穿戴 | 附加 REQ-00103，挂牌 REQ-00108，成交 REQ-00109。Gear 从未选择 Pack 样式，Pack 定义保留到挂牌，成交后清除。 | 通过。[挂牌前](attached/C01-pack-state-before-listing.jpg) · [买家实装及刷新](attached/C01-buyer-reopened-and-equipped.jpg) · [卖家提款回执](attached/18-soul-seller-outcome.png) · [结果](attached/results.json) |

两笔成交均交付同一 SOUL-DEMO-TINY 和原 Maker V1 来源。卖家继续持有 PASS-00102 与独立 ITEM-BODY-B，并各提取 13.37 demo USDC。买家从 Owned → Manage 打开仍已开启的衣柜，确认旧装备和附加清理，实装 Phantom Scope B，刷新仍可读回。三个 Pack 状态的模拟 H5 二审由本次两条与先前的 M01.03 实穿路径共同覆盖。[M01.03 冻结 H5 实跑](../product/results.json) · [M01.03 买家实装](../product/C01-buyer-reopened-and-equipped.jpg)

复跑参数为 `C01_PACK_STATE=purchased` 或 `C01_PACK_STATE=attached`，用同一冻结归档的回环入口设置 `PREVIEW_URL`，两条 `JOURNEY_QA_OUTPUT` 分开，执行 `node qa/journey-integrated.mjs 18-soul-seller`。模拟 H5 的验收覆盖已齐。生产交割、退款及旧资格延续仍由 R04 按实际部署规则核验。
