import { gallerySites } from '../../data/gallerySites'
import { useLanguage } from '../../i18n/language'
import { whatsappLink } from '../../lib/whatsapp'
import { ArrowIcon, Container, WhatsAppIcon } from '../../shared/ui'
import { twoDigits } from '../../shared/format'
import { ButtonLink, MonoLabel } from './ui'
import { dotGrid } from './styles'

export function Hero() {
  const { t } = useLanguage()

  return (
    <section id="top" className="relative overflow-hidden" style={dotGrid}>
      <SignalCircle />
      <Container className="relative flex min-h-[calc(100svh-4.5rem)] flex-col justify-end pt-24 pb-10">
        <MonoLabel className="text-ink/70">[ {t.hero.eyebrow} ]</MonoLabel>
        <h1 className="mt-6 max-w-5xl font-display text-[clamp(3rem,9vw,8rem)] leading-[0.9] font-medium tracking-[-0.045em] text-balance rtl:leading-[1.2] rtl:tracking-normal">
          {t.hero.title}
        </h1>
        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <p className="max-w-xl text-lg text-muted text-pretty">{t.hero.lead}</p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={whatsappLink()} external>
              <WhatsAppIcon />
              {t.hero.primary}
            </ButtonLink>
            <ButtonLink href="#work" variant="ghost">
              {t.hero.secondary}
              <ArrowIcon />
            </ButtonLink>
          </div>
        </div>
        <SectorIndex />
      </Container>
    </section>
  )
}

// The red disc half outside the frame, as on metic.
function SignalCircle() {
  return (
    <div
      aria-hidden="true"
      className="absolute -end-40 -top-24 size-[26rem] rounded-full bg-accent sm:-end-32 sm:size-[40rem] lg:-end-24 lg:size-[46rem]"
      style={{ maskImage: 'linear-gradient(to bottom, black 55%, transparent 100%)' }}
    />
  )
}

// The gallery's sectors, numbered like an index along the bottom of the hero.
function SectorIndex() {
  const { t } = useLanguage()

  return (
    <ul className="mt-16 grid grid-cols-2 border-t border-line pt-5 sm:grid-cols-4 lg:grid-cols-8">
      {gallerySites.map((id, index) => (
        <li key={id} className="py-2 pe-4">
          <MonoLabel className="text-accent">{twoDigits(index + 1)}</MonoLabel>
          <p className="mt-1 text-sm text-ink/80">{t.examples.items[id].sector}</p>
        </li>
      ))}
    </ul>
  )
}
