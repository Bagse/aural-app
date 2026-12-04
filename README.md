# Aural — web

Sitio oficial de **Aural**, el descargador local de audio y vídeo para Windows.

- **Web:** https://aural-app-amber.vercel.app/
- **Descarga:** GitHub Releases de `Bagse/aural-app`
- **Stack:** Vite + React 19 + TypeScript + Tailwind CSS 4
- **SEO:** HTML prerenderizado en el build, sin depender de JavaScript

## Desarrollo

```bash
pnpm install
pnpm dev
```

## Build

```bash
pnpm build
pnpm preview
```

El resultado queda en `dist/`.

## Despliegue

El proyecto está conectado a Vercel:

| Ajuste | Valor |
| --- | --- |
| Build command | `pnpm build` |
| Output directory | `dist` |
| Node | 22 o superior |
| Install command | `pnpm install` |

## Versiones

El botón de descarga consulta la última Release de `Bagse/aural-app` y usa
`src/data/release.json` como respaldo. Para publicar una versión nueva, sube el instalador como
asset de una Release; no hace falta editar la web.
