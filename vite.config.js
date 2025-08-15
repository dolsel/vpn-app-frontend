import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    host: '0.0.0.0',
    port: 5173,
    hmr: {
      protocol: 'ws',
      host: '5174-iyu8bi9vzyjua3fx60kuz-529d349d.manus.computer',
      clientPort: 443
    },
    allowedHosts: [
      '5174-iyu8bi9vzyjua3fx60kuz-529d349d.manus.computer'
    ]
  }
})
