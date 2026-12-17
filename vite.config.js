import { defineConfig } from 'vite'

export default defineConfig({
  base: './',
  esbuild: { jsx: 'automatic' },
  build: {
    assetsInlineLimit: 0,
    cssCodeSplit: false,
    modulePreload: false,
    // Обычный внешний скрипт можно запускать и через file://.
    rollupOptions: { output: { format: 'iife', inlineDynamicImports: true } },
  },
})
