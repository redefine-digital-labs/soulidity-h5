import { spawn } from 'node:child_process'
import { mkdtemp, readFile, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { setTimeout as delay } from 'node:timers/promises'

const [host, manifestPath, output] = process.argv.slice(2)
if (!host || !/^[a-z0-9.-]+$/i.test(host) || !manifestPath || !output) throw Error('HOST MANIFEST OUTPUT required')
const expected = JSON.parse(await readFile(manifestPath, 'utf8'))
const profile = await mkdtemp(join(tmpdir(), 'soulidity-release-get-'))
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
  '--headless', '--no-first-run', '--no-default-browser-check', '--disable-background-networking',
  '--remote-debugging-port=0', '--user-data-dir=' + profile, 'about:blank',
], { stdio: 'ignore' })
let socket, sessionId, id = 0
const pending = new Map()
function send(method, params = {}, page = true, timeout = 15000) {
  return new Promise((resolve, reject) => {
    const number = ++id
    const timer = setTimeout(() => { pending.delete(number); reject(Error('CDP timeout ' + method)) }, timeout)
    pending.set(number, { resolve: value => { clearTimeout(timer); resolve(value) },
      reject: error => { clearTimeout(timer); reject(error) } })
    socket.send(JSON.stringify({ id: number, method, params, ...(page && sessionId ? { sessionId } : {}) }))
  })
}
async function poll(read, timeout = 30000) {
  const end = Date.now() + timeout
  while (Date.now() < end) { const value = await read(); if (value) return value; await delay(150) }
  throw Error('Browser readiness timeout')
}
async function evaluate(expression, awaitPromise = false, timeout = 15000) {
  const answer = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise }, true, timeout)
  if (answer.exceptionDetails) throw Error(answer.exceptionDetails.text)
  return answer.result.value
}
const record = { observedAt: new Date().toISOString(), host,
  scope: 'Anonymous GET in isolated Chromium with credentials omitted. No wallet, signing or state changes.', passed: false }
try {
  const port = (await poll(() => readFile(join(profile, 'DevToolsActivePort'), 'utf8').catch(() => null))).split('\n')[0]
  const endpoint = await fetch('http://127.0.0.1:' + port + '/json/version').then(r => r.json())
  socket = new WebSocket(endpoint.webSocketDebuggerUrl)
  await Promise.race([new Promise((resolve, reject) => { socket.addEventListener('open', resolve); socket.addEventListener('error', reject) }),
    delay(12000).then(() => { throw Error('Websocket connection timeout') })])
  socket.addEventListener('message', event => {
    const response = JSON.parse(event.data), task = pending.get(response.id)
    if (!task) return
    pending.delete(response.id)
    if (response.error) task.reject(Error(response.error.message)); else task.resolve(response.result)
  })
  const { targetId } = await send('Target.createTarget', { url: 'about:blank' }, false)
  ;({ sessionId } = await send('Target.attachToTarget', { targetId, flatten: true }, false))
  await send('Page.enable')
  await send('Page.navigate', { url: 'https://' + host + '/' })
  await poll(() => evaluate(`location.origin === ${JSON.stringify('https://' + host)} && document.readyState !== 'loading'`))
  Object.assign(record, await evaluate(`(async () => {
    const expected = ${JSON.stringify(expected)};
    const hash = async bytes => Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', bytes)), x => x.toString(16).padStart(2,'0')).join('');
    const get = async path => {
      const response = await fetch(path, { credentials:'omit', cache:'no-store', signal:AbortSignal.timeout(12000) });
      if (response.status !== 200) throw Error('HTTP ' + response.status + ' at ' + path);
      const bytes = await response.arrayBuffer();
      return { body: new TextDecoder().decode(bytes), sha256: await hash(bytes), requestId: response.headers.get('x-vercel-id') };
    };
    const entry = await get(expected.entry);
    const pages = [];
    for (let i=0; i<expected.pages.length; i+=4) {
      pages.push(...await Promise.all(expected.pages.slice(i,i+4).map(async page => {
        try {
          const html = await get(page.route);
          const actualEntry = html.body.match(/src="(\\/assets\\/[^" ]+\\.js)"/)?.[1];
          const asset = page.asset ? await get('/assets/'+page.asset) : null;
          return { route:page.route, entry:actualEntry, entryMatches:actualEntry===expected.entry, routeSha256:html.sha256,
            routeRequestId:html.requestId, ...(asset ? { asset:page.asset, assetReferenced:entry.body.includes(page.asset),
              assetSha256:asset.sha256, assetMatches:asset.sha256===page.sha256, assetRequestId:asset.requestId } : {}) };
        } catch(error) { return {route:page.route,error:String(error)}; }
      })));
    }
    return { entry:expected.entry, entrySha256:entry.sha256, entryMatches:entry.sha256===expected.entrySha256,
      entryRequestId:entry.requestId, pages, passed:entry.sha256===expected.entrySha256 && pages.every(p=>p.entryMatches && (!p.asset || p.assetMatches&&p.assetReferenced)) };
  })()`, true, 180000))
} catch (error) { record.error = String(error) }
finally {
  socket?.close()
  chrome.kill()
  await writeFile(output, JSON.stringify(record, null, 2) + '\n')
}
console.log(JSON.stringify({ host, passed: record.passed, count: record.pages?.length, error: record.error }))
if (!record.passed) process.exitCode = 1
