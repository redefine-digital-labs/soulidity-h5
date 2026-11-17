# 08｜Pack 创作、发布与控制权 · 生态旅程第二版

[打开可点击原型](index.html#B02.06/1) · [分支覆盖和验收状态](coverage.md) · [给集成与独立验收的交接](handoff.md)

从付费 Pack 新规则的发布和买家交接进入。左侧选择场景，画面右侧的动作推进到下一屏；分支按钮连接异常、恢复和接手。窄屏用顶部下拉选择。截图保持 H5 原界面；点「查看原始截图」可放大。没有实机画面的步骤使用原 H5 主题与 Gear 图层做可点击范围说明，明确标记为只读原型或模型说明。原型可从本地直接打开，无钱包连接、链上交易或服务依赖。GitHub 中可先下载该分支再打开 HTML。

**第一轮结论。** 已发布 H5 的外部 Pack 等待 Maker owner 准入。候选 H5 发布即生效，暂停只挡新领取或购买；同一钱包的已有 Pass 可继续在精确 V1 使用，实际完成了新 Soul，随后同 Soul 装备回读成功。原 Runtime 有更严格的准入、暂停、归档与控制权规则；本轮仅验证源码和设计原型，未把这些记为正式交易。第二轮待新集成候选冻结，由独立验收执行。

[付费 Pack 新规则和首次浏览器回放](paid-pack-2026-11-17.md)。下文的旧购买、停售和交割证据按各自构建归档。

## 版本与证据等级

| 层 | 精确基准 | 本轮可证明 |
|---|---|---|
| 全局台账 | `codex/ecosystem-role-atlas@0b3cfce9846f7b82834777f15490f33134bb15ab`；管理入口「全局角色与原型管理.md」 | 沿用 B01/B02/B03/B05/B06/B07/B09。B04 留给 06，B08 留给 04。 |
| 已发布 H5（L） | `05c0cea16454531ff5a633e914e33830e9aaf287`；发布记录 `cc5cf99` | 从该提交提取静态文件在独立浏览器新回放。旧版等待、买家门槛、Maker owner 的准入评审；未签审批，也未写已发布站。 |
| 候选 H5（C / M） | `ffcd748dfe6721bc7f5cddc31fbca86c6624b7b5`；同一归档的 `dist` 和 `src` | C 是实际 Chromium 操作与本地模拟账本；M 是该快照源码或模型执行。不是新的冻结集成包或生产。 |
| 原 Animacraft / Runtime（N / S） | 原冻结参考 `user-guide-confirmed-ui/baseline/ac-exact` 的 Maker/Pack 源码；白皮书 J11/J13/J17/J27；首发规格 V1-02、V1-06 | N 为合约/原实现可查的门槛，S 为规格、候选缺口或待产品确认。均无本轮链上写入。 |
| 生产证据 | 白皮书 E14/E15 以及各自引用的原 JSON | E14 的既有真钱包 Player/Complete、Violet 及 Pack 只读状态是历史证据；不推定本轮新 Pack 已发行、暂停、归档或转手。 |

实际响应文件 SHA-256：

| 文件 | 发布 H5 | 候选 H5 |
|---|---|---|
| `dist/app.js` | `7fffc3ae87fc4492d6b918b9573d908a128b7a6d795853acf499ec94b69873ca` | `baa621bac658a587326671a79878098cb67354c1b0baa445c1cf2c024c9186a2` |
| `dist/theme.css` | `abd7f55eee5c826bb9deb99ea711d56691e7c78c75e1e81ef43573265f3245b3` | `734d1e09169d080a4c8257116003ffcaa1bf64820fa728dd061ad3f92b614d46` |

本原型的 `assets/h5-theme.css` 是同一候选样式表；`assets/gear-c.png` 来自候选 `assets/layers/gear-c.png`，SHA-256 `775843f30f39d8907cdb743fdf9eebaf8b8ec08acd5c4a54654c20738fc6d715`。无替代图层。

## 站内操作与同对象交接

1. **作者。** `#/ac/maker/MAKER-TINY` → Expansion Pack → Open Expansion Pack Studio。可通过 `#/ac/packs/MAKER-TINY/v1` 显式钉住版本。选择 Gear Slot；固定 Face 只读。New Pack draft、上传实际 PNG、Save draft；刷新复选该 Style 后核对合成像素。Access & completion 分开设置一次访问、Complete 费、钱包免费次数与全局 cap；Review Pack publication 核对 Maker V1、Slot、Style 和条款。Publish Pack 进入 `#/request/REQ-00101`：存储 0.04、发布 0.04 demo USDC，各自确认。取消、拒签、失败、未知分流详见 B05。准备钱包及签名状态不随换钱包转移。
2. **发布出口。** 桌面候选 `REQ-00101` 最终生成 `PACK-00102`，作者 OC Owner、母版 Maker Creator。回执的 Open Pack release 到 `#/ac/pack/PACK-00102`；能读到准确版本的详情，回执自身缺该字段和明确买家直达动作。给 04 的交接契约是 **PACK-00102 / MAKER-TINY V1 / `#/so/pack/PACK-00102`**。这三项绑定同一发布。版本夹具另证明 V2 已发布后仍可绑定 V1：`PACK-00103` 出现在 `#/ac/player/MAKER-TINY/v1/PACK-00103`，V2 不列它。
3. **买家和持有人（04/B08）。** Market Buyer 在同一买家地址 Review Pack purchase；`REQ-00103` 一次扣 7.50 demo USDC，`PASS-00104` 属 buyer 钱包，绑定同 Pack 和 V1。My Pack access 回读；购买不会自动装备到已有 Soul。另一钱包 NFT Holder 没有 Pass；其 `REQ-00105` 因 offer revision 过期而失效。买家入口与创作入口是同一对象的不同页面。
4. **暂停、续用、恢复。** OC Owner 在同一 Pack Pause new purchases，`REQ-00106` 0.02；Pack 仍 Published。NFT Holder 无法新领/买，Market Buyer 回读同一 Pass，打开 `#/ac/player/MAKER-TINY/v1/PACK-00102`，Show Pack Styles → Atlas Visor → Export & Complete。首次 Pack Fee 0；仍有 Player 模拟存储和创建步骤。Player Complete `REQ-00107` → Open in Soulidity → `#/so/soul/SOUL-00108`，刷新回读，buyer Pack 用量为 1。Resume `REQ-00109` 0.02；旧买家请求只能 Review updated quote，归档的是旧请求，无确认付款或 Pass。
5. **同 Soul（07）。** 恢复销售后，仍以原 Buyer 打开 `#/so/wardrobe/SOUL-00108/PACK-00102`。新 Soul 的 Complete 已附加同一 Pack，无须再 Attach；Choose slot for this Style → Unequip Gear → 选 Atlas Visor → Review & apply look → Review equipment request。装备请求 `REQ-00111` 0.02；刷新读回 revision 3，原始配方与 wallet Pass 不变，Complete 用量仍为 1。卸下也是独立装备变更；不以此证明另一只既有未附加 Soul 已完成 Attach。07 负责补齐未附加、非 owner、挂牌及转手锁场景。Owned 卡遵循现有管理与挂牌入口；此旅程没有新增卡片动作，也没有关闭 Wardrobe。

ID 是各浏览器夹具的本地模拟值。桌面主线、移动官方、历史发布版分别从空库开始，可能生成相同字符串；**只在桌面主线内部连接 Pass、Soul 与衣柜**。移动 390 px 另核对 Maker Creator 发布、错误钱包、免费领取入口；历史版桌面另核对外部发布等待。没有把不同夹具的对象拼成同一次交接。

## 规则分层

| 状态变化 | 候选 H5 `ffcd748` | 所读原 Runtime v8 |
|---|---|---|
| 外部 Pack 可买前置 | 已发布可组装母版 + 精确兼容 Slot；作者签完即 Published。旧等待状态迁移至 Published。 | Pack 构建、封存后由当前 Maker Root Admin 按 Registry revision 准入；SEALED → ACTIVE，保留语义 ID。06 管理准入。 |
| 暂停购买 | 只变 `offerPaused` / `offerRev`；既有 Pass / 派生资格可继续按其额度使用。 | `ACTIVE → PAUSED`；有效准入和 ACTIVE 是新 Pass、新样式选择与相关证明的门槛。恢复须仍获准入。 |
| Included with Maker | 精确 Maker 版本访问权派生 Pack access；公开免费母版也可派生。正常 UI 不单发 Pass，另有提交校验缺口。 | Core 精确 `MakerAccessPass` 通过后从 ACTIVE Pack 另发 PackPass。 |
| 撤销准入 | 旧请求退役；无 Pack 撤销 UI。旧请求 archived 不是 Pack archived。 | Registry CAS 将记录撤销；不覆写 Pack、Pass，旧语义 ID 不能按该入口再准入。 |
| 归档 Pack | 无 Pack 归档动作；独立 Item Product 的 Archive 不能代替。 | ACTIVE 或 PAUSED → ARCHIVED，终态。已存在的凭证/作品/回执保留原引用；新发放、选样或证明关停，不能从旧成果可读推断可重新解密、渲染或证明。 |
| 转让控制 | 权限查 `pack.creator`；没有独立控制对象、买卖入口或转让流程。 | 精确 release + Cap，校验当前 owner/epoch 和收件地址；Pack 与 Cap ID 不变，owner 切换、epoch +1。Maker、已发 Pass、版本、配额和历史成果不改。 |
| 转让后的收入 | 本地 demo 收益只说明这次模拟交易。 | Pack Treasury 对象不换，当前精确 Cap 控制未提余额的合规提款；已提资金和历史回执不移动。是否存在付费控制权交易另验。 |

原生参考可定位到 `docs-center-content.js` 的 Pack / Maker 权限页，以及 `maker-v8-pack-lifecycle.js`、`maker-v8-pack-controller.js`。`runtime_v8.move` SHA-256 `3f4dc15af214f6777cfd42306e596ef5a9e64c07db9535fab842bbb21e6745dd`：约 1591/1876 创建封存，1892 移交，1909/1955 准入与撤销，1983–2007 生命周期，2009–2079 Pass，2388 提款，3734/3779/4203/5509 选择及证明门槛。原文档有 v5 Maker 控制者变更后的准入 epoch 规则；所读 v8 Registry/CAS 行为独立记录。未核对部署 ABI 前，不能把 v5 的规则嫁接到 v8，或把候选的免审批视为链上政策。

## 复跑

在能读取两个提交的 H5 checkout 根目录运行。下列只提取 `dist` 与模型文件到临时目录，不切换分支、不部署；在另一个终端运行复验命令。若 8798 已被占用，换空闲端口并设 `PACK_H5_URL`。

```sh
audit_dir=$(mktemp -d)
mkdir -p "$audit_dir/web/baseline" "$audit_dir/web/candidate" "$audit_dir/model"
git archive 05c0cea16454531ff5a633e914e33830e9aaf287 dist | tar -x -C "$audit_dir/web/baseline"
git archive ffcd748dfe6721bc7f5cddc31fbca86c6624b7b5 dist | tar -x -C "$audit_dir/web/candidate"
git archive ffcd748dfe6721bc7f5cddc31fbca86c6624b7b5 src qa package.json | tar -x -C "$audit_dir/model"
python3 -m http.server 8798 --bind 127.0.0.1 --directory "$audit_dir/web"
```

从 H5 checkout 根目录（可加载 Playwright）执行。默认用 Playwright Chromium；可用 `PACK_CHROME` 指定本机浏览器。用 `PACK_SCREEN_OUT` 输出到新目录，保留提交截图。脚本核对 app SHA、拒绝外网请求，并读取浏览器本地演示账本。

```sh
run=docs/role-runs/08-pack-author/ecosystem-v2/evidence
node "$run/browser-replay.mjs" desktop
node "$run/browser-replay.mjs" mobile
node "$run/browser-replay.mjs" versions
node "$run/browser-replay.mjs" baseline
node "$run/model-replay.mjs" /path/to/temporary/model
```

结果：[候选桌面](evidence/desktop.json) · [候选移动](evidence/mobile.json) · [版本/断开钱包](evidence/versions.json) · [旧发布版](evidence/baseline.json) · [模型组合与负例](evidence/model-replay.json)。候选归档的 `node --test qa/model.test.mjs` 19 项全部通过；补充模型 12 个访问×使用组合执行了真实模拟结算，并单列一个合成请求缺口。首轮审计不替代独立复验。

[原型导航复验](evidence/prototype.json)：1440 和 390 各走全部子场景的 100 个步骤，检查主动作跳转、截图加载、无横向溢出、控制范围输入和跨分支回链。[`prototype-screens`](prototype-screens/) 保存回放界面和 Archive 只读设计的两个尺寸；[`screens`](screens/) 只存 H5 实机截图。

[2026-11-17 续审](continuation-2026-11-17.md)补充 `7ec8ccf` 上的实际买卖及双向使用、V2 发布后的 V1 旧 Soul、已购未选时的 Complete 报价，以及 Pack 准入撤销后清除与重选的源码边界。
