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

两份补丁合并的隔离构建 app.js SHA-256 为 `c0ec89aae11f40b64235f2d9c196233e213e6b307b568d759dd3c868d73f4869`，目录和素材沿用早期角色入口。1440 与 390 都验证多行 CSV 拒绝、单行 CSV 能映射、JSON 错映射纠正、坏档重开仍禁用、预览标注编辑后的简介、同一原签名恢复。卖家和买家确认里都读到 **Lantern signal · Amber signal**。买家确认换成 Teal 后重开原成交回执，仍读到该次交付时的 Amber。[补丁读回](import-patch-evidence/run.json) · [390 CSV 拒绝](import-patch-evidence/01-multi-row-csv-blocked-390.jpg) · [390 映射预览](import-patch-evidence/02-mapping-review-390.jpg) · [1440 交割清单](import-patch-evidence/03-readable-seller-delivery-1440.jpg)

### 兼容 Pack 和 Item 的名称回归

独立验收已在原 `fa692e8` 完成 Pack 与 C03 两轮业务验证。显示补丁复跑用同一归档副本，只替换为上述 app.js。复用 `fa692e8` 的 `qa/journey-integrated.mjs 18-soul-seller C03` 和独立验收的 320px 收纳脚本，在挂牌、买方报价与成交回执读取 `Soul delivery` 区域的 Paid Packs、Wardrobe Items 和 Current appearance 三行，对照下列名称和清单状态。各用例使用新的浏览器上下文。[原冻结包两轮结果](https://github.com/redefine-digital-labs/soulidity-h5/blob/5945b45/docs/role-runs/journey-entry/ecosystem-v2/evidence/frozen-fa692e8/README.md)

- **C01，1440px。** 卖方挂牌、买方报价和买家换装后重开的 `REQ-00122` 原回执均显示 **Archive Expedition Pack · PASS-00104**、**Arctic Vanguard B · ITEM-BODY-B · Worn** 和 **Expedition Gear C · ITEM-GEAR-C · Stored**。成交穿戴显示 Pack 样式和已穿 Item。原选件、已取回件及只试穿件的归属断言通过。[业务读回](import-patch-evidence/delivery-labels/c01-c03-worn.json) · [换装后重开的原回执](import-patch-evidence/delivery-labels/C01-historical-receipt-labels.jpg)
- **C03，390px 与 320px。** 历史撤销的 **06 C03 Revocation Signal · ITEM-00105** 实装时列为 Worn 并显示在 Current appearance。先卸下后交割的变体列为 Stored，Current appearance 保留原基础外观。两种报价和各自成交回执的名称、状态吻合。买家收原 Item，卸装后仍禁止重装。[390 买方报价](import-patch-evidence/delivery-labels/C03-buyer-worn-delivery.jpg) · [320 买方报价](import-patch-evidence/delivery-labels/C03-stored-buyer-quote-320.jpg) · [320 读回](import-patch-evidence/delivery-labels/c03-stored.json)

角色 11 的问题关闭仍需共享集成纳入补丁、用新版完整冻结包复跑并由独立验收登记。同源旧对象的 S04 写入和旧交易查询仍依赖真实的原对象、操作及权限证据。

## 独立复跑命令

准备集成同批交付的 `freeze.json` 与完整归档。核对归档 SHA-256，解到新目录，用回环端口提供静态页面。归档文件数和 HTTP 指纹也可用验收仓内的读取脚本校验。[验收归档校验脚本](https://github.com/redefine-digital-labs/soulidity-h5/blob/5945b45/docs/role-runs/journey-entry/ecosystem-v2/verify-dlc-freeze.py) · [本次归档校验](replay-evidence/archive-readback.json)

```sh
freeze_dir=/absolute/path/to/freeze
role11_site=$(mktemp -d)
(
  cd "$freeze_dir" &&
  jq -r '"\(.archiveSha256)  \(.archive)"' freeze.json | shasum -a 256 -c -
) &&
tar -xzf "$freeze_dir/preview.tar.gz" -C "$role11_site" &&
python3 -m http.server 18842 --bind 127.0.0.1 --directory "$role11_site"
```

另开终端，在角色仓库根目录用已安装的 Playwright 与 Chrome 运行。为三条用例使用全新的浏览器会话，并指定一个尚未建立的输出目录。

```sh
node docs/role-runs/11-oc-import/ecosystem-v2/replay-frozen.mjs \
  --freeze /absolute/path/to/freeze/freeze.json \
  --origin http://127.0.0.1:18842/ \
  --output /tmp/role11-next-freeze
```

脚本在打开浏览器前校对七项 HTTP 指纹，触达角色目录实际 H5 入口。JSON 线在 1440 与 390 完成换档、原请求、同 Soul 交割和回执再读，390 会话另在 320 检查衣柜按钮。CSV 线在 390 导出 1/2 未知请求，另开浏览器会话拒绝错钱包和错口令，再恢复、查询、发行并读回原映射及内容。任一失败返回 1，业务结果与截图写入 `--output`。原 `fa692e8` 的 JSON 主线完整跑完并记录四项失败，CSV 冷恢复通过。[复跑脚本](replay-frozen.mjs) · [原包复跑](replay-evidence/fa692e8.json) · [冷恢复原请求](replay-evidence/csv-recovery-restored-original-request-390.jpg) · [CSV 发行后读回](replay-evidence/csv-recovery-readback-390.jpg)

补丁诊断在原归档的副本只替换 `app.js`，再给命令传 `--diagnostic-app-sha` 和实际新散列。报告标记 `isolated-app-override`。本次隔离构建三条均通过。正式候选使用自己的归档和清单直接执行。[隔离复跑](replay-evidence/isolated-patches.json)

## 两份补丁的完整构建回归

从 `fa692e8` 原始源码归档另解一份，依次应用两份补丁并执行 `npm run build`。打包整个 `dist` 再解包，以独立回环端口提供页面。使用验收脚本核对归档、352 个文件及七项 HTTP 指纹。与原冻结包逐文件比对，只有 `app.js` 和记录应用散列的 `journeys/manifest.json` 变化。两份补丁也在集成当前头 `7acdf16` 通过 `git apply --check`。[补丁散列、归档与目录读回](full-build-evidence/verification.json)

| 同一隔离归档的复跑 | 结果 |
| --- | --- |
| `npm test` | 20 项通过。 |
| `qa/journey-entry.mjs` 与 `qa/ecosystem-entry.mjs` | 核对 17 个角色、126 屏、47 个路由、14 处角色交接和 61 个生态情境。320 与 390 均核对所有角色入口，未记录浏览器错误。 |
| `qa/journey-integrated.mjs` | 17 条角色主线及历史撤销 C03 全部通过。包含 C01 的 Pack、穿戴和收纳交割，以及角色 11 导入门禁和映射断言。[业务回执](full-build-evidence/integrated-journeys.json) |
| 角色 11 独立复跑命令 | 1440 与 390 的 JSON、同 Soul 交割，另有 390 CSV 冷恢复，三条均通过。报告标记 `isolated-full-build`。[角色 11 回执](full-build-evidence/role11-replay.json) |

这份结果用于集成合并前的完整构建回归。正式回填仍以集成发布和独立验收任务消费的同一新版完整冻结包为准。
