# Soulidity × Animacraft 全旅程 H5 里程碑

## h5-v1.5.0 · 核心产品体系成型

2026 年 11 月 19 日确认。后续细节设计、产品经理交接和回归验收都可以从这版开始。[固定发布页与可运行成品](https://github.com/redefine-digital-labs/soulidity-h5/releases/tag/h5-v1.5.0) · [当前在线 H5](https://animacraft-soulidity-full-journey-h5.hixiaopai.chatgpt.site/)

| 产品范围 | 此版可以演示的业务 |
|---|---|
| Soul 与 Soul Collection | 创建或导入 OC，持有人管理 Soul；创建系列、单个或批量发行成员，区分成员 Soul 与 Collection Right。 |
| 既有 NFT 接入 | Personal Join 给持有人已有的单个 NFT 增加 Soul 层，原 NFT 留在钱包。既有 NFT Collection 整系列转成 Soul 是产品范围中的一条路径，完整 H5 里仍待单独验收。 |
| Animacraft Maker 与 Pack | 作者发布版本，玩家确认后 mint；Pack 匹配已有 Soul 和 Maker 版本，购买后可反复打开，已解锁权益随 Soul 转售。 |
| 卡槽、衣柜与装备 | 自传 Soul 可由持有人永久开槽。Maker Soul 继承 mint 时的版本声明。原作者在该版本禁止的部位继续固定。玩家可试穿、确认装扮、卸下、取回可流通装备，再装到兼容 OC。 |
| Item 工坊与交易 | 作者从具体角色的槽或公开槽规格进入工坊，制作和发行 Item。最小流通单位为 Item with Style。出售 Soul 时核对穿戴、衣柜和 Pack；已取回钱包的 Item 留给卖家。 |

**下一阶段**以具体交互和规则细化为主；新增的产品方向是社区论坛的「世界观企划」板块。本次范围为使用演示钱包的 H5 产品原型，主网合约与真实交易按各自发布记录验收。

## 历次版本如何区分

| H5 记录 | Sites 版本 | 最适合回看什么 |
|---|---|---|
| 1.0–1.2，历史构建 | 1–3 | 从全旅程初版，到装备与 Pack 接入，再到衣柜开启后的永久性。 |
| 1.3，历史构建 | 4 | 恢复已有界面，按角色检查衣柜、Pack 和转售的组合。 |
| [h5-v1.3.1](https://github.com/redefine-digital-labs/soulidity-h5/tree/h5-v1.3.1) | 5 | Wayfinder 就地试穿，九角色审计使用的基线。 |
| [h5-v1.4.0](https://github.com/redefine-digital-labs/soulidity-h5/tree/h5-v1.4.0) | 6 | 游戏式装备交互和独立 Pack Studio。 |
| 中间迭代与角色验收 | 7–15 | 先接入公开槽、跨 OC 换装和 Pack 赠品，再接通 Pack 重进、装扮与转卖一致性，以及按 Soul 来源检查开槽权限。 |
| [h5-v1.5.0](https://github.com/redefine-digital-labs/soulidity-h5/releases/tag/h5-v1.5.0) | 16 | 汇总上述产品主线，补齐 Maker 作者发版与玩家 mint 前后的固定部位、可换装部位声明。 |

H5 标签用于找回整个平台原型；Sites 数字用于定位某次站点保存；Maker 的 V1、V2 属于作品发行版本。日常修订用提交和 Sites 版本追踪。以后确认新的阶段成果时，另建 H5 标签，并记录新增能力、验收证据、线上快照和可运行成品。

## 本版复验与复现

- [作者发版与玩家 mint 的桌面、手机两轮实拍](https://github.com/redefine-digital-labs/soulidity-h5/tree/3e84d8e/docs/role-runs/03-maker/archive-signal-20261119)
- [自传与 Maker 来源开槽限制](https://github.com/redefine-digital-labs/soulidity-h5/tree/3e84d8e/docs/role-runs/09-resale/wardrobe-source-20261119)
- [Wayfinder 转卖时外观和钱包 Item 的两轮核对](https://github.com/redefine-digital-labs/soulidity-h5/tree/3e84d8e/docs/role-runs/09-resale/wayfinder-20261119)
- GitHub 验收提交为 `3e84d8eaff69c0f76be78ec25e02b406fbe92629`，Sites 16 的源码提交为 `f9da2ac4a1a992a31289286c8d3e7afe8d58b990`。两者的 `src` 树相同。归档时 42 项自动化测试通过。
- 发布附件 `soulidity-h5-v1.5.0.zip` 包含站点托管提交中全部 508 个静态运行文件，逐文件校验通过。下载后解压，在含 `dist` 的目录运行 `python3 -m http.server 8751 --bind 127.0.0.1 --directory dist`，打开 `http://127.0.0.1:8751/`。已从解压包实际打开 Creator Studio 和 Wayfinder 衣柜。
