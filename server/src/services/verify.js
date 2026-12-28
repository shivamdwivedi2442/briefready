import { z } from 'zod';
import { FIELDS, NEGATION, TBC, addVague, analyze } from '../../../client/src/analyze.js';

const FIELD_KEYS = FIELDS.map((field) => field.key);

const VAGUE = /^(?:a |an |the )?(?:modern|simple|clean|nice|professional|cool|attractive|best|asap|quickly|soon|fast|urgent(?:ly)?|sundar|acha|achha|accha|badhiya|jaldi|turant)$/i;

// Shape expected from the AI before any trust checks.
export const aiSchema = z.object({
  points: z.array(z.object({
    field: z.enum(FIELD_KEYS),
    status: z.enum(['confirmed', 'unclear', 'missing']),
    quote: z.string().max(1000).default(''),
  })).max(60),
});

// "No login" is a limit on the work, not a feature to build.
function moveNegatedFeaturesToConstraints(points) {
  return points.map((point) =>
    point.field === 'features' && NEGATION.test(point.quote)
      ? { ...point, field: 'constraints' }
      : point,
  );
}

// Keep only AI points whose quote really exists in the request. A vague
// single-word quote can never be confirmed.
function verifiedSuggestionsForField(text, fieldKey, suggestions) {
  const found = [];
  for (const point of suggestions.filter((item) => item.field === fieldKey && item.status !== 'missing')) {
    const quote = point.quote.trim();
    if (!quote || !text.includes(quote) || found.some((item) => item.quote === quote)) continue;

    const status = VAGUE.test(quote) ? 'unclear' : point.status;
    found.push({ field: fieldKey, status, quote });
  }
  return found;
}

// The AI only suggests. The server decides what is actually confirmed.
export function verify(text, aiPoints) {
  const rulePoints = analyze(text);
  const suggestions = moveNegatedFeaturesToConstraints(aiPoints);
  const output = [];

  for (const key of FIELD_KEYS) {
    const found = verifiedSuggestionsForField(text, key, suggestions);
    // If the AI found nothing real, fall back to what the rules found (or "missing").
    output.push(...(found.length ? found : rulePoints.filter((point) => point.field === key)));
  }

  // The value of a confirmed point is the client's own words, never AI text.
  const points = output.map((point) => ({
    ...point,
    value: point.status === 'confirmed' ? point.quote : TBC,
  }));

  return addVague(text, points).map((point, index) => ({
    id: `${point.field}-${index}`,
    field: point.field,
    status: point.status,
    quote: point.quote,
    value: point.value,
  }));
}
