import type { Config } from '@react-router/dev/config'
import { join } from 'node:path'
import { notFoundPath, writeStaticFiles } from './scripts/staticFiles'

// A fully static site: every page is rendered to HTML at build time, with no server at runtime.
export default {
  appDirectory: 'src',
  ssr: false,
  prerender: ({ getStaticPaths }) => [...getStaticPaths(), notFoundPath],
  // All routes ship with the first page, so navigation never asks a server for them.
  routeDiscovery: { mode: 'initial' },
  buildEnd: ({ reactRouterConfig }) => writeStaticFiles(join(reactRouterConfig.buildDirectory, 'client')),
} satisfies Config
