import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
// Relative base so the build works on GitHub Pages (served under /Outside-Map-Demo/)
export default defineConfig({ plugins: [react()], base: './' })
