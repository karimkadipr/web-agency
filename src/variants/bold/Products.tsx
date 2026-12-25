import { isOnline, productPageUrl, products, productScreen, type Product } from '../../data/products'
import { useLanguage } from '../../i18n/language'
import { newTabProps } from '../../shared/format'
import { ArrowIcon } from '../../shared/ui'
import { Section, SectionHeading } from './ui'

// Our own software, before the example sites: the first card takes the whole row, the others share the next one.
export function Products() {
  const { t } = useLanguage()

  return (
    <Section id="products" className="bg-card">
      <SectionHeading title={t.products.title} lead={t.products.lead} />
      <div className="grid gap-5 lg:grid-cols-2">
        {products.map((product, index) => (
          <ProductCard key={product.id} product={product} isWide={index === 0} />
        ))}
      </div>
    </Section>
  )
}

export function ProductCard({ product, isWide }: { product: Product; isWide: boolean }) {
  const { t, language } = useLanguage()
  const text = t.products.items[product.id]

  return (
    <article className={`grid gap-8 overflow-hidden rounded-[2rem] p-6 pb-0 sm:p-9 sm:pb-0 ${isWide ? 'lg:col-span-2 lg:grid-cols-[1fr_1.5fr] lg:gap-12' : 'content-between'}`} style={{ background: product.background, color: product.ink }}>
      <div className={isWide ? 'lg:pb-9' : ''}>
        <p className="font-bold">{text.sector}</p>
        <h3 className="mt-2 font-display text-[clamp(2.5rem,5vw,4rem)] leading-none font-extrabold tracking-[-0.045em] rtl:leading-tight rtl:tracking-normal">{text.name}</h3>
        <p className="mt-4 max-w-md text-lg">{text.summary}</p>
        <ProductLinks product={product} />
      </div>
      <img src={productScreen(product, language)} alt={text.screen} width={1200} height={750} loading="lazy" className="h-auto w-full rounded-t-xl" />
    </article>
  )
}

function ProductLinks({ product }: { product: Product }) {
  const { t, language } = useLanguage()
  if (!isOnline(product)) return <p className="mt-7 w-fit rounded-full border-2 border-current px-4 py-2 text-sm font-bold">{t.products.soon}</p>

  return (
    <div className="mt-7 flex flex-wrap gap-3">
      {product.pages.map((page) => (
        <a key={page.id} href={productPageUrl(product, page.path, language)} {...newTabProps} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 font-bold text-ink transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current">
          {t.products.open[page.id]}
          <ArrowIcon />
        </a>
      ))}
    </div>
  )
}
