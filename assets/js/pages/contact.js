const endpoint = 'https://feedback.monkeytactics.com/api/v1/reports';

export function createContactSender() {
  // Keep the submission ID only in memory. A lost response can be retried safely.
  let pending;

  return async function sendContact({ firstName, lastName, email, topic, topicLabel, message }) {
    const report = {
      app: 'monkeytactics',
      kind: topic === 'bug' ? 'bug' : topic === 'suggestion' ? 'feature' : 'feedback',
      description: message,
      email,
      diagnostics: {
        source: 'Contact form',
        name: [firstName, lastName].filter(Boolean).join(' '),
        topic: topicLabel
      }
    };
    const content = JSON.stringify(report);
    if (pending?.content !== content) {
      pending = { content, id: crypto.randomUUID() };
    }

    const retry = 'We couldn’t confirm delivery. Please try sending your message again.';
    let response;
    try {
      response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'omit',
        referrerPolicy: 'no-referrer',
        redirect: 'error',
        signal: AbortSignal.timeout(20000),
        body: JSON.stringify({ id: pending.id, ...report })
      });
    } catch {
      throw new Error(retry);
    }

    if (response.status === 429) {
      throw new Error('Please wait a minute before trying again.');
    }
    const data = await response.json().catch(() => null);
    if (response.status === 400 && typeof data?.error === 'string') {
      throw new Error(data.error);
    }
    if (![200, 201].includes(response.status) || typeof data?.reference !== 'string' ||
        !/^MT-[A-F0-9]{16}$/.test(data.reference)) {
      throw new Error(retry);
    }
    pending = null;
    return data.reference;
  };
}
