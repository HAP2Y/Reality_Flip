import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: './',          // relative paths — works when deployed to any sub-path or opened via file://
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  },
});
