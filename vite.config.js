import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  build: {
    // Output directory for production build
    outDir: 'dist',
    // Empty output directory before building
    emptyOutDir: true,
    // Multi-page build configuration
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        'rag-workflow': resolve(__dirname, 'projects/rag-workflow.html'),
        'talksane': resolve(__dirname, 'projects/talksane.html'),
        'video-streaming': resolve(__dirname, 'projects/video-streaming.html'),
        'ecommerce': resolve(__dirname, 'projects/ecommerce.html'),
      },
      output: {
        // Manual chunk splitting for better caching
        manualChunks: {
          'vendor': ['fast-check'],
        },
        // Asset file naming
        assetFileNames: (assetInfo) => {
          const info = assetInfo.name.split('.')
          const ext = info[info.length - 1]
          if (/png|jpe?g|svg|gif|tiff|bmp|ico/i.test(ext)) {
            return `assets/images/[name]-[hash][extname]`
          } else if (/woff2?|ttf|otf|eot/i.test(ext)) {
            return `assets/fonts/[name]-[hash][extname]`
          }
          return `assets/[name]-[hash][extname]`
        },
        // JavaScript chunk naming
        chunkFileNames: 'assets/js/[name]-[hash].js',
        // Entry file naming
        entryFileNames: 'assets/js/[name]-[hash].js',
      },
    },
    // JavaScript minification
    minify: 'terser',
    // CSS minification
    cssMinify: true,
    terserOptions: {
      compress: {
        drop_console: true, // Remove console.log in production
        drop_debugger: true,
        pure_funcs: ['console.log', 'console.info'], // Remove specific console methods
      },
      format: {
        comments: false, // Remove comments
      },
    },
    // Optimize chunk size
    chunkSizeWarningLimit: 1000,
    // Disable source maps for production
    sourcemap: false,
    // Asset optimization - inline assets smaller than 4kb
    assetsInlineLimit: 4096,
    // Report compressed size
    reportCompressedSize: true,
    // CSS code splitting
    cssCodeSplit: true,
  },
  // Base public path
  base: '/',
  // Public directory for static assets
  publicDir: 'public',
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./tests/setup.test.js'],
  },
})
