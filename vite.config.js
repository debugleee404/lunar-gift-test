import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages 배포용 설정
// - 프로젝트 레포 이름이 'lunar-gift-test'라고 가정
// - 레포 이름이 다르면 base 값을 '/레포이름/' 형태로 바꿔 주세요.
export default defineConfig({
  plugins: [react()],
  base: '/lunar-gift-test/',
})
