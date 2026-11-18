import {spawnSync} from 'node:child_process'
import {createHash} from 'node:crypto'
import {cp, mkdir, mkdtemp, readFile, writeFile} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {dirname,join,resolve} from 'node:path'
import {fileURLToPath} from 'node:url'
import {createNativeTestGraph,verifyNativeTestGraph} from '../../../scripts/native-soul-test-graph.mjs'

const here=dirname(fileURLToPath(import.meta.url))
const [pairedPath,suiPath,suite='native_wardrobe_pack_gift_v1']=process.argv.slice(2)
if (!['native_wardrobe_pack_gift_v1','direct_uploaded_wardrobe_v1'].includes(suite)) throw Error('Unknown wardrobe suite')
if(!pairedPath || !suiPath) throw Error('Usage: node run-wardrobe-pack-gift.mjs <paired Soulidity root> <Sui CLI>')
const temp=await mkdtemp(join(tmpdir(),'soul-native-gift-'))
await mkdir(join(temp,'full/tests'),{recursive:true})
await cp(join(here,'smoke'),join(temp,'smoke'),{recursive:true})
await cp(join(here,'full/sources'),join(temp,'full/sources'),{recursive:true})
await cp(join(here,'full/tests',suite+'.move'),join(temp,'full/tests',suite+'.move'))
const graph=await createNativeTestGraph({animacraftRoot:resolve(here,'../../..'),soulidityRoot:resolve(pairedPath),harnessRoot:temp})
await verifyNativeTestGraph(graph)
const version=spawnSync(suiPath,['--version'],{encoding:'utf8'}).stdout.trim()
const args=['move','test','--path',graph.harnesses.full.destination,suite]
console.log(JSON.stringify({directory:graph.directory,version,args}))
const run=spawnSync(suiPath,args,{encoding:'utf8',timeout:600000,maxBuffer:20*1024*1024})
const output=run.stdout+'\n'+run.stderr
await writeFile(join(graph.directory,'gift.log'),output)
await verifyNativeTestGraph(graph)
const sha=bytes=>createHash('sha256').update(bytes).digest('hex')
await writeFile(join(graph.directory,'gift-result.json'),JSON.stringify({version,suiSha256:sha(await readFile(suiPath)),args,exitCode:run.status,outputSha256:sha(output),verifiedSources:true},null,2))
console.log(output)
process.exitCode=run.status ?? 1
