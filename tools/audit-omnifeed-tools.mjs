#!/usr/bin/env node
// Omnifeed non-destructive tool-panel sweep on a pinned CDP target.
// NEVER clicks Quit Server. Never wipes cache.

const CDP = 'http://127.0.0.1:9222';
const targetId = process.argv[2];

async function jget(u) { const r = await fetch(u); return r.json(); }

function cdpSession(wsUrl) {
  const ws = new WebSocket(wsUrl);
  let id = 0;
  const pending = new Map();
  const console_ = [];
  const failed = [];

  const send = (method, params = {}) => new Promise((resolve, reject) => {
    const mid = ++id;
    pending.set(mid, { resolve, reject });
    ws.send(JSON.stringify({ id: mid, method, params }));
    setTimeout(() => {
      if (pending.has(mid)) {
        pending.delete(mid);
        reject(new Error('timeout ' + method));
      }
    }, 15000);
  });

  ws.onmessage = (ev) => {
    let msg;
    try { msg = JSON.parse(ev.data); } catch { return; }
    if (msg.method === 'Runtime.consoleAPICalled' && ['error', 'warning'].includes(msg.params?.type)) {
      console_.push({ type: msg.params.type, text: (msg.params.args || []).map(a => a.value ?? a.description ?? '').join(' ').slice(0, 240) });
    }
    if (msg.method === 'Network.loadingFailed') {
      failed.push({ error: msg.params?.errorText, type: msg.params?.type });
    }
    if (msg.method === 'Network.responseReceived' && msg.params?.response?.status >= 400) {
      failed.push({ http: msg.params.response.status, url: (msg.params.response.url || '').slice(0, 180) });
    }
    if (msg.id && pending.has(msg.id)) {
      const p = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.error) p.reject(new Error(JSON.stringify(msg.error)));
      else p.resolve(msg.result);
    }
  };

  return {
    send,
    console_,
    failed,
    ready: new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; }),
    close: () => { try { ws.close(); } catch {} }
  };
}

