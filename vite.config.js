import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [ tailwindcss(),react()],
  server: {
    proxy: {
      '/ping': 'http://localhost:8001',
      '/users': 'http://localhost:8001'
    }
  }
})
