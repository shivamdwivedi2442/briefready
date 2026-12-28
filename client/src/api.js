import { analyze } from './analyze.js';

// Uses the server (AI + quote check) when it is available, otherwise the built-in rules.
export async function getBrief(text) {
  try {
    const res = await fetch(`${import.meta.env.VITE_API_URL ?? ''}/api/analyze`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text }),
      signal: AbortSignal.timeout(20000),
    });
    if (!res.ok) throw new Error(res.status);
    const { points } = await res.json();
    if (!Array.isArray(points)) throw new Error('bad response');
    return { points, engine: 'ai' };
  } catch {
    return { points: analyze(text), engine: 'rules' };
  }
}