(async () => {
  const list = await jget(`${CDP}/json/list`);
  const target = list.find((x) => x.id === targetId);
  if (!target) { console.log(JSON.stringify({ error: 'no target' })); return; }

  const s = cdpSession(target.webSocketDebuggerUrl);
  await s.ready;
  await s.send('Runtime.enable');
  await s.send('Network.enable');

  const results = [];

  async function evalJs(expression) {
    const r = await s.send('Runtime.evaluate', {
      expression,
      returnByValue: true,
      awaitPromise: true,
      userGesture: true
    });
    return r?.result?.value;
  }

  const buttons = await evalJs(`(() => [...document.querySelectorAll('button')].map((b,i) => ({
    i,
    text: (b.innerText || b.textContent || '').trim().slice(0, 80),
    disabled: b.disabled
  })).filter(x => x.text))()`);
  results.push({ step: 'inventory', buttons });

  const steps = [
    ['open-Feeds', `(() => {
      const b = [...document.querySelectorAll('button')].find(x => /Feeds/i.test(x.innerText || x.textContent || ''));
      if (!b) return 'not-found';
      b.click();
      return 'clicked';
    })()`],
    ['snapshot-after-Feeds', `(() => ({
      panels: [...document.querySelectorAll('[role=dialog], .modal, [class*=modal], [class*=panel], [class*=drawer], [class*=sidebar]')].slice(0, 8).map(d => ({
        cls: (d.className || '').slice(0, 80),
        visible: !!(d.offsetWidth || d.offsetHeight || d.getClientRects().length),
        text: (d.innerText || '').slice(0, 350)
      })),
      bodyTail: (document.body.innerText || '').slice(-500)
    }))()`],
    ['escape-1', `(() => { document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); return 'esc'; })()`],
    ['toggle-parity-advanced', `(() => {
      const b = [...document.querySelectorAll('button')].find(x => /Parity and Advanced|parity|advanced/i.test((x.getAttribute('aria-label') || '') + (x.title || '') + (x.innerText || x.textContent || '')));
      if (!b) return 'not-found';
      const label = (b.getAttribute('aria-label') || b.title || b.innerText || '').slice(0, 80);
      b.click();
      return 'clicked:' + label;
    })()`],
    ['snapshot-after-parity', `(() => ({
      bodyHead: (document.body.innerText || '').slice(0, 300),
      markers: [...document.querySelectorAll('[class*=advanced], [data-mode], [data-advanced]')].slice(0, 10).map(e => ({
        tag: e.tagName,
        cls: (e.className || '').toString().slice(0, 60),
        mode: e.getAttribute('data-mode') || e.getAttribute('data-advanced') || ''
      }))
    }))()`],
    ['open-Export-menu', `(() => {
      const b = [...document.querySelectorAll('button')].find(x => /Export/i.test(x.innerText || x.textContent || ''));
      if (!b) return 'not-found';
      b.click();
      return 'clicked';
    })()`],
    ['snapshot-after-Export', `(() => ({
      items: [...document.querySelectorAll('a, button, [role=menuitem], [role=option]')].map(e => ({
        tag: e.tagName,
        text: (e.innerText || e.textContent || '').trim().slice(0, 80),
        href: (e.getAttribute('href') || '').slice(0, 120),
        download: e.hasAttribute('download')
      })).filter(x => /export|json|markdown|csv|download|copy/i.test(x.text + ' ' + x.href)).slice(0, 20)
    }))()`],
    ['open-Keys', `(() => {
      const b = [...document.querySelectorAll('button')].find(x => /Keys|keyboard|shortcut/i.test((x.innerText || x.textContent || '') + (x.getAttribute('aria-label') || '')));
      if (!b) return 'not-found';
      b.click();
      return 'clicked';
    })()`],
    ['snapshot-after-Keys', `(() => ({ bodyTail: (document.body.innerText || '').slice(-500) }))()`],
    ['escape-2', `(() => { document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); return 'esc'; })()`],
    ['open-Read-Later', `(() => {
      const b = [...document.querySelectorAll('button')].find(x => /Read Later/i.test(x.innerText || x.textContent || ''));
      if (!b) return 'not-found';
      b.click();
      return 'clicked';
    })()`],
    ['snapshot-after-ReadLater', `(() => ({
      headings: [...document.querySelectorAll('h1,h2,h3')].map(h => (h.innerText || '').slice(0, 80)).slice(0, 12),
      bodyHead: (document.body.innerText || '').slice(0, 280)
    }))()`],
    ['open-Today', `(() => {
      const b = [...document.querySelectorAll('button')].find(x => /Today/i.test(x.innerText || x.textContent || ''));
      if (!b) return 'not-found';
      b.click();
      return 'clicked';
    })()`],
    ['snapshot-after-Today', `(() => ({
      headings: [...document.querySelectorAll('h1,h2,h3')].map(h => (h.innerText || '').slice(0, 80)).slice(0, 8)
    }))()`],
    ['open-Cache-info-only', `(() => {
      const b = [...document.querySelectorAll('button')].find(x => /Cache/i.test(x.innerText || x.textContent || ''));
      if (!b) return 'not-found';
      b.click();
      return 'clicked';
    })()`],
    ['snapshot-after-Cache', `(() => ({
      dangerousControls: [...document.querySelectorAll('button')].map(b => (b.innerText || b.textContent || '').trim()).filter(t => /purge|wipe|clear|compact|delete/i.test(t)),
      bodyTail: (document.body.innerText || '').slice(-500)
    }))()`],
    ['escape-3', `(() => { document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); return 'esc'; })()`]
  ];

  for (const [name, expr] of steps) {
    try {
      const value = await evalJs(expr);
      results.push({ step: name, value });
    } catch (e) {
      results.push({ step: name, error: String(e.message || e) });
    }
    await new Promise(r => setTimeout(r, 350));
  }

  console.log(JSON.stringify({
    targetId,
    url: target.url,
    results,
    console: s.console_,
    failed: s.failed
  }, null, 2));
  s.close();
})().catch(e => console.log(JSON.stringify({ error: String(e && e.stack || e) })));
