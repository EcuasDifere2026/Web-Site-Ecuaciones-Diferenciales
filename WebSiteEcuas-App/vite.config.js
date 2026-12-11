import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Vercel sirve el sitio en la raíz; GitHub Pages en /<repo>/
  // GITHUB_REPOSITORY ("dueño/repo") lo define GitHub Actions, así el base sigue el nombre del repo
  base: !process.env.VERCEL && process.env.GITHUB_REPOSITORY
    ? `/${process.env.GITHUB_REPOSITORY.split('/')[1]}/`
    : '/',
})
