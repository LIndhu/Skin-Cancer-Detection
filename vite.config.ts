import path from 'path';
import { defineConfig } from 'vite';

export default defineConfig({
  define: {
    // We'll handle API key through config.js instead of environment variables
    'process.env.API_KEY': 'window.process?.env?.API_KEY || ""'
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    }
  },
  server: {
    port: 5173,
    open: true
  }
});
