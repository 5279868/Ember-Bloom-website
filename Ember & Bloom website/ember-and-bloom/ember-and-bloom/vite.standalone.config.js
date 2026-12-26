import { readFileSync } from 'node:fs'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

const dataUri = (file, type) => `data:${type};base64,${readFileSync(new URL(file, import.meta.url)).toString('base64')}`

/** Folds the JS, CSS, favicon and menu PDF into index.html, so it opens with a double-click. */
const singleFile = () => ({
  name: 'single-file',
  enforce: 'post',
  // Runs last, once Vite has filled in its own placeholders.
  generateBundle: {
    order: 'post',
    handler(_, bundle) {
      const files = Object.values(bundle)
      const css = files.filter((f) => f.fileName.endsWith('.css')).map((f) => f.source).join('\n')
      const js = files.filter((f) => f.type === 'chunk').map((f) => f.code).join('\n')
        .replaceAll('./ember-and-bloom-menu.pdf', () => dataUri('./public/ember-and-bloom-menu.pdf', 'application/pdf'))
        .replaceAll('</script', '<\\/script')
      const html = bundle['index.html']
      html.source = html.source
        .replace(/<script type="module"[^>]*><\/script>/, '')
        .replace(/<link rel="stylesheet"[^>]*>/, () => `<style>${css}</style>`)
        .replace('./favicon.svg', () => dataUri('./public/favicon.svg', 'image/svg+xml'))
        .replace('</body>', () => `<script type="module">${js}</script></body>`)
      html.fileName = 'Ember-and-Bloom.html'
      for (const name of Object.keys(bundle)) if (name !== 'index.html') delete bundle[name]
    },
  },
})

export default defineConfig({
  base: './',
  publicDir: false,
  plugins: [react(), tailwindcss(), singleFile()],
  build: {
    outDir: 'standalone',
    assetsInlineLimit: 100_000_000,
    chunkSizeWarningLimit: 10_000,
    rolldownOptions: { output: { codeSplitting: false } },
  },
})
