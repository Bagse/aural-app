/**
 * Captura las pantallas reales de la app para la web.
 *
 * Requisitos:
 *   1. Aural en marcha (run.bat) en http://127.0.0.1:8756
 *   2. Microsoft Edge instalado
 *
 * Uso:
 *   pnpm shots
 *   AURAL_URL=http://127.0.0.1:8757 pnpm shots   (instancia con datos de demo)
 */

import { mkdir } from 'node:fs/promises'
import path from 'node:path'
import puppeteer from 'puppeteer-core'

const EDGE =
  process.env.EDGE_PATH || 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
const APP = process.env.AURAL_URL || 'http://127.0.0.1:8756'
const OUT = path.join(process.cwd(), 'public', 'assets', 'screens')
const PAGES = ['download', 'queue', 'history', 'settings']

try {
  const health = await fetch(`${APP}/api/health`)
  if (!health.ok) throw new Error(String(health.status))
} catch {
  console.error(`No responde Aural en ${APP}. Abre la app con run.bat y vuelve a intentarlo.`)
  process.exit(1)
}

await mkdir(OUT, { recursive: true })

const browser = await puppeteer.launch({
  executablePath: EDGE,
  headless: true,
  args: ['--no-sandbox', '--disable-gpu', '--hide-scrollbars', '--font-render-hinting=none'],
})

for (const name of PAGES) {
  const page = await browser.newPage()
  // 1440 × 900 CSS a 1,25× = 1800 × 1125 píxeles reales.
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1.25 })
  await page.goto(`${APP}/?page=${name}`, { waitUntil: 'networkidle2', timeout: 90_000 })
  await new Promise((resolve) => setTimeout(resolve, 2500))

  await page.screenshot({ path: path.join(OUT, `${name}.png`), type: 'png' })
  await page.screenshot({
    path: path.join(OUT, `${name}.webp`),
    type: 'webp',
    quality: 84,
  })

  console.log(`ok ${name}.png / ${name}.webp`)
  await page.close()
}

await browser.close()
