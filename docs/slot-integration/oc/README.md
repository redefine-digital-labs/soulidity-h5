# 自传 OC 持有人 · 完整 H5 验收

从完整 H5 的 [My Souls](http://127.0.0.1:8979/#/so/mine) 进入。两轮各使用独立浏览器上下文和当前 H5 的 OC Owner 演示钱包。下面的图片均为操作时截取的浏览器视口。购买和签名使用原型内的模拟交易。

| 步骤 | 桌面浏览器，1440 × 980 | 手机视口，390 × 844 | 验收条件 |
| --- | --- | --- | --- |
| 1. 找到入口，上传 OC | My Souls → Equipment slots，返回 → Create Soul，选择现有完整立绘 | 同样入口，创建时选择分层外观 | 可以进入槽目录并返回。上传、裁切封面并提交 soul.md、memory.md 后，在 My Souls 能找到自己新建的 Soul |
| 2. 开启衣柜 | Manage → Set up wardrobe → Use current Soul cover as base。[复用已有立绘](cover-cover-reused.jpg) | 在创建流程直接打开 Enable Soul wardrobe。[创建时开槽](layered-setup.jpg) | 桌面以同一 Soul ID 追加衣柜。手机一次创建即有衣柜。两轮都实际拦截尺寸错误的装备图 |
| 3. 设置自己的槽并试穿 | 添加 Signal slot 和两个同画布 PNG，确认启用，打开 Wardrobe，选择 Signal amber → Wear and save。[设置](cover-setup.jpg) · [保存后的衣柜](cover-wardrobe.jpg) | 同样执行换装，刷新后读回。[保存后的衣柜](layered-wardrobe.jpg) | 合成图层和已穿款式刷新后保持。桌面裁切后的封面是 1024 × 1024。为了使用 TINY 的 800 × 800 规格，本轮在提交前选回同一立绘的 800 × 800 原图 |
| 4. 分享或采用一个槽 | Share slot specification → Cancel，检查仍然私有，再分享。Adopt a public specification → TINY V1 Gear → 确认。[采用时试穿](cover-adopt.jpg) | 同样执行并回到规格页检查版本。[手机采用预览](layered-adopt.jpg) | 只共享所选槽。采用后，OC 的 Maker 与版本保留；装备目标新增对 TINY V1 Gear 的兼容关系 |
| 5. 购买并穿上外部装备 | Find equipment → 市场 → ITEM-GEAR-C → Buy Component → View asset → 对应 OC 的 Wardrobe → Wallet items → Try on → Wear and save。[保存后的外部装备](cover-equipped-adopted-item.jpg) | 同样购买并进入此 OC 的正确槽。[手机保存结果](layered-equipped-adopted-item.jpg) | 钱包装备移入此 Soul 衣柜。试穿与当前画布有像素差异。保存后重开页面，画布逐像素等于试穿结果 |
| 6. 加槽并检查公开范围 | Add equipment slot → 上传 Companion 的参考图 → 保存。从原槽进入公开规格，切换 Market Buyer。[其他钱包眼中的规格](cover-public-slot.jpg) | 同样追加一个私有槽并切换钱包。[手机公开规格](layered-public-slot.jpg) | 原装备保持穿戴，追加槽默认私有。另一钱包可看到主动分享的 Signal slot 及其图层 |

[逐轮结果及构建 SHA-256](results.json) · [浏览器操作回放脚本](replay.mjs)

复跑时在仓库根目录执行 `node docs/slot-integration/oc/replay.mjs <完整 H5 的根网址> <截图输出目录>`。Chrome 可执行路径可用 `CHROME_PATH` 指定。
