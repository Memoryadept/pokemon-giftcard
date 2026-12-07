import { defineConfig } from 'vite';

// Keep built asset URLs relative so the gift also works under a repository path.
export default defineConfig({ base: './' });
