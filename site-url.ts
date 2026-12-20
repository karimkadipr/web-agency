// The site's public address, for canonical links, language alternates and the sitemap.
// Set SITE_URL to force one (https://www.example.com). On Vercel, the production domain is used by default.
export function resolveSiteUrl(env: NodeJS.ProcessEnv = process.env): string {
  const url = env.SITE_URL ?? vercelProductionUrl(env) ?? 'http://localhost:5173'
  return url.replace(/\/+$/, '')
}

function vercelProductionUrl(env: NodeJS.ProcessEnv): string | undefined {
  const domain = env.VERCEL_PROJECT_PRODUCTION_URL
  return domain ? `https://${domain}` : undefined
}
