import { readFile, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const root = process.cwd()
const templatePath = path.join(root, 'dist', 'index.html')
const serverEntry = path.join(root, 'dist-ssr', 'entry-server.js')
const marker = '<div id="root" data-prerender></div>'

const template = await readFile(templatePath, 'utf8')
if (!template.includes(marker)) {
  throw new Error(`No se encontró el marcador de prerender en ${templatePath}`)
}

const { render } = await import(pathToFileURL(serverEntry).href)
const html = render()

await writeFile(templatePath, template.replace(marker, `<div id="root">${html}</div>`), 'utf8')
await rm(path.join(root, 'dist-ssr'), { recursive: true, force: true })

console.log(`prerender: ${html.length.toLocaleString('es-ES')} caracteres de HTML`)
