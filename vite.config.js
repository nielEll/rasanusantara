import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // Three.js dan React Three Fiber berada di satu chunk 3D yang dimuat lazy.
    chunkSizeWarningLimit: 1100,
  },
})
