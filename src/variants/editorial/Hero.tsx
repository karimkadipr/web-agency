import { gallerySites } from '../../data/gallerySites'
import { useLanguage } from '../../i18n/language'
import { whatsappLink } from '../../lib/whatsapp'
import { GalleryScreen } from '../../shared/GalleryScreen'
import { Container, WhatsAppIcon } from '../../shared/ui'
import { ButtonLink } from './ui'

const heroSites = gallerySites.slice(0, 3)

export function Hero() {
  const { t } = useLanguage()

  return (
    <section id="top" className="pt-16 pb-20 sm:pt-24 sm:pb-28">
      <Container>
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm tracking-wide text-muted uppercase rtl:normal-case">{t.hero.eyebrow}</p>
          <h1 className="mt-6 font-display text-[clamp(3rem,8vw,6.75rem)] leading-[0.95] tracking-tight text-balance rtl:leading-[1.3] rtl:tracking-normal">
            {t.hero.title}
          </h1>
          <p className="mx-auto mt-7 max-w-2xl text-lg text-muted text-pretty sm:text-xl">{t.hero.lead}</p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <ButtonLink href={whatsappLink()} external>
              <WhatsAppIcon />
              {t.hero.primary}
            </ButtonLink>
            <ButtonLink href="#work" variant="outline">
              {t.hero.secondary}
            </ButtonLink>
          </div>
        </div>
        <HeroGallery />
      </Container>
    </section>
  )
}

// Three work tiles straight under the headline, the middle one raised.
function HeroGallery() {
  return (
    <div className="mt-16 grid gap-5 sm:mt-20 md:grid-cols-3 md:items-end">
      {heroSites.map((id, index) => (
        <div key={id} className={index === 1 ? 'md:-translate-y-8' : 'hidden md:block'}>
          <GalleryScreen id={id} isFirstView className="rounded-2xl border border-line" />
        </div>
      ))}
    </div>
  )
}
