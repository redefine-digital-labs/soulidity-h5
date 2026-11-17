export const axes = {
  actor: '主体与权限',
  ownership: '所有权',
  lifecycle: '对象生命周期',
  eligibility: '资格与付费',
  usage: '使用与锁定',
  version: '来源与版本',
  authority: '交易与授权',
  result: '成功、失败与恢复',
}

export const levels = {
  h5: 'H5 实际操作',
  candidate: '源码或候选',
  rehearsal: '原应用离线演练',
  design: '设计走查',
}

export function screen(title, action, after, evidence = {}) {
  return { title, action, after, ...evidence }
}

export function path(id, title, state, steps, boundary, recovery, acceptance) {
  return { id, title, state, steps, boundary, recovery, acceptance }
}

export function role({ id, title, group, asset, level, entry, goal, sources, state, paths }) {
  return {
    id, title, group, asset, level, entry, goal, sources,
    paths: paths.map(item => ({ ...item, id: id + '.' + item.id, state: { ...state, ...item.state } })),
  }
}
