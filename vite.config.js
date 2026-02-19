import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    vue(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icon-light.svg', 'icon-dark.svg', 'apple-touch-icon.png'],
      manifest: {
        name: 'AURA Luxury Store',
        short_name: 'AURA',
        description: 'Redefine your style with premium electronics.',
        start_url: '/',
        display: 'standalone', // يجعل التطبيق يفتح بدون شريط متصفح
        background_color: '#000000', // لون الخلفية عند فتح التطبيق (Splah Screen)
        theme_color: '#000000',
        orientation: 'portrait',
        icons: [
          {
            src: 'pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: 'pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png'
          },
          {
            src: 'pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable' // مهم جداً للأندرويد الحديث (يملأ الأيقونة الدائرية)
          }
        ]
      }
    })
  ],
})