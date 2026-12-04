import type { IconName } from '../data/site'

interface Props {
  name: IconName
  className?: string
  strokeWidth?: number
}

export function Icon({ name, className = 'h-5 w-5', strokeWidth = 1.5 }: Props) {
  const common = {
    className,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
    focusable: false,
  }

  switch (name) {
    case 'video':
      return (
        <svg {...common}>
          <rect x="3" y="5" width="18" height="14" rx="1.5" />
          <path d="M10 9.2v5.6l4.8-2.8L10 9.2Z" />
        </svg>
      )
    case 'audio':
      return (
        <svg {...common}>
          <path d="M4 14v-4M8 17V7M12 20V4M16 16V8M20 13v-2" />
        </svg>
      )
    case 'tag':
      return (
        <svg {...common}>
          <path d="M4 5.5V12l7 7 8-8-7-7H5.5A1.5 1.5 0 0 0 4 5.5Z" />
          <circle cx="8.5" cy="8.5" r="1.2" />
        </svg>
      )
    case 'queue':
      return (
        <svg {...common}>
          <path d="M4 6h16M4 12h16M4 18h9" />
          <path d="M17 16.5v3M15.5 18h3" />
        </svg>
      )
    case 'history':
      return (
        <svg {...common}>
          <path d="M4 12a8 8 0 1 0 2.4-5.7L4 8.5" />
          <path d="M4 4.5v4h4" />
          <path d="M12 8v4.4l3 1.8" />
        </svg>
      )
    case 'folder':
      return (
        <svg {...common}>
          <path d="M3.5 7.5A1.5 1.5 0 0 1 5 6h4l2 2h8a1.5 1.5 0 0 1 1.5 1.5v8A1.5 1.5 0 0 1 19 19H5a1.5 1.5 0 0 1-1.5-1.5v-10Z" />
        </svg>
      )
    case 'download':
      return (
        <svg {...common}>
          <path d="M12 4v10" />
          <path d="m8 10.5 4 4 4-4" />
          <path d="M4.5 19h15" />
        </svg>
      )
    case 'arrow':
      return (
        <svg {...common}>
          <path d="M4 12h15" />
          <path d="m13.5 6.5 6 5.5-6 5.5" />
        </svg>
      )
    case 'check':
      return (
        <svg {...common}>
          <path d="m4.5 12.5 5 5 10-11" />
        </svg>
      )
    case 'dash':
      return (
        <svg {...common}>
          <path d="M5 12h14" />
        </svg>
      )
    case 'plus':
      return (
        <svg {...common}>
          <path d="M12 5v14M5 12h14" />
        </svg>
      )
    case 'close':
      return (
        <svg {...common}>
          <path d="m6 6 12 12M18 6 6 18" />
        </svg>
      )
    case 'left':
      return (
        <svg {...common}>
          <path d="m14.5 5.5-6 6.5 6 6.5" />
        </svg>
      )
    case 'right':
      return (
        <svg {...common}>
          <path d="m9.5 5.5 6 6.5-6 6.5" />
        </svg>
      )
    case 'shield':
      return (
        <svg {...common}>
          <path d="M12 3.5 5 6v5.5c0 4.3 2.9 7.6 7 9 4.1-1.4 7-4.7 7-9V6l-7-2.5Z" />
          <path d="m9 12 2.2 2.2L15.5 10" />
        </svg>
      )
    case 'lock':
      return (
        <svg {...common}>
          <rect x="5" y="10.5" width="14" height="9" rx="1.5" />
          <path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" />
        </svg>
      )
    case 'windows':
      return (
        <svg {...common}>
          <path d="M4 5.8 11 4.7v6.6H4V5.8ZM13 4.4 20 3.3v8H13V4.4ZM4 13.2h7v6.1l-7-1.1v-5ZM13 13.2h7v7.5l-7-1.1v-6.4Z" />
        </svg>
      )
    case 'copy':
      return (
        <svg {...common}>
          <rect x="9" y="9" width="11" height="11" rx="1.5" />
          <path d="M15 6.5V5.5A1.5 1.5 0 0 0 13.5 4h-8A1.5 1.5 0 0 0 4 5.5v8A1.5 1.5 0 0 0 5.5 15h1" />
        </svg>
      )
    case 'external':
      return (
        <svg {...common}>
          <path d="M13 5h6v6" />
          <path d="m19 5-8 8" />
          <path d="M18 14v4.5A1.5 1.5 0 0 1 16.5 20h-11A1.5 1.5 0 0 1 4 18.5v-11A1.5 1.5 0 0 1 5.5 6H10" />
        </svg>
      )
    case 'menu':
      return (
        <svg {...common}>
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      )
  }
}
