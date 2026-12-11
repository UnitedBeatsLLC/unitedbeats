#!/usr/bin/env node
// fwber /login stale-credentials 401 repro (read-only).
// Captures network on a fresh navigate to /login (and /) and reports every
// auth/login response, plus whether the client posted credentials on load.

const CDP = 'http://127.0.0.1:9222';
const targetId = process.argv[2];
const startUrl = process.argv[3] || 'https://fwber.online/login';

(async () => {
  const list = await (await fetch(`${CDP}/json/list`)).json();
  const target = list.find((x) => x.id === targetId);
  if (!target) { console.log(JSON.stringify({ error: 'no target', targetId })); return; }

  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  let id = 0;
  const pending = new Map();
  const net = [];
  const console_ = [];
  ws.onmessage = (ev) => {
    let msg;
    try { msg = JSON.parse(ev.data); } catch { return; }
    if (msg.method === 'Network.requestWillBeSent') {
      const p = msg.params;
      const u = p.request?.url || '';
      if (/auth|login|session|me\b|credential/i.test(u) || (p.request?.method === 'POST' && /auth|login/i.test(u))) {
        net.push({
          phase: 'request',
          method: p.request?.method,
          url: u.slice(0, 180),
          hasPostData: !!(p.request?.postData),
          postDataPreview: (p.request?.postData || '').slice(0, 120)
        });
      }
    }
    if (msg.method === 'Network.responseReceived') {
      const r = msg.params?.response;
      const u = r?.url || '';
      if (/auth|login|session|me\b|credential/i.test(u) || (r?.status === 401)) {
        net.push({ phase: 'response', http: r?.status, url: u.slice(0, 180), fromDiskCache: r?.fromDiskCache, timing: r?.timing ? Math.round(r.timing.receiveHeadersEnd) : null });
      }
    }
    if (msg.method === 'Runtime.consoleAPICalled' && ['error', 'warning'].includes(msg.params?.type)) {
      console_.push({ type: msg.params.type, text: (msg.params.args || []).map(a => a.value ?? a.description ?? '').join(' ').slice(0, 200) });
    }
    if (msg.id && pending.has(msg.id)) {
      const p = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.error) p.reject(new Error(JSON.stringify(msg.error)));
      else p.resolve(msg.result);
    }
  };
  const send = (method, params = {}) => new Promise((resolve, reject) => {
    const mid = ++id;
    pending.set(mid, { resolve, reject });
    ws.send(JSON.stringify({ id: mid, method, params }));
    setTimeout(() => { if (pending.has(mid)) { pending.delete(mid); reject(new Error('timeout ' + method)); } }, 20000);
  });
  async function evalJs(expression) {
    const r = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true, userGesture: true });
    return r?.result?.value;
  }

  await send('Network.enable');
  await send('Runtime.enable');
  try { await send('Emulation.setFocusEmulationEnabled', { enabled: true }); } catch {}

  await send('Page.enable');
  await send('Page.navigate', { url: startUrl });
  await new Promise(r => setTimeout(r, 9000));

  const snap = await evalJs(`(() => ({
    href: location.href,
    title: document.title,
    bodyHead: (document.body.innerText || '').slice(0, 200).replace(/\\s+/g, ' ')
  }))()`);

  // Also fire a no-credential fetch to the login endpoint to see its unauth behavior (read-only).
  const unauth = await evalJs(`(async () => {
    try {
      const r = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({}),
        credentials: 'same-origin'
      });
      const text = await r.text();
      return { http: r.status, body: text.slice(0, 220) };
    } catch (e) { return { error: String(e) }; }
  })()`);

  console.log(JSON.stringify({ targetId, startUrl, snap, net, unauth, console: console_ }, null, 2));
  ws.close();
})().catch(e => console.log(JSON.stringify({ error: String(e && e.stack || e) })));
