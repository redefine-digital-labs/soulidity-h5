# H5 清晰度独立第二轮通过

候选2的 CL01–CL22 全部通过。首轮与独立第二轮使用同一归档。独立验收从新 Chrome 上下文运行，主要连续旅程从正常市场、My Souls 和 Manage 按钮进入，覆盖 1440、390 和 320 px。[逐项机器结果](report.json) · [首轮交付与摘要](round-2-gate.json)

| 冻结信息 | 读回 |
| --- | --- |
| 产品源码 | c3d332edac88f84b0260119f76fe4c850c588214 |
| 归档 SHA-256 | 877042ce1081daa91b5f02164cd7048a5b6a84fff5b8a14052dfc8445298bdca |
| 文件数 | 372 |
| 独立解包入口 | http://127.0.0.1:8982/journeys/index.html |
| 浏览器 | Chrome 157.0.8103.79 |
| 运行前后校验 | 逐文件归档和7项 HTTP 指纹一致 |

[冻结清单](freeze.json) · [完整文件清单](archive-files.json) · [运行前](round-2-integrity.json) · [运行后](round-2-integrity-after.json) · [全部任务退出码](job-status.json)

## 五项结果

- **动作与区域**。Try on 保持完整账本不变。Wear and save 经费用确认写入当前实穿，刷新保持。Remove to wardrobe 把同一 Item 移到 Soul 收纳。Return to wallet 改回钱包归属，交付清单排除该件。实穿、收纳、钱包和试穿各有清楚状态，三宽度关键按钮可操作。
- **原图与搭配**。原封面、当前穿戴、私有搭配和公开橱窗入口通过。保存私有引用保留当前穿戴和 Item。Try on saved outfit 只生成未保存预览，Wear and save 再确认实际穿戴，私有库保持原记录。
- **买卖确认**。角色形象、随 Soul 的 Pack、实穿、收纳、取回件、总价与费用在双方确认页可核对。精确 ID、Pass 和修订可展开。旧报价在撤单、取回、改价后拦截，重核新清单后成交。成交历史在买家改变穿戴后保留原文字与图像。
- **原因与下一步**。未连接、无 Soul、错 Maker、错版本、衣柜未启用、固定槽、错持有人和挂牌分别提示。三宽度共36项门槛检查通过。免费领取金额0，内含策略先取得 Maker access，付费 Pack 按指定 Soul 单独购买。
- **Pack 连续旅程**。从 Pack 去兼容 Player 创建，再由完成回执回到原 Pack 与新 Soul。Pack 独立付款后进入同一衣柜试穿、保存、刷新。第二只 Soul 无借用原 Pass。买家继承同一 Soul 后直接使用原 Pass。

## 对象、费用和恢复

首次用户主路径在1440与390 px从空上下文进入。卖家为 Market Buyer，买家为 OC Owner。Complete 的 REQ-00101 创建 SOUL-00102，两个阶段0.04与0.06 demo USDC。REQ-00103单独购买 PACK-ARCHIVE，产生 PASS-00104，金额4。首次保存 REQ-00105 费用0.02。ITEM-BODY-B 的穿戴 REQ-00108、卸到收纳 REQ-00109 各0.02，取回 REQ-00110 费用0。ITEM-GEAR-C 收纳 REQ-00111 费用0。挂牌 REQ-00112 费用0.02，REQ-00113 以14成交。取回的 Body 留在卖家钱包，Gear 收纳与原 Pack 实穿随 SOUL-00102，买家直接打开衣柜续用。[完整11笔请求、对象和回执](first-user/results.json)

三宽度的交易恢复路径使用原种子 SOUL-DEMO-TINY，卖家为 OC Owner，买家为 Market Buyer。原 Pack 购买 REQ-00101 产生 PASS-00102。旧报价 REQ-00114 因撤单、取回和改价失效，重核新挂牌 REQ-00117 后由 REQ-00118 以14成交。卖家到账合计13.37，其中卖方净额12.67、作者版税0.70，挂牌费用0.02单列。ITEM-00111 已取回并排除，实穿 ITEM-BODY-B、Pack Gear 及收纳 ITEM-GEAR-C 随行。[交易读回](seller-390/result.json) · [过期报价](seller-390/stale-quote-blocked.png) · [恢复新报价](seller-390/stale-quote-recovered.png)

买家改变穿戴后，REQ-00118 的原文字、形象、封面和完整历史快照摘要逐项相同。[前后 SHA-256](history/history-equality.json)

CL06 使用三宽度分别保存私有搭配 REQ-00101，存储与库更新各0.02。改变当前 Gear 后打开原搭配，Try on saved outfit 不改变账本。Wear and save 的 REQ-00104 费用0.02，恢复原搭配实穿，原私有库保持一致。[实际读回](private/results.json) · [未保存预览](private/390-saved-outfit-preview-only.png) · [确认后穿戴](private/390-saved-outfit-worn-after-save.png)

历史 C03 使用原夹具，sourceGit 为05c0cea16454531ff5a633e914e33830e9aaf287，夹具 SHA-256 为cbd72300bba24f5cd4e9ea6f7b61bfed3ea958b6b3367ba1207cbe34aa4349f9。PRODUCT-00102 撤销后，ITEM-00105 的有效实穿跨 SOUL-DEMO-TINY 的 REQ-00110 成交延续。卸下前提示重装受限，卸到收纳后拦截重装，取回钱包仍可完成，新发行拦截。[访客与C03完整读回](visitor-revoked/results.json) · [三宽度卸下读回](wardrobe-390/readback.json)

