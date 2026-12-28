import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const siteUrl = (env.VITE_SITE_URL || 'https://briefready.bbroot.com').replace(/\/+$/, '');

  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'seo-site-url',
        transformIndexHtml(html) {
          return siteUrl ? html.replaceAll('__SITE_URL__', siteUrl) : html;
        },
      },
    ],
    build: {
      minify: 'esbuild',
      sourcemap: false,
      target: 'es2020',
      cssMinify: true,
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (!id.includes('node_modules')) return undefined;
            if (/[\\/]node_modules[\\/](react|react-dom|scheduler)[\\/]/.test(id)) return 'react-vendor';
            return 'vendor';
          },
        },
      },
    },
    server: { proxy: { '/api': 'http://localhost:5000' } },
  };
});
