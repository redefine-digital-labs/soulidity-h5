const root = document.querySelector("#screen");
const dialog = document.querySelector("#review");
const files = "../../../dist/assets/";
const layer = (name) => files + "layers/" + name + ".png";
const signal = files + "wardrobe-demo/signal-amber.png";
const actors = ["OC Owner", "Item Artist", "Market Buyer"];
const starter = "MAKER-TINY/V1";
const storeKey = "soulidity-slot-workshop-2";
const esc = (s) =>
  String(s ?? "").replace(
    /[&<>"']/g,
    (x) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        x
      ],
  );
function spec(id, name, track, art, order, extra = {}) {
  return {
    id,
    name,
    track,
    art,
    order,
    pub: true,
    owner: "OC Owner",
    width: 800,
    height: 800,
    ...extra,
  };
}
function soul(id, name, owner, source, slots, opts = {}) {
  return {
    id,
    name,
    owner,
    source,
    slots,
    enabled: slots.length > 0,
    styles: {},
    wear: {},
    passes: [],
    ...opts,
  };
}
function fresh() {
  const g = starter + "/gear",
    b = starter + "/body";
  return {
    wallet: actors[0],
    seq: 100,
    specs: [
      spec(g, "头饰 · Gear", "gear", layer("gear-b"), 6),
      spec(b, "服装 · Body", "body", layer("body-b"), 1),
      spec(
        starter + "/PACK-SIGNAL/back",
        "背部信号 · Back",
        "back",
        signal,
        0.5,
        { pack: "PACK-SIGNAL" },
      ),
    ],
    makers: [
      {
        id: starter,
        name: "TINY man · V1",
        slots: [g, b],
        base: "",
        layered: true,
      },
    ],
    souls: [
      soul("SOUL-TINY", "TINY Starfarer", actors[0], starter, [g, b]),
      soul("SOUL-BUYER", "TINY Scout", actors[2], starter, [g, b]),
      soul(
        "SOUL-ARCHIVE",
        "Archive Courier · 历史穿戴",
        actors[0],
        starter,
        [g, b],
        { wear: { [g]: "ITEM-LEGACY" } },
      ),
    ],
    products: [
      {
        id: "PRODUCT-SCOPE",
        name: "Phantom Scope B",
        spec: g,
        art: layer("gear-b"),
        owner: actors[1],
      },
      {
        id: "PRODUCT-LEGACY",
        name: "Archive Visor · 历史撤销",
        spec: g,
        art: layer("gear-a"),
        owner: actors[1],
        revoked: true,
      },
    ],
    items: [
      {
        id: "ITEM-SCOPE",
        product: "PRODUCT-SCOPE",
        owner: actors[1],
        price: 3,
        location: "",
      },
      {
        id: "ITEM-LEGACY",
        product: "PRODUCT-LEGACY",
        owner: actors[0],
        price: 0,
        location: "SOUL-ARCHIVE",
      },
    ],
  };
}
let db;
try {
  db = JSON.parse(localStorage.getItem(storeKey)) || fresh();
} catch {
  db = fresh();
}
let currentSpec = db.specs[0].id,
  currentSoul = "",
  currentMaker = starter,
  currentItem = "",
  currentProduct = "";
let view = "合成",
  notice = "",
  confirmAction,
  packId = "PACK-ARCHIVE",
  uploadSerial = 0;
let ocWidth = 800,
  ocHeight = 800;
let adoptedId = starter + "/gear";
let uploadArt = "",
  layerArt = "",
  ocName = "",
  ocMode = "flat",
  newSlotArt = "",
  newSlotName = "头饰",
  adopt = "own";
let draft = { name: "", art: "", spec: "" };
let filter = "market",
  previewSoul = "",
  previewItem = "",
  setupPreview = false;
const getSpec = (id) => db.specs.find((x) => x.id === id);
const getSoul = (id) => db.souls.find((x) => x.id === id);
const product = (id) => db.products.find((x) => x.id === id);
const item = (id) => db.items.find((x) => x.id === id);
const mine = () => db.souls.filter((s) => s.owner === db.wallet);
const num = (prefix) => prefix + "-" + ++db.seq;
const options = (rows, sel) =>
  rows
    .map(
      ([v, l]) =>
        `<option value="${esc(v)}" ${v === sel ? "selected" : ""}>${esc(l)}</option>`,
    )
    .join("");
const select = (key, label, rows, sel) =>
  `<label class="field"><span>${label}</span><select data-set="${key}">${options(rows, sel)}</select></label>`;
const input = (key, label, value) =>
  `<label class="field"><span>${label}</span><input maxlength="64" data-text="${key}" value="${esc(value)}"></label>`;
const upload = (key, label) =>
  `<label class="field"><span>${label}</span><input type="file" accept="image/png" data-file="${key}"></label>`;
const btn = (action, label, key = "", primary = false, disabled = false) =>
  `<button data-do="${action}" data-id="${esc(key)}" class="${primary ? "primary" : ""}" ${disabled ? "disabled" : ""}>${esc(label)}</button>`;
const go = (page, label) =>
  `<a class="button" href="#${page}">${esc(label)}</a>`;
const panel = (title, body) =>
  `<section class="surface"><h2>${esc(title)}</h2>${body}</section>`;
const row = (...els) => `<div class="row">${els.join("")}</div>`;
const hint = (s) => `<p class="note">${esc(s)}</p>`;
const meta = (rows) =>
  `<dl class="spec-values">${rows.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("")}</dl>`;
const heading = (title, desc) =>
  `<header class="heading"><h1>${esc(title)}</h1><p class="muted">${esc(desc)}</p></header>`;
