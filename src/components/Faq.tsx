import type { CSSProperties } from 'react'
import { FAQ } from '../data/site'
import { SectionLabel } from './Brand'
import { Icon } from './Icons'

export function Faq() {
  return (
    <section id="faq" className="border-t border-line py-20 md:py-28">
      <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-24">
            <SectionLabel number="05">Preguntas</SectionLabel>
            <h2 className="mt-5 text-[clamp(2rem,3.4vw,2.9rem)] leading-[1.05] font-semibold tracking-[-0.03em] text-balance">
              Lo que suele preguntarse.
            </h2>
            <p className="mt-4 max-w-xs text-[14px] leading-relaxed text-muted">
              Si algo no está aquí, el aviso legal y la sección de descarga cubren los casos
              prácticos: requisitos, datos y límites de uso.
            </p>
          </div>
        </div>

        <div className="lg:col-span-8">
          {FAQ.map((item, index) => (
            <details
              key={item.q}
              open={index === 0}
              data-reveal
              style={{ '--d': `${index * 35}ms` } as CSSProperties}
              className="faq group border-t border-line last:border-b"
            >
              <summary className="flex cursor-pointer items-start justify-between gap-6 py-5">
                <span className="text-[15.5px] leading-snug font-medium text-ink/90">
                  {item.q}
                </span>
                <span
                  aria-hidden="true"
                  className="faq-plus mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center border border-line-2 text-muted transition-colors"
                >
                  <Icon name="plus" className="faq-icon h-3.5 w-3.5" />
                </span>
              </summary>
              <div className="faq-body pr-8 pb-5 text-[14px] leading-relaxed text-muted">
                {item.a}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
