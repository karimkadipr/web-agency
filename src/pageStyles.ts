import styles from './index.css?inline'

export const pageStylesId = 'page-styles'

// The site's CSS travels inside each HTML page, so the first paint doesn't wait for a second file.
// In the browser it is read back from the page, which keeps it out of the JavaScript.
export const pageStyles: string = import.meta.env.SSR || import.meta.env.DEV ? styles : stylesAlreadyInPage()

function stylesAlreadyInPage(): string {
  return document.getElementById(pageStylesId)?.textContent ?? ''
}
