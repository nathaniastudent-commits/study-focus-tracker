import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' supaya hasil build bisa dibuka dari sub-folder (misalnya GitHub Pages)
export default defineConfig({
  plugins: [react()],
  base: './',
})
