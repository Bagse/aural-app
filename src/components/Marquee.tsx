import { SITES } from '../data/site'

function Group({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {SITES.map((site) => (
        <span key={site} className="flex items-center">
          <span className="px-6 font-mono text-[11px] tracking-[0.16em] text-ink/60 uppercase md:px-8">
            {site}
          </span>
          <span className="h-1 w-1 rotate-45 bg-terra/50" aria-hidden="true" />
        </span>
      ))}
      <span className="px-6 font-mono text-[11px] tracking-[0.16em] text-ink/35 uppercase md:px-8">
        +1000 sitios
      </span>
    </div>
  )
}

export function Marquee() {
  return (
    <div className="marquee overflow-hidden border-y border-line bg-paper-2/60 py-4">
      <div className="marquee-track">
        <Group />
        <Group hidden />
      </div>
      <span className="sr-only">
        Compatible con YouTube, TikTok, Instagram, X, Vimeo, SoundCloud, Twitch, Facebook y más de
        1000 sitios.
      </span>
    </div>
  )
}
