import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Fast dev + optimized prod build. base:'./' makes the built bundle work
// from any path (including `npm run preview` and static hosts).
export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    target: 'es2018',
    cssCodeSplit: true,
  },
})
