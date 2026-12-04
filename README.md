# Aural — web

Sitio de presentación y descarga de **Aural**, el descargador local de audio y vídeo para Windows.

- **Stack:** Vite + React 19 + TypeScript + Tailwind CSS 4.
- **Sin SPA vacía:** el HTML se prerenderiza en el build (`pnpm build`), así que el contenido y el SEO funcionan sin JavaScript.
- **Descarga conectada a GitHub Releases:** consulta la última Release de `Bagse/aural-app` en tiempo de ejecución y usa `release.json` como respaldo compilado.
- **Diseño editorial:** papel cálido, tinta, terracota y verde musgo. Sin degradados morados ni tarjetas flotantes.
- **Animaciones con moderación:** entrada del hero, revelado al hacer scroll, marquesina de sitios y galería con lightbox. Todo respeta `prefers-reduced-motion`.

## Arrancar

```bash
pnpm install
pnpm dev
```

Abre `http://localhost:5173`.

## Compilar

```bash
pnpm build
pnpm preview
```

`pnpm build` hace tres cosas:

1. `vite build` genera el cliente en `dist/`.
2. `vite build --ssr src/entry-server.tsx` genera el renderizador en `dist-ssr/`.
3. `scripts/prerender.mjs` inyecta el HTML renderizado en `dist/index.html` y borra `dist-ssr/`.

El resultado en `dist/` es estático y se puede subir a cualquier hosting.

## Descarga y versiones

La web y las Releases del instalador viven en `Bagse/aural-app`. El código de la aplicación sigue
en el repositorio privado `Bagse/audal`.

El botón usa `src/data/release.json` como valor inicial y, al cargar la página, consulta:

```
https://api.github.com/repos/Bagse/aural-app/releases/latest
```

- **Repo público:** la web se actualiza sola con cada Release, sin rebuild. El botón usa el asset
  real (`browser_download_url`) y conserva el SHA-256 compilado si la Release es la misma.
- **Sin red o límite de la API:** se queda el valor de `release.json`; la descarga sigue
  funcionando porque apunta al asset de la Release.

Para publicar una versión nueva, crea una Release en `Bagse/aural-app` con el instalador
`Aural-Setup-x.y.z.exe`. No hace falta tocar el código de la web. Si quieres actualizar también el
respaldo compilado:

```bash
# Desde un instalador ya compilado
pnpm sync:release -- --from "..\MusicApp\packaging\out\Aural-Setup-1.0.0.exe" --version 1.0.0

# O leyendo la última Release pública
pnpm sync:release
```

El script copia el instalador a `public/downloads/` (ignorado por Git) y actualiza
`src/data/release.json` con versión, tamaño, fecha y SHA-256. En producción conviene que `url`
apunte al asset de GitHub para no incluir los 77 MB en el despliegue:

```
https://github.com/Bagse/aural-app/releases/download/v1.0.0/Aural-Setup-1.0.0.exe
```

> **Tamaño del hosting:** el instalador ronda los 77 MB. Vercel y Netlify pueden servirlo, pero es
> más limpio dejarlo en GitHub Releases (límite de 2 GB por asset). Cloudflare Pages limita cada
> archivo a 25 MiB, así que ahí habría que usar R2 o el propio GitHub.

## Capturas

Con la app en marcha (`run.bat`) y Edge instalado:

```bash
pnpm shots
```

Genera `public/assets/screens/{download,queue,history,settings}.{png,webp}` a 1800 × 1125. Por
defecto usa `http://127.0.0.1:8756`; puedes cambiarlo con `AURAL_URL`.

Para que el historial no salga vacío, arranca una instancia aislada con datos de demo (por ejemplo
en el puerto 8757) y ejecuta:

```bash
AURAL_URL=http://127.0.0.1:8757 pnpm shots
```

## Imagen Open Graph e iconos

```bash
pnpm make:images
```

