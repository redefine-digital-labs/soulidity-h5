const pages = {
  settings: ["Composable Items", "为每个可换槽决定可用的来源。发布后，Soul 继续读取自己绑定的版本。"],
  included: ["Maker 自带款式", "在 Maker 的部位中维护款式，和对应版本一起发布。"],
  pack: ["Pack Studio", "在已发布版本的卡槽上增加款式，沿用现有 Pack 工具与权益。"],
  creator: ["Item Studio · 创作者追加", "Maker 控制钱包可以为已开放的槽位另发官方独立 Item。"],
  external: ["Item Studio · 第三方供货", "连接第三方钱包，选择开放的目标槽，通过素材校验后直接发布。"],
  sale: ["发行与上架", "先发行到钱包，再由实例的持有人决定是否上架。"],
};

const parts = [
  { id: "body", name: "Body", slot: true, required: true, fallback: "Arctic Vanguard", capacity: 1, creator: true, external: false },
  { id: "gear", name: "Gear", slot: true, required: false, fallback: "", capacity: 1, creator: true, external: true },
  { id: "face", name: "Face", slot: false, required: true, fallback: "TINY Face", capacity: 1, creator: false, external: false },
];

const sources = {
  pack: { name: "Neon Archive Add-on", actor: "Maker Creator", part: "gear", valid: false, result: "" },
  creator: { name: "Arctic Vanguard", actor: "Maker Creator", part: "body", valid: false, result: "", recipient: "seller" },
  external: { name: "Amber Signal", actor: "External Creator", part: "gear", valid: false, result: "", recipient: "seller" },
};

const assets = "../../../dist/assets/";
const sampleLayers = { body: "layers/body-b.png", gear: "layers/gear-a.png", face: "layers/base-face.png" };
const wallets = { seller: "发行者钱包", buyer: "OC Owner 钱包" };
const screen = document.querySelector("#screen");
const dialog = document.querySelector("#review");
const announcement = document.querySelector("#announcement");
let wardrobe = true;
let released;
let activeItem;
let itemCount = 0;
let confirmAction;

const link = (route, label, primary = false) => `<a class="button ${primary ? "primary" : ""}" href="#${route}">${label}</a>`;
const button = (action, label, { primary = false, disabled = false } = {}) =>
  `<button type="button" data-action="${action}" ${primary ? 'class="primary"' : ""} ${disabled ? "disabled" : ""}>${label}</button>`;
const note = (message, type = "") => `<p class="note ${type}">${message}</p>`;
const pill = (message, type = "") => `<span class="pill ${type}">${message}</span>`;
const selected = value => value ? "selected" : "";
const checked = value => value ? "checked" : "";

function route() {
  const value = location.hash.slice(1);
  return Object.hasOwn(pages, value) ? value : "settings";
}

function heading(page) {
  return `<div class="heading">
    <p class="eyebrow">TINY man · MAKER-TINY · V2 ${released ? "已发布" : "示例草稿"}</p>
    <h1>${pages[page][0]}</h1><p class="muted">${pages[page][1]}</p>
  </div>`;
}

function artwork(body, preview) {
  return `<aside class="surface">
    <img class="portrait" src="${preview || assets + "oc/oc-look-a.png"}" alt="${preview ? "当前款式的素材预览" : "TINY Starfarer 的现有角色素材"}">
    ${body}
  </aside>`;
}

