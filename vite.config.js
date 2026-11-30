import { defineConfig } from 'vite';
import vituum from 'vituum';
import pug from '@vituum/vite-plugin-pug';
import path from 'path';

export default defineConfig(({ command }) => ({
  // dev: base = '/', build і preview: підшлях репозиторію на GitHub Pages
  base: command === 'build' || process.argv.includes('preview') ? '/landing-bang-olufsen/' : '/',
  build: {
    // не вбудовувати дрібні зображення в HTML як base64: кожне зображення — окремий файл
    assetsInlineLimit: 0,
  },
  plugins: [
    vituum({
      imports: {
        filenamePattern: {
          '+.css': [],
          '+.scss': [],
        },
      },
    }),
    pug({ root: './src' }),
  ],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, 'src'),
      '@assets': path.resolve(import.meta.dirname, 'src/assets'),
    },
  },
}));
