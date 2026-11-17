import { createHash } from 'node:crypto'
import { access, copyFile, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises'
import { dirname, extname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { imageLabels, roles, verification } from './catalog.mjs'

import { axes, levels } from '../docs/role-runs/integration/ecosystem-v2/schema.mjs'
import { handoffRoles } from '../docs/role-runs/integration/ecosystem-v2/handoffs.mjs'
import { communityRoles } from '../docs/role-runs/integration/ecosystem-v2/community.mjs'
import { externalRoles } from '../docs/role-runs/integration/ecosystem-v2/external.mjs'

const ecosystemRoles = [...handoffRoles,...communityRoles,...externalRoles]
const source = dirname(fileURLToPath(import.meta.url))
const root = resolve(source, '..')
const evidenceRoot = 'docs/role-runs'
const version = '1.0.0'

const validId = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
const numberedRole = /^[0-9]{2}-/
const currentReports = new Set(['01-visitor', '03-maker', '04-player', '05-item-author', '07-wearer', '08-pack-author', '09-resale', '18-soul-seller'])
const validRoute = /^\/(?:requests|(?:so|ac)(?:\/[\w-]+)+)$/
const validImage = /^(?:round-3-prototypes|round-3-screens|prototypes|screens|integration|clarity)\/[\w.-]+\.(?:png|jpe?g|webp)$/i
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
  assert(roles.length === 17, 'Expected 17 active roles')
  await access(join(dist, 'index.html'))
  await access(join(dist, 'assets/soulidity.svg'))

  const sceneSource = await maybeRead(join(root, 'src/journey-scenes.json'))
  const scenes = sceneSource ? JSON.parse(sceneSource) : []
  assert(!sceneSource || scenes.length === roles.length, 'Expected a launch scenario for each role')
  const byRole = new Map(roles.map(role => [role.id, role]))
  const byScene = new Map(scenes.map(scene => [scene.id, scene]))
  const files = ['index.html', 'styles.css', 'viewer.js', 'wardrobe-acceptance.html', 'clarity-guide.html']
  for (const file of files) addFile(file, 'journeys/' + file)
  for (const file of ['index.html','viewer.js','ecosystem.css']) addFile('ecosystem/' + file, 'journeys/ecosystem/' + file)
  const pathIds = new Set()
  for (const role of ecosystemRoles) {
    assert(levels[role.level] && role.sources.length > 0, 'Missing evidence boundary for ' + role.id)
    assert(!role.entry.route || validRoute.test(role.entry.route), 'Invalid ecosystem entry in ' + role.id)
    assert(!role.entry.directory || byRole.has(role.entry.directory), 'Missing numbered role for ' + role.id)
    for (const path of role.paths) {
      assert(!pathIds.has(path.id) && Object.keys(axes).every(axis => path.state[axis]), 'Incomplete ecosystem path ' + path.id)
      pathIds.add(path.id)
      assert(path.steps.length > 0 && path.boundary && path.recovery && path.acceptance, 'Incomplete ecosystem journey ' + path.id)
      for (const step of path.steps) {
        assert(step.title && step.action && step.after, 'Incomplete screen in ' + path.id)
        assert(!step.route || validRoute.test(step.route), 'Invalid screen route in ' + path.id)
        if (step.image) {
          assert(/^screens\/(?:soul-pack\/)?[\w-]+\.(jpg|png)$/.test(step.image), 'Invalid ecosystem image in ' + path.id)
          const imagePath = step.image.startsWith('screens/soul-pack/')
            ? 'soul-pack/screens/' + step.image.slice('screens/soul-pack/'.length)
            : step.image
          addFile('ecosystem/' + step.image, evidenceRoot + '/integration/ecosystem-v2/' + imagePath)
        }
      }
    }
  }
  const reportLinks = []
  const readyRoles = []
  const launchWallets = { '15-memory-collaborator': 'Maker Creator' }

  let previousNumber = 0
  for (const role of roles) {
    const number = Number(role.id.slice(0, 2))
    assert(numberedRole.test(role.id) && validId.test(role.id) && number > previousNumber, 'Out-of-order role ' + role.id)
    previousNumber = number
    assert(role.name && role.goal && role.wallet && validRoute.test(role.route) && role.steps.length, 'Incomplete role ' + role.id)
    const scenario = byScene.get(role.id)
    assert(!sceneSource || (scenario?.route === role.route && scenario.walletName), 'H5 scene differs from the catalog for ' + role.id)
    const reportName = currentReports.has(role.id) ? 'current.md' : number <= 9 ? 'round-3.md' : 'journey.md'
    const reportPath = evidenceRoot + '/' + role.id + '/' + reportName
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
      const image = addEvidence(step.image.startsWith('clarity/')
        ? evidenceRoot + '/integration/clarity-20261117/public-screens/' + step.image.slice('clarity/'.length)
        : step.image.startsWith('integration/')
        ? evidenceRoot + '/integration/ecosystem-v2/soul-pack/screens/' + step.image.slice('integration/'.length)
        : evidenceRoot + '/' + role.id + '/' + step.image)
      steps.push({ ...step, image })
    }
    const startWallet = scenario?.walletName ?? launchWallets[role.id] ?? role.wallet
    readyRoles.push({ ...role, report, steps, startWallet, launchScene: scenario?.id })
  }
  await Promise.all([...packageFiles.values()].map(file => access(file)))

  await rm(destination, { recursive: true, force: true })
  await mkdir(destination, { recursive: true })
  for (const [output, input] of packageFiles) {
    const path = join(destination, output)
    await mkdir(dirname(path), { recursive: true })
    await copyFile(input, path)
  }
  const catalog = { roles: readyRoles, verification, imageLabels }
  await writeFile(join(destination, 'catalog.json'), json(catalog))
  await writeFile(join(destination, 'ecosystem/catalog.json'), json({ roles:ecosystemRoles, axes, levels }))

  const paths = await readdir(destination, { recursive: true, withFileTypes: true })
  const fileNames = paths.filter(entry => entry.isFile()).map(entry => relative(destination, join(entry.parentPath, entry.name))).sort()
  const inventory = await Promise.all(fileNames.map(async path => {
    const bytes = await readFile(join(destination, path))
    return { path, bytes: bytes.length, sha256: digest(bytes) }
  }))
  const appSha256 = digest(await readFile(join(dist, 'app.js')))
  const manifest = {
    version,
    mount: '/journeys/index.html',
    appSha256,
    catalogSha256: inventory.find(file => file.path === 'catalog.json').sha256,
    roleCount: roles.length,
    stepCount: readyRoles.reduce((count, role) => count + role.steps.length, 0),
    sceneLaunches: scenes.length,
    ecosystem: { mount:'/journeys/ecosystem/index.html', parents:ecosystemRoles.length, paths:pathIds.size },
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
