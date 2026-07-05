import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  publicDir: 'public',
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: [
        'images/logo-encantados.png',
        'images/logo-painel.png',
        'images/**/*.{png,jpg,jpeg,webp,svg}',
      ],
      manifest: {
        name: 'Instituto Encantados',
        short_name: 'Encantados',
        description: 'Comunidade forte, futuro melhor — Fortaleza/CE',
        theme_color: '#2D6A4F',
        background_color: '#FAFAF5',
        display: 'standalone',
        orientation: 'portrait',
        start_url: '/',
        icons: [
          { src: '/images/logo-encantados.png', sizes: '192x192', type: 'image/png', purpose: 'any maskable' },
          { src: '/images/logo-encantados.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,jpg,jpeg,webp,svg,woff2}'],
        maximumFileSizeToCacheInBytes: 10 * 1024 * 1024,
      },
    }),
  ],
})
