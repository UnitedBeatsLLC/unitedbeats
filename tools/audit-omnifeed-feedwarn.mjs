#!/usr/bin/env node
// Identify which Omnifeed feed source carries the Feeds warning badge.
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
  ws.onmessage = (ev) => {
    const msg = JSON.parse(ev.data);
    if (msg.id && pending.has(msg.id)) {
      pending.get(msg.id)(msg.result);
      pending.delete(msg.id);
    }
  };
  const send = (method, params = {}) => new Promise((resolve) => {
    const mid = ++id;
    pending.set(mid, resolve);
    ws.send(JSON.stringify({ id: mid, method, params }));
    setTimeout(() => { if (pending.has(mid)) { pending.delete(mid); resolve(null); } }, 12000);
  });

  await send('Runtime.enable');
  // open Feeds first
  await send('Runtime.evaluate', {
    expression: `(() => {
      const b = [...document.querySelectorAll('button')].find(x => /Feeds/i.test(x.innerText || x.textContent || ''));
      if (b) b.click();
      return !!b;
    })()`,
    returnByValue: true,
    userGesture: true
  });
  await new Promise(r => setTimeout(r, 600));

  const r = await send('Runtime.evaluate', {
    expression: `(() => {
      // pull feed-source-like blocks with warning/degraded signals
      const text = document.body.innerText || '';
      const rows = [];
      // naive split on feed names we know
      const names = ['Google News', 'Yahoo News', 'Reddit (r/news, r/tech)', 'Fox News', 'Bluesky Jetstream', 'Mastodon Fediverse', 'Reddit'];
      for (const n of names) {
        const i = text.indexOf(n);
        if (i < 0) { rows.push({ name: n, found: false }); continue; }
        const slice = text.slice(i, i + 220).replace(/\\n+/g, ' | ');
        rows.push({ name: n, found: true, slice, warn: /warn|error|fail|stale|degrad|⚠/i.test(slice) });
      }
      const warnNodes = [...document.querySelectorAll('*')].filter(e => {
        const t = (e.childElementCount === 0 ? (e.textContent || '') : '');
        return t && /⚠|warning|degraded|error|failed|stale/i.test(t) && t.length < 120;
      }).slice(0, 20).map(e => ({
        tag: e.tagName,
        text: (e.textContent || '').trim().slice(0, 100),
        cls: (e.className || '').toString().slice(0, 80)
      }));
      return JSON.stringify({ rows, warnNodes, badgeText: ([...document.querySelectorAll('button')].find(x => /Feeds/i.test(x.innerText||''))?.innerText || '') });
    })()`,
    returnByValue: true,
    awaitPromise: true
  });

  console.log(r?.result?.value || JSON.stringify(r));
  ws.close();
})().catch(e => console.log(JSON.stringify({ error: String(e) })));
