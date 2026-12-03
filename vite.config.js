import { defineConfig } from 'vite';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';
import { onRequestPost as scanCatPost, onRequestOptions as scanCatOptions } from './functions/api/scan-cat-response.js';
import { onRequestPost as scanXatPost, onRequestOptions as scanXatOptions } from './functions/api/scan-xat-response.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

function createApiMiddleware() {
  return async (req, res, next) => {
    const rawUrl = req.url || '';
    const [pathname] = rawUrl.split('?');
    const isCatScan = pathname === '/api/scan-cat-response' || pathname === '/api/scan-cat-response/';
    const isXatScan = pathname === '/api/scan-xat-response' || pathname === '/api/scan-xat-response/';
    if (isCatScan || isXatScan) {
      const handleOptions = isXatScan ? scanXatOptions : scanCatOptions;
      const handlePost = isXatScan ? scanXatPost : scanCatPost;
      if (req.method === 'OPTIONS') {
        const response = await handleOptions();
        res.statusCode = response.status;
        response.headers.forEach((v, k) => res.setHeader(k, v));
        res.end();
        return;
      }
      if (req.method === 'POST') {
        const chunks = [];
        for await (const chunk of req) chunks.push(chunk);
        const bodyText = Buffer.concat(chunks).toString('utf8');
        const webReq = new Request(`http://${req.headers.host || 'localhost'}${rawUrl}`, {
          method: 'POST',
          headers: req.headers,
          body: bodyText
        });
        const response = await handlePost({ request: webReq });
        res.statusCode = response.status;
        response.headers.forEach((v, k) => res.setHeader(k, v));
        res.end(await response.text());
        return;
      }
    }
    next();
  };
}

export default defineConfig({
  plugins: [
    {
      name: 'html-clean-urls',
      configureServer(server) {
        server.middlewares.use(createApiMiddleware());
        server.middlewares.use((req, res, next) => {
          const rawUrl = req.url || '';
          const [pathname, search] = rawUrl.split('?');
          if (pathname === '/tools/cat-college-predictor' || pathname === '/tools/cat-college-predictor/') {
            req.url = '/tools/cat-college-predictor/index.html' + (search ? '?' + search : '');
          }
          next();
        });
      },
      configurePreviewServer(server) {
        server.middlewares.use(createApiMiddleware());
      }
    }
  ],
  server: {
    proxy: {
      '/admin': {
        target: 'https://crm-admin.findmycollege-mba.workers.dev',
        changeOrigin: true,
        secure: true,
      }
    }
  },
  build: {
    cssCodeSplit: true,
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html')
      },
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/canvas-confetti')) {
            return 'vendor-confetti';
          }
          if (id.includes('src/data/collegesData.js')) {
            return 'data-colleges';
          }
          if (id.includes('src/data/blogs') || id.includes('src/data/blogsData.js')) {
            return 'data-blogs';
          }
          if (
            id.includes('src/data/catMock') ||
            id.includes('src/data/xatMock') ||
            id.includes('src/data/cmatMock') ||
            id.includes('src/data/snapMock') ||
            id.includes('src/data/nmatMock') ||
            id.includes('src/data/mockTestsData.js')
          ) {
            return 'data-mocktests';
          }
          if (id.includes('src/data/aiuOfficialData.js')) {
            return 'data-aiu';
          }
        }
      }
    }
  }
});
