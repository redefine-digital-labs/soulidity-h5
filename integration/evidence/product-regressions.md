# 客户端回归

Animacraft 冻结候选使用配套 Soulidity 运行全套客户端回归，结果如下。

```text
# tests 4617
# suites 0
# pass 4617
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 310905.282667
```

候选的原工作台、发售与铸造流程保留[浏览器实拍](../animacraft/docs/item-custody/)。原工作目录全套验证另计 4,605 项通过、10 项条件跳过、0 项失败，跳过原因及浏览器源码校验值见[原始结果](../animacraft/docs/item-custody/final-regression.json)。最终打包版单独复核铸造回执、公开赠送和持续集成配置及其子断言，14 项全部通过。

Soulidity 前端回归覆盖 23 套、480 个用例，全部通过，TypeScript 与生产构建通过。My Souls → Components → External 同时列出 Maker 与个人槽的装备，个人槽实例可从卡片按其编号进入工坊挂牌。[对应的私有客户端版本](https://github.com/redefine-digital-labs/soulidity-h5/commit/b05187b9d216ab01a9e9e217adf08dcfb40d27e5)。
