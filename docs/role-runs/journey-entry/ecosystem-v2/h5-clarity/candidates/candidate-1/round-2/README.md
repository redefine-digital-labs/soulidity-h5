# 候选1独立第二轮

本候选暂缓放行。21 项通过，CL06 失败。产品为 db14cf42a7fa2221bc79f2e297c6555d631cc19b，归档 SHA-256 为 b0b1c70a809b873ea5d34684948416549e051936ded6b53e3626f5bab9996c9a，共 372 文件。独立入口为 http://127.0.0.1:8981/，首轮通过报告与前后归档读回均已保存。

## CL06 私有搭配动作

实际保存私有搭配后进入 View，详情按钮仍写 Apply to Soul，说明承诺一次钱包交易。1440、390、320 px 点击后均进入 Try-on preview 与 Not saved，账本完整不变，仍需 Wear and save 才会确认实际穿戴。这处动作语义需要修正并重新冻结复验。[实际读回](private-action-finding/results.json) · [动作截图](private-action-finding/390-misleading-saved-outfit-action.png) · [点击后](private-action-finding/390-apply-only-enters-unsaved-preview.png)

保存私有引用本身通过。每次两阶段各 0.02 demo USDC，当前穿戴、Item 归属、封面及公开橱窗均不变。原封面、当前穿戴、私有入口和持有人开关橱窗三宽度通过。[私有搭配读回](views-saved/results.json)

## 已完成的场景

首次用户在 1440 和 390 px 从正常市场进入 Pack，经兼容 Player 创建 SOUL-00102，再从完成回执返回原 Pack，购买 PASS-00104。Complete 两阶段 0.04 与 0.06，Pack 独立收费 4。Wear and save 及 Remove to wardrobe 各 0.02，Return to wallet 与 Move to wardrobe 为 0。ITEM-BODY-B 取回卖家钱包，ITEM-GEAR-C 收纳随行，REQ-00113 以 14 成交后新持有人直接续用原 Pass。[完整请求与截图摘要](first-user-retry-2/results.json)

三宽度的买卖恢复使用 SOUL-DEMO-TINY，卖家 OC Owner、买家 Market Buyer。旧报价 REQ-00114 在撤单、取回和改价后被拦截，重核 REQ-00117 的新挂牌后 REQ-00118 成交。卖方到账合计 13.37，挂牌费用单列 0.02。ITEM-00111 留在卖家钱包，PASS-00102、实穿 Body、Pack Gear 与收纳 Gear 随同一 Soul。[交易读回](seller-390/result.json)

买家改变穿戴后，原成交文字、形象、封面和完整历史快照的 SHA-256 全部保持一致。[前后摘要](history-verified/history-equality.json)

门槛夹具在三宽度共 36 例，分别覆盖未连接、无 Soul、错 Maker、错版本、衣柜未启用、固定槽、挂牌、错持有人、免费、内含、取得兼容 Soul 和继承 Pass。普通首次用户路径使用页面按钮，门槛路径显式使用夹具。[门槛读回](gates/readback.json)

历史 C03 保留 sourceGit 05c0cea16454531ff5a633e914e33830e9aaf287 与原夹具摘要。PRODUCT-00102 撤销后，ITEM-00105 的有效实穿跨 REQ-00110 成交延续；卸下时提示重装受限，收纳后重装拦截，仍可取回钱包，新发行拦截。[交割读回](revoked-sale/results.json) · [卸下读回](wardrobe-390/readback.json)

目录检查覆盖 17 角色、129 步、18 交接和 47 路由，320 与 390 px 导航通过。模型测试 23 项通过。[目录](entry/entry-checks.json) · [模型](model.tap)

## 失败历史与证据边界

首次用户运行器曾因 details 的嵌套定位器和 Pack/Pass 合并文本的 exact 匹配超时，两次现场均保留。修正定位后从空上下文整条重跑通过。视图运行器曾把初始持久化状态与模型迁移后状态直接比较，已保存原差异，改用冻结 upgradeState 的标准基线后重跑通过。

旧通用角色脚本中仍有过期按钮定位器，原失败保存在 integrated。其已通过的访客流程作为衣柜启用和公开橱窗状态证据。CL01–CL22 的实际依据为本报告逐项列出的当前专项运行器，完整角色业务全量重跑仍有旧脚本失败记录。[逐项结果](report.json) · [运行器](runners/README.md)

before 目录来自既有 0d5e420 原样产品的角色夹具和直接路由截图，仅用于前后视觉对照。after 证据由本轮独立归档服务重新执行。完整原始产物与 SHA-256 索引保存在 raw-artifacts.json，Git 收录选定截图和完整机器结果。

真钱包验收依用户要求等待工程及发布依赖。此处费用均为 H5 演示账本。Google 台账单元格与格式可读回，原生界面读取超时，视觉排版检查仍待完成。
