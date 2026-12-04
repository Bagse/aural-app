export type IconName =
  | 'video'
  | 'audio'
  | 'tag'
  | 'queue'
  | 'history'
  | 'folder'
  | 'download'
  | 'arrow'
  | 'check'
  | 'dash'
  | 'plus'
  | 'close'
  | 'left'
  | 'right'
  | 'shield'
  | 'lock'
  | 'windows'
  | 'copy'
  | 'external'
  | 'menu'

export interface Release {
  version: string
  tag: string
  published_at: string
  size: number
  sha256: string | null
  file: string
  url: string
  release_url: string
}

export interface Feature {
  number: string
  icon: IconName
  title: string
  text: string
}

export interface Screen {
  id: string
  label: string
  title: string
  text: string
  img: string
}

export const SITE = {
  name: 'Aural',
  url: 'https://aural-app-amber.vercel.app',
  /** Repositorio público de la web y de las Releases con el instalador. */
  repo: 'Bagse/aural-app',
  tagline: 'Descargador local de audio y vídeo para Windows.',
  /**
   * `true`: la web consulta la última Release de `Bagse/aural-app` y el botón
   * se actualiza solo. El código de la app sigue en el repo privado `audal`.
   */
  repoPublic: true,
} as const

export const NAV = [
  { href: '#que-hace', label: 'Qué hace' },
  { href: '#como-funciona', label: 'Cómo funciona' },
  { href: '#por-que', label: 'Por qué Aural' },
  { href: '#capturas', label: 'Capturas' },
  { href: '#faq', label: 'Preguntas' },
] as const

export const TRUST = ['Sin registro', 'Sin anuncios', '100 % local'] as const

export const SITES = [
  'YouTube',
  'TikTok',
  'Instagram',
  'X',
  'Vimeo',
  'SoundCloud',
  'Twitch',
  'Facebook',
  'Dailymotion',
  'Reddit',
] as const

export const FEATURES: Feature[] = [
  {
    number: '01',
    icon: 'video',
    title: 'Vídeo hasta 4K',
    text: 'MP4 con la mejor pista disponible. Si el sitio separa audio y vídeo, ffmpeg los fusiona sin que toques nada.',
  },
  {
    number: '02',
    icon: 'audio',
    title: 'Cinco formatos de audio',
    text: 'MP3 a 320 o 192 kbps, M4A (AAC), FLAC sin pérdida, WAV y OPUS. Elige antes de descargar y mira el tamaño estimado.',
  },
  {
    number: '03',
    icon: 'tag',
    title: 'Carátula y metadatos',
    text: 'Título, artista y portada quedan dentro del archivo. Tu reproductor y tu biblioteca lo agradecen.',
  },
  {
    number: '04',
    icon: 'queue',
    title: 'Cola con progreso real',
    text: 'Velocidad, tiempo restante y bytes descargados en vivo. Puedes cancelar, reintentar o quitar cada trabajo.',
  },
  {
    number: '05',
    icon: 'history',
    title: 'Historial que sirve',
    text: 'Busca, reproduce, abre la carpeta o vuelve a descargar. Todo guardado en tu equipo, no en una cuenta.',
  },
  {
    number: '06',
    icon: 'folder',
    title: 'Tu carpeta, tus reglas',
    text: 'Elige el destino con el selector de Windows. Sin carpetas escondidas ni sorpresas al terminar.',
  },
]

export const STEPS = [
  {
    number: '01',
    title: 'Pega el enlace',
    text: 'Copia la URL del vídeo o de la canción. Aural lee los metadatos y te enseña las calidades disponibles antes de descargar.',
  },
  {
    number: '02',
    title: 'Elige el formato',
    text: 'Vídeo en la resolución que quieras o audio en MP3, M4A, FLAC, WAV u OPUS. Verás el peso estimado de cada opción.',
  },
  {
    number: '03',
    title: 'Recoge el archivo',
    text: 'La descarga va directa a tu carpeta. Al terminar puedes reproducirlo, abrir la carpeta o repetirlo desde el historial.',
  },
]

export const ENGINE = [
  {
    name: 'yt-dlp',
    text: 'Lee el enlace y descarga la mejor pista disponible de más de 1000 sitios.',
  },
  {
    name: 'ffmpeg',
    text: 'Fusiona vídeo y audio, convierte el formato y añade carátula y metadatos.',
  },
  {
    name: 'SQLite',
    text: 'Guarda la cola y el historial en tu equipo. Sin cuentas y sin sincronización.',
  },
  {
    name: 'WebView2',
    text: 'Pinta la interfaz dentro de una ventana nativa. El servidor vive en 127.0.0.1.',
  },
]

