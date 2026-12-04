import type { Release } from '../data/site'
import { releaseHref } from '../lib/format'
import { Mark } from './Brand'
import { Icon } from './Icons'

interface Props {
  release: Release
}

const PRODUCT_LINKS = [
  { href: '#que-hace', label: 'Qué hace' },
  { href: '#como-funciona', label: 'Cómo funciona' },
  { href: '#por-que', label: 'Por qué Aural' },
  { href: '#capturas', label: 'Capturas' },
]

const HELP_LINKS = [
  { href: '#faq', label: 'Preguntas frecuentes' },
  { href: '#descargar', label: 'Descargar' },
  { href: '#descargar', label: 'Requisitos' },
]

export function Footer({ release }: Props) {
  return (
    <footer className="bg-ink text-paper/70">
      <div className="shell py-14 md:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a href="#top" className="inline-flex items-center gap-2.5 text-paper">
              <Mark className="h-7 w-7" />
              <span className="font-display text-[22px] font-semibold tracking-tight">Aural</span>
            </a>
            <p className="mt-4 max-w-sm text-[13.5px] leading-relaxed text-paper/50">
              Descargador local de audio y vídeo para Windows. Sin cuentas, sin anuncios y sin
              subir tus enlaces a ningún servidor.
            </p>
            <p className="mt-6 font-mono text-[10px] tracking-[0.14em] text-paper/35 uppercase">
              Windows 10/11 · v{release.version} · 64 bits
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="label text-paper/40">Producto</p>
            <ul className="mt-4 space-y-2.5">
              {PRODUCT_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[13.5px] text-paper/60 transition-colors hover:text-paper"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="label text-paper/40">Ayuda</p>
            <ul className="mt-4 space-y-2.5">
              {HELP_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[13.5px] text-paper/60 transition-colors hover:text-paper"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="label text-paper/40">Versión</p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href={release.release_url}
                  className="inline-flex items-center gap-1.5 text-[13.5px] text-paper/60 transition-colors hover:text-paper"
                >
                  Notas de la versión
                  <Icon name="external" className="h-3 w-3" />
                </a>
              </li>
              <li>
                <a
                  href={releaseHref(release.url)}
                  download
                  className="text-[13.5px] text-paper/60 transition-colors hover:text-paper"
                >
                  Instalador {release.version}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-paper/10 pt-6 md:flex-row md:items-center md:justify-between">
          <p className="font-mono text-[10px] tracking-[0.12em] text-paper/35 uppercase">
            © 2026 Aural · Sin cookies ni analítica
          </p>
          <p className="font-mono text-[10px] tracking-[0.12em] text-paper/35 uppercase">
            Hecho para Windows · Sin nube
          </p>
        </div>

        <p
          id="legal"
          className="mt-6 max-w-3xl scroll-mt-24 text-[11px] leading-relaxed text-paper/35"
        >
          Aural no aloja contenido ni elude protecciones. Descarga únicamente material propio, con
          licencia libre, de dominio público o para el que tengas permiso. El uso de la herramienta
          es responsabilidad de quien la utiliza.
        </p>
      </div>
    </footer>
  )
}