const grid = (a, b) => `<div class="spec-layout">${a}${b}</div>`;
const list = (els) =>
  els.map((s) => `<article class="listing">${s}</article>`).join("");
const fileArt = (url) =>
  /^data:image\/png;base64,|^\.\.\/\.\.\/\.\.\/dist\/assets\//.test(url || "");
const stage = (images, frame = {}) =>
  `<div class="stage" style="aspect-ratio:${Number(frame.width) || 800}/${Number(frame.height) || 800}" aria-label="装备图层预览">${images
    .filter(fileArt)
    .map((url) => `<img alt="" src="${esc(url)}">`)
    .join("")}</div>`;
const baseLayers = () => [
  [0, layer("base-background")],
  [1, layer("body-a")],
  [2, layer("base-face")],
  [3, layer("base-mouth")],
  [4, layer("base-eye")],
  [5, layer("base-hair")],
  [6, layer("gear-a")],
];
function compose(s, override, art) {
  const images = s?.base ? [[0, s.base]] : baseLayers();
  function put(sp, url) {
    const order = sp.order;
    const at = images.findIndex(
      ([n, , id]) => id === sp.id || (!s?.base && !id && n === order),
    );
    if (at >= 0) images.splice(at, 1);
    if (url) images.push([order, url, sp.id]);
  }
  if (s?.initial)
    for (const [key, url] of Object.entries(s.initial)) put(getSpec(key), url);
  for (const key of s?.slots || []) {
    const sp = getSpec(key);
    const worn = item(s.wear?.[key]);
    const selected = worn ? product(worn.product).art : s.styles?.[key];
    if (selected) put(sp, selected);
  }
  if (override) put(override, art);
  return stage(
    images.sort((a, b) => a[0] - b[0]).map((x) => x[1]),
    s || {},
  );
}
function equivalent(s, id) {
  return !!s?.slots.includes(id);
}
function canRead(sp) {
  return sp.pub || mine().some((s) => s.slots.includes(sp.id));
}
function save() {
  try {
    localStorage.setItem(storeKey, JSON.stringify(db));
  } catch {
    notice = "浏览器存储空间不足，本次更改仅保存在当前页面。";
  }
}
function route() {
  const key = location.hash.slice(1).split("?")[0];
  return (
    {
      settings: "maker",
      included: "maker",
      creator: "studio",
      external: "studio",
      sale: "market",
    }[key] ||
    key ||
    "slots"
  );
}
function nav(key) {
  if (route() !== key) {
    history.pushState(null, "", "#" + key);
    uploadSerial++;
    window.scrollTo(0, 0);
  }
  render();
}
function confirm(title, text, label, run) {
  confirmAction = run;
  dialog.innerHTML = `<h2 id="review-title">${esc(title)}</h2><p>${esc(text)}</p>${row(btn("cancel", "返回"), btn("accept", label, "", true))}`;
  dialog.showModal();
}
function slots() {
  const requested = new URLSearchParams(location.hash.split("?")[1] || "").get(
    "spec",
  );
  if (requested && (!getSpec(requested) || !canRead(getSpec(requested)))) {
    return (
      heading("槽位规格不可用", "这个演示账本或当前钱包无法读取该规格。") +
      go("slots", "查看可用槽位")
    );
  }
  const visible = db.specs.filter(canRead);
  let sp = getSpec(currentSpec);
  if (!sp || !canRead(sp)) {
    sp = visible[0];
    currentSpec = sp.id;
  }
  const custom = sp.id.startsWith("SPEC-");
  const source = custom
    ? mine().find((s) => s.slots.includes(sp.id)) ||
      db.makers.find((m) => m.slots.includes(sp.id)) ||
      (sp.preview
        ? { base: sp.preview, width: sp.width, height: sp.height }
        : null)
    : null;
  const model =
    custom && !source
      ? stage(view === "空槽" ? [] : [sp.art], sp)
      : compose(source, sp, view === "空槽" ? null : sp.art);
  const design = `${select(
    "spec",
    "查看槽位",
    visible.map((x) => [x.id, x.name + " · " + x.id]),
    sp.id,
  )}
  ${meta([
    ["适配标识", sp.id],
    ["素材", `${sp.width} × ${sp.height} px · 完整 PNG 画布`],
    ["图层", `${sp.track} · 绘制顺序 ${sp.order}`],
    ["对齐与容量", "原画布左上角对齐 · 原尺寸 · 1 件"],
    ["规格可见性", sp.pub ? "公开 · 任何作者均可制作" : "仅持有人可见"],
  ])}
  <div class="row"><a class="button" download="slot-reference.png" href="${esc(sp.art)}">下载对齐参考 PNG</a>${sp.pub ? '<a class="button" href="#slots?spec=' + encodeURIComponent(sp.id) + '">此槽固定链接</a>' : ""}${btn("design", "为这个槽制作 Item", sp.id, true)}</div>`;
  return (
    heading("装备槽", "选一个槽，看它的位置、对齐参考和实际穿戴效果。") +
    grid(
      panel(
        sp.name,
        (view === "单层" ? stage([sp.art], sp) : model) +
          row(
            ...["合成", "单层", "空槽"].map((k) =>
              btn("view", k, k, view === k),
            ),
          ),
      ),
      panel("制作规格", design),
    )
  );
}
function souls() {
  return (
    heading("My Souls", "上传自己的 OC，或从已发布的 Maker mint 一个角色。") +
    grid(
      panel(
        "我的角色",
        row(go("upload", "上传 OC"), go("maker", "从 Maker mint")) +
          list(
            mine().map(
              (s) =>
                `<strong>${esc(s.name)}</strong><small>${esc(s.id)} · ${esc(s.source || "自传 OC")} · ${s.enabled ? s.slots.length + " 个装备槽" : "可开启衣柜"}</small>${row(btn("manage", "Manage", s.id), btn(s.listed ? "delistSoul" : "sellSoul", s.listed ? "撤销挂牌" : "Sell", s.id))}`,
            ),
          ),
      ),
      panel(
        "市场中的 Soul",
        list(
          db.souls
            .filter((s) => s.listed && s.owner !== db.wallet)
            .map(
              (s) =>
                `<strong>${esc(s.name)}</strong>${btn("buySoul", "查看交付并接手", s.id)}`,
            ),
        ) || hint("当前没有其他钱包挂牌的 Soul。"),
      ),
    )
  );
}
function uploadPage() {
  return (
    heading("上传自己的 OC", "先创建角色，再决定是否开启衣柜。") +
    grid(
      panel(
        "角色素材",
        input("ocName", "角色名称", ocName) +
          select(
            "ocMode",
            "素材形式",
            [
              ["flat", "整张立绘"],
              ["layers", "底图和可替换图层"],
            ],
            ocMode,
          ) +
          upload("base", "上传底图 PNG") +
          (ocMode === "layers"
            ? upload("layer", "上传同画布的头饰层 PNG")
            : "") +
          row(
            btn("ocSample", "使用现有示例素材"),
            btn(
              "createOC",
              "创建 Soul",
              "",
              true,
              !uploadArt || (ocMode === "layers" && !layerArt),
            ),
          ),
      ),
      panel(
        "角色预览",
        uploadArt
          ? stage([uploadArt, ocMode === "layers" ? layerArt : ""], {
              width: ocWidth,
              height: ocHeight,
            })
          : hint(
              "选择 PNG 或示例后查看预览。TINY 示例为 800 × 800，上传的 OC 使用自己的画布。",
            ),
      ),
    )
  );
}
function maker() {
  const m = db.makers.find((x) => x.id === currentMaker) || db.makers[0];
  return (
    heading(
      "Maker",
      "从发布版本 mint 的 Soul 自动继承该版本的槽位、默认款和画布。",
    ) +
    grid(
      panel(
        m.name,
        compose(m) +
          select(
            "maker",
            "已发布版本",
            db.makers.map((x) => [x.id, x.name]),
            m.id,
          ),
      ),
      panel(
        "发布版本",
        meta([
          ["Maker 版本", m.id],
          ["随版本继承", m.slots.map((k) => getSpec(k).name).join("、")],
          ["接收钱包", db.wallet],
        ]) +
          row(
            btn("mint", "Mint Soul", m.id, true),
            btn("openSpec", "查看槽位规格", m.slots[0]),
            m.id === starter &&
              db.wallet === actors[0] &&
              !db.makers.some((x) => x.id === "MAKER-TINY/V2")
              ? btn("newRelease", "配置下一版本", m.id)
              : "",
          ),
      ),
    )
  );
}
function wardrobe() {
  const s = getSoul(currentSoul);
  if (!s || s.owner !== db.wallet) return souls();
  const contents = db.items.filter((i) => i.location === s.id);
  const frozen = s.listed;
  const pick = item(previewItem),
    fitting =
      pick &&
      pick.owner === db.wallet &&
      equivalent(s, product(pick.product).spec);
  const look = fitting
    ? compose(s, getSpec(product(pick.product).spec), product(pick.product).art)
    : compose(s);
  const profile = panel(
    s.name,
    look +
      meta([
        ["Soul ID", s.id],
        ["来源", s.source || "自传 OC"],
        ["衣柜", s.enabled ? "已永久开启" : "可选开启"],
        ["已购 Pack", s.passes.join("、") || "无"],
      ]),
  );
  if (frozen)
    return (
      heading("Manage", "此 Soul 已挂牌。") +
      grid(
        profile,
        panel(
          "交付范围",
          hint(delivery(s)) + btn("delistSoul", "撤销挂牌", s.id),
        ),
      )
    );
  if (!s.enabled || setupPreview) {
    const standards = db.specs.filter((sp) => sp.pub && !sp.pack);
    const inherited = getSpec(adoptedId) || standards[0];
    const compatibleSize =
      (s.width || 800) === inherited.width &&
      (s.height || 800) === inherited.height;
    const fits = (s.width || 800) === 800 && (s.height || 800) === 800;
    const test =
      adopt === "public"
        ? compatibleSize
          ? inherited.art
          : ""
        : newSlotArt || s.layer || (fits ? signal : "");
    return (
      heading("设置装备槽", "可自建一个槽，或先试装再采用公开规格。") +
      grid(
        panel("对齐预览", stage([s.base, test], s)),
        panel(
          "槽位设置",
          select(
            "adopt",
            "规格来源",
            [
              ["own", "自建私人槽"],
              ["public", "采用公开槽位规格"],
            ],
            adopt,
          ) +
            (adopt === "own"
              ? input("slotName", "槽名称", newSlotName) +
                upload(
                  "reference",
                  fits
                    ? "对齐参考 PNG · 可用示例"
                    : "上传与底图等大的对齐参考 PNG",
                )
              : select(
                  "standard",
                  "公开规格",
                  standards.map((sp) => [sp.id, sp.name + " · " + sp.id]),
                  inherited.id,
                ) +
                hint(
                  compatibleSize
                    ? inherited.id + " · 与该规格装备共用，预览确认对齐后采用。"
                    : "该规格需要 " +
                        inherited.width +
                        " × " +
                        inherited.height +
                        " 画布，请选择匹配规格。",
                )) +
            row(
              btn(
                "enable",
                s.enabled ? "确认新增槽位" : "确认并开启衣柜",
                s.id,
                true,
                !test || (adopt === "public" && s.slots.includes(adoptedId)),
              ),
              go("souls", "稍后设置"),
            ),
        ),
      )
    );
  }
  const available = db.items.filter(
    (i) =>
      i.owner === db.wallet &&
      !i.price &&
      !i.location &&
      !product(i.product).revoked &&
      equivalent(s, product(i.product).spec),
  );
  const gearRows = s.slots.map((id) => {
    const sp = getSpec(id);
    return `<strong>${esc(sp.name)}</strong><small>${esc(s.wear[id] || (s.styles[id] ? "Pack 款式" : "自带款式／空槽"))} · ${esc(id)}</small>${row(btn("openSpec", "槽位规格", id), !sp.pub ? btn("share", "公开此槽规格", id) : "", s.wear[id] ? btn("remove", "卸下到收纳", id) : "", s.styles[id] && !s.wear[id] ? btn("default", "恢复原款", id) : "")}`;
  });
  const itemRows = contents.map(
    (i) =>
      `<strong>${esc(i.id)} · ${esc(product(i.product).name)}</strong>${Object.values(s.wear).includes(i.id) ? "穿戴中" : row(btn("equip", product(i.product).revoked ? "历史撤销 · 无法再装" : "穿戴", i.id, false, product(i.product).revoked), btn("return", "取回钱包", i.id))}`,
  );
  return (
    heading(
      "Soul 衣柜",
      fitting
        ? "正在试穿，确认后才改变归属。"
        : "从同一 Soul 管理穿戴、收纳和 Pack。",
    ) +
    grid(
      profile,
      panel(
        "装备槽",
        list(gearRows) +
          row(
            !s.source ? btn("addSlot", "添加装备槽", s.id) : "",
            go("pack", "适配的 Pack"),
            go("market", "浏览装备"),
            !s.source && !db.makers.some((m) => m.origin === s.id)
              ? btn("publishMaker", "发布为可 mint 的 Maker", s.id)
              : "",
          ),
      ),
    ) +
    panel(
      "钱包与衣柜",
      list([
        ...available.map(
          (i) =>
            `<strong>${esc(i.id)} · ${esc(product(i.product).name)}</strong>${row(btn("try", "试穿", i.id), btn("store", "存入衣柜", i.id), btn("equip", "转入并穿戴", i.id))}`,
        ),
        ...itemRows,
      ]) || hint("匹配的独立 Item 会出现在这里。"),
    )
  );
}
function studio() {
  const sp = getSpec(currentSpec);
  if (!sp || !canRead(sp)) return slots();
  if (draft.spec !== sp.id) draft = { spec: sp.id, name: "", art: "" };
  const custom = sp.id.startsWith("SPEC-"),
    model =
      mine().find((s) => s.slots.includes(sp.id)) ||
      db.makers.find((m) => m.slots.includes(sp.id)) ||
      (sp.preview
        ? { base: sp.preview, width: sp.width, height: sp.height }
        : null);
  const prod = product(currentProduct);
  const issue =
    prod && prod.owner === db.wallet
      ? panel(
          "已发布的商品",
          meta([
            ["Product", prod.id],
            ["名称", prod.name],
            [
              "已发行实例",
              db.items.filter((i) => i.product === prod.id).length,
            ],
          ]) +
            select(
              "recipient",
              "收件钱包",
              actors.map((a) => [a, a]),
              recipient,
            ) +
            btn(
              "issue",
              prod.revoked ? "历史撤销 · 已停止发行" : "发行一件 Item",
              prod.id,
              true,
              prod.revoked,
            ),
        )
      : "";
  return (
    heading("Item Studio", "Maker 作者和独立作者使用同一份槽位规格。") +
    grid(
      panel(
        custom && !model ? "槽位参考图层" : "上身预览",
        custom && !model
          ? stage([draft.art || sp.art], sp)
          : compose(model, sp, draft.art || sp.art),
      ),
      panel(
        "制作装备",
        hint(sp.name + " · " + sp.id) +
          input("productName", "装备名称", draft.name) +
          upload("art", "上传对齐 PNG") +
          row(btn("sample", "使用示例图层"), go("slots", "更换槽位")) +
          btn("publish", "发布 Product", "", true, !draft.art),
      ),
    ) +
    issue +
    panel(
      "我的商品",
      list(
        db.products
          .filter((p) => p.owner === db.wallet)
          .map((p) => row(btn("openProduct", p.name, p.id), esc(p.id))),
      ) || hint("已发布的定义将列在这里。"),
    )
  );
}
let recipient = db.wallet,
  price = "3";
