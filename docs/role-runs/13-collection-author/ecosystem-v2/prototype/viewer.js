const element = id => document.getElementById(id);
const flowSelect = element('flow');
const stepSelect = element('step');
const allowed = Object.keys(flows);
const defaultFlow = allowed[0];

function selectOption(label, value) {
  return new Option(label, value);
}

function stepLink(text, flowId, stepNumber, primary = false) {
  const anchor = document.createElement('a');
  anchor.href = '#' + flowId + '/' + stepNumber;
  anchor.textContent = text;
  if (primary) anchor.className = 'primary';
  return anchor;
}

for (const [key, [name]] of Object.entries(flows)) {
  flowSelect.add(selectOption(key + ' · ' + name, key));
}
flowSelect.addEventListener('change', () => { location.hash = flowSelect.value + '/1'; });
stepSelect.addEventListener('change', () => { location.hash = flowSelect.value + '/' + stepSelect.value; });

function render(focus) {
  const [requested, rawStep] = location.hash.slice(1).split('/');
  const id = allowed.includes(requested) ? requested : defaultFlow;
  const [name, premise, result, path] = flows[id];
  const number = Number(rawStep) || 1;
  const step = Math.max(1, Math.min(path.length, Math.trunc(number)));
  const [key, action, follow] = path[step - 1];
  const [file, title, description, kind] = screens[key];
  document.querySelector('main').dataset.scene = id + '/' + step;
  flowSelect.value = id;
  stepSelect.replaceChildren(...path.map(([key], index) => selectOption((index + 1) + ' · ' + screens[key][1], index + 1)));
  stepSelect.value = step;
  element('title').textContent = id + ' · ' + name + ' · ' + step + '/' + path.length;
  element('premise').textContent = premise;
  element('result').textContent = '完成读回 · ' + result;
  element('next-action').textContent = '本屏操作 · ' + action;
  const controls = element('controls');
  controls.replaceChildren();
  if (step > 1) controls.append(stepLink('← 上一步', id, step - 1));
  if (step < path.length) controls.append(stepLink('下一屏 · ' + screens[path[step][0]][1], id, step + 1, true));
  if (follow) {
    const [followId, followStep = '1'] = follow.split('/');
    controls.append(stepLink('接续 ' + followId + ' · ' + flows[followId][0], followId, followStep, true));
  }
  if (step > 1) controls.append(stepLink('回本情境起点', id, 1));
  element('caption').textContent = (kind === 'design' ? '设计补图 · 未集成' : '05c0cea H5 实测画面 · 共用布局按本屏操作核对象') + ' · ' + title + ' · ' + description;
  const source = (kind === 'design' ? './design/' : '../screens/') + file + '.png';
  element('original').href = source;
  element('visual').src = source;
  element('visual').alt = title + '。' + description;
  if (focus) {
    window.scrollTo(0, 0);
    element('title').focus({preventScroll:true});
  }
}

window.addEventListener('hashchange', () => render(true));
render(false);
