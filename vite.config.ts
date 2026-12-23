/// <reference types="vitest/config" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base './' faz o mesmo build funcionar na Vercel, no GitHub Pages e numa pasta qualquer.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  build: {
    target: 'es2020',
    // Duas páginas: o site (index.html) e as ferramentas financeiras (ferramentas/index.html)
    rollupOptions: { input: { principal: 'index.html', ferramentas: 'ferramentas/index.html' } },
  },
  test: { environment: 'node', include: ['src/**/*.test.ts', 'src/**/*.test.tsx'] },
})
