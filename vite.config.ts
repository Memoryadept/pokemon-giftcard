import { defineConfig } from 'vite';

export default defineConfig({
  base: './', // Keep assets relative for static hosting under a repository path.
  build: {
    // Include older phones and QR in-app browsers, not only Vite's modern default.
    target: ['es2020', 'safari14.1'],
  },
});
