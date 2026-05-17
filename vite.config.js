import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        works: resolve(__dirname, 'works.html'),
        availableWorks: resolve(__dirname, 'available-works.html'),
        murals: resolve(__dirname, 'murals.html'),
        projects: resolve(__dirname, 'projects.html'),
        vrArt: resolve(__dirname, 'vr-art.html'),
        exhibitions: resolve(__dirname, 'exhibitions.html'),
        about: resolve(__dirname, 'about.html'),
        contact: resolve(__dirname, 'contact.html'),
        privacy: resolve(__dirname, 'privacy.html'),
        returns: resolve(__dirname, 'returns.html'),
        notFound: resolve(__dirname, '404.html')
      }
    }
  }
});
