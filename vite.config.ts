import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('firebase') || id.includes('@firebase')) {
              return 'vendor-firebase';
            }
            if (id.includes('lucide-react')) {
              return 'vendor-icons';
            }
            if (
              id.includes('/react/') ||
              id.includes('/react-dom/') ||
              id.includes('/scheduler/')
            ) {
              return 'vendor-react';
            }
          }
          if (
            id.includes('/src/data/works/') ||
            id.includes('/src/data/salonCatalog.ts') ||
            id.includes('/src/data/composerBiographies.ts') ||
            id.includes('/src/data/recordingDossiers')
          ) {
            return 'data-works';
          }
          if (
            id.includes('/src/data/salonKnowledgeGraph.ts') ||
            id.includes('/src/data/lineageThreads.ts') ||
            id.includes('/src/data/sourceCriticism.ts') ||
            id.includes('/src/data/hungarianConnections.ts')
          ) {
            return 'data-knowledge';
          }
          if (
            id.includes('/src/data/librarySources.ts') ||
            id.includes('/src/data/visualMedia.ts') ||
            id.includes('/src/data/relatedVideos.ts')
          ) {
            return 'data-library';
          }
          return undefined;
        },
      },
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    testTimeout: 20000,
    setupFiles: ['./src/test/setup.ts'],
    include: ['src/**/*.test.{ts,tsx}'],
  },
});
