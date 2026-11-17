# 10 · Soul 工作台、内容维护与展示

2026-11-09（莫斯科时间）。范围为 E03、S08、W13、W14、C01、C12、C13、C14。子编号挂回原父编号，用于标识具体情境和验收路径。判断是否拆分以权限、对象、费用、可操作按钮、可恢复状态和交付结果的差异为准。

- [可点击样机](http://127.0.0.1:8861/prototype/index.html#E03.01/1) · [分镜入口文件](prototype/index.html) · [完整逐屏旅程](journeys.md)
- [状态覆盖、不可达与同屏关系](coverage.md) · [第一轮自审和 H5 截图](audit-1.md)
- [H5 集成需求、台账登记与独立复验交接](handoff.md)

样机用 `#子编号/屏序号` 定位，例如 [冷重开后四视图](http://127.0.0.1:8861/prototype/index.html#W13.01/4)、[公开 Showcase 草稿](http://127.0.0.1:8861/prototype/index.html#W14.01/1)、[Sprite 访客读回](http://127.0.0.1:8861/prototype/index.html#C13.03/2)。页面顶部可切情境或步骤。产品画面里的按钮通向相应审阅、结果或拒绝页。样机用真实 H5 画材与主题，角色和请求为隔离示例。场景状态由地址栏复现，实际持久化与授权以 H5 审计和独立生产证据为准。

在角色工作树启动样机：

```sh
python3 -m http.server 8861 --bind 127.0.0.1 --directory docs/role-runs/10-oc-grow/ecosystem-v2
```

![设计样机 · 同一区域切原成图、当前和已保存搭配](screens/design-four-views.png)

![设计样机 · 匿名访问明确选定的 Showcase 快照](screens/design-showcase.png)

旧报告仍可单独打开。[原任务旅程](../journey.md) · [此前冻结候选报告](../rerun-integrated-2026-11-09.md)

## 2026-11-17 接续

[53 项验收清单映射](coverage.md#2026-11-17--53-项验收清单映射) · [新增分镜](journeys.md#2026-11-17-接续分镜) · [冻结 H5、历史行为与实拍](continuation-2026-11-17.md) · [集成接续条件](handoff.md#2026-11-17--接续状态)

## 产品重启轮 · 当前规则

从[原上传回执](prototype/index.html#S08.08/1)、[付费 Pack](prototype/index.html#W13.11/1)或[双钱包交割](prototype/index.html#S08.09/1)打开当前稿。按精确 Soul ID 查工作台、装备归属、内容及展示资格。[双钱包执行单、清单映射和补验证据](pack-restart-2026-11-17.md)
