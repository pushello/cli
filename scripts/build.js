/* Copyright 2013 - 2026 Waiterio LLC */

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import esbuild from 'esbuild'

const scriptsDirectory = fileURLToPath(new URL('.', import.meta.url))
const packageDirectory = path.resolve(scriptsDirectory, '..')
const packageJson = JSON.parse(
  fs.readFileSync(path.join(packageDirectory, 'package.json'), 'utf8'),
)
const distDirectory = path.join(packageDirectory, 'dist')

fs.rmSync(distDirectory, { force: true, recursive: true })
fs.mkdirSync(distDirectory, { recursive: true })

await esbuild.build({
  entryPoints: [path.join(packageDirectory, 'index.js')],
  bundle: true,
  platform: 'node',
  target: 'node18',
  outfile: path.join(distDirectory, 'index.js'),
  format: 'esm',
  external: Object.keys(packageJson.dependencies || {}),
  minify: false,
  sourcemap: false,
})

fs.chmodSync(path.join(distDirectory, 'index.js'), 0o755)
console.log(`Built ${path.join(distDirectory, 'index.js')}`)
