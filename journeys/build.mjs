import { createHash } from 'node:crypto'
import { access, copyFile, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises'
import { dirname, extname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { imageLabels, roles, verification } from './catalog.mjs'

const source = dirname(fileURLToPath(import.meta.url))
const root = resolve(source, '..')
const evidenceRoot = 'docs/role-runs'
const version = '1.0.1'
const auditRoot = evidenceRoot + '/integrated-round-2'

const validId = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
const validRoute = /^\/(?:requests|(?:so|ac)(?:\/[\w-]+)+)$/
const validImage = /^(?:round-3-prototypes|prototypes|screens)\/[\w.-]+\.(?:png|jpe?g|webp)$/i
const allowedEvidence = /^(?:docs\/(?:role-runs|role-images)\/[\w./-]+|SOURCES\.md|ROLE-JOURNEYS\.md|v3-index\.json)$/
const safeEvidenceExtension = new Set(['.md', '.jpg', '.jpeg', '.png', '.webp', '.json', '.csv', '.zip'])
const assert = (condition, message) => { if (!condition) throw new Error(message) }
const digest = bytes => createHash('sha256').update(bytes).digest('hex')
const json = value => JSON.stringify(value, null, 2) + '\n'

async function maybeRead(path) {
  try { return await readFile(path, 'utf8') }
  catch (error) {
    if (error.code !== 'ENOENT') throw error
    return null
  }
}

export async function buildJourneys(dist = resolve(root, 'dist')) {
  const destination = resolve(dist, 'journeys')
  const packageFiles = new Map()
  const addFile = (output, input) => packageFiles.set(output, join(root, input))
  const addEvidence = input => {
    const output = 'evidence/' + input
    addFile(output, input)
    return './' + output
  }
  assert(roles.length === 18, 'Expected the 18 numbered roles')
  await access(join(dist, 'index.html'))
  await access(join(dist, 'assets/soulidity.svg'))

  const sceneSource = await maybeRead(join(root, 'src/journey-scenes.json'))
  const scenes = sceneSource ? JSON.parse(sceneSource) : []
  assert(!sceneSource || scenes.length === roles.length, 'Expected a launch scenario for each role')
  const byRole = new Map(roles.map(role => [role.id, role]))
  const byScene = new Map(scenes.map(scene => [scene.id, scene]))
  const files = ['index.html', 'styles.css', 'viewer.js']
  for (const file of files) addFile(file, 'journeys/' + file)
  const reportLinks = []
  const readyRoles = []
  const launchWallets = { '15-memory-collaborator': 'Maker Creator' }

  for (const [index, role] of roles.entries()) {
    assert(role.id.startsWith(String(index + 1).padStart(2, '0') + '-') && validId.test(role.id), 'Out-of-order role ' + role.id)
    assert(role.name && role.goal && role.wallet && validRoute.test(role.route) && role.steps.length, 'Incomplete role ' + role.id)
    const scenario = byScene.get(role.id)
    assert(!sceneSource || (scenario?.route === role.route && scenario.walletName), 'H5 scene differs from the catalog for ' + role.id)
    const reportPath = evidenceRoot + '/' + role.id + (index < 9 ? '/round-3.md' : '/journey.md')
    const reportText = await maybeRead(join(root, reportPath))
    assert(reportText, 'Missing role report ' + reportPath)
    const report = addEvidence(reportPath)
    // Keep the referenced screenshot and fixture paths relative to each report.
    for (const [, link] of reportText.matchAll(/\]\(([^()\s]+)\)/g)) {
      if (/^(?:[a-z]+:|\/|#)/i.test(link)) continue
      const path = relative(root, resolve(root, dirname(reportPath), decodeURIComponent(link.split('#')[0])))
      if (!allowedEvidence.test(path) || !safeEvidenceExtension.has(extname(path).toLowerCase())) continue
      try { await access(join(root, path)) }
      catch (error) {
        if (error.code !== 'ENOENT') throw error
        reportLinks.push({ role: role.id, path })
        continue
      }
      addEvidence(path)
    }

    const stepIds = new Set(role.steps.map(step => step.id))
    assert(stepIds.size === role.steps.length, 'Duplicate step in ' + role.id)
    const steps = []
    for (const step of role.steps) {
      const label = role.id + '/' + step.id
      assert(validId.test(step.id) && step.title && step.action && step.result, 'Incomplete step ' + label)
      assert(!step.route || validRoute.test(step.route), 'Invalid H5 route in ' + label)
      assert(step.image && validImage.test(step.image) && imageLabels[step.imageKind], 'Invalid evidence image in ' + label)
      for (const handoff of step.handoffs ?? []) {
        assert(byRole.get(handoff.to)?.steps.some(target => target.id === handoff.at), 'Missing handoff target in ' + label)
        assert(handoff.label && handoff.note && (!handoff.route || validRoute.test(handoff.route)), 'Incomplete handoff in ' + label)
      }
      const image = addEvidence(evidenceRoot + '/' + role.id + '/' + step.image)
      steps.push({ ...step, image })
    }
    const startWallet = scenario?.walletName ?? launchWallets[role.id] ?? role.wallet
    readyRoles.push({ ...role, report, steps, startWallet, launchScene: scenario?.id })
  }
  const appSha256 = digest(await readFile(join(dist, 'app.js')))
  const freeze = await maybeRead(join(root, auditRoot, 'freeze.json'))
  const audit = freeze && JSON.parse(freeze)
  let verificationReport
  if (audit?.fingerprints.app === appSha256 &&
      audit.fingerprints.theme === digest(await readFile(join(dist, 'theme.css')))) {
    const result = JSON.parse(await readFile(join(root, auditRoot, 'product-round-2.json'), 'utf8'))
    const passed = new Set(result.results.flatMap(group => group.roles)
      .filter(role => role.status === 'pass').map(role => role.id))
    assert(result.commit === audit.commit && result.fingerprints.app === appSha256 &&
      result.fingerprints.theme === audit.fingerprints.theme &&
      roles.every(role => passed.has(role.id)), 'Second-round verification record is incomplete')
    addFile('audit.html', 'journeys/audit.html')
    for (const file of await readdir(join(root, auditRoot))) {
      if (safeEvidenceExtension.has(extname(file))) addEvidence(auditRoot + '/' + file)
    }
    verificationReport = './audit.html'
  }

  await Promise.all([...packageFiles.values()].map(file => access(file)))

  await rm(destination, { recursive: true, force: true })
  await mkdir(destination, { recursive: true })
  for (const [output, input] of packageFiles) {
    const path = join(destination, output)
    await mkdir(dirname(path), { recursive: true })
    await copyFile(input, path)
  }
  const catalog = {
    roles: readyRoles,
    verification: verificationReport ? '第二轮复验通过' : verification,
    verificationReport,
    imageLabels,
  }
  await writeFile(join(destination, 'catalog.json'), json(catalog))

  const paths = await readdir(destination, { recursive: true, withFileTypes: true })
  const fileNames = paths.filter(entry => entry.isFile()).map(entry => relative(destination, join(entry.parentPath, entry.name))).sort()
  const inventory = await Promise.all(fileNames.map(async path => {
    const bytes = await readFile(join(destination, path))
    return { path, bytes: bytes.length, sha256: digest(bytes) }
  }))
  const manifest = {
    version,
    mount: '/journeys/index.html',
    appSha256,
    catalogSha256: inventory.find(file => file.path === 'catalog.json').sha256,
    roleCount: roles.length,
    stepCount: readyRoles.reduce((count, role) => count + role.steps.length, 0),
    sceneLaunches: scenes.length,
    reportLinksOutsidePackage: reportLinks,
    files: inventory,
  }
  await writeFile(join(destination, 'manifest.json'), json(manifest))
  console.log('Journey index: ' + manifest.roleCount + ' roles, ' + manifest.stepCount + ' steps, ' + inventory.length + ' files')
  return manifest
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await buildJourneys()
}
