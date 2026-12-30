import path from 'node:path';
import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';
import { mealzoEnquiryVitePlugin } from './server/enquiryPlugin.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [react(), tailwindcss(), mealzoEnquiryVitePlugin(__dirname)],
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: 'three', test: /node_modules\/(three|@react-three)/ },
            { name: 'motion', test: /node_modules\/(gsap|framer-motion|lenis)/ },
          ],
        },
      },
    },
  },
});
