import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import createApp from '../src/app.js';

describe('Task API', () => {
  let server;
  let baseUrl;

  before(async () => {
    const app = createApp();
    await new Promise((resolve) => {
      server = app.listen(0, '127.0.0.1', resolve);
    });
    const address = server.address();
    baseUrl = `http://127.0.0.1:${address.port}`;
  });

  after(async () => {
    await new Promise((resolve, reject) => {
      server.close((error) => error ? reject(error) : resolve());
    });
  });

  async function request(path, options = {}) {
    const response = await fetch(`${baseUrl}${path}`, options);
    const body = response.status === 204 ? null : await response.json();
    return { status: response.status, body };
  }

  it('reports a healthy server', async () => {
    const result = await request('/health');
    assert.equal(result.status, 200);
    assert.deepEqual(result.body, { status: 'ok' });
  });

  it('creates, filters, updates, and deletes a task', async () => {
    const created = await request('/api/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: '  Write tests  ', priority: 'high' }),
    });
    assert.equal(created.status, 201);
    assert.equal(created.body.title, 'Write tests');
    assert.equal(created.body.priority, 'high');
    assert.equal(created.body.completed, false);

    const active = await request('/api/tasks?status=active');
    assert.equal(active.status, 200);
    assert.ok(active.body.some((task) => task.id === created.body.id));

    const updated = await request(`/api/tasks/${created.body.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ completed: true }),
    });
    assert.equal(updated.status, 200);
    assert.equal(updated.body.completed, true);

    const completed = await request('/api/tasks?status=completed');
    assert.equal(completed.status, 200);
    assert.ok(completed.body.some((task) => task.id === created.body.id));

    const deleted = await request(`/api/tasks/${created.body.id}`, { method: 'DELETE' });
    assert.equal(deleted.status, 204);

    const missing = await request(`/api/tasks/${created.body.id}`);
    assert.equal(missing.status, 404);
  });

  it('rejects invalid status and task input', async () => {
    const status = await request('/api/tasks?status=invalid');
    assert.equal(status.status, 400);

    const missingTitle = await request('/api/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ priority: 'low' }),
    });
    assert.equal(missingTitle.status, 400);

    const badPriority = await request('/api/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: 'Test', priority: 'urgent' }),
    });
    assert.equal(badPriority.status, 400);
  });

  it('rejects empty and unknown updates', async () => {
    const created = await request('/api/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: 'Update me' }),
    });

    const empty = await request(`/api/tasks/${created.body.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({}),
    });
    assert.equal(empty.status, 400);

    const unknown = await request(`/api/tasks/${created.body.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ unknown: true }),
    });
    assert.equal(unknown.status, 400);
  });
});
