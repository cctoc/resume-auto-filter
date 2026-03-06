import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';
import { copyFileSync, mkdirSync, existsSync } from 'fs';

const distDir = resolve(__dirname, 'dist');
const iconDir = resolve(distDir, 'icons');

function copyManifestAndIcons() {
  return {
    name: 'copy-manifest-and-icons',
    closeBundle() {
      if (!existsSync(distDir)) {
        mkdirSync(distDir, { recursive: true });
      }
      if (!existsSync(iconDir)) {
        mkdirSync(iconDir, { recursive: true });
      }
      copyFileSync(
        resolve(__dirname, 'public/manifest.json'),
        resolve(distDir, 'manifest.json')
      );
      const iconFiles = ['icon16.svg', 'icon48.svg', 'icon128.svg'];
      iconFiles.forEach(file => {
        copyFileSync(
          resolve(__dirname, 'public/icons', file),
          resolve(iconDir, file)
        );
      });
    }
  };
}

export default defineConfig({
  plugins: [react(), copyManifestAndIcons()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        popup: resolve(__dirname, 'popup.html'),
        options: resolve(__dirname, 'options.html'),
        background: resolve(__dirname, 'src/background/index.ts'),
        content: resolve(__dirname, 'src/content/index.ts'),
      },
      output: {
        entryFileNames: (chunkInfo) => {
          const name = chunkInfo.name;
          if (name === 'background' || name === 'content') {
            return `${name}/index.js`;
          }
          return `${name}/[name].js`;
        },
        chunkFileNames: 'chunks/[name].js',
        assetFileNames: (assetInfo) => {
          if (assetInfo.name?.endsWith('.css')) {
            return 'styles/[name][extname]';
          }
          return 'assets/[name][extname]';
        }
      }
    }
  },
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src')
    }
  }
});
