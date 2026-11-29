import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { isConfiguredKey } from '../lib/env.js';
import { runLocalKnowledgeEngine } from '../lib/campaign-ai.js';

const TEST_PORT = 4123;
const BASE_URL = `http://127.0.0.1:${TEST_PORT}`;

test('env key detection ignores empty and placeholder keys', () => {
  assert.equal(isConfiguredKey(''), false);
  assert.equal(isConfiguredKey('your_gemini_api_key_here'), false);
  assert.equal(isConfiguredKey('changeme'), false);
  assert.equal(isConfiguredKey('sk-live-real-token-12345'), true);
});

test('local AI knowledge engine responds with grounded Delta State — Patani facts', () => {
  const greeting = runLocalKnowledgeEngine('Hello');
  assert.match(greeting.reply, /Hon\. Apara Keme/i);
  assert.match(greeting.reply, /Delta State — Patani/i);
  assert.ok(Array.isArray(greeting.suggestions) && greeting.suggestions.length > 0);

  const multiTopic = runLocalKnowledgeEngine('Tell me about healthcare and clean energy jobs');
  assert.match(multiTopic.reply, /Healthcare/i);
  assert.match(multiTopic.reply, /Jobs|Clean-Energy/i);

  const voting = runLocalKnowledgeEngine('How do I check my voter registration?');
  assert.match(voting.reply, /cvr\.inecnigeria\.org/);
});

test('HTTP server serves campaign website and API endpoints', async (t) => {
  const serverProcess = spawn(process.execPath, ['server.js'], {
    env: {
      ...process.env,
      HOST: '127.0.0.1',
      PORT: String(TEST_PORT),
      AI_PROVIDER: 'local',
    },
    stdio: ['ignore', 'pipe', 'pipe'],
  });

  t.after(() => {
    serverProcess.kill();
    for (const file of ['signups.json', 'volunteers.json']) {
      fs.rmSync(path.join(process.cwd(), 'data', file), { force: true });
    }
  });

  await new Promise((resolve, reject) => {
    const timeout = setTimeout(() => reject(new Error('Server failed to start within 5s')), 5000);
    serverProcess.stdout.on('data', (chunk) => {
      if (String(chunk).includes(`:${TEST_PORT}`)) {
        clearTimeout(timeout);
        resolve();
      }
    });
    serverProcess.stderr.on('data', (chunk) => {
      process.stderr.write(chunk);
    });
  });

  await t.test('GET / returns campaign HTML', async () => {
    const res = await fetch(`${BASE_URL}/`);
    assert.equal(res.status, 200);
    const html = await res.text();
    assert.match(html, /Hon\. Apara Keme/);
    assert.match(html, /Delta State — Patani/);
  });

  await t.test('GET static CSS, JS, and campaign photos return 200', async () => {
    for (const asset of [
      '/styles.css',
      '/app.js',
      '/assets/delta-patani-hero.jpg',
      '/assets/delta-patani-clean-energy.jpg',
    ]) {
      const res = await fetch(`${BASE_URL}${asset}`);
      assert.equal(res.status, 200, `Expected 200 for ${asset}`);
      const buf = await res.arrayBuffer();
      assert.ok(buf.byteLength > 100, `Expected non-empty body for ${asset}`);
    }
  });

  await t.test('GET /api/health returns ok metadata', async () => {
    const res = await fetch(`${BASE_URL}/api/health`);
    assert.equal(res.status, 200);
    const data = await res.json();
    assert.equal(data.status, 'ok');
    assert.equal(data.aiMode, 'knowledge-engine');
    assert.equal(data.location, 'Delta State — Patani');
  });

  await t.test('POST /api/chat validates empty input and answers voter queries', async () => {
    const badRes = await fetch(`${BASE_URL}/api/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: '   ' }),
    });
    assert.equal(badRes.status, 400);

    const okRes = await fetch(`${BASE_URL}/api/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: 'How can I volunteer in Delta State Patani?' }),
    });
    assert.equal(okRes.status, 200);
    const data = await okRes.json();
    assert.match(data.reply, /Delta State — Patani/);
    assert.ok(Array.isArray(data.suggestions));
  });

  await t.test('POST /api/join validates inputs and records signup', async () => {
    const invalidRes = await fetch(`${BASE_URL}/api/join`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'not-an-email', zip: '333101' }),
    });
    assert.equal(invalidRes.status, 400);

    const validRes = await fetch(`${BASE_URL}/api/join`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'voter@example.com', zip: '333101' }),
    });
    assert.equal(validRes.status, 201);
    const data = await validRes.json();
    assert.equal(data.ok, true);
  });

  await t.test('POST /api/volunteer validates and saves volunteer', async () => {
    const validRes = await fetch(`${BASE_URL}/api/volunteer`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        firstName: 'Ejiro',
        lastName: 'Okafor',
        email: 'ejiro@example.com',
        zip: '333101',
        county: 'Delta State — Patani',
        interests: ['Canvassing', 'Phone Banking'],
      }),
    });
    assert.equal(validRes.status, 201);
    const data = await validRes.json();
    assert.equal(data.ok, true);
  });

  await t.test('Static file server blocks directory traversal', async () => {
    const res = await fetch(`${BASE_URL}/..%2Fserver.js`);
    assert.equal(res.status, 403);
  });
});
