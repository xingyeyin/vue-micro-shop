import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': '/src'
    }
  },
  // 基础路径配置 - 适配子路径部署
  base: './',
  build: {
    // 输出目录
    outDir: 'dist',
    // 资源路径使用相对路径
    assetsDir: 'assets',
    // 关闭 gzip 压缩检测，避免警告
    brotliSize: false,
    chunkSizeWarningLimit: 1500
  }
})
