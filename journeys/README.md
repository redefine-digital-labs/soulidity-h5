# 18 角色总入口

入口为同一 H5 的 `/journeys/index.html`。从现有 H5 的 **Demo guide → 18 role journeys** 或 **Role journeys → 18 role journeys** 可打开。使用 `npm run build` 编译 H5 和入口，或对已编译的 H5 运行 `npm run build:journeys`，再使用 `npm run serve`。本地从 `http://127.0.0.1:8751/journeys/index.html` 开始。

`catalog.mjs` 保存稳定的角色与步骤 ID、步骤钱包、操作、结果、目标图及交接。单屏链接如 `#05-item-author/pending`。交接链接携带来源步骤，进到下一位角色后仍能看到应沿用的对象和钱包。需要先创建的对象从当前演示账本的实际回执、市场或钱包继续。画面中的请求与资产编号属于各自的历史演示。

如果工作树已有全站任务的 `src/journey-scenes.json`，构建检查 18 个场景及其起点，并为角色起点生成 `/?journey=<id>#<route>`。步骤链接继续沿用当前浏览器账本，不附加场景参数。独立构建没有场景配置时，角色起点使用普通 H5 深链并显示手动切换的钱包。

## 同一 H5 包

- `dist/journeys/index.html`、`styles.css`、`viewer.js` 和 `catalog.json` 是运行入口所需文件。
- `dist/journeys/evidence/` 保存报告和画面。历史实跑与目标设计分别标注。产品和主题的指纹与第二轮记录匹配时，入口显示「第二轮复验通过」并附同源 `audit.html`。
- `dist/journeys/manifest.json` 包含入口版本、H5 构建和目录数据的 SHA-256、每个挂载文件的大小与哈希。
- `node qa/journey-entry.mjs` 默认检查端口 8877，可用 `JOURNEY_URL` 指定当前预览。输出各角色、步骤、交接、H5 路由和手机截图。候选产品的第二轮业务操作见 [独立复验](../docs/role-runs/integrated-audit-round-2.md)。

角色报告索引见 [18 个角色](../docs/role-runs/journeys.md)。
