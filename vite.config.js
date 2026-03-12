/* eslint-disable no-undef */
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import eslint from 'vite-plugin-eslint';
import dotenv from 'dotenv';

// https://vite.dev/config/

dotenv.config();
const port = process.env.VITE_APP_PORT
  ? parseInt(process.env.VITE_APP_PORT, 10)
  : 3000;

export default defineConfig({
  plugins: [react(), tailwindcss(), eslint({
    failOnError: false, 
  })],
  server: {
    watch: {
      usePolling: true,
    },
    host: true,
    strictPort: true,
    hmr: {
      port: 24678
    },
    port,
  },
  preview: {
    port,
  },
  build: {
    reportCompressedSize: false, // Disable gzip size calculation
  },
});