function settings() {
  const controls = parts.map(p => `<article class="slot">
    <div class="row between">
      <div class="row"><h3>${p.name}</h3>${pill(p.required ? "必需" : "可选")}</div>
      <label class="field"><span class="visually-hidden">${p.name} 部位类型</span>
        <select data-part="${p.id}" data-setting="slot" ${released ? "disabled" : ""}>
          <option value="false" ${selected(!p.slot)}>固定部位</option>
          <option value="true" ${selected(p.slot)}>装备卡槽</option>
        </select>
      </label>
    </div>
    ${p.slot ? `<div class="slot-properties">
      <div class="row">${pill("Maker 自带款式", "open")}${pill("自动支持 Pack", "open")}
        <label class="row capacity">容量 <select data-part="${p.id}" data-setting="capacity" ${released ? "disabled" : ""}>
          ${[1,2,3].map(n => `<option ${selected(n === p.capacity)}>${n}</option>`).join("")}
        </select></label>
      </div>
      ${p.required ? `<p class="muted">默认款式 · ${p.fallback}</p>` : ""}
      <div class="fields-2">
        <label class="field"><span>Maker 发行独立 Item</span>
          <select data-part="${p.id}" data-setting="creator" ${released ? "disabled" : ""}>
            <option value="false" ${selected(!p.creator)}>关闭</option><option value="true" ${selected(p.creator)}>允许</option>
          </select>
        </label>
        <label class="field"><span>第三方发行独立 Item</span>
          <select data-part="${p.id}" data-setting="external" ${released ? "disabled" : ""}>
            <option value="false" ${selected(!p.external)}>关闭</option><option value="true" ${selected(p.external)}>开放</option>
          </select>
        </label>
      </div>
    </div>` : '<p class="muted">保留于角色底图，不接换装款式或独立 Item。</p>'}
  </article>`).join("");
  return `<div class="grid">
    <section class="surface">
      <div class="row between"><h2>卡槽与供货权限</h2>
        <label><input type="checkbox" data-setting="wardrobe" ${checked(wardrobe)} ${released ? "disabled" : ""}> 开启衣柜</label>
      </div>
      ${wardrobe ? controls : note("开启衣柜后，才能将部位设为装备卡槽。")}
      ${wardrobe && !parts.some(p => p.slot) ? note("至少设置一个装备卡槽，才能发布启用衣柜的版本。","warning") : ""}
      <div class="row">${released ? pill("V2 已发布 · 权限已固定", "open") : button("release-review", "预览发布", { primary: true, disabled: !wardrobe || !parts.some(p => p.slot) })}</div>
    </section>
    ${artwork(`<h2>谁可以供货</h2>
      <dl class="source-list">
        <div><dt>Maker 自带与 Pack</dt><dd>可换槽自动接收两者的款式。Pack 由 Maker 发布或激活。</dd></div>
        <div><dt>创作者追加</dt><dd>槽位允许后，由 Maker 控制钱包发行独立 Item。</dd></div>
        <div><dt>第三方供货</dt><dd>由 Maker 按槽开放。任何钱包都可发布通过校验的匹配装备。</dd></div>
      </dl>
      ${note("V1 保留原权限。更改已发布版本的槽位结构或开放范围，使用下一版本。")}`)}
  </div>`;
}

function included() {
  const effective = released ?? (wardrobe ? parts : []);
  return `<div class="grid">
    <section class="surface">
      <h2>Components → Published Styles</h2>
      ${effective.filter(p => p.slot).map(p => `<div class="slot row between">
        <div><strong>${p.name}</strong><p class="muted">${p.required ? p.fallback + " · 默认款式" : "款式在 Components 中维护"}</p></div>
        ${pill("与 Maker 同发", "open")}
      </div>`).join("") || note("先设置一个可换槽。")}
      ${note("Maker 自带款式由同版 Soul 在衣柜选用。若想让玩家独立持有某件装备，请另发独立 Item。")}
      <div class="row">${link("settings", "回到接入设置")}${link("creator", "另发独立 Item", true)}</div>
    </section>
    ${artwork("<h2>Maker 款式</h2><p class='muted'>使用 Maker 已发布的原始素材与默认款式。</p>")}
  </div>`;
}

function supplyIssue(page, partId) {
  if (!released) return "请先发布带卡槽的 Maker V2，才能为该版本供货。";
  const part = released.find(p => p.id === partId);
  if (!part?.slot) return part.name + " 是固定部位，请选择同版本的可换槽。";
  if (page === "creator" && !part.creator) return part.name + " 未允许 Maker 发行独立 Item。";
  if (page === "external" && !part.external) return part.name + " 未对第三方开放。";
  return "";
}

