import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Ganti base jika deploy ke GitHub Pages pada repository bernama tertentu:
  // base: '/nama-repository/',
})