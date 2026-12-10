#!/usr/bin/env node
// Deep Omnifeed sweep — target-scoped CDP.
// Non-destructive: never clicks Quit Server / wipe / destructive controls.

const CDP = 'http://127.0.0.1:9222';
const targetId = process.argv[2];
const settleMs = Number(process.argv[3] || 8000);

async function jget(u) { const r = await fetch(u); return r.json(); }

(async () => {
  const list = await jget(`${CDP}/json/list`);
  const target = list.find((x) => x.id === targetId);
  if (!target) { console.log(JSON.stringify({ error: 'target not found: ' + targetId })); return; }

  const ws = new WebSocket(target.webSocketDebuggerUrl);
  const state = { console: [], failed: [], requests: [] };
  let evalCounter = 0;

  const result = await new Promise((resolve, reject) => {
    const timeout = setTimeout(() => resolve(state), 25000);
    ws.onerror = (e) => { clearTimeout(timeout); reject(new Error('ws: ' + (e.message || e))); };

    ws.onopen = () => {
      let id = 0;
      const send = (method, params) => ws.send(JSON.stringify({ id: ++id, method, params }));
      send('Runtime.enable');
      send('Log.enable');
      send('Network.enable');
      send('Page.enable');
      send('Page.reload', { ignoreCache: true });

      setTimeout(() => {
        const expr = `(() => {
          const perf = performance.getEntriesByType('resource').map(r => ({
            name: r.name.slice(0, 220),
            initiatorType: r.initiatorType,
            duration: Math.round(r.duration),
            transferSize: r.transferSize
          }));
          const slowOrEmpty = perf.filter(r => r.transferSize === 0 || r.duration > 3000);
          const buttons = [...document.querySelectorAll('button')].map(b => (b.innerText || b.textContent || '').trim()).filter(Boolean);
          const links = [...document.querySelectorAll('a')].map(a => ({ text: (a.innerText||'').trim().slice(0,80), href: (a.getAttribute('href')||'').slice(0,140) })).filter(x => x.text || x.href);
          const scripts = [...document.querySelectorAll('script[src]')].map(s => s.src.slice(0,180));
          const styles = [...document.querySelectorAll('link[rel="stylesheet"], link[rel="preload"]')].map(s => s.href.slice(0,180));
          return JSON.stringify({
            title: document.title,
            bodyLen: (document.body && document.body.innerText || '').length,
            buttons,
            links: links.slice(0, 50),
            scripts,
            styles,
            slowOrEmpty,
            perfCount: perf.length
          });
        })()`;
        ws.send(JSON.stringify({ id: 9000 + (++evalCounter), method: 'Runtime.evaluate', params: { expression: expr, returnByValue: true, awaitPromise: true } }));
      }, settleMs);
    };

    ws.onmessage = (ev) => {
      let msg;
      try { msg = JSON.parse(ev.data); } catch { return; }

      if (msg.method === 'Network.requestWillBeSent') {
        state.requests.push({ url: (msg.params?.request?.url || '').slice(0, 220), type: msg.params?.type });
      }
      if (msg.method === 'Network.responseReceived' && msg.params?.response?.status >= 400) {
        state.failed.push({
          kind: 'http' + msg.params.response.status,
          url: (msg.params.response.url || '').slice(0, 220),
          type: msg.params?.type
        });
      }
      if (msg.method === 'Network.loadingFailed') {
        state.failed.push({
          kind: 'loadingFailed',
          error: msg.params?.errorText || '',
          blocked: msg.params?.blockedReason || '',
          type: msg.params?.type,
          requestId: msg.params?.requestId
        });
      }
      if (msg.method === 'Runtime.consoleAPICalled' && ['error', 'warning'].includes(msg.params?.type)) {
        state.console.push({ type: msg.params.type, text: (msg.params.args || []).map(a => a.value ?? a.description ?? a.type).join(' ').slice(0, 280) });
      }
      if (msg.method === 'Log.entryAdded' && ['error', 'warning'].includes(msg.params?.entry?.level)) {
        state.console.push({ type: (msg.params.entry.level || '') + ':' + (msg.params.entry.source || ''), text: (msg.params.entry.text || '').slice(0, 280) });
      }

      if (msg.id && msg.id >= 9000) {
        clearTimeout(timeout);
        let dom = null;
        try { dom = JSON.parse(msg.result?.result?.value || 'null'); } catch {}
        state.dom = dom;
        try { ws.close(); } catch {}
        resolve(state);
      }
    };
  });

  console.log(JSON.stringify({
    url: target.url,
    failed: result.failed,
    console: result.console,
    dom: result.dom,
    requestCount: (result.requests || []).length
  }, null, 2));
})().catch(e => console.log(JSON.stringify({ error: String(e && e.stack || e) })));
