import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import { z } from 'zod';
import { askGemini } from '../services/gemini.js';
import { verify } from '../services/verify.js';

const requestSchema = z.object({
  text: z.string().trim().min(3).max(5000),
});

// One request = one Gemini call (with model fallback). Keep the endpoint cheap.
const analyzeLimiter = rateLimit({ windowMs: 60_000, limit: 10 });

// POST /api/analyze { text } -> { points, model }
export function createAnalyzeRouter({ apiKey, models, fetchFn }) {
  const router = Router();

  router.post('/', analyzeLimiter, async (req, res) => {
    const parsed = requestSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: 'Paste a request of 3 to 5000 characters.' });
    }

    if (!apiKey) {
      return res.status(503).json({ error: 'AI is not configured.' });
    }

    try {
      const { points, model } = await askGemini(parsed.data.text, { apiKey, models, fetchFn });
      return res.json({ points: verify(parsed.data.text, points), model });
    } catch (error) {
      // Never log the client's request text, only the provider error message.
      console.error(error.message);
      return res.status(502).json({ error: 'AI analysis failed.' });
    }
  });

  return router;
}
