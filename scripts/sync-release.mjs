/**
 * Sincroniza el instalador y los metadatos de la última Release de GitHub.
 *
 * Uso normal (repo público, sin token):
 *   node scripts/sync-release.mjs
 *
 * Repo privado (token con permiso "Contents: read"):
 *   GITHUB_TOKEN=ghp_xxx node scripts/sync-release.mjs
 *
 * Copiar un instalador ya compilado (desarrollo local):
 *   node scripts/sync-release.mjs --from "..\MusicApp\packaging\out\Aural-Setup-1.0.0.exe"
 */

import { createHash } from 'node:crypto'
import { copyFile, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'

const REPO = process.env.AURAL_REPO || 'Bagse/audal'
const TOKEN = process.env.GITHUB_TOKEN || process.env.GH_TOKEN || ''

const args = process.argv.slice(2)
const fromIndex = args.indexOf('--from')
const versionIndex = args.indexOf('--version')
const dateIndex = args.indexOf('--date')
const localFile = fromIndex >= 0 ? args[fromIndex + 1] : ''
const forcedVersion = versionIndex >= 0 ? args[versionIndex + 1] : ''
const forcedDate = dateIndex >= 0 ? args[dateIndex + 1] : ''

const root = process.cwd()
const downloadsDir = path.join(root, 'public', 'downloads')
const releaseJsonPath = path.join(root, 'src', 'data', 'release.json')

await mkdir(downloadsDir, { recursive: true })

function sha256(buffer) {
  return createHash('sha256').update(buffer).digest('hex').toUpperCase()
}

async function readLocal() {
  if (!localFile) throw new Error('Falta la ruta después de --from')
  const name = path.basename(localFile)
  const match = name.match(/Aural-Setup-(.+)\.exe$/i)
  const version = forcedVersion || match?.[1] || '1.0.0'
  const destination = path.join(downloadsDir, name)
  await copyFile(localFile, destination)
  const buffer = await readFile(destination)

  return {
    version,
    tag: `v${version}`,
    published_at: forcedDate || new Date().toISOString(),
    size: buffer.length,
    sha256: sha256(buffer),
    file: name,
    url: `/downloads/${name}`,
    release_url: `https://github.com/${REPO}/releases/tag/v${version}`,
  }
}

async function readGithub() {
  const headers = {
    'User-Agent': 'aural-web',
    Accept: 'application/vnd.github+json',
  }
  if (TOKEN) headers.Authorization = `Bearer ${TOKEN}`

  const response = await fetch(`https://api.github.com/repos/${REPO}/releases/latest`, {
    headers,
  })

  if (!response.ok) {
    const hint =
      response.status === 404
        ? ' Si el repositorio es privado, define GITHUB_TOKEN con permiso de lectura.'
        : ''
    throw new Error(`GitHub respondió ${response.status}.${hint}`)
  }

  const release = await response.json()
  const asset = (release.assets || []).find((item) => /Aural-Setup-.*\.exe$/i.test(item.name))
  if (!asset) throw new Error('La última Release no tiene ningún Aural-Setup-*.exe')

  const destination = path.join(downloadsDir, asset.name)
  const downloadHeaders = {
    'User-Agent': 'aural-web',
    Accept: 'application/octet-stream',
  }
  if (TOKEN) downloadHeaders.Authorization = `Bearer ${TOKEN}`

  const download = await fetch(TOKEN ? asset.url : asset.browser_download_url, {
    headers: downloadHeaders,
    redirect: 'follow',
  })
  if (!download.ok) throw new Error(`No se pudo descargar el instalador (${download.status})`)

  const buffer = Buffer.from(await download.arrayBuffer())
  await writeFile(destination, buffer)

  const version = String(release.tag_name || '').replace(/^v/i, '') || '0.0.0'

  return {
    version,
    tag: release.tag_name || `v${version}`,
    published_at: release.published_at || new Date().toISOString(),
    size: buffer.length,
    sha256: sha256(buffer),
    file: asset.name,
    url: `/downloads/${asset.name}`,
    release_url: release.html_url || `https://github.com/${REPO}/releases`,
  }
}

const meta = localFile ? await readLocal() : await readGithub()

for (const file of await readdir(downloadsDir)) {
  if (/\.exe$/i.test(file) && file !== meta.file) {
    await rm(path.join(downloadsDir, file), { force: true })
  }
}

await writeFile(releaseJsonPath, `${JSON.stringify(meta, null, 2)}\n`, 'utf8')

console.log(`release: v${meta.version} · ${meta.file} · ${(meta.size / 1_048_576).toFixed(1)} MB`)
console.log(`sha256:  ${meta.sha256}`)
console.log(`json:    ${releaseJsonPath}`)
