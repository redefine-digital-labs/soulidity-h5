# 运行器记录

主入口运行器在本目录上四级的 replay-first-user.mjs，视图补充在 replay-views.mjs。冻结角色运行器以 db14cf4 为来源。round2-buyer-history 仅修改导入并在已有摘要一致断言之后保存 history-equality.json。round2-integrated 含首轮提供的 C03 当前按钮定位适配，正文产品与 dist 的 diff 为空。

first-user-initial.mjs 保留第一次定位器失败时的脚本。两次首次用户定位器失败、一次视图基线断言失败和通用角色脚本过期定位器的原结果均在相应子目录。first-user-retry-2 与 views-saved 完整重跑通过。

辅助运行器从独立解包服务 http://127.0.0.1:8981/ 读取同一归档。原始全部产物摘要见 ../raw-artifacts.json，报告保存选定前后截图与完整机器读回。
