import { Router } from 'express';

// GET /api/health -> tells the client whether the server and AI are available.
export function createHealthRouter({ apiKey }) {
  const router = Router();
  router.get('/', (req, res) => res.json({ ok: true, ai: Boolean(apiKey) }));
  return router;
}
