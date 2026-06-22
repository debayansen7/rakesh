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
      name: 'ops',
      filename: 'remoteEntry.js',
      exposes: {
        './OpsModule': './src/OpsModule.tsx',
        './TaskQueueWidget': './src/widgets/TaskQueueWidget.tsx',
        './ShiftStatusWidget': './src/widgets/ShiftStatusWidget.tsx',
      },
      // nanostores + the shared-store package must stay singletons so widgets
      // mounted independently (here or from other remotes) read/write the same store instance.
      shared: ['react', 'react-dom', 'nanostores', '@nanostores/react', '@platform/shared-store'],
    }),
  ],
  build: {
    target: 'esnext',
    modulePreload: false,
    cssCodeSplit: false,
    minify: false,
  },
  server: {
    port: 5003,
    cors: true,
  },
  preview: {
    port: 5003,
    cors: true,
  },
});
