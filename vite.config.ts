import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { crx } from '@crxjs/vite-plugin'
import manifest from './manifest.json'
import path from 'path'
import fs from 'fs'

// Copy background.js to dist/background.js without processing
const copyBackgroundPlugin = {
  name: 'copy-background',
  apply: 'build',
  enforce: 'post',
  generateBundle() {
    const bgSrc = path.resolve(__dirname, 'src/background.js')
    const bgDist = path.resolve(__dirname, 'dist/background.js')
    if (fs.existsSync(bgSrc)) {
      const content = fs.readFileSync(bgSrc, 'utf-8')
      this.emitFile({
        type: 'asset',
        fileName: 'background.js',
        source: content,
      })
    }
  },
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), crx({ manifest }), copyBackgroundPlugin],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    rollupOptions: {
      output: {
        assetFileNames: 'assets/[name]-[hash][extname]',
        chunkFileNames: 'chunks/[name]-[hash].js',
        entryFileNames: '[name].js',
      },
    },
  },
})
