# 角色 17 · Physical J17 合约候选复验

Drive「验收清单」第 34 行 J17 要逐步验发行、资格、领取／交易、消耗和链外履约。2026-11-17 读取时首轮和二轮均为「待验收」。[J17 验收行](https://docs.google.com/spreadsheets/d/1ul4bwOFgcwEU5rnDq1Ayd5FIpKSHDsXXF3FWCCn-OHs/edit#gid=1200377591&range=A34:K34)

本轮使用本地拆包候选 `release/sprint-01/contract-source/move/soulidity_v1`，从同目录复制 `move`、`fixed-deps` 和 `candidate-dependencies` 到临时目录后运行。Sui CLI `1.83.1-6a567faf6de1` 的 SHA-256 经候选清单核对为 `4010e6dad09115bf2562bbb9626c538462a33c11adbc61d4ce0351d562045b31`。

| 测试 | 结果 |
| --- | --- |
| 原始 `physical_tests` | 74/74 通过。覆盖真实类型的版本登记、资格、免费领取、精确支付、Canonical Soul 证物化、托管、撤单、过期和错误报价、非持有人消耗、重复交易与供给不回补。已有 Base 场景从领取接续到买家成交和消耗。 |
| 新增付费 Pack Physical 连续场景 | 1/1 通过。VM 钱包 A `@0xb` 按精确来源买入后挂牌，B `@0xc` 用原托管子对象和买家报价接收。同一 ID、序号、Registry 和 provenance 保留，epoch 从 0 到 1，毛额 101、卖家净额 89。B 消耗后钱包无该对象，同一策略 issued=1、consumed=1。原发行和成交回执仍能查询。 |

[原始与补充测试结果](results.txt) · [新增的 Move 测试](pack-resale-consumption.move.inc)

## 复跑

```sh
vm_dir=$(mktemp -d)
cp -R "$SOURCE_ROOT/move" "$SOURCE_ROOT/fixed-deps" "$SOURCE_ROOT/candidate-dependencies" "$vm_dir/"
"$SUI_BIN" move test -p "$vm_dir/move/soulidity_v1" physical_tests
cat docs/role-runs/17-component-trader/ecosystem-v2/physical-vm/pack-resale-consumption.move.inc >> "$vm_dir/move/soulidity_v1/tests/physical_tests.move"
"$SUI_BIN" move test -p "$vm_dir/move/soulidity_v1" role17_paid_pack_physical
```

| 源文件 | SHA-256 |
| --- | --- |
| `sources/physical.move` | `15ca4e3ffbd580cee11dc50928206f3cc4080e7631ddd74c956b02fdd846e686` |
| 原始 `tests/physical_tests.move` | `f207a2dd83597be4923ababf0089e556f3a635e878f8342e72841e21a7b34984` |
| 加入该场景的 `tests/physical_tests.move` | `fc64f8f8cf47a6008137bcebbdacb3a82a3a79b60f1c917aaa6945d207ef70f2` |

## 仍需联调的入口

| 旅程 | 需要接入的实际证据 |
| --- | --- |
| H01–H07、H09 · 策略、发行、交易、消耗 | 发布方确认网络、Physical 入口与对应包／Maker Release／Registry／Treasury／币种。用已部署版本的有效实例、签名钱包和索引读回同一对象、序号、epoch、余额、回执和消耗事件。当前结论来自拆包候选的 VM，v8 和部署后的行为各有自己的验收结果。 |
| H08 · 履约 | 服务方提供订单 ID 与 Physical 关联、实际地区与状态接口、发货或核销证据及失败／退款处理。链上消耗回执与订单事件分别展示。 |
| H10 · 券 | 需要独立券协议、发券方与策略绑定、真实券及成功／过期／错券样本。当前 VM 的免费领取、付费发行和证物化均由对应策略及资格驱动。 |

正式 J17 验收仍待部署、钱包签署和服务证据。本地执行未提交链上交易。
