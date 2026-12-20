import { projects } from '../../data/projects'
import { useLanguage } from '../../i18n/language'
import { whatsappLink } from '../../lib/whatsapp'
import { ArrowIcon, Container, WhatsAppIcon } from '../../shared/ui'
import { Asterisk, ButtonLink } from './ui'

// One big orange block with the headline at its foot (Locomotive), then a ribbon of sectors.
export function Hero() {
  const { t } = useLanguage()

  return (
    <section id="top" className="pt-3">
      <Container className="max-w-7xl">
        <div className="relative flex min-h-[calc(100svh-6.5rem)] flex-col justify-between overflow-hidden rounded-[2rem] bg-accent p-6 sm:rounded-[2.5rem] sm:p-12">
          <Sticker />
          <span className="w-fit rounded-full border-2 border-ink bg-paper px-4 py-1.5 text-sm font-bold">{t.hero.eyebrow}</span>
          <div className="relative mt-24">
            <h1 className="max-w-5xl font-display text-[clamp(3.25rem,10vw,9.5rem)] leading-[0.86] font-extrabold tracking-[-0.055em] text-balance rtl:leading-[1.15] rtl:tracking-normal">
              {t.hero.title}
            </h1>
            <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
              <p className="max-w-xl text-lg font-medium text-pretty sm:text-xl">{t.hero.lead}</p>
              <div className="flex flex-col gap-4 sm:flex-row">
                <ButtonLink href={whatsappLink()} external>
                  <WhatsAppIcon />
                  {t.hero.primary}
                </ButtonLink>
                <ButtonLink href="#work" variant="paper">
                  {t.hero.secondary}
                  <ArrowIcon />
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </Container>
      <SectorRibbon />
    </section>
  )
}

// A lime badge that turns slowly in the corner of the hero.
function Sticker() {
  return (
    <div aria-hidden="true" className="absolute end-6 top-6 grid size-24 place-items-center rounded-full border-2 border-ink bg-lime sm:end-12 sm:top-12 sm:size-36">
      <Asterisk className="motion-spin size-14 animate-[spin_14s_linear_infinite] sm:size-20" />
    </div>
  )
}

// The six sectors scrolling past on a black band. Shown twice so the loop has no gap.
function SectorRibbon() {
  const { t } = useLanguage()
  const sectors = projects.map((project) => t.projects[project.id].sector)

  return (
    <div className="mt-3 overflow-hidden bg-ink py-4 text-paper" aria-label={t.work.title}>
      <ul className="marquee-track flex w-max">
        {[...sectors, ...sectors].map((sector, index) => (
          <li key={index} aria-hidden={index >= sectors.length} className="flex items-center gap-6 pe-6 font-display text-2xl font-bold tracking-[-0.03em] whitespace-nowrap sm:text-3xl rtl:tracking-normal">
            {sector}
            <Asterisk className="size-6 text-accent" />
          </li>
        ))}
      </ul>
    </div>
  )
}
