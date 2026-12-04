export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ')
}

export function asset(path: string): string {
  const base = import.meta.env.BASE_URL || '/'
  return `${base}${path.replace(/^\/+/, '')}`
}

/** Respeta las URLs absolutas de GitHub y resuelve las locales contra la base. */
export function releaseHref(url: string): string {
  return /^https?:\/\//i.test(url) ? url : asset(url)
}

export function formatBytes(bytes: number): string {
  if (!bytes) return '—'
  const mb = bytes / 1_048_576
  return `${mb.toFixed(1).replace('.', ',')} MB`
}

const MONTHS = [
  'enero',
  'febrero',
  'marzo',
  'abril',
  'mayo',
  'junio',
  'julio',
  'agosto',
  'septiembre',
  'octubre',
  'noviembre',
  'diciembre',
]

export function formatDate(iso: string): string {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return '—'
  return `${date.getUTCDate()} de ${MONTHS[date.getUTCMonth()]} de ${date.getUTCFullYear()}`
}
