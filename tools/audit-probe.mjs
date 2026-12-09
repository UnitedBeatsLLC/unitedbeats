#!/usr/bin/env node
// audit-probe.mjs — target-scoped CDP probe for the dual-agent E2E audit.
//
// WHY THIS EXISTS: the shared agent-browser daemon's "active tab" is co-driven by
// multiple estate lanes; snapshot/navigate commands interleave and capture the WRONG
// tab (observed 2026-12-09: /dashboard/social snapshot returned HyperNexus console
// content). This probe binds to ONE fixed CDP target ID at startup and speaks raw
// WebSocket to it, so captures are race-free regardless of other drivers.
//
// Usage:
//   node tools/audit-probe.mjs <targetId|new> <url> [settleMs]
// Prints one JSON object: { url, title, headings[], controls[], console[], failed[], status }.
// 'new' creates a fresh page target via the browser endpoint first (then pins its id).

const CDP = 'http://127.0.0.1:9222';

async function jget(u, opts) { const r = await fetch(u, opts); return r.json(); }

function wsOnce(wsUrl, actions, timeoutMs = 25000) {
  // actions: { onOpen(ws), onMessage(ws, msg, done) } -> resolves with collected state
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(wsUrl);
    const state = { console: [], failed: [], events: [] };
    const done = (v) => { try { ws.close(); } catch {} resolve(v ?? state); };
    const t = setTimeout(() => done(state), timeoutMs); // settle timeout = done, not error
    ws.onopen = () => actions.onOpen(ws);
    ws.onmessage = (ev) => {
      try {
        const msg = JSON.parse(ev.data);
        actions.onMessage(ws, msg, (v) => { clearTimeout(t); done(v); });
      } catch {}
    };
    ws.onerror = (e) => { clearTimeout(t); reject(new Error('ws error: ' + (e.message || e))); };
  });
}

const [, , targetArg, url, settleMsArg] = process.argv;
const settleMs = Number(settleMsArg || 6000);

(async () => {
  let targetId = targetArg;
  if (targetArg === 'new') {
    // CDP spec: /json/new is PUT-only on modern Chromium (GET rejected with "unsafe HTTP verb")
    const t = await jget(`${CDP}/json/new?${encodeURIComponent('about:blank')}`, { method: 'PUT' });
    targetId = t.id;
  }
  const list = await jget(`${CDP}/json/list`);
  const target = list.find((x) => x.id === targetId);
  if (!target) { console.log(JSON.stringify({ error: 'target not found: ' + targetId })); return; }

  const out = await wsOnce(target.webSocketDebuggerUrl, {
    onOpen(ws) {
      let id = 0;
      const send = (method, params) => ws.send(JSON.stringify({ id: ++id, method, params }));
      send('Runtime.enable');
      send('Log.enable');
      send('Network.enable');
      send('Page.enable');
      ws.send(JSON.stringify({ id: ++id, method: 'Page.navigate', params: { url } }));
    },
    onMessage(ws, msg, done) {
      const state = this.state || (this.state = { console: [], failed: [], events: [] });
      // console API + exceptions
      if (msg.method === 'Runtime.consoleAPICalled' && ['error', 'warning', 'assert'].includes(msg.params?.type)) {
        state.console.push({ type: msg.params.type, text: (msg.params.args || []).map((a) => a.value ?? a.description ?? a.type).join(' ').slice(0, 300) });
      }
      if (msg.method === 'Runtime.exceptionThrown') {
        state.console.push({ type: 'exception', text: (msg.params?.exceptionDetails?.exception?.description || msg.params?.exceptionDetails?.text || '').slice(0, 300) });
      }
      if (msg.method === 'Log.entryAdded' && ['error', 'warning'].includes(msg.params?.entry?.level)) {
        state.console.push({ type: msg.params.entry.level + ':' + (msg.params.entry.source || ''), text: (msg.params.entry.text || '').slice(0, 300) });
      }
      // failed network
      if (msg.method === 'Network.loadingFailed') {
        state.failed.push({ kind: 'loadingFailed', text: (msg.params?.errorText || '') + ' ' + (msg.params?.type || '') });
      }
      if (msg.method === 'Network.responseReceived' && msg.params?.response?.status >= 400) {
        state.failed.push({ kind: 'http' + msg.params.response.status, text: msg.params.response.url?.slice(0, 200) });
      }
      // after settle window, evaluate the DOM summary then finish
      if (msg.method === 'Page.loadEventFired' && !state.timer) {
        state.timer = setTimeout(() => {
          ws.send(JSON.stringify({ id: 9999, method: 'Runtime.evaluate', params: {
            expression: `JSON.stringify({
              url: location.href, title: document.title,
              headings: [...document.querySelectorAll('h1,h2,h3')].slice(0,12).map(h=>h.tagName+': '+h.innerText.slice(0,60)),
              controls: [...document.querySelectorAll('input,textarea,select,button')].slice(0,20).map(c=>(c.tagName)+':'+((c.getAttribute('aria-label')||c.name||c.placeholder||c.innerText||'').slice(0,40)))
            })`, returnByValue: true,
          }}));
        }, settleMs);
      }
      if (msg.id === 9999) {
        let dom = {};
        try { dom = JSON.parse(msg.result?.result?.value || '{}'); } catch {}
        done({ ...dom, console: state.console, failed: state.failed });
      }
    },
  });
  console.log(JSON.stringify(out, null, 1));
})();
