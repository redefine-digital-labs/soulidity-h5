import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { resolve, dirname } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { runInNewContext } from 'node:vm'

const root=resolve(dirname(fileURLToPath(import.meta.url)),'..')
const { chromium }=await import(pathToFileURL(resolve('node_modules/playwright/index.mjs')))
const html=pathToFileURL(resolve(root,'index.html')).href
const scenes=runInNewContext(await readFile(resolve(root,'scenes.js'),'utf8')+'\nreplay')
const ids=scenes.map(s=>s.id)
assert.equal(new Set(ids).size,ids.length)
assert(scenes.every(s=>s.branches.every(id=>ids.includes(id))))
const coverage=await readFile(resolve(root,'coverage.md'),'utf8')
assert(ids.every(id=>coverage.includes('['+id+'](index.html#'+id+'/1)')))
const browser=await chromium.launch({...(process.env.PACK_CHROME?{executablePath:process.env.PACK_CHROME}:{}),headless:true})
const results=[]
try {
  for(const width of [1440,390]){
    const ctx=await browser.newContext({viewport:{width,height:width===1440?1000:844},isMobile:width===390,hasTouch:width===390})
    const page=await ctx.newPage()
    const errors=[],failed=[]
    page.on('pageerror',e=>errors.push(e.message))
    page.on('requestfailed',r=>failed.push(r.url()))
    let steps=0
    for(const scene of scenes){
      await page.goto(html+'#'+scene.id+'/1')
      await page.getByRole('heading',{level:1,name:scene.id+' · '+scene.title}).waitFor()
      for(let i=0;i<scene.steps.length;i++){
        await page.getByRole('heading',{level:2,name:scene.steps[i].title,exact:true}).first().waitFor()
        const frame=page.locator('.audit-capture figure img')
        if(await frame.count()){
          assert(await frame.evaluate(img=>img.decode().then(()=>img.naturalWidth>0)))
        }
        assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),scene.id+'/'+i)
        if(i+1<scene.steps.length){
          await page.getByRole('region',{name:'当前步骤'}).getByRole('link',{name:scene.steps[i+1].action,exact:true}).click()
          assert.equal(new URL(page.url()).hash,'#'+scene.id+'/'+(i+2))
        }
        steps++
      }
    }
    await page.locator('#journey-menu').selectOption('B07.02')
    await page.locator('#recipient').fill('0x'+'0'.repeat(64))
    await page.getByText('零地址不能接手。',{exact:true}).waitFor()
    await page.locator('#recipient').fill('0x'+'a'.repeat(64))
    await page.getByText('不能向自己移交。',{exact:true}).waitFor()
    await page.locator('#recipient').fill('0x'+'b'.repeat(64))
    await page.getByText(/地址格式通过/).waitFor()
    await page.getByRole('link',{name:/^B07\.01 原控制者/}).last().click()
    assert.equal(new URL(page.url()).hash,'#B07.01/1')
    await page.goto(html+'#B06.06/2')
    await page.getByText(/归档终态；无恢复入口/).waitFor()
    await page.locator('#release-state').selectOption('PAUSED')
    await page.getByText(/仅在准入有效时可恢复/).waitFor()
    if(process.env.PACK_PROTOTYPE_OUT){
      await page.locator('#release-state').selectOption('ARCHIVED')
      await page.screenshot({path:resolve(process.env.PACK_PROTOTYPE_OUT,'archive-'+width+'.jpg'),type:'jpeg',quality:87})
      await page.goto(html+(width===390?'#B01.01/4':'#B02.01/2'))
      await page.locator('.audit-capture figure img').evaluate(img=>img.decode())
      await page.screenshot({path:resolve(process.env.PACK_PROTOTYPE_OUT,'replay-'+width+'.jpg'),type:'jpeg',quality:87})
    }
    assert.deepEqual(errors,[])
    assert.deepEqual(failed,[])
    results.push({width,scenes:scenes.length,steps,allFramesLoaded:true,scopeControls:true})
    await ctx.close()
  }
} finally { await browser.close() }
console.log(JSON.stringify(results,null,2))
