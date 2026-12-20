import type { ReactNode } from 'react'
import { Container } from '../../shared/ui'
import { newTabProps, twoDigits } from '../../shared/format'

// Studio building blocks: mono labels in brackets, grotesk headings, thin dark borders.

export function MonoLabel({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <span className={`font-mono text-[11px] tracking-[0.12em] text-muted uppercase rtl:tracking-normal ${className}`}>{children}</span>
}

export function Section({ id, children, className = '' }: { id?: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={`border-t border-line py-20 sm:py-28 ${className}`}>
      <Container>{children}</Container>
    </section>
  )
}

type SectionHeadingProps = { index: number; label?: string; title: string; lead?: string }

// "[ 02 ] Services" above a large heading, the lead on the opposite side on wide screens.
export function SectionHeading({ index, label, title, lead }: SectionHeadingProps) {
  return (
    <header className="mb-12 grid gap-6 sm:mb-16 lg:grid-cols-[1.4fr_1fr] lg:items-end">
      <div>
        <MonoLabel>
          [ {twoDigits(index)} ] {label}
        </MonoLabel>
        <h2 className="mt-5 font-display text-[clamp(2.5rem,5.5vw,4.5rem)] leading-[0.95] font-medium tracking-[-0.035em] rtl:leading-tight rtl:tracking-normal">
          {title}
        </h2>
      </div>
      {lead && <p className="max-w-md text-muted lg:justify-self-end">{lead}</p>}
    </header>
  )
}

type ButtonLinkProps = { href: string; children: ReactNode; variant?: 'light' | 'accent' | 'ghost'; external?: boolean; className?: string }

const buttonVariants = {
  light: 'bg-ink text-paper hover:bg-white',
  accent: 'bg-accent text-white hover:brightness-110',
  ghost: 'border border-line text-ink hover:border-ink/60',
}

export function ButtonLink({ href, children, variant = 'light', external = false, className = '' }: ButtonLinkProps) {
  return (
    <a
      href={href}
      {...(external && newTabProps)}
      className={`inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-6 text-[15px] font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${buttonVariants[variant]} ${className}`}
    >
      {children}
    </a>
  )
}

