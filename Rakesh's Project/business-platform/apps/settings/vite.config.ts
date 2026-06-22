import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import federation from '@originjs/vite-plugin-federation';
import tailwindcss from 'tailwindcss';
import autoprefixer from 'autoprefixer';

export default defineConfig({
  css: {
    postcss: {
      plugins: [tailwindcss('./tailwind.config.cjs'), autoprefixer()],
    },
  },
  plugins: [
    react(),
    federation({
      name: 'settings',
      filename: 'remoteEntry.js',
      exposes: {
        './SettingsModule': './src/SettingsModule.tsx',
        './BusinessProfileForm': './src/forms/BusinessProfileForm.tsx',
      },
      shared: ['react', 'react-dom'],
    }),
  ],
  build: {
    target: 'esnext',
    modulePreload: false,
    cssCodeSplit: false,
    minify: false,
  },
  server: {
    port: 5004,
    cors: true,
  },
  preview: {
    port: 5004,
    cors: true,
  },
});
