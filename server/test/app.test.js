import test from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../src/app.js';

async function call(options, text) {
  const server = createApp(options).listen(0);
  const res = await fetch(`http://127.0.0.1:${server.address().port}/api/analyze`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text }),
  });
  const json = await res.json();
  server.close();
  return { status: res.status, json };
}
const fake = (points) => async () => ({ ok: true, json: async () => ({ candidates: [{ content: { parts: [{ text: JSON.stringify({ points }) }] } }] }) });

test('invented quotes are never confirmed', async () => {
  const fetchFn = fake([
    { field: 'type', status: 'confirmed', quote: 'website' },
    { field: 'features', status: 'confirmed', quote: 'online payments' },
    { field: 'design', status: 'confirmed', quote: 'modern' },
  ]);
  const { json } = await call({ apiKey: 'x', models: ['m'], fetchFn }, 'Build a modern website quickly');
  const by = (f) => json.points.find((p) => p.field === f);
  assert.equal(by('type').status, 'confirmed');
  assert.equal(by('features').status, 'missing');
  assert.equal(by('design').status, 'unclear');
  assert.equal(by('deadline').status, 'unclear');
});

test('bad input, no key and broken AI are handled', async () => {
  assert.equal((await call({ apiKey: 'x' }, '')).status, 400);
  assert.equal((await call({}, 'Build a website')).status, 503);
  const fetchFn = async () => ({ ok: false, status: 429, text: async () => 'quota' });
  assert.equal((await call({ apiKey: 'x', models: ['m'], fetchFn }, 'Build a website')).status, 502);
});

test('next model is tried when one fails', async () => {
  const ok = fake([{ field: 'type', status: 'confirmed', quote: 'website' }]);
  const fetchFn = async (url) => (url.includes('/dead:') ? { ok: false, status: 404, text: async () => 'gone' } : ok());
  const { status, json } = await call({ apiKey: 'x', models: ['dead', 'alive'], fetchFn }, 'Build a website');
  assert.equal(status, 200);
  assert.equal(json.model, 'alive');
});
