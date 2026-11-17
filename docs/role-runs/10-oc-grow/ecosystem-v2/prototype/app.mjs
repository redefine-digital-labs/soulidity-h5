import { actors, cases, families, soul } from './cases.mjs'

const byId = new Map(cases.map(item => [item.id, item]))
const $ = id => document.getElementById(id)
const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({
  '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;',
})[char])
const asset = name => 'assets/' + name
const figureFiles = { amber:'signal-amber.png', teal:'signal-teal.png' }
const tag = (label,active=false) => '<span class="atlas-tag'+(active?' active':'')+'">'+esc(label)+'</span>'
const btnClass = primary => 'ui-button inline-flex items-center justify-center rounded-lg border px-4 py-2 text-sm '+
  (primary?'border-transparent bg-[var(--ui-action)] text-[var(--ui-action-text)]':'border-[var(--ui-border)] bg-[var(--ui-surface)] text-[var(--ui-text)]')
const message = (body,alert=false) => '<p class="atlas-note"'+(alert?' role="alert"':'')+'>'+esc(body)+'</p>'
const photo = (name,alt) => '<img src="'+asset(name)+'" alt="'+esc(alt)+'">'
const assets = { character:'soul.md', sprite:'tiny-starfarer-static.png', config:'persona-sprite-config.json', skills:'skills.zip' }
const state = { name:'Teal Patrol', memory:'Owner note · north route mapped.', showcase:'amber', published:sessionStorage.getItem('role10.showcase.look') || 'amber' }

function getRoute() {
  const [id,n] = location.hash.slice(1).split('/')
  const item = byId.get(id) || byId.get('S08.08')
  const index = Math.min(Math.max((Number(n) || 1)-1,0),item.steps.length-1)
  const withdrawn = item.id==='W14.02' && index===0 && sessionStorage.getItem('role10.showcase.withdrawn')==='true'
  return {item,index,scene:withdrawn ? byId.get('W14.03').steps[2] : item.steps[index]}
}

function rows(data) {
  return '<dl class="atlas-meta">'+data.map(([key,value])=>
    '<div><dt>'+esc(key)+'</dt><dd>'+esc(value)+'</dd></div>').join('')+'</dl>'
}

function href(item,index,dest) {
  return '#'+(dest || item.id+'/'+Math.min(index+2,item.steps.length))
}

function bar(ctx, actions=ctx.scene.actions) {
  return '<div class="row atlas-actions">'+actions.map((control,i)=>{
    const target=href(ctx.item,ctx.index,control.to)
    const className=btnClass(i===0)+(i===0?' atlas-primary':'')
    const label=esc(control.label)
    if(control.intent) return '<button type="button" class="'+className+'" data-intent="'+esc(control.intent)+'" data-next="'+target+'">'+label+'</button>'
    return '<a class="'+className+'" href="'+target+'">'+label+'</a>'
  }).join('')+'</div>'
}

function title(ctx, label) {
  return '<header class="atlas-head"><div><span class="eyebrow">'+esc(label || families[ctx.item.id.split('.')[0]][2])+'</span>'+
    '<h1>'+esc(ctx.scene.title)+'</h1></div>'+tag(ctx.scene.state.soul || soul)+'</header>'
}

function portfolio(ctx) {
  const {scene:{state:st,detail,actions}}=ctx
  const cardActions=actions.filter(a=>['Manage','Sell','Manage listing'].includes(a.label))
  return title(ctx,'ASSET PORTFOLIO')+
    '<div class="panel stack"><div class="row"><h2>Souls you hold</h2>'+tag(st.indexing?'索引待更新':'Owned',true)+'</div>'+
    message(detail)+(st.indexing?'': '<article class="panel compact atlas-owned">'+
      photo(st.artwork || 'oc-wayfinder.png','Soul 原始封面')+'<div><h3>'+esc(st.name || 'Wayfinder · Field Journal')+'</h3><p class="muted"><code>'+esc(st.soul || soul)+'</code></p>'+
      '<div class="atlas-badge-wrap">'+tag(st.origin || 'Direct create')+tag(st.listed?'Listed':'Held',true)+tag(st.disabledWardrobe?'Cover only':'Wardrobe enabled')+'</div></div>'+
      bar(ctx,cardActions)+'</article>')+bar(ctx,actions.filter(a=>!cardActions.includes(a)))+'</div>'
}

