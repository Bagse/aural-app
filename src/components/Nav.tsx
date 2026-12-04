import { useEffect, useState } from 'react'
import { NAV, type Release } from '../data/site'
import { cn } from '../lib/format'
import { Mark } from './Brand'
import { Icon } from './Icons'

interface Props {
  release: Release
}

export function Nav({ release }: Props) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = NAV.map((item) => document.querySelector(item.href)).filter(
      (node): node is Element => Boolean(node),
    )
    if (!sections.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible?.target.id) setActive(`#${visible.target.id}`)
      },
      { rootMargin: '-42% 0px -50% 0px', threshold: [0, 0.2, 0.6] },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300',
        scrolled ? 'border-line bg-paper/95 backdrop-blur-md' : 'border-transparent bg-transparent',
      )}
    >
      <div className="shell flex h-16 items-center justify-between gap-6">
        <a href="#top" className="flex items-center gap-2.5" aria-label="Aural, volver arriba">
          <Mark className="h-7 w-7 text-ink" />
          <span className="font-display text-[22px] font-semibold tracking-tight">Aural</span>
          <span className="hidden border border-line-2 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.16em] text-muted sm:inline-block">
            local
          </span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Principal">
          {NAV.map((item) => {
            const isActive = active === item.href
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'true' : undefined}
                className={cn(
                  'relative py-1 text-[14px] transition-colors',
                  isActive ? 'text-ink' : 'text-ink/65 hover:text-ink',
                )}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute -bottom-0.5 left-0 h-px bg-terra transition-all duration-300',
                    isActive ? 'w-full' : 'w-0',
                  )}
                />
              </a>
            )
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <span className="hidden border border-line-2 px-2 py-1 font-mono text-[10px] tracking-[0.08em] text-muted md:inline-block">
            v{release.version}
          </span>
          <a href="#descargar" className="btn btn-primary hidden py-2.5 text-[14px] sm:inline-flex">
            <Icon name="download" className="h-4 w-4" />
            Descargar
          </a>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="menu-movil"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            className="flex h-10 w-10 items-center justify-center border border-line-2 text-ink lg:hidden"
          >
            <Icon name={open ? 'close' : 'menu'} className="h-5 w-5" />
          </button>
        </div>
      </div>

      {open && (
        <div id="menu-movil" className="menu-panel border-t border-line bg-paper lg:hidden">
          <nav className="shell flex flex-col py-3" aria-label="Principal móvil">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-line/70 py-3.5 text-[15px] text-ink/80 last:border-0 hover:text-terra"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#descargar"
              onClick={() => setOpen(false)}
              className="btn btn-primary mt-4 mb-2 w-full"
            >
              <Icon name="download" className="h-4 w-4" />
              Descargar Aural
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
