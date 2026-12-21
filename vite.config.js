import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  publicDir: 'public',
  build: {
    outDir: 'www',
    emptyOutDir: true,
    assetsDir: 'assets',
    sourcemap: false,
    target: 'es2020'
  },
  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: true
  }
});