function lookup(ctx) {
  const {scene:{state:st,detail}}=ctx
  return title(ctx,'OWNED / RECOVERY')+'<div class="panel stack atlas-panel">'+message(detail,st.error)+
    '<label class="field"><span>Soul ID</span><input id="lookup-id" value="'+esc(st.input || soul)+'" autocomplete="off"></label>'+
    rows([['查询网络',st.network || 'Sui · 原回执网络'],['读取来源','以确切对象和当前控制证明为准']])+bar(ctx)+'</div>'
}

function workspace(ctx) {
  const {scene:{state:st,detail},actor}=ctx
  return '<a class="back" href="#'+esc(st.back || 'E03.01/1')+'">← My Souls</a><section class="panel asset-head">'+
    photo(st.artwork || 'oc-wayfinder.png','Soul 原始封面')+'<div class="stack">'+title(ctx,'SOUL WORKSPACE')+
    '<div class="atlas-badge-wrap">'+tag(st.origin || 'Direct create')+tag(st.listed?'Listed':st.indexing?'索引待更新':'Held',true)+
    tag(st.disabledWardrobe?'Setup available':'Permanently enabled')+'</div>'+
    rows([['State object',st.stateId || 'STATE-00102'],...(st.origin==='Animacraft'?[]:[['OC ID','OC-00102']]),
      ['当前持有人',actors[actor]],['持有期',st.epoch ?? 0],['持有证明',st.holding || '直接持有'],
      ['绑定来源',st.disabledWardrobe?'封面模式':(st.source || 'MAKER-00104 · V1 · Private source')]])+
    message(detail)+bar(ctx)+'</div></section>'
}

function portrait(look,label) {
  const overlay=figureFiles[look]
  return '<div class="atlas-portrait">'+photo('oc-wayfinder.png',label)+(overlay?photo(overlay,''):'')+'</div>'
}

function layers(ctx) {
  const {scene:{state:st,detail}}=ctx
  return title(ctx,'SET UP WARDROBE')+'<section class="panel stack">'+message(detail,st.error)+
    '<div class="atlas-looks"><figure>'+portrait('teal','固定底图和 Teal 叠层')+
    '<figcaption>800 × 800 · Layer preview</figcaption></figure><div class="stack">'+
    '<label class="field"><span>Upload base PNG</span><input type="file" accept="image/png"></label>'+
    '<label class="field"><span>Upload aligned Part PNG</span><input type="file" accept="image/png"></label>'+
    rows([['固定','Base artwork'],['可换槽','Signal overlay'],['样式','Teal signal / Amber signal'],['默认','Teal signal']])+
    bar(ctx)+'</div></div></section>'
}

function wardrobe(ctx) {
  const {scene:{state:st,detail}}=ctx
  const current=st.current || 'teal'
  const look=st.look || 'current'
  const selected=look==='current'?current:look
  const cap = look==='current'?'Current · revision '+(st.rev || 3):look==='cover'?'Original exported artwork':look==='amber'?'Amber Archive · rev 2':'Teal Patrol · rev 3'
  const options = [['cover','View original export'],['current','View current appearance']]
  if(!st.empty&&!st.locked) {
    options.push(['amber',st.final?'Amber Field Notes · rev 2':'Amber Archive · rev 2'])
    if(!st.one&&!st.final) options.push(['teal',state.name+' · rev 3'])
  }
  return title(ctx,'UPLOADED LAYERS · WARDROBE')+'<section class="panel stack">'+
    '<div class="row"><h2>Current equipped appearance</h2><span class="spacer"></span>'+
    tag('Equipment revision '+(st.rev || 3),true)+'</div>'+message(detail)+
    '<div class="row atlas-options" aria-label="外观视图">'+options.map(([k,label])=>
      '<button class="atlas-tab" type="button" data-look="'+k+'" aria-pressed="'+(look===k)+'">'+esc(label)+'</button>').join('')+'</div>'+
    '<div class="atlas-looks"><figure>'+portrait(selected,cap)+'<figcaption id="look-label">'+esc(cap)+'</figcaption>'+(st.trial?portrait(st.trial,'未保存试穿')+'<figcaption>Try-on · Unsaved preview</figcaption>':'')+'</figure>'+
    '<div class="stack"><section class="panel compact stack"><div class="row"><h3>Named loadouts</h3>'+
    tag(st.locked?'Locked':'Private',!st.locked)+'</div>'+
    (st.locked?'<p class="muted">Unlock with the current wallet.</p>':st.empty?'<p>No saved loadouts yet.</p>':
      rows((st.final?[['LOOK-00107','Amber Field Notes · rev 2']]:[['LOOK-00107','Amber Archive · rev 2'],...(!st.one?[['LOOK-00110',state.name+' · rev 3']]:[])])))+
    (st.save||st.rename?'<label class="field"><span>Loadout name</span><input id="loadout-name" maxlength="64" value="'+esc(st.rename?'Amber Field Notes':st.name || 'Teal Patrol')+'"></label>':'')+
    '<p id="apply-hint" class="muted" aria-live="polite"></p>'+bar(ctx)+'</section>'+
    '<div class="panel compact stack"><h3>Equipment slots</h3>'+rows([['Signal overlay',current==='amber'?'Amber signal':'Teal signal'],['Source','Private source · V1']])+'</div>'+
    '</div></div></section>'
}

