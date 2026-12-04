import { useEffect, useRef } from 'react'
import { SCREENS } from '../data/site'
import { asset } from '../lib/format'
import { Icon } from './Icons'

interface Props {
  open: boolean
  index: number
  onChange: (index: number) => void
  onClose: () => void
}

export function Lightbox({ open, index, onChange, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  const screen = SCREENS[index]
  const total = SCREENS.length

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  useEffect(() => {
    if (!open) return

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') onChange((index + 1) % total)
      if (event.key === 'ArrowLeft') onChange((index - 1 + total) % total)
    }

    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, index, onChange, total])

  return (
    <dialog
      ref={ref}
      aria-label={`Captura: ${screen.title}`}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === ref.current) onClose()
      }}
      className="text-paper"
    >
      <div className="w-[min(92vw,1180px)]">
        <div className="mb-2 flex items-center justify-between font-mono text-[10px] tracking-[0.16em] uppercase">
          <span className="text-paper/60">
            {screen.label} · {index + 1} / {total}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center border border-paper/25 text-paper/80 transition-colors hover:border-paper hover:text-paper"
            aria-label="Cerrar captura"
          >
            <Icon name="close" className="h-4 w-4" />
          </button>
        </div>

        {open && (
          <picture>
            <source type="image/webp" srcSet={asset(`${screen.img}.webp`)} />
            <img
              src={asset(`${screen.img}.png`)}
              alt={`${screen.title}. ${screen.text}`}
              width={1440}
              height={900}
              className="max-h-[76vh] w-full border border-paper/20 bg-[#0b0b12] object-contain"
            />
          </picture>
        )}

        <div className="mt-3 flex items-center justify-between">
          <button
            type="button"
            onClick={() => onChange((index - 1 + total) % total)}
            className="flex items-center gap-2 font-mono text-[11px] tracking-[0.1em] text-paper/60 uppercase transition-colors hover:text-paper"
          >
            <Icon name="left" className="h-4 w-4" />
            Anterior
          </button>
          <p className="hidden max-w-md text-center text-[12.5px] text-paper/50 sm:block">
            {screen.title}
          </p>
          <button
            type="button"
            onClick={() => onChange((index + 1) % total)}
            className="flex items-center gap-2 font-mono text-[11px] tracking-[0.1em] text-paper/60 uppercase transition-colors hover:text-paper"
          >
            Siguiente
            <Icon name="right" className="h-4 w-4" />
          </button>
        </div>
      </div>
    </dialog>
  )
}
