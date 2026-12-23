import type { ReactNode } from 'react'

// The small line icons on the "Why us" road.

function LineIcon({ children, className = 'size-5 lg:size-7' }: { children: ReactNode; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      {children}
    </svg>
  )
}

export function BrushIcon() {
  return (
    <LineIcon>
      <path d="m10 13 9.5-9.5a1.4 1.4 0 0 1 2 2L12 15" />
      <path d="M10.5 13.5c-3-1-5 .8-5.3 3-.2 1.7-1 2.7-2.7 3.2 3.5 2 8.5 1.3 9.2-2.2.3-1.6-.1-3.2-1.2-4Z" />
    </LineIcon>
  )
}

export function BoltIcon() {
  return (
    <LineIcon>
      <path d="M13.5 2 4.5 13.5H11L10 22l9.5-12H13Z" />
    </LineIcon>
  )
}

export function SearchIcon({ className }: { className?: string }) {
  return (
    <LineIcon className={className}>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m15.5 15.5 5.5 5.5" />
    </LineIcon>
  )
}

export function ClockIcon() {
  return (
    <LineIcon>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.5 2" />
    </LineIcon>
  )
}

export function LifebuoyIcon() {
  return (
    <LineIcon>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="3.5" />
      <path d="m5.7 5.7 3.8 3.8M14.5 14.5l3.8 3.8M18.3 5.7l-3.8 3.8M9.5 14.5l-3.8 3.8" />
    </LineIcon>
  )
}
