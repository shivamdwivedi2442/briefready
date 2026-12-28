import compression from 'compression';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { errorHandler } from './middleware/errorHandler.js';
import { createAnalyzeRouter } from './routes/analyze.js';
import { createHealthRouter } from './routes/health.js';

const clientDist = path.resolve(import.meta.dirname, '../../client/dist');

/**
 * Build the Express app.
 * Dependencies are passed in (apiKey, models, fetchFn) so tests can replace
 * Gemini with a fake fetch function.
 *
 * Request flow:
 *   POST /api/analyze -> routes/analyze.js -> services/gemini.js
 *                                          -> services/verify.js
 */
export function createApp({ apiKey, models, siteUrl = '', fetchFn } = {}) {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1); // real client IP behind Nginx or a host proxy

  app.use(compression());
  app.use(express.json({ limit: '20kb' }));

  app.use('/api/health', createHealthRouter({ apiKey }));
  app.use('/api/analyze', createAnalyzeRouter({ apiKey, models, fetchFn }));

  // Any other /api/* path is an API 404, not the frontend page.
  app.use('/api', (req, res) => res.status(404).json({ error: 'Not found.' }));

  // SEO endpoints use the configured public URL or the request origin.
  const originFor = (req) => siteUrl || `${req.protocol}://${req.get('host')}`;

  app.get('/robots.txt', (req, res) => {
    res.type('text/plain').send(
      ['User-agent: *', 'Allow: /', 'Disallow: /api/', '', `Sitemap: ${originFor(req)}/sitemap.xml`, ''].join('\n'),
    );
  });

  app.get('/sitemap.xml', (req, res) => {
    const origin = originFor(req);
    const lastmod = new Date().toISOString().slice(0, 10);
    res.type('application/xml').send(
      `<?xml version="1.0" encoding="UTF-8"?>\n` +
        `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
        `  <url>\n    <loc>${origin}/</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>1.0</priority>\n  </url>\n` +
        `</urlset>\n`,
    );
  });

  // Serve static files from the client dist directory.
  // We set index: false so that the custom / route below handles index.html.
  app.use(
    express.static(clientDist, {
      dotfiles: 'allow',
      index: false,
      setHeaders(res, filePath) {
        if (filePath.includes(`${path.sep}assets${path.sep}`)) {
          res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
        }
      },
    }),
  );

  // Inject the public origin into the built HTML for canonical, OG and JSON-LD tags.
  const indexFile = path.join(clientDist, 'index.html');
  app.get(['/', '/index.html'], (req, res, next) => {
    fs.readFile(indexFile, 'utf8', (err, html) => {
      if (err) return next();
      res.setHeader('Cache-Control', 'no-cache');
      res.type('html').send(html.replaceAll('__SITE_URL__', originFor(req)));
    });
  });

  app.use(errorHandler);
  return app;
}
