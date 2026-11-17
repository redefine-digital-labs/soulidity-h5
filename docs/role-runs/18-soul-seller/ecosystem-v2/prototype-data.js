const journeys = [
  {
    "id": "M01.01",
    "title": "从 Owned 直接挂牌 Starfarer",
    "status": "H5 实测",
    "route": "#/so/mine",
    "wallet": "OC Owner",
    "obj": "TINY Starfarer · SOUL-DEMO-TINY",
    "axes": [
      "当前 owner",
      "同钱包持有",
      "未挂牌 → Listed",
      "无 Pack Pass",
      "默认 Body / Gear",
      "MAKER-TINY V1",
      "仅 Soul 本体",
      "确认并生成挂牌回执"
    ],
    "goal": "从自己的持仓出售同一个 Soul。",
    "accept": "Owned 行只有 Manage 和 Sell / Manage listing。改价前后均保留 Soul ID，挂牌前无须购买 Pack 或换装。",
    "source": "H5 · market list / Owned",
    "screens": [
      {
        "title": "My Souls · Owned",
        "kind": "持仓",
        "action": "在 OC Owner 的 Owned 行按 ID 找 TINY Starfarer，点 Sell。",
        "effect": "此时仍未挂牌，原封面与装扮可读。",
        "button": "Sell",
        "facts": {
          "Wallet": "OC Owner",
          "Status": "Wardrobe enabled"
        },
        "shot": "evidence/h01-owned-1440.png",
        "links": {}
      },
      {
        "title": "List Soul",
        "kind": "挂牌表单",
        "action": "输入 10.00。核对标的、绑定 V1 和卸下清单后继续。",
        "effect": "当前两槽保留。候选报价净额 9.05，创作者 0.50，Maker 0.20，协议 0.25。",
        "button": "Continue to wallet review",
        "facts": {
          "Maker release": "MAKER-TINY · V1",
          "Equipment revision": "1",
          "Slots to remove": "Body · a / Gear · a",
          "Listing price": "10.00 demo USDC"
        },
        "shot": "evidence/h02-list-review-390.png",
        "links": {
          "已有付费 Pack 或 Item": "M01.03/1",
          "已购 Pack 的三种状态": "M01.05/1"
        }
      },
      {
        "title": "List Soul · Wallet review",
        "kind": "钱包审核",
        "action": "用准备请求的 OC Owner 确认。取消分支从同一请求恢复。",
        "effect": "确认才扣 0.02 演示费用并清空可卸下两槽。固定层、原图、V1、永久衣柜仍属原 Soul。",
        "button": "Approve and continue",
        "facts": {
          "Fee": "0.02 demo USDC"
        },
        "shot": null,
        "links": {
          "Cancel review": "M05.06/1",
          "签后结果未知": "M05.07/1"
        }
      },
      {
        "title": "同一持仓行显示 Listed",
        "kind": "挂牌管理",
        "action": "从回执 View asset 回原 Soul，返回 My Souls → Owned。复制同一个 Soul ID 给 09。",
        "effect": "挂牌价 10.00。卖家仍持有 Soul。当前可改价、撤单或交给买家核价。",
        "button": "交给 09 买家",
        "facts": {
          "Price": "10.00 demo USDC"
        },
        "shot": "evidence/h04-manage-listing-1440.png",
        "links": {
          "交给 09 买家": "M14.04/1",
          "Manage listing": "M02.01/1",
          "Delist": "M02.02/1"
        }
      }
    ]
  },
  {
    "id": "M01.02",
    "title": "从 Owned 出售尚未开衣柜的 Soul",
    "status": "H5 实测",
    "route": "#/so/mine",
    "wallet": "Maker Creator",
    "obj": "TINY Wayfinder · SOUL-WAYFINDER",
    "axes": [
      "当前 owner",
      "同钱包持有",
      "撤单后未挂牌",
      "合格标的",
      "无衣柜",
      "Direct create · Collection 成员",
      "本体挂牌",
      "普通表单确认"
    ],
    "goal": "直接出售没有开启衣柜的已持 Soul。",
    "accept": "审核无装备卸下或开衣柜请求，成交和既有成员关系按实际订单读回。",
    "source": "H5 · seed Wayfinder。默认先撤单",
    "screens": [
      {
        "title": "Own an unlisted Soul",
        "kind": "持仓",
        "action": "Maker Creator 先从 Owned → Manage listing 撤下预置 Wayfinder，再点 Sell。",
        "effect": "同一 Wayfinder 仍归 Maker Creator。",
        "button": "Sell",
        "facts": {},
        "shot": null,
        "links": {}
      },
      {
        "title": "List Soul · No Wardrobe",
        "kind": "挂牌表单",
        "action": "核对标的和 12.00 后继续钱包审核。",
        "effect": "表单无卸装选项。无需配置衣柜。",
        "button": "Continue to wallet review",
        "facts": {
          "Price": "12.00 demo USDC",
          "Collection": "COLL-ARCHIVE"
        },
        "shot": "evidence/h17-sell-without-wardrobe-1280.png",
        "links": {}
      },
      {
        "title": "挂牌确认与买家交接",
        "kind": "钱包审核",
        "action": "确认后从同一行核对 Listed，按同一 ID 交接 09。",
        "effect": "开衣柜不是该交易的前置条件。成员版税仍按订单单独核对。",
        "button": "核对成员分成",
        "facts": {},
        "shot": null,
        "links": {
          "核对成员分成": "M12.02/1"
        }
      }
    ]
  },
  {
    "id": "M01.03",
    "title": "身上有 Pack 样式与独立 Item 的本体挂牌",
    "status": "H5 实测",
    "route": "#/so/mine",
    "wallet": "OC Owner",
    "obj": "TINY Starfarer · SOUL-DEMO-TINY",
    "axes": [
      "当前 owner",
      "Soul 与 Item 同钱包，Pass 钱包归属",
      "未挂牌 → Listed",
      "已有付费 PASS-00102",
      "Body 独立 Item，Gear Pack Style",
      "MAKER-TINY V1",
      "本体挂牌且卸装",
      "预览与确认分开"
    ],
    "goal": "知道已经装备的两件东西如何退出，准确报价后出售本体。",
    "accept": "签前仍穿戴。确认后独立 Item 占用释放，Pack 附加与旧私有搭配在 H5 成交时清理。卖家保留 Item、Pass 和合法请求历史。",
    "source": "H5 · Pack purchase / attach / list / buy",
    "screens": [
      {
        "title": "已有装备的持仓",
        "kind": "持仓",
        "action": "直接 Sell。若要复验装配分支，先准备已装的 Item 和 Pack，再回 Owned。",
        "effect": "Pack/Item 是已有状态。Owned 的交易路径和其他 Soul 一致。",
        "button": "Sell",
        "facts": {
          "Body": "ITEM-BODY-B",
          "Gear": "PACK-ARCHIVE Style",
          "Wallet pass": "PASS-00102"
        },
        "shot": null,
        "links": {
          "只买 Pass 未附加": "M01.05/1",
          "已附加未装备": "M01.06/1"
        }
      },
      {
        "title": "核对清单与归属",
        "kind": "挂牌表单",
        "action": "复核 V1、Body 和 Gear 的卸下项。点击继续时只准备原签名请求。",
        "effect": "确认卸下。独立 Item 返回钱包可用，Pass 跟钱包。原图与永久衣柜跟 Soul。",
        "button": "Continue to wallet review",
        "facts": {
          "Body": "ITEM-BODY-B → 卖家 Components",
          "Gear": "Pack Style → 从槽卸下",
          "Ownership period": "附加和搭配仍在本持有期"
        },
        "shot": "evidence/h14-equipped-list-1280.png",
        "links": {}
      },
      {
        "title": "确认并交接",
        "kind": "钱包审核",
        "action": "按原钱包确认挂牌。成交后切回卖家查留存。",
        "effect": "挂牌不会移交所有权。成交才重开持有期，并清空当期附加与私有搭配。",
        "button": "成交后查留存",
        "facts": {},
        "shot": null,
        "links": {
          "成交后查留存": "M14.04/1",
          "撤单": "M02.02/1"
        }
      }
    ]
  },
  {
    "id": "M01.04",
    "title": "禁售或托管资格未确认",
    "status": "待决 · 设计补图",
    "route": "#/so/mine",
    "wallet": "当前登录者／托管持有人",
    "obj": "目标 Soul · 精确对象与托管记录",
    "axes": [
      "owner / 托管控制者 / 错钱包",
      "待证、绑定或受限",
      "未挂牌",
      "待核发布配置与 sale gate",
      "可能另处锁定",
      "NFT 关联 / 旧谱系 / Account",
      "申请本体出售",
      "资格阻断"
    ],
    "goal": "在出价前找到真正的权限或锁定原因。",
    "accept": "先核对象和网络，再核钱包、实际托管与当前配置。为确定的合法出口连到 12。缺映射保留阻断。",
    "source": "Atlas S05/S12/S13 · 托管候选。生产 gate 待冻结",
    "screens": [
      {
        "title": "读取当前持仓资格",
        "kind": "持仓",
        "action": "从 Owned 查目标。若未列出，回原回执并用正确持有人检查托管。",
        "effect": "身份、托管与 UI 可见性分别核对。",
        "button": "核对出售资格",
        "facts": {},
        "shot": null,
        "links": {}
      },
      {
        "title": "出售资格受阻",
        "kind": "限制",
        "action": "显示该路径返回的缺项。已知为错钱包时切正确钱包。若托管或销售规则未证，先返回原对象。",
        "effect": "无报价，无签名。没有把 NFT、Soul 或 Kiosk 的所有权相互推导。",
        "button": "返回持仓",
        "facts": {},
        "shot": null,
        "links": {
          "返回持仓": "M01.01/1"
        }
      }
    ]
  },
  {
    "id": "M01.05",
    "title": "只买 Pass、未附加 Pack 后卖 Soul",
    "status": "H5 实测",
    "route": "#/so/mine → Manage → Open Wardrobe",
    "wallet": "OC Owner → Market Buyer → OC Owner",
    "obj": "TINY Starfarer · SOUL-DEMO-TINY",
    "axes": [
      "当前 seller → buyer",
      "Soul 换手，Pass 归买过的原钱包",
      "未挂牌 → Listed → Sold",
      "4.00 买 Access，取消附加零确认",
      "Gear 仍是 Maker 默认",
      "MAKER-TINY V1 / PACK-ARCHIVE",
      "10.00 本体挂牌",
      "未附加定义，挂牌与成交均无 Pack 附加需移除。"
    ],
    "goal": "对照钱包资格、当前 Soul 附加和实际装备后再出售本体。",
    "accept": "挂牌仅列默认 Body 与 Gear，买家不获得原 Pass。买家能在同一 Soul 装备原绑定 V1 的 Maker 样式。原卖家在钱包读回 PASS-00102 和 9.55 收益。无 Pack Complete 消耗。",
    "source": "05c0cea · 2026-11-15 独立新账本",
    "screens": [
      {
        "title": "先核 Pack 钱包资格",
        "kind": "持仓",
        "action": "在衣柜点 Find paid and free Packs，购买 Archive Expedition Pack 并确认 4.00。回执经 Open Pack release → Open Wardrobe · TINY Starfarer。",
        "effect": "原钱包获得 PASS-00102。购买时未改变任何槽。",
        "button": "Open Wardrobe · TINY Starfarer",
        "facts": {
          "Pack": "PACK-ARCHIVE",
          "Pass": "PASS-00102",
          "父版": "MAKER-TINY · V1"
        },
        "shot": null,
        "links": {}
      },
      {
        "title": "Access held · Gear 尚未装备 Pack",
        "kind": "Soul",
        "action": "打开 Attach Pack definition 的钱包审核，点 Cancel review，再回衣柜。",
        "effect": "Gear 仍是原 Maker Style。取消后余额与装备保持原样。",
        "button": "返回 Owned 挂牌",
        "facts": {
          "Gear": "Maker Gear a",
          "Pack UI": "Access held"
        },
        "shot": "evidence/2026-11-15/h21-pass-not-attached-390.png",
        "links": {}
      },
      {
        "title": "Owned → Sell · 本体 10.00",
        "kind": "挂牌表单",
        "action": "对同一行点 Sell，核对旧默认 Body 和 Gear。继续钱包审核并确认，再把同一 ID 给 09。",
        "effect": "确认挂牌才卸下两槽。未附加定义，挂牌与成交均无 Pack 附加需移除。",
        "button": "交给 09 并查收",
        "facts": {
          "Listing price": "10.00 demo USDC",
          "卸下": "Body · a，Gear · a",
          "Pack Style": "未在卸装清单"
        },
        "shot": null,
        "links": {
          "交给 09 并查收": "M14.05/1",
          "查看 Pack 已装备的对照": "M01.03/1"
        }
      }
    ]
  },
  {
    "id": "M01.06",
    "title": "已买且已附加、未装备 Pack 后卖 Soul",
    "status": "H5 实测",
    "route": "#/so/mine → Manage → Open Wardrobe",
    "wallet": "OC Owner → Market Buyer → OC Owner",
    "obj": "TINY Starfarer · SOUL-DEMO-TINY",
    "axes": [
      "当前 seller → buyer",
      "Soul 换手，Pass 归买过的原钱包",
      "未挂牌 → Listed → Sold",
      "4.00 买 Access，0.02 附加",
      "Gear 仍是 Maker 默认",
      "MAKER-TINY V1 / PACK-ARCHIVE",
      "10.00 本体挂牌",
      "Pack 定义在挂牌时仍附加。成交后，旧定义随原持有期结束而清除。"
    ],
    "goal": "对照钱包资格、当前 Soul 附加和实际装备后再出售本体。",
    "accept": "挂牌仅列默认 Body 与 Gear，买家不获得原 Pass。买家能在同一 Soul 装备原绑定 V1 的 Maker 样式。原卖家在钱包读回 PASS-00102 和 9.55 收益。无 Pack Complete 消耗。",
    "source": "05c0cea · 2026-11-15 独立新账本",
    "screens": [
      {
        "title": "先核 Pack 钱包资格",
        "kind": "持仓",
        "action": "在衣柜点 Find paid and free Packs，购买 Archive Expedition Pack 并确认 4.00。回执经 Open Pack release → Open Wardrobe · TINY Starfarer。",
        "effect": "原钱包获得 PASS-00102。购买时未改变任何槽。",
        "button": "Open Wardrobe · TINY Starfarer",
        "facts": {
          "Pack": "PACK-ARCHIVE",
          "Pass": "PASS-00102",
          "父版": "MAKER-TINY · V1"
        },
        "shot": null,
        "links": {}
      },
      {
        "title": "Attached · Gear 尚未装备 Pack",
        "kind": "Soul",
        "action": "确认 Attach Pack definition 并回衣柜。保持原 Gear。",
        "effect": "Gear 仍是原 Maker Style。附加确认费用 0.02。",
        "button": "返回 Owned 挂牌",
        "facts": {
          "Gear": "Maker Gear a",
          "Pack UI": "Attached"
        },
        "shot": "evidence/2026-11-15/h21-attached-not-equipped-1440.png",
        "links": {}
      },
      {
        "title": "Owned → Sell · 本体 10.00",
        "kind": "挂牌表单",
        "action": "对同一行点 Sell，核对旧默认 Body 和 Gear。继续钱包审核并确认，再把同一 ID 给 09。",
        "effect": "确认挂牌才卸下两槽。Pack 定义在挂牌时仍附加。成交后，旧定义随原持有期结束而清除。",
        "button": "交给 09 并查收",
        "facts": {
          "Listing price": "10.00 demo USDC",
          "卸下": "Body · a，Gear · a",
          "Pack Style": "未在卸装清单"
        },
        "shot": null,
        "links": {
          "交给 09 并查收": "M14.05/1",
          "查看 Pack 已装备的对照": "M01.03/1"
        }
      }
    ]
  },
  {
    "id": "M02.01",
    "title": "现有挂牌改价",
    "status": "H5 实测",
    "route": "#/so/mine",
    "wallet": "OC Owner",
    "obj": "TINY Starfarer · SOUL-DEMO-TINY",
    "axes": [
      "挂牌卖家",
      "卖家仍持有",
      "Listed → Listed",
      "有效挂牌",
      "装备只读",
      "MAKER-TINY V1",
      "挂牌修订递增",
      "旧买单作废"
    ],
    "goal": "用 Manage listing 更改当前挂牌价格。",
    "accept": "同一 Soul ID 读回 12.00。H5 的 marketRev 更新，装备修订不变，旧买单零扣款。",
    "source": "H5 · reprice",
    "screens": [
      {
        "title": "Manage listing",
        "kind": "挂牌管理",
        "action": "从 Owned 的同一行点 Manage listing → Change price。",
        "effect": "当前挂牌 10.00，卖家权限仍有效。",
        "button": "Change price",
        "facts": {},
        "shot": "evidence/h04-manage-listing-1440.png",
        "links": {}
      },
      {
        "title": "Update listing price",
        "kind": "挂牌表单",
        "action": "把 10.00 改为 12.00，核对分账和对象后继续。",
        "effect": "审核取消时保留现价。",
        "button": "Continue to wallet review",
        "facts": {
          "Current price": "10.00 demo USDC",
          "New price": "12.00 demo USDC"
        },
        "shot": "evidence/h06-reprice-1440.png",
        "links": {}
      },
      {
        "title": "签名并读回当前价",
        "kind": "钱包审核",
        "action": "确认一次并回 Owned 查 12.00。把同一 Soul ID 发给 09。",
        "effect": "卖家支付 0.02 演示费用，旧待签报价失效。",
        "button": "接续旧报价",
        "facts": {},
        "shot": null,
        "links": {
          "接续旧报价": "M05.01/1",
          "买家尚未准备报价": "M14.01/1"
        }
      }
    ]
  },
  {
    "id": "M02.02",
    "title": "撤单后回 Owned",
    "status": "H5 实测",
    "route": "#/so/mine",
    "wallet": "OC Owner",
    "obj": "TINY Starfarer · SOUL-DEMO-TINY",
    "axes": [
      "挂牌卖家",
      "卖家仍持有",
      "Listed → Unlisted",
      "有效挂牌",
      "先前已卸下",
      "MAKER-TINY V1",
      "撤单",
      "恢复可编辑，空槽不复装"
    ],
    "goal": "取消原挂牌并恢复同一个 Soul 的使用。",
    "accept": "取消审核只保留原挂牌。确认撤单后买家无可签报价，卖家看见 Sell，原独立 Item 留在钱包。",
    "source": "H5 · delist",
    "screens": [
      {
        "title": "Manage listing",
        "kind": "挂牌管理",
        "action": "在 Owned 的原行点 Manage listing → Delist。",
        "effect": "核对当前价格与 Soul。",
        "button": "Delist",
        "facts": {},
        "shot": null,
        "links": {}
      },
      {
        "title": "Review delisting",
        "kind": "挂牌表单",
        "action": "检查退出结果并继续确认。",
        "effect": "撤单确认前仍是 Listed。",
        "button": "Continue to wallet review",
        "facts": {},
        "shot": "evidence/h05-delist-review-1440.png",
        "links": {}
      },
      {
        "title": "Delist Soul · Wallet review",
        "kind": "钱包审核",
        "action": "用当前卖家确认并打开回执。",
        "effect": "挂牌价清空，持有人仍是卖家，已清除的槽仍空。费用 0.02 demo USDC。",
        "button": "Approve and continue",
        "facts": {},
        "shot": null,
        "links": {}
      },
      {
        "title": "Owned · Sell 重新出现",
        "kind": "持仓",
        "action": "从回执回同一 Soul，可到 Manage 继续正常使用。",
        "effect": "装备写入恢复。可重新挂牌或继续保有。",
        "button": "返回 Sell",
        "facts": {},
        "shot": null,
        "links": {
          "返回 Sell": "M01.01/1"
        }
      }
    ]
  },
  {
    "id": "M02.03",
    "title": "原生候选开市时原子改价",
    "status": "拆包候选 · 设计补图",
    "route": "Owned → Manage listing",
    "wallet": "原 Listing 卖家",
    "obj": "同一 Soul · 旧订单与新订单",
    "axes": [
      "当前订单 seller",
      "原 Listing 实际托管",
      "Active → Cancelled + 新 Listed",
      "新价格与有效期",
      "保持承诺的范围",
      "拆包 Native",
      "relist_soul",
      "原子关旧建新"
    ],
    "goal": "在支持的候选谱系改价，并以新 Listing 交接买家。",
    "accept": "旧订单关闭与新建在同一操作，原 Soul ID 一致。若新订单条件失败，原订单保持原态。",
    "source": "C1 relist_soul(_with_collection)",
    "screens": [
      {
        "title": "当前挂牌的原生订单",
        "kind": "挂牌管理",
        "action": "从 Manage listing 打开原单，核对 seller、revision 和冻结范围。",
        "effect": "当前买家持旧订单报价。",
        "button": "Change price",
        "facts": {},
        "shot": null,
        "links": {
          "市场暂停": "M02.04/1"
        }
      },
      {
        "title": "签署原子重挂",
        "kind": "钱包审核",
        "action": "核新价、有效期、币种、收费修订和清单，然后确认一次。",
        "effect": "成功原子产生 Cancelled + Listed，旧订单不能继续签。",
        "button": "核对新 Listing",
        "facts": {},
        "shot": null,
        "links": {}
      },
      {
        "title": "对照原与新订单",
        "kind": "回执",
        "action": "从确认回执抄同一 Asset ID 和新 Listing ID 给 09，旧买单留原历史。",
        "effect": "新 ID 对应新价格，旧状态保留可查。",
        "button": "交割对账",
        "facts": {},
        "shot": null,
        "links": {
          "交割对账": "M14.03/1"
        }
      }
    ]
  },
  {
    "id": "M02.04",
    "title": "暂停时退出既有原生订单",
    "status": "拆包候选 · 设计补图",
    "route": "Owned → Manage listing",
    "wallet": "原订单卖家",
    "obj": "同一 Soul · 原 Listing ID + 新 Listing ID",
    "axes": [
      "当前挂牌卖家",
      "合格对象在该单托管",
      "Active / 全局或 Secondary 暂停",
      "当前订单 revision",
      "冻结清单",
      "soulidity_market 拆包候选",
      "改价原子重挂／原单取消",
      "只有有效新单才接收付款"
    ],
    "goal": "暂停时从原订单依法退出托管。",
    "accept": "暂停阻止新售/改价重挂，原卖家仍能按原 revision cancel。",
    "source": "C1 · relist_soul(_with_collection), cancel, assert_secondary_live",
    "screens": [
      {
        "title": "打开原 Listing",
        "kind": "挂牌管理",
        "action": "核对原订单 ID、对象和最新 revision，再确认是改价还是取消。",
        "effect": "候选更价是原子撤旧单并重挂。",
        "button": "核对市场状态",
        "facts": {},
        "shot": null,
        "links": {}
      },
      {
        "title": "市场暂停 · 退出仍可用",
        "kind": "限制",
        "action": "开市分支使用 Change price。暂停时选择取消原订单，核对卖家和原托管。",
        "effect": "暂停不改变既有订单托管，改价失败整笔回滚。",
        "button": "Delist existing listing",
        "facts": {
          "New listing / relist": "暂停期间受阻",
          "Cancel": "原卖家与有效 revision 可用"
        },
        "shot": null,
        "links": {
          "候选开市时改价": "M02.03/1"
        }
      },
      {
        "title": "读取取消回执",
        "kind": "回执",
        "action": "读同一 Asset ID 的 Cancelled 事件和实际收回位置。",
        "effect": "回到原 seller。候选路径不把候选原生组件清单替换为 H5 卸装规则。",
        "button": "回到 Owned",
        "facts": {},
        "shot": null,
        "links": {
          "回到 Owned": "M01.01/1"
        }
      }
    ]
  },
  {
    "id": "M04.01",
    "title": "原生整包冻结清单",
    "status": "拆包候选 · 设计补图",
    "route": "Owned → Sell · 按受支持谱系进入",
    "wallet": "当前 owner / 原生托管卖家",
    "obj": "同一原生 Soul · 标准与应用 Manifest",
    "axes": [
      "合格卖家",
      "有效 Soul 托管",
      "清单冻结 → Listed",
      "当前发布组合与 fee revision",
      "Bound / Reference / Slot 分列",
      "拆包 Native 候选",
      "整包随根移交",
      "M15 按同一 Manifest 逐项验"
    ],
    "goal": "核对真实随根移动的物件再挂牌。",
    "accept": "按实际托管从 bundle_standard/bundle_* 读回，冻结权益快照、版本、清单哈希和标的。Reference 只是引用，不将他人资产收进包。",
    "source": "C1、C2 · bundle / manifest / handover",
    "screens": [
      {
        "title": "核对整包资格",
        "kind": "持仓",
        "action": "从同一 Owned 行 Sell 进入，先读取对象谱系、托管、版本和销售开关。",
        "effect": "只在已确认支持的实现进入整包审核。",
        "button": "Review bundle",
        "facts": {},
        "shot": null,
        "links": {
          "资格受阻": "M04.03/1"
        }
      },
      {
        "title": "Review bundle",
        "kind": "整包清单",
        "action": "分别展开实际嵌入的 Bound 对象、Reference 来源与槽绑定。核对列出的对象 ID、来源、槽及转移条件。",
        "effect": "根和已证嵌入对象按实际 Manifest 交割。钱包里的 Pack Pass、Free Item、仅引用及私人旧回执不追加。",
        "button": "Review wallet request",
        "facts": {
          "Root": "原 Soul ID",
          "Commitments": "标准及应用 revision · manifest hash",
          "Delivery": "实际内嵌对象及可读引用分列",
          "Exclusions": "钱包独立对象、Pass。未确定项阻断"
        },
        "shot": null,
        "links": {
          "包含附属 Vault": "M04.02/1"
        }
      },
      {
        "title": "签名冻结范围",
        "kind": "钱包审核",
        "action": "在候选钱包核对 Listing revision、有效期、报价币种及分账后确认。",
        "effect": "冻结审核范围。若哈希变化，原请求停在失败/重审。",
        "button": "核对交割清单",
        "facts": {},
        "shot": null,
        "links": {
          "清单发生变化": "M05.04/1"
        }
      },
      {
        "title": "挂牌回执与 09 · M15",
        "kind": "回执",
        "action": "把相同 Soul ID、Listing ID 和清单承诺交给整包买家。买家签收后逐件核对，卖家回原单。",
        "effect": "交付可独立对照。若后端或托管未冻结，将设计场景留在候选。",
        "button": "卖家回原单",
        "facts": {},
        "shot": null,
        "links": {
          "卖家回原单": "M14.03/1"
        }
      }
    ]
  },
  {
    "id": "M04.02",
    "title": "有 Vault 的整包逐件核对",
    "status": "拆包候选 · 设计补图",
    "route": "Owned → Sell → Review bundle",
    "wallet": "当前 owner / 托管卖家",
    "obj": "同一 Soul · 有 Vault Snapshot",
    "axes": [
      "合格卖家",
      "根及 Vault 真实托管",
      "已安装 Vault",
      "可读 Snapshot 和允许的对象",
      "存入资产与钱包资产分开",
      "拆包 Vault",
      "随根承诺及代际接管",
      "按读回而非名称认定"
    ],
    "goal": "把 Soul Vault 内真实保管的币种、余额和物件与外部资产分开。",
    "accept": "核对 Vault Snapshot、币种、物件和手动扣除的排除项。Vault 管理授权换代后逐项重验。",
    "source": "C1 bundle_vault、C2 handover、C7 vault",
    "screens": [
      {
        "title": "展开 Vault Snapshot",
        "kind": "整包清单",
        "action": "在整包审核展开已安装的 Vault。按实际币种、金额、对象 ID 和版本列出。",
        "effect": "确切快照与清单哈希可对照。无法读回的项保持待核。",
        "button": "复核交割快照",
        "facts": {},
        "shot": null,
        "links": {}
      },
      {
        "title": "交割后查同一 Vault",
        "kind": "回执",
        "action": "从同一 Soul 的新持有者入口打开 Vault，复核实际内容和授权状态。",
        "effect": "买家按有效管理权检查，旧凭证与上一代历史单独查。",
        "button": "查看前持有人边界",
        "facts": {},
        "shot": null,
        "links": {
          "查看前持有人边界": "S11.02/1"
        }
      }
    ]
  },
  {
    "id": "M04.03",
    "title": "无法承诺完整交付的整包",
    "status": "待决 · 设计补图",
    "route": "Owned → Sell → Review bundle",
    "wallet": "当前 owner / 托管控制者",
    "obj": "Soul · 未支持谱系、锁或未通过校验",
    "axes": [
      "当前 holder",
      "外部组件归属冲突或未证",
      "未挂牌",
      "无可验证 Manifest/限制未过",
      "他处占用或有未支持义务",
      "精确协议待证",
      "不提供整包报价",
      "确认前阻断并返回"
    ],
    "goal": "避免把无法转交的对象报进价格。",
    "accept": "准确区分未支持谱系、非零嵌套分账限制、锁定、来源证明缺失。只有已证可独立本体挂牌时提供该路径。",
    "source": "首发 SPEC / 白皮书 E12/E21 · C1/C2",
    "screens": [
      {
        "title": "核对清单失败原因",
        "kind": "限制",
        "action": "只显示已判定的限制。源未匹配时回原对象，组件可退出时到对应托管页。",
        "effect": "无钱包确认，不生成候选可买订单。",
        "button": "返回交易资格",
        "facts": {},
        "shot": null,
        "links": {}
      },
      {
        "title": "复核是否支持本体挂牌",
        "kind": "持仓",
        "action": "读回真实资格后才能继续。必要时由 07 / 12 / 17 核对占用或托管。",
        "effect": "本体、整包两条资格独立，未验证不会变成可售。",
        "button": "返回 Owned",
        "facts": {},
        "shot": null,
        "links": {
          "返回 Owned": "M01.01/1"
        }
      }
    ]
  },
  {
    "id": "M05.01",
    "title": "待签旧价直接换新报价",
    "status": "H5 实测",
    "route": "#/so/soul/SOUL-DEMO-TINY",
    "wallet": "Market Buyer",
    "obj": "TINY Starfarer · SOUL-DEMO-TINY",
    "axes": [
      "非卖家买方",
      "卖家仍持有",
      "Listed 价格已变",
      "同一钱包的新报价",
      "有效当前单",
      "MAKER-TINY V1",
      "旧价失效",
      "旧单零扣款并归档"
    ],
    "goal": "从原 10.00 买单安全切到 12.00。",
    "accept": "旧请求已知失效时只提供 Review updated quote。新价须准备新请求并签。旧请求零付款且无交割。",
    "source": "H5 · requestQuoteIssue / Review updated quote",
    "screens": [
      {
        "title": "旧 Buy Soul 钱包审核",
        "kind": "报价",
        "action": "用 Market Buyer 打开原 REQ-00104。卖家已将同一 Soul 改价到 12.00。",
        "effect": "原 10.00 请求显示新价与零确认，不能提交旧价。",
        "button": "Review updated quote",
        "facts": {
          "Prior quote": "10.00 demo USDC",
          "Current price": "12.00 demo USDC",
          "Confirmed payment": "0.00 demo USDC"
        },
        "shot": "evidence/h08-stale-quote-1440.png",
        "links": {}
      },
      {
        "title": "同一资产 · Buy Soul",
        "kind": "Soul",
        "action": "按钮归档旧请求并回详情。点 Buy Soul 读取现在的价格和分账。",
        "effect": "此时还未创建新请求，也未扣款。",
        "button": "Buy Soul",
        "facts": {},
        "shot": null,
        "links": {}
      },
      {
        "title": "Review purchase",
        "kind": "报价",
        "action": "核对同一 ID、12.00 和分账，再准备新请求。",
        "effect": "09 以新请求继续。与旧请求 ID 分开。",
        "button": "Prepare purchase request",
        "facts": {},
        "shot": "evidence/h09-fresh-buy-1440.png",
        "links": {
          "Prepare purchase request": "M14.01/1"
        }
      }
    ]
  },
  {
    "id": "M05.02",
    "title": "卖家已撤单，原买价失效",
    "status": "拆包候选 · 设计补图",
    "route": "#/so/soul/SOUL-DEMO-TINY",
    "wallet": "原买家",
    "obj": "同一 Soul · 原 Listing / 请求",
    "axes": [
      "待签买家",
      "仍归卖家或已退托管",
      "Cancelled",
      "无可签当前报价",
      "退出由原卖家",
      "拆包候选。H5 可识别撤单",
      "拒绝旧单",
      "仅在再次挂牌时出现新报价"
    ],
    "goal": "在已撤单或已过期时安全退出旧购买流程。",
    "accept": "旧单零交割，返回同一详情。独立到期分支见 M05.10。",
    "source": "C1 · quote/cancel/expiry。H5 requestQuoteIssue",
    "screens": [
      {
        "title": "旧购买请求已失效",
        "kind": "报价",
        "action": "核对原订单与当前状态。已撤单显示无有效报价。只有重新挂牌才能再签。",
        "effect": "报价不可签。无匹配的新挂牌时回资产。",
        "button": "返回同一 Soul",
        "facts": {
          "Payment": "尚无确认付款",
          "Current offer": "已撤单"
        },
        "shot": null,
        "links": {}
      },
      {
        "title": "同一资产 · 等待新挂牌",
        "kind": "Soul",
        "action": "查看当前持有人和是否再次挂牌。若卖家需要退托管，走卖家端。",
        "effect": "买家本次未购买，当前持有权按原资产读回。",
        "button": "回目录",
        "facts": {},
        "shot": null,
        "links": {
          "原卖家撤单": "M02.04/1"
        }
      }
    ]
  },
  {
    "id": "M05.03",
    "title": "被抢先买入或已换代",
    "status": "拆包候选 · 设计补图",
    "route": "#/so/soul/SOUL-DEMO-TINY",
    "wallet": "原待签买家",
    "obj": "同一 Soul · 已交割 Listing",
    "axes": [
      "原待签买家",
      "当前 owner 已不同",
      "Sold / 换代",
      "无旧购买资格",
      "旧托管已释放",
      "H5 订单状态 + 拆包候选",
      "首个有效确认获交付",
      "查原请求而非补扣"
    ],
    "goal": "识别别人先买成功与自己的签后状态。",
    "accept": "原请求若已成功只查原回执。失败方无净扣款或交付，不能借旧报价跨代购买。",
    "source": "C1 mark_sale/quote · 09 M06/M18",
    "screens": [
      {
        "title": "当前挂牌已成交",
        "kind": "报价",
        "action": "先查原请求是否就是那笔成交，再看当前 owner。",
        "effect": "已成交与自己的签名状态分开。",
        "button": "查原请求",
        "facts": {},
        "shot": null,
        "links": {
          "我的结果未知": "M05.07/1"
        }
      },
      {
        "title": "读回原交易或当前资产",
        "kind": "历史",
        "action": "自己的成功回执进入 09 查收。另一方成交则保留失败/退出记录，等新挂牌。",
        "effect": "无重复付款。候选须对照原子结算与对象交付。",
        "button": "去交割对账",
        "facts": {},
        "shot": null,
        "links": {
          "去交割对账": "M14.03/1"
        }
      }
    ]
  },
  {
    "id": "M05.04",
    "title": "装备修订、整包承诺或费率快照变更",
    "status": "拆包候选 · 设计补图",
    "route": "#/so/mine",
    "wallet": "原卖家 / 原买家",
    "obj": "Soul / Listing · 旧 snapshot",
    "axes": [
      "原准备者",
      "与原对象相同或权限已变",
      "待签 → 重审",
      "revision / manifest / fee / Right hash 变更",
      "装备或清单已改变",
      "H5 修订冲突。拆包候选完整承诺",
      "拒绝旧清单或费率",
      "返回当前审核再签"
    ],
    "goal": "避免签下早已变化的卸装、交付或收款人。",
    "accept": "H5 装备冲突走 Refresh listing review。候选按实际不匹配字段阻断，Collection Right 与协议费快照另读，禁用旧签。",
    "source": "H5 STALE_EQUIPMENT_QUOTE · C1 quote hash",
    "screens": [
      {
        "title": "原审核快照过期",
        "kind": "报价",
        "action": "指出对象 revision、manifest、fee revision 或 Right snapshot 发生哪项变更。",
        "effect": "仍保留旧摘要。不可签旧对象与旧分账。",
        "button": "Refresh listing review",
        "facts": {
          "Review": "旧修订或清单",
          "Current": "需重新读回对象与配置"
        },
        "shot": null,
        "links": {}
      },
      {
        "title": "重新读当前对象",
        "kind": "挂牌表单",
        "action": "重新打开审核，按标的逐项检查变化和费用。",
        "effect": "只有最新实际范围与合法权限同时成立才准备新签名。",
        "button": "回清单",
        "facts": {},
        "shot": null,
        "links": {
          "整包清单": "M04.01/1",
          "本体挂牌": "M01.01/2"
        }
      }
    ]
  },
  {
    "id": "M05.05",
    "title": "原请求钱包不匹配",
    "status": "H5 实测",
    "route": "#/so/soul/SOUL-DEMO-TINY",
    "wallet": "错钱包 → 原准备钱包",
    "obj": "原 Soul / 原请求",
    "axes": [
      "错钱包／原准备者",
      "无当前卖家权限",
      "待签或已挂牌",
      "钱包失败",
      "持仓作用域不同",
      "H5 wallet / 候选 Coin<C>",
      "访问被拒或需换上下文",
      "回原钱包读原请求"
    ],
    "goal": "防止在别人的挂牌控制或请求上签。",
    "accept": "实际 H5 错钱包显示 Connect the current holder。网络和币种是 M05.09 的独立候选检查。",
    "source": "H5 SoulDetail.tradeEntry / RequestPage · C1",
    "screens": [
      {
        "title": "Connect the current holder",
        "kind": "限制",
        "action": "用 Market Buyer 打开卖家 Manage listing，或查别的钱包准备的请求。",
        "effect": "买家可以看详情。没有更价或撤单按钮。",
        "button": "Switch demo wallet",
        "facts": {},
        "shot": "evidence/h07-wrong-wallet-390.png",
        "links": {}
      },
      {
        "title": "核对准备请求的身份",
        "kind": "钱包审核",
        "action": "切回原钱包并读原 ID。真实网络错或支付币种不符时另走对应分支。",
        "effect": "此步未签、未改账。保持原请求的上下文。",
        "button": "回同一请求",
        "facts": {},
        "shot": null,
        "links": {
          "回同一请求": "M05.06/2",
          "真实网络或币种错误": "M05.09/1"
        }
      }
    ]
  },
  {
    "id": "M05.06",
    "title": "取消审核或确认失败后恢复",
    "status": "H5 实测",
    "route": "#/requests",
    "wallet": "原准备钱包",
    "obj": "原 REQ · 买卖/提款",
    "axes": [
      "原准备者",
      "权限仍在需重验",
      "Cancelled / Failed / Declined",
      "当前报价仍合格时可恢复",
      "还未确认",
      "H5 请求回执",
      "取消或失败",
      "同请求恢复或明确退出"
    ],
    "goal": "取消或失败后继续原操作，避免重复准备。",
    "accept": "挂牌 Cancel review 时槽和余额未变。已实测提款 Confirmed failure 刷新后 Resume original request，同请求确认一次。拒签也以原请求刷新后恢复，再从同一请求取消审核。",
    "source": "H5 · RequestPage / advance",
    "screens": [
      {
        "title": "取消或失败的请求",
        "kind": "历史",
        "action": "挂牌点 Cancel review，或在模拟钱包选择 Confirmed failure 后刷新。先看已确认阶段数。",
        "effect": "0 阶段时无挂牌、无卸装、无资金变化。拒签另核实签名与回执。",
        "button": "Resume original request",
        "facts": {},
        "shot": "evidence/h03-cancelled-1440.png",
        "links": {}
      },
      {
        "title": "恢复原 REQ",
        "kind": "钱包审核",
        "action": "从 Saved requests 或原资产 Resume market request，恢复原请求并复核当下报价。",
        "effect": "只有下一待确认阶段可继续。失效时先重审。",
        "button": "Approve and continue",
        "facts": {},
        "shot": null,
        "links": {
          "旧价已过期": "M05.01/1",
          "签后未知": "M05.07/1"
        }
      },
      {
        "title": "查询同一原回执",
        "kind": "回执",
        "action": "确认后打开同一请求并读回对象/余额。退出时明确归档可停止恢复的请求。",
        "effect": "只有合法确认改变状态。",
        "button": "回对账",
        "facts": {},
        "shot": null,
        "links": {
          "回对账": "M14.01/1"
        }
      }
    ]
  },
  {
    "id": "M05.07",
    "title": "已签结果未知，查原请求",
    "status": "H5 实测",
    "route": "#/requests",
    "wallet": "原签名钱包",
    "obj": "原 REQ · 签名引用 / 真实 digest",
    "axes": [
      "原签名者",
      "状态未知时不提前推断",
      "Signed / Unknown → confirmed",
      "原请求及签名引用",
      "待查期间防止冲突",
      "H5 提款已实测。候选 digest 按真实节点",
      "Query original transaction",
      "同 REQ 读回，无重复扣费"
    ],
    "goal": "在刷新或重新打开后查询原签名。",
    "accept": "已确认不再重发。仍未知保留原请求。明确失败才重审。本轮 H5 模拟 Query 可落地，实际节点未知不能假定即时确认。",
    "source": "H5 withdraw / query · G08–G10",
    "screens": [
      {
        "title": "Result unknown",
        "kind": "历史",
        "action": "签后结果未知，刷新并从同钱包 Saved requests 找原请求。",
        "effect": "保留签名引用与操作金额。等待确认期间不另发。",
        "button": "Query original transaction",
        "facts": {},
        "shot": "evidence/h12-withdraw-unknown-1440.png",
        "links": {}
      },
      {
        "title": "同一请求的查询结果",
        "kind": "回执",
        "action": "读回 confirmed / failed / still pending。成功查看原效果。失败复核，仍未知继续查同一签名。",
        "effect": "实际对账只增加一次。",
        "button": "核对余额",
        "facts": {},
        "shot": null,
        "links": {
          "核对余额": "M13.01/3",
          "确认失败恢复": "M05.06/1"
        }
      }
    ]
  },
  {
    "id": "M05.08",
    "title": "报价仍有效但余额不足",
    "status": "H5 源码可达 · 待实跑",
    "route": "#/so/soul/SOUL-DEMO-TINY",
    "wallet": "当前买家",
    "obj": "同一 Soul · 当前报价币种",
    "axes": [
      "合格买方",
      "未交割",
      "有效 Listed",
      "余额不足",
      "不改变持有",
      "H5 spend / 候选 Coin",
      "支付失败",
      "补余额后重新检查现价"
    ],
    "goal": "区分余额不足与订单已失效。",
    "accept": "报告需要的币种、总价与当前余额，付款失败后买卖双方资产与收入原样。补足前不可重复扣款。",
    "source": "H5 spend/原子 clone。候选精确 Coin",
    "screens": [
      {
        "title": "复核报价与余额",
        "kind": "报价",
        "action": "核对当前买家余额、费用和标的。若不足，进入补充资金或返回。",
        "effect": "余额不足不会让旧订单自动成交。",
        "button": "返回资产",
        "facts": {},
        "shot": null,
        "links": {}
      },
      {
        "title": "补足后重读当前价",
        "kind": "Soul",
        "action": "回同一 Soul 读最新现价和余额。存在原失败请求时先查回执。",
        "effect": "按最新可签报价另行确认。",
        "button": "打开新报价",
        "facts": {},
        "shot": null,
        "links": {
          "打开新报价": "M05.01/2"
        }
      }
    ]
  },
  {
    "id": "M05.09",
    "title": "真实网络或支付币种错误",
    "status": "拆包候选 · 设计补图",
    "route": "目标挂牌 → 报价 / 原钱包",
    "wallet": "原买家或原提款人",
    "obj": "原 Listing 或收入根 · 目标 Coin 类型",
    "axes": [
      "合格原主体，环境不符",
      "实际对象需目标网络",
      "未签／待重审",
      "错误网络或 Coin",
      "无确认",
      "拆包候选 Coin<C>",
      "拒绝跨网络或错币签名",
      "重接网络／按准确币种重审"
    ],
    "goal": "在签名前识别环境不符，保留原意图。",
    "accept": "H5 demo USDC 无真实网络切换。候选须按配置、coin type、decimals 和真实 wallet network 单独校验。",
    "source": "C1/C4 Config<C>、type identity",
    "screens": [
      {
        "title": "核对网络与币种",
        "kind": "限制",
        "action": "展示目标网络、当前网络、付款币种与钱包余额的对应关系。",
        "effect": "识别到错误时不提供确认。",
        "button": "打开目标网络与资产",
        "facts": {},
        "shot": null,
        "links": {}
      },
      {
        "title": "重新读取当前订单",
        "kind": "报价",
        "action": "在支持网络、受支持币种下重新读取同一对象、现价与权限。",
        "effect": "不复用旧链或错币种签名。",
        "button": "返回报价",
        "facts": {},
        "shot": null,
        "links": {
          "返回报价": "M05.01/2"
        }
      }
    ]
  },
  {
    "id": "M05.10",
    "title": "过期挂牌仍留托管",
    "status": "拆包候选 · 设计补图",
    "route": "原 Listing → Buy / Manage listing",
    "wallet": "买家与原卖家",
    "obj": "原 Listing · expiry 与实际托管",
    "axes": [
      "原买家／原卖家",
      "过期订单仍可能持资产",
      "Expired 未取消",
      "到期报价不可签",
      "原托管待合法退出",
      "拆包候选 Clock",
      "拒绝买入，卖家可退出",
      "核对 Cancelled 后同一对象"
    ],
    "goal": "区分已过期、已撤单和已退托管。",
    "accept": "到期阻断购买。实际仍在原订单时核对原卖家取消和 revision，读回收回的同一 ID。",
    "source": "C1 quote/cancel · 原 Clock",
    "screens": [
      {
        "title": "报价到期",
        "kind": "报价",
        "action": "打开原挂牌，读到期限和实际托管。",
        "effect": "买家看见过期和无可签报价，等待卖家合法更新。",
        "button": "卖家查看退出",
        "facts": {},
        "shot": null,
        "links": {}
      },
      {
        "title": "原卖家查看订单",
        "kind": "挂牌管理",
        "action": "使用原 seller 找到订单并复核仍在托管的标的，按可用退出路径确认。",
        "effect": "先有取消回执再证明返还，不能由过期推断资产已返还。",
        "button": "查看取消审核",
        "facts": {},
        "shot": null,
        "links": {
          "查看取消审核": "M02.04/2"
        }
      }
    ]
  },
  {
    "id": "M10.01",
    "title": "卖家兼原创作者，来源 Maker 单列",
    "status": "H5 实测",
    "route": "#/so/mine/activity",
    "wallet": "OC Owner。Maker Creator 单独查看",
    "obj": "TINY Starfarer · SOUL-DEMO-TINY",
    "axes": [
      "卖家／原创作者／Maker 来源",
      "创作者与卖家同钱包，来源作者另钱包",
      "Sold",
      "原单按收款身份",
      "原定版本 V1",
      "H5 wallet revenue",
      "本体二手分账",
      "可提 11.46"
    ],
    "goal": "按角色分开两笔收益，即使落在同一钱包。",
    "accept": "12.00 = 10.86 + 0.60 + 0.24 + 0.30。10.86 与 0.60 都归 OC Owner，Maker 与平台各有份额。",
    "source": "H5 · splitPrice / earnings",
    "screens": [
      {
        "title": "定位订单或收入来源",
        "kind": "历史",
        "action": "从 REQ-00106 对照 Soul、原创者、来源与当前卖家。切 OC Owner → Activity。",
        "effect": "先确认产品／订单 ID、版本、实际付款和收入接收人。",
        "button": "核对收入明细",
        "facts": {},
        "shot": null,
        "links": {}
      },
      {
        "title": "卖家兼原创作者，来源 Maker 单列",
        "kind": "收益",
        "action": "核对 Sale proceeds 和 Soul creator royalty 两行。切 Maker Creator 查该单的 Maker royalty。",
        "effect": "演示入账 11.46，提款前普通余额 99.92。",
        "button": "查看资金去向",
        "facts": {
          "Sale proceeds": "10.86 demo USDC",
          "Soul creator royalty": "0.60 demo USDC",
          "Maker royalty": "0.24 demo USDC · Maker Creator",
          "Protocol": "0.30 demo USDC · ledger"
        },
        "shot": "evidence/h11-earnings-1440.png",
        "links": {}
      },
      {
        "title": "读回资产与收款",
        "kind": "回执",
        "action": "用原回执和收款人视图核对币种、事件、余额或到账。对已签未知先查原操作。",
        "effect": "历史请求保留原主体与当时的实际权利。同一订单不重复记账。",
        "button": "继续核对",
        "facts": {},
        "shot": null,
        "links": {
          "继续核对": "M13.01/1"
        }
      }
    ]
  },
  {
    "id": "M10.02",
    "title": "卖家、原创、Maker 来源分离并直接收款",
    "status": "拆包候选 · 设计补图",
    "route": "原成交回执 → 各收款钱包",
    "wallet": "实际 seller / OC 创作者 / 来源 Maker 作者",
    "obj": "原 Soul · 已冻结 resale Snapshot",
    "axes": [
      "三个可分离的受益身份",
      "所有权与版税快照分开",
      "Sold / 再售",
      "准确的来源与费率",
      "不依当前穿戴",
      "拆包候选 maker_resale",
      "直付钱包与协议入库",
      "逐地址核 Coin effects"
    ],
    "goal": "分开核对每个地址和币种的实际入账。",
    "accept": "创作者与来源收款按冻结快照。示例 gross 1001 原子单位，25/50/20/906。真实费率与取整按具体谱系。",
    "source": "C3 maker_resale · E21",
    "screens": [
      {
        "title": "定位订单或收入来源",
        "kind": "历史",
        "action": "从原交易 Effects 和原订单打开快照。识别 gross 与卖方 ask 路径。",
        "effect": "先确认产品／订单 ID、版本、实际付款和收入接收人。",
        "button": "核对收入明细",
        "facts": {},
        "shot": null,
        "links": {}
      },
      {
        "title": "卖家、原创、Maker 来源分离并直接收款",
        "kind": "收益",
        "action": "分开确认实际 Coin 转移和协议的收入入库。收款地址相同时仍显示分账原因。",
        "effect": "创作者、来源和卖家走直接收款。协议按配置入库。",
        "button": "查看资金去向",
        "facts": {
          "Gross example": "1,001 原子单位，算法示例",
          "Protocol / OC / Maker / seller": "25 / 50 / 20 / 906",
          "Actual currency": "读取 Coin<C>，按实际 decimals"
        },
        "shot": null,
        "links": {}
      },
      {
        "title": "读回资产与收款",
        "kind": "回执",
        "action": "用原回执和收款人视图核对币种、事件、余额或到账。对已签未知先查原操作。",
        "effect": "历史请求保留原主体与当时的实际权利。同一订单不重复记账。",
        "button": "继续核对",
        "facts": {},
        "shot": null,
        "links": {
          "继续核对": "M12.05/1"
        }
      }
    ]
  },
  {
    "id": "M10.03",
    "title": "付费内容收入与交易结算分开",
    "status": "拆包候选 · 设计补图",
    "route": "Soul 内容原购买回执 → 收款",
    "wallet": "内容卖方 / 协议收益权限人",
    "obj": "原内容 scope、版本与购买摘要",
    "axes": [
      "内容卖方／协议 Admin",
      "内容访问资格按 scope",
      "付费请求已确认",
      "正确买家与期限",
      "读取已购内容",
      "Native paid access / H5 额度",
      "内容收费非 Soul 交割",
      "核对支付和 access 回执"
    ],
    "goal": "使用原购买回执对账，不把内容资格当成购买 Soul。",
    "accept": "内容 scope、有效期和受益人来自原单。候选生产入口须对 E17 门禁，H5 模拟金额另记。",
    "source": "C4 economics · C6 paid_access tests · 16",
    "screens": [
      {
        "title": "定位订单或收入来源",
        "kind": "历史",
        "action": "从原内容购买进入，核对 scope、受益人和 Coin。",
        "effect": "先确认产品／订单 ID、版本、实际付款和收入接收人。",
        "button": "核对收入明细",
        "facts": {},
        "shot": null,
        "links": {}
      },
      {
        "title": "付费内容收入与交易结算分开",
        "kind": "收益",
        "action": "核对直接分到卖方或相应收入根的路径，以及平台的单独入账。",
        "effect": "购买资格继续按实际 scope 与代际检查，资金对账与查看内容相互独立。",
        "button": "查看资金去向",
        "facts": {
          "Order type": "Content access",
          "Scope / expiry": "原请求与当前许可",
          "Asset delivered": "访问资格"
        },
        "shot": null,
        "links": {}
      },
      {
        "title": "读回资产与收款",
        "kind": "回执",
        "action": "用原回执和收款人视图核对币种、事件、余额或到账。对已签未知先查原操作。",
        "effect": "历史请求保留原主体与当时的实际权利。同一订单不重复记账。",
        "button": "继续核对",
        "facts": {},
        "shot": null,
        "links": {
          "继续核对": "M12.05/1"
        }
      }
    ]
  },
  {
    "id": "M11.01",
    "title": "Maker 访问购买与 Complete 分开归因",
    "status": "拆包候选 · 设计补图",
    "route": "Maker Studio / Player 原收据 → 同 Maker 收入",
    "wallet": "Maker 当前 Control 持有人",
    "obj": "Maker Product · 原 Release 与 Product Ledger",
    "axes": [
      "当前 Maker Control",
      "Ledger 根属 Maker Product",
      "已购买访问／已 Complete",
      "对应 Release 与当次费用",
      "Complete 配方与使用费单列",
      "拆包制造候选",
      "Primary Access 或 Complete",
      "同根不同收入来源"
    ],
    "goal": "按收费事件查真实入账，再从同根合法提款。",
    "accept": "Access 和 Complete 的付款回执类型、原 version、价格、净额分别读回。零价时按原回执，无虚构收入。",
    "source": "C4/C5 · collect_primary / authorize_complete / finish",
    "screens": [
      {
        "title": "定位订单或收入来源",
        "kind": "历史",
        "action": "从准确 Maker 的原 Access 或 Complete 回执进入，核对 Product、Release、购买人或发行的 Soul ID。",
        "effect": "先确认产品／订单 ID、版本、实际付款和收入接收人。",
        "button": "核对收入明细",
        "facts": {},
        "shot": null,
        "links": {}
      },
      {
        "title": "Maker 访问购买与 Complete 分开归因",
        "kind": "收益",
        "action": "分别查看访问付款、Complete 付款和协议项。把每笔净额对应到同 Maker Product Ledger。",
        "effect": "Maker 当前 Control 依法提款。控制交接时先读余额快照。",
        "button": "查看资金去向",
        "facts": {
          "Income root": "Maker Product",
          "Access": "一次访问交易",
          "Complete": "发行消费 · 单独费用与额度"
        },
        "shot": null,
        "links": {}
      },
      {
        "title": "读回资产与收款",
        "kind": "回执",
        "action": "用原回执和收款人视图核对币种、事件、余额或到账。对已签未知先查原操作。",
        "effect": "历史请求保留原主体与当时的实际权利。同一订单不重复记账。",
        "button": "继续核对",
        "facts": {},
        "shot": null,
        "links": {
          "继续核对": "M13.02/1"
        }
      }
    ]
  },
  {
    "id": "M11.02",
    "title": "Pack 访问购买入 Pack 根",
    "status": "拆包候选 · 设计补图",
    "route": "Pack Studio / Offer → 原购买回执",
    "wallet": "Pack 当前 Control 持有人",
    "obj": "Pack Product · 父 Maker 与发布版",
    "axes": [
      "当前 Pack Control",
      "收入根属于 Pack，不是父 Maker",
      "已购／暂停／归档",
      "原 Pass 的权利单查",
      "已有 Pass 与新购买分离",
      "拆包 Product Ledger / H5 wallet",
      "付费访问收入",
      "核对本根和原 Pass"
    ],
    "goal": "区分父 Maker、Pack 作者、Pack 控制者和购买钱包。",
    "accept": "Pack 购买在候选按 Pack 根对账。旧 H5 的 PACK-ARCHIVE 4.00 访问单为演示钱包模型。本轮读到 3.90 作者份额，非生产金库。",
    "source": "C5 · revenue_tests paid_pack_income_is_separate_and_follows_pack_control",
    "screens": [
      {
        "title": "定位订单或收入来源",
        "kind": "历史",
        "action": "从准确 Pack Release 的原 Access 请求进入。核对 PASS-00102 示例只属于购买钱包。",
        "effect": "先确认产品／订单 ID、版本、实际付款和收入接收人。",
        "button": "核对收入明细",
        "facts": {},
        "shot": null,
        "links": {}
      },
      {
        "title": "Pack 访问购买入 Pack 根",
        "kind": "收益",
        "action": "检查 Paid access 和发布版本。候选的净额留在 Pack Ledger，父 Maker 不因父子关系自动获该笔收入。",
        "effect": "按当前 Pack Control 提款。停止新购买时保留合法旧退出。",
        "button": "查看资金去向",
        "facts": {
          "Pack": "PACK-ARCHIVE（H5 示例）",
          "Access gross": "4.00 demo USDC（H5）",
          "Candidate root": "Pack Product"
        },
        "shot": null,
        "links": {}
      },
      {
        "title": "读回资产与收款",
        "kind": "回执",
        "action": "用原回执和收款人视图核对币种、事件、余额或到账。对已签未知先查原操作。",
        "effect": "历史请求保留原主体与当时的实际权利。同一订单不重复记账。",
        "button": "继续核对",
        "facts": {},
        "shot": null,
        "links": {
          "继续核对": "M13.02/1"
        }
      }
    ]
  },
  {
    "id": "M11.03",
    "title": "V8 Pack Complete 使用费、免费额与收入",
    "status": "V8 Runtime 源码 · 设计补图",
    "route": "Player Complete → Pack 报价与原回执",
    "wallet": "Pack 受益人 / Maker Control",
    "obj": "原 Complete + 精确 Pack Release",
    "axes": [
      "原收款人／Pack 控制者",
      "V8 精确 PackTreasury",
      "已使用，免费／付费／失败分开",
      "相应 Pack 额度与可用性",
      "配方明确选用",
      "H5 模拟。V8 source 已读",
      "Pack 使用费",
      "逐 Release 对账"
    ],
    "goal": "把已购资格和实际 Complete 的使用费分开读回。",
    "accept": "实际收费时才能出现该 Release 的收入行。免费额度和失败按原回执，不能把访问费当使用费。V8 原码扣当前协议份额后入绑定 Pack Treasury。实际生产配置、调用路径及启用待核。",
    "source": "V8 settle_paid_pack_complete_line_v8 / consume_free_pack_complete_line_v8 · 白皮书 E14/E19",
    "screens": [
      {
        "title": "定位订单或收入来源",
        "kind": "历史",
        "action": "从原 Complete 回执和配方定位 Pack 使用项，展开购买访问与本次发行。",
        "effect": "先确认产品／订单 ID、版本、实际付款和收入接收人。",
        "button": "核对收入明细",
        "facts": {},
        "shot": null,
        "links": {}
      },
      {
        "title": "V8 Pack Complete 使用费、免费额与收入",
        "kind": "收益",
        "action": "显示实际已付、免费额度或上限。若收费，按实际交易效果确认收款人、币种和根。",
        "effect": "H5 可模拟按使用收费。V8 支付原码绑定 Pack release 和 Treasury，生产启用与真实资金回执待验。",
        "button": "查看资金去向",
        "facts": {
          "Access": "钱包已有资格",
          "Per-Complete": "当次实际报价",
          "Quota": "按精确 Release",
          "Treasury": "V8 实付扣协议后入精确 Pack Treasury"
        },
        "shot": null,
        "links": {}
      },
      {
        "title": "读回资产与收款",
        "kind": "回执",
        "action": "用原回执和收款人视图核对币种、事件、余额或到账。对已签未知先查原操作。",
        "effect": "历史请求保留原主体与当时的实际权利。同一订单不重复记账。",
        "button": "继续核对",
        "facts": {},
        "shot": null,
        "links": {
          "继续核对": "M13.08/1"
        }
      }
    ]
  },
  {
    "id": "M11.04",
    "title": "Product 发行收入与独立 Item 二手分账",
    "status": "拆包候选 · 设计补图",
    "route": "Item Studio / Components → 原发行或原成交",
    "wallet": "Product 当前 Control。实例卖家及来源创作者",
    "obj": "Product ID / ITEM ID · 精确 Source",
    "axes": [
      "发行控制者、实例卖家或作者",
      "Product 与实例各自持有",
      "已发行／已转售",
      "按 Source 政策",
      "卸装/适用性另验",
      "拆包 Item market / manufacturing",
      "Product 收费与 Item resale 分开",
      "由原回执证明收入"
    ],
    "goal": "按原发行或二手交易的收入方向分别核对。",
    "accept": "二手候选由实际 source market policy 决定分账，卖家和 creator 直付，平台入库。H5 发行服务费用不能推导成所有 Product 的可提收入。",
    "source": "C1 list_item/buy_item · C4 market_settle · 05/17",
    "screens": [
      {
        "title": "定位订单或收入来源",
        "kind": "历史",
        "action": "打开精确 Product 和原 ITEM 实例的发行或成交回执，按订单类型切换。",
        "effect": "先确认产品／订单 ID、版本、实际付款和收入接收人。",
        "button": "核对收入明细",
        "facts": {},
        "shot": null,
        "links": {}
      },
      {
        "title": "Product 发行收入与独立 Item 二手分账",
        "kind": "收益",
        "action": "首次发行若有收费，按实际类型和根入账。二手成交分别看卖方、来源创作者和平台。",
        "effect": "Product Control、Item 当前 owner、来源/版税与旧收入不会因实例交割混同。",
        "button": "查看资金去向",
        "facts": {
          "Product": "原 Product ID 与政策",
          "Item": "原实例 ID",
          "Income evidence": "原订单及实际 Coin 效果"
        },
        "shot": null,
        "links": {}
      },
      {
        "title": "读回资产与收款",
        "kind": "回执",
        "action": "用原回执和收款人视图核对币种、事件、余额或到账。对已签未知先查原操作。",
        "effect": "历史请求保留原主体与当时的实际权利。同一订单不重复记账。",
        "button": "继续核对",
        "facts": {},
        "shot": null,
        "links": {
          "继续核对": "M10.02/1"
        }
      }
    ]
  },
  {
    "id": "M11.05",
    "title": "Control 换手时核对未提 Product 收入",
    "status": "拆包候选 · 设计补图",
    "route": "Product 管理 → 交割原单与收入根",
    "wallet": "旧 Control / 新 Control 持有人",
    "obj": "Product Ledger · 实际 Control ID",
    "axes": [
      "旧／新 Control 持有人",
      "收入留根，提款权限随 Control",
      "暂停后挂牌 → 转交",
      "配对 Control 与有效 manifest",
      "实际 Control 托管",
      "拆包控制交易候选",
      "收入快照随标的冻结",
      "已提钱包余额和未提金库分离"
    ],
    "goal": "分辨旧钱包历史、产品金库和交割后管理权。",
    "accept": "拆包候选的 control_hash 包含 income Snapshot。原 ledger 仍属 Product。当前有效 Control 有权提取其中累积收入。旧持有人已到账金额不回滚。其他协议谱系待证。",
    "source": "C1 list_control/control_hash/buy_control · C5 revenue_tests",
    "screens": [
      {
        "title": "定位订单或收入来源",
        "kind": "历史",
        "action": "在旧控制端核对 Product、Control、版本与金库快照。暂停/挂牌由 03、08 或 05 走对应角色。",
        "effect": "先确认产品／订单 ID、版本、实际付款和收入接收人。",
        "button": "核对收入明细",
        "facts": {},
        "shot": null,
        "links": {}
      },
      {
        "title": "Control 换手时核对未提 Product 收入",
        "kind": "收益",
        "action": "对照已提回执、未提余额、下一控制者。余额快照变更时重审原 Control 报价。",
        "effect": "新 Control 可依法提金库已有余额。旧控制者可查自己历史，当前提款动作受阻。",
        "button": "查看资金去向",
        "facts": {
          "Historical receipt": "旧钱包保存已提回执",
          "Unwithdrawn": "留在该 Product Ledger",
          "Authority": "当前匹配 Control"
        },
        "shot": null,
        "links": {}
      },
      {
        "title": "读回资产与收款",
        "kind": "回执",
        "action": "用原回执和收款人视图核对币种、事件、余额或到账。对已签未知先查原操作。",
        "effect": "历史请求保留原主体与当时的实际权利。同一订单不重复记账。",
        "button": "继续核对",
        "facts": {},
        "shot": null,
        "links": {
          "继续核对": "S11.02/1"
        }
      }
    ]
  },
  {
    "id": "M12.01",
    "title": "直销订单与无适用渠道费",
    "status": "拆包候选 · 设计补图",
    "route": "原成交 → 费用详情",
    "wallet": "卖方 / 协议收款权限人",
    "obj": "普通 Soul Listing · 无 Channel 协议",
    "axes": [
      "卖家／买家／协议权限人",
      "同资产按回执交割",
      "已完成",
      "直销政策",
      "无渠道授权",
      "普通 gross 路径",
      "不生成 Channel 收入",
      "分账按原单"
    ],
    "goal": "在直销中看清总额、净额和实际适用费用。",
    "accept": "只按原单显示真实非零费用，若列表保留 0 行则明确未参与。候选普通 gross 和 Collection ask 的计算不可混用。",
    "source": "C1 soul_quote · C3 quote_gross",
    "screens": [
      {
        "title": "定位订单或收入来源",
        "kind": "历史",
        "action": "从成交摘要打开直销分账，确认是否有独立 Channel Agreement。",
        "effect": "先确认产品／订单 ID、版本、实际付款和收入接收人。",
        "button": "核对收入明细",
        "facts": {},
        "shot": null,
        "links": {}
      },
      {
        "title": "直销订单与无适用渠道费",
        "kind": "收益",
        "action": "查看适用创作者、来源、平台和卖家。没有渠道协议时无渠道佣金入账。",
        "effect": "原单对账合计与币种匹配。",
        "button": "查看资金去向",
        "facts": {
          "Policy": "Direct",
          "Channel fee": "未应用",
          "Payment": "Coin<C> 原始精度"
        },
        "shot": null,
        "links": {}
      },
      {
        "title": "读回资产与收款",
        "kind": "回执",
        "action": "用原回执和收款人视图核对币种、事件、余额或到账。对已签未知先查原操作。",
        "effect": "历史请求保留原主体与当时的实际权利。同一订单不重复记账。",
        "button": "继续核对",
        "facts": {},
        "shot": null,
        "links": {
          "继续核对": "M12.04/1"
        }
      }
    ]
  },
  {
    "id": "M12.02",
    "title": "成员成交按当前 Collection Right 收款",
    "status": "H5 实测",
    "route": "#/so/mine/activity",
    "wallet": "NFT Holder（示例 Right 持有人）",
    "obj": "SOUL-WAYFINDER · COLL-ARCHIVE",
    "axes": [
      "当前 Right 持有人",
      "Right 与成员 Soul 分开",
      "成员 Sold",
      "真实成员绑定与适用份额",
      "成员持有人和 Right 钱包不同",
      "H5 成员 gross 模拟。候选另用 ask",
      "成员版税",
      "0.60 可提"
    ],
    "goal": "作为 Right 持有人核对独立的成员版税。",
    "accept": "另一个钱包持有 Right，Market Buyer 买同一成员后，该 Right 钱包读到 0.60。Right 转手不会转移成员、原创建者权限和历史已到账。",
    "source": "H5 member resale · C1 collection_quote · 14",
    "screens": [
      {
        "title": "定位订单或收入来源",
        "kind": "历史",
        "action": "Maker Creator 保持成员卖家，NFT Holder 买入 COLL-ARCHIVE 的 Right，Market Buyer 买 Wayfinder 12.00。",
        "effect": "先确认产品／订单 ID、版本、实际付款和收入接收人。",
        "button": "核对收入明细",
        "facts": {},
        "shot": null,
        "links": {}
      },
      {
        "title": "成员成交按当前 Collection Right 收款",
        "kind": "收益",
        "action": "切 NFT Holder → Activity，核对 Collection royalty、成员 ID 和 0.60。",
        "effect": "H5 此笔为价内模拟。候选买单必须绑定最新 Collection 快照及当前 Right 收款人，采用 ask+分项取整的实际规则。",
        "button": "查看资金去向",
        "facts": {
          "Member": "SOUL-WAYFINDER",
          "Right source": "COLL-ARCHIVE",
          "Collection royalty": "0.60 demo USDC"
        },
        "shot": "evidence/h18-right-royalty-1280.png",
        "links": {}
      },
      {
        "title": "读回资产与收款",
        "kind": "回执",
        "action": "用原回执和收款人视图核对币种、事件、余额或到账。对已签未知先查原操作。",
        "effect": "历史请求保留原主体与当时的实际权利。同一订单不重复记账。",
        "button": "继续核对",
        "facts": {},
        "shot": null,
        "links": {
          "继续核对": "M13.07/1"
        }
      }
    ]
  },
  {
    "id": "M12.03",
    "title": "Collection Right 本身出售与后续版税",
    "status": "拆包候选 · 设计补图",
    "route": "Collection Right 原交易 → 收益／持仓",
    "wallet": "Right 原卖家与新 Right 持有人",
    "obj": "Collection ID、Right ID 与成员 ID 分列",
    "axes": [
      "Right 卖方／受让方",
      "Right 所有权换手",
      "Right Sold",
      "可转移 Right 且合格托管",
      "成员仍各自持有",
      "拆包 Collection",
      "Right 收益与成员未来分成分开",
      "原单和后续订单分别查"
    ],
    "goal": "用 Right 原交易对账，明确下一次成员交易的收款边界。",
    "accept": "Right 交易以 seller ask + 独立 platform fee 读回。成员未来收款按实际最新 Right 快照。旧钱不由新 Right 追溯。",
    "source": "C4 right_total · C8 Collection · 14",
    "screens": [
      {
        "title": "定位订单或收入来源",
        "kind": "历史",
        "action": "从 14 的原 Right 成交打开收入和双方托管，核对具体 Right ID。",
        "effect": "先确认产品／订单 ID、版本、实际付款和收入接收人。",
        "button": "核对收入明细",
        "facts": {},
        "shot": null,
        "links": {}
      },
      {
        "title": "Collection Right 本身出售与后续版税",
        "kind": "收益",
        "action": "查看 Right 卖方净额及协议金额。再从独立成员原单看当前受益人。",
        "effect": "成员、增员权限和原历史分开。原 Right 回执仍可查。",
        "button": "查看资金去向",
        "facts": {
          "Asset": "Collection Right",
          "Wallet proceeds": "Right 原卖家",
          "Future member royalty": "按下笔的有效 Right"
        },
        "shot": null,
        "links": {}
      },
      {
        "title": "读回资产与收款",
        "kind": "回执",
        "action": "用原回执和收款人视图核对币种、事件、余额或到账。对已签未知先查原操作。",
        "effect": "历史请求保留原主体与当时的实际权利。同一订单不重复记账。",
        "button": "继续核对",
        "facts": {},
        "shot": null,
        "links": {
          "继续核对": "M12.02/1"
        }
      }
    ]
  },
  {
    "id": "M12.04",
    "title": "Channel 协议成交与服务佣金",
    "status": "拆包候选 · 设计补图",
    "route": "Channel 订单/Agreement → 收益",
    "wallet": "实例 owner + 配对 AdminCap。producer",
    "obj": "同一 Channel Instance · Agreement 与 intent",
    "axes": [
      "Channel owner / producer / 消费者",
      "Instance、协议和生产权分别存在",
      "当前代际已消费",
      "同意的版本、quota、intent",
      "未暂停且有效才可新执行",
      "独立 soul_channel 候选",
      "佣金进 Instance，余款给生产侧适配器",
      "按原事件、出口和余额"
    ],
    "goal": "只在同意的 Channel 协议实际执行时结算服务佣金。",
    "accept": "原意图、费用、数量、Coin、commission 与 producer_payment 可对账。暂停或旧代际阻止新执行，合法 Instance 收入仍可提。",
    "source": "C9 · soul_channel agreement consume/withdraw",
    "screens": [
      {
        "title": "定位订单或收入来源",
        "kind": "历史",
        "action": "从原 Channel Agreement 的消费收据进入。确认当前 authority generation 与原 intent。",
        "effect": "先确认产品／订单 ID、版本、实际付款和收入接收人。",
        "button": "核对收入明细",
        "facts": {},
        "shot": null,
        "links": {}
      },
      {
        "title": "Channel 协议成交与服务佣金",
        "kind": "收益",
        "action": "查看实际 gross、佣金和生产侧余款。Producer 的后续入账按适配器原收据。",
        "effect": "佣金进该 Instance。服务权限和 Maker/Soul 权属分开。",
        "button": "查看资金去向",
        "facts": {
          "Order": "实际 Agreement/intent",
          "Commission": "按当笔 gross 与 bps 向下取整",
          "Producer": "gross − commission"
        },
        "shot": null,
        "links": {}
      },
      {
        "title": "读回资产与收款",
        "kind": "回执",
        "action": "用原回执和收款人视图核对币种、事件、余额或到账。对已签未知先查原操作。",
        "effect": "历史请求保留原主体与当时的实际权利。同一订单不重复记账。",
        "button": "继续核对",
        "facts": {},
        "shot": null,
        "links": {
          "继续核对": "M13.04/1"
        }
      }
    ]
  },
  {
    "id": "M12.05",
    "title": "协议费用按 Config 收入根归集",
    "status": "拆包候选 · 设计补图",
    "route": "协议管理 → 原订单分账与金库",
    "wallet": "匹配 Config 的 Admin",
    "obj": "Config<C> · Root / Ledger revision",
    "axes": [
      "协议 Admin",
      "Config 根，非普通钱包",
      "已结算或暂停",
      "匹配 Admin 与恢复身份",
      "独立金库",
      "拆包 economics",
      "入库与提现分开",
      "核对币种净额和旧订单"
    ],
    "goal": "验证协议份额确实进入指定 Config，区分交易价与外部成本。",
    "accept": "Admin 只操作匹配根。链上 gas、WAL 存储和可选 relay 费用按原收据分列。具体可提款取决于实际入库。",
    "source": "C3/C4 · deposit_income/withdraw_income",
    "screens": [
      {
        "title": "定位订单或收入来源",
        "kind": "历史",
        "action": "从原结算读取协议费、Config、币种和 Event。无权限者只看其可读回执。",
        "effect": "先确认产品／订单 ID、版本、实际付款和收入接收人。",
        "button": "核对收入明细",
        "facts": {},
        "shot": null,
        "links": {}
      },
      {
        "title": "协议费用按 Config 收入根归集",
        "kind": "收益",
        "action": "核对实际入库、已提和可提。配置费率变更只影响新合格报价。",
        "effect": "旧收入可按合格恢复路径退出。普通卖家没有协议 Admin 提款入口。",
        "button": "查看资金去向",
        "facts": {
          "Income root": "Config<C>",
          "Payout type": "协议金库",
          "Separate costs": "gas / WAL / relay（仅原单有时）"
        },
        "shot": null,
        "links": {}
      },
      {
        "title": "读回资产与收款",
        "kind": "回执",
        "action": "用原回执和收款人视图核对币种、事件、余额或到账。对已签未知先查原操作。",
        "effect": "历史请求保留原主体与当时的实际权利。同一订单不重复记账。",
        "button": "继续核对",
        "facts": {},
        "shot": null,
        "links": {
          "继续核对": "M13.03/1"
        }
      }
    ]
  },
  {
    "id": "M13.01",
    "title": "H5 演示提现与余额读回",
    "status": "H5 实测",
    "route": "#/so/mine/activity",
    "wallet": "OC Owner",
    "obj": "TINY Starfarer · SOUL-DEMO-TINY",
    "axes": [
      "收益钱包",
      "钱包累计收入",
      "可提 → 已提",
      "金额 > 0，原钱包",
      "交易已完成",
      "H5 wallet revenue",
      "整笔余额提现",
      "同一请求一次入账"
    ],
    "goal": "把 11.46 演示收入转入同一钱包普通余额并找回回执。",
    "accept": "提现前 99.92/可提 11.46，之后 111.38/可提 0/已提 11.46。刷新仍同一 REQ-00107，仅 1 笔确认。",
    "source": "H5 · withdraw / advance",
    "screens": [
      {
        "title": "Activity · Available",
        "kind": "收益",
        "action": "在 OC Owner 活动打开对应收益行，点 Withdraw earnings。",
        "effect": "10.86 销售所得和 0.60 创作者版税合计可提 11.46。",
        "button": "Withdraw earnings",
        "facts": {
          "Available": "11.46 demo USDC",
          "Wallet balance": "99.92 demo USDC"
        },
        "shot": "evidence/h11-earnings-1440.png",
        "links": {}
      },
      {
        "title": "Withdraw demo earnings",
        "kind": "钱包审核",
        "action": "核对原钱包、金额，再用模拟钱包确认。失败和未知从原请求恢复。",
        "effect": "H5 提本钱包全部可提现收入，模拟费 0.00。",
        "button": "Approve and continue",
        "facts": {},
        "shot": null,
        "links": {
          "结果未知": "M05.07/1",
          "确认失败": "M05.06/1",
          "错钱包": "M13.05/1"
        }
      },
      {
        "title": "Previously withdrawn",
        "kind": "回执",
        "action": "从同一成功请求回 Activity，刷新，核对两条收益已提。",
        "effect": "普通余额 111.38，可提 0.00，已提 11.46。提现按钮不可重复。",
        "button": "返回收益",
        "facts": {
          "Available": "0.00 demo USDC",
          "Previously withdrawn": "11.46 demo USDC",
          "Wallet balance": "111.38 demo USDC"
        },
        "shot": "evidence/h13-withdraw-readback-390.png",
        "links": {
          "返回收益": "M14.01/3"
        }
      }
    ]
  },
  {
    "id": "M13.02",
    "title": "Product / Pack 金库的合法提款",
    "status": "拆包候选 · 设计补图",
    "route": "收入来源 → Withdraw",
    "wallet": "当前对应 Control",
    "obj": "Product 或 Pack Ledger",
    "axes": [
      "持匹配 Control",
      "收入归产品根",
      "Active / Paused",
      "正额且不超余额",
      "仅合法退出",
      "拆包 Product/Pack",
      "withdraw_income",
      "原 attempt 对账"
    ],
    "goal": "按这条真实金库的权限与币种退出可提资金。",
    "accept": "根与 revision、收件及金额和 Withdrawn 事件一致。余额只减一次。",
    "source": "C5 maker_catalog::withdraw_income · C6 revenue",
    "screens": [
      {
        "title": "收益与提款资格",
        "kind": "收益",
        "action": "确认 Product Ledger 绑定和准确 Control。产品暂停不阻止此函数的合法退出，交易托管中若没有实际 Control 不能冒用。",
        "effect": "先定位真实金库及当前可用余额，再进入审核。",
        "button": "Withdraw",
        "facts": {},
        "shot": null,
        "links": {}
      },
      {
        "title": "Review withdrawal",
        "kind": "钱包审核",
        "action": "复核根、余额 revision、金额、Coin<C>、收件地址及 attempt。签名前准备准确权限对象。",
        "effect": "只有受权主体可以签署。空额、超额和错误身份先给原因。",
        "button": "确认提款",
        "facts": {},
        "shot": null,
        "links": {
          "钱包或金额不符": "M13.05/1",
          "已签结果未知": "M05.07/1"
        }
      },
      {
        "title": "提款回执与实际到账",
        "kind": "回执",
        "action": "核对真实收据、收件钱包、原子单位和金库余额。刷新或读回同一操作。",
        "effect": "根与 revision、收件及金额和 Withdrawn 事件一致。余额只减一次。",
        "button": "返回收入",
        "facts": {},
        "shot": null,
        "links": {
          "余额或请求竞争": "M13.06/1"
        }
      }
    ]
  },
  {
    "id": "M13.03",
    "title": "协议暂停后的 Admin 提款",
    "status": "拆包候选 · 设计补图",
    "route": "收入来源 → Withdraw",
    "wallet": "绑定 Admin",
    "obj": "协议 Config<C> Ledger",
    "axes": [
      "匹配 Admin",
      "协议收入根",
      "Paused 或 active",
      "恢复身份成立",
      "新交易与退出分离",
      "拆包 Config",
      "withdraw_income",
      "暂停仍可合法退出"
    ],
    "goal": "按这条真实金库的权限与币种退出可提资金。",
    "accept": "按原事件读到授权资金退出，匹配金库与收件 Coin。不展示普通买卖方操作。",
    "source": "C4 economics::withdraw_income · C6 market_tests pause exit",
    "screens": [
      {
        "title": "收益与提款资格",
        "kind": "收益",
        "action": "用匹配 Config 的 Admin 进入。暂停会拦新交易，提现还要通过恢复身份和真实根检查。",
        "effect": "先定位真实金库及当前可用余额，再进入审核。",
        "button": "Withdraw",
        "facts": {},
        "shot": null,
        "links": {}
      },
      {
        "title": "Review withdrawal",
        "kind": "钱包审核",
        "action": "复核真实 Config、币种、金额、收件地址、ledger revision 和原 attempt。新发行配置版本不是旧金库替身。",
        "effect": "只有受权主体可以签署。空额、超额和错误身份先给原因。",
        "button": "确认提款",
        "facts": {},
        "shot": null,
        "links": {
          "钱包或金额不符": "M13.05/1",
          "已签结果未知": "M05.07/1"
        }
      },
      {
        "title": "提款回执与实际到账",
        "kind": "回执",
        "action": "核对真实收据、收件钱包、原子单位和金库余额。刷新或读回同一操作。",
        "effect": "按原事件读到授权资金退出，匹配金库与收件 Coin。不展示普通买卖方操作。",
        "button": "返回收入",
        "facts": {},
        "shot": null,
        "links": {
          "余额或请求竞争": "M13.06/1"
        }
      }
    ]
  },
  {
    "id": "M13.04",
    "title": "Channel 实例暂停后的收入退出",
    "status": "拆包候选 · 设计补图",
    "route": "收入来源 → Withdraw",
    "wallet": "当前 Instance owner + AdminCap",
    "obj": "Channel Instance<C> income",
    "axes": [
      "当前实例 owner 与 Cap",
      "当前 Instance 收入",
      "Paused / Agreement terminal",
      "合格版本与实例",
      "与 Maker/协议金库分离",
      "独立 Channel",
      "withdraw → Coin",
      "核对实际交易摘要与 Coin"
    ],
    "goal": "按这条真实金库的权限与币种退出可提资金。",
    "accept": "读该交易摘要、Coin 最终接收和 Instance 余额。签名未知按同一 digest 查询。",
    "source": "C9 agreement::withdraw",
    "screens": [
      {
        "title": "收益与提款资格",
        "kind": "收益",
        "action": "确认有效 Instance 和配对 AdminCap，核当前 owner。原 Agreement 终止或实例暂停仍可按此路径退出。",
        "effect": "先定位真实金库及当前可用余额，再进入审核。",
        "button": "Withdraw",
        "facts": {},
        "shot": null,
        "links": {}
      },
      {
        "title": "Review withdrawal",
        "kind": "钱包审核",
        "action": "核币种、金额和 PTB 最终 Coin 去向。Channel 函数返回 Coin，勿画成 Product Ledger 的 attempt 收据。",
        "effect": "只有受权主体可以签署。空额、超额和错误身份先给原因。",
        "button": "确认提款",
        "facts": {},
        "shot": null,
        "links": {
          "钱包或金额不符": "M13.05/1",
          "已签结果未知": "M05.07/1"
        }
      },
      {
        "title": "提款回执与实际到账",
        "kind": "回执",
        "action": "核对真实收据、收件钱包、原子单位和金库余额。刷新或读回同一操作。",
        "effect": "读该交易摘要、Coin 最终接收和 Instance 余额。签名未知按同一 digest 查询。",
        "button": "返回收入",
        "facts": {},
        "shot": null,
        "links": {
          "余额或请求竞争": "M13.06/1"
        }
      }
    ]
  },
  {
    "id": "M13.05",
    "title": "错钱包、错 Cap、无可提或非法金额",
    "status": "拆包候选 · 设计补图",
    "route": "#/so/mine/activity",
    "wallet": "非收款钱包或不配对权限",
    "obj": "目标收入根与原提款",
    "axes": [
      "无权限／空余额请求者",
      "不持有可提款权限",
      "无收入、已提或权限已转让",
      "币种、地址或金额不合格",
      "根绑定错误",
      "H5 wallet / 候选 Cap",
      "拒绝提款",
      "切准确账户或改金额重审"
    ],
    "goal": "让请求者看到哪一项确切导致拒绝。",
    "accept": "错 Control/Admin/根、零额、超额与零地址分别提示。H5 余额 0 时提款禁用。无资产或资金变化。",
    "source": "H5 Activity · C6 revenue / revenue_tests · C9",
    "screens": [
      {
        "title": "Withdraw 不可用",
        "kind": "限制",
        "action": "只显示按当前权限可读的信息。切原钱包或打开准确的收入根。已全部提取时查原回执。",
        "effect": "错误 Control、AdminCap、Root 或余额会被拒绝。",
        "button": "核对正确账户",
        "facts": {},
        "shot": null,
        "links": {}
      },
      {
        "title": "恢复或退出",
        "kind": "历史",
        "action": "资格仍成立时重读金额、币种与接收方。否则回旧回执或当前来源。",
        "effect": "新申请需要当前权限和余额。历史查看不能授予提款权。",
        "button": "查原提款",
        "facts": {},
        "shot": null,
        "links": {
          "查原提款": "M13.06/1"
        }
      }
    ]
  },
  {
    "id": "M13.06",
    "title": "余额修订变动、提款重放与索引延迟",
    "status": "拆包候选 · 设计补图",
    "route": "#/requests",
    "wallet": "原签名钱包或合法当前 Control",
    "obj": "收入根 · 原 attempt / digest",
    "axes": [
      "原签名者／当前授权人",
      "独立根",
      "待签 revision 改变 / 已确认待索引",
      "收入变化或原 attempt 已用",
      "同原请求恢复",
      "候选 Ledger CAS。H5 金额一致性",
      "先回查、必要时新审核",
      "仅一次有效净扣"
    ],
    "goal": "防止并发提现或重复点击导致二次支付。",
    "accept": "已成功只读原回执。修订冲突更新当前余额再准备。候选 Product/Config 比对 root + actor + attempt。Channel 依 digest 和实际 Coin。",
    "source": "C6 revenue::withdraw/receipt · H5 withdraw",
    "screens": [
      {
        "title": "核对原提款",
        "kind": "历史",
        "action": "从同一根查原 receipt 或 digest。分辨已确认、仍未知、revision 过期。",
        "effect": "确认前不重复发，已到账不受索引列表延迟影响。",
        "button": "查原交易",
        "facts": {},
        "shot": null,
        "links": {}
      },
      {
        "title": "重读可提余额",
        "kind": "收益",
        "action": "若确认失败且权限仍在，按最新 root、revision 与金额重审。成功则打开实际收件与金库效果。",
        "effect": "原已签请求只读回。合法新提款另有新的 attempt。",
        "button": "返回原收据",
        "facts": {},
        "shot": null,
        "links": {
          "返回原收据": "M05.07/1"
        }
      }
    ]
  },
  {
    "id": "M13.07",
    "title": "Collection Right 钱包提取 0.60",
    "status": "H5 实测",
    "route": "#/so/mine/activity",
    "wallet": "NFT Holder",
    "obj": "COLL-ARCHIVE · SOUL-WAYFINDER",
    "axes": [
      "当前 Right 持有人",
      "钱包累计 0.60",
      "可提 → 已提",
      "该钱包自己的实际已确认收入",
      "Member sale 已完成",
      "H5 wallet revenue",
      "提现 Collection royalty",
      "82.00 → 82.60"
    ],
    "goal": "将 Right 钱包的已入账成员分成提到自己的余额。",
    "accept": "NFT Holder 的可提由 0.60 到 0.00，已提 0.60，余额 82.60。与卖家示例的 11.46 彼此隔离。",
    "source": "H5 · member royalty / withdraw",
    "screens": [
      {
        "title": "Collection royalty · 0.60 demo USDC",
        "kind": "收益",
        "action": "用 NFT Holder 在 Activity 点击 Withdraw earnings。",
        "effect": "确认对象来源 SOUL-WAYFINDER / COLL-ARCHIVE，独立于成员卖家。",
        "button": "Withdraw earnings",
        "facts": {},
        "shot": "evidence/h18-right-royalty-1280.png",
        "links": {}
      },
      {
        "title": "Review earnings withdrawal",
        "kind": "钱包审核",
        "action": "确认 NFT Holder 的 0.60，再返回原 Activity。",
        "effect": "付款前后只动对应钱包。",
        "button": "Approve and continue",
        "facts": {},
        "shot": null,
        "links": {}
      },
      {
        "title": "Right 钱包的已提回执",
        "kind": "回执",
        "action": "读回 Available 0.00、Previously withdrawn 0.60 和普通余额 82.60。",
        "effect": "对应成员版税行已提，源和当笔结果一致。",
        "button": "返回成员分账",
        "facts": {},
        "shot": "evidence/h20-right-withdrawn-1280.png",
        "links": {
          "返回成员分账": "M12.02/2"
        }
      }
    ]
  },
  {
    "id": "M13.08",
    "title": "V8 Pack Treasury 的合法提现",
    "status": "V8 Runtime 源码 · 设计补图",
    "route": "收入来源 → Withdraw",
    "wallet": "Release 当前 owner + PackAdminCap",
    "obj": "V8 Pack Release · 对应 PackTreasury",
    "axes": [
      "匹配 Pack owner 与 Cap",
      "Treasury 绑精确 Release",
      "Active / Paused / Archived 源码路径",
      "control epoch 匹配且金额有效",
      "原凭证历史与提现独立",
      "原 Animacraft V8 Runtime",
      "withdraw_pack_revenue_v8",
      "实际 Coin 与 Treasury 读回"
    ],
    "goal": "按这条真实金库的权限与币种退出可提资金。",
    "accept": "读 Treasury 的余额与 total_withdrawn，并核原 digest 的实际收件 Coin。控制转移不改 Release 兼容、Pass、Loadout 与 access proofs。旧 Cap 失效。",
    "source": "C10 runtime_v8::withdraw_pack_revenue_v8 / transfer_pack_control_v8",
    "screens": [
      {
        "title": "收益与提款资格",
        "kind": "收益",
        "action": "打开精确 V8 Release 的收入和绑定 Treasury。验证当前 owner、PackAdminCap 与 control epoch。提现函数本身无生命周期检查。",
        "effect": "先定位真实金库及当前可用余额，再进入审核。",
        "button": "Withdraw",
        "facts": {},
        "shot": null,
        "links": {}
      },
      {
        "title": "Review withdrawal",
        "kind": "钱包审核",
        "action": "按原 Release 和币种核对正额、可提余额及非零收件地址。V8 不套用拆包 Ledger 的 revision/attempt 字段。",
        "effect": "只有受权主体可以签署。空额、超额和错误身份先给原因。",
        "button": "确认提款",
        "facts": {},
        "shot": null,
        "links": {
          "钱包或金额不符": "M13.05/1",
          "已签结果未知": "M05.07/1"
        }
      },
      {
        "title": "提款回执与实际到账",
        "kind": "回执",
        "action": "核对真实收据、收件钱包、原子单位和金库余额。刷新或读回同一操作。",
        "effect": "读 Treasury 的余额与 total_withdrawn，并核原 digest 的实际收件 Coin。控制转移不改 Release 兼容、Pass、Loadout 与 access proofs。旧 Cap 失效。",
        "button": "返回收入",
        "facts": {},
        "shot": null,
        "links": {
          "余额或请求竞争": "M13.06/1"
        }
      }
    ]
  },
  {
    "id": "M14.01",
    "title": "同一 Soul 从卖家交给 09 再回收益",
    "status": "H5 实测",
    "route": "#/so/soul/SOUL-DEMO-TINY",
    "wallet": "OC Owner → Market Buyer → OC Owner",
    "obj": "TINY Starfarer · SOUL-DEMO-TINY",
    "axes": [
      "卖家、买家、原卖家",
      "同一 ID 换手",
      "Listed → Sold",
      "同一当前报价",
      "装扮状态按实际本体路径",
      "MAKER-TINY V1",
      "交接 09 / 收益",
      "买家 Owned 与卖家 Activity"
    ],
    "goal": "先把准确 ID 交给 09，成交后卖家能使用已入账收益。",
    "accept": "同一 ID、OC ID、原图与 V1 在买家 Owned/Manage 读回。卖家持仓移除，查看收益和合法历史。",
    "source": "H5 · market buy / earnings / Owned",
    "screens": [
      {
        "title": "交给 09 买家",
        "kind": "Soul",
        "action": "发送同一挂牌 ID SOUL-DEMO-TINY。买家切 Market Buyer，从详情 Buy Soul 核对 12.00 新报价。",
        "effect": "同一模拟账本接续。09 若独立进入市场会看到其他挂牌，需按指定 ID 定位。",
        "button": "Prepare purchase request",
        "facts": {},
        "shot": "evidence/h09-fresh-buy-1440.png",
        "links": {
          "旧报价已变": "M05.01/1"
        }
      },
      {
        "title": "Buy Soul · Success",
        "kind": "回执",
        "action": "09 用当前报价确认，从回执进 My Souls → Owned → Manage。",
        "effect": "买家支付 12.00、余额 88.00。同一 Soul / OC / State、原图、V1 与永久衣柜仍可用。",
        "button": "回 OC Owner 查收益",
        "facts": {},
        "shot": "evidence/h10-delivery-1440.png",
        "links": {}
      },
      {
        "title": "成交后在卖家钱包读回",
        "kind": "收益",
        "action": "切回 OC Owner，打开 My Souls → Activity。核对收益的 Soul ID，再从 View asset 打开已售资产。",
        "effect": "卖家看见自己的两笔收入。SOUL-DEMO-TINY 归 Market Buyer。",
        "button": "核对提现",
        "facts": {
          "Sale proceeds": "10.86 demo USDC",
          "Soul creator royalty": "0.60 demo USDC",
          "Available": "11.46 demo USDC"
        },
        "shot": "evidence/h11-earnings-1440.png",
        "links": {
          "核对提现": "M13.01/1"
        }
      }
    ]
  },
  {
    "id": "M14.02",
    "title": "成交后卖家保留的资产与请求",
    "status": "H5 实测",
    "route": "#/so/mine/activity",
    "wallet": "OC Owner",
    "obj": "TINY Starfarer · SOUL-DEMO-TINY",
    "axes": [
      "原卖家",
      "不再持有 Soul，仍持 Pass/Item",
      "已售",
      "自身合法历史",
      "装备占用已释放",
      "H5 原持有期",
      "本体销售",
      "在钱包继续使用自己的资产"
    ],
    "goal": "在成交后找到原来买过和已卸下的资产。",
    "accept": "PASS-00102 仍在 Pack access，ITEM-BODY-B 仍在 Components。历史保存请求可查。新持有期无旧附加和私有搭配。",
    "source": "H5 · sale ownership epoch",
    "screens": [
      {
        "title": "Pack access",
        "kind": "持仓",
        "action": "切 OC Owner，在 My Souls → Pack access 找原 PASS-00102。",
        "effect": "凭证仍在原钱包。不会出现在买家的同一 Soul 的可用权益。",
        "button": "查看 Components",
        "facts": {},
        "shot": "evidence/h15-seller-keeps-pass-1280.png",
        "links": {}
      },
      {
        "title": "Components",
        "kind": "持仓",
        "action": "用同一钱包找 ITEM-BODY-B，并从 View 查准确 ID。",
        "effect": "原 Body 已释放占用。继续使用或独立出售由 07/17 验收。",
        "button": "查询原私有保存回执",
        "facts": {},
        "shot": "evidence/h16-seller-keeps-item-1280.png",
        "links": {}
      },
      {
        "title": "旧持有期历史",
        "kind": "历史",
        "action": "在 Activity 打开自己的 REQ-00107。确认原保存回执可见。",
        "effect": "旧请求不是当前搭配库的访问凭证。买家不能打开该请求。",
        "button": "回收益",
        "facts": {},
        "shot": null,
        "links": {
          "回收益": "M14.01/3",
          "旧权限": "S11.01/1"
        }
      }
    ]
  },
  {
    "id": "M14.03",
    "title": "候选交割对账与待索引分流",
    "status": "拆包候选 · 设计补图",
    "route": "原订单 → 买家持有 / 卖家收款",
    "wallet": "旧卖家与 09 新持有人",
    "obj": "原 Listing、Asset、digest 与交付承诺",
    "axes": [
      "原双方与候选收款人",
      "实际原单和新托管",
      "Sold / index delay",
      "有效原收据",
      "对象清单可读回",
      "拆包原生候选",
      "原子交付和分账",
      "同单逐项读回"
    ],
    "goal": "同一个原订单核对买家持有、卖家到账和各方费用。",
    "accept": "确认后按 digest 查同一对象和分账。订单回收用历史事件，已成功待索引交给 09 M06，仅补查。",
    "source": "C1 sale/cancel/events · C2 handover · 09 M06/M15",
    "screens": [
      {
        "title": "原订单与成交摘要",
        "kind": "历史",
        "action": "卖家打开原 Listing 或已终结的原收据。核对当次 buyer、币种、Asset 和 Manifest。",
        "effect": "把交割对象与原报价对应。",
        "button": "核对各方到账",
        "facts": {},
        "shot": null,
        "links": {}
      },
      {
        "title": "按实际 Coin 与托管读回",
        "kind": "收益",
        "action": "区分钱包直接到账与适用金库余额。交给 09 核对 Owned/托管，同 Manifest 逐项。",
        "effect": "待索引时按 ID 找回，不能再次付款或重新挂牌。",
        "button": "回历史",
        "facts": {},
        "shot": null,
        "links": {
          "回历史": "S11.01/1"
        }
      }
    ]
  },
  {
    "id": "M14.04",
    "title": "首次以 10.00 挂牌直接交给 09",
    "status": "H5 实测",
    "route": "#/so/soul/SOUL-DEMO-TINY",
    "wallet": "OC Owner → Market Buyer → OC Owner",
    "obj": "TINY Starfarer · SOUL-DEMO-TINY",
    "axes": [
      "原双方",
      "同一 Soul 换手",
      "Listed → Sold",
      "10.00 当前报价",
      "本体，按实况卸装",
      "MAKER-TINY V1",
      "首次挂牌后直接交接",
      "新持有人与收益读回"
    ],
    "goal": "首次挂牌就能交接，按现价完成买入。",
    "accept": "买家核价 10.00，成交同一 ID。卖家合计收到 9.55 demo USDC（9.05 净额加 0.50 版税）。实测为已有装备分支的直接成交。",
    "source": "H5 · 装备扩展分支实跑 / splitPrice",
    "screens": [
      {
        "title": "原挂牌 10.00",
        "kind": "Soul",
        "action": "把 SOUL-DEMO-TINY 交给 09，Market Buyer 在同一详情打开 Buy Soul。",
        "effect": "当前报价 10.00。无需先改价。",
        "button": "Review purchase",
        "facts": {
          "Current price": "10.00 demo USDC",
          "Asset ID": "SOUL-DEMO-TINY"
        },
        "shot": null,
        "links": {}
      },
      {
        "title": "09 · 签收同一 Soul",
        "kind": "钱包审核",
        "action": "确认同一报价，凭 Buy Soul 回执在买家 Owned 定位。",
        "effect": "买家余额 90.00，收到原 Soul、V1 和永久衣柜。",
        "button": "回卖家 Activity",
        "facts": {},
        "shot": null,
        "links": {}
      },
      {
        "title": "直售收益与留存",
        "kind": "收益",
        "action": "切 OC Owner 打开 Activity。若原来有付费 Pass、独立 Item 或保存回执，分别在钱包核对。",
        "effect": "可提合计 9.55 demo USDC。Pass 和独立 Item 走各自钱包视图。",
        "button": "查看留存分支",
        "facts": {
          "Seller proceeds": "9.05 demo USDC",
          "Soul creator royalty": "0.50 demo USDC",
          "Available": "9.55 demo USDC"
        },
        "shot": null,
        "links": {
          "查看留存分支": "M14.02/1"
        }
      }
    ]
  },
  {
    "id": "M14.05",
    "title": "付费 Pack 转售后，买家实际使用同一 V1 衣柜",
    "status": "H5 实测",
    "route": "#/so/soul/SOUL-DEMO-TINY",
    "wallet": "Market Buyer → OC Owner",
    "obj": "TINY Starfarer · SOUL-DEMO-TINY",
    "axes": [
      "当前 buyer，后切原 seller",
      "同一 Soul 换手，Pass 仍在原钱包",
      "持有期 0 → 1",
      "买 Soul 10.00，换装另扣 0.02",
      "空 Gear → 已装 V1 Phantom Scope B",
      "MAKER-TINY V1",
      "签收、入仓、实装",
      "刷新验证，回卖家钱包"
    ],
    "goal": "买家取得同一 Soul 后真正使用永久 V1 衣柜，再交回卖家对账。",
    "accept": "新旧账户的 Pack 权益隔离。买方刷新可读回已装 V1 样式与原封面，卖方旧直链受阻，收入与 Pass 回原钱包。",
    "source": "05c0cea · 2026-11-15 独立新账本",
    "screens": [
      {
        "title": "09 · Buy Soul",
        "kind": "报价",
        "action": "切 Market Buyer，打开卖家提供的同一 ID。点 Buy Soul，核对 10.00 后准备购买请求。",
        "effect": "报价对象为同一 Soul，装备与权益按所选路径核对。",
        "button": "Prepare purchase request",
        "facts": {
          "Buyer pays": "10.00 demo USDC",
          "Seller proceeds": "9.05 demo USDC"
        },
        "shot": null,
        "links": {}
      },
      {
        "title": "签收并打开衣柜",
        "kind": "钱包审核",
        "action": "确认原买单，经 My Souls → Owned → Manage → Open Wardrobe。",
        "effect": "持有期 1，Gear 为空。选择 PACK-ARCHIVE 显示 Access required。",
        "button": "打开 Gear slot",
        "facts": {
          "Pack": "Access required",
          "当前 owner": "Market Buyer"
        },
        "shot": "evidence/2026-11-15/h22-buyer-pack-required-1440.png",
        "links": {}
      },
      {
        "title": "装备 V1 的 Phantom Scope B",
        "kind": "Soul",
        "action": "点 Gear slot → Phantom Scope B → Equip selected，刷新后再打开 Gear。",
        "effect": "读到 Current · Phantom Scope B，买家余额 89.98；原图和 Maker V1 绑定可读。",
        "button": "切回 OC Owner 查收益",
        "facts": {
          "装备费用": "0.02 demo USDC",
          "Source": "MAKER-TINY · V1"
        },
        "shot": "evidence/2026-11-15/h23-buyer-uses-v1-1440.png",
        "links": {}
      },
      {
        "title": "原卖家 Activity",
        "kind": "收益",
        "action": "切 OC Owner，打开 Pack access 与 Activity。旧挂牌管理提示切当前持有人。",
        "effect": "卖家可提 9.55；Pass 仍是 PASS-00102。",
        "button": "对照提现交互（另一个 11.46 账本）",
        "facts": {
          "Sale proceeds": "9.05 demo USDC",
          "Soul creator royalty": "0.50 demo USDC"
        },
        "shot": "evidence/2026-11-15/h24-seller-earnings-1440.png",
        "links": {
          "对照提现交互（另一个 11.46 账本）": "M13.01/1"
        }
      }
    ]
  },
  {
    "id": "S11.01",
    "title": "前持有人查看合法历史",
    "status": "H5 实测",
    "route": "#/requests",
    "wallet": "OC Owner",
    "obj": "TINY Starfarer · SOUL-DEMO-TINY",
    "axes": [
      "前 owner",
      "Soul 已属于 Market Buyer",
      "Sold · ownership epoch +1",
      "原钱包可查自身请求",
      "当前衣柜管理失效",
      "H5 同一 Soul / 原账本",
      "历史只读",
      "旧权限受阻"
    ],
    "goal": "用原卖家钱包继续对账，并看清当前资产的权限。",
    "accept": "前持有人从原回执只能看合法历史与当前公开信息。Sell/Manage listing/旧衣柜写入权限由当前 owner 判定。",
    "source": "H5 · RequestPage / Wardrobe / ownership epoch",
    "screens": [
      {
        "title": "Activity 与原回执",
        "kind": "历史",
        "action": "切 OC Owner，在 Activity 点自己的挂牌、撤单或私有搭配请求。",
        "effect": "自己的历史和收益仍可读。",
        "button": "打开已售 Soul",
        "facts": {},
        "shot": null,
        "links": {
          "查看留存 Item 与 Pass": "M14.02/1"
        }
      },
      {
        "title": "已售 Soul · 前持有人",
        "kind": "限制",
        "action": "从 View asset 打开同一 Soul，核对当前 owner。旧管理直链只能回公开详情或提示切正确钱包。",
        "effect": "原钱包不具备当前写入、改价、撤单或读新私有内容的权利。",
        "button": "回原历史",
        "facts": {},
        "shot": null,
        "links": {
          "回原历史": "M14.01/3"
        }
      }
    ]
  },
  {
    "id": "S11.02",
    "title": "原 Control、已撤授权及换代边界",
    "status": "拆包候选 · 设计补图",
    "route": "已售对象 → 原授权或原 Control 回执",
    "wallet": "前控制者／旧受邀者／旧付费访问者",
    "obj": "原授权 scope、对象代际与历史请求",
    "axes": [
      "前控制者或旧被授权钱包",
      "权限来源已变更",
      "handover / revoked / expired",
      "旧 scope、代际或 Cap 待重验",
      "历史效果与新访问分开",
      "拆包应用与 Vault / v8 各谱系",
      "新签名或新读取受限",
      "原收据可按权限找回"
    ],
    "goal": "把已发生的历史与新授权读写分开。",
    "accept": "候选移交核实际应用/Vault 代际与源。拒发不再有效的旧授权，历史合法已得本机内容不可假定可追回。旧付费消费按具体合约/有效期查证。",
    "source": "C2/C7 handover · E12/E17 · 15/16",
    "screens": [
      {
        "title": "原授权与回执",
        "kind": "历史",
        "action": "在原钱包定位旧授权的目标、scope、当时代际、期限与来源。",
        "effect": "已完成效果保留按权限可查询的回执。",
        "button": "核对当前访问",
        "facts": {},
        "shot": null,
        "links": {}
      },
      {
        "title": "旧权限失效或需核验",
        "kind": "限制",
        "action": "换手或撤销后尝试新操作，显示确切失效的权限。其他 scope 单独判断。",
        "effect": "只有当前合法权利才能重新读取、解密、追加或提款。未验证的生产退款或延续政策待决。",
        "button": "回原回执",
        "facts": {},
        "shot": null,
        "links": {
          "回原回执": "S11.01/1"
        }
      }
    ]
  },
  {
    "id": "S11.03",
    "title": "换手后旧 Grant 和已付费访问的历史读回",
    "status": "H5 实测",
    "route": "#/so/soul/SOUL-DEMO-TINY/access",
    "wallet": "OC Owner → NFT Holder → Market Buyer → NFT Holder",
    "obj": "TINY Starfarer · SOUL-DEMO-TINY",
    "axes": [
      "旧 owner、被授权/付费 wallet、当前 buyer",
      "同 Soul 换手，交易回执有各自准备钱包",
      "持有期 0 → 1",
      "赠予 Character Grant＋2.00 Memory 访问",
      "旧读取失效，内容原件仍在",
      "05c0cea H5 当期权限",
      "本体成交清理旧 grants 和报价",
      "旧付款回执可查，禁止旧读写"
    ],
    "goal": "确认交易后旧持有人与旧读者没有沿用旧代际权限，同时原付费回执仍能找回。",
    "accept": "NFT Holder 原可下载 Character、可读 Memory。成交后刷新两个 scope 均受限，旧 Memory 价格消失，原成功回执可打开。Market Buyer 仍能读取原 Memory；旧卖家不能配置新授权。真实退款与续期另按冻结合约核对。",
    "source": "05c0cea · 2026-11-15 独立新账本",
    "screens": [
      {
        "title": "卖家配置独立的读权限与报价",
        "kind": "Soul",
        "action": "用 OC Owner 在 Access 给 NFT Holder 授权 Soul Character，并设 Memory 2.00、24 小时。",
        "effect": "Grant 与付费选项各有请求。这两种都不授予持有或追加权。",
        "button": "切 NFT Holder",
        "facts": {},
        "shot": null,
        "links": {}
      },
      {
        "title": "旧读者实际读取",
        "kind": "历史",
        "action": "切 NFT Holder，在 Character 核对 Download soul.md；到 Memory 点 Buy reading access → Prepare access request → Approve and continue。",
        "effect": "原 REQ-00104 成功后可读取 Founding memory，余额 98.00。",
        "button": "卖家挂牌并交给 09",
        "facts": {
          "Scope": "Soul Character（Grant） / Memory（已购）"
        },
        "shot": "evidence/2026-11-15/h25-content-access-before-sale-1440.png",
        "links": {}
      },
      {
        "title": "成交后旧读者刷新",
        "kind": "限制",
        "action": "卖家回 Owned → Sell，Market Buyer 按 10.00 购买同一 Soul。新持有人读回原 Founding memory。切 NFT Holder 刷新并分别打开 Character、Memory。",
        "effect": "旧钱包两处都受限，原购买价按钮消失。原卖家不再能 Authorize 或 Save pricing。",
        "button": "查原购买请求",
        "facts": {
          "持有期": "0 → 1",
          "当前 owner": "Market Buyer"
        },
        "shot": "evidence/2026-11-15/h26-content-access-after-sale-1440.png",
        "links": {}
      },
      {
        "title": "旧已付款回执仍可读",
        "kind": "回执",
        "action": "NFT Holder 通过 Activity / 原请求打开 REQ-00104。切到 OC Owner 后打开同一买家请求，会提示使用原准备钱包。",
        "effect": "购买回执仍为成功，旧读者余额仍 98.00。原访问费与新 Soul 成交分别入账。",
        "button": "回卖家与买家交割",
        "facts": {},
        "shot": null,
        "links": {
          "回卖家与买家交割": "M14.01/2",
          "核对候选旧授权规则": "S11.02/1"
        }
      }
    ]
  }
];
journeys.unshift({
  "id": "M14.06",
  "title": "付费 Pack、取回一件与双钱包交割",
  "status": "2026-11-17 · 角色分支首轮",
  "route": "#/so/mine/souls",
  "wallet": "OC Owner",
  "obj": "TINY Starfarer · SOUL-DEMO-TINY",
  "axes": [],
  "goal": "用两个钱包交接同一个 Soul，核对当前穿戴、衣柜库存、付费 Pack 和原钱包保留项。",
  "accept": "挂牌、撤单与成交都保留当前穿戴。卖家与买家看到同一份交付清单，成交后买家使用原 Pack，卖家回读取回的装备与历史回执。",
  "source": "角色 18 · 双钱包 H5 复跑",
  "screens": [
    {
      "title": "为已有 Soul 购买付费 Pack",
      "kind": "Pack 购买",
      "action": "在 Pack 页选择 SOUL-DEMO-TINY，确认后打开该 Soul 的衣柜。",
      "effect": "凭证绑定 SOUL-DEMO-TINY。Gear 可以选择已购 Pack 的样式。",
      "button": "Open Wardrobe",
      "facts": {
        "Paid Pack": "PACK-ARCHIVE · PASS-00102",
        "Bound Soul": "SOUL-DEMO-TINY"
      },
      "shot": "evidence/2026-11-17/01-paid-pack-receipt.png",
      "links": {
        "Open Wardrobe": "M14.06/2"
      }
    },
    {
      "title": "取回要留的装备",
      "kind": "衣柜",
      "action": "把三件装备转入衣柜。穿戴 ITEM-BODY-B，收纳 ITEM-GEAR-C 和 ITEM-00109。首次挂牌后撤单，从衣柜取回 ITEM-00109。",
      "effect": "ITEM-00109 回到卖家钱包。Body 与当前 Pack Gear 保留。衣柜中收纳的 ITEM-GEAR-C 随 Soul 交付。",
      "button": "My Souls → Owned",
      "facts": {
        "Equipped": "ITEM-BODY-B",
        "Stored": "ITEM-GEAR-C",
        "Wallet": "ITEM-00109"
      },
      "shot": "evidence/2026-11-17/06-seller-retained-component.png",
      "links": {
        "My Souls → Owned": "M14.06/3"
      }
    },
    {
      "title": "确认最终挂牌",
      "kind": "挂牌表单",
      "action": "在同一行点 Sell，以 14.00 demo USDC 挂牌。核对回执中的交付清单。",
      "effect": "永久衣柜、PASS-00102、ITEM-BODY-B 和 ITEM-GEAR-C 进入报价。当前 Body 和 Gear 保持穿戴。",
      "button": "交给买家核对",
      "facts": {
        "Listing price": "14.00 demo USDC",
        "Wardrobe": "Permanent",
        "Paid Pack": "PACK-ARCHIVE · PASS-00102",
        "Equipment": "ITEM-BODY-B · Equipped / ITEM-GEAR-C · Stored"
      },
      "shot": "evidence/2026-11-17/02-seller-listing.png",
      "links": {
        "交给买家核对": "M14.06/4"
      }
    },
    {
      "title": "买家核对同一份清单",
      "kind": "购买审核",
      "action": "切换 Market Buyer，打开这个 Soul 的市场页并核对，再准备钱包请求。",
      "effect": "卖家挂牌清单与买家报价和钱包审核的清单一致。",
      "button": "确认购买",
      "facts": {
        "Buyer pays": "14.00 demo USDC",
        "Paid Pack": "PACK-ARCHIVE · PASS-00102",
        "Equipment": "ITEM-BODY-B · Equipped / ITEM-GEAR-C · Stored"
      },
      "shot": "evidence/2026-11-17/03-buyer-quote.png",
      "links": {
        "确认购买": "M14.06/5"
      },
      "wallet": "Market Buyer"
    },
    {
      "title": "买家从 Owned 接手",
      "kind": "衣柜",
      "action": "在买家 Owned 的资产行点 Manage，再点 Open Wardrobe。刷新后查看 Body 和 Gear。",
      "effect": "同一 Soul、已穿戴的 Body、收纳的 Gear 和可用付费 Pack 一起到账。",
      "button": "回卖家 Activity",
      "facts": {
        "Soul ID": "SOUL-DEMO-TINY",
        "Paid Pack": "PACK-ARCHIVE · PASS-00102",
        "Current Body": "ITEM-BODY-B"
      },
      "shot": "evidence/2026-11-17/05-buyer-wearing.png",
      "links": {
        "回卖家 Activity": "M14.06/6"
      },
      "wallet": "Market Buyer"
    },
    {
      "title": "卖家回查收益与保留项",
      "kind": "成交结算",
      "action": "回到 OC Owner，从 Components 查取回的装备，从 Activity 提取收益。",
      "effect": "到账 13.37 demo USDC。原 Pack 购买和挂牌回执可查，Soul 的衣柜管理改由买家持有。",
      "button": "重走此路径",
      "facts": {
        "Retained Item": "ITEM-00109",
        "Withdrawn": "13.37 demo USDC",
        "Withdraw receipt": "REQ-00121"
      },
      "shot": "evidence/2026-11-17/07-seller-withdrawal.png",
      "links": {
        "重走此路径": "M14.06/1"
      }
    }
  ]
});
