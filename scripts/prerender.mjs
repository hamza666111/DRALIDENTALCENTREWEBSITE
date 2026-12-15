/**
 * Pre-renders every page of the built site to static HTML.
 *
 * Run after `vite build` (the `build` script does both). It builds src/entry-server.tsx for
 * Node, renders each page, and writes dist/<page>/index.html with the page's own title,
 * description, canonical link, Open Graph tags and JSON-LD, plus dist/404.html.
 * The browser then loads the app and takes over as before.
 *
 * Usage: node scripts/prerender.mjs [outDir]   (default: dist)
 */
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { build } from 'vite'

const outDir = path.resolve(process.argv[2] || 'dist')
const ssrDir = path.resolve('.ssr-build')

await build({
  logLevel: 'warn',
  build: { ssr: 'src/entry-server.tsx', outDir: ssrDir, emptyOutDir: true, minify: false },
})

const entry = fs.readdirSync(ssrDir).find((f) => /^entry-server\.(m?js)$/.test(f))
const mod = await import(pathToFileURL(path.join(ssrDir, entry)).href)
await mod.prepare()

const template = fs.readFileSync(path.join(outDir, 'index.html'), 'utf8')

function page(urlPath) {
  const body = mod.render(urlPath)
  return template
    .replace('<html lang="en">', '<html lang="en" data-prerendered>')
    // The template's generic title/description/robots are replaced by the page's own.
    .replace(/\s*<title>[\s\S]*?<\/title>/, '')
    .replace(/\s*<meta name="description"[^>]*>/, '')
    .replace(/\s*<meta name="robots"[^>]*>/, '')
    .replace('</head>', `  ${mod.head(urlPath)}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${body}</div>`)
}

let count = 0
for (const p of mod.paths()) {
  const file = p === '/' ? path.join(outDir, 'index.html') : path.join(outDir, p, 'index.html')
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, page(p))
  count++
}
// Static hosts serve this for unknown addresses.
fs.writeFileSync(path.join(outDir, '404.html'), page('/__not-found__/'))

fs.rmSync(ssrDir, { recursive: true, force: true })
console.log(`Pre-rendered ${count} pages and 404.html into ${path.relative(process.cwd(), outDir) || outDir}`)
