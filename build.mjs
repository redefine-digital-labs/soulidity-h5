import { execFileSync } from 'node:child_process'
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
