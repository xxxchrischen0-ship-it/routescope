// Core logic tests: extract the <script> from index.html and run it in Node
// (UI init is guarded by `typeof document !== 'undefined'`).
import { readFileSync } from 'node:fs';
import assert from 'node:assert';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
assert.equal(scripts.length, 1, 'expected exactly one script block');
// Syntax check + execute (localStorage is only touched inside functions/UI init)
new Function(scripts[0].replace("'use strict';", ''))();
const Core = globalThis.RouteScopeCore;
assert.ok(Core, 'RouteScopeCore exported');

const sample = {
  id: 'c1', ts: 1766700000000, ip: '203.0.113.7',
  rtc: ['host: 192.168.1.5', 'srflx: 203.0.113.7'],
  dns: { ok: true, answers: ['93.184.216.34'], ms: 42 },
  lat: [{ name: 'Cloudflare', ms: 30 }, { name: 'Google', ms: null }],
  score: 92, tips: [{ k: 'latFail', a: 'Google' }],
};

// share encode/decode round-trip (incl. non-ASCII)
const enc = Core.encodeReport({ ...sample, note: '中文备注' });
assert.match(enc, /^[A-Za-z0-9\-_]+$/, 'base64url alphabet');
const dec = Core.decodeReport(enc);
assert.equal(dec.ip, sample.ip);
assert.equal(dec.note, '中文备注');
assert.equal(Core.decodeReport('!!!not-base64!!!'), null);
assert.equal(Core.decodeReport(Core.encodeReport({ noScore: true })), null);

// scoring
const good = Core.scoreReport(sample);
assert.equal(good.score, 92); // only Google unreachable: -8
const bad = Core.scoreReport({
  ip: null, rtc: ['srflx: 198.51.100.9'],
  dns: { ok: false, answers: [], ms: null },
  lat: [{ name: 'X', ms: 900 }],
});
assert.equal(bad.score, 100 - 25 - 10 - 5); // ipFail + dnsFail + latSlow; rtc mismatch needs ip
const mismatch = Core.scoreReport({
  ip: '203.0.113.7', rtc: ['srflx: 198.51.100.9'],
  dns: { ok: true, answers: [], ms: 10 }, lat: [],
});
assert.equal(mismatch.score, 85);
assert.ok(mismatch.tips.some(t => t.k === 'rtcMismatch'));

// diff
const other = { ...sample, ip: '198.51.100.9', score: 70,
  lat: [{ name: 'Cloudflare', ms: 300 }, { name: 'Google', ms: 80 }] };
const rows = Core.diffReports(sample, other);
const byKey = Object.fromEntries(rows.map(r => [r.key, r]));
assert.equal(byKey.score.changed, true);
assert.equal(byKey.ip.changed, true);
assert.equal(byKey.rtc.changed, false);
assert.equal(byKey['lat:Google'].changed, true);
assert.equal(byKey['lat:Google'].a, null);
assert.equal(byKey['lat:Google'].b, 80);

console.log('All RouteScope core tests passed.');
