import type { GuidePreferences, GuideStateV2 } from '../types/guide';
import { GUIDE_SLUG, STORAGE_KEY, THEME_STORAGE_KEY } from '../data/guideMeta';
import { ALL_TRACKABLES } from '../data/trackables';

export const MAX_IMPORT_BYTES = 512 * 1024;
export const MAX_NOTES_UTF8_BYTES = 16384;
const VALID_STOP_ID_RE = /^[a-z0-9][a-z0-9_-]{0,63}$/;
const VALID_TRACKABLE_IDS = new Set<string>(ALL_TRACKABLES.map((t) => t.id));
const AUTH_HINT_KEY = 'vagrantStoryGuide.authHint';

export const DEFAULT_PREFERENCES: GuidePreferences = {
  theme: 'dark',
  regionMode: 'na-ntsc',
  guideMode: 'completionist',
  spoilerSafe: true,
};

export function utf8ByteLength(text: string): number {
  return new TextEncoder().encode(text).byteLength;
}

export function clampNotesToUtf8Bytes(input: string, maxBytes = MAX_NOTES_UTF8_BYTES): string {
  if (utf8ByteLength(input) <= maxBytes) return input;
  const encoder = new TextEncoder();
  let lo = 0;
  let hi = input.length;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (encoder.encode(input.slice(0, mid)).byteLength <= maxBytes) lo = mid;
    else hi = mid - 1;
  }
  if (lo > 0) {
    const code = input.charCodeAt(lo - 1);
    if (code >= 0xd800 && code <= 0xdbff) lo -= 1;
  }
  return input.slice(0, lo);
}

export function createEmptyState(partial?: Partial<GuidePreferences>): GuideStateV2 {
  return {
    schemaVersion: 2,
    checked: {},
    preferences: { ...DEFAULT_PREFERENCES, ...partial },
    notes: '',
    updatedAt: 0,
  };
}

export function sanitizeCheckedMap(raw: unknown): Record<string, boolean> {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  const result: Record<string, boolean> = {};
  for (const [key, val] of Object.entries(raw as Record<string, unknown>)) {
    if (!VALID_TRACKABLE_IDS.has(key)) continue;
    if (val === true) result[key] = true;
  }
  return result;
}

export function sanitizePreferences(raw: unknown): GuidePreferences {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return { ...DEFAULT_PREFERENCES };
  const obj = raw as Record<string, unknown>;
  return {
    theme: obj.theme === 'light' ? 'light' : 'dark',
    regionMode: obj.regionMode === 'pal-jp' ? 'pal-jp' : 'na-ntsc',
    guideMode: obj.guideMode === 'story' ? 'story' : 'completionist',
    spoilerSafe: typeof obj.spoilerSafe === 'boolean' ? obj.spoilerSafe : true,
  };
}

export function sanitizeState(raw: unknown): GuideStateV2 {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return createEmptyState();
  const obj = raw as Record<string, unknown>;
  const notesRaw = typeof obj.notes === 'string' ? obj.notes : '';
  const notes = clampNotesToUtf8Bytes(notesRaw);
  const lastVisitedStopId =
    typeof obj.lastVisitedStopId === 'string' && VALID_STOP_ID_RE.test(obj.lastVisitedStopId)
      ? obj.lastVisitedStopId
      : undefined;
  const updatedAt =
    typeof obj.updatedAt === 'number' && Number.isFinite(obj.updatedAt) && obj.updatedAt >= 0
      ? Math.min(Math.floor(obj.updatedAt), 8640000000000000)
      : 0;
  return {
    schemaVersion: 2,
    checked: sanitizeCheckedMap(obj.checked),
    preferences: sanitizePreferences(obj.preferences),
    notes,
    ...(lastVisitedStopId ? { lastVisitedStopId } : {}),
    updatedAt,
  };
}

export function scopedStorageKey(uid?: string | null): string {
  return uid ? `${STORAGE_KEY}:uid:${uid}` : STORAGE_KEY;
}

