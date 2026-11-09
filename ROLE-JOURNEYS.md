# Animacraft 与 Soulidity 角色旅程图文稿

基线为已发布的 H5 v1.2.0（Git `75632fc`）、v3 手册及两站现有前端。图像来自 v3 原界面与受控界面采集，只做缩放。图下的操作序列用于说明检查顺序。Wayfinder 的上传分层、付费 Pack 的跨站接续和模拟钱包为 H5 扩展。相关图片和来源见 [截图清单](docs/role-images/sources.json)，所有手册编号见 [v3 逐条索引](v3-index.json)。

首批实际 H5 截图和逐步验收见 [角色旅程实走](docs/role-walkthrough/README.md)。

## 钱包与职责

| 现有钱包 | 开始旅程时的身份 | 换角色的交接点 |
| --- | --- | --- |
| Maker Creator | Maker 作者、Maker 准入审核者、官方装备发行者、Pack 作者、预置 Soul 卖家 | 发布后由 OC Owner 制作，或由 Market Buyer 购买。外部作者提交 Product 或 Pack 后，由此钱包审核对应 Maker 版本 |
| OC Owner | Player、原创 OC 持有人、上传者、外部装备或独立 Pack 作者、Collection 创建者、Soul 卖家 | Complete 后检查原 Soul，准备出售时切 Market Buyer 验证交付 |
| NFT Holder | 持有 TINY Starfarer Original 的 NFT 用户 | Personal Join 在此钱包选原 NFT。切换其他钱包确认原 NFT 与创建请求隔离 |
| Market Buyer | Soul、独立 Item、Collection Right 和付费 Pack 的买家、二手 Soul 持有人、内容读者 | 核对钱包入账，再回原卖家核对持有、凭证和收益 |
| 未连接 | 游客，可浏览公开详情、报价和样例试穿 | 进入写操作时选择相应演示钱包 |

## 01 Maker 作者

| 旅程 | 入口与步骤 | 检查点 |
| --- | --- | --- |
| 草稿和版本 | Creator Studio → New OC Maker → 空白画布或模板 → 添加 Part、Item、Style → Save → History | 使用原 Parts 列表的缩略图、眼睛、槽位和选中操作。预览隐藏只作用于当前画布，检查点可以读回 |
| 发布可换装 Maker | Composable Items → 启用衣柜 → 为 Part 指定 Fixed 或 Slot → 容量、默认样式、独立 Item 和外部准入 → 发布前校验 → 分阶段确认 | Required Slot 有可用默认样式。固定底图与可替换槽分开。首次确认可换装版本后启用为永久，固定历史为只读 |
| 发 V2 | 编辑下一草稿 → 发布 → 用 OC Owner 打开旧 Soul → Wardrobe 查看其绑定 V1 → 用 V1 样式换装 → 单独打开新 Player | V1 与 V2 用各自的槽、样式和许可。V1 已确认的付费 Maker 权益可以打开 V1 Player，V2 的许可单独计算 |
| 控制上架 | Creator Studio → Manage → 下架或恢复 Maker → 在 Templates 检查 → 旧 Soul 查绑定来源 | 入口上下架与既有 Soul 的永久衣柜分开。发布动作产生新版本 |

<img src="docs/role-images/J06.jpg" alt="J06 原 Animacraft 编辑器，包括 Parts 列表、画布和检查器" width="940">

<img src="docs/role-images/J13C.jpg" alt="J13C 原 Composable Items 的固定部位、装备槽和兼容设置" width="940">

## 02 装备与 Pack 作者、审核者

| 旅程 | 入口与步骤 | 检查点 |
| --- | --- | --- |
| Base Item | Maker Creator → Item Studio → 精确版本、Part、已发布 Style → 审核并发布 Product → 选择收件钱包 → 发行 Item | Product 定义与独立 Item ID 分开。发行目标钱包可以在 Components 找到 Item |
| 外部装备 | OC Owner → Item Studio → 目标 Maker 版本及槽 → 上传尺寸一致的 PNG → 审核、存储、认证、发布 → Maker Creator 在 Product 页准入 → 切回发行者发行 | 允许公开或认证准入以 Maker 版本为准。已发行 Item 的所有权归收件钱包 |
| 暂停与撤销 | 外部作者暂停 Product → 持有人读装备；Maker Creator 撤销指定 Product 的准入 → 持有人刷新衣柜 → 检查已装备、改其他槽、卸下、再尝试装备 | 暂停可恢复。撤销该 Product 的精确准入记录是永久动作。保留已装备快照和钱包资产，持有人可卸下；新装备、换款、移槽和卸下后重装要走当前准入校验 |
| 付费 Pack | 作者 → Expansion Packs → Maker 精确版本、Part 与 PNG → 设置访问价、Complete 费用及配额 → 发布；若为外部作者，切 Maker Creator 准入 | 已发行访问凭证归钱包。暂停新增购买可恢复；已持凭证保留。访问价、Complete 扣额与衣柜装备分开 |

