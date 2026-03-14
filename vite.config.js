import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    port: 3000,
    open: true,  // auto-open browser when running npm run dev
  },
  build: {
    outDir: 'dist',
  },
});
