import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
  build: {
    rolldownOptions: {
      output: {
        // Long-lived vendor chunks so app changes don't bust the library cache
        codeSplitting: {
          groups: [
            // [/\\] matches either path separator
            { name: 'react', test: /node_modules[/\\](react|react-dom|scheduler)[/\\]/, priority: 30 },
            { name: 'router', test: /node_modules[/\\](react-router|react-router-dom)[/\\]/, priority: 25 },
            { name: 'motion', test: /node_modules[/\\](motion|motion-dom|motion-utils|framer-motion)[/\\]/, priority: 20 },
            { name: 'radix', test: /node_modules[/\\](@radix-ui|radix-ui)[/\\]/, priority: 15 },
            { name: 'vendor', test: /node_modules[/\\]/, priority: 10 },
          ],
        },
      },
    },
  },
})
