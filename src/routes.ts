import { index, route, type RouteConfig } from '@react-router/dev/routes'
import type { ProjectId } from './data/projects'
import { languageCodes, projectPath, projectSlugs, variantPath, type Language } from './routing/paths'

// Every page exists once per language. The paths come from routing/paths, like the links that point to them.
export default [
  index('routes/choose-language.tsx'),
  ...languageCodes.flatMap(languageRoutes),
  route('*', 'routes/not-found.tsx'),
] satisfies RouteConfig

function languageRoutes(language: Language) {
  const projects = Object.entries(projectSlugs) as [ProjectId, string][]
  return [
    route(variantPath(language, 'bold'), 'routes/home.bold.tsx', { id: `${language}/home` }),
    route(variantPath(language, 'editorial'), 'routes/home.editorial.tsx', { id: `${language}/design/editorial` }),
    route(variantPath(language, 'studio'), 'routes/home.studio.tsx', { id: `${language}/design/studio` }),
    ...projects.map(([id, slug]) => route(projectPath(language, id), `routes/work.${slug}.tsx`, { id: `${language}/work/${slug}` })),
  ]
}
