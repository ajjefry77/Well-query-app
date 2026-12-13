import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  optimizeDeps: {
    exclude: ['maplibre-gl'],
  },
  server: {
    proxy: {
      '/api': {
        target: /^https?:\/\//i.test(process.env.VITE_API_BASE || '')
          ? process.env.VITE_API_BASE
          : 'http://10.27.2.60/v1',
          // : 'https://api.geobox.ir/v1',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ''),
        timeout: 20000,
        proxyTimeout: 20000,
      },
    },
  },
  build: {
    target: 'es2020',
    minify: 'esbuild',
    cssMinify: true,
    sourcemap: false,
    reportCompressedSize: false,
    chunkSizeWarningLimit: 500,
    assetsInlineLimit: 4096,
    cssCodeSplit: true,
    modulePreload: { polyfill: false },
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('maplibre-gl') || id.includes('@mapbox/mapbox-gl-draw')) return 'vendor-maplibre'
            if (id.includes('leaflet')) return 'vendor-leaflet'
            if (id.includes('@turf')) return 'vendor-turf'
            if (id.includes('jszip') || id.includes('shp-write') || id.includes('dxf-write')) return 'vendor-export'
            if (id.includes('vue')) return 'vendor-vue'
          }
        },
      },
    },
  },
})
