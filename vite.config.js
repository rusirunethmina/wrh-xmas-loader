import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    // Single drop-in file: dist/wrh-xmas-loader.js (fonts + CSS inlined)
    lib: {
      entry: 'src/index.js',
      name: 'WRHXmasLoader',
      formats: ['iife'],
      fileName: () => 'wrh-xmas-loader.js',
    },
    assetsInlineLimit: 1024 * 1024,
    minify: true,
    sourcemap: false,
  },
});
