#!/usr/bin/env node
// Capture network + pending requests while reloading Core Console Admin.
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
  const requests = [];
  const responses = [];
  ws.onmessage = (ev) => {
    let msg;
    try { msg = JSON.parse(ev.data); } catch { return; }
    if (msg.method === 'Network.requestWillBeSent') {
      requests.push({
        url: (msg.params?.request?.url || '').slice(0, 220),
        method: msg.params?.request?.method,
        type: msg.params?.type
      });
    }
    if (msg.method === 'Network.responseReceived') {
      responses.push({
        url: (msg.params?.response?.url || '').slice(0, 220),
        status: msg.params?.response?.status,
        type: msg.params?.type
      });
    }
    if (msg.id && pending.has(msg.id)) {
      const p = pending.get(msg.id);
      pending.delete(msg.id);
      p(msg.result);
    }
  };
  const send = (method, params = {}) => new Promise((resolve) => {
    const mid = ++id;
    pending.set(mid, resolve);
    ws.send(JSON.stringify({ id: mid, method, params }));
    setTimeout(() => { if (pending.has(mid)) { pending.delete(mid); resolve(null); } }, 15000);
  });

  await send('Network.enable');
  await send('Page.enable');
  await send('Page.navigate', { url: 'https://unitedbeats.net/?tenant=demo&view=admin' });

  await new Promise(r => setTimeout(r, 8000));

  const dom = await send('Runtime.evaluate', {
    expression: `(() => {
      const text = document.body.innerText || '';
      return JSON.stringify({
        stillLoading: /Loading\\.\\.\\./.test(text),
        loadingCount: (text.match(/Loading\\.\\.\\./g) || []).length,
        backendSnippet: (() => { const i = text.indexOf('Backend stack'); return i<0?null:text.slice(i,i+500).replace(/\\s+/g,' '); })(),
        // look for any non-Loading health lines
        healthLines: text.split('\\n').map(s=>s.trim()).filter(s => /healthy|ok|green|error|fail|version|connected|degraded|status/i.test(s)).slice(0, 30)
      });
    })()`,
    returnByValue: true
  });

  console.log(JSON.stringify({
    targetId,
    requests,
    responses,
    dom: dom?.result?.value ? JSON.parse(dom.result.value) : dom
  }, null, 2));
  ws.close();
})().catch(e => console.log(JSON.stringify({ error: String(e && e.stack || e) })));
