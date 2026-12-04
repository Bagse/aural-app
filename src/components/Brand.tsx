import type { ReactNode } from 'react'

interface Props {
  className?: string
}

export function Mark({ className = 'h-7 w-7' }: Props) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true" focusable="false">
      <rect x="2.5" y="11" width="3.6" height="10" rx="1.8" fill="currentColor" />
      <rect x="9.2" y="4.5" width="3.6" height="23" rx="1.8" fill="var(--color-terra)" />
      <rect x="15.9" y="8.5" width="3.6" height="15" rx="1.8" fill="currentColor" />
      <rect x="22.6" y="13" width="3.6" height="6" rx="1.8" fill="currentColor" />
    </svg>
  )
}

interface LabelProps {
  number: string
  children: ReactNode
  tone?: 'light' | 'dark'
}

export function SectionLabel({ number, children, tone = 'light' }: LabelProps) {
  return (
    <p
      className={`label flex items-center gap-3 ${
        tone === 'dark' ? 'text-paper/55' : 'text-muted'
      }`}
    >
      <span className={tone === 'dark' ? 'text-terra-light' : 'text-terra'}>{number}</span>
      <span className="h-px w-8 bg-current opacity-40" aria-hidden="true" />
      <span>{children}</span>
    </p>
  )
}
