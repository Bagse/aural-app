import type { CSSProperties } from 'react'
import { COMPARISON } from '../data/site'
import { SectionLabel } from './Brand'
import { Icon } from './Icons'

const COLUMNS = ['Web de descarga', 'Extensión del navegador', 'Otra app de escritorio']

export function Comparison() {
  return (
    <section id="por-que" className="border-y border-line bg-paper-2 py-20 md:py-28">
      <div className="shell">
        <div className="grid gap-7 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-4">
            <SectionLabel number="03">Por qué Aural</SectionLabel>
          </div>
          <div className="lg:col-span-8">
            <h2 className="text-[clamp(2.1rem,4vw,3.4rem)] leading-[1.02] font-semibold tracking-[-0.03em] text-balance">
              Menos ruido. Más archivo.
            </h2>
            <p className="mt-5 max-w-2xl text-[16px] leading-relaxed text-muted">
              La mayoría de descargadores viven de tus datos o de anuncios. Aural hace una sola
              cosa y la hace en tu ordenador: bajar el archivo que le pides, sin pedirte nada a
              cambio.
            </p>
          </div>
        </div>

        <div className="mt-10 md:hidden" data-reveal>
          <p className="label mb-3 text-muted">Otras herramientas · web / extensión / app</p>
          <div className="border-t border-line-2">
            {COMPARISON.map((row) => (
              <div key={row.label} className="border-b border-line py-4">
                <div className="flex items-center justify-between gap-4">
                  <p className="text-[14px] font-medium text-ink/85">{row.label}</p>
                  <span className="inline-flex shrink-0 items-center gap-1.5 text-[13px] font-medium text-terra">
                    <Icon name="check" className="h-3.5 w-3.5" strokeWidth={1.8} />
                    Sí
                  </span>
                </div>
                <p className="mt-1.5 font-mono text-[10.5px] tracking-[0.04em] text-muted">
                  {row.others[0]} · {row.others[1]} · {row.others[2]}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 hidden overflow-x-auto md:block" data-reveal>
          <table className="w-full min-w-[680px] border-collapse text-left">
            <caption className="sr-only">
              Comparación de Aural con descargadores web, extensiones del navegador y otras
              aplicaciones de escritorio.
            </caption>
            <thead>
              <tr className="border-b border-line-2">
                <th scope="col" className="w-[30%] pr-6 pb-4 align-bottom font-normal">
                  <span className="label text-muted">Criterio</span>
                </th>
                <th scope="col" className="w-[17.5%] bg-paper px-4 pb-4 align-bottom">
                  <span className="font-display text-[19px] font-semibold">Aural</span>
                  <span className="ml-2 border border-line-2 px-1.5 py-0.5 font-mono text-[9px] tracking-[0.14em] text-muted uppercase">
                    local
                  </span>
                </th>
                {COLUMNS.map((column) => (
                  <th
                    key={column}
                    scope="col"
                    className="w-[17.5%] px-4 pb-4 align-bottom text-[12px] leading-snug font-medium text-muted"
                  >
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {COMPARISON.map((row, index) => (
                <tr
                  key={row.label}
                  className="border-b border-line last:border-0"
                  style={{ '--d': `${index * 40}ms` } as CSSProperties}
                >
                  <th scope="row" className="py-4 pr-6 text-[14px] font-medium text-ink/85">
                    {row.label}
                  </th>
                  <td className="bg-paper px-4 py-4">
                    <span className="inline-flex items-center gap-2 text-[13.5px] font-medium text-terra">
                      <Icon name="check" className="h-4 w-4" strokeWidth={1.8} />
                      Sí
                    </span>
                  </td>
                  {row.others.map((value, columnIndex) => (
                    <td
                      key={`${row.label}-${COLUMNS[columnIndex]}`}
                      className="px-4 py-4 text-[13.5px] text-muted"
                    >
                      {value}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-4 text-[11.5px] text-muted/80">
          Comparación con el flujo habitual de cada tipo de herramienta, no con productos concretos.
        </p>

        <figure className="mt-16 border-l-2 border-terra pl-6 md:pl-8" data-reveal>
          <blockquote className="max-w-3xl font-display text-[clamp(1.4rem,2.5vw,2.1rem)] leading-[1.25] font-medium italic tracking-[-0.015em]">
            «Sin cuentas, sin telemetría y sin subir tus enlaces a ningún servidor.»
          </blockquote>
          <figcaption className="label mt-4 text-muted">
            El modelo de Aural, en una frase
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