export interface ComparisonRow {
  label: string
  aural: boolean
  others: [string, string, string]
}

export const COMPARISON: ComparisonRow[] = [
  { label: 'Sin anuncios', aural: true, others: ['No', 'A veces', 'Variable'] },
  { label: 'Sin cuenta ni registro', aural: true, others: ['Sí', 'Sí', 'A veces'] },
  { label: 'Tus enlaces se quedan en tu equipo', aural: true, others: ['No', 'No', 'Depende'] },
  { label: 'Vídeo hasta 4K', aural: true, others: ['Limitado', 'Limitado', 'Variable'] },
  { label: 'MP3, M4A, FLAC, WAV y OPUS', aural: true, others: ['Parcial', 'No', 'Variable'] },
  { label: 'Carátula y metadatos', aural: true, others: ['No', 'No', 'Variable'] },
  { label: 'Cola e historial', aural: true, others: ['No', 'No', 'A veces'] },
  { label: 'Instalación sin administrador', aural: true, others: ['—', '—', '—'] },
  { label: 'Gratis, sin versión de pago', aural: true, others: ['Con anuncios', 'Gratis', 'Variable'] },
]

export const FAQ = [
  {
    q: '¿Necesito Python, Node.js o ffmpeg para usar Aural?',
    a: 'No. El instalador incluye Python, ffmpeg, yt-dlp y todas las dependencias. Solo necesitas Windows 10 u 11 de 64 bits. No hay que compilar nada ni abrir archivos .bat.',
  },
  {
    q: '¿Aural es gratis?',
    a: 'Sí. No hay cuentas, anuncios, telemetría ni versión de pago. El proyecto se mantiene como una herramienta local y el instalador se publica tal cual.',
  },
  {
    q: '¿A dónde van mis enlaces y mis archivos?',
    a: 'Se quedan en tu equipo. Aural lanza un servidor en 127.0.0.1 que solo habla con la ventana de la app y descarga directamente en tu carpeta. Ni los enlaces ni los archivos se suben a servidores de Aural.',
  },
  {
    q: '¿De dónde puede descargar?',
    a: 'De más de 1000 sitios mediante yt-dlp: YouTube, TikTok, Instagram, X, Vimeo, SoundCloud, Twitch, Facebook y muchos más. La lista depende del motor y cambia con sus actualizaciones.',
  },
  {
    q: '¿Puedo actualizar el motor de descargas?',
    a: 'Sí. En Ajustes → Motor de descargas → Actualizar, Aural descarga la última versión de yt-dlp desde PyPI y la usa al volver a abrir la app. No hace falta reinstalar ni tener Python instalado.',
  },
  {
    q: '¿Dónde guarda los archivos y los datos?',
    a: 'Las descargas van por defecto a C:\\Users\\<usuario>\\Downloads\\Aural y puedes cambiar la carpeta desde la propia app. Los ajustes, el historial, la caché y las actualizaciones del motor se guardan en %APPDATA%\\Aural. Desinstalar no borra tus descargas.',
  },
  {
    q: '¿Por qué Windows avisa al instalar?',
    a: 'El instalador no está firmado digitalmente, así que SmartScreen puede mostrar un aviso la primera vez. Pulsa «Más información» y luego «Ejecutar de todas formas». El código y el binario se generan desde este proyecto.',
  },
  {
    q: '¿Es legal descargar con Aural?',
    a: 'Aural no aloja contenido ni salta protecciones. Descarga únicamente material propio, con licencia libre, de dominio público o para el que tengas permiso. Tú eres responsable del uso que hagas de la herramienta.',
  },
]

export const SCREENS: Screen[] = [
  {
    id: 'download',
    label: 'Descargar',
    title: 'Un enlace, un formato, listo',
    text: 'Pega la URL y Aural te enseña título, duración, miniatura y todas las calidades antes de mover un byte.',
    img: 'assets/screens/download',
  },
  {
    id: 'queue',
    label: 'Cola',
    title: 'Todo en marcha, a la vista',
    text: 'Progreso, velocidad y tiempo restante por trabajo. Cancelar y reintentar sin pelearse con la ventana.',
    img: 'assets/screens/queue',
  },
  {
    id: 'history',
    label: 'Historial',
    title: 'Lo que ya bajaste, a mano',
    text: 'Búsqueda, reproducción, abrir carpeta y volver a descargar. El historial vive en tu equipo.',
    img: 'assets/screens/history',
  },
  {
    id: 'settings',
    label: 'Ajustes',
    title: 'Tu carpeta y tu motor',
    text: 'Cambia el destino, los metadatos y la plantilla de nombre. Actualiza yt-dlp cuando haga falta.',
    img: 'assets/screens/settings',
  },
]