function supply(page) {
  const draft = sources[page];
  const pack = page === "pack";
  const issue = supplyIssue(page, draft.part);
  const part = parts.find(p => p.id === draft.part);
  const fromMaker = page === "creator";
  return `<div class="grid">
    <section class="surface">
      <div class="row between"><h2>目标版本与槽位</h2>${pill(draft.actor)}</div>
      <div class="fields-2">
        <label class="field"><span>Maker 版本</span><select disabled><option>TINY man · V2</option></select></label>
        <label class="field"><span>目标卡槽</span><select data-setting="target" ${draft.result ? "disabled" : ""}>
          ${parts.map(p => `<option value="${p.id}" ${selected(p.id === draft.part)}>${p.name}${supplyIssue(page,p.id) && released ? " · 不可接入" : ""}</option>`).join("")}
        </select></label>
      </div>
      ${issue ? note(issue, "warning") : note(pack ? "此槽已自动支持同版 Pack。Pack 激活权限属于 Maker。" : "该钱包可向此版本、此卡槽发布独立 Item 商品。", "success")}
      <div class="slot stack">
        <h2>${draft.name}</h2>
        <p class="muted">${fromMaker ? "从已发布款式创建 Base Item，或新增适配素材。" : "提交与 Maker 画布对齐的 800 × 800 PNG。"}</p>
        ${draft.result ? note((pack ? "Pack 已发布 · " : "商品定义已发布 · ") + draft.result + " · V2 / " + part.name, "success") : `
          <div class="row">${button("sample", fromMaker ? "选用现有款式" : "使用现有示例素材", { disabled: !!issue })}
          ${draft.valid ? pill("素材校验通过", "open") : ""}</div>
          <label class="field"><span>上传 PNG</span><input type="file" accept="image/png" data-setting="artwork" ${issue ? "disabled" : ""}></label>
          ${draft.error ? note(draft.error, "warning") : ""}
          ${pack ? '<p class="muted">沿用 Pack Studio 的定价。在示例中，只有 V2 兼容 Soul 的当前持有人可以为这只 Soul 买入。</p>' : ""}
          <div class="row">${button("product-review", pack ? "预览发布 Pack" : "预览发布商品", { primary: true, disabled: !!issue || !draft.valid })}</div>`}
        ${draft.result && !pack ? `<label class="field"><span>发行收件方</span><select data-setting="recipient">
          <option value="seller" ${selected(draft.recipient === "seller")}>发行者钱包 · 后续上架</option>
          <option value="buyer" ${selected(draft.recipient === "buyer")}>OC Owner 钱包 · 直接交付</option>
        </select></label>
        <div class="row">${button("issue-review", "发行独立 Item", { primary: true })}${activeItem?.product === draft.result ? link("sale", "查看已发行实例") : ""}</div>` : ""}
        ${issue && !released ? `<div class="row">${link("settings", "回到接入设置")}</div>` : ""}
      </div>
    </section>
    ${artwork(`<h2>${pack ? "交付 Pack 使用资格" : "发布与发行分开"}</h2><p class="muted">${pack ? "兼容 Soul 购买后，从自己的衣柜选款。付费权益随该 Soul。" : "先有 Product 定义，收到具体 Item ID 后，持有人才能交易或装备。"}</p>`, draft.preview)}
  </div>`;
}

function sale() {
  if (!activeItem) return `<section class="surface"><h2>钱包里还没有演示实例</h2>
    <p class="muted">在 Item Studio 发布商品后，选择收件钱包并发行。</p>
    <div class="row">${link("creator","创作者追加")}${link("external","第三方供货")}</div></section>`;
  const item = activeItem;
  return `<div class="grid">
    <section class="surface">
      <div class="row between"><h2>${item.name}</h2>${pill(item.listed ? "已挂牌" : "钱包库存", "open")}</div>
      <dl class="source-list">
        <div><dt>Item ID</dt><dd>${item.id}</dd></div>
        <div><dt>来源商品</dt><dd>${item.product} · MAKER-TINY V2 · ${item.part}</dd></div>
        <div><dt>当前持有人</dt><dd>${wallets[item.holder]}</dd></div>
      </dl>
      ${item.purchased ? note("从买家钱包 Components 读回同一 Item ID。卖家可查看成交回执。","success")
        : item.listed ? note("Components 市场已出现这件独立 Item · 12 demo USDC。","success")
        : note(item.holder === "buyer" ? "直接交付完成，OC Owner 在自己的 Components 查件。"
        : "发行者目前持有这件 Item，可沿用已有 Components 交易入口。")}
      <div class="row">${item.listed ? button("buy-review","切换买家并买入",{primary:true})
        : item.holder === "seller" ? button("list-review","设价并上架",{primary:true}) : ""}</div>
    </section>
    ${artwork("<h2>交接到现有流程</h2><p class='muted'>从 Components 打开实例，选择兼容 Soul，再进入 Wardrobe。</p>")}
  </div>`;
}

function render() {
  const page = route();
  for (const anchor of document.querySelectorAll(".paths a")) {
    if (anchor.hash === "#" + page) anchor.setAttribute("aria-current", "page");
    else anchor.removeAttribute("aria-current");
  }
  screen.innerHTML = heading(page) + (page === "settings" ? settings() : page === "included" ? included() : page === "sale" ? sale() : supply(page));
}

function review(title, content, label, callback) {
  confirmAction = callback;
  dialog.innerHTML = `<h2 id="review-title">${title}</h2>${content}
    <div class="row">${button("cancel", "返回")}${button("confirm", label, { primary: true })}</div>`;
  dialog.showModal();
}

function feedback(message) {
  announcement.textContent = message;
}

