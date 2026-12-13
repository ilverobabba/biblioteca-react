import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    // json-server riscrive db.json a ogni modifica: Vite non deve ricaricare la pagina
    watch: {
      ignored: ['**/db.json'],
    },
  },
})
