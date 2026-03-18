import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/Anatomie-de-la-Democratie-belge/',
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
