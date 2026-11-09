# 18 · 状态覆盖

一个人可以同时是卖家、原创作者和 Maker 控制者。每行固定目标对象和动作，再分权属、资格与终态。已有编号作为父项，子编号在相同画面复用时也保留可定位的差异。打开 [可浏览原型](index.html)，按子编号查看逐屏操作、按钮、状态变化和验收点。

| 子情境 | 主体／权限 | 所有权 | 生命周期 | 资格／付费 | 使用／锁定 | 来源／版本 | 交易／授权 | 结果／恢复 | 证据口径 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [M01.01 从 Owned 直接挂牌 Starfarer](index.html#M01.01/1) | 当前 owner | 同钱包持有 | 未挂牌 → Listed | 无 Pack Pass | 默认 Body / Gear | MAKER-TINY V1 | 仅 Soul 本体 | 确认并生成挂牌回执 | H5 实测 |
| [M01.02 从 Owned 出售尚未开衣柜的 Soul](index.html#M01.02/1) | 当前 owner | 同钱包持有 | 撤单后未挂牌 | 合格标的 | 无衣柜 | Direct create · Collection 成员 | 本体挂牌 | 普通表单确认 | H5 实测 |
| [M01.03 身上有 Pack 样式与独立 Item 的本体挂牌](index.html#M01.03/1) | 当前 owner | Soul 与 Item 同钱包，Pass 钱包归属 | 未挂牌 → Listed | 已有付费 PASS-00102 | Body 独立 Item，Gear Pack Style | MAKER-TINY V1 | 本体挂牌且卸装 | 预览与确认分开 | H5 实测 |
| [M01.04 禁售或托管资格未确认](index.html#M01.04/1) | owner / 托管控制者 / 错钱包 | 待证、绑定或受限 | 未挂牌 | 待核发布配置与 sale gate | 可能另处锁定 | NFT 关联 / 旧谱系 / Account | 申请本体出售 | 资格阻断 | 待决 · 设计补图 |
| [M02.01 现有挂牌改价](index.html#M02.01/1) | 挂牌卖家 | 卖家仍持有 | Listed → Listed | 有效挂牌 | 装备只读 | MAKER-TINY V1 | 挂牌修订递增 | 旧买单作废 | H5 实测 |
| [M02.02 撤单后回 Owned](index.html#M02.02/1) | 挂牌卖家 | 卖家仍持有 | Listed → Unlisted | 有效挂牌 | 先前已卸下 | MAKER-TINY V1 | 撤单 | 恢复可编辑，空槽不复装 | H5 实测 |
| [M02.03 原生候选开市时原子改价](index.html#M02.03/1) | 当前订单 seller | 原 Listing 实际托管 | Active → Cancelled + 新 Listed | 新价格与有效期 | 保持承诺的范围 | 拆包 Native | relist_soul | 原子关旧建新 | 拆包候选 · 设计补图 |
| [M02.04 暂停时退出既有原生订单](index.html#M02.04/1) | 当前挂牌卖家 | 合格对象在该单托管 | Active / 全局或 Secondary 暂停 | 当前订单 revision | 冻结清单 | soulidity_market 拆包候选 | 改价原子重挂／原单取消 | 只有有效新单才接收付款 | 拆包候选 · 设计补图 |
| [M04.01 原生整包冻结清单](index.html#M04.01/1) | 合格卖家 | 有效 Soul 托管 | 清单冻结 → Listed | 当前发布组合与 fee revision | Bound / Reference / Slot 分列 | 拆包 Native 候选 | 整包随根移交 | M15 按同一 Manifest 逐项验 | 拆包候选 · 设计补图 |
| [M04.02 有 Vault 的整包逐件核对](index.html#M04.02/1) | 合格卖家 | 根及 Vault 真实托管 | 已安装 Vault | 可读 Snapshot 和允许的对象 | 存入资产与钱包资产分开 | 拆包 Vault | 随根承诺及代际接管 | 按读回而非名称认定 | 拆包候选 · 设计补图 |
| [M04.03 无法承诺完整交付的整包](index.html#M04.03/1) | 当前 holder | 外部组件归属冲突或未证 | 未挂牌 | 无可验证 Manifest/限制未过 | 他处占用或有未支持义务 | 精确协议待证 | 不提供整包报价 | 确认前阻断并返回 | 待决 · 设计补图 |
| [M05.01 待签旧价直接换新报价](index.html#M05.01/1) | 非卖家买方 | 卖家仍持有 | Listed 价格已变 | 同一钱包的新报价 | 有效当前单 | MAKER-TINY V1 | 旧价失效 | 旧单零扣款并归档 | H5 实测 |
| [M05.02 卖家已撤单，原买价失效](index.html#M05.02/1) | 待签买家 | 仍归卖家或已退托管 | Cancelled | 无可签当前报价 | 退出由原卖家 | 拆包候选。H5 可识别撤单 | 拒绝旧单 | 仅在再次挂牌时出现新报价 | 拆包候选 · 设计补图 |
| [M05.03 被抢先买入或已换代](index.html#M05.03/1) | 原待签买家 | 当前 owner 已不同 | Sold / 换代 | 无旧购买资格 | 旧托管已释放 | H5 订单状态 + 拆包候选 | 首个有效确认获交付 | 查原请求而非补扣 | 拆包候选 · 设计补图 |
| [M05.04 装备修订、整包承诺或费率快照变更](index.html#M05.04/1) | 原准备者 | 与原对象相同或权限已变 | 待签 → 重审 | revision / manifest / fee / Right hash 变更 | 装备或清单已改变 | H5 修订冲突。拆包候选完整承诺 | 拒绝旧清单或费率 | 返回当前审核再签 | 拆包候选 · 设计补图 |
| [M05.05 原请求钱包不匹配](index.html#M05.05/1) | 错钱包／原准备者 | 无当前卖家权限 | 待签或已挂牌 | 钱包失败 | 持仓作用域不同 | H5 wallet / 候选 Coin<C> | 访问被拒或需换上下文 | 回原钱包读原请求 | H5 实测 |
| [M05.06 取消审核或确认失败后恢复](index.html#M05.06/1) | 原准备者 | 权限仍在需重验 | Cancelled / Failed / Declined | 当前报价仍合格时可恢复 | 还未确认 | H5 请求回执 | 取消或失败 | 同请求恢复或明确退出 | H5 实测 |
| [M05.07 已签结果未知，查原请求](index.html#M05.07/1) | 原签名者 | 状态未知时不提前推断 | Signed / Unknown → confirmed | 原请求及签名引用 | 待查期间防止冲突 | H5 提款已实测。候选 digest 按真实节点 | Query original transaction | 同 REQ 读回，无重复扣费 | H5 实测 |
| [M05.08 报价仍有效但余额不足](index.html#M05.08/1) | 合格买方 | 未交割 | 有效 Listed | 余额不足 | 不改变持有 | H5 spend / 候选 Coin | 支付失败 | 补余额后重新检查现价 | H5 源码可达 · 待实跑 |
| [M05.09 真实网络或支付币种错误](index.html#M05.09/1) | 合格原主体，环境不符 | 实际对象需目标网络 | 未签／待重审 | 错误网络或 Coin | 无确认 | 拆包候选 Coin<C> | 拒绝跨网络或错币签名 | 重接网络／按准确币种重审 | 拆包候选 · 设计补图 |
| [M05.10 过期挂牌仍留托管](index.html#M05.10/1) | 原买家／原卖家 | 过期订单仍可能持资产 | Expired 未取消 | 到期报价不可签 | 原托管待合法退出 | 拆包候选 Clock | 拒绝买入，卖家可退出 | 核对 Cancelled 后同一对象 | 拆包候选 · 设计补图 |
| [M10.01 卖家兼原创作者，来源 Maker 单列](index.html#M10.01/1) | 卖家／原创作者／Maker 来源 | 创作者与卖家同钱包，来源作者另钱包 | Sold | 原单按收款身份 | 原定版本 V1 | H5 wallet revenue | 本体二手分账 | 可提 11.46 | H5 实测 |
| [M10.02 卖家、原创、Maker 来源分离并直接收款](index.html#M10.02/1) | 三个可分离的受益身份 | 所有权与版税快照分开 | Sold / 再售 | 准确的来源与费率 | 不依当前穿戴 | 拆包候选 maker_resale | 直付钱包与协议入库 | 逐地址核 Coin effects | 拆包候选 · 设计补图 |
| [M10.03 付费内容收入与交易结算分开](index.html#M10.03/1) | 内容卖方／协议 Admin | 内容访问资格按 scope | 付费请求已确认 | 正确买家与期限 | 读取已购内容 | Native paid access / H5 额度 | 内容收费非 Soul 交割 | 核对支付和 access 回执 | 拆包候选 · 设计补图 |
| [M11.01 Maker 访问购买与 Complete 分开归因](index.html#M11.01/1) | 当前 Maker Control | Ledger 根属 Maker Product | 已购买访问／已 Complete | 对应 Release 与当次费用 | Complete 配方与使用费单列 | 拆包制造候选 | Primary Access 或 Complete | 同根不同收入来源 | 拆包候选 · 设计补图 |
| [M11.02 Pack 访问购买入 Pack 根](index.html#M11.02/1) | 当前 Pack Control | 收入根属于 Pack，不是父 Maker | 已购／暂停／归档 | 原 Pass 的权利单查 | 已有 Pass 与新购买分离 | 拆包 Product Ledger / H5 wallet | 付费访问收入 | 核对本根和原 Pass | 拆包候选 · 设计补图 |
| [M11.03 V8 Pack Complete 使用费、免费额与收入](index.html#M11.03/1) | 原收款人／Pack 控制者 | V8 精确 PackTreasury | 已使用，免费／付费／失败分开 | 相应 Pack 额度与可用性 | 配方明确选用 | H5 模拟。V8 source 已读 | Pack 使用费 | 逐 Release 对账 | V8 Runtime 源码 · 设计补图 |
| [M11.04 Product 发行收入与独立 Item 二手分账](index.html#M11.04/1) | 发行控制者、实例卖家或作者 | Product 与实例各自持有 | 已发行／已转售 | 按 Source 政策 | 卸装/适用性另验 | 拆包 Item market / manufacturing | Product 收费与 Item resale 分开 | 由原回执证明收入 | 拆包候选 · 设计补图 |
| [M11.05 Control 换手时核对未提 Product 收入](index.html#M11.05/1) | 旧／新 Control 持有人 | 收入留根，提款权限随 Control | 暂停后挂牌 → 转交 | 配对 Control 与有效 manifest | 实际 Control 托管 | 拆包控制交易候选 | 收入快照随标的冻结 | 已提钱包余额和未提金库分离 | 拆包候选 · 设计补图 |
| [M12.01 直销订单与无适用渠道费](index.html#M12.01/1) | 卖家／买家／协议权限人 | 同资产按回执交割 | 已完成 | 直销政策 | 无渠道授权 | 普通 gross 路径 | 不生成 Channel 收入 | 分账按原单 | 拆包候选 · 设计补图 |
| [M12.02 成员成交按当前 Collection Right 收款](index.html#M12.02/1) | 当前 Right 持有人 | Right 与成员 Soul 分开 | 成员 Sold | 真实成员绑定与适用份额 | 成员持有人和 Right 钱包不同 | H5 成员 gross 模拟。候选另用 ask | 成员版税 | 0.60 可提 | H5 实测 |
| [M12.03 Collection Right 本身出售与后续版税](index.html#M12.03/1) | Right 卖方／受让方 | Right 所有权换手 | Right Sold | 可转移 Right 且合格托管 | 成员仍各自持有 | 拆包 Collection | Right 收益与成员未来分成分开 | 原单和后续订单分别查 | 拆包候选 · 设计补图 |
| [M12.04 Channel 协议成交与服务佣金](index.html#M12.04/1) | Channel owner / producer / 消费者 | Instance、协议和生产权分别存在 | 当前代际已消费 | 同意的版本、quota、intent | 未暂停且有效才可新执行 | 独立 soul_channel 候选 | 佣金进 Instance，余款给生产侧适配器 | 按原事件、出口和余额 | 拆包候选 · 设计补图 |
| [M12.05 协议费用按 Config 收入根归集](index.html#M12.05/1) | 协议 Admin | Config 根，非普通钱包 | 已结算或暂停 | 匹配 Admin 与恢复身份 | 独立金库 | 拆包 economics | 入库与提现分开 | 核对币种净额和旧订单 | 拆包候选 · 设计补图 |
| [M13.01 H5 演示提现与余额读回](index.html#M13.01/1) | 收益钱包 | 钱包累计收入 | 可提 → 已提 | 金额 > 0，原钱包 | 交易已完成 | H5 wallet revenue | 整笔余额提现 | 同一请求一次入账 | H5 实测 |
| [M13.02 Product / Pack 金库的合法提款](index.html#M13.02/1) | 持匹配 Control | 收入归产品根 | Active / Paused | 正额且不超余额 | 仅合法退出 | 拆包 Product/Pack | withdraw_income | 原 attempt 对账 | 拆包候选 · 设计补图 |
| [M13.03 协议暂停后的 Admin 提款](index.html#M13.03/1) | 匹配 Admin | 协议收入根 | Paused 或 active | 恢复身份成立 | 新交易与退出分离 | 拆包 Config | withdraw_income | 暂停仍可合法退出 | 拆包候选 · 设计补图 |
| [M13.04 Channel 实例暂停后的收入退出](index.html#M13.04/1) | 当前实例 owner 与 Cap | 当前 Instance 收入 | Paused / Agreement terminal | 合格版本与实例 | 与 Maker/协议金库分离 | 独立 Channel | withdraw → Coin | 核对实际交易摘要与 Coin | 拆包候选 · 设计补图 |
| [M13.05 错钱包、错 Cap、无可提或非法金额](index.html#M13.05/1) | 无权限／空余额请求者 | 不持有可提款权限 | 无收入、已提或权限已转让 | 币种、地址或金额不合格 | 根绑定错误 | H5 wallet / 候选 Cap | 拒绝提款 | 切准确账户或改金额重审 | 拆包候选 · 设计补图 |
| [M13.06 余额修订变动、提款重放与索引延迟](index.html#M13.06/1) | 原签名者／当前授权人 | 独立根 | 待签 revision 改变 / 已确认待索引 | 收入变化或原 attempt 已用 | 同原请求恢复 | 候选 Ledger CAS。H5 金额一致性 | 先回查、必要时新审核 | 仅一次有效净扣 | 拆包候选 · 设计补图 |
| [M13.07 Collection Right 钱包提取 0.60](index.html#M13.07/1) | 当前 Right 持有人 | 钱包累计 0.60 | 可提 → 已提 | 该钱包自己的实际已确认收入 | Member sale 已完成 | H5 wallet revenue | 提现 Collection royalty | 82.00 → 82.60 | H5 实测 |
| [M13.08 V8 Pack Treasury 的合法提现](index.html#M13.08/1) | 匹配 Pack owner 与 Cap | Treasury 绑精确 Release | Active / Paused / Archived 源码路径 | control epoch 匹配且金额有效 | 原凭证历史与提现独立 | 原 Animacraft V8 Runtime | withdraw_pack_revenue_v8 | 实际 Coin 与 Treasury 读回 | V8 Runtime 源码 · 设计补图 |
| [M14.01 同一 Soul 从卖家交给 09 再回收益](index.html#M14.01/1) | 卖家、买家、原卖家 | 同一 ID 换手 | Listed → Sold | 同一当前报价 | 装扮状态按实际本体路径 | MAKER-TINY V1 | 交接 09 / 收益 | 买家 Owned 与卖家 Activity | H5 实测 |
| [M14.02 成交后卖家保留的资产与请求](index.html#M14.02/1) | 原卖家 | 不再持有 Soul，仍持 Pass/Item | 已售 | 自身合法历史 | 装备占用已释放 | H5 原持有期 | 本体销售 | 在钱包继续使用自己的资产 | H5 实测 |
| [M14.03 候选交割对账与待索引分流](index.html#M14.03/1) | 原双方与候选收款人 | 实际原单和新托管 | Sold / index delay | 有效原收据 | 对象清单可读回 | 拆包原生候选 | 原子交付和分账 | 同单逐项读回 | 拆包候选 · 设计补图 |
| [M14.04 首次以 10.00 挂牌直接交给 09](index.html#M14.04/1) | 原双方 | 同一 Soul 换手 | Listed → Sold | 10.00 当前报价 | 本体，按实况卸装 | MAKER-TINY V1 | 首次挂牌后直接交接 | 新持有人与收益读回 | H5 实测 |
| [S11.01 前持有人查看合法历史](index.html#S11.01/1) | 前 owner | Soul 已属于 Market Buyer | Sold · ownership epoch +1 | 原钱包可查自身请求 | 当前衣柜管理失效 | H5 同一 Soul / 原账本 | 历史只读 | 旧权限受阻 | H5 实测 |
| [S11.02 原 Control、已撤授权及换代边界](index.html#S11.02/1) | 前控制者或旧被授权钱包 | 权限来源已变更 | handover / revoked / expired | 旧 scope、代际或 Cap 待重验 | 历史效果与新访问分开 | 拆包应用与 Vault / v8 各谱系 | 新签名或新读取受限 | 原收据可按权限找回 | 拆包候选 · 设计补图 |

## 不可达与需要保留的分流

| 条件 | 处理 | 为什么 |
| --- | --- | --- |
| 匿名、错钱包、前持有人直接更价/撤单 | 到 M05.05 / S11.01 查公共面和原历史 | 市场管理与原请求均验证当前持有人／准备者 |
| 买自己挂牌、旧价买已改价、未挂牌仍可付款、已售还可撤 | 禁止或显示失效，M05.01–03 | 同一有效订单、卖家、当前 revision、当前买家必须同时成立 |
| 用 Owned 卡加衣柜或换装，关闭已永久开启衣柜 | 管理入口进同一 Soul。挂牌中只读。原永久能力保留 | 卡片动作限 Manage 与 Sell/Manage listing，衣柜开启是永久能力 |
| H5 同时卖钱包 Pass、独立 Item、别人的 Reference 或把原作者旧私有搭配给买家 | 明示排除，M01.03 | H5 的挂牌会卸装。钱包购买和当前 Soul 是独立对象 |
| 未知已签立即换新、重报或归档 | 先查原 digest，M05.07 | 结果未确定时同动作可能已成交 |
| 普通卖家提协议库、旧控制者提新控制的 Product 库，过期或错 Cap 强行退出 | M13.05 阻断 | 当前权限与根、额度和真实网络独立校验 |
| 暂停仍可发新挂牌、买入或改价重挂 | 依实际 gate 拒绝。走已有合法取消或提款，M02.04/M13.02–04、M13.08 | 新业务门禁和退出校验独立 |
| 将 Collection floor 视为每条市场谱系强制最低价 | 先读实际约束。H5 与候选规则分列 | 原始候选不应由 UI 名称推断强制性 |
| 将与绑定根一起读到的 Reference 解释为他人资产所有权 | M04.01 分类显示 | 引用、实际嵌入和钱包资产是三个边界 |
| 任意整包、非零嵌套收益与未知托管可签 | M04.03 阻断并保留待决 | 尚无合格谱系与资金分配证据 |
| 候选或 H5 成功当作真实生产放行 | Handoff 等下一冻结。生产另需两钱包及资金实际效果 | 历史公开配置、局部 CI 与演示都不证明当前生产交易准入 |

## 同屏等价与不等价

- 本体来源不同但都由当前钱包持有、满足同一路径、没有卸装项时可共用 M01.02 表单。若有衣柜但槽为空，仍需要读永久能力与版本。遇 NFT、托管或旧谱系资格未知转 M01.04。任一资格未证不得从有类似名字的对象套用。
- M01.01 与 M01.03 共用审核和确认骨架。默认 Maker 样式、已装独立实例、Pack 定义、钱包 Pass 和当期私有搭配必须分行，退出与转交不同。
- M02.01 与 M02.03 复用改价控件。H5 更新 marketRev，拆包候选原子关闭旧 Listing 再建新 Listing。M02.02 是 H5 撤单，M02.04 单列候选暂停退出。
- M05 的请求卡共用旧摘要、状态、原钱包和回入口。旧价仍有新挂牌、撤单无新挂牌、过期仍托管、他方抢先成交、修订失效、余额不足、错钱包与签后未知分别有不同后续动作。
- M10–M13 共用订单与收入明细骨架。钱包直收、钱包模拟可提、Product/Pack 根、协议 Config 根、Channel Instance 余额各自保留来源、权限和提款回执差异。当同一钱包兼多个角色时合计余额，仍分列收入原因。
- S11、M14 共用原回执入口。买家接管、原卖家合法历史、旧代际拒绝、已确认待索引各自分开。已收款、可提、已提和未归属分别读回。
