import type { ReactNode } from 'react'
import { useLanguage } from '../../i18n/language'
import { whatsappLink } from '../../lib/whatsapp'
import { homePath } from '../../routing/paths'
import { absoluteUrl } from '../../seo/meta'
import { newTabProps } from '../../shared/format'
import { ArrowIcon, WhatsAppIcon } from '../../shared/ui'
import { Asterisk, ButtonLink, Section, SectionHeading } from './ui'
import { DesignPosters, LoadingPage, SearchResult } from './WhyArt'
import { BoltIcon, BrushIcon, ClockIcon, LifebuoyIcon, SearchIcon } from './WhyIcons'
import { WhyRoad, type RoadStop } from './WhyRoad'

// The reasons to choose us, along a road that leads to a conversation:
// three qualities of the site, each with its own picture, then two promises about the service.
export function Why() {
  const { t } = useLanguage()
  const stops: RoadStop[] = [
    { id: 'design', icon: <BrushIcon />, surface: 'bg-lilac', content: <DesignReason /> },
    { id: 'performance', icon: <BoltIcon />, surface: 'bg-ink text-paper', content: <PerformanceReason /> },
    { id: 'seo', icon: <SearchIcon className="size-5 lg:size-7" />, surface: 'bg-sky', content: <SeoReason /> },
    { id: 'delivery', icon: <ClockIcon />, surface: 'bg-lime', content: <PromiseText promise={t.why.delivery} href="#process" /> },
    { id: 'support', icon: <LifebuoyIcon />, surface: 'bg-pink', content: <PromiseText promise={t.why.support} href="#support" /> },
  ]

  return (
    <Section id="why">
      <SectionHeading title={t.why.title} className="mb-10 sm:mb-14 lg:mx-auto lg:text-center" />
      <WhyRoad stops={stops} />
      <RoadEnd />
    </Section>
  )
}

function RoadEnd() {
  const { t } = useLanguage()

  return (
    <div className="flex lg:justify-center">
      <ButtonLink href={whatsappLink()} external>
        <WhatsAppIcon />
        {t.hero.primary}
      </ButtonLink>
    </div>
  )
}

function DesignReason() {
  const { t } = useLanguage()

  return (
    <div className="grid grid-cols-1 gap-8">
      <DesignPosters />
      <QualityText quality={t.why.design} />
    </div>
  )
}

function PerformanceReason() {
  const { t } = useLanguage()

  return (
    <div className="grid grid-cols-1 gap-8">
      <LoadingPage />
      <QualityText quality={t.why.performance} />
      <PageSpeedLink />
    </div>
  )
}

function SeoReason() {
  const { t } = useLanguage()

  return (
    <div className="grid grid-cols-1 gap-8">
      <SearchResult />
      <QualityText quality={t.why.seo} />
    </div>
  )
}

// Our proof of speed: Google's own tool, opened on this page. It needs the site to be online.
function PageSpeedLink() {
  const { t, language } = useLanguage()
  const pageUrl = encodeURIComponent(absoluteUrl(homePath(language)))

  return (
    <a
      href={`https://pagespeed.web.dev/analysis?url=${pageUrl}`}
      {...newTabProps}
      className="inline-flex min-h-13 w-fit items-center gap-2.5 rounded-full bg-lime px-6 text-[15px] font-bold text-ink transition-colors hover:bg-paper"
    >
      {t.why.performance.test}
      <ArrowIcon />
    </a>
  )
}

type Quality = { name: string; title: string; points: string[] }

function QualityText({ quality }: { quality: Quality }) {
  return (
    <div>
      <p className="w-fit rounded-full border-2 border-current px-3.5 py-1 text-sm font-bold">{quality.name}</p>
      <PanelTitle>{quality.title}</PanelTitle>
      <ul className="mt-6 space-y-2.5 text-lg font-semibold sm:text-xl">
        {quality.points.map((point) => (
          <li key={point} className="flex gap-3">
            <Asterisk className="mt-1.5 size-4 shrink-0" />
            {point}
          </li>
        ))}
      </ul>
    </div>
  )
}

type ServicePromise = { title: string; text: string; link: string }

function PromiseText({ promise, href }: { promise: ServicePromise; href: string }) {
  return (
    <>
      <PanelTitle>{promise.title}</PanelTitle>
      <p className="mt-4 mb-6 text-lg font-semibold sm:text-xl">{promise.text}</p>
      <a href={href} className="font-bold underline decoration-2 underline-offset-6 hover:decoration-4">
        {promise.link}
      </a>
    </>
  )
}

function PanelTitle({ children }: { children: ReactNode }) {
  return (
    <h3 className="mt-5 font-display text-[clamp(2rem,3.6vw,3rem)] leading-[0.95] font-extrabold tracking-[-0.04em] text-balance first:mt-0 rtl:leading-tight rtl:tracking-normal">
      {children}
    </h3>
  )
}
