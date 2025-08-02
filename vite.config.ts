import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import dts from 'vite-plugin-dts';
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), dts({
    entryRoot: 'src',
    outDir: 'dist',

  }), tailwindcss()],
  build: {
    lib: {
      entry: 'src/index.ts',
      name: 'FileUploadLibrary',
      fileName: (format) => `file-upload-library.${format}.js`,
      formats: ['es', 'cjs'],
    },
    rollupOptions: {
      external: ['react', 'react-dom'], // don't bundle react
      output: {
        globals: {
          react: 'React',
          'react-dom': 'ReactDOM',
        },
      },
    },
    outDir: 'dist',
    emptyOutDir: true, // clean dist folder before building
  },
});