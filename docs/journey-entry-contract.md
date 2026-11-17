# 18 个 H5 入口

入口数据以 `src/journey-scenes.json` 为准。链接格式为 `/?journey=<id>#<route>`，例如 `/?journey=17-component-trader#/so/market/components`。入口会连接该场景的演示钱包，之后页面内正常切换钱包与刷新都不会重新切回入口钱包。单个浏览器配置内所有场景共用同一账本，05 → 06、08 → 04、18 → 09 都可使用原资产继续。用独立浏览器配置走单角色首跑或点击 Demo controls → Reset demo 清空本地演示。

入口导航任务可从 JSON 生成链接及钱包/准备信息。验收应从最终的 `/journeys/index.html` 进入同一 H5 根路径。Role 06/16 的初始样例只用于干净账本，见 JSON 的 setup；不应覆盖或替代已有的 Product、访问报价和权限。
