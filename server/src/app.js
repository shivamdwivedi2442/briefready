import express from 'express';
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
export function createApp({ apiKey, models, fetchFn } = {}) {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1); // real client IP behind Nginx or a host proxy

  app.use(express.json({ limit: '20kb' }));

  app.use('/api/health', createHealthRouter({ apiKey }));
  app.use('/api/analyze', createAnalyzeRouter({ apiKey, models, fetchFn }));

  // Any other /api/* path is an API 404, not the frontend page.
  app.use('/api', (req, res) => res.status(404).json({ error: 'Not found.' }));

  // In production Express serves the built React app on the same origin.
  app.use(express.static(clientDist));

  app.use(errorHandler);
  return app;
}
