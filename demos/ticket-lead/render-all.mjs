import { spawn } from 'node:child_process';
import { setTimeout as sleep } from 'node:timers/promises';
import { writeFileSync, readdirSync } from 'node:fs';
const dir = '/home/hatch/workspace/layout-html/ticket-lead';
const files = readdirSync(dir).filter(f => f.endsWith('.html')).sort();
const port = 9400 + Math.floor(Math.random() * 300);
const chrome = spawn('/home/hatch/workspace/.chrome-local/opt/google/chrome/chrome',
  ['--headless=new', '--no-sandbox', '--disable-gpu', `--remote-debugging-port=${port}`, '--remote-debugging-address=127.0.0.1', '--window-size=400,300', 'about:blank'], { stdio: 'ignore' });
const j = async u => (await (await fetch(u)).json());
let ws;
for (let i = 0; i < 60; i++) { try { const v = await j(`http://127.0.0.1:${port}/json/version`); ws = new WebSocket(v.webSocketDebuggerUrl); await new Promise(r => ws.onopen = r); break; } catch { await sleep(300); } }
let id = 0; const pend = new Map();
ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); } };
const send = (method, params = {}, sessionId) => new Promise(res => { const i = ++id; pend.set(i, res); ws.send(JSON.stringify({ id: i, method, params, ...(sessionId ? { sessionId } : {}) })); });
const t = await send('Target.createTarget', { url: 'about:blank' });
const att = await send('Target.attachToTarget', { targetId: t.result.targetId, flatten: true });
const sid = att.result.sessionId;
await send('Page.enable', {}, sid);
await send('Runtime.enable', {}, sid);
await send('Emulation.setDeviceMetricsOverride', { width: 1560, height: 1000, deviceScaleFactor: 1.6, mobile: false }, sid);
const ev = async (expr) => { const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true }, sid); return r.result?.result?.value; };
for (const f of files) {
  await send('Page.navigate', { url: 'file://' + dir + '/' + f }, sid);
  await sleep(1600);
  await ev("document.fonts.ready.then(()=>1)");
  await sleep(250);
  const m = await ev('({w: document.documentElement.scrollWidth, h: document.documentElement.scrollHeight})');
  const s = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { x: 0, y: 0, width: m.w, height: m.h, scale: 1 } }, sid);
  writeFileSync(dir + '/' + f.replace('.html', '.png'), Buffer.from(s.result.data, 'base64'));
  console.log('shot', f, m.w + 'x' + m.h);
}
try { ws.close(); } catch {} chrome.kill('SIGKILL');
