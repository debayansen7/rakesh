import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';
import federation from '@originjs/vite-plugin-federation';

const isDev = process.env.NODE_ENV !== 'production';

/** @param {string} sub @param {number} port */
const remoteUrl = (sub, port) =>
  isDev
    ? `http://localhost:${port}/assets/remoteEntry.js`
    : `https://${sub}.business.com/assets/remoteEntry.js`;

export default defineConfig({
  integrations: [react(), tailwind()],
  vite: {
    plugins: [
      federation({
        name: 'host',
        remotes: {
          contact: remoteUrl('contact', 5001),
          inventory: remoteUrl('inventory', 5002),
          ops: remoteUrl('ops', 5003),
          settings: remoteUrl('settings', 5004),
        },
        shared: ['react', 'react-dom'],
      }),
    ],
    build: {
      target: 'esnext',
      modulePreload: false,
      cssCodeSplit: false,
    },
  },
});
