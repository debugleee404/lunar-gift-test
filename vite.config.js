import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vercel 배포: 루트(/) 기준. GitHub Pages 쓸 때는 base: '/lunar-gift-test/' 로 바꾸면 됨.
export default defineConfig({
  plugins: [react()],
})