<img src="docs/role-images/J13H.jpg" alt="J13H 现有前端读取已发布 Maker 目标与外部素材历史" width="940">

<img src="docs/role-images/J13D.jpg" alt="J13D 现有 Expansion Pack 入口" width="940">

## 03 Player 与原创 Soul 持有人

| 旅程 | 入口与步骤 | 检查点 |
| --- | --- | --- |
| Player Complete | Templates → 对应版本 Player → 阅读许可或购买 Maker access → 选择 Parts、Style → 编辑 Persona 和初始 Memory → 导出或 Complete → 钱包确认 → My Souls | 导出文件、Complete、持有记录分别核对。结果页和详情的 Soul ID 一致 |
| 设置和使用衣柜 | Soul 详情 → Wardrobe 页签 → 从角色状态进入衣柜或设置 → 选身体或 Gear → 试穿 → 审核并应用 | 原成图、试穿、当前装备分别显示。撤销试穿回到当前装备。全部卸下后仍有永久衣柜与固定层 |
| 保存穿搭 | 衣柜 → 解锁 Named loadouts → Save current → 存储审核 → 指针审核 → 查看、改名、应用或删除 → 刷新、关页重开 | 保存是当前装备的引用。修改或删除搭配不会变更当前装备。失效引用在应用预览指出原因 |
| 内容与管理 | My Souls → Soul Detail → Persona、Memory、Sprite 或 Access → 追加内容、绑定 Sprite、授权或撤销范围 | 当前钱包、内容与授权范围独立，转售后新持有人管理当前内容；已撤销的权限即时反映 |

<img src="docs/role-images/J18.jpg" alt="J18 Player 开始制作前的原使用许可弹窗" width="940">

<img src="docs/role-images/J22.jpg" alt="J22 Player 原导出与完成角色预览" width="940">

<img src="docs/role-images/J35L.jpg" alt="J35L 原衣柜合成预览，核对实际角色图层" width="940">

<img src="docs/role-images/J39A.jpg" alt="J39A 原已解锁的命名穿搭列表" width="940">

<img src="docs/role-images/J31E.jpg" alt="J31E Sprite 版本激活后的原详情状态" width="940">

<img src="docs/role-images/J33.jpg" alt="J33 Soul 原授权范围及地址设置" width="940">

## 04 独立创建者与 NFT Holder

| 旅程 | 入口与步骤 | 检查点 |
| --- | --- | --- |
| OC Owner 直接创建 | New → Create Soul → 基础信息、封面裁切 → Persona / Memory → 预览 → 存储与发行 → My Souls | 可以保留封面模式，或在 H5 分层扩展中提供底图和独立 PNG 后开启衣柜。确认前可返回，确认后同一 Soul 的开启状态永久 |
| OC Owner 导入 | New → Import Soul → 选数据和映射 → 补生活内容 → 预览与确认 → My Souls | 原始来源文件和映射可追溯。格式错误回到同一草稿。签后未知查询原请求 |
| NFT Holder Personal Join | New → Personal Join → 选持有的原 NFT → 补内容 → 预览 Original NFT → 分段确认 | 复核原 NFT 身份和持有人。相同原 NFT 的重复创建受限 |
| Collection 创作者 | New → Create Collection → 容量、版税与 Right → 批量导入 → 核对成员 → 逐批发行 → 集合详情 | 已成功的成员与待处理批次分别显示。部分失败只续办剩余阶段。Right 的新持有人和成员持有人各自核验 |

<img src="docs/role-images/J02.jpg" alt="J02 现有 Soulidity New 菜单" width="940">

<img src="docs/role-images/J24A.jpg" alt="J24A 原封面裁切界面" width="940">

<img src="docs/role-images/I05.jpg" alt="I05 导入映射原界面" width="940">

<img src="docs/role-images/P06.jpg" alt="P06 Personal Join 的原 NFT 与新 Soul 预览" width="940">

<img src="docs/role-images/C10.jpg" alt="C10 Collection 预览及不同成员的状态" width="940">

<img src="docs/role-images/C29.jpg" alt="C29 Collection 已完成和剩余批次" width="940">

## 05 卖家、买家与访客

