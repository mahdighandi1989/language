import { describe, it, expect, afterEach } from 'vitest';
import { installNetworkTap, recentNetwork, resetNetworkTap, safeUrl, MAX_ENTRIES } from './networkTap.js';
import { captureEnv, describeNetwork } from './capture.js';
import { installConsoleTap, resetConsoleTap, MAX_ENTRIES as CONSOLE_MAX } from './consoleTap.js';

const BASE = 'https://app.example/#/lessons';

function fakeWin(impl) {
  return { location: { href: BASE }, fetch: impl };
}

describe('networkTap', () => {
  let uninstall = () => {};
  afterEach(() => { uninstall(); resetNetworkTap(); resetConsoleTap(); });

  it('records only failed requests, returns the original result, strips query/hash', async () => {
    const res = (status) => ({ status, ok: status < 400 });
    const calls = [];
    const win = fakeWin((input, init) => { calls.push([input, init]); return Promise.resolve(res(String(input).includes('bad') ? 401 : 200)); });
    uninstall = installNetworkTap(win);
    const ok = await win.fetch('/api/ok?token=SECRET');
    expect(ok.status).toBe(200);
    const bad = await win.fetch('/api/bad?token=SECRET#x', { method: 'post' });
    expect(bad.status).toBe(401);
    expect(calls.length).toBe(2);
    const list = recentNetwork();
    expect(list.length).toBe(1);
    expect(list[0]).toMatchObject({ method: 'POST', url: '/api/bad', status: 401 });
    expect(JSON.stringify(list)).not.toContain('SECRET');
  });

  it('records network errors and rethrows them; ignores aborts', async () => {
    let mode = 'fail';
    const win = fakeWin(() => {
      if (mode === 'abort') { const e = new Error('aborted'); e.name = 'AbortError'; return Promise.reject(e); }
      return Promise.reject(new TypeError('Failed to fetch'));
    });
    uninstall = installNetworkTap(win);
    await expect(win.fetch('https://other.example/x?k=1')).rejects.toThrow('Failed to fetch');
    mode = 'abort';
    await expect(win.fetch('/api/y')).rejects.toThrow('aborted');
    const list = recentNetwork();
    expect(list.length).toBe(1);
    expect(list[0]).toMatchObject({ url: 'https://other.example/x', status: 0, error: 'Failed to fetch' });
  });

  it('is bounded and idempotent', async () => {
    const win = fakeWin(() => Promise.resolve({ status: 500 }));
    uninstall = installNetworkTap(win);
    const wrapped = win.fetch;
    installNetworkTap(win);
    expect(win.fetch).toBe(wrapped);
    for (let i = 0; i < MAX_ENTRIES + 3; i += 1) await win.fetch(`/api/n${i}`);
    const list = recentNetwork();
    expect(list.length).toBe(MAX_ENTRIES);
    expect(list[0].url).toBe('/api/n3');
  });

  it('safeUrl handles Request-like objects and garbage', () => {
    expect(safeUrl({ url: 'https://app.example/a/b?q=1' }, BASE)).toBe('/a/b');
    expect(safeUrl('not a url ?x', '')).toBe('not a url ');
  });

  it('flows into captureEnv and rows; full env (console + network) stays under the server cap', async () => {
    const win = fakeWin(() => Promise.resolve({ status: 503 }));
    uninstall = installNetworkTap(win);
    const conWin = { console: { error: () => {}, warn: () => {} } };
    const unCon = installConsoleTap(conWin);
    for (let i = 0; i < CONSOLE_MAX; i += 1) conWin.console.error('y'.repeat(500));
    for (let i = 0; i < MAX_ENTRIES; i += 1) await win.fetch(`/api/${'z'.repeat(300)}?t=1`);
    const env = captureEnv(window);
    unCon();
    expect(env.network.length).toBe(MAX_ENTRIES);
    expect(JSON.stringify(env).length).toBeLessThan(8000);
    const rows = describeNetwork(env);
    expect(rows[0][0]).toBe('شبکه 1');
    expect(rows[0][1]).toContain('→ 503');
    expect(describeNetwork({})).toEqual([]);
  });
});
