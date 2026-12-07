import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from 'tailwindcss'
import autoprefixer from 'autoprefixer'
import seoPrerender from './scripts/seo-prerender.js'

export default defineConfig({
  plugins: [react(), seoPrerender()],
  assetsInclude: ['**/*.JPG'],
  css: {
    postcss: {
      plugins: [tailwindcss, autoprefixer],
    },
  },
})
