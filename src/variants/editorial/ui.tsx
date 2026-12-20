import type { ReactNode } from 'react'
import { Container } from '../../shared/ui'
import { newTabProps } from '../../shared/format'

// Editorial building blocks: generous spacing, thin serif headings, pill buttons.

export function Section({ id, children, className = '' }: { id?: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={`py-20 sm:py-28 ${className}`}>
      <Container>{children}</Container>
    </section>
  )
}

export function SectionHeading({ title, lead }: { title: string; lead?: string }) {
  return (
    <header className="mb-12 max-w-2xl sm:mb-16">
      <h2 className="font-display text-5xl leading-none sm:text-6xl rtl:leading-tight">{title}</h2>
      {lead && <p className="mt-5 text-lg text-muted">{lead}</p>}
    </header>
  )
}

type ButtonLinkProps = {
  href: string
  children: ReactNode
  variant?: 'solid' | 'outline' | 'light'
  external?: boolean
  className?: string
}

const buttonVariants = {
  solid: 'bg-ink text-paper hover:bg-ink/85',
  outline: 'border border-ink/25 text-ink hover:border-ink',
  light: 'bg-paper text-ink hover:bg-white',
}

export function ButtonLink({ href, children, variant = 'solid', external = false, className = '' }: ButtonLinkProps) {
  return (
    <a
      href={href}
      {...(external && newTabProps)}
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-[15px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${buttonVariants[variant]} ${className}`}
    >
      {children}
    </a>
  )
}
