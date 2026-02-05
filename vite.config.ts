import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// // Vite設定（基本のみ）
export default defineConfig({
  plugins: [vue()],
  server: {
    port: 5173,
  },
})
