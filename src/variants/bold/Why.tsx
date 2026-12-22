import type { ReactNode } from 'react'
import { useLanguage } from '../../i18n/language'
import { homePath } from '../../routing/paths'
import { absoluteUrl } from '../../seo/meta'
import { newTabProps } from '../../shared/format'
import { ArrowIcon } from '../../shared/ui'
import { hardShadow } from './styles'
import { Asterisk, Section, SectionHeading } from './ui'
import { DesignPosters, LoadingPage, SearchResult } from './WhyArt'

// The reasons to choose us: three qualities of the site, each with its own picture, then two promises about the service.
export function Why() {
  const { t } = useLanguage()

  return (
    <Section id="why">
      <SectionHeading title={t.why.title} lead={t.why.lead} />
      <div className="grid gap-5 lg:grid-cols-2">
        <DesignPanel />
        <PerformancePanel />
        <SeoPanel />
        <PromisePanel promise={t.why.delivery} href="#process" surface="bg-lime" />
        <PromisePanel promise={t.why.support} href="#support" surface="bg-pink" />
      </div>
    </Section>
  )
}

const panel = 'overflow-hidden rounded-[2rem] border-2 border-ink p-6 sm:p-10'

function DesignPanel() {
  const { t } = useLanguage()

  return (
    <article className={`grid items-center gap-10 bg-lilac lg:col-span-2 lg:grid-cols-2 ${panel}`}>
      <QualityText quality={t.why.design} />
      <DesignPosters />
    </article>
  )
}

function PerformancePanel() {
  const { t } = useLanguage()

  return (
    <article className={`flex flex-col gap-10 bg-ink text-paper ${panel}`}>
      <LoadingPage />
      <QualityText quality={t.why.performance} />
      <div className="mt-auto">
        <PageSpeedLink />
        <p className="mt-4 text-sm text-paper/75">{t.why.performance.testNote}</p>
      </div>
    </article>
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
      className="inline-flex min-h-13 items-center gap-2.5 rounded-full bg-lime px-6 text-[15px] font-bold text-ink transition-colors hover:bg-paper"
    >
      {t.why.performance.test}
      <ArrowIcon />
    </a>
  )
}

function SeoPanel() {
  const { t } = useLanguage()

  return (
    <article className={`flex flex-col gap-10 bg-sky ${panel}`}>
      <SearchResult />
      <QualityText quality={t.why.seo} />
    </article>
  )
}

type Quality = { name: string; title: string; text: string; points: string[] }

function QualityText({ quality }: { quality: Quality }) {
  return (
    <div>
      <p className="w-fit rounded-full border-2 border-current px-3.5 py-1 text-sm font-bold">{quality.name}</p>
      <PanelTitle>{quality.title}</PanelTitle>
      <p className="mt-4 max-w-lg text-lg text-pretty opacity-85">{quality.text}</p>
      <ul className="mt-6 space-y-2.5 font-semibold">
        {quality.points.map((point) => (
          <li key={point} className="flex gap-3">
            <Asterisk className="mt-1 size-4 shrink-0" />
            {point}
          </li>
        ))}
      </ul>
    </div>
  )
}

type ServicePromise = { title: string; text: string; link: string }

function PromisePanel({ promise, href, surface }: { promise: ServicePromise; href: string; surface: string }) {
  return (
    <article className={`flex flex-col ${surface} ${panel} ${hardShadow}`}>
      <PanelTitle>{promise.title}</PanelTitle>
      <p className="mt-4 mb-8 max-w-md text-lg text-pretty">{promise.text}</p>
      <a href={href} className="mt-auto w-fit font-bold underline decoration-2 underline-offset-6 hover:decoration-4">
        {promise.link}
      </a>
    </article>
  )
}

function PanelTitle({ children }: { children: ReactNode }) {
  return (
    <h3 className="mt-5 font-display text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[0.95] font-extrabold tracking-[-0.04em] text-balance first:mt-0 rtl:leading-tight rtl:tracking-normal">
      {children}
    </h3>
  )
}
