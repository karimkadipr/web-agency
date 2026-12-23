import { site } from '../src/config'
import { resolveSiteUrl } from '../site-url'

// Printed after a build: what would hurt the site if it went online like this.
export function warnIfNotReadyForLaunch() {
  const problems = [
    isLocalAddress(resolveSiteUrl()) && 'No public address: set SITE_URL, or Google gets links to localhost.',
    isPlaceholderNumber(site.whatsappNumber) && 'The WhatsApp number in src/config.ts is a placeholder.',
    site.email.endsWith('@example.com') && 'The email in src/config.ts is a placeholder.',
  ].filter((problem) => problem !== false)

  if (problems.length > 0) console.warn(`\nBefore going online:\n${problems.map((problem) => `  - ${problem}`).join('\n')}\n`)
}

function isLocalAddress(siteUrl: string): boolean {
  return new URL(siteUrl).hostname === 'localhost'
}

function isPlaceholderNumber(number: string): boolean {
  return /0{6,}$/.test(number)
}
