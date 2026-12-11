#!/usr/bin/env node
// Core Console health-panel mount diagnosis (read-only).
// Repro A: full Page.navigate to ?view=admin  -> expect panels populated.
// Repro B: in-app nav away then back to Admin -> historically stuck on "Loading...".
// Also reports live /api/health version so we can tell 0.44.42 vs 0.44.44.

const CDP = 'http://127.0.0.1:9222';
const targetId = process.argv[2];

(async () => {
  const list = await (await fetch(`${CDP}/json/list`)).json();
  const target = list.find((x) => x.id === targetId);
  if (!target) { console.log(JSON.stringify({ error: 'no target', targetId })); return; }

  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  let id = 0;
  const pending = new Map();
  const failed = [];
  ws.onmessage = (ev) => {
    let msg;
    try { msg = JSON.parse(ev.data); } catch { return; }
    if (msg.method === 'Network.responseReceived' && msg.params?.response?.status >= 400) {
      failed.push({ http: msg.params.response.status, url: (msg.params.response.url || '').slice(0, 160) });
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
    setTimeout(() => { if (pending.has(mid)) { pending.delete(mid); reject(new Error('timeout ' + method)); } }, 25000);
  });
  async function evalJs(expression) {
    const r = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true, userGesture: true });
    return r?.result?.value;
  }

  await send('Runtime.enable');
  await send('Network.enable');
  // Avoid occluded-window throttling (lesson from AngelAgent audit tooling).
  try { await send('Emulation.setFocusEmulationEnabled', { enabled: true }); } catch { /* older protocol */ }

  const snap = `(() => {
    const q = (sel) => { const el = document.querySelector(sel); return el ? (el.innerText || el.textContent || '').trim().slice(0, 300) : null; };
    const text = document.body.innerText || '';
    const grab = (label) => {
      const i = text.indexOf(label);
      return i < 0 ? null : text.slice(i, i + 320).replace(/\\s+/g, ' ');
    };
    return {
      href: location.href,
      systemStatus: q('#systemStatus'),
      aggregates: q('#aggregates'),
      backendStack: grab('Backend stack'),
      ownerAggregates: grab('Owner aggregates'),
      stillLoading: /Loading\\.\\.\\./.test(text),
      loadingCount: (text.match(/Loading\\.\\.\\./g) || []).length
    };
  })()`;

  const results = [];

  // --- Repro A: full navigation to ?view=admin ---
  const adminUrl = 'https://unitedbeats.net/?tenant=demo&view=admin';
  await send('Page.enable');
  await send('Page.navigate', { url: adminUrl });
  await new Promise(r => setTimeout(r, 5000));

  results.push({ step: 'A-full-reload', value: await evalJs(snap) });

  // Live API version (independent of DOM).
  results.push({ step: 'A-api-health', value: await evalJs(`(async () => {
    try {
      const r = await fetch('/api/health', { cache: 'no-store' });
      const j = await r.json();
      return { http: r.status, version: j.version || j.tag || j.build || j.app_version || JSON.stringify(j).slice(0, 240) };
    } catch (e) { return { error: String(e) }; }
  })()`) });

  // Does loadSystem exist / is it the thing that fills these?
  results.push({ step: 'A-loadSystem-probe', value: await evalJs(`(() => {
    return {
      hasLoadSystem: typeof window.loadSystem === 'function',
      hasStatusFail: typeof window.statusFail === 'function',
      // count fetch activity markers if the app keeps any
      navButtons: [...document.querySelectorAll('button')].map(b => (b.innerText || b.textContent || '').trim()).filter(t => /Admin|Console|Automate|Memory|Signup/i.test(t)).slice(0, 12)
    };
  })()`) });

  // --- Repro B: in-app nav away (Console) then back to Admin ---
  results.push({ step: 'B-goto-console', value: await evalJs(`(() => {
    const b = [...document.querySelectorAll('button')].find(x => /Console/i.test((x.innerText || x.textContent || '')) && !/Admin/i.test(x.innerText || ''));
    if (!b) return 'not-found';
    b.click();
    return 'clicked';
  })()`) });
  await new Promise(r => setTimeout(r, 1500));

  results.push({ step: 'B-on-console', value: await evalJs(snap) });

  results.push({ step: 'B-goto-admin', value: await evalJs(`(() => {
    const b = [...document.querySelectorAll('button')].find(x => /^Admin$/i.test((x.innerText || x.textContent || '').trim()) || (x.classList && x.classList.contains('nav') && /Admin/i.test(x.innerText || '')));
    if (!b) {
      const any = [...document.querySelectorAll('button')].find(x => /Admin/i.test(x.innerText || x.textContent || ''));
      if (any) { any.click(); return 'clicked-any-admin'; }
      return 'not-found';
    }
    b.click();
    return 'clicked';
  })()`) });
  await new Promise(r => setTimeout(r, 2500));

  results.push({ step: 'B-admin-after-nav', value: await evalJs(snap) });

  // Long settle in case of slow aggregates fetch.
  await new Promise(r => setTimeout(r, 4000));
  results.push({ step: 'B-admin-late', value: await evalJs(snap) });

  // Did loadSystem get invoked? Instrument via a fetch counter if possible.
  // Re-run one more nav cycle with fetch monkeypatch to see if /api/health is hit.
  results.push({ step: 'B-wrapped-nav', value: await evalJs(`(() => {
    window.__ubFetchLog = [];
    const orig = window.fetch;
    window.fetch = function(...args) {
      try { window.__ubFetchLog.push(String(args[0] && args[0].url || args[0]).slice(0, 120)); } catch {}
      return orig.apply(this, args);
    };
    const b = [...document.querySelectorAll('button')].find(x => /Console/i.test(x.innerText || x.textContent || ''));
    if (b) b.click();
    return 'patched-and-clicked-console';
  })()`) });
  await new Promise(r => setTimeout(r, 1200));
  results.push({ step: 'B-wrapped-admin', value: await evalJs(`(() => {
    const b = [...document.querySelectorAll('button')].find(x => /Admin/i.test(x.innerText || x.textContent || ''));
    if (b) b.click();
    return 'clicked-admin';
  })()`) });
  await new Promise(r => setTimeout(r, 3000));
  results.push({ step: 'B-fetch-log', value: await evalJs(`(() => ({
      fetches: (window.__ubFetchLog || []).slice(0, 40),
      snap: ${snap.replace(/;\\s*$/, '')}
    }))()`) });

  console.log(JSON.stringify({ targetId, url: target.url, results, failed }, null, 2));
  ws.close();
})().catch(e => console.log(JSON.stringify({ error: String(e && e.stack || e) })));
