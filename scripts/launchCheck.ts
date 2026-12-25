import { site } from '../src/config'
import { isOnline, products } from '../src/data/products'
import { resolveSiteUrl } from '../site-url'

// Printed after a build: what would hurt the site if it went online like this.
export function warnIfNotReadyForLaunch() {
  const problems = [
    isLocalAddress(resolveSiteUrl()) && 'No public address: set SITE_URL, or Google gets links to localhost.',
    isPlaceholderNumber(site.whatsappNumber) && 'The WhatsApp number in src/config.ts is a placeholder.',
    offlineProducts().length > 0 && `These products have no address in src/config.ts, so their cards say "coming soon": ${offlineProducts().join(', ')}.`,
    site.email.endsWith('@example.com') && 'The email in src/config.ts is a placeholder.',
  ].filter((problem) => problem !== false)

  if (problems.length > 0) console.warn(`\nBefore going online:\n${problems.map((problem) => `  - ${problem}`).join('\n')}\n`)
}

function offlineProducts(): string[] {
  return products.filter((product) => !isOnline(product)).map((product) => product.id)
}

function isLocalAddress(siteUrl: string): boolean {
  return new URL(siteUrl).hostname === 'localhost'
}

function isPlaceholderNumber(number: string): boolean {
  return /0{6,}$/.test(number)
}
