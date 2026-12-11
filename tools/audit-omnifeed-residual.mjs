#!/usr/bin/env node
// Omnifeed residual P2 re-verify (read-only). Non-destructive: never Quit/Compact/Purge/Clear.
//  (1) Attribute the Feeds "⚠️ 1" badge (tooltip + per-source scan).
//  (2) Read Later view-switch: click the BUTTON (not the inner SPAN), diff Today vs Read Later.
//
// Lessons encoded (2026-12-10):
//  - Feeds panel is a full-viewport modal (`fixed inset-0 z-50`) that covers the sidebar;
//    close it before touching any nav control or you get a false "blocked" result.
//  - "Read Later" inner SPAN is not the control — the BUTTON ancestor carries onclick.
//    Clicking the SPAN is a no-op and looks like a broken view-switch.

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
  ws.onmessage = (ev) => {
    let msg;
    try { msg = JSON.parse(ev.data); } catch { return; }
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
    setTimeout(() => { if (pending.has(mid)) { pending.delete(mid); reject(new Error('timeout ' + method)); } }, 15000);
  });
  async function evalJs(expression) {
    const r = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true, userGesture: true });
    return r?.result?.value;
  }

  await send('Runtime.enable');
  try { await send('Emulation.setFocusEmulationEnabled', { enabled: true }); } catch { /* older */ }

  const results = [];

  // ---------- (1) Feeds warning attribution ----------
  results.push({ step: 'open-feeds', value: await evalJs(`(() => {
    const b = [...document.querySelectorAll('button')].find(x => /Feeds/i.test(x.innerText || x.textContent || ''));
    if (!b) return 'not-found';
    b.click();
    return 'clicked';
  })()`) });
  await new Promise(r => setTimeout(r, 800));

  results.push({ step: 'warn-attribution', value: await evalJs(`(() => {
    const feedsBtn = [...document.querySelectorAll('button')].find(x => /Feeds/i.test(x.innerText || x.textContent || ''));
    const warnSpan = feedsBtn ? [...feedsBtn.querySelectorAll('span')].find(s => /\\u26A0/.test(s.textContent || '')) : null;
    // Per-source rows: every row that carries a source name + article count
    const rowEls = [...document.querySelectorAll('li,tr,div')].filter(el => {
      const t = (el.innerText || '');
      return /\\u{1F4E1}/u.test(t) && /\\|\\s*\\d+/.test(t) && t.length < 200;
    });
    const rows = rowEls.slice(0, 20).map(el => {
      const t = (el.innerText || '').replace(/\\s+/g, ' ').trim().slice(0, 130);
      const warnEl = el.querySelector('[class*="amber"], [class*="warn"], [title*="unreachable"], [title*="degraded"]');
      return {
        t,
        hasWarnClass: !!warnEl,
        warnTitle: warnEl ? warnEl.getAttribute('title') : null
      };
    });
    return {
      badgeText: warnSpan ? (warnSpan.textContent || '').trim() : null,
      badgeTitle: warnSpan ? warnSpan.getAttribute('title') : null,
      btnTitle: feedsBtn ? feedsBtn.getAttribute('title') : null,
      btnText: feedsBtn ? (feedsBtn.innerText || '').replace(/\\s+/g, ' ').trim() : null,
      rows,
      anyRowWarn: rows.some(r => r.hasWarnClass)
    };
  })()`) });

  // Close the Feeds modal (it is a full-viewport overlay covering the sidebar).
  results.push({ step: 'close-feeds-modal', value: await evalJs(`(() => {
    const x = [...document.querySelectorAll('button')].find(b => /Close/i.test(b.innerText || b.textContent || ''));
    if (x) { x.click(); return 'clicked-close'; }
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    return 'sent-esc';
  })()`) });
  await new Promise(r => setTimeout(r, 600));
  results.push({ step: 'modal-gone', value: await evalJs(`(() => ({
      overlay: !!document.querySelector('.fixed.inset-0.z-50, [class*="fixed inset-0"]')
    }))()`) });

  // ---------- (2) Read Later view-switch ----------
  const snap = `(() => {
    const btn = [...document.querySelectorAll('button')].find(b => /Read Later/i.test(b.innerText || b.textContent || ''));
    const today = [...document.querySelectorAll('button')].find(b => /Today/i.test(b.innerText || b.textContent || ''));
    const main = document.querySelector('main') || document.body;
    return {
      readLaterBtnCls: btn ? String(btn.className).slice(0, 140) : null,
      todayBtnCls: today ? String(today.className).slice(0, 140) : null,
      mainText: (main.innerText || '').slice(0, 420).replace(/\\s+/g, ' '),
      hasEmptyState: /No bookmarked topics|Bookmark topics to read offline|nothing (saved|here)/i.test(main.innerText || ''),
      hasReadLaterHeading: /Read Later/i.test(main.innerText || '')
    };
  })()`;

  results.push({ step: 'on-today-baseline', value: await evalJs(`(() => {
    const b = [...document.querySelectorAll('button')].find(x => /Today/i.test(x.innerText || x.textContent || ''));
    if (b) b.click();
    return 'clicked-today';
  })()`) });
  await new Promise(r => setTimeout(r, 800));
  results.push({ step: 'today-state', value: await evalJs(snap) });

  results.push({ step: 'click-readlater-btn', value: await evalJs(`(() => {
    const b = [...document.querySelectorAll('button')].find(x => /Read Later/i.test(x.innerText || x.textContent || ''));
    if (!b) return 'not-found';
    b.click();
    return 'clicked-button';
  })()`) });
  await new Promise(r => setTimeout(r, 1000));
  results.push({ step: 'readlater-state', value: await evalJs(snap) });

  console.log(JSON.stringify({ targetId, url: target.url, results }, null, 2));
  ws.close();
})().catch(e => console.log(JSON.stringify({ error: String(e && e.stack || e) })));
