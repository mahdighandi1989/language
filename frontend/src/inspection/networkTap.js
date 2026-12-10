// Purpose: keep the last few FAILED network requests of THIS tab in memory so a
// «نظارت» sheet can carry them (env.network). Bug-report tools record the
// requests that failed right before the report; a screenshot of an empty list
// does not say whether the cause was a 401, a 500 or no network at all.
//
// Privacy: only method, origin+path (query string and hash dropped — they can
// hold tokens), status and duration. Never headers, bodies or responses.
// It only observes: the original fetch runs unchanged and its result/exception
// is returned as-is. Nothing leaves the tab except inside a sheet the person
// files themselves. Bounded: MAX_ENTRIES entries.
//
// Upstream: window.fetch (installed in main.jsx). Downstream: capture.js
// captureEnv() → env.network → backend envOf() → form/board «📐 مختصات و محیط»
// and scripts/supervisor/inspection.py pull.

export const MAX_ENTRIES = 8;
const MAX_URL = 160;

const buffer = [];
let installedOn = null;

/** origin+path without query/hash; same-origin requests become just the path. */
export function safeUrl(input, base) {
  let raw = '';
  try {
    raw = typeof input === 'string' ? input : (input && (input.url || input.href)) || String(input || '');
  } catch { raw = ''; }
  try {
    const u = new URL(raw, base || undefined);
    const sameOrigin = Boolean(base) && u.origin === new URL(base).origin;
    return (sameOrigin ? u.pathname : `${u.origin}${u.pathname}`).slice(0, MAX_URL);
  } catch {
    return raw.split(/[?#]/)[0].slice(0, MAX_URL);
  }
}

export function recordRequest(entry) {
  buffer.push({ ...entry, at: new Date().toISOString() });
  while (buffer.length > MAX_ENTRIES) buffer.shift();
}

/** The last failed requests (oldest first), as plain objects. */
export function recentNetwork() {
  return buffer.map((e) => ({ ...e }));
}

export function resetNetworkTap() {
  buffer.length = 0;
}

/** Wrap fetch (observe only, failures only). Idempotent. */
export function installNetworkTap(win = (typeof window !== 'undefined' ? window : undefined)) {
  if (!win || installedOn === win || typeof win.fetch !== 'function') return () => {};
  installedOn = win;
  const orig = win.fetch;
  const base = (() => { try { return String(win.location?.href || ''); } catch { return ''; } })();
  win.fetch = function tappedFetch(input, init) {
    const started = Date.now();
    let method = 'GET';
    try { method = String((init && init.method) || (input && input.method) || 'GET').toUpperCase().slice(0, 10); } catch { /* keep GET */ }
    const url = (() => { try { return safeUrl(input, base); } catch { return ''; } })();
    return orig.call(this, input, init).then((res) => {
      try {
        if (res && res.status >= 400) recordRequest({ method, url, status: res.status, ms: Date.now() - started });
      } catch { /* never break fetch */ }
      return res;
    }, (err) => {
      try {
        const aborted = err && err.name === 'AbortError';
        if (!aborted) recordRequest({ method, url, status: 0, error: String((err && err.message) || err || '').slice(0, 120), ms: Date.now() - started });
      } catch { /* never break fetch */ }
      throw err;
    });
  };
  return () => {
    win.fetch = orig;
    installedOn = null;
  };
}