Genera `public/assets/og.png` (1200 × 630), `icon-512.png`, `icon-192.png` y
`apple-touch-icon.png` a partir de `scripts/og-card.html` y la marca SVG. Requiere Edge.

## SEO

- `index.html`: título, descripción, canonical, Open Graph, Twitter Card, `SoftwareApplication` y
  `FAQPage` en JSON-LD.
- HTML prerenderizado con jerarquía real de `h1`/`h2` y texto visible sin JS.
- `public/sitemap.xml`, `public/robots.txt` y `site.webmanifest`.
- Imágenes con `alt`, `width`/`height`, `loading="lazy"` (salvo el hero) y `srcset` WebP.

Antes de publicar, cambia el dominio de ejemplo `https://aural.app` por el real en:

- `index.html` (canonical, OG, Twitter y JSON-LD)
- `public/sitemap.xml`
- `public/robots.txt`
- `src/data/site.ts` (`SITE.url`)

## Desplegar en Vercel o Netlify

Conecta `https://github.com/Bagse/aural-app` y usa:

| Ajuste | Valor |
| --- | --- |
| Build command | `pnpm build` |
| Output directory | `dist` |
| Node | 22 o superior |
| Install command | `pnpm install` |

El repo incluye `vercel.json` y `netlify.toml` con esa configuración, así que la detección
automática no debería necesitar ajustes. No hace falta ninguna variable de entorno ni descargar el
instalador durante el build: la web
enlaza al asset de la última Release de GitHub. El HTML se prerenderiza en el build, así que el
contenido y el SEO funcionan sin JavaScript.

Después de conectar el dominio, cambia el dominio de ejemplo `https://aural.app` por el real (ver
la sección SEO). Si usas el dominio de Vercel/Netlify primero, puedes actualizarlo cuando tengas el
definitivo.

> **Cloudflare Pages:** también sirve, pero su límite de 25 MiB por archivo impide alojar el `.exe`
> dentro del despliegue. Con GitHub Releases no hay problema porque el archivo no forma parte del
> build.

## Estructura

```
aural-web/
├── index.html                 Metadatos, JSON-LD y punto de montaje
├── netlify.toml               Build y publish para Netlify
├── vercel.json                Build y output para Vercel
├── public/
│   ├── assets/                Marca, capturas, OG e iconos
│   ├── downloads/             Instalador local (ignorado por Git; en producción va en Releases)
│   ├── robots.txt
│   ├── sitemap.xml
│   ├── site.webmanifest
│   └── _headers               Cabeceras para Netlify/Cloudflare
├── scripts/
│   ├── prerender.mjs          Inyecta el HTML renderizado
│   ├── sync-release.mjs       Última Release → release.json + .exe
│   ├── capture-screenshots.mjs
│   ├── make-images.mjs
│   └── og-card.html
├── src/
│   ├── components/            Secciones, navegación, galería y lightbox
│   ├── data/                  Contenido, comparativa, FAQ y release.json
│   ├── hooks/useRelease.ts    Última versión desde GitHub
│   ├── lib/format.ts          Bytes, fechas y rutas de assets
│   ├── styles/index.css       Tailwind, tokens y animaciones
│   ├── App.tsx
│   ├── entry-server.tsx       Render a string para el prerender
│   └── main.tsx               Hidratación
└── vite.config.ts
```

## Notas de diseño

- **Paleta:** `#f2ede3` papel, `#16140f` tinta, `#b0472a` terracota, `#3f5347` musgo. Sin azul/morado
  de plantilla.
- **Tipografía:** Fraunces para titulares, Instrument Sans para texto e IBM Plex Mono para datos.
  Se empaquetan con Fontsource, sin peticiones a Google.
- **Textura:** ruido SVG muy tenue y retícula de hairlines, en lugar de degradados y glassmorphism.
- **Accesibilidad:** skip link, foco visible, `aria-*` en menú, pestañas y lightbox, contraste alto y
  soporte de movimiento reducido.
