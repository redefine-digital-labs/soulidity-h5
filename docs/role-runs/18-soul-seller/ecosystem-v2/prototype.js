const select = document.querySelector('#journey-select');
const body = document.querySelector('#journey');
const steps = document.querySelector('#steps');
const byId = new Map(journeys.map(row => [row.id, row]));

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function link(label, href, className) {
  const node = element('a', label, className);
  node.href = href;
  return node;
}

function action(label, target, primary = false) {
  return link(label, '#' + target, 'prototype-control' + (primary ? ' primary' : ''));
}

function meta(rows) {
  const node = element('dl', null, 'meta');
  for (const [label, value] of rows) {
    const pair = element('div');
    pair.append(element('dt', label), element('dd', value));
    node.append(pair);
  }
  return node;
}

function picture(src, alt, className) {
  const node = element('img', null, className);
  node.src = src;
  node.alt = alt;
  return node;
}

function holding(journey, target) {
  const asset = element('article', null, 'panel portfolio-row prototype-holding');
  const identity = element('div', null, 'row prototype-asset portfolio-identity');
  const isWayfinder = journey.obj.includes('SOUL-WAYFINDER');
  identity.append(picture(isWayfinder ? 'assets/wayfinder.png' : 'assets/starfarer.png', '原 Soul 封面'));
  identity.append(element('h3', journey.obj, 'prototype-object'));
  const controls = element('div', null, 'row portfolio-controls');
  controls.append(action('Manage', journey.id + '/1/manage'), action('Sell', target, true));
  asset.append(identity, controls);
  return asset;
}

function management(journey) {
  const panel = element('section', null, 'panel stack prototype-screen');
  panel.append(
    element('p', 'SOUL DETAILS · 交互原型', 'eyebrow'),
    element('h2', journey.obj),
    meta([['Current owner', journey.wallet], ['Entry', 'Owned → Manage'], ['Wardrobe', journey.id === 'M01.02' ? 'Setup available' : 'Permanently enabled']]),
    element('p', '从同一 Soul 详情查看原图与当前衣柜。交易入口在 Owned 的该资产行。'),
    action('My Souls → Owned', journey.id + '/1', true)
  );
  return panel;
}

function priceField(value) {
  const label = element('label', null, 'field');
  const input = element('input');
  input.value = value.split(' demo ')[0];
  input.readOnly = true;
  input.inputMode = 'decimal';
  label.append(element('span', 'Listing price (demo USDC) · 示例'), input);
  return label;
}

function disposition(choices, current, submit) {
  const label = element('label', null, 'field');
  const field = element('select');
  for (const [name, target] of [['Approve and confirm', current], ...choices]) {
    const option = element('option', name);
    option.value = target;
    field.append(option);
  }
  field.addEventListener('change', () => { submit.href = '#' + field.value; });
  label.append(element('span', 'Simulated wallet response'), field);
  return label;
}

function evidence(screen,journey) {
  const details = element('details', null, 'panel compact preview-detail');
  details.append(element('summary', (journey.id === 'M14.06' ? '2026-11-17 首轮实测截图 · ' : '历史 H5 截图 · ') + screen.title));
  const open = link('', screen.shot);
  open.target = '_blank';
  open.rel = 'noopener';
  open.append(picture(screen.shot, screen.title + '实测截图', 'prototype-proof'));
  details.append(open);
  return details;
}

function draw() {
  const [id, number, subpage] = location.hash.slice(1).split('/');
  const journey = byId.get(id) ?? journeys[0];
  const step = Math.max(1, Math.min(journey.screens.length, Number(number) || 1));
  const screen = journey.screens[step - 1];
  const next = journey.id + '/' + Math.min(step + 1, journey.screens.length);
  select.value = journey.id;

  steps.replaceChildren(...journey.screens.map((item, index) => {
    const jump = link((index + 1) + '. ' + item.title, '#' + journey.id + '/' + (index + 1));
    if (index + 1 === step) jump.setAttribute('aria-current', 'step');
    return jump;
  }));

  if (subpage === 'manage' && /^M01\.(01|02|03)$/.test(journey.id)) {
    body.replaceChildren(management(journey));
    return;
  }

  const scene = element('section', null, 'panel stack prototype-screen');
  scene.append(
    element('p', journey.id + ' · ' + (journey.id === 'M14.06' ? journey.status : '历史版本 · ' + journey.status), 'eyebrow'),
    element('h2', screen.title, 'prototype-kind'),
    meta([['钱包／权限', screen.wallet || journey.wallet], ['对象', journey.obj], ['站内入口', journey.route], ...Object.entries(screen.facts)])
  );

  const primaryTarget = screen.links[screen.button] ?? next;
  const ownedEntry = step === 1 && screen.button === 'Sell' && /^M01\.(01|02|03)$/.test(journey.id);
  if (ownedEntry) scene.append(holding(journey, primaryTarget));
  const listedPrice = screen.facts['Listing price'] ?? screen.facts['New price'] ?? screen.facts.Price;
  if (screen.kind === '挂牌表单' && listedPrice?.includes('demo USDC')) scene.append(priceField(listedPrice));
  const directions = element('div', null, 'prototype-action');
  directions.append(element('h3', '怎么做'), element('p', screen.action));
  const result = element('div', null, 'panel compact prototype-action');
  result.append(element('h3', '状态与结果'), element('p', screen.effect));
  scene.append(directions, result);

  const controls = element('div', null, 'row form-actions');
  let primary;
  if (step > 1) controls.append(action('返回上一步', journey.id + '/' + (step - 1)));
  if (!ownedEntry && screen.button && (step < journey.screens.length || screen.links[screen.button])) {
    primary = action(screen.button, primaryTarget, true);
    controls.append(primary);
  }
  if (primary && screen.kind === '钱包审核' && screen.button === 'Approve and continue' && journey.status === 'H5 实测') {
    scene.append(disposition([
      ['Decline signature', 'M05.06/1'],
      ['Sign · result unknown', 'M05.07/1'],
      ['Simulate confirmed failure', 'M05.06/1']
    ], primaryTarget, primary));
  }
  for (const [label, target] of Object.entries(screen.links)) {
    if (label !== screen.button) controls.append(action(label, target));
  }
  if (step === journey.screens.length) controls.append(action('重看此旅程', journey.id + '/1'));
  scene.append(controls);

  const acceptance = element('section', null, 'panel compact stack prototype-screen');
  acceptance.append(element('h3', '目标与验收'), element('p', journey.goal), element('p', journey.accept));
  acceptance.append(element('small', journey.source, 'muted'));
  body.replaceChildren(scene, acceptance);
  if (screen.shot) body.append(evidence(screen,journey));
}

const parents = new Map();
for (const journey of journeys) {
  const parent = journey.id.split('.')[0];
  if (!parents.has(parent)) {
    const group = document.createElement('optgroup');
    group.label = parent;
    parents.set(parent, group);
    select.append(group);
  }
  const option = element('option', journey.id + ' · ' + journey.title);
  option.value = journey.id;
  parents.get(parent).append(option);
}
select.addEventListener('change', () => { location.hash = select.value + '/1'; });
window.addEventListener('hashchange', draw);
draw();
