# PACK-UI-01 · Pack 市场的购买权限提示

`fa692e8`，Chrome 157.0.8103.79，390px 新会话，Market Buyer 无兼容 Soul。打开 `#/so/market/packs`，市场说明称 Expansion Packs 给钱包访问权，卡片同时展示 4.00 demo USDC 的 Archive Expedition Pack。进入该付费商品后，实际页面要求先取得兼容 Soul，购买按钮正常隐藏。市场入口和实际购买权限相冲突。 [复现结果](results.json) · [市场提示](01-paid-pack-market-notice.png) · [实际商品门禁](02-paid-pack-detail-correct-gate.png)

集成可应用只修改市场提示的一行补丁。隔离构建已实跑确认新说明清楚区分付费 Pack 的兼容 Soul、随 Soul 交割及免费和内含 Pack 各自的访问规则。相同市场卡片入商品后仍正常拦截无兼容 Soul 的钱包。隔离 app SHA-256 为 `c61969bc3df6a656b627d3a51764064a88e16fe715f5a234741798a8cb070381`。正式回归需集成纳入后冻结，以精确入口核市场提示、商品门禁、同一 Soul 付款、刷新及买家继续使用。 [补丁](pack-market-copy.patch) · [隔离结果](isolated-patch-probe.json) · [修正文案画面](03-market-copy-with-isolated-patch.png)

影响 R04、J06 和 U08 的入口一致性。A04/A06 保持开放，C01/C03 两轮实际操作仍按 fa692e8 证据记录。
