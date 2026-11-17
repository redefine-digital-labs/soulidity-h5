import assert from 'node:assert/strict'
import { execFile } from 'node:child_process'
import { createHash } from 'node:crypto'
import { readFileSync, writeFileSync } from 'node:fs'
import { promisify } from 'node:util'

const [host, manifestPath, output] = process.argv.slice(2)
assert(host && /^[a-z0-9.-]+$/i.test(host) && manifestPath && output,
  'Usage: node verify-deployment.mjs HOST EXPECTED_MANIFEST OUTPUT')
const manifestBytes = readFileSync(manifestPath)
const expected = JSON.parse(manifestBytes)
assert(/^\/assets\/[^/]+\.js$/.test(expected.entry))
assert(/^[a-f0-9]{64}$/.test(expected.entrySha256))
assert(Array.isArray(expected.pages) && expected.pages.length > 0)
const hash = body => createHash('sha256').update(body).digest('hex')
const run = promisify(execFile)
async function get(path) {
  const { stdout, stderr } = await run('/usr/bin/curl', ['-q', '--http2', '--silent',
    '--show-error', '--fail', '--connect-timeout', '6', '--max-time', '22',
    '--dump-header', '/dev/stderr', 'https://' + host + path], { encoding: 'buffer', maxBuffer: 24 * 1024 * 1024 })
  const headers = stderr.toString('latin1')
  assert(/^HTTP\/\S+ 200(?:\s|$)/m.test(headers), 'Expected HTTP 200 at ' + path)
  return { body: stdout, requestId: headers.match(/^x-vercel-id:\s*([^\r\n]+)/im)?.[1] ?? null }
}
async function read(path) {
  try { return await get(path) } catch { return get(path) }
}
const result = { observedAt: new Date().toISOString(), host,
  scope: 'Anonymous HTTP GET of entry, routes and route assets. No alias change, wallet or chain mutation.',
  expectedManifestSha256: hash(manifestBytes), entry: expected.entry, pages: [], passed: false }
try {
  const entry = await read(expected.entry)
  result.entrySha256 = hash(entry.body)
  result.entryMatches = result.entrySha256 === expected.entrySha256
  result.entryRequestId = entry.requestId
  const source = entry.body.toString('utf8')
  result.pages = await Promise.all(expected.pages.map(async page => {
    assert(/^\/(?!\/)/.test(page.route) && !/[?#]/.test(page.route))
    const html = await read(page.route)
    const actualEntry = html.body.toString('utf8').match(/src="(\/assets\/[^" ]+\.js)"/)?.[1]
    const asset = page.asset ? await read('/assets/' + page.asset) : null
    return { route: page.route, routeSha256: hash(html.body), entry: actualEntry,
      entryMatches: actualEntry === expected.entry,
      ...(page.asset ? { asset: page.asset, assetReferenced: source.includes(page.asset),
        assetSha256: hash(asset.body), assetMatches: hash(asset.body) === page.sha256 } : {}),
      routeRequestId: html.requestId, assetRequestId: asset?.requestId ?? null }
  }))
  result.passed = result.entryMatches && result.pages.every(page => page.entryMatches
    && (!page.asset || page.assetMatches && page.assetReferenced))
} catch (error) { result.error = String(error) }
finally {
  writeFileSync(output, JSON.stringify(result, null, 2) + '\n')
}
console.log(JSON.stringify({ host, passed: result.passed, pages: result.pages.length, error: result.error }))
if (!result.passed) process.exitCode = 1
