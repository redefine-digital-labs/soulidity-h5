const caseById = new Map(groups.flatMap(group => group.cases.map(item => [item.id, { group, item }])));
const roleSelect = document.querySelector("#release-role");
const caseNav = document.querySelector("#release-cases");
const view = document.querySelector("#release-view");
const caseSelectBox = document.createElement("div");
caseSelectBox.className = "release-case-select";
const caseLabel = document.createElement("label");
caseLabel.htmlFor = "release-case";
caseLabel.textContent = "细分情境";
const caseSelect = document.createElement("select");
caseSelect.id = "release-case";
caseSelectBox.append(caseLabel, caseSelect);
caseNav.before(caseSelectBox);

const stages = ["对象与入口", "权限与费用", "结果与恢复", "验收与交接"];
const href = (id, stage) => "#" + id + "/" + stage;
const escapeText = value => String(value).replace(/[&<>"']/g, character => (
  { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character]
));
const link = (id, stage, label, attrs = "") =>
  '<a href="' + href(id, stage) + '"' + attrs + '>' + escapeText(label) + '</a>';
const primary = ' class="release-primary" data-primary';
const facts = rows => '<dl class="release-facts">' + rows.map(([label, value]) =>
  "<div><dt>" + escapeText(label) + "</dt><dd>" + escapeText(value) + "</dd></div>"
).join("") + "</dl>";

for (const group of groups) roleSelect.add(new Option(group.id + " · " + group.name, group.id));
roleSelect.addEventListener("change", () => {
  const group = groups.find(item => item.id === roleSelect.value);
  location.hash = href(group.cases[0].id, 1);
});
caseSelect.addEventListener("change", () => { location.hash = href(caseSelect.value, 1); });

function render() {
  const [id, requestedStage] = location.hash.slice(1).split("/");
  const { group, item } = caseById.get(id) || caseById.get("G01.01");
  const stage = /^[1-4]$/.test(requestedStage) ? Number(requestedStage) : 1;
  const nextCase = caseById.get(item.next);
  roleSelect.value = group.id;
  caseSelect.replaceChildren(...group.cases.map(entry => new Option(entry.id + " · " + entry.title, entry.id)));
  caseSelect.value = item.id;
  caseNav.innerHTML = group.cases.map(entry => link(entry.id, 1, entry.id + " · " + entry.title,
    entry.id === item.id ? ' aria-current="page"' : "")).join("");
  const screens = [
    {
      rows: [["设计入口", group.entry], ["操作者与钱包", item.subject], ["同一目标", item.object], ["开始状态", item.before]],
      actions: link(item.id, 2, "核对权限与费用", primary),
    },
    {
      rows: [["当前操作者", item.subject], ["目标对象", item.object], ["权限与审查", item.authority], ["费用与批准", item.cost]],
      actions: link(item.id, 3, item.action, primary) + link(item.id, 1, "取消审查，返回原入口"),
    },
    {
      rows: [["原对象或尝试", item.object], ["开始状态", item.before], ["结果或阻断", item.result], ["取消、失败或恢复", item.reverse]],
      actions: link(item.id, 4, "查看验收与交接", primary) + link(item.id, 2, "返回原审查"),
    },
    {
      rows: [["应能真正完成", item.accept], ["保留的对象", item.object], ["证据与权限边界", group.evidence],
        ["下一站", nextCase ? nextCase.item.id + " · " + nextCase.item.title : "原发布卡"]],
      actions: (nextCase ? link(nextCase.item.id, 1, "打开 " + nextCase.item.id + " 交接", primary) : "") +
        link(item.id, 3, "回看原结果"),
    },
  ];
  const current = screens[stage - 1];
  const example = screenExamples[item.id]?.[stage];
  const examplePanel = example
    ? '<section class="release-example" aria-label="合成数据示例"><p class="release-label">合成数据示例</p>' + facts(example) + '</section>'
    : "";
  view.innerHTML =
    '<header class="release-view-head"><p class="release-label">' + escapeText(item.id + " · " + group.area) +
    '</p><h2>' + escapeText(item.title) + '</h2><p class="release-summary">' + escapeText(item.object) + '</p></header>' +
    '<nav class="release-steps" aria-label="旅程步骤">' + stages.map((label, index) =>
      link(item.id, index + 1, (index + 1) + " " + label, stage === index + 1 ? ' aria-current="step"' : "")).join("") +
    '</nav><article class="release-panel release-screen" data-case="' + item.id + '" data-stage="' + stage + '">' +
    '<p class="release-label">设计补图 · ' + stage + ' / 4</p><h3>' + stages[stage - 1] + '</h3>' +
    facts(current.rows) + examplePanel + '<div class="release-actions">' + current.actions + '</div></article>' +
    '<p class="release-evidence">已有证据范围 · ' + escapeText(group.evidence) + '</p>' +
    '<p class="release-source"><a href="coverage.md#' + group.id.toLowerCase() + '">查看状态覆盖和同屏等价</a></p>';
}

window.addEventListener("hashchange", render);
render();
