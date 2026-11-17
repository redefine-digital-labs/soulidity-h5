# 角色 11 · 新规则冻结复验与修复验证

2026-11-17（莫斯科时间）。本轮复验对象为集成冻结提交 `fa692e894aa3e8ac562912f68478d678920de0a7`，规则基线 `6942c3c`。归档 SHA-256 为 `f3c874086a654c85add32692402f0603e16638cb7681260b6c750a99bcdc452c`。从该归档独立解包到 18842，应用、主题、角色入口及目录、清单、生态入口及目录均返回 HTTP 200，七项文件散列与冻结记录相符。应用 SHA-256 为 `d46ba3e3a9fda10750becf9acf6043ffb57df8dab7919bfe00f0cfd2fabb23e0`。各使用独立的 1440 × 960 与 390 × 844 Chrome 会话，从角色目录点 **打开 H5 起点**。320 × 760 补查成交后衣柜原封面和卸装按钮。[冻结角色入口](http://127.0.0.1:18842/journeys/index.html#11-oc-import) · [构建指纹与回执](freeze-fa692e8-evidence/run.json)

| 范围 | 原冻结包结果 |
| --- | --- |
| J09 / U05 / U06 · S03.03、.04、.08 | 导入错误会清空旧文件、姓名、简介、封面及 Living Content，仍保留可点击的 Continue。待上传有效文件时仍无法越过。有效 JSON 从错映射恢复后可发行；发行前预览只显示最终角色及文件名，缺逐项映射。多行 CSV 仍在没有选行提示的情况下读取第一条，第二条不可见。[多行 CSV 冻结实拍](freeze-fa692e8-evidence/01-csv-silently-first-390.jpg) |
| J09 · 原交易 | 0/2 取消并恢复 `REQ-00101`。确认 0.04 存储后模拟已签未知。刷新保留 `REQ-00101/2/1`，Market Buyer 无查询权限，切回 OC Owner 查询原签名后收 0.06。最终就此请求发行一个 `SOUL-00102 / STATE-00102`。 |
| J02 / C06 / J07 / C07 · 同对象交割 | 原持有人启用衣柜并保存 Amber。挂牌只读、撤单复写、重新挂牌及成交均保留 Amber。卖家和买家两份清单一致，但把 Amber signal 显示成 `style-…`。买家收同一对象后读到导入来源、映射、人格、记忆和原穿戴，实际换 Teal 并刷新。旧 owner 失去管理与私密读取权。同买家访问不匹配母版的 `PACK-ARCHIVE` 无购买入口。[卖方确认](freeze-fa692e8-evidence/03-seller-delivery-1440.jpg) · [买方确认](freeze-fa692e8-evidence/04-buyer-same-delivery-1440.jpg) · [首次进衣柜](freeze-fa692e8-evidence/05-buyer-inherited-amber-390.jpg) |

## 供集成使用的两份补丁

两份补丁均在 `fa692e8` 的原始源码树验证可应用。角色工作树仅提交补丁、证据和文档。集成可在自己的检出应用以下补丁，并使用最终完整构建执行原流水线。

1. [导入门禁、CSV 与映射预览](patches/01-import-source-and-review.patch) 更新 `src/creation.jsx` 与角色 11 集成脚本。空源、解析中和坏档时禁用上传步骤的 Continue。单角色 CSV 须恰有一条数据行、列数匹配且列头非空不重复。多行给出拆分后重传的动作。预览使用原 Meta 组件显示源键、映射目标、最终值和 Skip。编辑后值标明覆盖，由用户单独提供的值显示无映射来源，最终请求仍按既有字段序列化。
2. [交割清单的穿戴名称](patches/02-wardrobe-delivery-names.patch) 更新 `src/trade.jsx` 与 `src/main.jsx`。用原 Soul 的槽和绑定来源解析样式名，交割 Item 用快照名称和 ID，Pack 按同源及槽解析对应样式。源记录缺失时保留显示原引用。成交判定、原请求快照和签前数据结构继续使用原 ID。

两份补丁合并的隔离构建 app.js SHA-256 为 `c0ec89aae11f40b64235f2d9c196233e213e6b307b568d759dd3c868d73f4869`，目录和素材沿用早期角色入口。1440 与 390 都验证多行 CSV 拒绝、单行 CSV 能映射、JSON 错映射纠正、坏档重开仍禁用、预览标注编辑后的简介、同一原签名恢复。卖家和买家确认里都读到 **Lantern signal · Amber signal**。买家确认换成 Teal 后重开原成交回执，仍读到该次交付时的 Amber。独立 Item 与 Pack 的交割名称解析仍需由相应主责样本回归。[补丁读回](import-patch-evidence/run.json) · [390 CSV 拒绝](import-patch-evidence/01-multi-row-csv-blocked-390.jpg) · [390 映射预览](import-patch-evidence/02-mapping-review-390.jpg) · [1440 交割清单](import-patch-evidence/03-readable-seller-delivery-1440.jpg)

本轮证明现有冻结件上的角色 11 主线、缺陷与修复构建行为。A04 仍需共享集成纳入补丁后用新冻结包复跑，再由独立验收统一登记。付费 Pack 正例、独立装备交割和历史准入撤销使用其他主责的兼容样本。同源旧对象的 S04 写入和旧交易查询仍依赖真实的原对象、操作及权限证据。
