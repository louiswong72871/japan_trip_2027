import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { moneyRecordsApiPlugin } from './server/moneyRecordsVite.ts'

export default defineConfig({
  plugins: [react(), tailwindcss(), moneyRecordsApiPlugin()],
  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: true,
  },
  preview: {
    host: '0.0.0.0',
    port: 4173,
  },
})
