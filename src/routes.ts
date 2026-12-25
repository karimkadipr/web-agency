import { index, route, type RouteConfig } from '@react-router/dev/routes'
import type { ServiceId } from './data/services'
import { hasServicePages, languageCodes, pricingPath, servicePath, serviceSlugs, variantPath, type Language } from './routing/paths'

// Every page exists once per language; the service pages only where they are written. The paths come from routing/paths, like the links that point to them.
export default [
  index('routes/choose-language.tsx'),
  ...languageCodes.flatMap(languageRoutes),
  route('*', 'routes/not-found.tsx'),
] satisfies RouteConfig

function languageRoutes(language: Language) {
  const services = hasServicePages(language) ? (Object.entries(serviceSlugs) as [ServiceId, string][]) : []
  return [
    route(variantPath(language, 'bold'), 'routes/home.bold.tsx', { id: `${language}/home` }),
    route(variantPath(language, 'editorial'), 'routes/home.editorial.tsx', { id: `${language}/design/editorial` }),
    route(variantPath(language, 'studio'), 'routes/home.studio.tsx', { id: `${language}/design/studio` }),
    route(pricingPath(language), 'routes/pricing.tsx', { id: `${language}/pricing` }),
    ...services.map(([id, slug]) => route(servicePath(language, id), `routes/service.${slug}.tsx`, { id: `${language}/${slug}` })),
  ]
}
