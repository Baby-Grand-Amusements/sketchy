import { defineConfig } from 'vite'
export default defineConfig({ base: './', server: { port: Number(process.env.PORT) || 5210, strictPort: true } })