function request(ctx, kind) {
  const {scene:{state:st,detail}}=ctx
  return '<div class="panel stack atlas-panel">'+title(ctx,kind==='receipt'?'RESULT / READBACK':'REVIEW REQUEST')+
    tag(st.status || (kind==='receipt'?'Readback':kind==='gate'?'Restricted':'Review'),kind!=='gate')+
    message(detail,kind==='gate')+(st.rows?rows(st.rows.map(([k,v])=>[k,k==='变更'&&ctx.item.id==='W13.01'?'仅增加引用 '+state.name:v])):'')+
    (st.look?'<div class="atlas-frame">'+portrait(st.look,'试穿预览')+'</div>':'')+bar(ctx)+
    (st.capture?'<details class="atlas-disclosure"><summary>查看 '+esc(st.capture.split('-')[0])+
      ' H5 实拍</summary><a href="../2026-11-17/'+esc(st.capture)+'.jpg"><img class="atlas-evidence" loading="lazy" src="../2026-11-17/'+
      esc(st.capture)+'.jpg" alt="'+esc(ctx.scene.title)+'的 H5 实拍"></a></details>':'')+'</div>'
}

const character = 'Wayfinder keeps a field journal and follows quiet routes through the Neon Archive.'
const memory = 'The first field note was written by the harbor beacon.'
const disclosure = (label,body,open=false) => '<details class="atlas-disclosure"'+(open?' open':'')+'><summary>'+esc(label)+'</summary><pre>'+esc(body)+'</pre></details>'

function content(ctx) {
  const {scene:{state:st,detail}}=ctx
  let result=''
  if(st.kind==='character') result=disclosure('Founding · soul.md',character,true)
  if(st.kind==='memory'&&!st.locked) {
    result=disclosure('Founding memory',memory,true)
    if(st.version) result+=disclosure('Memory · V1',state.memory,true)
  }
  if(st.kind==='recovery') result=rows([['版本目标',st.paid?'Sprite · 已购确切版本':'soul_doc · founding 0'],['原 Soul',soul],['读取',st.locked?'等待合法钱包解锁':'指定版本读回']])
  if(st.edit) result+='<label class="field"><span>New memory</span><textarea id="memory-draft" rows="4">'+esc(st.locked?'':state.memory)+'</textarea></label>'
  return title(ctx,'LIVING CONTENT')+'<div class="panel stack">'+message(detail)+
    (st.locked?tag('Protected'):tag('Scoped content',true))+result+bar(ctx)+'</div>'
}

function sprite(ctx) {
  const {scene:{state:st,detail}}=ctx
  const history=[]
  if(st.count&&!st.public) history.push(['V1',st.active==='V1'?'Owner / allowlist · Active':'Owner / allowlist · Historical'])
  if(st.count===2) history.push(['V2','Public · PNG + JSON'])
  const form=st.upload?'<div class="fields two"><label class="field"><span>Persona sprite sheet</span><input type="file" accept="image/png"></label>'+
    '<label class="field"><span>Sprite config JSON</span><input type="file" accept=".json"></label></div>'+
    '<p class="muted">'+(st.error?'配置无效或缺少匹配的 PNG。':'示例已验证 · 800 × 800 · 1 frame · '+(st.publicDraft?'Public':'Owner / allowlist')+'')+'</p>':''
  return title(ctx,'PERSONA SPRITE')+'<section class="panel stack">'+
    message(detail,st.error)+(st.active?tag('Active binding · '+st.active,true):tag(st.public?'Public version':'No active binding'))+
    form+(history.length?rows(history):'')+
    (st.sheet?'<figure class="atlas-frame">'+photo('tiny-starfarer-static.png','原 Persona Sprite 样本 · 单帧')+
      '<figcaption class="muted">tiny-starfarer-static.png · 800 × 800 · 1 frame</figcaption></figure>':'')+bar(ctx)+'</section>'
}