## 逐项索引

| 编号 | 场景 | 第二轮 | 实际证据 |
| --- | --- | --- | --- |
| CL01 | 试穿不保存 | 通过 | [读回](first-user/results.json) |
| CL02 | 穿上并保存 | 通过 | [读回](first-user/results.json) |
| CL03 | 脱下放衣柜 | 通过 | [读回](first-user/results.json) |
| CL04 | 取回钱包 | 通过 | [读回](first-user/results.json) |
| CL05 | 四个区域可辨 | 通过 | [读回](wardrobe-390/readback.json) |
| CL06 | 原图与外观入口 | 通过 | [读回](private/results.json) |
| CL07 | 卖家交付清单 | 通过 | [读回](seller-390/result.json) |
| CL08 | 买家同一清单 | 通过 | [读回](history/result.json) |
| CL09 | 旧报价和取回后改价 | 通过 | [读回](seller-390/result.json) |
| CL10 | 未连接钱包 | 通过 | [读回](first-user/results.json) |
| CL11 | 钱包没有 Soul | 通过 | [读回](first-user/results.json) |
| CL12 | 只有不兼容 Soul | 通过 | [读回](gates/readback.json) |
| CL13 | 衣柜未启用 | 通过 | [读回](gates/readback.json) |
| CL14 | 不是当前持有人 | 通过 | [读回](gates/readback.json) |
| CL15 | Soul 当前挂牌 | 通过 | [读回](gates/readback.json) |
| CL16 | 免费和内含 Pack | 通过 | [读回](gates/readback.json) |
| CL17 | 首次用户从市场创建后买 Pack | 通过 | [读回](first-user/results.json) |
| CL18 | 双 Soul 资格隔离 | 通过 | [读回](pack/results.json) |
| CL19 | 买家接手直接续用 | 通过 | [读回](first-user/results.json) |
| CL20 | 有效穿戴延续与交割 | 通过 | [读回](visitor-revoked/results.json) |
| CL21 | 卸下后拒绝重装 | 通过 | [读回](visitor-revoked/results.json) |
| CL22 | 业务正文清楚且导航可用 | 通过 | [读回](entry/entry-checks.json) |

## 手机与前后对照

| 范围 | 前 | 独立二轮后 |
| --- | --- | --- |
| 衣柜动作与分区 | [原衣柜390](../../candidate-1/round-2/before/wardrobe-390.png) | [试穿390](wardrobe-390/03-preview-only.jpg) · [实穿320](wardrobe-320/05-wearing-not-duplicated.jpg) |
| 卖家确认 | [原确认390](../../candidate-1/round-2/before/seller-review-390.png) | [交付清单390](seller-390/03-final-listing.png) · [费用390](seller-390/03-final-listing-fees.png) |
| 买家确认 | [原确认390](../../candidate-1/round-2/before/buyer-review-390.png) | [同一清单390](seller-390/05-buyer-confirmation.png) · [关键动作320](history/buyer-action-after-320.jpg) |
| 无Soul与连接门槛 | [原提示390](../../candidate-1/round-2/before/pack-no-soul-390.png) | [无Soul390](gates/390-no-soul-after.jpg) · [错版本320](gates/320-wrong-version-after.jpg) |
| Pack连续旅程 | [原市场390](../../candidate-1/round-2/before/market-packs-390.png) | [回原Pack390](first-user/390-returned-to-original-pack.jpg) · [另Soul资格320](pack/320-07-second-soul-requires-access.jpg) |
| 私有搭配动作 | [候选1错误动作](../../candidate-1/round-2/private-action-finding/390-misleading-saved-outfit-action.png) | [候选2先试穿390](private/390-saved-outfit-preview-only.png) · [实际保存后](private/390-saved-outfit-worn-after-save.png) |

基线 before 图来自0d5e420原样产品的角色夹具与直接路由，用于界面对照。候选2 after 图全部来自本轮独立解包服务。主要首次用户流程使用正常按钮导航，负门槛显式使用 initialState 变化夹具，历史撤销使用原C03夹具。

## 证据范围与历史

目录导航检查17角色、129步、18交接、47路由，320和390 px通过。当前专项运行器重新验证CL01–CL22业务流程，模型23项通过，页面错误0。[目录](entry/entry-checks.json) · [模型](model.log)

候选1的CL06实际失败、两次首次用户定位器超时、视图基线迁移断言失败及通用旧脚本过期选择器均保留。候选2全22项在新归档重新执行，专项任务退出码全部0。通用旧脚本的原失败记录继续留档，完整17角色业务全量重跑仍有该脚本的历史失败记录。[候选1历史](../../candidate-1/round-2/README.md)

独立第二轮期间产品src与dist没有修改。history运行器只增加摘要输出，完整原始产物索引及收录证据摘要在相应JSON。[Google台账22项单元格及范围保留读回](sheet-readback.json)已完成，原生界面读取超时，视觉排版检查仍待完成。正式真钱包验收依用户要求继续等待前端、SDK、合约和发布依赖。