| 旅程 | 入口与步骤 | 检查点 |
| --- | --- | --- |
| 买付费 Pack | Market → Expansion Packs → 兼容版本和收费 → 钱包确认 → My Souls → Pack access → 选择 Soul → 附加定义 → 选款应用 | 购得的是当前钱包的凭证。附加属于该 Soul 的当前持有期；可卸下 Pack 样式。衣柜用款不扣 Complete 配额 |
| 卖用过 Pack 的 Soul | 持有人看当前装备 → List Soul → 核对卸下清单和修订 → 确认 → 买家复核交付范围 → 买入 → 同一 Soul Wardrobe | 取消审核保留装备；确认挂牌移除可换选择。撤单保留 Soul 与钱包权益，装备留在空槽或默认状态。买家收到 Soul 和其绑定来源，卖家保留钱包凭证和独立 Item |
| 独立 Item 买卖 | 卖家打开 Item → 核对持有、装备占用和可用性 → 挂牌 / 撤单 / 改价 → 买家付款 → Components → 兼容 Wardrobe | 交付准确 Item ID。撤销准入或暂停的 Item 仍可能作为资产转手，报价明确标出当前装备限制 |
| Collection Right | 进入 Collection → 核对报价和 Right → 付款 → 查持有人及收益 | 交付 Right 权益。成员 Soul 和创建者的管理身份单独检查 |
| 收藏与恢复 | Market → 收藏或准备购买 → 取消、拒签、结果未知 → Saved requests → 原钱包查询 | 原请求只结算一次。备份和历史按准备钱包可见，状态未知的签名先查询再做冲突操作 |
| 访客 | Soul 详情 → Wardrobe，或 Wayfinder 公开试穿 → 登录演示钱包 | 可读状态和下一步可见。持有人才能确认设置与修改，买家先完成购买。正式设置和试穿可区分 |

<img src="docs/role-images/J36B.jpg" alt="J36B 现有衣柜连接 Pack 定义与选样式的界面" width="940">

<img src="docs/role-images/J45.jpg" alt="J45 Soul 出售时原界面的装备卸下和出售授权审核" width="940">

<img src="docs/role-images/J48.jpg" alt="J48 买独立组件的原签名审核" width="940">

<img src="docs/role-images/C25.jpg" alt="C25 Collection Right 原购买确认" width="940">

<img src="docs/role-images/J50.jpg" alt="J50 钱包收藏和请求恢复的原入口" width="940">

## 06 状态归属与可撤范围

| 对象 | 归属与生效范围 | 可撤或永久 |
| --- | --- | --- |
| Soul、OC、原封面、永久衣柜和绑定 Maker 版本 | 随 Soul 交付。旧 Soul 持续读其原版本 | 草稿和试穿可取消。确认开启永久。新 Maker 版本独立发布 |
| 当前换装、Pack 附加和私有搭配 | 绑定 Soul 的当前持有期。卖家可查询原钱包历史；买家从自己的持有期和新私有库开始 | 可卸下样式或删除私有搭配。挂牌确认清理可换选择，撤单不会自动装回 |
| 独立 Item | 跟该 Item 的当前钱包持有人。Soul 转售保留卖家的 Item | 持有人可卸下或单独交易。上架和撤单只操作该 Item 的交易记录 |
| 付费 Pack access、Maker access、使用配额 | 跟购买钱包和精确发布版本。Pack 附加与钱包凭证分开 | Pack 作者可以暂停新增购买后恢复。已购凭证保留；Soul 转售不交付凭证 |
| 外部 Product 准入 | Maker 审核者管理特定版本的 Product 准入 | 撤销指定准入记录永久，禁止新装备；持有人仍可保留现有已装备层、卸下和持有 Item |
| Product 发行生命周期 | Product 控制者管理发行状态 | 暂停可恢复；归档永久。现有装备和资产所有权由其快照与钱包记录维持 |
| 内容、访问、私有权限 | 内容属于 Soul；当前持有人管理权限 | 授权可按范围撤销。转售开启新持有期，旧授权和私有搭配不带给买家 |
| 已签名而结果未知的请求 | 原钱包和原交易 | 先查询原交易。正在冲突的操作等待结算，设备或挂牌修订不一致时重新审核 |

## 07 审计与版本

第一轮在 v1.2.0 实际浏览器操作六组组合。旧 Soul 的 V1 换装和 Pack 凭证隔离成立；固定版本的已付 Maker access 没被 Player 正确识别；撤销后仍出现对同一 Product 的重新准入入口；旧挂牌报价没有校验换装修订；暂停 Product 仍可尝试新装备；Soul 页缺少固定 Wardrobe 页签，Creator Parts 与 Soulidity 导航偏离原件。每组的实际观测和脚本在 [第一轮记录](qa/conflict-round-1.json) 与 [浏览器脚本](qa/conflict-browser.mjs)。

第二轮在 v1.3.0 用同一脚本换角色、刷新并重跑六组组合，检查修复后的版本许可、永久 Wardrobe、已购凭证、撤销后卸下、挂牌修订和原组件。见 [第二轮记录](qa/conflict-round-2.json)。上传、发行、付费 Pack、旧数据和窄屏也在 [装备回归](qa/equipment-result.json) 重跑。

以下两张图为第二轮从 v1.3.0 H5 采集的回归截图。原界面参照在前面的各角色旅程中。

<img src="docs/role-images/v1.3-creator-parts.jpg" alt="v1.3 Creator 使用原 Parts 列表，包括缩略图、预览和槽位控制" width="940">

<img src="docs/role-images/v1.3-soul-wardrobe.jpg" alt="v1.3 手机端 Soul 详情的 Wardrobe 页签、永久状态和打开衣柜按钮" width="360">
