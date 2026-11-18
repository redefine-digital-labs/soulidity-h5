import { execFileSync } from 'node:child_process'
import { cp } from 'node:fs/promises'
import { build } from 'esbuild'
import { buildJourneys } from './journeys/build.mjs'
await build({
  entryPoints: ['src/main.jsx'],
  bundle: true,
  format: 'esm',
  jsx: 'automatic',
  alias: { '@/lib/utils/cn': './src/vendor/cn.ts', 'next/link': './src/product-router.jsx', 'next/navigation': './src/product-router.jsx' },
  define: { 'process.env.NODE_ENV': '"production"' },
  outfile: 'dist/app.js',
  logLevel: 'info',
  minify: true,
})

execFileSync('node_modules/.bin/tailwindcss', ['-i','src/theme.css','-o','dist/theme.css','--minify'], { stdio:'inherit' })

await buildJourneys()
await cp('docs/slot-integration', 'dist/slot-audit', {
  recursive: true,
  filter: path => !/\.(?:mjs|cjs|md|json)$/.test(path),
})

await cp('docs/item-custody', 'dist/item-custody', {
  recursive: true,
  filter: path => !/\.(?:mjs|cjs|md|json)$/.test(path),
})
