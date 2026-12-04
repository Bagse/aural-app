import { TRUST, type Release } from '../data/site'
import { asset, formatBytes, releaseHref } from '../lib/format'
import { Icon } from './Icons'

interface Props {
  release: Release
}

export function Hero({ release }: Props) {
  return (
    <section id="top" className="relative isolate overflow-hidden pt-28 pb-24 md:pt-36 md:pb-32">
      <div className="hero-grid pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />

      <div className="shell grid items-center gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <p className="hero-in label flex items-center gap-2.5 text-muted">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-terra" aria-hidden="true" />
            Descargador local · Windows 10/11
          </p>

          <h1 className="hero-in mt-5 text-[clamp(3.1rem,7vw,5.6rem)] leading-[0.94] font-semibold tracking-[-0.035em] text-balance">
            Tu música,
            <br />{' '}
            <span className="italic text-terra">en tu disco.</span>
          </h1>

          <p className="hero-in mt-7 max-w-xl text-[17px] leading-relaxed text-muted md:text-[18px]">
            Aural descarga audio y vídeo de más de 1000 sitios con la máxima calidad. Sin cuentas,
            sin anuncios y sin subir nada a ningún servidor. Solo tú, el enlace y tu carpeta.
          </p>

          <div className="hero-in mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-7 sm:gap-y-4">
            <a
              href={releaseHref(release.url)}
              download
              className="btn btn-primary btn-lg group w-full sm:w-auto"
              data-download
            >
              <Icon name="download" className="h-5 w-5" />
              Descargar para Windows
              <Icon
                name="arrow"
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              />
            </a>
            <a href="#capturas" className="btn btn-ghost w-full sm:hidden">
              Ver capturas
            </a>
            <a
              href="#capturas"
              className="link-underline hidden text-[15px] font-medium text-ink sm:inline"
            >
              Ver capturas
            </a>
          </div>

          <p className="hero-in mt-4 font-mono text-[11px] tracking-[0.12em] text-muted uppercase">
            v{release.version} · {formatBytes(release.size)} · Gratis
          </p>

          <ul className="hero-in mt-10 flex flex-wrap gap-x-7 gap-y-2 border-t border-line pt-5">
            {TRUST.map((item) => (
              <li key={item} className="flex items-center gap-2 text-[13px] text-ink/70">
                <Icon name="check" className="h-3.5 w-3.5 text-terra" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative lg:col-span-5">
          <div
            className="pointer-events-none absolute -top-10 -right-8 hidden h-44 w-44 rounded-full border border-terra/30 lg:block"
            aria-hidden="true"
          />

          <figure className="hero-in relative" style={{ animationDelay: '260ms' }}>
            <div className="frame">
              <picture>
                <source
                  type="image/webp"
                  srcSet={asset('assets/screens/history.webp')}
                  sizes="(min-width: 1024px) 40vw, 92vw"
                />
                <img
                  src={asset('assets/screens/history.png')}
                  alt="Ventana de Aural con el historial de descargas: ocho archivos de audio y vídeo con su formato, tamaño y fecha."
                  width={1440}
                  height={900}
                  fetchPriority="high"
                  decoding="async"
                />
              </picture>
            </div>
            <figcaption className="mt-3 flex items-center justify-between font-mono text-[10px] tracking-[0.14em] text-muted uppercase">
              <span>Historial · captura real</span>
              <span>v{release.version}</span>
            </figcaption>
          </figure>

          <figure
            className="hero-in absolute -bottom-12 -left-8 hidden w-[44%] lg:block"
            style={{ animationDelay: '420ms' }}
          >
            <div className="frame-sm">
              <picture>
                <source type="image/webp" srcSet={asset('assets/screens/settings.webp')} sizes="18vw" />
                <img
                  src={asset('assets/screens/settings.png')}
                  alt="Pantalla de ajustes de Aural con la carpeta de descarga, los metadatos y el motor de descargas."
                  width={1440}
                  height={900}
                  loading="lazy"
                  decoding="async"
                />
              </picture>
            </div>
          </figure>
        </div>
      </div>
    </section>
  )
}
