import { reactRouter } from '@react-router/dev/vite'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import { resolveSiteUrl } from './site-url.ts'

// https://vite.dev/config/
export default defineConfig({
  plugins: [tailwindcss(), reactRouter()],
  define: {
    __SITE_URL__: JSON.stringify(resolveSiteUrl()),
    __BUILD_YEAR__: JSON.stringify(new Date().getFullYear()),
  },
})
