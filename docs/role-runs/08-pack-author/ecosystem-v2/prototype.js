const byId = Object.fromEntries(replay.map(s=>[s.id,s]))
const nav = document.querySelector('#journey-links')
const select = document.querySelector('#journey-menu')
const main = document.querySelector('main')
const text = value => String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const h = (id,i=1) => '#' + id + '/' + i
const a = (label,href,kind='secondary') => '<a class="btn '+kind+'" href="'+href+'">'+text(label)+'</a>'
for(const [group,name] of Object.entries(groups)){
  const scenes=replay.filter(s=>s.id.startsWith(group+'.'))
  const opt=document.createElement('optgroup')
  opt.label=group+' · '+name
  const details=document.createElement('details')
  details.innerHTML='<summary>'+text(opt.label)+'</summary>'
  for(const s of scenes){
    opt.append(new Option(s.id+' · '+s.title,s.id))
    details.insertAdjacentHTML('beforeend','<a href="'+h(s.id)+'">'+text(s.id+' '+s.title)+'</a>')
  }
  select.append(opt)
  nav.append(details)
}
select.addEventListener('change',()=>{location.hash=h(select.value)})
function render(){
  const [id,stepText]=location.hash.slice(1).split('/')
  const scene=byId[id]||byId['B02.06']
  const n=Math.max(1,Math.min(scene.steps.length,Math.trunc(Number(stepText))||1))
  const step=scene.steps[n-1]
  const next=scene.steps[n]
  select.value=scene.id
  for(const el of nav.querySelectorAll('a')){
    if(el.hash===h(scene.id)){
      el.setAttribute('aria-current','page')
      el.closest('details').open=true
    } else el.removeAttribute('aria-current')
  }
  const src=step.frame?'screens/'+step.frame+'.jpg':''
  const mobileFrame = /^(m|x390-|paid-390-)/.test(step.frame)
  const frame=src?
    '<figure><div class="capture-window" tabindex="0" aria-label="可滚动原界面截图"><img class="'+(mobileFrame?'mobile-frame':'')+'" src="'+src+'" alt="'+text(step.title)+'"></div><figcaption>'+
    (step.frame.startsWith('b')?'已发布 H5 · 历史回放':step.frame.startsWith('paid-') ? '08 角色构建 f53147b · '+(mobileFrame?'390':'1440')+' px' : step.frame.startsWith('x') ? '集成构建 7ec8ccf · '+(mobileFrame?'390':'1440')+' px' : mobileFrame?'候选 H5 · 390 px':'候选 H5 · 1440 px')+
    ' · <a href="'+src+'" target="_blank" rel="noopener">查看原始截图 ↗</a></figcaption></figure>'
    : design(scene,step,n)
  const control='<section class="audit-controls panel" aria-label="当前步骤"><span class="audit-caption">步骤 '+n+' / '+scene.steps.length+'</span><h2>'+text(step.title)+'</h2><p>'+text(step.effect)+'</p>'+
    (next?a(next.action,h(scene.id,n+1),'primary'):'<p class="audit-muted">本分支结束。可继续下方关联分支。</p>')+
    (n>1?a('返回上一步',h(scene.id,n-1)):'')+'</section>'
  main.innerHTML='<span class="audit-badge" data-tier="'+scene.tier+'">'+text(tiers[scene.tier])+'</span><h1 tabindex="-1">'+text(scene.id+' · '+scene.title)+'</h1>'+
    '<details class="audit-meta-details" '+(innerWidth>620?'open':'')+'><summary>查看钱包、前置与入口</summary><div class="audit-meta">'+[['当前钱包 / 角色',scene.actor],['前置 / 对象',scene.pre],['入口',scene.entry]].map(([k,v])=>'<div class="panel"><span class="audit-caption">'+k+'</span><p>'+text(v)+'</p></div>').join('')+'</div></details>'+
    '<nav class="audit-steps" aria-label="本场景步骤">'+scene.steps.map((s,i)=>'<a class="btn" href="'+h(scene.id,i+1)+'" '+(i+1===n?'aria-current="step"':'')+'>'+text((i+1)+'. '+s.title)+'</a>').join('')+'</nav>'+
    '<div class="audit-stage"><section class="audit-capture panel" aria-label="证据或范围面板">'+frame+'</section>'+control+'</div>'+
    '<section class="audit-note panel"><div><h3>预期结果</h3><p>'+text(scene.result)+'</p></div><div><h3>验收点</h3><p>'+text(scene.accept)+'</p></div>'+
    (scene.branches.length?'<div><h3>继续其他分支</h3><div class="audit-branches">'+scene.branches.map(b=>a(b+' '+byId[b].title,h(b))).join('')+'</div></div>':'')+'</section>'
  if(scene.id==='B07.02') initRecipient()
  if(scene.id==='B09.01'||scene.id==='B06.05'||scene.id==='B06.06') initLifecycle(scene.id)
}
function design(scene,step,n){
  const native=scene.tier==='N'||scene.tier==='S'
  const recipient=scene.id==='B07.02'
  const state=['B09.01','B06.05','B06.06'].includes(scene.id)
  return '<section class="audit-scope" aria-label="范围演示"><div class="audit-scope-head"><img class="scope-art" src="assets/gear-c.png" alt="原版 Expedition Gear C 图层"><div><span class="audit-badge" data-tier="'+scene.tier+'">'+
    (native?'待接入 · 只读原型':'模型 / 操作说明 · 非实机截图')+'</span><h2>'+text(step.title)+'</h2><p class="audit-muted">Pack release / Gear</p></div></div><div class="panel"><p>'+text(step.effect)+'</p></div>'+
    (native?'<div class="panel"><h3>验收需读取的对象</h3><p>Pack ID · Maker ID / 版本 · PackAdminCap · 当前 owner / epoch'+
    (scene.id==='B07.03'?' · 交易对象与资金流':' · 原回执 / 精确钱包')+'</p><small>保留原 Gear 图层供定位。此处没有连接钱包、提交交易或生成成功回执。</small></div>':'')+
    (recipient?'<div class="panel"><label for="recipient">输入模拟接收地址</label><input id="recipient" placeholder="0x…（64 位十六进制）" autocomplete="off" spellcheck="false"><output id="design-output" for="recipient"></output><small>示例当前 owner 为 0x 后接 64 个 a。</small></div>':'')+
    (state?'<div class="panel"><label for="release-state">选择要检查的发布状态</label><select id="release-state"><option>ACTIVE</option><option>PAUSED</option><option>ARCHIVED</option></select><output id="design-output" for="release-state"></output></div>':'')+
    (scene.id==='B07.01'&&n===2?'<div class="panel"><h3>移交评审</h3><p>接收地址须独立确认。当前 Cap 与 owner epoch 应由链上读回；此原型未准备实际收件钱包。</p></div>':'')+
    '</section>'
}
function initRecipient(){
  const input=main.querySelector('#recipient')
  const out=main.querySelector('#design-output')
  const update=()=>{
    const v=input.value.trim().toLowerCase()
    out.textContent=!v?'待输入接收地址。':!/^0x[a-f0-9]{64}$/.test(v)?'地址格式不符。':
      v==='0x'+'0'.repeat(64)?'零地址不能接手。':v==='0x'+'a'.repeat(64)?'不能向自己移交。':
      '地址格式通过；仍需当前 owner、Cap 与 epoch，原型不发起签名。'
  }
  input.addEventListener('input',update);update()
}
function initLifecycle(id){
  const state=main.querySelector('#release-state')
  const out=main.querySelector('#design-output')
  const update=()=>{
    out.textContent={
      ACTIVE:'准入有效时可新领取、选样和证明；当前 Cap 可暂停或归档。',
      PAUSED:'停止新领取、选样和证明；仅在准入有效时可恢复；也可归档。',
      ARCHIVED:'归档终态；无恢复入口。已发 Pass / 历史回执须与新使用分开读回。'
    }[state.value]+' 控制移交可另行验收。'
  }
  state.value=id==='B06.06'?'ARCHIVED':id==='B06.05'?'PAUSED':'ACTIVE'
  state.addEventListener('change',update);update()
}
window.addEventListener('hashchange',()=>{
  render()
  main.querySelector('h1').focus({preventScroll:true})
  window.scrollTo(0,0)
})
render()
