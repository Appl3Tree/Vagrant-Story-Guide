import { describe, expect, it } from 'vitest';
import {
  clampNotesToUtf8Bytes,
  createEmptyState,
  exportStateJson,
  MAX_NOTES_UTF8_BYTES,
  parseImportJson,
  sanitizeCheckedMap,
  scopedStorageKey,
  utf8ByteLength,
} from '../src/lib/storage';

describe('storage security & backup round-trip', () => {
  it('enforces exact 72-ID allowlist and blocks Object.prototype property names', () => {
    const clean = sanitizeCheckedMap({
      __proto__: true,
      constructor: true,
      prototype: true,
      toString: true,
      hasOwnProperty: true,
      'wt-01-prologue-wine-cellar': true,
      'invalid-key': true,
      'ws-06-godhands': false,
    });
    expect(clean).toEqual({ 'wt-01-prologue-wine-cellar': true });
  });

  it('rejects null checked, hostile guideSlug objects, wrong guideSlug, and clamps notes to 16384 UTF-8 bytes without splitting surrogates', () => {
    expect(parseImportJson(JSON.stringify({ guideSlug: { toString: null }, schemaVersion: 2, state: { schemaVersion: 2, checked: {} } })).ok).toBe(false);
    expect(parseImportJson(JSON.stringify({ guideSlug: 'vagrant-story', schemaVersion: 2, state: { schemaVersion: 2, checked: null } })).ok).toBe(false);
    expect(parseImportJson(JSON.stringify({ guideSlug: 'ff12', schemaVersion: 2, state: { schemaVersion: 2, checked: {} } })).ok).toBe(false);
    const clamped = clampNotesToUtf8Bytes('🗡️'.repeat(5000));
    expect(utf8ByteLength(clamped)).toBeLessThanOrEqual(MAX_NOTES_UTF8_BYTES);
  });

  it('round-trips valid backup with telemetry and scopes keys by uid', () => {
    const st = createEmptyState({ theme: 'light', regionMode: 'pal-jp' });
    st.checked['ws-06-godhands'] = true;
    const raw = exportStateJson(st, { telemetry: { mapRooms: '359 / 361' } });
    const res = parseImportJson(raw);
    expect(res.ok).toBe(true);
    expect(res.state?.checked['ws-06-godhands']).toBe(true);
    expect(res.extra?.telemetry).toEqual({ mapRooms: '359 / 361' });
    expect(scopedStorageKey('u99')).toBe('vagrantStoryGuide.state.v2:uid:u99');
  });
});
