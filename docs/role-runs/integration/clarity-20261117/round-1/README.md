# 统一 H5 清晰度首轮复验

冻结源码 `db14cf42a7fa2221bc79f2e297c6555d631cc19b`，归档 SHA-256 `b0b1c70a809b873ea5d34684948416549e051936ded6b53e3626f5bab9996c9a`，372 文件。首轮实际使用本归档重新解压后的服务 `http://127.0.0.1:52919/`，全部页面使用全新 Chrome 157 上下文。

22 项通过。1440、390 完整操作及 320 关键控制均覆盖；Pack 创建到购买、两钱包交易及衣柜动作在三种宽度均实际跑完。23 项模型测试、36 项门槛读回、17 角色／129 步／18 交接／47 H5 路由验证通过，页面错误为 0。 [机器报告](report.json) · [7 项 HTTP 指纹](http.json) · [模型检查](model.tap)

| 项 | 场景 | 结果 | 证据 |
| --- | --- | --- | --- |
| CL01 | 试穿不保存 | 通过 | [读回](wardrobe-390/readback.json) |
| CL02 | 穿上并保存 | 通过 | [读回](wardrobe-390/readback.json) |
| CL03 | 脱下放衣柜 | 通过 | [读回](wardrobe-390/readback.json) |
| CL04 | 取回钱包 | 通过 | [读回](wardrobe-390/readback.json) |
| CL05 | 四个区域可辨 | 通过 | [读回](wardrobe-390/readback.json) |
| CL06 | 原图与外观入口 | 通过 | [读回](recovery/results.json) |
| CL07 | 卖家交付清单 | 通过 | [读回](trade-390/result.json) |
| CL08 | 买家同一清单 | 通过 | [读回](trade-390/result.json) |
| CL09 | 旧报价和取回后改价 | 通过 | [读回](trade-390/result.json) |
| CL10 | 未连接钱包 | 通过 | [读回](gates/readback.json) |
| CL11 | 钱包没有 Soul | 通过 | [读回](pack/results.json) |
| CL12 | 只有不兼容 Soul | 通过 | [读回](gates/readback.json) |
| CL13 | 衣柜未启用 | 通过 | [读回](recovery/results.json) |
| CL14 | 不是当前持有人 | 通过 | [读回](pack/results.json) |
| CL15 | Soul 当前挂牌 | 通过 | [读回](gates/readback.json) |
| CL16 | 免费和内含 Pack | 通过 | [读回](gates/readback.json) |
| CL17 | 首次用户从市场创建后买 Pack | 通过 | [读回](pack/results.json) |
| CL18 | 双 Soul 资格隔离 | 通过 | [读回](pack/results.json) |
| CL19 | 买家接手直接续用 | 通过 | [读回](gates/readback.json) |
| CL20 | 有效穿戴延续与交割 | 通过 | [读回](revoked-sale/results.json) |
| CL21 | 卸下后拒绝重装 | 通过 | [读回](revoked-sale/results.json) |
| CL22 | 业务正文清楚且导航可用 | 通过 | [读回](entry/entry-checks.json) |

主创建路径从 Market 点入 Pack，创建后由回执返回原商品并预选同一 Soul。第二只 Soul 独立核验，单独 Pack 购买只绑定目标。门槛组合与历史 C03 使用明确夹具；它们从可见入口进入，夹具 sourceGit 和摘要留在冻结单。实际 UI 回归包括原穿戴交割、新发行拒绝、卸下后新装拒绝，以及取回钱包。

卖方与买方的形象、清单和回执使用同一历史快照；买家换装后原回执的文字、缩略图和合成人物像素保持一致。卖方挂牌费用 0.02，与成交收到 13.37 分列。Pack 购买 4.00、穿戴保存 0.02、收纳及取回 0.00 按原产品策略显示。旧确认在撤单、取回、改价重挂后失效，并提供重新核价入口。

首轮失败历史保留在 `../first/`：隐藏的预览响应控制需要先展开，截图断言需使用当前视口宽度。两项均为脚本适配，并保留原失败输出；统一冻结包的首轮没有产品失败。历史旧版 Pack 无衣柜恢复入口的修正见 04 交接。C03 新动作定位器的补充发生在冻结后，仅变更 QA 脚本，未变更源产品或静态制品。

这份报告只说明本地 H5 模拟账本。独立第二轮另行在同一归档执行；Sites 发布等待两轮通过。
