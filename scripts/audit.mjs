import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

const dir = 'docs/.vitepress/dist'
const pages = readdirSync(dir, { recursive: true }).filter(f => f.endsWith('.html') && f !== '404.html')
const broken = new Set()
let links = 0
for (const page of pages) {
  const html = readFileSync(join(dir, page), 'utf8')
  const base = new URL(page.replace(/index\.html$/, ''), 'https://hapi.io.nexus/')
  for (const [, raw] of html.matchAll(/<(?:a|img|link|script)\b[^>]*?\s(?:href|src)="([^"]+)"/g)) {
    const url = new URL(raw, base)
    if (url.origin !== base.origin) continue
    links++
    const path = join(dir, decodeURIComponent(url.pathname))
    const target = url.pathname.endsWith('/') ? join(path, 'index.html') : existsSync(path) ? path : `${path}.html`
    if (!existsSync(target) || (url.hash && !readFileSync(target, 'utf8').includes(`id="${decodeURIComponent(url.hash.slice(1))}"`))) {
      broken.add(`${page} → ${raw}`)
    }
  }
}
for (const issue of broken) console.error(issue)
console.log({ pages: pages.length, links, broken: broken.size })
if (broken.size || pages.length < 11) process.exitCode = 1
