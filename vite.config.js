import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: './' keeps asset paths relative, so the same build works at a
// domain root, in a subfolder, or opened straight from disk.
export default defineConfig({
  plugins: [react()],
  base: './',
})
