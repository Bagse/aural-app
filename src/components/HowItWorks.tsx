import type { CSSProperties } from 'react'
import { ENGINE, STEPS } from '../data/site'
import { SectionLabel } from './Brand'
import { Icon } from './Icons'

export function HowItWorks() {
  return (
    <section id="como-funciona" className="bg-ink py-20 text-paper md:py-28">
      <div className="shell">
        <div className="grid gap-7 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-4">
            <SectionLabel number="02" tone="dark">
              Cómo funciona
            </SectionLabel>
          </div>
          <div className="lg:col-span-8">
            <h2 className="text-[clamp(2.1rem,4vw,3.4rem)] leading-[1.02] font-semibold tracking-[-0.03em] text-balance">
              Un enlace entra. Un archivo sale.
            </h2>
            <p className="mt-5 max-w-2xl text-[16px] leading-relaxed text-paper/60">
              No hay servidores intermedios ni una nube esperando tus archivos. Todo ocurre dentro
              de tu PC, en un proceso que solo habla con la ventana de la app.
            </p>
          </div>
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <ol className="lg:col-span-6">
            {STEPS.map((step, index) => (
              <li
                key={step.number}
                data-reveal
                style={{ '--d': `${index * 90}ms` } as CSSProperties}
                className="grid grid-cols-[2.5rem_1fr] gap-5 border-t border-paper/15 py-7 first:border-t-0 first:pt-0"
              >
                <span className="font-mono text-[11px] tracking-[0.12em] text-terra-light">
                  {step.number}
                </span>
                <div>
                  <h3 className="text-[24px] leading-tight font-medium tracking-[-0.015em]">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 max-w-md text-[14.5px] leading-relaxed text-paper/55">
                    {step.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div className="lg:col-span-6">
            <div
              data-reveal
              className="border border-paper/15 bg-[#1b1811] p-6 md:p-8"
              style={{ '--d': '120ms' } as CSSProperties}
            >
              <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-paper/40 uppercase">
                <span>flujo local</span>
                <span>127.0.0.1</span>
              </div>

              <div className="relative mt-8 space-y-6 pl-6">
                <span
                  aria-hidden="true"
                  className="absolute top-2 bottom-2 left-[3px] w-px bg-paper/15"
                />
                {ENGINE.map((item) => (
                  <div key={item.name} className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute top-1.5 -left-6 h-[7px] w-[7px] rounded-full border border-terra-light bg-ink"
                    />
                    <p className="font-mono text-[12px] tracking-[0.04em] text-paper">{item.name}</p>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-paper/50">{item.text}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex items-start gap-2.5 border-t border-paper/10 pt-5 text-[12.5px] leading-relaxed text-paper/45">
                <Icon name="lock" className="mt-0.5 h-4 w-4 shrink-0 text-terra-light" />
                Nada sale de tu equipo. Ni el enlace, ni el archivo, ni el historial.
              </div>
            </div>

            <p className="mt-4 font-mono text-[10px] tracking-[0.14em] text-paper/35 uppercase">
              yt-dlp se actualiza desde Ajustes, sin reinstalar
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
