/**
 * Genera la imagen Open Graph y los iconos PNG a partir del SVG de marca.
 *
 * Uso:
 *   pnpm make:images
 *
 * Requiere Microsoft Edge y que exista public/assets/screens/history.webp
 * (lo genera `pnpm shots`).
 */

import { mkdir } from 'node:fs/promises'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import puppeteer from 'puppeteer-core'

const EDGE =
  process.env.EDGE_PATH || 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
const root = process.cwd()
const assets = path.join(root, 'public', 'assets')
await mkdir(assets, { recursive: true })

const browser = await puppeteer.launch({
  executablePath: EDGE,
  headless: true,
  args: ['--no-sandbox', '--disable-gpu', '--font-render-hinting=none'],
})

// ------------------------------------------------------------------ Open Graph
const og = await browser.newPage()
await og.setViewport({ width: 1200, height: 630, deviceScaleFactor: 1 })
await og.goto(pathToFileURL(path.join(root, 'scripts', 'og-card.html')).href, {
  waitUntil: 'networkidle0',
})
await og.evaluate(() => document.fonts.ready)
await og.screenshot({ path: path.join(assets, 'og.png') })
await og.close()
console.log('ok assets/og.png (1200 × 630)')

// ----------------------------------------------------------------------- iconos
function mark(size) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="${size}" height="${size}">
    <rect x="2.5" y="11" width="3.6" height="10" rx="1.8" fill="#16140f"/>
    <rect x="9.2" y="4.5" width="3.6" height="23" rx="1.8" fill="#b0472a"/>
    <rect x="15.9" y="8.5" width="3.6" height="15" rx="1.8" fill="#16140f"/>
    <rect x="22.6" y="13" width="3.6" height="6" rx="1.8" fill="#16140f"/>
  </svg>`
}

async function icon(size, file, withBackground = false) {
  const page = await browser.newPage()
  await page.setViewport({ width: size, height: size, deviceScaleFactor: 1 })

  const inner = withBackground
    ? `<div style="width:${size}px;height:${size}px;display:flex;align-items:center;justify-content:center;background:#f2ede3">${mark(Math.round(size * 0.68))}</div>`
    : mark(size)

  await page.setContent(
    `<style>html,body{margin:0;padding:0;background:${withBackground ? '#f2ede3' : 'transparent'};overflow:hidden}</style>${inner}`,
    { waitUntil: 'load' },
  )
  await page.screenshot({
    path: path.join(assets, file),
    omitBackground: !withBackground,
  })
  await page.close()
  console.log(`ok assets/${file} (${size} × ${size})`)
}

await icon(512, 'icon-512.png')
await icon(192, 'icon-192.png')
await icon(180, 'apple-touch-icon.png', true)

await browser.close()
