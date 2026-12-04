import { useState } from 'react'
import { SCREENS } from '../data/site'
import { asset, cn } from '../lib/format'
import { SectionLabel } from './Brand'
import { Icon } from './Icons'
import { Lightbox } from './Lightbox'

export function Gallery() {
  const [active, setActive] = useState(0)
  const [lightbox, setLightbox] = useState(false)
  const screen = SCREENS[active]

  return (
    <section id="capturas" className="py-20 md:py-28">
      <div className="shell">
        <div className="grid gap-7 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-4">
            <SectionLabel number="04">Capturas</SectionLabel>
          </div>
          <div className="lg:col-span-8">
            <h2 className="text-[clamp(2.1rem,4vw,3.4rem)] leading-[1.02] font-semibold tracking-[-0.03em] text-balance">
              Así se ve por dentro.
            </h2>
            <p className="mt-5 max-w-2xl text-[16px] leading-relaxed text-muted">
              Cuatro pantallas, ninguna decorativa: descarga, cola, historial y ajustes. Todas las
              capturas son de la aplicación real.
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-8">
            <figure
              className="frame cursor-zoom-in"
              onClick={() => setLightbox(true)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault()
                  setLightbox(true)
                }
              }}
              role="button"
              tabIndex={0}
              aria-label={`Ampliar captura: ${screen.title}`}
              aria-haspopup="dialog"
              data-reveal
            >
              <picture key={screen.id}>
                <source
                  type="image/webp"
                  srcSet={asset(`${screen.img}.webp`)}
                  sizes="(min-width: 1024px) 62vw, 92vw"
                />
                <img
                  src={asset(`${screen.img}.png`)}
                  alt={`${screen.title}. ${screen.text}`}
                  width={1440}
                  height={900}
                  loading="lazy"
                  decoding="async"
                  className="gallery-img w-full"
                />
              </picture>
            </figure>

            <div className="mt-5 flex items-start justify-between gap-6">
              <div>
                <h3 className="font-display text-[22px] font-medium tracking-[-0.015em]">
                  {screen.title}
                </h3>
                <p className="mt-1.5 max-w-xl text-[14px] leading-relaxed text-muted">
                  {screen.text}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightbox(true)}
                className="hidden shrink-0 items-center gap-2 border-b border-line-2 pb-0.5 font-mono text-[10px] tracking-[0.14em] text-muted uppercase transition-colors hover:border-terra hover:text-terra sm:flex"
              >
                Ampliar
                <Icon name="external" className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="grid grid-cols-2 gap-3">
              {SCREENS.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActive(index)}
                  aria-pressed={index === active}
                  aria-label={`Ver captura: ${item.label}`}
                  className={cn(
                    'group border p-2 text-left transition-colors',
                    index === active
                      ? 'border-terra bg-paper-2'
                      : 'border-line hover:border-line-2 hover:bg-paper-2/60',
                  )}
                >
                  <picture>
                    <source type="image/webp" srcSet={asset(`${item.img}.webp`)} />
                    <img
                      src={asset(`${item.img}.png`)}
                      alt=""
                      width={1440}
                      height={900}
                      loading="lazy"
                      decoding="async"
                      className="w-full border border-line/60"
                    />
                  </picture>
                  <span className="mt-2 flex items-center justify-between px-0.5">
                    <span className="font-mono text-[10px] tracking-[0.12em] uppercase">
                      {item.label}
                    </span>
                    <span className="font-mono text-[9px] text-muted/60">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </span>
                </button>
              ))}
            </div>

            <p className="mt-4 text-[12.5px] leading-relaxed text-muted">
              Pulsa una miniatura para cambiar de pantalla. Haz clic en la captura grande para
              verla a tamaño completo.
            </p>

            <p className="mt-3 font-mono text-[10px] leading-relaxed tracking-[0.1em] text-muted/70 uppercase">
              Windows 10/11 · 1440 × 900
            </p>
          </div>
        </div>
      </div>

      <Lightbox
        open={lightbox}
        index={active}
        onChange={setActive}
        onClose={() => setLightbox(false)}
      />
    </section>
  )
}
