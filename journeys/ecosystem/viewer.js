const byId = id => document.getElementById(id)
const link = (label, href) => Object.assign(document.createElement('a'), { textContent:label, href })
const route = path => '../../#' + path

try {
  const response = await fetch('./catalog.json')
  if (!response.ok) throw new Error('Missing catalog')
  const { roles, axes, levels } = await response.json()
  const cases = roles.flatMap(role => role.paths.map(path => ({ role,path })))
  const search = byId('search')
  const group = byId('group')
  const results = byId('results')
  const directory = byId('directory')
  for (const value of new Set(roles.map(role => role.group))) group.add(new Option(value))
  const address = (path, step = 1) => '#' + path.id + '/' + step
  const assign = (id,value) => { byId(id).textContent = value }
  const showLink = (id, href) => {
    const element = byId(id)
    element.hidden = !href
    if (href) element.href = href
  }

  function show() {
    const words = search.value.toLowerCase().trim().split(/\s+/).filter(Boolean)
    const matches = cases.filter(({role,path}) => {
      const searchable = [path.id, path.title, role.title, role.asset, role.goal, ...Object.values(path.state), path.boundary].join(' ').toLowerCase()
      return (!group.value || role.group === group.value) && words.every(word => searchable.includes(word))
    })
    const activeId = location.hash.slice(1).split('/')[0]
    const selected = matches.find(({path}) => path.id === activeId) || matches[0]
    results.replaceChildren(...matches.map(({path}) => {
      const result = link(path.id + ' · ' + path.title,address(path))
      if (selected?.path === path) result.setAttribute('aria-current','true')
      return result
    }))
    assign('count',matches.length + ' 个情境')
    byId('detail').hidden = !selected
    if (!selected) return
    const { role,path } = selected
    const requested = Number(location.hash.split('/')[1])
    const index = Number.isInteger(requested) && requested >= 1 && requested <= path.steps.length ? requested - 1 : 0
    const step = path.steps[index]
    assign('kicker',path.id + ' · ' + levels[role.level])
    assign('title',path.title)
    assign('goal',role.goal)
    assign('entry-reference',role.entry.reference || role.entry.label || '')
    showLink('open',role.entry.route && route(role.entry.route))
    showLink('handoff',role.entry.directory && '../index.html#' + role.entry.directory)
    assign('step-title',(index + 1) + ' / ' + path.steps.length + ' · ' + step.title)
    assign('action',step.action)
    assign('after',step.after)
    showLink('step-link',step.route && route(step.route))
    byId('proof').hidden = !step.image
    if (step.image) byId('screenshot').src = step.image
    else byId('screenshot').removeAttribute('src')
    byId('step-navigation').replaceChildren(...path.steps.map((stage, i) => {
      const stepLink = link(stage.title,address(path,i + 1))
      if (i === index) stepLink.setAttribute('aria-current','step')
      return stepLink
    }))
    byId('state').replaceChildren(...Object.entries(axes).map(([key,label]) => {
      const field = document.createElement('div')
      const term = document.createElement('dt')
      const value = document.createElement('dd')
      term.textContent = label
      value.textContent = path.state[key]
      field.append(term,value)
      return field
    }))
    for (const field of ['boundary','recovery','acceptance']) assign(field,path[field])
    byId('sources').replaceChildren(...role.sources.map(source => Object.assign(document.createElement('li'),{textContent:source})))
  }

  search.addEventListener('input',show)
  group.addEventListener('change',show)
  window.addEventListener('hashchange',() => {
    show()
    byId('step-title').focus()
  })
  directory.hidden = false
  show()
} catch (error) {
  byId('directory').hidden = true
  byId('error').hidden = false
  console.error(error)
}
