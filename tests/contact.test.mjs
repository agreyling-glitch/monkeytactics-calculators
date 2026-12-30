import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8');
const form = read('contact.html');
const source = read('assets/js/pages/contact.js');
const { createContactSender } = await import('data:text/javascript;base64,' + Buffer.from(source).toString('base64'));

const fields = {
  firstName: 'Jane', lastName: 'Smith', email: 'jane@example.com',
  topic: 'bug', topicLabel: 'Bug report', message: 'I found an issue with a tool.'
};
const reference = 'MT-0123456789ABCDEF';

test('contact and privacy pages describe the private inbox and prevent GET fallback', () => {
  assert.doesNotMatch(form + source + read('privacy.html') + read('third-party-notices.html'), /formspree/i);
  assert.match(form, /<form id="contactForm" method="post"/);
  assert.match(form, /id="submitButton" disabled/);
  assert.match(form, /name="message"\s+minlength="20" maxlength="4000"/);
  assert.match(form, /name="email"[^>]*maxlength="254"/);
  assert.match(form, /messageReference/);
  assert.match(form, /\/assets\/js\/pages\/contact\.js\?v=/);
});

test('every topic sends a private contact record and leaves the message intact', async t => {
  const requests = [];
  t.mock.method(globalThis, 'fetch', async (url, options) => {
    requests.push({ url, ...options });
    return Response.json({ reference }, { status: 201 });
  });
  const send = createContactSender();
  const topics = [...form.matchAll(/<option value="([a-z]+)">([^<]+)<\/option>/g)];
  assert.equal(topics.length, 7);
  for (const [, topic, topicLabel] of topics) {
    const message = 'x'.repeat(topic === 'bug' ? 4000 : 20);
    const input = { ...fields, message, topic, topicLabel, lastName: topic === 'other' ? '' : fields.lastName };
    assert.equal(await send(input), reference);
    const request = requests.at(-1);
    assert.equal(request.url, 'https://feedback.monkeytactics.com/api/v1/reports');
    assert.equal(request.method, 'POST');
    assert.equal(request.credentials, 'omit');
    assert.equal(request.redirect, 'error');
    assert.equal(request.referrerPolicy, 'no-referrer');
    assert.equal(request.headers['Content-Type'], 'application/json');
    const { id, ...report } = JSON.parse(request.body);
    assert.match(id, /^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/);
    assert.deepEqual(report, {
      app: 'monkeytactics', kind: ({ bug: 'bug', suggestion: 'feature' })[topic] ?? 'feedback',
      description: message, email: fields.email,
      diagnostics: { source: 'Contact form', name: topic === 'other' ? 'Jane' : 'Jane Smith', topic: topicLabel }
    });
  }
});

test('retrying an uncertain delivery reuses the ID until the form changes or gets a receipt', async t => {
  const bodies = [];
  t.mock.method(globalThis, 'fetch', async (_, { body }) => {
    bodies.push(JSON.parse(body));
    if (bodies.length === 1) throw new DOMException('Timed out', 'TimeoutError');
    if (bodies.length === 2) return new Response('Bad gateway', { status: 503 });
    if (bodies.length === 3) return Response.json({ reference: 'invalid' });
    if (bodies.length === 4) return new Response('', { status: 429 });
    return Response.json({ reference });
  });
  const send = createContactSender();
  for (let i = 0; i < 3; i++) await assert.rejects(send(fields), /confirm delivery/);
  await assert.rejects(send(fields), /wait a minute/);
  const edited = { ...fields, firstName: 'Janet' };
  assert.equal(await send(edited), reference);
  assert.equal(await send(edited), reference);
  assert.equal(new Set(bodies.slice(0, 4).map(body => body.id)).size, 1);
  assert.notEqual(bodies[3].id, bodies[4].id);
  assert.notEqual(bodies[4].id, bodies[5].id);
});
