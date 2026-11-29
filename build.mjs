import { build, context } from 'esbuild'
import { cp, mkdir, writeFile } from 'node:fs/promises'
import { skillsCSV } from './src/evidence.js'
import { fileURLToPath } from 'node:url'

process.chdir(fileURLToPath(new URL('.', import.meta.url)))
await mkdir('dist/licenses', { recursive: true })
await Promise.all([
  writeFile('dist/repository-skills.csv', skillsCSV()),
  cp('index.html', 'dist/index.html'),
  cp('assets', 'dist/assets', { recursive: true }),
  ...[
    '@fontsource-variable/dm-sans',
    '@fontsource/ibm-plex-mono',
    '@fontsource/noto-serif-bengali',
  ].map((font) =>
    cp(
      'node_modules/' + font + '/LICENSE',
      'dist/licenses/' + font.split('/')[1] + '.txt',
    ),
  ),
])
const options = {
  entryPoints: ['src/main.jsx'],
  bundle: true,
  jsx: 'automatic',
  format: 'iife',
  outfile: 'dist/app.js',
  loader: { '.woff2': 'file', '.woff': 'file' },
  assetNames: 'assets/[name]-[hash]',
  define: { 'process.env.NODE_ENV': '"production"' },
  minify: true,
  logLevel: 'info',
}
if (process.argv.includes('--serve')) {
  const ctx = await context(options)
  await ctx.watch()
  const { port } = await ctx.serve({ host: '127.0.0.1', servedir: 'dist' })
  console.log('Portfolio preview: http://127.0.0.1:' + port)
} else {
  await build(options)
}
