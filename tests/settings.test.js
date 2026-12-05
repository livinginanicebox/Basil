const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const dir = path.join(__dirname, '../extension');
const context = vm.createContext({});
vm.runInContext(fs.readFileSync(path.join(dir, 'settings.js'), 'utf8'), context);
const { normalize, presets } = context.BasilSettings;
test('defaults and invalid settings are normalized', () => {
  const s = normalize({ enabled: 'false', preset: 'bad', compact: null });
  assert.equal(s.enabled, true); assert.equal(s.preset, 'basil'); assert.equal(s.compact, false);
  assert.equal(normalize({ preset: '__proto__' }).preset, 'basil');
});
test('valid choices persist and preset colors are safe hex values', () => {
  assert.equal(normalize({ enabled: false, preset: 'ocean', compact: true }).preset, 'ocean');
  assert.equal(normalize({ enabled: false }).enabled, false);
  for (const p of Object.values(presets)) for (const key of ['background', 'surface', 'elevated', 'text', 'muted', 'accent']) assert.match(p[key], /^#[0-9a-f]{6}$/i);
});
test('manifest limits injection to Spotify web player', () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(dir, 'manifest.json'), 'utf8'));
  assert.equal(manifest.manifest_version, 3);
  assert.deepEqual(manifest.content_scripts[0].matches, ['https://open.spotify.com/*']);
  for (const file of [...manifest.content_scripts[0].js, manifest.action.default_popup]) assert.ok(fs.existsSync(path.join(dir, file)));
});