function market() {
  const pool = db.items.filter((i) =>
    filter === "market" ? i.price : i.owner === db.wallet,
  );
  if (!pool.some((i) => i.id === currentItem)) currentItem = pool[0]?.id || "";
  const i = item(currentItem),
    p = i && product(i.product),
    sp = p && getSpec(p.spec);
  const selection = pool.length
    ? select(
        "marketItem",
        "装备实例",
        pool.map((it) => [it.id, product(it.product).name + " · " + it.id]),
        currentItem,
      )
    : hint("此列表当前为空。");
  let details = "";
  if (i) {
    const compatibles = mine().filter(
      (s) => !p.revoked && equivalent(s, p.spec) && !s.listed,
    );
    let t = compatibles.find((s) => s.id === previewSoul) || compatibles[0];
    details = grid(
      panel(p.name, t ? compose(t, sp, p.art) : stage([p.art], sp)),
      panel(
        "实例与交付",
        meta([
          ["实例", i.id],
          ["规格", sp.id],
          ["持有人", i.owner],
          ["位置", i.location || "钱包"],
          ["挂牌", i.price ? i.price + " demo USDC" : "未挂牌"],
        ]) +
          (t
            ? select(
                "previewSoul",
                "试穿到我的 Soul",
                compatibles.map((s) => [s.id, s.name]),
                t.id,
              )
            : hint(
                p.revoked
                  ? "该旧商品已撤销。实例可以交易，无法重新穿戴。"
                  : "当前钱包没有可试穿的匹配 Soul。独立 Item 可先买入钱包。",
              )) +
          (i.owner === db.wallet
            ? i.location
              ? btn("manage", "打开所属衣柜", i.location)
              : i.price
                ? btn("unlist", "撤销挂牌", i.id)
                : row(
                    input("price", "挂牌价 · demo USDC", price),
                    btn("list", "挂牌", i.id, true),
                    t ? btn("tryFromMarket", "到衣柜试穿", t.id) : "",
                  )
            : btn("buy", "购买到钱包", i.id, true, !i.price)),
      ),
    );
  }
  return (
    heading("Components", "在商品页核对可试穿的 Soul、实例和交付钱包。") +
    panel(
      "装备",
      row(
        btn("filter", "市场", "market", filter === "market"),
        btn("filter", "我的库存", "mine", filter === "mine"),
      ) + selection,
    ) +
    details
  );
}
const packs = [
  {
    id: "PACK-ARCHIVE",
    name: "Archive 头饰 Pack",
    desc: "为已有 Gear 增加面罩款式",
    key: starter + "/gear",
    art: layer("gear-c"),
    price: 4,
  },
  {
    id: "PACK-SIGNAL",
    name: "Signal 背饰 Pack",
    desc: "新增 Back 槽和信号背饰",
    key: starter + "/PACK-SIGNAL/back",
    art: signal,
    price: 5,
  },
];
function pack() {
  const p = packs.find((x) => x.id === packId);
  const own = mine(),
    s = own.find((x) => x.id === currentSoul) || own[0],
    held = s?.passes.includes(p.id);
  const eligible = s?.source === starter && !s.listed;
  return (
    heading("Pack", "为选定的 Soul 购买款式或额外的槽位。") +
    grid(
      panel(
        p.name,
        compose(null, getSpec(p.key), p.art) +
          select(
            "pack",
            "Pack 内容",
            packs.map((x) => [x.id, x.name]),
            p.id,
          ),
      ),
      panel(
        "交付到 Soul",
        meta([
          ["发布版本", starter],
          ["交付内容", p.desc],
          ["价格", p.price + " demo USDC"],
        ]) +
          (s
            ? select(
                "packSoul",
                "选择当前钱包的 Soul",
                own.map((s) => [s.id, s.name + " · " + s.id]),
                s.id,
              )
            : hint("先取得一只兼容的 Soul。")) +
          (s && !eligible
            ? hint(
                s.listed
                  ? "先撤销 Soul 挂牌。"
                  : "这只 Soul 的来源版本与 Pack 不符。单独采用某个槽的规格只匹配独立装备。",
              )
            : "") +
          row(
            btn(
              held ? "wearPack" : "buyPack",
              held ? "应用已购款式" : "购买 Pack",
              s?.id,
              true,
              !eligible,
            ),
            go("souls", "My Souls"),
          ),
      ),
    )
  );
}
function delivery(s) {
  return `随 ${s.id} 交付的 Pack 为 ${s.passes.join("、") || "无"}，衣柜实例为 ${
    db.items
      .filter((i) => i.location === s.id)
      .map((i) => i.id)
      .join("、") || "无"
  }。当前穿戴一并保留。`;
}
function render() {
  document.querySelector("#wallet").value = db.wallet;
  const key = route();
  const parent = { upload: "souls", wardrobe: "souls" }[key] || key;
  document.documentElement.dataset.theme = [
    "souls",
    "wardrobe",
    "upload",
    "market",
  ].includes(key)
    ? "soulidity"
    : "animacraft";
  document.querySelector(".brand").textContent =
    document.documentElement.dataset.theme === "animacraft"
      ? "Animacraft"
      : "Soulidity";
  document
    .querySelectorAll(".paths a")
    .forEach((a) =>
      a.setAttribute(
        "aria-current",
        a.hash === "#" + parent ? "page" : "false",
      ),
    );
  const draw =
    { slots, souls, upload: uploadPage, maker, wardrobe, studio, market, pack }[
      key
    ] || slots;
  root.innerHTML = (notice ? hint(notice) : "") + draw();
}

