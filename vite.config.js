import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: './', // Using relative paths so it deploys seamlessly on GitHub Pages
  server: {
    port: 3000,
    open: true,
  },
});
