import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages 전용: https://debugleee404.github.io/lunar-gift-test/
export default defineConfig({
  plugins: [react()],
  base: '/lunar-gift-test/',
})
