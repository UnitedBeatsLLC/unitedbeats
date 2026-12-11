#!/usr/bin/env node
// Core Console Admin read-only exercise: health panels, audit load, tenants load, parity toggle.
// Never clicks Create/Save/Publish/Provision/Enable/Delete.

const CDP = 'http://127.0.0.1:9222';
const targetId = process.argv[2];

(async () => {
  const list = await (await fetch(`${CDP}/json/list`)).json();
  const target = list.find((x) => x.id === targetId);
  if (!target) { console.log(JSON.stringify({ error: 'no target' })); return; }

  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  let id = 0;
  const pending = new Map();
  const console_ = [];
  const failed = [];
  ws.onmessage = (ev) => {
    let msg;
    try { msg = JSON.parse(ev.data); } catch { return; }
    if (msg.method === 'Runtime.consoleAPICalled' && ['error', 'warning'].includes(msg.params?.type)) {
      console_.push({ type: msg.params.type, text: (msg.params.args || []).map(a => a.value ?? a.description ?? '').join(' ').slice(0, 220) });
    }
    if (msg.method === 'Network.responseReceived' && msg.params?.response?.status >= 400) {
      failed.push({ http: msg.params.response.status, url: (msg.params.response.url || '').slice(0, 180) });
    }
    if (msg.method === 'Network.loadingFailed') {
      failed.push({ error: msg.params?.errorText, type: msg.params?.type });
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

  await send('Runtime.enable');
  await send('Network.enable');

  const results = [];

  // Go to Admin
  await evalJs(`(() => {
    const b = [...document.querySelectorAll('button')].find(x => /Admin/i.test((x.innerText||'')+(x.textContent||'')));
    if (b) b.click();
    return !!b;
  })()`);
  await new Promise(r => setTimeout(r, 1200));

  // 1. Capture health/aggregates panels after settle
  results.push({ step: 'health-after-settle', value: await evalJs(`(() => {
    const text = (document.body.innerText || '');
    const grab = (label) => {
      const i = text.indexOf(label);
      return i < 0 ? null : text.slice(i, i + 350).replace(/\\s+/g, ' ');
    };
    return {
      backendStack: grab('Backend stack'),
      ownerAggregates: grab('Owner aggregates'),
      stillLoading: /Loading\\.\\.\\./.test(text)
    };
  })()`) });

  // 2. Interface mode toggle (parity <-> enhanced) — non-destructive, per-browser
  results.push({ step: 'toggle-ui-mode', value: await evalJs(`(() => {
    const cb = document.querySelector('input[name=uiModeToggle]');
    if (!cb) return 'no-toggle';
    const before = cb.checked;
    cb.click();
    return { before, after: cb.checked };
  })()`) });
  await new Promise(r => setTimeout(r, 600));
  results.push({ step: 'ui-mode-after', value: await evalJs(`(() => {
    const text = (document.body.innerText || '');
    return {
      parityMentioned: /Parity/.test(text),
      enhancedMentioned: /Enhanced/.test(text),
      modeCard: (() => { const i = text.indexOf('Interface mode'); return i < 0 ? null : text.slice(i, i + 280).replace(/\\s+/g, ' '); })()
    };
  })()`) });
  // toggle back
  await evalJs(`(() => { const cb = document.querySelector('input[name=uiModeToggle]'); if (cb) cb.click(); return true; })()`);

  // 3. Load recent audit entries (read-only)
  results.push({ step: 'load-audit', value: await evalJs(`(() => {
    const b = [...document.querySelectorAll('button')].find(x => /Load recent audit/i.test(x.innerText || x.textContent || ''));
    if (!b) return 'not-found';
    b.click();
    return 'clicked';
  })()`) });
  await new Promise(r => setTimeout(r, 1500));
  results.push({ step: 'audit-after', value: await evalJs(`(() => {
    const text = (document.body.innerText || '');
    const i = text.indexOf('Audit log');
    return {
      excerpt: i < 0 ? null : text.slice(i, i + 500).replace(/\\s+/g, ' '),
      hasRows: /who did what|approved|denied|executed|entry|row/i.test(text.slice(i, i + 800))
    };
  })()`) });

  // 4. Load tenants (read-only)
  results.push({ step: 'load-tenants', value: await evalJs(`(() => {
    const b = [...document.querySelectorAll('button')].find(x => /^Load tenants$/i.test((x.innerText || x.textContent || '').trim()));
    if (!b) return 'not-found';
    b.click();
    return 'clicked';
  })()`) });
  await new Promise(r => setTimeout(r, 1500));
  results.push({ step: 'tenants-after', value: await evalJs(`(() => {
    const text = (document.body.innerText || '');
    const i = text.indexOf('Tenants');
    return { excerpt: i < 0 ? null : text.slice(i, i + 450).replace(/\\s+/g, ' ') };
  })()`) });

  // 5. Re-check health panels at end (maybe they loaded late)
  await new Promise(r => setTimeout(r, 2000));
  results.push({ step: 'health-final', value: await evalJs(`(() => {
    const text = (document.body.innerText || '');
    return {
      stillLoading: /Loading\\.\\.\\./.test(text),
      backendStack: (() => { const i = text.indexOf('Backend stack'); return i < 0 ? null : text.slice(i, i + 400).replace(/\\s+/g, ' '); })(),
      ownerAggregates: (() => { const i = text.indexOf('Owner aggregates'); return i < 0 ? null : text.slice(i, i + 400).replace(/\\s+/g, ' '); })()
    };
  })()`) });

  console.log(JSON.stringify({ targetId, url: target.url, results, console: console_, failed }, null, 2));
  ws.close();
})().catch(e => console.log(JSON.stringify({ error: String(e && e.stack || e) })));
