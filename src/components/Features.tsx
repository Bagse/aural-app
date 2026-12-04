import type { CSSProperties } from 'react'
import { FEATURES } from '../data/site'
import { SectionLabel } from './Brand'
import { Icon } from './Icons'

export function Features() {
  return (
    <section id="que-hace" className="py-20 md:py-28">
      <div className="shell">
        <div className="grid gap-7 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-4">
            <SectionLabel number="01">Qué hace</SectionLabel>
          </div>
          <div className="lg:col-span-8">
            <h2 className="text-[clamp(2.1rem,4vw,3.4rem)] leading-[1.02] font-semibold tracking-[-0.03em] text-balance">
              Todo lo que necesitas para bajarlo bien.
            </h2>
            <p className="mt-5 max-w-2xl text-[16px] leading-relaxed text-muted">
              Sin pestañas con anuncios ni conversores que piden tu correo. Una ventana, una cola y
              los archivos donde tú digas, con la calidad que el sitio permita.
            </p>
          </div>
        </div>

        <div className="mt-14 grid border-t border-l border-line sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, index) => (
            <article
              key={feature.number}
              data-reveal
              style={{ '--d': `${(index % 3) * 70}ms` } as CSSProperties}
              className="group relative border-r border-b border-line p-7 transition-colors duration-300 hover:bg-paper-2 md:p-8"
            >
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 h-px w-0 bg-terra transition-all duration-500 group-hover:w-full"
              />
              <div className="flex items-start justify-between">
                <span className="font-mono text-[11px] tracking-[0.12em] text-muted/70">
                  {feature.number}
                </span>
                <Icon
                  name={feature.icon}
                  className="h-5 w-5 text-ink/35 transition-colors duration-300 group-hover:text-terra"
                />
              </div>
              <h3 className="mt-9 text-[22px] leading-snug font-medium tracking-[-0.015em]">
                {feature.title}
              </h3>
              <p className="mt-2.5 text-[14.5px] leading-relaxed text-muted">{feature.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
