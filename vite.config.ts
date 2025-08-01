import path from 'path';
import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwind from 'tailwindcss'
import autoprefixer from 'autoprefixer'

export default defineConfig(({ mode }) => {
  const rootDir = path.resolve(__dirname, 'src');
  const env = loadEnv(mode, process.cwd(), '');
  const production = env.NODE_ENV === 'production';
  

  return {
    root: rootDir,
    base: '/',
    appType: 'spa',
    plugins: [
      vue(),
    ],
    define: {
      // Define global variables that might be expected
      global: 'globalThis',
    },
    css: {
      postcss: {
        plugins: [
          autoprefixer(),
          tailwind(),
        ],
      },
    },
    resolve: {
      alias: {
        '@': rootDir,
      },
      // Handle Node.js module resolution
      conditions: ['import', 'module', 'browser', 'default']
    },
    build: {
      minify: production,
      sourcemap: production,
      outDir: path.resolve(rootDir, '..', 'dist'),
      rollupOptions: {
        external: (id) => {
          // Externalize Node.js built-in modules
          const nodeModules = [
            'fsevents',
            'fs', 'path', 'os', 'crypto', 'stream', 'util', 'events', 
            'child_process', 'module', 'url', 'assert', 'zlib', 'tty', 
            'net', 'readline', 'perf_hooks', 'fs/promises'
          ];
          
          // Check if the module is a Node.js built-in
          if (nodeModules.some(mod => id === mod || id.startsWith(`${mod}/`))) {
            return true;
          }
          
          // Externalize node: prefixed modules
          if (id.startsWith('node:')) {
            return true;
          }
          
          return false;
        },
      },
    },
  }
});
