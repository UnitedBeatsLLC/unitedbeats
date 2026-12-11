#!/usr/bin/env node
// Core Console (AngelAgent / unitedbeats.net) section deep-exercise — target-scoped CDP.
// Non-destructive: never submits Create organization, never deletes tenants, never
// approves/rejects effectful actions, never touches billing.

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
      if (pending.has(mid)) { pending.delete(mid); reject(new Error('timeout ' + method)); }
    }, 20000);
  });
  ws.onmessage = (ev) => {
    let msg;
    try { msg = JSON.parse(ev.data); } catch { return; }
    if (msg.method === 'Runtime.consoleAPICalled' && ['error', 'warning'].includes(msg.params?.type)) {
      console_.push({ type: msg.params.type, text: (msg.params.args || []).map(a => a.value ?? a.description ?? '').join(' ').slice(0, 240) });
    }
    if (msg.method === 'Network.loadingFailed') {
      failed.push({ error: msg.params?.errorText, type: msg.params?.type, url: (msg.params?.documentURL || '').slice(0, 160) });
    }
    if (msg.method === 'Network.responseReceived' && msg.params?.response?.status >= 400) {
      failed.push({ http: msg.params.response.status, url: (msg.params.response.url || '').slice(0, 180), type: msg.params?.type });
    }
    if (msg.id && pending.has(msg.id)) {
      const p = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.error) p.reject(new Error(JSON.stringify(msg.error)));
      else p.resolve(msg.result);
    }
  };
  return {
    send, console_, failed,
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

  async function evalJs(expression) {
    const r = await s.send('Runtime.evaluate', {
      expression, returnByValue: true, awaitPromise: true, userGesture: true
    });
    return r?.result?.value;
  }

  const results = [];

  // Snapshot helper — headings, buttons, links, inputs, visible text tail
  const SNAP = `(() => {
    const vis = (e) => !!(e.offsetWidth || e.offsetHeight || e.getClientRects().length);
    return {
      url: location.href,
      headings: [...document.querySelectorAll('h1,h2,h3')].filter(vis).map(h => (h.innerText || '').replace(/\\s+/g, ' ').trim().slice(0, 100)).filter(Boolean).slice(0, 25),
      buttons: [...document.querySelectorAll('button')].filter(vis).map(b => (b.innerText || b.textContent || '').replace(/\\s+/g, ' ').trim().slice(0, 90)).filter(Boolean).slice(0, 40),
      links: [...document.querySelectorAll('a')].filter(vis).map(a => ({
        text: (a.innerText || '').replace(/\\s+/g, ' ').trim().slice(0, 70),
        href: (a.getAttribute('href') || '').slice(0, 120)
      })).filter(x => x.text || x.href).slice(0, 25),
      inputs: [...document.querySelectorAll('input,select,textarea')].filter(vis).map(i => ({
        tag: i.tagName,
        name: i.name || i.id || i.placeholder || '',
        type: i.type || '',
        disabled: !!i.disabled
      })).slice(0, 25),
      bodyLen: (document.body.innerText || '').length,
      bodyHead: (document.body.innerText || '').replace(/\\s+/g, ' ').slice(0, 450)
    };
  })()`;

  // Section nav labels from the live page
  const sections = ['Get Started', 'Console', 'Automate', 'Memory', 'Admin', 'Approvals'];

  for (const label of sections) {
    // click matching nav button (prefix match on visible text)
    const clicked = await evalJs(`(() => {
      const label = ${JSON.stringify(label)};
      const btns = [...document.querySelectorAll('button')];
      const b = btns.find(x => {
        const t = (x.innerText || x.textContent || '').replace(/\\s+/g, ' ').trim();
        return t === label || t.startsWith(label) || t.split('\\n')[0].trim() === label;
      });
      if (!b) return { ok: false, reason: 'not-found', candidates: btns.map(x => (x.innerText||'').replace(/\\s+/g,' ').trim().slice(0,40)).slice(0,20) };
      b.click();
      return { ok: true, text: (b.innerText || '').replace(/\\s+/g, ' ').trim().slice(0, 80) };
    })()`);
    await new Promise(r => setTimeout(r, 900));
    const snap = await evalJs(SNAP);
    results.push({ section: label, clicked, snap });
  }

  // Extra: exercise non-destructive controls on Automate and Admin only
  const extras = [];
  for (const label of ['Automate', 'Admin']) {
    await evalJs(`(() => {
      const b = [...document.querySelectorAll('button')].find(x => (x.innerText || x.textContent || '').replace(/\\s+/g, ' ').trim().startsWith(${JSON.stringify(label)}));
      if (b) b.click();
      return true;
    })()`);
    await new Promise(r => setTimeout(r, 700));

    const detail = await evalJs(`(() => {
      const vis = (e) => !!(e.offsetWidth || e.offsetHeight || e.getClientRects().length);
      const text = (document.body.innerText || '');
      // collect section-like cards / panels in view
      const cards = [...document.querySelectorAll('section, [class*=card], [class*=panel], [class*=module]')]
        .filter(vis)
        .map(e => (e.innerText || '').replace(/\\s+/g, ' ').trim().slice(0, 220))
        .filter(t => t.length > 20)
        .slice(0, 12);
      // find toggle-like controls (not submit/create/delete)
      const toggles = [...document.querySelectorAll('button, input[type=checkbox], [role=switch]')].filter(vis).map(e => ({
        tag: e.tagName,
        text: (e.innerText || e.getAttribute('aria-label') || e.name || '').replace(/\\s+/g, ' ').trim().slice(0, 70),
        type: e.type || '',
        checked: e.checked === true
      })).filter(x => x.text).slice(0, 30);
      return { cards, toggles, bodyHead: text.replace(/\\s+/g, ' ').slice(0, 500) };
    })()`);
    extras.push({ section: label, detail });
  }

  console.log(JSON.stringify({
    targetId,
    url: target.url,
    sections: results,
    extras,
    console: s.console_,
    failed: s.failed
  }, null, 2));
  s.close();
})().catch(e => console.log(JSON.stringify({ error: String(e && e.stack || e) })));