function skills(ctx) {
  const {scene:{state:st,detail}}=ctx
  return title(ctx,'SKILLS')+'<section class="panel stack">'+message(detail,st.error)+
    (st.upload?'<label class="field"><span>Upload skill package</span><input id="skill-file" type="file" accept=".zip"></label>'+
      '<button id="skill-sample" class="atlas-tab" type="button">Use skills.zip sample</button><p id="skill-status" class="muted" role="status">选择 ZIP 或使用原 H5 样本。</p>':'')+
    rows([['当前引用',st.current?'skills.zip':'无'],['权限',ctx.actor==='owner'?'当前持有人':'指定 Kind 读取']])+bar(ctx)+'</section>'
}

function showcase(ctx) {
  const {scene:{state:st,detail}}=ctx
  const image=st.look || (st.published ? state.published : state.showcase)
  return title(ctx,'SHOWCASE · DESIGN')+'<section class="panel stack">'+message(detail)+
    '<div class="atlas-looks"><figure>'+portrait(image,'选定公开视觉快照')+
    '<figcaption>'+esc(st.draft?'选定的公开素材 · 草稿':'已选展示素材 · 固定快照')+'</figcaption></figure>'+
    '<div class="stack">'+rows([['Asset',soul],['Source','Original character'],['Visibility',st.draft?'Preview only':'Public']])+
    (st.draft&&!st.preview?'<label class="field"><span>公开素材</span><select id="showcase-look"><option value="amber"'+(image==='amber'?' selected':'')+'>合格 Amber 视觉快照</option><option value="cover"'+(image==='cover'?' selected':'')+'>原封面</option></select></label>':'')+
    bar(ctx)+'</div></div></section>'
}

function book(key, heading, entries) {
  return '<section class="panel compact stack atlas-ledger-panel" aria-label="'+esc(key)+'"><h3>'+esc(heading)+'</h3>'+
    (entries.length?rows(entries):'<p class="muted">无</p>')+'</section>'
}

function wardrobeLedger(ctx) {
  const {scene:{state:st,detail}}=ctx
  return title(ctx,'WARDROBE')+'<section class="panel stack">'+message(detail)+
    '<div class="atlas-badge-wrap">'+tag('Permanently enabled',true)+(st.listed?tag('Listed · Read only'):'')+'</div>'+
    '<div class="atlas-looks atlas-wardrobe-layout"><figure>'+photo(st.artwork,'原始封面')+'<figcaption>Original cover</figcaption></figure>'+
    '<div class="stack">'+book('Current equipment','当前穿戴',st.worn)+
    book('Wardrobe Items','衣柜内实例',st.items)+book('Paid Packs','已购付费 Pack',st.pack?[st.pack]:[])+
    (st.walletItems?book('Wallet Items','保留在钱包',st.walletItems):'')+'</div></div>'+
    bar(ctx)+'</section>'
}

function delivery(ctx) {
  const {scene:{state:st,detail}}=ctx
  const delivery=st.delivery
  return '<div class="panel stack atlas-panel">'+title(ctx,'SOUL MARKET')+message(detail)+
    rows([['当前钱包',actors[ctx.actor]],['Release',st.source],['报价',st.price]])+
    '<section class="stack" aria-label="Soul delivery"><h2>Soul delivery</h2>'+tag('Permanently enabled',true)+
    book('Paid Packs','已购付费 Pack',delivery.pack?[delivery.pack]:[])+book('Wardrobe Items','衣柜内实例',delivery.items)+
    book('Current equipment','当前穿戴',delivery.worn)+'</section>'+bar(ctx)+'</div>'
}

const historical = new Set(['S08.03','S08.04','S08.06','S08.07','W13.04','W13.05','W13.06','W13.08','W13.09','W13.10'])
const screens={wardrobeLedger,delivery,owned:portfolio,lookup,workspace,layers,wardrobe,review:ctx=>request(ctx,'review'),gate:ctx=>request(ctx,'gate'),
  receipt:ctx=>request(ctx,'receipt'),content,sprite,skills,showcase}

