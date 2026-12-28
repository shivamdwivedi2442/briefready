import test from 'node:test';
import assert from 'node:assert/strict';
import { analyze, TBC } from './analyze.js';

const get = (t, field) => analyze(t).filter((p) => p.field === field);

test('vague request is not presented as fact', () => {
  const t = 'Build a modern website quickly';
  assert.equal(get(t, 'type')[0].status, 'confirmed');
  assert.equal(get(t, 'design')[0].status, 'unclear');
  assert.equal(get(t, 'deadline')[0].value, TBC);
  assert.equal(get(t, 'pages')[0].status, 'missing');
});

test('every quote exists in the request', () => {
  const t = 'We need an online store with a cart, no login. Budget is ₹50,000, within 2 weeks.';
  for (const p of analyze(t)) assert.ok(t.includes(p.quote), p.quote);
  assert.equal(get(t, 'budget')[0].quote, '₹50,000');
  assert.ok(get(t, 'constraints').some((p) => p.value === 'no login'));
  assert.ok(!get(t, 'features').some((p) => p.value === 'no login'));
});

test('hedged features stay unclear', () => {
  assert.equal(get('Maybe online payments later.', 'features')[0].status, 'unclear');
});

test('every vague word is flagged beside a clear detail', () => {
  const d = get('We want a blue, modern simple website', 'design');
  for (const w of ['modern', 'simple']) assert.ok(d.some((p) => p.status === 'unclear' && p.quote === w), w);
  assert.ok(d.some((p) => p.status === 'confirmed'));
});

test('other responsibilities are captured', () => {
  assert.equal(get('We will do the testing ourselves.', 'responsibility')[0].status, 'confirmed');
});

test('hinglish requests are understood by the fallback rules', () => {
  const t = 'Ek website chahiye, kuch pages, contact form, budget 15000, 2 hafte me. Design sundar ho.';
  const a = analyze(t);
  assert.equal(get(t, 'type')[0].status, 'confirmed');
  assert.equal(get(t, 'pages')[0].status, 'unclear');
  assert.equal(get(t, 'features')[0].status, 'confirmed');
  assert.equal(get(t, 'budget')[0].status, 'confirmed');
  assert.equal(get(t, 'deadline')[0].status, 'confirmed');
  assert.ok(get(t, 'design').some((p) => p.status === 'unclear' && p.quote.toLowerCase() === 'sundar'));
  for (const p of a) if (p.quote) assert.ok(t.includes(p.quote), p.quote);
});
