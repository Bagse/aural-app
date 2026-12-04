import { useState } from 'react'
import type { Release } from '../data/site'
import { formatBytes, formatDate, releaseHref } from '../lib/format'
import { Icon } from './Icons'

interface Props {
  release: Release
}

export function Download({ release }: Props) {
  const [copied, setCopied] = useState(false)

  async function copyHash() {
    if (!release.sha256) return
    try {
      await navigator.clipboard.writeText(release.sha256)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      /* el portapapeles puede estar bloqueado; no pasa nada */
    }
  }

  return (
    <section
      id="descargar"
      className="relative overflow-hidden border-t border-terra-2 bg-terra py-20 text-paper md:py-28"
    >
      <div
        className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full border border-paper/15"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-40 -bottom-40 h-[28rem] w-[28rem] rounded-full border border-paper/10"
        aria-hidden="true"
      />

      <div className="shell relative grid gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-7">
          <p className="label flex items-center gap-3 text-paper/65">
            <span className="text-paper">06</span>
            <span className="h-px w-8 bg-paper/40" aria-hidden="true" />
            <span>Descarga</span>
          </p>

          <h2 className="mt-5 text-[clamp(2.4rem,5vw,4.1rem)] leading-[0.98] font-semibold tracking-[-0.035em] text-balance">
            Llévatelo a tu escritorio.
          </h2>

          <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-paper/80">
            Un instalador, cero dependencias. Incluye Python, ffmpeg, yt-dlp, la interfaz y el
            runtime de WebView2 si tu equipo no lo tiene. Instalación por usuario, sin pedir
            administrador.
          </p>

          <div className="mt-8">
            <a
              href={releaseHref(release.url)}
              download
              data-download
              className="btn btn-lg group border-paper bg-paper px-7 text-ink hover:border-ink hover:bg-ink hover:text-paper"
            >
              <Icon name="download" className="h-5 w-5" />
              Descargar Aural {release.version}
              <Icon
                name="arrow"
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              />
            </a>
            <p className="mt-3 font-mono text-[10.5px] tracking-[0.12em] text-paper/60 uppercase">
              {release.file} · {formatBytes(release.size)}
            </p>
          </div>

          <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-paper/25 pt-6 sm:grid-cols-4">
            <div>
              <dt className="label text-paper/55">Versión</dt>
              <dd className="mt-1.5 font-mono text-[13px] text-paper">{release.version}</dd>
            </div>
            <div>
              <dt className="label text-paper/55">Tamaño</dt>
              <dd className="mt-1.5 font-mono text-[13px] text-paper">
                {formatBytes(release.size)}
              </dd>
            </div>
            <div>
              <dt className="label text-paper/55">Publicado</dt>
              <dd className="mt-1.5 text-[13px] text-paper">{formatDate(release.published_at)}</dd>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <dt className="label text-paper/55">SHA-256</dt>
              <dd className="mt-1.5">
                {release.sha256 ? (
                  <button
                    type="button"
                    onClick={copyHash}
                    className="group flex max-w-full items-center gap-1.5 font-mono text-[11px] text-paper/85 transition-colors hover:text-paper"
                    title="Copiar SHA-256"
                  >
                    <span className="truncate">{release.sha256.slice(0, 12)}…</span>
                    <Icon
                      name={copied ? 'check' : 'copy'}
                      className="h-3.5 w-3.5 shrink-0 text-paper/60 group-hover:text-paper"
                    />
                    <span className="sr-only">
                      {copied ? 'Hash copiado' : 'Copiar hash SHA-256 completo'}
                    </span>
                  </button>
                ) : (
                  <span className="text-[12px] text-paper/60">En la release</span>
                )}
              </dd>
            </div>
          </dl>

          <p className="mt-6 max-w-xl text-[12.5px] leading-relaxed text-paper/65">
            Windows puede mostrar un aviso de SmartScreen porque el instalador no está firmado
            digitalmente. Pulsa «Más información» y luego «Ejecutar de todas formas».
          </p>
        </div>

        <aside className="lg:col-span-5">
          <div className="border border-paper/25 bg-terra-2/35 p-6 md:p-8">
            <p className="label text-paper/60">Antes de instalar</p>
            <ul className="mt-5 space-y-4 text-[13.5px] text-paper/85">
              <li className="flex items-start gap-3">
                <Icon name="windows" className="mt-0.5 h-4 w-4 shrink-0 text-paper/60" />
                Windows 10 u 11 de 64 bits
              </li>
              <li className="flex items-start gap-3">
                <Icon name="shield" className="mt-0.5 h-4 w-4 shrink-0 text-paper/60" />
                No necesitas Python, Node.js ni ffmpeg
              </li>
              <li className="flex items-start gap-3">
                <Icon name="lock" className="mt-0.5 h-4 w-4 shrink-0 text-paper/60" />
                Instalación por usuario, sin administrador
              </li>
              <li className="flex items-start gap-3">
                <Icon name="download" className="mt-0.5 h-4 w-4 shrink-0 text-paper/60" />
                {formatBytes(release.size)} de descarga · unos 239 MB instalado
              </li>
            </ul>

            <div className="mt-6 border-t border-paper/20 pt-5">
              <p className="text-[12px] leading-relaxed text-paper/65">
                El instalador comprueba Microsoft Edge WebView2 y lo instala si falta. Si el equipo
                va a estar sin internet, instala antes el runtime oficial de Microsoft.
              </p>
            </div>
          </div>

          <a
            href={release.release_url}
            className="mt-4 inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.14em] text-paper/60 uppercase transition-colors hover:text-paper"
          >
            Todas las versiones
            <Icon name="external" className="h-3.5 w-3.5" />
          </a>
        </aside>
      </div>
    </section>
  )
}
