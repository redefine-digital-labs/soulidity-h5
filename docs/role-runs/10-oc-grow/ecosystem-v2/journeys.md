# 10 · 逐条旅程与可点击分镜

每个按钮都链接到可打开的画面。预览为样机，H5 证据与能力边界见[覆盖](coverage.md)和[第一轮审计](audit-1.md)。画面以 SOUL-00102 为贯穿用例，具体钱包、来源和持有期由每步状态给出。

## E03 · 找回已有 Soul

### E03.01 · Owned 正常找回

正确钱包，当前持有，索引已显示资产。 默认钱包为 **OC Owner**。站内从 **My Souls → Owned / Activity** 进入。依据标记为 **H5**。[打开样机起点](prototype/index.html#E03.01/1)

| 屏 | 钱包和画面 | 操作、权限与费用 | 按钮与下一屏 |
| --- | --- | --- | --- |
| [E03.01/1](prototype/index.html#E03.01/1) | OC Owner · My Souls | Owned 显示来自同一钱包的资产。 | **Manage** → [E03.01/2](prototype/index.html#E03.01/2) · **Sell** → [S08.03/4](prototype/index.html#S08.03/4) |
| [E03.01/2](prototype/index.html#E03.01/2) | OC Owner · Wayfinder · Field Journal | 已读回同一 Soul 与当前持有人，可进入该对象的管理页。 | **Wardrobe** → [W13.07/1](prototype/index.html#W13.07/1) · **Memory** → [C01.02/1](prototype/index.html#C01.02/1) |
**使用结果** 以同一 ID 打开工作台，选择内容或衣柜。

**反向与恢复** 列表没出现时，按确切 ID 或原收据找回。

**验收** 卡上动作只含 Manage 和 Sell / Manage listing。

### E03.02 · 确认成功，Owned 仍未索引

原回执已确认且带 Soul ID，同一钱包，Owned 暂未显示。 默认钱包为 **OC Owner**。站内从 **My Souls → Owned / Activity** 进入。依据标记为 **只读依据＋设计**。[打开样机起点](prototype/index.html#E03.02/1)

| 屏 | 钱包和画面 | 操作、权限与费用 | 按钮与下一屏 |
| --- | --- | --- | --- |
| [E03.02/1](prototype/index.html#E03.02/1) | OC Owner · My Souls | 原请求已确认。Owned 仍在等待索引。 | **Open by Soul ID** → [E03.02/2](prototype/index.html#E03.02/2) · **查看原请求** → [E03.03/2](prototype/index.html#E03.03/2) |
| [E03.02/2](prototype/index.html#E03.02/2) | OC Owner · Open by Soul ID | 从回执复制 ID。查询对象和当前持有证明。 | **查询 Soul** → [E03.02/3](prototype/index.html#E03.02/3) · **查无对象／服务故障** → [E03.04/1](prototype/index.html#E03.04/1) |
| [E03.02/3](prototype/index.html#E03.02/3) | OC Owner · Wayfinder · Field Journal | 找到了已确认的原对象。保留「索引待更新」提示，可以从工作台继续。 | **打开内容** → [C01.01/1](prototype/index.html#C01.01/1) · **返回 My Souls** → [E03.01/1](prototype/index.html#E03.01/1) |
**使用结果** 以原 ID 打开已经存在的同一 Soul。

**反向与恢复** 若只知道原请求而未确认，先查原请求。

**验收** 确认成功待索引和空持仓分开，按 ID 只读核验且不重复发行。

### E03.03 · 关页后恢复原确认

手上有原请求或摘要，确认结果未知。 默认钱包为 **OC Owner**。站内从 **My Souls → Owned / Activity** 进入。依据标记为 **H5／恢复交互**。[打开样机起点](prototype/index.html#E03.03/1)

| 屏 | 钱包和画面 | 操作、权限与费用 | 按钮与下一屏 |
| --- | --- | --- | --- |
| [E03.03/1](prototype/index.html#E03.03/1) | OC Owner · Saved request · REQ-00101 | 关闭标签页后从 Saved requests 打开原尝试。确认未知时只查询。 原请求＝REQ-00101；动作＝创建 Soul · 查询阶段；已确认＝存储 0.04 demo USDC。 | **Query original transaction** → [E03.03/2](prototype/index.html#E03.03/2) · **切错钱包** → [E03.03/3](prototype/index.html#E03.03/3) |
| [E03.03/2](prototype/index.html#E03.03/2) | OC Owner · Create Soul · Success | 同一原请求查到成功，结果带回新 Soul。 原请求＝REQ-00101；Soul ID＝SOUL-00102；状态＝已确认；索引可能延迟。 | **按原 ID 打开** → [E03.02/2](prototype/index.html#E03.02/2) |
| [E03.03/3](prototype/index.html#E03.03/3) | Market Buyer · Switch to the preparing demo wallet | 当前钱包无权访问原尝试。切到准备请求的钱包后仍查询 REQ-00101。 | **切回原钱包** → [E03.03/1](prototype/index.html#E03.03/1) |
**使用结果** 查询到原收据并打开其返回的 Soul ID。

**反向与恢复** 仍未知继续查同一摘要。失败只重审原意图，已付阶段单独记录。

**验收** 结果未知不能假定持仓；错钱包不可继续；每次恢复都使用原编号。

### E03.04 · ID 无效、未找到或读源不可用

打开按 ID 找回，输入可能无效或查询不可靠。 默认钱包为 **OC Owner**。站内从 **My Souls → Owned / Activity** 进入。依据标记为 **设计**。[打开样机起点](prototype/index.html#E03.04/1)

| 屏 | 钱包和画面 | 操作、权限与费用 | 按钮与下一屏 |
| --- | --- | --- | --- |
| [E03.04/1](prototype/index.html#E03.04/1) | OC Owner · Open by Soul ID | 核对网络及原 Soul ID。可分别检查格式错误、可信未找到和读取故障。 | **验证无效格式** → [E03.04/2](prototype/index.html#E03.04/2) · **查询有效但不存在的 ID** → [E03.04/3](prototype/index.html#E03.04/3) · **模拟读取中断** → [E03.04/4](prototype/index.html#E03.04/4) |
| [E03.04/2](prototype/index.html#E03.04/2) | OC Owner · ID 格式无效 | 从原回执重新复制 ID。没有发出查询。 | **改正 ID** → [E03.02/2](prototype/index.html#E03.02/2) |
| [E03.04/3](prototype/index.html#E03.04/3) | OC Owner · 该网络未找到对象 | 在当前可信查询中未找到该 ID。可检查其他网络或回执中的类型。 | **核对 ID 与网络** → [E03.02/2](prototype/index.html#E03.02/2) |
| [E03.04/4](prototype/index.html#E03.04/4) | OC Owner · 暂时无法读取对象 | 保留原 ID。查询服务无结果，尚不能判定对象是否存在。 | **重查同一 ID** → [E03.02/2](prototype/index.html#E03.02/2) · **查原回执** → [E03.03/1](prototype/index.html#E03.03/1) |
**使用结果** 能纠正输入、切网络或保留原 ID 重查。

**反向与恢复** 服务不可用期间保留原请求，不把未知判成资产不存在。

**验收** 格式无效不发查询，正确网络查无该对象与 RPC 故障分别呈现。

## S08 · 管理已持有 Soul

### S08.01 · 直接持有与已验证托管

钱包直接持有，或在支持的谱系上验证对象、Kiosk／Account 和当前控制。 默认钱包为 **OC Owner**。站内从 **My Souls → Manage → Overview** 进入。依据标记为 **H5 直接／托管只读＋设计**。[打开样机起点](prototype/index.html#S08.01/1)

| 屏 | 钱包和画面 | 操作、权限与费用 | 按钮与下一屏 |
| --- | --- | --- | --- |
| [S08.01/1](prototype/index.html#S08.01/1) | OC Owner · Wayfinder · Field Journal | 直接持有的工作台。封面、Soul、State、来源和持有期可核对。 | **核对托管分支** → [S08.01/2](prototype/index.html#S08.01/2) · **Wardrobe** → [W13.07/1](prototype/index.html#W13.07/1) · **Skills** → [C14.01/1](prototype/index.html#C14.01/1) |
| [S08.01/2](prototype/index.html#S08.01/2) | OC Owner · Wayfinder · Field Journal | 托管路径已通过当前控制证明。此展示为同 ID 的托管分支，最终写能力仍由实际发布配置决定。 | **查看内容** → [C01.01/1](prototype/index.html#C01.01/1) · **托管待核对** → [S08.02/1](prototype/index.html#S08.02/1) |
**使用结果** 从 Manage 打开同一对象并看见可用能力。

**反向与恢复** 托管证明或 Gate 不成立时进入只读／阻断。

**验收** 展示所有者、托管与控制三项；Cap 不来自旧缓存，写入逐能力检查。

### S08.02 · 错网络或托管证明不足

有 ID 或历史凭证，网络、类型谱系、当前 Cap／控制关系之一未证。 默认钱包为 **OC Owner**。站内从 **My Souls → Manage → Overview** 进入。依据标记为 **只读依据＋设计**。[打开样机起点](prototype/index.html#S08.02/1)

| 屏 | 钱包和画面 | 操作、权限与费用 | 按钮与下一屏 |
| --- | --- | --- | --- |
| [S08.02/1](prototype/index.html#S08.02/1) | OC Owner · 当前托管关系待核对 | 对象可识别。尚未核对当前托管位置、Cap 与支持的谱系。 | **核对托管结果** → [S08.01/2](prototype/index.html#S08.01/2) · **检查错误网络** → [S08.02/2](prototype/index.html#S08.02/2) |
| [S08.02/2](prototype/index.html#S08.02/2) | OC Owner · 当前网络不匹配 | 以原回执中的网络和对象类型为准。切换后复用同一 ID。 | **切回原网络并重查** → [E03.02/2](prototype/index.html#E03.02/2) |
**使用结果** 保留同一目标并找到可重验的入口。

**反向与恢复** 换回确切网络，或者按任务 12 提供当前托管证明。

**验收** 不由列表、外观、旧 Cap 或相同名字推出写权限。

### S08.03 · 挂牌后仍能管理详情

持有人，衣柜永久启用，有当前挂牌。 默认钱包为 **OC Owner**。站内从 **My Souls → Manage → Overview** 进入。依据标记为 **H5**。[打开样机起点](prototype/index.html#S08.03/1)

| 屏 | 钱包和画面 | 操作、权限与费用 | 按钮与下一屏 |
| --- | --- | --- | --- |
| [S08.03/1](prototype/index.html#S08.03/1) | OC Owner · My Souls | 挂牌状态显示在卡片；两个入口分开。 | **Manage** → [S08.03/2](prototype/index.html#S08.03/2) · **Manage listing** → [S08.03/3](prototype/index.html#S08.03/3) |
| [S08.03/2](prototype/index.html#S08.03/2) | OC Owner · Wayfinder · Field Journal | 已挂牌时衣柜只读。交易由任务 18 处理，撤单后回原 ID 验当时的槽与装备。 | **View Wardrobe** → [W13.04/2](prototype/index.html#W13.04/2) · **打开交易页** → [S08.03/3](prototype/index.html#S08.03/3) |
| [S08.03/3](prototype/index.html#S08.03/3) | OC Owner · Manage listing | 核对挂牌对象与当前锁。撤单需从原挂牌重新审核，本预览展示交接。 挂牌对象＝SOUL-00102；交接＝18 · 卖家及结算；费用＝以当前挂牌动作报价为准。 | **查看撤单后同一 Soul** → [S08.01/1](prototype/index.html#S08.01/1) · **返回 My Souls** → [E03.01/1](prototype/index.html#E03.01/1) |
| [S08.03/4](prototype/index.html#S08.03/4) | OC Owner · Review Soul listing | 从未挂牌卡片的 Sell 进入。实际挂牌先核对卸装范围与交易前置，继续交任务 18。 挂牌对象＝SOUL-00102；报价＝以实际交易审阅为准；状态＝未挂牌 · 未提交。 | **返回同一 Soul** → [S08.01/1](prototype/index.html#S08.01/1) · **返回 My Souls** → [E03.01/1](prototype/index.html#E03.01/1) |
**使用结果** 从详情查看装备状态，从独立交易区处理挂牌。

**反向与恢复** 撤单后重新读装备、槽和库存。不会自动装回之前卸下的件。

**验收** 卡片 Manage / Manage listing 分流；挂牌禁用应用装备；独立核对其他内容权限。

### S08.04 · 前持有人与当前持有人

同一 Soul 已完成转移，持有期发生变化。 默认钱包为 **Former holder**。站内从 **My Souls → Manage → Overview** 进入。依据标记为 **H5 规则／跨角色复验待做**。[打开样机起点](prototype/index.html#S08.04/1)

| 屏 | 钱包和画面 | 操作、权限与费用 | 按钮与下一屏 |
| --- | --- | --- | --- |
| [S08.04/1](prototype/index.html#S08.04/1) | Former holder · Connect the current owner | 当前钱包没有此 Soul 的控制权。原交易记录按准备钱包核对。 | **查看旧期原回执** → [W13.06/1](prototype/index.html#W13.06/1) · **核对新持有人结果** → [S08.04/2](prototype/index.html#S08.04/2) |
| [S08.04/2](prototype/index.html#S08.04/2) | Market Buyer · Wayfinder · Field Journal | 同一对象，持有期 1。当前权限重新判定，旧搭配未交付。 | **检查新私有库** → [W13.06/2](prototype/index.html#W13.06/2) |
**使用结果** 前持有人只能查本人合法历史，新持有人按新持有期进入同一对象。

**反向与恢复** 查原转移回执或切到当前合法控制钱包。

**验收** Soul、原图与永久衣柜保留；旧授权和私有搭配不移交；已购内容按各自策略复核。

### S08.05 · 未开衣柜与永久开启

封面 Soul，未挂牌，具备兼容图层和启用资格。 默认钱包为 **OC Owner**。站内从 **My Souls → Manage → Overview** 进入。依据标记为 **H5**。[打开样机起点](prototype/index.html#S08.05/1)

| 屏 | 钱包和画面 | 操作、权限与费用 | 按钮与下一屏 |
| --- | --- | --- | --- |
| [S08.05/1](prototype/index.html#S08.05/1) | OC Owner · Wayfinder · Field Journal | 封面可用。衣柜尚未启用。 | **Set up wardrobe** → [S08.05/2](prototype/index.html#S08.05/2) |
| [S08.05/2](prototype/index.html#S08.05/2) | OC Owner · Set up wardrobe | 上传同尺寸 PNG，保留固定底图并为 Signal overlay 配一槽与默认款。 | **Review wardrobe setup** → [S08.05/3](prototype/index.html#S08.05/3) · **核对错尺寸** → [S08.05/6](prototype/index.html#S08.05/6) · **Back** → [S08.05/1](prototype/index.html#S08.05/1) |
| [S08.05/3](prototype/index.html#S08.05/3) | OC Owner · Review layer storage | 审阅同一 Soul、保留原封面及永久性。此阶段仅确认图层存储。 费用＝0.04 demo USDC；装备状态＝尚未创建。 | **确认图层存储** → [S08.05/4](prototype/index.html#S08.05/4) · **Back** → [S08.05/2](prototype/index.html#S08.05/2) |
| [S08.05/4](prototype/index.html#S08.05/4) | OC Owner · Create equipment state for this Soul | 图层存储已确认。最终确认后衣柜永久开启。 Soul ID＝SOUL-00102；费用＝0.06 demo USDC · 设备状态；已确认＝0.04 demo USDC · 图层存储；变更＝永久开启衣柜。 | **Approve and continue** → [S08.05/5](prototype/index.html#S08.05/5) · **Cancel review** → [S08.05/7](prototype/index.html#S08.05/7) |
| [S08.05/5](prototype/index.html#S08.05/5) | OC Owner · Wayfinder · Field Journal | 原 Soul、State、封面与持有期保留，显示永久开启。 | **Open Wardrobe** → [W13.07/1](prototype/index.html#W13.07/1) |
| [S08.05/6](prototype/index.html#S08.05/6) | OC Owner · Layer size mismatch | 部件样本为 32 × 32，固定底图画布为 800 × 800。替换文件后可继续，不生成确认请求。 | **换同尺寸图层** → [S08.05/2](prototype/index.html#S08.05/2) |
| [S08.05/7](prototype/index.html#S08.05/7) | OC Owner · Wardrobe setup · Review cancelled | REQ-00103 的存储阶段已确认。当前衣柜仍未启用，恢复从最终阶段继续。 原请求＝REQ-00103；确认进度＝1 / 2。 | **Resume original request** → [S08.05/4](prototype/index.html#S08.05/4) |
**使用结果** 确认后同一 Soul 有永久衣柜。

**反向与恢复** 存储已付但未完成时从原请求续；错误图层在草稿修正。

**验收** 只有装备状态确认后才启用；没有关闭/回退入口。

## W13 · 私有搭配

### W13.01 · 两套搭配、冷重开并实际应用

已启用衣柜且未挂牌，兼容同一私有 Maker V1，已两次换装。 默认钱包为 **OC Owner**。站内从 **Soul → Wardrobe → Named loadouts** 进入。依据标记为 **H5 动作＋设计布局**。[打开样机起点](prototype/index.html#W13.01/1)

| 屏 | 钱包和画面 | 操作、权限与费用 | 按钮与下一屏 |
| --- | --- | --- | --- |
| [W13.01/1](prototype/index.html#W13.01/1) | OC Owner · Wardrobe | 当前为 Teal。第一套是 Amber，第二次换装后可命名当前。 | **Save current loadout** → [W13.01/2](prototype/index.html#W13.01/2) · **已保存 · 冷重开** → [W13.01/3](prototype/index.html#W13.01/3) |
| [W13.01/2](prototype/index.html#W13.01/2) | OC Owner · Save current loadout | 当前装备修订 3。先核私有存储，再核库更新。 存储＝0.02 demo USDC；库更新＝0.02 demo USDC；变更＝仅增加引用 Teal Patrol。 | **确认两阶段并重开** → [W13.01/3](prototype/index.html#W13.01/3) · **取消／待查** → [W13.01/7](prototype/index.html#W13.01/7) |
| [W13.01/3](prototype/index.html#W13.01/3) | OC Owner · Wardrobe · 冷重开 | 打开同一 Soul 和持有期，私有名称需由当前钱包解锁。 | **Unlock private loadouts** → [W13.01/4](prototype/index.html#W13.01/4) · **错误钱包** → [W13.06/1](prototype/index.html#W13.06/1) |
| [W13.01/4](prototype/index.html#W13.01/4) | OC Owner · Named loadouts | 可在同一预览中读回原图、当前和两套存档。选择 Amber 后进入实际差异审阅。 | **Apply to Soul** → [W13.01/5](prototype/index.html#W13.01/5) · **管理引用** → [W13.02/1](prototype/index.html#W13.02/1) · **资格不满足** → [W13.04/1](prototype/index.html#W13.04/1) |
| [W13.01/5](prototype/index.html#W13.01/5) | OC Owner · Review equipment changes | 复核同一 Soul、私有 V1、当前修订及槽差异。确认才会穿上。 槽位＝Signal overlay · Teal → Amber；装备修订＝3 → 4；应用费＝0.02 demo USDC。 | **确认应用** → [W13.01/6](prototype/index.html#W13.01/6) · **Back** → [W13.01/4](prototype/index.html#W13.01/4) · **签后未知** → [W13.03/4](prototype/index.html#W13.03/4) |
| [W13.01/6](prototype/index.html#W13.01/6) | OC Owner · Wardrobe · 当前 Amber | 已应用旧存档，当前变为 Amber。原图仍可单独查看，两个引用可继续读。 | **回工作台** → [S08.01/1](prototype/index.html#S08.01/1) |
| [W13.01/7](prototype/index.html#W13.01/7) | OC Owner · Save current loadout · Review cancelled | REQ-00109 仍在。可恢复原阶段，已确认存储不重付。 原请求＝REQ-00109。 | **Resume original request** → [W13.01/2](prototype/index.html#W13.01/2) · **签后未知** → [W13.01/8](prototype/index.html#W13.01/8) |
| [W13.01/8](prototype/index.html#W13.01/8) | OC Owner · Save current loadout · Result unknown | 查询同一私有库更新请求，确认后再开库核对引用。 原请求＝REQ-00109。 | **模拟查到确认** → [W13.01/3](prototype/index.html#W13.01/3) |
**使用结果** 原图、当前和两套存档各自可读。旧搭配实装后仅装备修订变化。

**反向与恢复** 冷开先核 owner/持有期再解锁；Apply 先重验槽、资格、锁和修订。

**验收** 切视图无写入，确认后装备 3→4，原成图与库修订相同。

### W13.02 · 改名与删除引用

已解锁两套搭配，装备仍穿 Amber，库头为修订 2。 默认钱包为 **OC Owner**。站内从 **Soul → Wardrobe → Named loadouts** 进入。依据标记为 **H5**。[打开样机起点](prototype/index.html#W13.02/1)

| 屏 | 钱包和画面 | 操作、权限与费用 | 按钮与下一屏 |
| --- | --- | --- | --- |
| [W13.02/1](prototype/index.html#W13.02/1) | OC Owner · Named loadouts | Amber Archive / Teal Patrol。选择对应引用管理。 | **Rename Amber Archive** → [W13.02/2](prototype/index.html#W13.02/2) · **Delete Teal Patrol** → [W13.02/4](prototype/index.html#W13.02/4) |
| [W13.02/2](prototype/index.html#W13.02/2) | OC Owner · Rename saved look | 保留旧引用 ID、装备修订和选择内容。 | **Save name** → [W13.02/3](prototype/index.html#W13.02/3) · **Cancel rename** → [W13.02/1](prototype/index.html#W13.02/1) |
| [W13.02/3](prototype/index.html#W13.02/3) | OC Owner · Rename loadout | 本次只变名称为 Amber Field Notes。 引用＝LOOK-00107 · 仍绑定装备修订 2；费用＝0.02 + 0.02 demo USDC。 | **确认后查看删除审阅** → [W13.02/4](prototype/index.html#W13.02/4) · **查原改名请求** → [W13.02/6](prototype/index.html#W13.02/6) |
| [W13.02/4](prototype/index.html#W13.02/4) | OC Owner · Delete loadout | 删除 Teal Patrol 对应的库引用；确认后读回当前装备。 引用＝LOOK-00110 · Teal Patrol；费用＝0.02 + 0.02 demo USDC。 | **确认删除** → [W13.02/5](prototype/index.html#W13.02/5) · **Back** → [W13.02/1](prototype/index.html#W13.02/1) |
| [W13.02/5](prototype/index.html#W13.02/5) | OC Owner · Named loadouts · 读回 | 库中只剩 Amber Field Notes，当前装备仍是修订 4 的 Amber。 | **返回衣柜** → [W13.01/6](prototype/index.html#W13.01/6) |
| [W13.02/6](prototype/index.html#W13.02/6) | OC Owner · Rename loadout · Review cancelled | 原改名请求已确认存储，但名称还未更新。恢复后只续库头更新。 原请求＝REQ-00112；确认进度＝1 / 2。 | **Resume original request** → [W13.02/3](prototype/index.html#W13.02/3) |
**使用结果** 原引用 ID 改名，另一引用删除。原图和当前装备均可读回。

**反向与恢复** 每次使用独立原请求；未知先查询，库头冲突后重审。

**验收** 改名与删除各只变库头；删除存档不卸装，不删除素材。

### W13.03 · 取消、明确失败、签后未知

存在衣柜或库更新的原请求，目标 Soul 和钱包可验证。 默认钱包为 **OC Owner**。站内从 **Soul → Wardrobe → Named loadouts** 进入。依据标记为 **H5／候选分阶段**。[打开样机起点](prototype/index.html#W13.03/1)

| 屏 | 钱包和画面 | 操作、权限与费用 | 按钮与下一屏 |
| --- | --- | --- | --- |
| [W13.03/1](prototype/index.html#W13.03/1) | OC Owner · Review equipment request | 按原请求确认。以下是三种可区分结果。 请求＝REQ-00111；审核＝Teal → Amber · 0.02 demo USDC。 | **模拟取消** → [W13.03/2](prototype/index.html#W13.03/2) · **模拟明确失败** → [W13.03/3](prototype/index.html#W13.03/3) · **模拟签后未知** → [W13.03/4](prototype/index.html#W13.03/4) |
| [W13.03/2](prototype/index.html#W13.03/2) | OC Owner · Review cancelled | 没有提交该阶段。先前已付阶段保留。 | **Resume original request** → [W13.03/1](prototype/index.html#W13.03/1) |
| [W13.03/3](prototype/index.html#W13.03/3) | OC Owner · Confirmed failure | 原结果明确失败，装备仍是修订 3。保留原错误和已确认阶段。 | **Resume original request** → [W13.03/1](prototype/index.html#W13.03/1) · **库头已变化** → [W13.05/1](prototype/index.html#W13.05/1) |
| [W13.03/4](prototype/index.html#W13.03/4) | OC Owner · Result unknown | 已有签名引用。查原摘要，在得到明确结果前不可另签。 原请求＝REQ-00111；确认修订＝仍为 3。 | **Query original transaction** → [W13.03/5](prototype/index.html#W13.03/5) |
| [W13.03/5](prototype/index.html#W13.03/5) | OC Owner · Apply equipment · Success | 原摘要确认成功。回同一 Soul 读取修订 4。 原请求＝REQ-00111；新装备修订＝4 · Amber。 | **Return to original page** → [W13.01/6](prototype/index.html#W13.01/6) |
**使用结果** 确认失败可重审，同一未知摘要可查询，只有确认后读回新状态。

**反向与恢复** 只恢复原请求，已确认费用阶段不重复；冲突另走重新预检。

**验收** 未知不是失败；不能重发新请求、停用原记录或误显示成功。

### W13.04 · 历史引用能看，当前资格不足

可合法读取存档，但当前挂牌、实例另锁、来源版本不符或实时准入不可用。 默认钱包为 **OC Owner**。站内从 **Soul → Wardrobe → Named loadouts** 进入。依据标记为 **H5 规则／设计**。[打开样机起点](prototype/index.html#W13.04/1)

| 屏 | 钱包和画面 | 操作、权限与费用 | 按钮与下一屏 |
| --- | --- | --- | --- |
| [W13.04/1](prototype/index.html#W13.04/1) | OC Owner · Saved loadout · 历史引用 | 保留修订与来源。点击各阻断条件查看实际差异。 | **挂牌只读** → [W13.04/2](prototype/index.html#W13.04/2) · **实例锁在另一 Soul** → [W13.04/3](prototype/index.html#W13.04/3) · **来源不匹配** → [W13.04/4](prototype/index.html#W13.04/4) · **准入不可用** → [W13.04/5](prototype/index.html#W13.04/5) |
| [W13.04/2](prototype/index.html#W13.04/2) | OC Owner · Listed · equipment read-only | 可以核对原图与槽位。挂牌阻止新的装备应用。 | **Manage listing** → [S08.03/3](prototype/index.html#S08.03/3) |
| [W13.04/3](prototype/index.html#W13.04/3) | OC Owner · Item is equipped elsewhere | 具体实例在另一 Soul 的槽，先到原目标合法卸下。 Item＝ITEM-BODY-B；占用＝SOUL-DEMO-TINY · body。 | **回原槽并重新预检** → [W13.01/4](prototype/index.html#W13.01/4) |
| [W13.04/4](prototype/index.html#W13.04/4) | OC Owner · Bound release mismatch | 存档仍可查看，现有槽仅接受所绑定版本的合格来源。 Soul＝MAKER-00104 · V1；选用来源＝V2。 | **选择兼容的存档** → [W13.01/4](prototype/index.html#W13.01/4) |
| [W13.04/5](prototype/index.html#W13.04/5) | OC Owner · Current admission unavailable | 新装需要当前准入或对应 Pack 权利。旧安装的读回与合法卸下按对应 Runtime 规则。 | **核对历史／换合格选择** → [W13.01/4](prototype/index.html#W13.01/4) |
**使用结果** 历史引用与当前效果分开，提示可执行的退出或改选。

**反向与恢复** 按原因处理挂牌、外部锁、版本或权益；返回同一 Soul 重验。

**验收** 无法应用时不生成写入，不默认换物或解锁；已用与重新装分别判定。

### W13.05 · 库头冲突、空库与存储失败

读取或提交依赖准确 library revision、对象和 owner epoch。 默认钱包为 **OC Owner**。站内从 **Soul → Wardrobe → Named loadouts** 进入。依据标记为 **候选＋设计**。[打开样机起点](prototype/index.html#W13.05/1)

| 屏 | 钱包和画面 | 操作、权限与费用 | 按钮与下一屏 |
| --- | --- | --- | --- |
| [W13.05/1](prototype/index.html#W13.05/1) | OC Owner · Library revision changed | 请求针对修订 2，当前已是 3。查询旧请求，再使用新头重审。 预期＝2；实际＝3。 | **查询原改名请求** → [W13.02/6](prototype/index.html#W13.02/6) · **重读当前库** → [W13.01/3](prototype/index.html#W13.01/3) · **读源失败** → [W13.05/2](prototype/index.html#W13.05/2) |
| [W13.05/2](prototype/index.html#W13.05/2) | OC Owner · Private storage unavailable | 索引头仍存在；Blob 读取、租期或解密失败不能显示为空库。 | **重查同一库** → [W13.01/3](prototype/index.html#W13.01/3) · **核对合法恢复** → [C12.04/1](prototype/index.html#C12.04/1) |
| [W13.05/3](prototype/index.html#W13.05/3) | OC Owner · Named loadouts · 空库 | 当前钱包已解锁，存储读取成功，确实没有引用。 | **Save current loadout** → [W13.01/1](prototype/index.html#W13.01/1) |
**使用结果** 区分已解锁空库、读取失败和旧写请求冲突。

**反向与恢复** 查询原请求结果再按最新库重审；续期按真实报价和 Gate。

**验收** 空库不能从请求失败推断，重基不覆盖他标签写入。

### W13.06 · 错钱包、旧期回执与新库

同一 Soul 在新持有期，旧钱包仍持本人历史记录或加密包。 默认钱包为 **Former holder**。站内从 **Soul → Wardrobe → Named loadouts** 进入。依据标记为 **H5／候选边界**。[打开样机起点](prototype/index.html#W13.06/1)

| 屏 | 钱包和画面 | 操作、权限与费用 | 按钮与下一屏 |
| --- | --- | --- | --- |
| [W13.06/1](prototype/index.html#W13.06/1) | Former holder · Private loadouts restricted | 当前钱包与该 Soul 的持有期不匹配。仅可查询本钱包确有的历史请求。 | **查看合法历史** → [W13.06/3](prototype/index.html#W13.06/3) · **查看新钱包** → [W13.06/2](prototype/index.html#W13.06/2) |
| [W13.06/2](prototype/index.html#W13.06/2) | Market Buyer · Named loadouts · 新持有期 | 新持有人解锁后的空库。原图与永久衣柜仍绑定同一 Soul。 | **打开新期工作台** → [S08.04/2](prototype/index.html#S08.04/2) |
| [W13.06/3](prototype/index.html#W13.06/3) | Former holder · Previous ownership transactions | 前持有人查询原请求。历史收据仅描述当时行为。 原持有期＝0；当前持有期＝1；原请求＝REQ-00106。 | **返回公开资料** → [W14.02/1](prototype/index.html#W14.02/1) |
**使用结果** 旧记录仅用于查原意图；新持有人通过当前期解锁新库。

**反向与恢复** 连接合法钱包并重新校验 epoch；缺合法证明则停在可公开面。

**验收** 凭证/旧库不随买卖交割，不能通过备份绕过当前期权限。

### W13.07 · 先试穿替换再捕获当前

同一私有 V1 已开启衣柜，当前 Teal，存档库还没有引用。 默认钱包为 **OC Owner**。站内从 **Soul → Wardrobe → Named loadouts** 进入。依据标记为 **H5 动作＋设计布局**。[打开样机起点](prototype/index.html#W13.07/1)

| 屏 | 钱包和画面 | 操作、权限与费用 | 按钮与下一屏 |
| --- | --- | --- | --- |
| [W13.07/1](prototype/index.html#W13.07/1) | OC Owner · Wardrobe · Teal 当前 | 在可换槽选择候选 Amber。当前装备是修订 1。 | **Try Amber signal** → [W13.07/2](prototype/index.html#W13.07/2) |
| [W13.07/2](prototype/index.html#W13.07/2) | OC Owner · Wardrobe · 试穿 Amber | 对比当前和试穿。确认替换前仍穿 Teal。 | **Replace selected** → [W13.07/3](prototype/index.html#W13.07/3) · **Cancel try-on** → [W13.07/1](prototype/index.html#W13.07/1) · **资格不满足** → [W13.04/1](prototype/index.html#W13.04/1) |
| [W13.07/3](prototype/index.html#W13.07/3) | OC Owner · Wardrobe · Amber 已装备 | 当前修订 2，确认后才能把这套装备命名。 | **Save current loadout** → [W13.07/4](prototype/index.html#W13.07/4) |
| [W13.07/4](prototype/index.html#W13.07/4) | OC Owner · Save current loadout · Amber Archive | 两段确认只增加命名引用。回衣柜后可继续换装。 费用＝0.02 + 0.02 demo USDC；捕获修订＝2 · Amber。 | **确认保存** → [W13.07/5](prototype/index.html#W13.07/5) · **恢复原保存审批** → [W13.07/6](prototype/index.html#W13.07/6) |
| [W13.07/5](prototype/index.html#W13.07/5) | OC Owner · Wardrobe · 试穿 Teal | Amber Archive 已在库，当前仍穿 Amber。确认后回 Teal。 | **Replace selected** → [W13.01/1](prototype/index.html#W13.01/1) · **取消试穿** → [W13.07/7](prototype/index.html#W13.07/7) |
| [W13.07/6](prototype/index.html#W13.07/6) | OC Owner · Save Amber Archive · Review cancelled | 从第一套的原保存请求继续，确认前库里仍没有这套。 原请求＝REQ-00106。 | **Resume original request** → [W13.07/4](prototype/index.html#W13.07/4) |
| [W13.07/7](prototype/index.html#W13.07/7) | OC Owner · Wardrobe · Amber Archive 已保存 | 取消试穿后仍穿 Amber，并保留已保存的第一套。 | **Try Teal signal** → [W13.07/5](prototype/index.html#W13.07/5) |
**使用结果** 确认 Amber 后保存第一套，再换回 Teal 进入第二套命名。

**反向与恢复** 取消试穿回原状态。若样式资格变化，留在原修订重审。

**验收** 试穿不写，换装才递增装备修订，命名只增库引用。

## W14 · 公开展示

### W14.01 · 预览公开快照并审核发布

当前持有人，有一份经核准可公开的指定展示素材。 默认钱包为 **OC Owner**。站内从 **Soul → Showcase（设计入口）** 进入。依据标记为 **设计／政策待决**。[打开样机起点](prototype/index.html#W14.01/1)

| 屏 | 钱包和画面 | 操作、权限与费用 | 按钮与下一屏 |
| --- | --- | --- | --- |
| [W14.01/1](prototype/index.html#W14.01/1) | OC Owner · Showcase · Draft | 在同一 Soul 内选可公开的封面或已核准视觉快照。 | **Preview public view** → [W14.01/2](prototype/index.html#W14.01/2) · **素材资格不足** → [W14.04/1](prototype/index.html#W14.04/1) · **返回工作台** → [S08.01/1](prototype/index.html#S08.01/1) |
| [W14.01/2](prototype/index.html#W14.01/2) | OC Owner · Preview public view | 用访客视角预览发布清单。此草稿没有可用的公开访问地址。 | **Review publication** → [W14.01/3](prototype/index.html#W14.01/3) · **Back** → [W14.01/1](prototype/index.html#W14.01/1) |
| [W14.01/3](prototype/index.html#W14.01/3) | OC Owner · Review Showcase publication | 设计状态。发布机制、费率、素材许可和存储协议须先通过集成与产品验收。 公开范围＝封面和选定快照；Soul ID＝SOUL-00102；费用＝未决 · 此原型不扣费；授权＝不增加读写范围。 | **模拟已确认发布** → [W14.02/1](prototype/index.html#W14.02/1) · **模拟确认未知** → [W14.01/4](prototype/index.html#W14.01/4) · **Cancel** → [W14.01/1](prototype/index.html#W14.01/1) |
| [W14.01/4](prototype/index.html#W14.01/4) | OC Owner · Showcase · Result unknown | 仅当实际发布服务已返回原请求时执行查询。签名或提交信号本身不足以对访客显示发布成功。 | **模拟查到确认** → [W14.02/1](prototype/index.html#W14.02/1) · **返回待处理请求** → [W14.01/3](prototype/index.html#W14.01/3) |
**使用结果** 通过公开链接读回具体视觉快照；测试使用同一 Soul ID。

**反向与恢复** 草稿可取消；未核素材许可时走 W14.04，发布状态未知查原请求。

**验收** 公开清单只含选定素材；私有库、当前装备写权限及原文不随公开。

### W14.02 · 访客使用已发布 Showcase

公开索引有这份可读展示，匿名或已连无授权的钱包。 默认钱包为 **Visitor**。站内从 **Soul → Showcase（设计入口）** 进入。依据标记为 **设计／政策待决**。[打开样机起点](prototype/index.html#W14.02/1)

| 屏 | 钱包和画面 | 操作、权限与费用 | 按钮与下一屏 |
| --- | --- | --- | --- |
| [W14.02/1](prototype/index.html#W14.02/1) | Visitor · Wayfinder · Field Journal | 公开展示预览。此处呈现经审核的快照和同一 Soul 标识。 | **查看公开详情** → [W14.02/2](prototype/index.html#W14.02/2) |
| [W14.02/2](prototype/index.html#W14.02/2) | Visitor · Soul · Public overview | 保留公开封面、Soul ID 和来源标识。受保护内容需独立资格。 | **返回 Showcase** → [W14.02/1](prototype/index.html#W14.02/1) |
**使用结果** 同一分享链接显示确切发布快照，回到公开详情。

**反向与恢复** 撤回或内容失效后重开只见公开退场页。

**验收** 新访客可浏览指定素材，无私有名称、原文、购买或管理权限。

### W14.03 · 撤回并从访客侧刷新

当前具备相应公开展示管理权，存在有效 Showcase。 默认钱包为 **OC Owner**。站内从 **Soul → Showcase（设计入口）** 进入。依据标记为 **设计／政策待决**。[打开样机起点](prototype/index.html#W14.03/1)

| 屏 | 钱包和画面 | 操作、权限与费用 | 按钮与下一屏 |
| --- | --- | --- | --- |
| [W14.03/1](prototype/index.html#W14.03/1) | OC Owner · Showcase · Published | 查看目前的公开快照与控制钱包。 | **Review withdrawal** → [W14.03/2](prototype/index.html#W14.03/2) |
| [W14.03/2](prototype/index.html#W14.03/2) | OC Owner · Withdraw Showcase | 复核将停止服务的展示链接。只模拟业务确认。 展示＝SHOW-00102 · 同一 Soul；费用＝未决；公开索引＝撤回后需重新读回。 | **模拟确认撤回** → [W14.03/3](prototype/index.html#W14.03/3) · **Cancel** → [W14.03/1](prototype/index.html#W14.03/1) |
| [W14.03/3](prototype/index.html#W14.03/3) | Visitor · Showcase unavailable | 访客重开受控链接。该展示已撤回，仍可进入公开的 Soul 详情。 | **刷新原公开链接** → [W14.02/1](prototype/index.html#W14.02/1) · **查看公开详情** → [W14.02/2](prototype/index.html#W14.02/2) |
**使用结果** 按产品控制的访问入口撤回，访客刷新后不再得到受控快照。

**反向与恢复** 失败或未知查原请求；缓存、已下载和外部转载另定政策。

**验收** 撤回只影响受控展示；不会解除永久衣柜，也不会抹去旧回执。

### W14.04 · 素材资格或交割规则未决

包含第三方或私有来源视觉，或已发生持有人交割。 默认钱包为 **OC Owner**。站内从 **Soul → Showcase（设计入口）** 进入。依据标记为 **待决设计**。[打开样机起点](prototype/index.html#W14.04/1)

| 屏 | 钱包和画面 | 操作、权限与费用 | 按钮与下一屏 |
| --- | --- | --- | --- |
| [W14.04/1](prototype/index.html#W14.04/1) | OC Owner · 素材尚未获得可公开证明 | 选定视觉使用了受限素材。保留私有预览，关闭公开提交。 | **改选合格素材** → [W14.01/1](prototype/index.html#W14.01/1) · **核对持有人交割** → [W14.04/2](prototype/index.html#W14.04/2) |
| [W14.04/2](prototype/index.html#W14.04/2) | Market Buyer · 展示交割策略未确认 | 源 Soul 已进入新持有期。展示是否由控制者接管、失效或需重新发布，等待产品与合约依据。 | **返回新持有人工作台** → [S08.04/2](prototype/index.html#S08.04/2) |
**使用结果** 可查看原因，换合格素材或返回正确控制对象。

**反向与恢复** 核实原素材的公开再分发和控制继承规则后复审。

**验收** 持有、私有读取、购买或已装不能推断公开再许可；不自动把旧展示移给新 owner。

## C01 · 原文与内容版本

### C01.01 · 读取创始原文

可合法读取该 Soul 的 soul.md 原文。 默认钱包为 **OC Owner**。站内从 **Soul → Soul Character / Memory** 进入。依据标记为 **H5＋拆包依据**。[打开样机起点](prototype/index.html#C01.01/1)

| 屏 | 钱包和画面 | 操作、权限与费用 | 按钮与下一屏 |
| --- | --- | --- | --- |
| [C01.01/1](prototype/index.html#C01.01/1) | OC Owner · Soul Character | 创始 soul.md 只读。该 Kind 不提供覆盖或追加原文。 | **Download soul.md** → [C01.01/2](prototype/index.html#C01.01/2) · **到 Memory 追加** → [C01.02/1](prototype/index.html#C01.02/1) · **受保护读取** → [C12.03/1](prototype/index.html#C12.03/1) |
| [C01.01/2](prototype/index.html#C01.01/2) | OC Owner · 原文读回 | 核对文件、Kind、创始版本和原 Soul。 文件＝soul.md；Kind / 版本＝soul_doc / founding 0；Soul ID＝SOUL-00102。 | **打开版本目录** → [C12.01/1](prototype/index.html#C12.01/1) |
**使用结果** 下载原字节并核对目标和版本。

**反向与恢复** 错钱包走受保护屏；需改变角色设定时以受支持的新内容或 Memory 表达。

**验收** 创始 soul.md 是 mint-only。封面、公开摘要、可下载原文不是同一字段。

### C01.02 · 追加 Memory 并独立读回

当前持有人，或目标有有效 Append Memory scope 的协作者。 默认钱包为 **OC Owner**。站内从 **Soul → Soul Character / Memory** 进入。依据标记为 **H5／候选需验 Blob**。[打开样机起点](prototype/index.html#C01.02/1)

| 屏 | 钱包和画面 | 操作、权限与费用 | 按钮与下一屏 |
| --- | --- | --- | --- |
| [C01.02/1](prototype/index.html#C01.02/1) | OC Owner · Memory | 查看创始记忆。输入新记录并准备审阅。 | **Append memory** → [C01.02/2](prototype/index.html#C01.02/2) · **核对追加权限** → [C12.02/1](prototype/index.html#C12.02/1) |
| [C01.02/2](prototype/index.html#C01.02/2) | OC Owner · Append memory | 本次是追加。正式费用以存储与链上实时审核为准。 Kind＝Memory；版本＝0 → 追加 1；H5 模拟费＝0.02 demo USDC。 | **Approve and continue** → [C01.02/3](prototype/index.html#C01.02/3) · **模拟明确失败** → [C01.03/1](prototype/index.html#C01.03/1) · **Back** → [C01.02/1](prototype/index.html#C01.02/1) |
| [C01.02/3](prototype/index.html#C01.02/3) | OC Owner · Memory · 读回 | 原始创始 Memory 与新记录可分别打开。 | **冷重开内容** → [C12.01/1](prototype/index.html#C12.01/1) |
**使用结果** 读到新记录，旧创始记录仍保留。

**反向与恢复** 重开从同一请求恢复；读与追加授权分开交给 15/16。

**验收** 同一 Soul／Kind；准备者和收据一致；只有确认后增加版本。

### C01.03 · 追加失败与版本冲突

提交前后有另一个版本变化或请求明确失败。 默认钱包为 **OC Owner**。站内从 **Soul → Soul Character / Memory** 进入。依据标记为 **H5 失败／候选版本**。[打开样机起点](prototype/index.html#C01.03/1)

| 屏 | 钱包和画面 | 操作、权限与费用 | 按钮与下一屏 |
| --- | --- | --- | --- |
| [C01.03/1](prototype/index.html#C01.03/1) | OC Owner · Append memory · Confirmed failure | 原请求仍在，当前未新增版本。可按原请求重审。 原请求＝REQ-00114。 | **Resume original request** → [C01.02/2](prototype/index.html#C01.02/2) · **查看版本已变化** → [C01.03/2](prototype/index.html#C01.03/2) · **查未知结果** → [C01.03/3](prototype/index.html#C01.03/3) |
| [C01.03/2](prototype/index.html#C01.03/2) | OC Owner · Content version changed | 精确版本或原内容摘要不匹配。先读最新内容和当前权限。 | **读最新版本** → [C12.01/1](prototype/index.html#C12.01/1) · **重新审核内容** → [C01.02/2](prototype/index.html#C01.02/2) |
| [C01.03/3](prototype/index.html#C01.03/3) | OC Owner · Append memory · Result unknown | 查询同一追加请求。确认才显示新的 Memory。 原请求＝REQ-00114。 | **模拟查到确认** → [C01.02/3](prototype/index.html#C01.02/3) |
**使用结果** 保留原意图，重新读最新版本，合法重审后能追加。

**反向与恢复** 从原请求查询或重审；未知先查摘要，已确认存储单独核对。

**验收** 创始记录与已确认版本不被覆盖；可区分拒签、失败、冲突和未知。

## C12 · 私有内容冷读与恢复

### C12.01 · 当前持有人在新会话读取指定版本

同一原 ID 和合法 owner。新会话尚未解锁。 默认钱包为 **OC Owner**。站内从 **Soul → 内容标签 / Saved requests** 进入。依据标记为 **H5 重开／生产原字节另验**。[打开样机起点](prototype/index.html#C12.01/1)

| 屏 | 钱包和画面 | 操作、权限与费用 | 按钮与下一屏 |
| --- | --- | --- | --- |
| [C12.01/1](prototype/index.html#C12.01/1) | OC Owner · Living Content · 冷重开 | 按原 ID 读版本目录，使用当前钱包解锁指定内容。 | **Unlock selected version** → [C12.01/2](prototype/index.html#C12.01/2) · **暂不可读** → [C12.04/1](prototype/index.html#C12.04/1) |
| [C12.01/2](prototype/index.html#C12.01/2) | OC Owner · Living Content · 指定版本 | 当前钱包验证成功。打开创始 soul.md 和 Memory 当前版本。 | **Download soul.md** → [C12.01/3](prototype/index.html#C12.01/3) · **读 Memory** → [C01.02/3](prototype/index.html#C01.02/3) |
| [C12.01/3](prototype/index.html#C12.01/3) | OC Owner · 下载完成 | 原字节由当前授权返回，可与同版本内容摘要比对。 版本＝soul_doc / founding 0；校验＝同一原文件摘要；新增写入＝无。 | **返回 My Souls** → [E03.01/1](prototype/index.html#E03.01/1) |
**使用结果** 从内容目录打开原版本，校验文件与哈希。

**反向与恢复** Blob、认证或 Seal 失败转专门恢复路径。

**验收** 身份、Kind、版本与内容摘要都吻合，合法读回无新内容写入。

### C12.02 · Grant 读取、仅追加和已购的范围

不是持有人。对具体 Soul 与 Kind 有当前有效 Grant，或有该版本明确允许的已购访问。 默认钱包为 **Scoped collaborator**。站内从 **Soul → 内容标签 / Saved requests** 进入。依据标记为 **H5 Grant／候选付费范围**。[打开样机起点](prototype/index.html#C12.02/1)

| 屏 | 钱包和画面 | 操作、权限与费用 | 按钮与下一屏 |
| --- | --- | --- | --- |
| [C12.02/1](prototype/index.html#C12.02/1) | Market Buyer · Memory · Granted | 仅有读范围，可读目标 Memory。 | **查看仅追加权限** → [C12.02/2](prototype/index.html#C12.02/2) · **核对付费指定版本** → [C12.02/3](prototype/index.html#C12.02/3) |
| [C12.02/2](prototype/index.html#C12.02/2) | Scoped collaborator · Memory · Append only | 可写入新 Memory，旧正文和下载入口受限。 | **Append memory** → [C12.02/4](prototype/index.html#C12.02/4) · **返回授权检查** → [C12.02/1](prototype/index.html#C12.02/1) |
| [C12.02/3](prototype/index.html#C12.02/3) | Market Buyer · Sprite · Purchased version | 候选 Kind 支持已购范围。原付款回执须对应目标版本和期限。 | **查看合法范围** → [C13.03/2](prototype/index.html#C13.03/2) · **查看到期门禁** → [C12.03/2](prototype/index.html#C12.03/2) |
| [C12.02/4](prototype/index.html#C12.02/4) | Scoped collaborator · Append memory · Scoped collaborator | 请求仍由当前受托钱包准备，提交只增加新记录。 范围＝append-memory；Soul ID＝SOUL-00102；H5 模拟费＝0.02 demo USDC。 | **模拟确认追加** → [C12.02/5](prototype/index.html#C12.02/5) · **权限已撤销** → [C12.03/2](prototype/index.html#C12.03/2) |
| [C12.02/5](prototype/index.html#C12.02/5) | Scoped collaborator · Append memory · Success | 仅追加钱包可核对自己的成功回执，既有正文仍受保护。 Soul ID＝SOUL-00102；读取旧内容＝没有授权。 | **切回持有人读同一 Soul** → [C01.02/3](prototype/index.html#C01.02/3) · **重开追加页** → [C12.02/2](prototype/index.html#C12.02/2) |
**使用结果** 读取合法版本，或按仅追加范围提交新条目。

**反向与恢复** 按 15/16 交接刷新授权、查询原购买凭证。

**验收** 只读没有追加，追加不泄漏正文。付费可读的 Kind 和具体版本取决于谱系。

### C12.03 · 撤销、到期、错钱包或旧期

拿到公开 ID、历史回执、密文或过去读权，但当前资格不成立。 默认钱包为 **Market Buyer**。站内从 **Soul → 内容标签 / Saved requests** 进入。依据标记为 **H5 越权／候选边界**。[打开样机起点](prototype/index.html#C12.03/1)

| 屏 | 钱包和画面 | 操作、权限与费用 | 按钮与下一屏 |
| --- | --- | --- | --- |
| [C12.03/1](prototype/index.html#C12.03/1) | Market Buyer · Restricted · wrong wallet | 公开封面和 ID 可以查看，原文件仍受保护。 | **切正确钱包** → [C12.01/1](prototype/index.html#C12.01/1) · **查看到期／撤销** → [C12.03/2](prototype/index.html#C12.03/2) |
| [C12.03/2](prototype/index.html#C12.03/2) | Market Buyer · Read authorization expired | Grant 已过期、撤销或旧持有期。原交易可核对，重新读取需当前授权。 | **核对授权或原凭证** → [C12.02/1](prototype/index.html#C12.02/1) |
**使用结果** 受保护内容关闭，仍可查合法历史。

**反向与恢复** 重新获取正确授权，或从正确钱包重开。

**验收** 每次打开、下载重新核权；已下载副本和已确认追加不作远程删除承诺。

### C12.04 · 存储读取失败与合法备份迁移

合法读取应成立，但冷开无本地账本或 Blob / Seal 暂不可用。 默认钱包为 **OC Owner**。站内从 **Soul → 内容标签 / Saved requests** 进入。依据标记为 **H5 便携模拟／候选待验**。[打开样机起点](prototype/index.html#C12.04/1)

| 屏 | 钱包和画面 | 操作、权限与费用 | 按钮与下一屏 |
| --- | --- | --- | --- |
| [C12.04/1](prototype/index.html#C12.04/1) | OC Owner · Content temporarily unavailable | 保留原 ID 和版本。读取服务未提供可核对的结果。 | **Retry same version** → [C12.01/1](prototype/index.html#C12.01/1) · **打开合法恢复** → [C12.04/2](prototype/index.html#C12.04/2) |
| [C12.04/2](prototype/index.html#C12.04/2) | OC Owner · Restore encrypted session | H5 模拟包须原准备钱包、正确口令与全新账本。生产迁移按原 schema 与授权另验。 原请求＝REQ-00112；对象＝SOUL-00102；文件＝原准备者加密包；费用＝恢复查询不重新付已确认阶段。 | **恢复并重开原请求** → [C12.04/3](prototype/index.html#C12.04/3) · **错误钱包／旧持有期** → [C12.03/1](prototype/index.html#C12.03/1) |
| [C12.04/3](prototype/index.html#C12.04/3) | OC Owner · 原请求已恢复 | 回到同一原请求，不自动发新交易。合法内容须再打开读回。 请求＝REQ-00112；校验＝准备钱包与原记录一致。 | **打开同一 Soul** → [C12.01/1](prototype/index.html#C12.01/1) · **打开冷重开衣柜** → [W13.01/3](prototype/index.html#W13.01/3) |
**使用结果** 用正确原钱包恢复原请求或按原版本重读，不重复付款。

**反向与恢复** 恢复须校验网络、对象、版本、epoch、完整性和当前权限；错误口令或污染环境先退出。

**验收** 旧请求确认与明文恢复分开，备份不增加授权。

## C13 · Persona Sprite

### C13.01 · Sprite 文件配对失败与恢复

有 Sprite 写入权限，上传 PNG／JSON。 默认钱包为 **OC Owner**。站内从 **Soul → Sprite** 进入。依据标记为 **H5 校验**。[打开样机起点](prototype/index.html#C13.01/1)

| 屏 | 钱包和画面 | 操作、权限与费用 | 按钮与下一屏 |
| --- | --- | --- | --- |
| [C13.01/1](prototype/index.html#C13.01/1) | OC Owner · Persona Sprite · 校验 | 配置与 Sprite sheet 成对。错误结果保留可更换入口。 | **换成有效 PNG / JSON** → [C13.01/2](prototype/index.html#C13.01/2) · **返回工作台** → [S08.01/1](prototype/index.html#S08.01/1) |
| [C13.01/2](prototype/index.html#C13.01/2) | OC Owner · Persona Sprite · 已验证 | 使用已有 TINY 单帧示例。预览只证明文件与配置可读。 | **Append version** → [C13.02/2](prototype/index.html#C13.02/2) |
**使用结果** 正确文件配对后进入版本审核。

**反向与恢复** 缺文件、JSON 无效或帧越界时更换对应文件。

**验收** 校验失败不产生费用或版本，Append 保持禁用。

### C13.02 · 追加私有 Sprite 与设为 Active

当前 owner，PNG / JSON 已验证，选择 Owner / allowlist。 默认钱包为 **OC Owner**。站内从 **Soul → Sprite** 进入。依据标记为 **H5**。[打开样机起点](prototype/index.html#C13.02/1)

| 屏 | 钱包和画面 | 操作、权限与费用 | 按钮与下一屏 |
| --- | --- | --- | --- |
| [C13.02/1](prototype/index.html#C13.02/1) | OC Owner · Persona Sprite · Owner / allowlist | 先验证 PNG / JSON，再追加到同一 Soul。 | **Append version** → [C13.02/2](prototype/index.html#C13.02/2) · **看验证失败** → [C13.01/1](prototype/index.html#C13.01/1) |
| [C13.02/2](prototype/index.html#C13.02/2) | OC Owner · Append Sprite version | 下载策略为 Owner / allowlist。新版本先进入历史。 下载策略＝Owner / allowlist；H5 模拟费＝0.02 demo USDC。 | **Approve and continue** → [C13.02/3](prototype/index.html#C13.02/3) · **取消** → [C13.02/1](prototype/index.html#C13.02/1) |
| [C13.02/3](prototype/index.html#C13.02/3) | OC Owner · Version history · 1 | 已追加 V1。当前没有绑定。 | **Set active** → [C13.02/4](prototype/index.html#C13.02/4) · **Open V1** → [C13.02/5](prototype/index.html#C13.02/5) |
| [C13.02/4](prototype/index.html#C13.02/4) | OC Owner · Set active Sprite | 绑定准确历史版本。版本下载策略沿用其自身记录。 绑定＝无 → V1；H5 模拟费＝0.02 demo USDC。 | **Approve and continue** → [C13.02/5](prototype/index.html#C13.02/5) · **预期版本冲突** → [C13.04/3](prototype/index.html#C13.04/3) |
| [C13.02/5](prototype/index.html#C13.02/5) | OC Owner · Persona Sprite · V1 | 从版本列表读回 PNG 和配置。即使已绑定，匿名仍须满足下载策略。 | **Download PNG** → [C13.02/6](prototype/index.html#C13.02/6) · **清除 Active** → [C13.04/1](prototype/index.html#C13.04/1) · **追加 Public 版本** → [C13.03/4](prototype/index.html#C13.03/4) |
| [C13.02/6](prototype/index.html#C13.02/6) | OC Owner · Sprite 文件读回 | 单帧 800 × 800 样本的原 PNG 与对应 JSON。 Sheet＝tiny-starfarer-static.png；配置＝persona-sprite-config.json；预览＝原样本 1 帧，不据此宣称运行时动画。 | **回版本列表** → [C13.02/5](prototype/index.html#C13.02/5) |
**使用结果** 历史中可打开该版本，主动绑定后作为当前展示 Sprite。

**反向与恢复** 关闭页面后重开同一版本；换钱包会关闭受保护预览。

**验收** 追加、Active、下载各独立。两次写入使用各自回执。

### C13.03 · 公开 Sprite 版本和私有绑定分开

持有人明确以 Public 追加 V2，已有私有 V1 仍 Active。 默认钱包为 **OC Owner**。站内从 **Soul → Sprite** 进入。依据标记为 **H5／运行时待验**。[打开样机起点](prototype/index.html#C13.03/1)

| 屏 | 钱包和画面 | 操作、权限与费用 | 按钮与下一屏 |
| --- | --- | --- | --- |
| [C13.03/1](prototype/index.html#C13.03/1) | OC Owner · Persona Sprite · Public 新版本 | V2 已明确选 Public。V1 保持当前绑定。 | **以访客查看** → [C13.03/2](prototype/index.html#C13.03/2) · **返回当前私有绑定** → [C13.02/5](prototype/index.html#C13.02/5) |
| [C13.03/2](prototype/index.html#C13.03/2) | Visitor · Persona Sprite · 访客视图 | 只列可公开的 V2。可打开和下载指定版本。 | **Download PNG** → [C13.03/3](prototype/index.html#C13.03/3) · **查看配置与回放** → [C13.05/1](prototype/index.html#C13.05/1) · **访问受保护版本** → [C12.03/1](prototype/index.html#C12.03/1) |
| [C13.03/3](prototype/index.html#C13.03/3) | Visitor · Public V2 已读回 | 目标文件与公开版本固定，未取得写能力。 版本＝V2 · Public；可写＝无。 | **回公开版本** → [C13.03/2](prototype/index.html#C13.03/2) |
| [C13.03/4](prototype/index.html#C13.03/4) | OC Owner · Persona Sprite · Public | 已验证 PNG 与 JSON。对新增版本明确选择 Public，原私有 V1 保持 Active。 | **Review Public version** → [C13.03/5](prototype/index.html#C13.03/5) · **Back** → [C13.02/5](prototype/index.html#C13.02/5) |
| [C13.03/5](prototype/index.html#C13.03/5) | OC Owner · Append Sprite version · Public | 确认后只有 V2 公开，V1 的策略和绑定不变。 下载策略＝Public · V2；绑定＝V1 · Owner / allowlist；H5 模拟费＝0.02 demo USDC。 | **Approve and continue** → [C13.03/1](prototype/index.html#C13.03/1) · **Cancel** → [C13.03/4](prototype/index.html#C13.03/4) |
**使用结果** 访客能打开或下载 V2；读不到 V1、Skills 或私有搭配。

**反向与恢复** 若当前政策变化，按各自 Kind/版本与已购策略重验。

**验收** 绑定指针不是公开许可，公开版本不是整个 Soul 的 Showcase。

### C13.04 · 清除、重新绑定或 Active 已变化

当前 V1 Active，写入权限成立。 默认钱包为 **OC Owner**。站内从 **Soul → Sprite** 进入。依据标记为 **H5 清除／候选 CAS**。[打开样机起点](prototype/index.html#C13.04/1)

| 屏 | 钱包和画面 | 操作、权限与费用 | 按钮与下一屏 |
| --- | --- | --- | --- |
| [C13.04/1](prototype/index.html#C13.04/1) | OC Owner · Active binding · V1 | 核对当前 Active。可清除指针或返回历史。 | **Clear active binding** → [C13.04/2](prototype/index.html#C13.04/2) · **查看版本冲突** → [C13.04/3](prototype/index.html#C13.04/3) |
| [C13.04/2](prototype/index.html#C13.04/2) | OC Owner · Clear active Sprite | 保持两个历史版本，确认后不再有当前绑定。 Active＝V1 → 无；H5 模拟费＝0.02 demo USDC。 | **确认清除** → [C13.04/4](prototype/index.html#C13.04/4) · **取消** → [C13.04/1](prototype/index.html#C13.04/1) |
| [C13.04/3](prototype/index.html#C13.04/3) | OC Owner · Active binding changed | 当前指针或版本修订与审核不符。重读后再选。 | **重读当前绑定** → [C13.04/1](prototype/index.html#C13.04/1) |
| [C13.04/4](prototype/index.html#C13.04/4) | OC Owner · No active binding | 两个历史版本仍能按各自权限读回。 | **重新绑定合格 V1** → [C13.02/4](prototype/index.html#C13.02/4) |
**使用结果** 清除后历史仍在，合格版本可再次绑定。

**反向与恢复** 版本已变化时先读当前指针，重新审阅；已归档版本按谱系验证。

**验收** 清除指针不删版本、不改下载策略；禁止用旧审核覆盖新指针。

### C13.05 · 素材预览与动画运行时验收

访客读到 Public V2 或持有人读合法版本。 默认钱包为 **Visitor**。站内从 **Soul → Sprite** 进入。依据标记为 **静态素材实证／运行时待验**。[打开样机起点](prototype/index.html#C13.05/1)

| 屏 | 钱包和画面 | 操作、权限与费用 | 按钮与下一屏 |
| --- | --- | --- | --- |
| [C13.05/1](prototype/index.html#C13.05/1) | Visitor · Sprite preview · 1 frame | 检查示例帧和 JSON。该资源配置是静态 idle 单帧。 | **Download config** → [C13.05/2](prototype/index.html#C13.05/2) · **核对回放资格** → [C13.05/2](prototype/index.html#C13.05/2) |
| [C13.05/2](prototype/index.html#C13.05/2) | Visitor · 静态预览可用 | 多帧运行时需要支持的动画配置与客户端，保留准确版本供接续。 帧配置＝1 帧 · 800 × 800；运行时＝独立验收待候选。 | **返回静态预览** → [C13.05/1](prototype/index.html#C13.05/1) |
**使用结果** 同一版本能核对预览与 JSON；实际多帧播放另验。

**反向与恢复** 不支持的动画、客户端或权限变化时回静态预览。

**验收** 用真实素材与帧配置。单帧样本只证明一帧，运行时不能据此放行。

## C14 · 技能包和受管 Kind

### C14.01 · 技能包新增、替换和清除当前引用

有 Skills 写权，选择合法 ZIP。 默认钱包为 **OC Owner**。站内从 **Soul → Skills** 进入。依据标记为 **H5**。[打开样机起点](prototype/index.html#C14.01/1)

| 屏 | 钱包和画面 | 操作、权限与费用 | 按钮与下一屏 |
| --- | --- | --- | --- |
| [C14.01/1](prototype/index.html#C14.01/1) | OC Owner · Skills · 当前未设置 | 上传 ZIP。审核目标 Soul 与本次动作。 | **Save skill package** → [C14.01/2](prototype/index.html#C14.01/2) · **无效格式** → [C14.02/1](prototype/index.html#C14.02/1) |
| [C14.01/2](prototype/index.html#C14.01/2) | OC Owner · Update skill package | 本次只更新当前技能包引用。 文件＝skills.zip；H5 模拟费＝0.02 demo USDC。 | **Approve and continue** → [C14.01/3](prototype/index.html#C14.01/3) · **Cancel review** → [C14.01/1](prototype/index.html#C14.01/1) |
| [C14.01/3](prototype/index.html#C14.01/3) | OC Owner · Skills · 当前包 | 从同一 Soul 读回 ZIP。替换仍使用当前指针的更新审阅。 | **Download skills.zip** → [C14.01/3](prototype/index.html#C14.01/3) · **替换当前包** → [C14.01/1](prototype/index.html#C14.01/1) · **Remove package** → [C14.01/4](prototype/index.html#C14.01/4) |
| [C14.01/4](prototype/index.html#C14.01/4) | OC Owner · Remove skill package | 只移除 H5 当前引用。真实版本和 Blob 退出由候选规则单独判断。 变更＝当前包 → 无；H5 模拟费＝0.02 demo USDC。 | **确认清除** → [C14.01/5](prototype/index.html#C14.01/5) · **Back** → [C14.01/3](prototype/index.html#C14.01/3) |
| [C14.01/5](prototype/index.html#C14.01/5) | OC Owner · Skills · 当前已清除 | 再次进入可看到无当前包。独立授权和历史记录单独核验。 | **回工作台** → [S08.01/1](prototype/index.html#S08.01/1) |
**使用结果** 从同一 Soul 下载当前包，清除后再读已无当前包。

**反向与恢复** 错格式需重选，保存或移除确认失败从原请求查。

**验收** H5 是一个当前指针。清除或替换不宣称删除历史 Blob。

### C14.02 · 格式与 Kind 操作资格

文件非 ZIP 或指定 Kind 未启用 / 已弃用，或没有该操作。 默认钱包为 **OC Owner**。站内从 **Soul → Skills** 进入。依据标记为 **H5 文件后缀／候选 Kind**。[打开样机起点](prototype/index.html#C14.02/1)

| 屏 | 钱包和画面 | 操作、权限与费用 | 按钮与下一屏 |
| --- | --- | --- | --- |
| [C14.02/1](prototype/index.html#C14.02/1) | OC Owner · Skills · 文件格式不支持 | 请选择 ZIP。该错误没有产生请求。 | **重选 ZIP** → [C14.01/1](prototype/index.html#C14.01/1) · **核对受管 Kind** → [C14.02/2](prototype/index.html#C14.02/2) |
| [C14.02/2](prototype/index.html#C14.02/2) | OC Owner · Kind unavailable for this operation | 查 KindRegistry 与精确记录。旧历史与合法退出仍分别检查。 操作＝append / delete / purge 按 Kind；费用＝没有生成写请求。 | **查看合法历史** → [C12.01/1](prototype/index.html#C12.01/1) · **核对删除与取回 Blob** → [C14.04/1](prototype/index.html#C14.04/1) |
**使用结果** 只让匹配格式、Scope 和已启用 Kind 进入审核。

**反向与恢复** 换合法文件；不支持 Kind 先查 Registry 和已部署 Gate。

**验收** 格式错误与能力禁用分开。历史读权限不由新写开关推出。

### C14.03 · 合法技能读取与代理执行边界

读者有 Skills scope 或是当前 owner；其他钱包没有该权。 默认钱包为 **Market Buyer**。站内从 **Soul → Skills** 进入。依据标记为 **H5 Scope／设计边界**。[打开样机起点](prototype/index.html#C14.03/1)

| 屏 | 钱包和画面 | 操作、权限与费用 | 按钮与下一屏 |
| --- | --- | --- | --- |
| [C14.03/1](prototype/index.html#C14.03/1) | Market Buyer · Skills · Scope 已授予 | 可下载指定包。上传、移除和授权管理仅由合法写权限打开。 | **Download skills.zip** → [C14.03/2](prototype/index.html#C14.03/2) · **切到无权钱包** → [C14.03/3](prototype/index.html#C14.03/3) |
| [C14.03/2](prototype/index.html#C14.03/2) | Market Buyer · 下载完成 | 当前访问仅包含文件交付。代理执行需要单独范围及客户端依据。 授权＝Skills 读取；代理执行＝无。 | **回 Skills** → [C14.03/1](prototype/index.html#C14.03/1) |
| [C14.03/3](prototype/index.html#C14.03/3) | Market Buyer · Skills restricted | 当前钱包没有有效 Skills 读取范围。 | **返回权限检查** → [C12.02/1](prototype/index.html#C12.02/1) |
**使用结果** 下载对应包，受保护钱包门禁有效；执行能力另交任务 15 / 集成。

**反向与恢复** 撤销或过期后重新打开须验当前权限，已下载字节仍在接收端。

**验收** 下载 ZIP 不授予改包、读取其他 Kind 或代表用户执行。

### C14.04 · 候选技能记录的删除与 Blob 合法退出

存在精确已存技能记录、匹配 Kind 的当前操作权与支持的 producer。 默认钱包为 **OC Owner**。站内从 **Soul → Skills** 进入。依据标记为 **拆包候选／生产待验**。[打开样机起点](prototype/index.html#C14.04/1)

| 屏 | 钱包和画面 | 操作、权限与费用 | 按钮与下一屏 |
| --- | --- | --- | --- |
| [C14.04/1](prototype/index.html#C14.04/1) | OC Owner · Skill record · Delete / purge | 核对指定 Kind、历史索引、记录摘要和当前 revision，再选操作。 Kind＝skill；对象＝已存版本与准确索引；费用＝生产由真实存储和链上报价决定。 | **模拟标记删除** → [C14.04/2](prototype/index.html#C14.04/2) · **核对 purge 交付** → [C14.04/3](prototype/index.html#C14.04/3) · **Gate 不可用** → [C14.02/2](prototype/index.html#C14.02/2) |
| [C14.04/2](prototype/index.html#C14.04/2) | OC Owner · Record marked deleted | 候选删除会标记原记录，保留历史定位与原回执。 原记录＝同 name / version / index；当前可读＝按已删除状态拒绝新取。 | **查合法历史** → [C12.01/1](prototype/index.html#C12.01/1) |
| [C14.04/3](prototype/index.html#C14.04/3) | OC Owner · Purge delivery requires a supported producer | 候选 purge 会取出保留的 Blob。生产者须把实际资源交给合法当前所有者，等待真实端到端回执。 | **返回技能记录** → [C14.04/1](prototype/index.html#C14.04/1) |
**使用结果** 删除、purge 以及归还 Blob 各有可核对结果。

**反向与恢复** 版本或哈希不匹配重读，Gate 不支持时维持只读，不转交给未知钱包。

**验收** H5 Remove package 只清当前指针。候选删除标记、保留存储资源与实际取回分开验。


## 2026-11-17 接续分镜

[冻结构建、回执及实拍](continuation-2026-11-17.md)。上传分支使用 SOUL-00102，Pack、版本和撤销分支主要使用 SOUL-DEMO-TINY。历史实例转手后，买家同版本验证使用 SOUL-00111。

### S08.06 · 挂牌期间追加 Memory，撤单后再装备

同一自上传 Soul 已永久开启衣柜并有一次换装。 默认钱包为 **OC Owner**。从 **My Souls → Manage → Overview** 进入。

| 屏 | 钱包和画面 | 操作与结果 | 按钮与下一屏 |
| --- | --- | --- | --- |
| [S08.06/1](prototype/index.html#S08.06/1) | OC Owner · Listed · Wardrobe | 挂牌确认后原先穿戴的 Amber 已卸下，Equip selected 不可用。 | **打开 Memory** → [S08.06/2](prototype/index.html#S08.06/2) · **查看永久开关** → [S08.07/1](prototype/index.html#S08.07/1) |
| [S08.06/2](prototype/index.html#S08.06/2) | OC Owner · Listed · Memory | 当前 OC Owner 追加新条目，并在同一 Soul 读到该条目。 | **撤单并回衣柜** → [S08.06/3](prototype/index.html#S08.06/3) |
| [S08.06/3](prototype/index.html#S08.06/3) | OC Owner · Delisted · 重新穿戴 | 撤单后回衣柜保持卸下，重新确认 Amber 后刷新读回 revision 4。 | **查看自上传来源** → [S08.07/1](prototype/index.html#S08.07/1) |

**使用结果** 挂牌时可以追加并读回 Memory。撤单后可以重新穿戴，原图可独立打开。

**退出和恢复** 从 My Souls 的 Manage listing 撤单后回同一 Wardrobe。

**验收** 挂牌确认为装备清空点。挂牌期间装备写受限，内容写按自身权限审阅。

### S08.07 · 原生上传与同来源独立实例

以角色 10 创建入口上传一张对齐底图和两种可换样式。 默认钱包为 **OC Owner**。从 **My Souls → Manage → Overview** 进入。

| 屏 | 钱包和画面 | 操作与结果 | 按钮与下一屏 |
| --- | --- | --- | --- |
| [S08.07/1](prototype/index.html#S08.07/1) | OC Owner · Set up Wardrobe · 永久开启 | 第一个存储阶段确认后关闭审阅，刷新后从 Saved requests 找回原请求。第二阶段确认后才永久生效。 | **继续 REQ-00103** → [S08.07/2](prototype/index.html#S08.07/2) |
| [S08.07/2](prototype/index.html#S08.07/2) | OC Owner · Wardrobe · 私有上传已读回 | 同一 Soul 使用私有图层来源。默认 Teal 可以换为 Amber，保存和刷新后读回。 | **查看可选发布** → [S08.07/3](prototype/index.html#S08.07/3) · **查看挂牌后的权限** → [S08.06/1](prototype/index.html#S08.06/1) |
| [S08.07/3](prototype/index.html#S08.07/3) | OC Owner · Publish wardrobe source | 可选发布以 REQ-00113 确认。用目标构建的精确 MAKER-00104 V1 比较资格。 | **查看候选的发行与穿戴** → [S08.07/5](prototype/index.html#S08.07/5) · **查看发布基线门禁** → [S08.07/4](prototype/index.html#S08.07/4) |
| [S08.07/4](prototype/index.html#S08.07/4) | Maker Creator · 05c0cea · V1 External admission Disabled | 基线发布源的 External admission 为 Disabled。External 产品的 Review Item Product 灰置。 | **查看候选路径** → [S08.07/5](prototype/index.html#S08.07/5) · **回私有衣柜** → [S08.07/2](prototype/index.html#S08.07/2) |
| [S08.07/5](prototype/index.html#S08.07/5) | Maker Creator · 7ff6408 · Issue Item | Maker Creator 创建精确匹配 Release 和 Signal 槽的 External Product，然后向 OC Owner 发行。 | **切 OC Owner 打开实例** → [S08.07/6](prototype/index.html#S08.07/6) |
| [S08.07/6](prototype/index.html#S08.07/6) | OC Owner · Components · 同一 Soul 已穿戴 | 从 My Souls 的 Components 打开实例，选择 Wayfinder 的 Wardrobe 并确认 Equip component。刷新后保持该实例和原图。 | **查看另一来源的收件与退出** → [W13.10/1](prototype/index.html#W13.10/1) |

**使用结果** 原 Soul 永久启用衣柜。候选可在精确发布源发行实例给 OC Owner 并实际穿戴。

**退出和恢复** 部分确认后从 Saved requests 继续同一请求。发布和发行走各自审阅。

**验收** 同一 Soul、State、来源 V1 与原图。核对私有自用、可选发布、独立 Product 和 Item。

### W13.08 · 买付费 Pack 后出售同一 Soul

OC Owner 持有 SOUL-DEMO-TINY，可购买并使用付费 Pack。 默认钱包为 **OC Owner**。从 **Soul → Wardrobe → Named loadouts** 进入。

| 屏 | 钱包和画面 | 操作与结果 | 按钮与下一屏 |
| --- | --- | --- | --- |
| [W13.08/1](prototype/index.html#W13.08/1) | OC Owner · Buy access · PACK-ARCHIVE | 购买后钱包获得 Pass，另确认 Attach to Soul。 | **看附加后穿戴并保存** → [W13.08/2](prototype/index.html#W13.08/2) |
| [W13.08/2](prototype/index.html#W13.08/2) | OC Owner · Wardrobe · Pack 已穿戴 | 当前画面使用该 Pack，Private look 已写入当前持有期待用。 | **查看挂牌确认** → [W13.08/3](prototype/index.html#W13.08/3) |
| [W13.08/3](prototype/index.html#W13.08/3) | OC Owner · Listed · 14 demo USDC | 卖家挂牌确认后 Pack 穿戴清空，附加引用保留至成交。 | **切 Market Buyer 买入并穿戴** → [W13.08/4](prototype/index.html#W13.08/4) |
| [W13.08/4](prototype/index.html#W13.08/4) | Market Buyer · Buyer workspace · Phantom Scope B | 买家从市场买入，同一 Soul 进入持有期 1。刷新后读到新穿戴，旧私有库及附加均为空。 | **切回卖家查 Pass** → [W13.08/5](prototype/index.html#W13.08/5) |
| [W13.08/5](prototype/index.html#W13.08/5) | Former holder · Seller · 钱包 Pass 仍在 | 原 OC Owner 可查看同一 Pass。买家的 Soul 无法作为卖家应用目标。 | **回到买家工作台** → [W13.08/4](prototype/index.html#W13.08/4) |

**使用结果** 买家接同一 Soul 并实际换装。卖家刷新后仍可查钱包 Pass。

**退出和恢复** 按买家成交回执回同一 Wardrobe，按卖家账户入口查询 Pass。

**验收** 区分钱包 Pass、附加引用、当前穿戴和私人库。挂牌与成交各记录时点。

### W13.09 · 发布 V2 后旧 V1 Soul 继续穿戴

Maker Creator 控制精确 MAKER-TINY V1。OC Owner 持有已绑定 V1 的旧 Soul。 默认钱包为 **Maker Creator**。从 **Soul → Wardrobe → Named loadouts** 进入。

| 屏 | 钱包和画面 | 操作与结果 | 按钮与下一屏 |
| --- | --- | --- | --- |
| [W13.09/1](prototype/index.html#W13.09/1) | Maker Creator · Publish release · MAKER-TINY V2 | 从 Maker 工作台 Commerce 审阅下一版本，确认 V2 发布并打开 V2 Player。 | **确认发布并核对版本** → [W13.09/2](prototype/index.html#W13.09/2) |
| [W13.09/2](prototype/index.html#W13.09/2) | Maker Creator · Release v2 · Player 入口 | 新 Release 已可打开。沿旧持有人的工作台读 SOUL-DEMO-TINY。 | **切 OC Owner 回 V1 衣柜** → [W13.09/3](prototype/index.html#W13.09/3) |
| [W13.09/3](prototype/index.html#W13.09/3) | OC Owner · Wardrobe · V1 兼容样式读回 | 从旧 Soul 穿戴 Phantom Scope B，刷新读回装备 revision 2 和 V1 明确绑定。继续到同一冻结包的 V1／V2 独立装备对照。 | **查看冻结包 Pack／Item 兼容** → [W13.09/4](prototype/index.html#W13.09/4) · **回 Maker 发布结果** → [W13.09/2](prototype/index.html#W13.09/2) |
| [W13.09/4](prototype/index.html#W13.09/4) | OC Owner · 7ff6408 · 旧 V1 Soul 的 Pack 与 Item | 发布 V2 后生成准确的两版 Pack 和 Item。旧衣柜只列 V1 Pack，阻止 V2 Item，实际穿戴 V1 Item 并刷新读回。 | **回旧 V1 衣柜** → [W13.09/3](prototype/index.html#W13.09/3) |

**使用结果** 发布 V2 后，旧 Soul 仍能穿戴 V1 兼容样式并刷新读回。

**退出和恢复** 从新发布回执检查 V2。切实际 OC Owner 回旧 Soul 的 Wardrobe。

**验收** 独立检查最高发布版本与旧 Soul 绑定版本，确认同原封面和原成图。

### W13.10 · 旧 Maker 撤销与候选 Product 归档

独立实例已真实发行给 OC Owner，且确认穿戴、保存私有引用。 默认钱包为 **OC Owner**。从 **Soul → Wardrobe → Named loadouts** 进入。

| 屏 | 钱包和画面 | 操作与结果 | 按钮与下一屏 |
| --- | --- | --- | --- |
| [W13.10/1](prototype/index.html#W13.10/1) | OC Owner · External Item · Issued and equipped | 基线和冻结构建都从精确 MAKER-TINY V1 Product 向 OC Owner 发出对应实例，再到目标 Soul 的 Gear 实际穿戴。 | **走基线 Maker 撤销** → [W13.10/2](prototype/index.html#W13.10/2) · **走新 Product 归档** → [W13.10/4](prototype/index.html#W13.10/4) · **查看历史撤销迁移** → [W13.10/7](prototype/index.html#W13.10/7) |
| [W13.10/2](prototype/index.html#W13.10/2) | OC Owner · 05c0cea · Revoked · 已装保留 | Maker Creator 对已批准的 External Product 确认撤销。刷新后已有 Gear 和画布保持。 | **卸下后验证再装门禁** → [W13.10/3](prototype/index.html#W13.10/3) |
| [W13.10/3](prototype/index.html#W13.10/3) | OC Owner · 05c0cea · Revoked · 再装受阻 | 卸下归还同一实例。槽的 Select Style 与私有搭配的应用审核均受门禁限制。 | **查看独立实例成交** → [W13.10/6](prototype/index.html#W13.10/6) · **查看候选归档** → [W13.10/4](prototype/index.html#W13.10/4) |
| [W13.10/4](prototype/index.html#W13.10/4) | OC Owner · 7ff6408 · Product 控制者归档 | Maker Creator 侧无 Review revocation。由 Product 控制者确认 Archive 后，刷新的 Soul 仍显示已装实例。 | **卸下后验证再装门禁** → [W13.10/5](prototype/index.html#W13.10/5) · **查看旧 Maker 撤销** → [W13.10/2](prototype/index.html#W13.10/2) |
| [W13.10/5](prototype/index.html#W13.10/5) | OC Owner · 7ff6408 · Archived · 再装受阻 | 卸下后同一 Item 回到原钱包。私有搭配重放及实例再装审核均不可用。 | **查看独立实例成交** → [W13.10/6](prototype/index.html#W13.10/6) · **查看基线门禁** → [W13.10/3](prototype/index.html#W13.10/3) |
| [W13.10/6](prototype/index.html#W13.10/6) | Market Buyer · Component 成交 · Item 与 Product 分别核对 | Market Buyer 以 6 demo USDC 买下同一实例。Product 仍由 OC Owner 控制，原 Soul 的 Gear 保持空。 | **查看历史撤销迁移** → [W13.10/7](prototype/index.html#W13.10/7) · **回到起点** → [W13.10/1](prototype/index.html#W13.10/1) |
| [W13.10/7](prototype/index.html#W13.10/7) | OC Owner · 7ff6408 · 迁入历史 Revoked | 冻结包载入基线旧账本。刷新时原 Gear 仍在，卸下归还同一 Item，恢复历史标记后禁止再装和新发行。 | **转手给有同源 V1 的买家** → [W13.10/8](prototype/index.html#W13.10/8) |
| [W13.10/8](prototype/index.html#W13.10/8) | Market Buyer · 7ff6408 · 买家仍受历史撤销限制 | Market Buyer 独立购买原 Item。打开自己的 MAKER-TINY V1 衣柜，Gear 明确显示 admission revoked，Select Style 保持禁用。 | **回到迁移判断** → [W13.10/7](prototype/index.html#W13.10/7) |

**使用结果** 旧版撤销准入和候选归档各自检查保留、退出、应用门禁与实例转让。

**退出和恢复** 按构建选择对应控制入口，回同一 Soul 并卸下，再用原实例交易。

**验收** 独立 Item 的持有人、装备槽和 Product 控制者单独验证。

## 2026-11-17 产品重启轮 · 当前规则分镜

| 旅程 | 起点、关键操作与结果 |
| --- | --- |
| S08.08 上传后管理原 Soul | [原创建回执](prototype/index.html#S08.08/1) → [Owned](prototype/index.html#S08.08/2) → [Manage](prototype/index.html#S08.08/3) → [分阶段永久开启](prototype/index.html#S08.08/5) → [刷新后的衣柜](prototype/index.html#S08.08/7)。可从[原请求继续](prototype/index.html#S08.08/8)。 |
| W13.11 对准确 Soul 购买 Pack | [选目标](prototype/index.html#W13.11/1) → [付款确认](prototype/index.html#W13.11/2) → [同一 Soul 已购使用](prototype/index.html#W13.11/3)。切至[第二只兼容 Soul](prototype/index.html#W13.11/4)、[错钱包](prototype/index.html#W13.11/5)、[错版本](prototype/index.html#W13.11/6)，或[查询原签后结果](prototype/index.html#W13.11/7)。 |
| S08.09 两钱包读回 | [卖家衣柜](prototype/index.html#S08.09/1) → [转入并穿戴](prototype/index.html#S08.09/20)／[收纳](prototype/index.html#S08.09/21) → [首次报价](prototype/index.html#S08.09/3) → [撤单取回](prototype/index.html#S08.09/5) → [卖家最新清单](prototype/index.html#S08.09/6) ↔ [买家审阅](prototype/index.html#S08.09/8) → [原成交回执](prototype/index.html#S08.09/10) → [买家同 ID 的 Manage](prototype/index.html#S08.09/12) → [衣柜](prototype/index.html#S08.09/13) → [实际穿戴原收纳件](prototype/index.html#S08.09/22) → [回已购 Pack](prototype/index.html#S08.09/15) → [原钱包查回执](prototype/index.html#S08.09/16)。 |
| W13.12 历史撤销 | [买家交付清单](prototype/index.html#W13.12/1) → [原 Gear 仍在](prototype/index.html#W13.12/2) → [卸下与重装限制](prototype/index.html#W13.12/3) → [同一件留在衣柜](prototype/index.html#W13.12/4)／[取回后仍禁新装](prototype/index.html#W13.12/5)。 |
| S08.10、W14.05 内容与展示 | [买家当前钱包](prototype/index.html#S08.10/1) → [同一资产 Memory 授权](prototype/index.html#S08.10/2)或[公开展示控制资格待核](prototype/index.html#W14.05/1)。[前持有人](prototype/index.html#S08.10/3)读取相应权限。 |

[角色两钱包复跑和证据](pack-restart-2026-11-17.md)
