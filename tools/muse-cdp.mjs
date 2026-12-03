#!/usr/bin/env node
// muse-cdp.mjs — drive muse.ai sidechats through Microsoft Edge CDP (9222).
//
// WHY THIS EXISTS: the previous dispatcher (muse-call.mjs in the workspace
// HyperNexus repo) was uncommitted tooling and got swept in the extension
// rename (hypernexus-cdp-muse -> hypernexus-muse), and its URL assumptions
// (freebuff.com/chat/...) went stale when the product moved to muse.ai/thread/.
// Rebuilt 2026-12-01 from live probes of the running app:
//   - reads  -> __hatch_store__.getState().chat (Zustand store) with DOM fallback
//   - posts  -> composer textarea (native value setter + input event) + Send btn
//   - done   -> assistant reply settles when DOM message count stops growing
// KNOWN FRAGILITY: DOM selectors track the live muse.ai build; if the app
// re-renders its composer, update SELECTORS below (probe first, don't guess).
//
// Usage:
//   node tools/muse-cdp.mjs tabs
//   node tools/muse-cdp.mjs read  --thread <uuid|id> [--limit N]
//   node tools/muse-cdp.mjs post  --thread <uuid|id> --text <text> [--file <path>]
//   node tools/muse-cdp.mjs call  --thread <uuid|id> --text <text> [--wait <sec>]
import { readFileSync } from "node:fs";

const args = process.argv.slice(2);
const cmd = args[0] || "tabs";
const opt = (name) => {
	const i = args.indexOf(name);
	return i >= 0 ? args[i + 1] : undefined;
};

const PORT = process.env.MUSE_CDP_PORT || "9222";
const SELECTORS = {
	composer: "textarea",
	sendButton: 'button[aria-label="Send"], button:has(> svg)', // fall back to text match
};

const listTargets = async () => {
	const res = await fetch(`http://127.0.0.1:${PORT}/json`, {
		signal: AbortSignal.timeout(5000),
	});
	return res.json();
};

const findTarget = async (thread) => {
	const tabs = await listTargets();
	const muse = tabs.filter((t) =>
		/muse\.ai\/(thread|chat)|freebuff\.com\/chat/.test(t.url),
	);
	if (!thread) return muse[0];
	return (
		muse.find((t) => t.url.includes(thread)) ||
		muse.find((t) => t.id.startsWith(thread))
	);
};

const connect = (target) =>
	new Promise((resolve, reject) => {
		const ws = new WebSocket(target.webSocketDebuggerUrl);
		ws.addEventListener("open", () => resolve(ws), { once: true });
		ws.addEventListener(
			"error",
			(e) => reject(new Error("ws error " + e.message)),
			{ once: true },
		);
	});

const evalOn = (ws, expression) =>
	new Promise((resolve) => {
		const id = Math.floor(Math.random() * 1e6);
		const onMsg = (e) => {
			const m = JSON.parse(e.data);
			if (m.id === id) {
				ws.removeEventListener("message", onMsg);
				resolve(m.result?.result?.value ?? JSON.stringify(m.result ?? m.error));
			}
		};
		ws.addEventListener("message", onMsg);
		ws.send(
			JSON.stringify({
				id,
				method: "Runtime.evaluate",
				params: { expression, returnByValue: true },
			}),
		);
	});

// READ: store first (fast), DOM fallback (thread view may hydrate DOM-only).
const READ_JS = `(() => {
  const c = (window.__hatch_store__?.getState?.().chat) || {};
  const ids = c.messageIds || [];
  const fromStore = ids.map((id) => {
    const m = c.messagesById[id] || {};
    const txt = (typeof m.text === 'string' ? m.text : typeof m.content === 'string' ? m.content : JSON.stringify(m.content ?? '')).slice(0, 4000);
    return { role: m.role || m.author || '?', text: txt };
  });
  if (fromStore.length) return JSON.stringify({ source: 'store', messages: fromStore });
  // DOM fallback: message blocks render role-marked containers
  const nodes = [...document.querySelectorAll('[data-message-role], [data-testid*="message"], .prose')];
  const fromDom = nodes.map((n) => ({
    role: n.getAttribute('data-message-role') || (n.closest('[data-message-role]')?.getAttribute('data-message-role') ?? '?'),
    text: (n.innerText || '').slice(0, 4000),
  })).filter((m) => m.text.trim());
  return JSON.stringify({ source: 'dom', messages: fromDom });
})()`;

const POST_JS = (text) => `(() => {
  const ta = document.querySelector('${SELECTORS.composer}');
  if (!ta) return 'ERR: no composer';
  const setter = Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype, 'value').set;
  setter.call(ta, ${JSON.stringify(text)});
  ta.dispatchEvent(new Event('input', { bubbles: true }));
  return 'OK: set';
})()`;

const CLICK_SEND_JS = `(() => {
  const btns = [...document.querySelectorAll('button')].filter((b) => b.offsetParent);
  const send = btns.find((b) => (b.getAttribute('aria-label') || '').match(/send/i)) || btns.find((b) => b.textContent.trim() === 'Send');
  if (!send) return 'ERR: no send button';
  send.click();
  return 'OK: sent';
})()`;

const main = async () => {
	if (cmd === "tabs") {
		const tabs = await listTargets();
		const muse = tabs.filter((t) =>
			/muse\.ai\/(thread|chat)|freebuff\.com\/chat/.test(t.url),
		);
		for (const t of muse)
			console.log(
				t.id.slice(0, 8),
				"|",
				(t.title || "").slice(0, 40),
				"|",
				t.url.replace(/^https?:\/\/[^/]+\/(thread|chat)\//, ""),
			);
		if (!muse.length) console.log("(no muse tabs on port " + PORT + ")");
		return;
	}

	const target = await findTarget(opt("--thread"));
	if (!target) {
		console.log("ERR: no matching muse thread tab");
		process.exit(1);
	}
	const ws = await connect(target);

	if (cmd === "read") {
		const raw = await evalOn(ws, READ_JS);
		console.log(raw);
	} else if (cmd === "post" || cmd === "call") {
		let text = opt("--text") || "";
		const file = opt("--file");
		if (file) text = readFileSync(file, "utf8");
		if (!text.trim()) {
			console.log("ERR: empty text");
			process.exit(1);
		}
		console.log(await evalOn(ws, POST_JS(text)));
		await new Promise((r) => setTimeout(r, 400));
		console.log(await evalOn(ws, CLICK_SEND_JS));
		if (cmd === "call") {
			const waitSec = parseInt(opt("--wait") || "240", 10);
			let last = null,
				stable = 0;
			for (let i = 0; i < waitSec / 5; i++) {
				await new Promise((r) => setTimeout(r, 5000));
				const raw = await evalOn(ws, READ_JS);
				try {
					const { messages } = JSON.parse(raw);
					const lastMsg = messages[messages.length - 1];
					if (lastMsg && lastMsg.text === last) stable++;
					else stable = 0;
					last = lastMsg?.text ?? null;
					// settle: assistant finished (no growth for 2 polls) and not mid-stream
					if (last && stable >= 2 && messages.length) break;
				} catch {}
			}
			console.log(JSON.stringify({ reply: (last || "").slice(0, 6000) }));
		}
	}
	ws.close();
	process.exit(0);
};

main().catch((e) => {
	console.error("FAIL:", e.message);
	process.exit(1);
});
