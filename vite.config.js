import path from 'node:path'
import os from 'node:os'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from 'tailwindcss'
import autoprefixer from 'autoprefixer'
import seoPrerender from './scripts/seo-prerender.js'
import careersRolesJson from './scripts/careers-roles-json.js'

// Keep Vite's dep cache off OneDrive. Sync + Defender scanning there slows cold start a lot.
const cacheDir = path.join(os.homedir(), 'AppData', 'Local', 'vite-cache', 'rw-main-frontend')

export default defineConfig({
  plugins: [react(), seoPrerender(), careersRolesJson()],
  cacheDir,
  build: {
    // Plain file names: ad blockers stop files called SocialMedia or BrandConsulting.
    rollupOptions: { output: { chunkFileNames: 'assets/page-[hash].js' } },
  },
  assetsInclude: ['**/*.JPG'],
  css: {
    postcss: {
      plugins: [tailwindcss, autoprefixer],
    },
  },
  server: {
    warmup: {
      clientFiles: ['./src/main.jsx', './src/App.jsx'],
    },
  },
})