function render(focus=false) {
  const {item,index,scene}=getRoute()
  const actor=scene.state.actor || item.actor
  document.title=item.id+' · '+scene.title+' · Soulidity'
  $('wallet').textContent=actors[actor]
  $('level').textContent=(historical.has(item.id)?'历史构建对照 · ':'设计原型 · ')+item.level
  $('case-select').value=item.id
  $('step-links').innerHTML=item.steps.map((state,i)=>
    '<a class="'+btnClass(false)+'" href="#'+item.id+'/'+(i+1)+'"'+(i===index?' aria-current="step"':'')+
    ' aria-label="'+esc(state.title)+'">'+(i+1)+'</a>').join('')
  $('route-info').innerHTML=rows([['入口',families[item.id.split('.')[0]][1]],['前提',item.pre],['使用结果',item.result],
    ['退出和恢复',item.recovery],['验收',item.check]])
  $('screen').dataset.scene=item.id+'/'+(index+1)
  $('screen').innerHTML=screens[scene.view]({item,index,scene,actor})
  if(focus) $('screen').focus()
}

function jump(target) {
  if(location.hash===target) render(true)
  else location.hash=target
}

for(const [id,[name]] of Object.entries(families)){
  const items=cases.filter(c=>c.id.startsWith(id+'.'))
  const optgroup=document.createElement('optgroup')
  optgroup.label=id+' · '+name
  items.forEach(c=>optgroup.append(new Option(c.id+' · '+c.title,c.id)))
  $('case-select').append(optgroup)
}
$('case-select').addEventListener('change',event=>jump('#'+event.target.value+'/1'))
$('screen').addEventListener('change',event=>{
  if(event.target.id==='showcase-look') {
    state.showcase=event.target.value
    render()
    $('showcase-look').focus({preventScroll:true})
  }
})

$('screen').addEventListener('click',event=>{
  const button=event.target.closest('button')
  if(!button) return
  if(button.id==='skill-sample') {
    $('skill-file').dataset.sample='true'
    $('skill-status').textContent='skills.zip · 原 H5 样本已选'
    return
  }
  const {scene}=getRoute()
  if(button.dataset.look) {
    const st=scene.state
    const selected=button.dataset.look
    const look=selected==='current'?st.current || 'teal':selected
    const label=button.textContent
    $('screen').querySelector('.atlas-portrait').outerHTML=portrait(look,label)
    $('look-label').textContent=label
    $('screen').querySelectorAll('[data-look]').forEach(el=>el.setAttribute('aria-pressed',el===button?'true':'false'))
    const apply=$('screen').querySelector('a[href="#W13.01/5"]')
    if(apply) {
      const usable=selected==='amber'
      apply.toggleAttribute('hidden',!usable)
      $('apply-hint').textContent=usable?'':'选中 Amber Archive 后可审阅实际差异。'
    }
    return
  }
  const intent=button.dataset.intent
  if(!intent) return
  const target=button.dataset.next
  if(intent==='lookup') {
    const value=$('lookup-id').value.trim()
    if(value!==soul) {
      jump(/^SOUL-[0-9]+$|^0x[0-9a-f]{64}$/i.test(value)?'#E03.04/3':'#E03.04/2')
      return
    }
  }
  if(intent==='memory'||intent==='name') {
    const input=$(intent==='memory'?'memory-draft':'loadout-name')
    input.setCustomValidity('')
    if(!input.value.trim()) {
      input.setCustomValidity('请填写内容后继续')
      input.reportValidity()
      return
    }
    if(intent==='memory' || !['W13.07','W13.02'].includes(getRoute().item.id)) state[intent]=input.value.trim()
  }
  if(intent==='publish') {
    state.published=state.showcase
    sessionStorage.setItem('role10.showcase.look',state.published)
    sessionStorage.removeItem('role10.showcase.withdrawn')
  }
  if(intent==='withdraw') sessionStorage.setItem('role10.showcase.withdrawn','true')
  if(intent==='upload') {
    const input=$('skill-file')
    const file=input.files[0]
    if(!file && !input.dataset.sample) {
      $('skill-status').textContent='请先选择 ZIP 或使用样本。'
      return
    }
    if(file&&!file.name.toLowerCase().endsWith('.zip')) {
      jump('#C14.02/1')
      return
    }
  }
  if(assets[intent]) {
    const file=document.createElement('a')
    file.href=asset(assets[intent])
    file.download=assets[intent]
    file.click()
  }
  jump(target)
})
document.querySelector('.skip').addEventListener('click',event=>{event.preventDefault();$('screen').focus()})
window.addEventListener('hashchange',()=>render(true))
render()