const ownSoul = () => getSoul(currentSoul);
function manage(id) {
  currentSoul = id;
  previewItem = "";
  setupPreview = false;
  nav("wardrobe?soul=" + encodeURIComponent(currentSoul));
}
function focusItem(i, bucket) {
  currentItem = i.id;
  filter = bucket;
  nav("market");
}
function equipInstance(s, i, wear) {
  if (
    !s ||
    s.owner !== db.wallet ||
    s.listed ||
    !i ||
    i.owner !== db.wallet ||
    i.price ||
    (i.location && i.location !== s.id)
  )
    return;
  const p = product(i.product);
  if (!equivalent(s, p.spec) || p.revoked) return;
  i.location = s.id;
  if (wear) {
    s.wear[p.spec] = i.id;
    delete s.styles[p.spec];
  }
  previewItem = "";
  notice = wear
    ? i.id + " 已穿戴，原来的独立装备留在衣柜。"
    : i.id + " 已收纳。";
}
function makeOC() {
  const s = soul(num("SOUL"), ocName.trim() || "我的 OC", db.wallet, "", [], {
    base: uploadArt,
    width: ocWidth,
    height: ocHeight,
    layer: ocMode === "layers" ? layerArt : "",
  });
  db.souls.push(s);
  ocName = "";
  uploadArt = "";
  layerArt = "";
  newSlotArt = "";
  adopt = "own";
  currentSoul = s.id;
  notice = "已创建 " + s.id + "。现在可以设置衣柜，也可以稍后从 Manage 开启。";
  nav("wardrobe?soul=" + encodeURIComponent(currentSoul));
}
function enable(s) {
  const own = adopt === "own";
  const id = own ? num("SPEC") : adoptedId;
  if (own)
    db.specs.push(
      spec(
        id,
        newSlotName.trim() || "我的头饰",
        "overlay",
        newSlotArt || s.layer || signal,
        7 + s.slots.length,
        {
          pub: false,
          owner: s.owner,
          width: s.width || 800,
          height: s.height || 800,
        },
      ),
    );
  s.slots.push(id);
  s.initial ||= {};
  if (s.layer) s.initial[id] = s.layer;
  s.enabled = true;
  s.layer = "";
  newSlotArt = "";
  setupPreview = false;
  notice = "已在同一 Soul 永久开启衣柜。";
}
function publishMaker(s) {
  const m = {
    id: num("MAKER") + "/V1",
    origin: s.id,
    name: s.name + " · V1",
    slots: [...s.slots],
    base: s.base,
    width: s.width,
    height: s.height,
    initial: { ...s.initial },
  };
  for (const id of m.slots) getSpec(id).pub = true;
  db.makers.push(m);
  s.source = m.id;
  currentMaker = m.id;
  notice = "原 Soul 已绑定同一套公开模板。";
  nav("maker");
}
function publish() {
  const sp = getSpec(draft.spec);
  if (!draft.art || !sp || !canRead(sp)) return;
  const p = {
    id: num("PRODUCT"),
    spec: sp.id,
    art: draft.art,
    name: draft.name.trim() || sp.name + "配件",
    owner: db.wallet,
  };
  db.products.push(p);
  currentProduct = p.id;
  draft.art = "";
  draft.name = "";
  recipient = db.wallet;
  notice = p.id + " 已发布，当前发行数为 0。";
}
const actions = {
  reset() {
    confirm(
      "重置本机演示？",
      "清除本原型创建的角色、试装、商品和演示交易。",
      "重置",
      () => {
        localStorage.removeItem(storeKey);
        location.hash = "slots";
        location.reload();
      },
    );
  },
  view(id) {
    view = id;
  },
  design(id) {
    currentSpec = id;
    currentProduct = "";
    draft = {};
    nav("studio");
  },
  openSpec(id) {
    currentSpec = id;
    view = "合成";
    nav("slots");
  },
  openProduct(id) {
    currentProduct = id;
    currentSpec = product(id).spec;
    recipient = db.wallet;
  },
  ocSample() {
    ocWidth = 800;
    ocHeight = 800;
    uploadArt = files + "oc/oc-wayfinder.png";
    layerArt = ocMode === "layers" ? signal : "";
  },
  createOC() {
    if (uploadArt && (ocMode !== "layers" || layerArt)) makeOC();
  },
  manage,
  addSlot() {
    setupPreview = true;
    adopt = "own";
    newSlotArt = "";
    newSlotName = "配饰";
  },
  enable(id) {
    const s = getSoul(id);
    if (s?.owner === db.wallet && !s.source && !s.listed)
      confirm(
        s.enabled ? "确认新增装备槽" : "永久开启这个 Soul 的衣柜",
        s.id +
          " · " +
          (adopt === "own" ? "新建私人槽" : adoptedId) +
          "。角色保留原 ID，确认后可更换装备。",
        "确认开启",
        () => enable(s),
      );
  },
  share(id) {
    const s = ownSoul(),
      sp = getSpec(id);
    if (s?.owner === db.wallet && s.slots.includes(id) && !sp.pub)
      confirm(
        "公开槽位制作规格",
        sp.id +
          " · 将公开槽名、画布、顺序和参考 PNG，任何作者都可制作。角色立绘与 mint 单独管理。",
        "公开规格",
        () => {
          sp.pub = true;
          if (dialog.querySelector("#share-preview")?.checked)
            sp.preview = s.base;
          notice = "槽位已进入公开目录。";
          currentSpec = id;
          nav("slots");
        },
      );
    if (dialog.open && s.base)
      dialog
        .querySelector(".row")
        .insertAdjacentHTML(
          "beforebegin",
          '<label><input type="checkbox" id="share-preview"> 附上当前底图供作者试装</label>',
        );
  },
  publishMaker(id) {
    const s = getSoul(id);
    if (s?.owner === db.wallet && !s.source && !s.listed)
      confirm(
        "发布可 mint 的 Maker",
        s.name +
          " 的底图、默认款与槽位将作为公开模板，其他钱包可 mint 自己的 Soul。",
        "发布 Maker",
        () => publishMaker(s),
      );
  },
  newRelease() {
    confirm(
      "发布 TINY man V2",
      "选择 V2 的可换部位。固定部位保留在原画中，V1 的 Soul 继续引用 V1。",
      "发布 V2",
      () => {
        const m = db.makers.find((x) => x.id === starter);
        const version = "MAKER-TINY/V2";
        const parts = [
          ...dialog.querySelectorAll("[name=release-slot]:checked"),
        ].map((el) => el.value);
        const next = m.slots
          .filter((key) => parts.includes(key))
          .map((key) => {
            const old = getSpec(key);
            const id = version + "/" + old.track;
            db.specs.push({ ...old, id });
            return id;
          });
        db.makers.push({
          ...m,
          id: version,
          name: "TINY man · V2",
          slots: next,
        });
        currentMaker = version;
        notice = "V2 已发布。";
      },
    );
    const choices = db.makers[0].slots
      .map(
        (key) =>
          `<label><input type="checkbox" name="release-slot" checked value="${esc(key)}"> ${esc(getSpec(key).name)} 可换</label>`,
      )
      .join("");
    dialog
      .querySelector(".row")
      .insertAdjacentHTML(
        "beforebegin",
        `<fieldset class="stack"><legend>新版本装备槽</legend>${choices}</fieldset>`,
      );
    dialog.querySelector("fieldset").onchange = () => {
      dialog.querySelector('[data-do="accept"]').disabled =
        !dialog.querySelector("[name=release-slot]:checked");
    };
  },
  mint(id) {
    const m = db.makers.find((x) => x.id === id);
    confirm(
      "Mint Soul",
      m.id + " · 衣柜继承该版槽位，接收钱包 " + db.wallet,
      "确认 mint",
      () => {
        const s = soul(
          num("SOUL"),
          m.name + " OC",
          db.wallet,
          id,
          [...m.slots],
          {
            base: m.base,
            width: m.width,
            height: m.height,
            initial: { ...m.initial },
          },
        );
        db.souls.push(s);
        manage(s.id);
        notice = "新 Soul 已收到，衣柜已启用。";
      },
    );
  },
  sample() {
    const sp = getSpec(currentSpec);
    draft.art = sp.art;
    draft.name = draft.name || sp.name + "配件";
  },
  publish() {
    confirm(
      "发布商品定义",
      draft.name + " · " + draft.spec + " · 后续可按件发行到钱包。",
      "发布",
      publish,
    );
  },
  issue(id) {
    const p = product(id);
    if (p?.owner !== db.wallet || p.revoked) return;
    confirm(
      "发行独立 Item",
      `${p.id} · ${p.spec} · 收件钱包 ${recipient}`,
      "确认发行",
      () => {
        const i = {
          id: num("ITEM"),
          product: id,
          owner: recipient,
          price: 0,
          location: "",
        };
        db.items.push(i);
        notice = i.id + " 已发到 " + recipient + "。";
        if (recipient === db.wallet) focusItem(i, "mine");
      },
    );
  },
  filter(id) {
    filter = id;
  },
  list(id) {
    const i = item(id),
      n = Number(price);
    if (i?.owner !== db.wallet || i.location || i.price) return;
    if (!Number.isFinite(n) || n <= 0) {
      notice = "请输入大于零的挂牌价。";
      return;
    }
    confirm(
      "挂牌这件装备",
      `${id} · ${n} demo USDC · 买家将收到同一件独立 Item。`,
      "确认挂牌",
      () => {
        i.price = n;
        notice = id + " 已挂牌。";
        focusItem(i, "market");
      },
    );
  },
  unlist(id) {
    const i = item(id);
    if (i?.owner === db.wallet) i.price = 0;
    filter = "mine";
    notice = "挂牌已撤销。";
  },
  buy(id) {
    const i = item(id);
    if (!i?.price || i.owner === db.wallet || i.location) return;
    confirm(
      "买入独立 Item",
      `${id} · ${i.price} demo USDC · 从 ${i.owner} 交付到 ${db.wallet} 钱包。`,
      "确认买入",
      () => {
        i.price = 0;
        i.owner = db.wallet;
        notice = id + " 已进入当前钱包。";
        focusItem(i, "mine");
      },
    );
  },
  try(id) {
    previewItem = id;
  },
  tryFromMarket(id) {
    manage(id);
    previewItem = currentItem;
  },
  store(id) {
    equipInstance(ownSoul(), item(id), false);
  },
  equip(id) {
    const s = ownSoul();
    confirm(
      "穿戴这件装备",
      `${id} → ${s.id} · 装备进入该 Soul 衣柜后随 Soul 交付。`,
      "确认穿戴",
      () => equipInstance(s, item(id), true),
    );
  },
  remove(key) {
    const s = ownSoul();
    const worn = item(s.wear[key]);
    function removeToStorage() {
      delete s.wear[key];
      previewItem = "";
      notice = "已卸下，实例保留在衣柜收纳中。";
    }
    if (worn && product(worn.product).revoked) {
      confirm(
        "卸下历史撤销装备",
        worn.id + " 卸下后留在衣柜，之后无法重新穿戴。",
        "确认卸下",
        removeToStorage,
      );
    } else {
      removeToStorage();
    }
  },
  default(key) {
    delete ownSoul().styles[key];
    previewItem = "";
  },
  return(id) {
    const i = item(id),
      s = ownSoul();
    if (
      i.location === s.id &&
      i.owner === db.wallet &&
      !Object.values(s.wear).includes(id) &&
      !s.listed
    ) {
      i.location = "";
      notice = id + " 已取回当前钱包。";
    }
  },
  buyPack(id) {
    const s = getSoul(id),
      p = packs.find((x) => x.id === packId);
    if (
      s?.owner !== db.wallet ||
      s.source !== starter ||
      s.listed ||
      s.passes.includes(p.id)
    )
      return;
    confirm(
      "为这只 Soul 购买 Pack",
      `${s.id} · ${p.name} · ${p.price} demo USDC · ${p.desc}`,
      "确认购买",
      () => {
        s.passes.push(p.id);
        if (!s.slots.includes(p.key)) s.slots.push(p.key);
        currentSoul = id;
        notice = p.id + " 已绑定 " + id;
      },
    );
  },
  wearPack(id) {
    const s = getSoul(id),
      p = packs.find((x) => x.id === packId);
    if (s?.owner !== db.wallet || s.listed || !s.passes.includes(p.id)) return;
    s.styles[p.key] = p.art;
    delete s.wear[p.key];
    notice = "Pack 款式已应用。";
    manage(s.id);
  },
  sellSoul(id) {
    const s = getSoul(id);
    if (s.owner !== db.wallet || s.listed) return;
    confirm("挂牌 Soul · 15 demo USDC", delivery(s), "确认挂牌", () => {
      s.listed = true;
      notice = s.id + " 已挂牌。";
    });
  },
  delistSoul(id) {
    const s = getSoul(id);
    if (s.owner === db.wallet) s.listed = false;
  },
  buySoul(id) {
    const s = getSoul(id);
    if (!s.listed || s.owner === db.wallet) return;
    confirm("接手 Soul · 15 demo USDC", delivery(s), "确认接手", () => {
      s.owner = db.wallet;
      s.listed = false;
      for (const i of db.items) if (i.location === id) i.owner = db.wallet;
      manage(id);
      notice = "已接手 " + id + "，请核对衣柜和已购 Pack。";
    });
  },
};
const resetWalletView = () => {
  recipient = db.wallet;
  currentProduct = "";
  draft = {};
  currentSoul = "";
  setupPreview = false;
  previewItem = "";
  uploadArt = "";
  layerArt = "";
  newSlotArt = "";
  ocName = "";
  newSlotName = "头饰";
  adopt = "own";
  uploadSerial++;
};
document.querySelector("#wallet").onchange = (e) => {
  db.wallet = e.target.value;
  resetWalletView();
  notice = "当前钱包 · " + db.wallet;
  save();
  render();
};
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-do]");
  if (!b || b.disabled) return;
  const action = b.dataset.do;
  if (action === "cancel") {
    dialog.close();
    return;
  }
  if (action === "accept") {
    dialog.close();
    confirmAction();
    confirmAction = null;
  } else if (actions[action]) {
    notice = "";
    actions[action](b.dataset.id);
  }
  save();
  render();
});
root.oninput = (e) => {
  const k = e.target.dataset.text,
    v = e.target.value;
  if (k === "ocName") ocName = v;
  if (k === "slotName") newSlotName = v;
  if (k === "productName") draft.name = v;
  if (k === "price") price = v;
};
async function readArt(file, expected) {
  if (!file || file.type !== "image/png") throw Error("请选择 PNG 文件。");
  if (file.size > 12 * 1024 * 1024) throw Error("PNG 超过 12 MB。");
  const bitmap = await createImageBitmap(file);
  const { width, height } = bitmap;
  bitmap.close();
  if (Math.min(width, height) < 16 || Math.max(width, height) > 2048)
    throw Error("画布每边应在 16–2048 像素之间。");
  if (
    expected &&
    (width !== (expected.width || 800) || height !== (expected.height || 800))
  )
    throw Error(
      `请使用完整的 ${expected.width || 800} × ${expected.height || 800} PNG 画布。`,
    );
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve({ art: r.result, width, height });
    r.onerror = () => reject(Error("读取 PNG 失败。"));
    r.readAsDataURL(file);
  });
}
root.onchange = async (e) => {
  const { set, file } = e.target.dataset,
    v = e.target.value;
  notice = "";
  if (file) {
    const ticket = ++uploadSerial;
    try {
      const expected = {
        layer: { width: ocWidth, height: ocHeight },
        art: getSpec(currentSpec),
        reference: ownSoul(),
      }[file];
      const { art, width, height } = await readArt(e.target.files[0], expected);
      if (ticket !== uploadSerial) return;
      if (file === "base") {
        if (width !== ocWidth || height !== ocHeight) layerArt = "";
        ocWidth = width;
        ocHeight = height;
        uploadArt = art;
      }
      if (file === "layer") layerArt = art;
      if (file === "art") draft.art = art;
      if (file === "reference") newSlotArt = art;
      notice = "已按原画布载入 PNG，请核对预览。";
    } catch (err) {
      if (ticket !== uploadSerial) return;
      if (file === "art") draft.art = "";
      if (file === "base") uploadArt = "";
      if (file === "layer") layerArt = "";
      if (file === "reference") newSlotArt = "";
      notice =
        err.name === "InvalidStateError"
          ? "PNG 无法解码，请重新选择。"
          : err.message || "PNG 无法解码。";
    }
  } else if (set === "spec") {
    currentSpec = v;
    history.replaceState(null, "", "#slots?spec=" + encodeURIComponent(v));
    view = "合成";
  } else if (set === "maker") currentMaker = v;
  else if (set === "ocMode") {
    ocMode = v;
    layerArt = "";
    uploadSerial++;
  } else if (set === "adopt") adopt = v;
  else if (set === "standard") adoptedId = v;
  else if (set === "recipient") recipient = v;
  else if (set === "marketItem") currentItem = v;
  else if (set === "previewSoul") previewSoul = v;
  else if (set === "pack") packId = v;
  else if (set === "packSoul") currentSoul = v;
  else return;
  render();
};
function readSpecLink() {
  const soulId = new URLSearchParams(location.hash.split("?")[1] || "").get(
    "soul",
  );
  if (route() === "wardrobe" && soulId && getSoul(soulId)?.owner === db.wallet)
    currentSoul = soulId;
  const id = new URLSearchParams(location.hash.split("?")[1] || "").get("spec");
  if (id && getSpec(id)?.pub) currentSpec = id;
}
readSpecLink();
window.addEventListener("hashchange", () => {
  uploadSerial++;
  readSpecLink();
  render();
  window.scrollTo(0, 0);
});
render();