export function hasStoredLocalState(uid?: string | null): boolean {
  try {
    return window.localStorage.getItem(scopedStorageKey(uid)) !== null;
  } catch {
    return false;
  }
}

export function loadLocalState(uid?: string | null): GuideStateV2 {
  try {
    const raw = window.localStorage.getItem(scopedStorageKey(uid));
    if (!raw) return createEmptyState();
    return sanitizeState(JSON.parse(raw));
  } catch {
    return createEmptyState();
  }
}

export function saveLocalState(state: GuideStateV2, uid?: string | null): void {
  try {
    window.localStorage.setItem(scopedStorageKey(uid), JSON.stringify(state));
    window.localStorage.setItem(THEME_STORAGE_KEY, state.preferences.theme);
  } catch {
    // Ignore storage errors
  }
}

export function clearAnonLocalState(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}

export function hasAuthSessionHint(): boolean {
  try {
    if (window.localStorage.getItem(AUTH_HINT_KEY) === '1') return true;
    for (let i = 0; i < window.localStorage.length; i += 1) {
      const k = window.localStorage.key(i);
      if (k && k.startsWith('firebase:authUser:')) return true;
    }
  } catch {
    // Ignore storage errors
  }
  return false;
}

export function setAuthSessionHint(active: boolean): void {
  try {
    if (active) window.localStorage.setItem(AUTH_HINT_KEY, '1');
    else window.localStorage.removeItem(AUTH_HINT_KEY);
  } catch {
    // Ignore storage errors
  }
}

export function exportStateJson(state: GuideStateV2, extra?: Record<string, unknown>): string {
  return JSON.stringify(
    {
      guideSlug: GUIDE_SLUG,
      exportedAt: new Date().toISOString(),
      schemaVersion: 2,
      state: sanitizeState(state),
      ...(extra ? { extra } : {}),
    },
    null,
    2,
  );
}

export interface ImportResult {
  ok: boolean;
  state?: GuideStateV2;
  extra?: Record<string, unknown>;
  error?: string;
}

export function parseImportJson(rawText: string): ImportResult {
  if (utf8ByteLength(rawText) > MAX_IMPORT_BYTES) {
    return { ok: false, error: 'Backup file exceeds the 512 KiB safety limit.' };
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    return { ok: false, error: 'Invalid JSON syntax — check the backup file.' };
  }
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return { ok: false, error: 'Backup payload must be a JSON object.' };
  }
  const obj = parsed as Record<string, unknown>;
  if ('guideSlug' in obj && obj.guideSlug !== GUIDE_SLUG) {
    const shownSlug = typeof obj.guideSlug === 'string' ? obj.guideSlug.slice(0, 64) : typeof obj.guideSlug;
    return { ok: false, error: `Backup belongs to guide "${shownSlug}", expected "${GUIDE_SLUG}".` };
  }
  if (obj.schemaVersion !== 2) {
    return { ok: false, error: 'Unsupported or missing backup schemaVersion (expected 2).' };
  }
  const candidate = obj.state && typeof obj.state === 'object' && !Array.isArray(obj.state) ? obj.state : obj;
  const candObj = candidate as Record<string, unknown>;
  if (candObj.schemaVersion !== 2) {
    return { ok: false, error: 'Backup state object must declare schemaVersion: 2.' };
  }
  if (
    !('checked' in candObj) ||
    candObj.checked === null ||
    typeof candObj.checked !== 'object' ||
    Array.isArray(candObj.checked)
  ) {
    return { ok: false, error: 'Backup JSON is missing a valid "checked" progress map.' };
  }
  const extra =
    obj.extra && typeof obj.extra === 'object' && !Array.isArray(obj.extra)
      ? (obj.extra as Record<string, unknown>)
      : undefined;
  return {
    ok: true,
    state: sanitizeState({ ...candObj, updatedAt: Date.now() }),
    extra,
  };
}