screen.addEventListener("change", async event => {
  const { setting, part } = event.target.dataset;
  const page = route();
  if (setting === "wardrobe") wardrobe = event.target.checked;
  else if (part) {
    const slot = parts.find(p => p.id === part);
    slot[setting] = setting === "capacity" ? Number(event.target.value) : event.target.value === "true";
    if (setting === "slot" && !slot.slot) {
      slot.creator = false;
      slot.external = false;
    }
  } else if (setting === "target") {
    updatePreview(sources[page], "");
    Object.assign(sources[page], { part: event.target.value, valid: false, error: "" });
  } else if (setting === "recipient") sources[page].recipient = event.target.value;
  else if (setting === "artwork") {
    const file = event.target.files[0];
    if (!file) return;
    const draft = sources[page];
    const target = draft.part;
    let valid = false;
    if (file.type === "image/png") {
      try {
        const image = await createImageBitmap(file);
        valid = image.width === 800 && image.height === 800;
        image.close();
      } catch { valid = false; }
    }
    if (draft.part !== target) return;
    draft.valid = valid;
    updatePreview(draft, valid ? URL.createObjectURL(file) : "");
    draft.error = valid ? "" : "请选择有效的 800 × 800 PNG，再继续发布。";
  } else return;
  const control = event.target.dataset;
  render();
  const selector = `[data-setting="${control.setting}"]${part ? `[data-part="${part}"]` : ""}`;
  screen.querySelector(selector)?.focus({ preventScroll: true });
});

screen.addEventListener("click", event => {
  const action = event.target.closest("button")?.dataset.action;
  const page = route();
  const draft = sources[page];
  if (action === "release-review") {
    const summary = parts.filter(p => p.slot).map(p => `<li><strong>${p.name}</strong> · 容量 ${p.capacity} · Maker 自带、Pack · Maker Item ${p.creator ? "允许" : "关闭"} · 第三方 ${p.external ? "开放" : "关闭"}</li>`).join("");
    review("确认发布 TINY man V2", `<ul>${summary}</ul><p>衣柜开启后永久有效。V1 保留原设定。</p>`, "发布 V2（演示）", () => {
      released = parts.map(part => ({ ...part }));
      feedback("V2 已发布。");
      render();
    });
  } else if (action === "sample") {
    draft.valid = true;
    draft.error = "";
    const path = page === "external" && draft.part === "gear" ? "wardrobe-demo/signal-amber.png" : sampleLayers[draft.part];
    updatePreview(draft, assets + path);
    render();
    screen.querySelector('[data-action="product-review"]')?.focus({ preventScroll: true });
  } else if (action === "product-review") {
    const pack = page === "pack";
    review(pack ? "确认发布 Pack" : "确认发布 Item Product",
      `<p>${draft.name} · MAKER-TINY V2 · ${parts.find(p => p.id === draft.part).name}</p><p>${pack ? "交付同一兼容 Soul 的 Pack 使用资格。" : "本次确认生成商品定义，后续可独立发行。"}</p>`,
      "确认发布（演示）", () => { draft.result = pack ? "PACK-EXAMPLE" : "PRODUCT-" + page.toUpperCase(); feedback("发布成功。"); render(); });
  } else if (action === "issue-review") {
    review("确认发行到钱包", `<p>${draft.result} · MAKER-TINY V2</p><p>收件方 · ${wallets[draft.recipient]}</p>`, "确认发行（演示）", () => {
      activeItem = { id: "ITEM-DEMO-" + String(++itemCount).padStart(3, "0"), name: draft.name, product: draft.result,
        part: parts.find(p => p.id === draft.part).name, holder: draft.recipient, listed: false, purchased: false };
      location.hash = "#sale";
    });
  } else if (action === "list-review") {
    review("确认上架这件 Item", `<p>${activeItem.id} · 发行者钱包</p><p>挂牌价 · 12 demo USDC</p>`, "确认上架（演示）", () => {
      activeItem.listed = true;
      feedback("挂牌成功。");
      render();
    });
  } else if (action === "buy-review") {
    review("确认买入同一件 Item", `<p>${activeItem.id} · 买家支付 12 demo USDC</p><p>收件方 · OC Owner 钱包</p>`, "确认买入（演示）", () => {
      Object.assign(activeItem, { holder: "buyer", listed: false, purchased: true });
      feedback("买入成功。");
      render();
    });
  }
});

function updatePreview(draft, next) {
  if (draft.preview?.startsWith("blob:")) URL.revokeObjectURL(draft.preview);
  draft.preview = next;
}

dialog.addEventListener("click", event => {
  const action = event.target.closest("button")?.dataset.action;
  if (!action) return;
  dialog.close();
  if (action === "confirm") confirmAction();
});

window.addEventListener("hashchange", () => {
  render();
  window.scrollTo(0, 0);
});
render();
