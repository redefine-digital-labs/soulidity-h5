import { createHash } from 'node:crypto';
import { mkdtemp, readFile, readdir } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { createNativeTestGraph, verifyNativeTestGraph } from './animacraft/scripts/native-soul-test-graph.mjs';

const directory = dirname(fileURLToPath(import.meta.url));
const [sui, previousBuild] = process.argv.slice(2);
if (!sui) throw new Error('Pass the absolute Sui CLI path');
const version = execFileSync(sui, ['--version'], { encoding: 'utf8' }).trim();
if (version !== 'sui 1.80.1-671ba71e69c7') throw new Error('Use the toolchain pinned by the release project');
let graph;
let compiled;
if (previousBuild) {
  compiled = resolve(previousBuild);
} else {
  graph = await createNativeTestGraph({
    animacraftRoot: join(directory, 'animacraft'), soulidityRoot: join(directory, 'soulidity'),
    harnessRoot: join(directory, 'animacraft/test/harness/native-soul-v8'),
  });
  const pkg = graph.packages.animacraft_v8_runtime.destination;
  execFileSync(sui, ['move', 'build', '--force', '--warnings-are-errors', '--path', pkg], { stdio: ['ignore', 'ignore', 'inherit'] });
  compiled = join(pkg, 'build/animacraft_v8_runtime/bytecode_modules');
}
const summaries = await mkdtemp(join(tmpdir(), 'custody-size-'));
execFileSync(sui, ['move', 'summary', '--bytecode', '--path', compiled, '--output-directory', summaries]);
const dependencies = new Set();
const modules = [];
for (const name of (await readdir(compiled)).filter(name => name.endsWith('.mv')).sort()) {
  const module = name.slice(0, -3);
  const bytes = await readFile(join(compiled, name));
  const matches = [];
  for (const address of await readdir(summaries, { withFileTypes: true })) {
    if (!address.isDirectory()) continue;
    const folder = join(summaries, address.name);
    if ((await readdir(folder)).includes(module + '.json')) matches.push(join(folder, module + '.json'));
  }
  if (matches.length !== 1) throw new Error('Cannot identify summary for ' + name);
  const summary = JSON.parse(await readFile(matches[0], 'utf8'));
  const types = [...Object.keys(summary.structs), ...Object.keys(summary.enums)];
  for (const dep of summary.immediate_dependencies) {
    if (dep.address !== summary.id.address) dependencies.add(dep.address);
  }
  modules.push({ module, bytecodeBytes: bytes.length, bytecodeSha256: createHash('sha256').update(bytes).digest('hex'),
    typeCount: types.length, originBytes: types.reduce((sum, type) => sum + 32 + Buffer.byteLength(module) + Buffer.byteLength(type), 0) });
}
if (graph) await verifyNativeTestGraph(graph);
const moduleMapBytes = modules.reduce((sum, m) => sum + m.bytecodeBytes + Buffer.byteLength(m.module), 0);
const linkageBytes = dependencies.size * 72;
const packageObjectBytes = 8 + moduleMapBytes + linkageBytes + modules.reduce((s, m) => s + m.originBytes, 0);
console.log(JSON.stringify({ toolchain: version, formula: 'MovePackage::size', compilerMode: 'production',
  typeAndLinkageInputs: 'sui move summary --bytecode, exact compiled production package plus dependencies',
  moduleMapBytes, modules, linkageBytes, packageObjectBytes, repositoryHardMaxBytes: 102400,
  repositoryTargetBytes: 90000, withinRepositoryHardLimit: packageObjectBytes <= 102400 }, null, 2));
if (packageObjectBytes > 90000) process.exitCode = 1;
