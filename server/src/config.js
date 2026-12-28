import { DEFAULT_MODELS } from './services/gemini.js';

// Read all environment variables in one place so the server entry file and
// tests never parse process.env themselves.
export function loadConfig(env = process.env) {
  const apiKey = env.GEMINI_API_KEY ?? '';
  const customModels = (env.GEMINI_MODELS ?? '')
    .split(',')
    .map((model) => model.trim())
    .filter(Boolean);

  return {
    port: Number(env.PORT) || 5000,
    siteUrl: (env.SITE_URL || 'https://briefready.bbroot.com').replace(/\/+$/, ''),
    apiKey,
    // Empty GEMINI_MODELS means "use the built-in order".
    models: customModels.length > 0 ? customModels : DEFAULT_MODELS,
  };
}
