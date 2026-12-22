import type { MetaFunction } from 'react-router'
import { site } from '../config'
import type { PageHandle } from '../routing/page'
import { NotFound } from '../shared/NotFound'

// Pre-rendered once as 404.html, which the host serves for every unknown address.
export const handle: PageHandle = { notFound: true, variant: 'bold' }

export const meta: MetaFunction = () => [{ title: `404 · ${site.brand}` }, { name: 'robots', content: 'noindex' }]

export default NotFound
