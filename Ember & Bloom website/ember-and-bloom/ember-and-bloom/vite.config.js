import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  // Relative paths, so the build also works from a sub-folder.
  base: './',
  plugins: [react(), tailwindcss()],
  // Opens the browser by itself on `npm run dev` and `npm run preview`.
  server: { open: true },
  preview: { open: true },
})
