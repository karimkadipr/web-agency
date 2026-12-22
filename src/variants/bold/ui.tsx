import type { ReactNode } from 'react'
import { Container } from '../../shared/ui'
import { newTabProps } from '../../shared/format'
import { hardShadow } from './styles'

// Bold building blocks: heavy headings, thick black outlines, hard offset shadows.

export function Section({ id, children, className = '' }: { id?: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={`py-20 sm:py-28 ${className}`}>
      <Container>{children}</Container>
    </section>
  )
}

export function SectionHeading({ title, lead, className = 'mb-12 sm:mb-16' }: { title: string; lead?: string; className?: string }) {
  return (
    <header className={`max-w-3xl ${className}`}>
      <h2 className="font-display text-[clamp(2.75rem,7vw,5.5rem)] leading-[0.9] font-extrabold tracking-[-0.045em] text-balance rtl:leading-tight rtl:tracking-normal">
        {title}
      </h2>
      {lead && <p className="mt-5 max-w-2xl text-lg text-muted">{lead}</p>}
    </header>
  )
}

// The largest section title, for the full-width colour blocks.
export function DisplayTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="font-display text-[clamp(3rem,7vw,6rem)] leading-[0.88] font-extrabold tracking-[-0.045em] text-balance rtl:leading-tight rtl:tracking-normal">
      {children}
    </h2>
  )
}

type ButtonLinkProps = { href: string; children: ReactNode; variant?: 'ink' | 'paper'; external?: boolean; className?: string }

const buttonVariants = {
  ink: 'bg-ink text-paper',
  paper: 'bg-paper text-ink',
}

// Buttons press into their shadow on hover.
export function ButtonLink({ href, children, variant = 'ink', external = false, className = '' }: ButtonLinkProps) {
  return (
    <a
      href={href}
      {...(external && newTabProps)}
      className={`inline-flex min-h-13 items-center justify-center gap-2.5 rounded-full border-2 border-ink px-6 text-[15px] font-bold transition ${hardShadow} hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none rtl:hover:-translate-x-[3px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink ${buttonVariants[variant]} ${className}`}
    >
      {children}
    </a>
  )
}

// A six-point asterisk, the brand's sticker.
export function Asterisk({ className = 'size-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M10.6 1h2.8l-.4 8.2 6.9-4.5 1.4 2.4L14 10.8l7.3 3.7-1.4 2.4-6.9-4.5.4 8.2h-2.8l.4-8.2-6.9 4.5-1.4-2.4L10 10.8 2.7 7.1l1.4-2.4L11 9.2Z" />
    </svg>
  )
}
