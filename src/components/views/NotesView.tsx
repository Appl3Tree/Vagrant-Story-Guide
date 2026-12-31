import { useEffect, useRef, useState } from 'react';
import type { GuideStateV2 } from '../../types/guide';
import {
  exportStateJson,
  MAX_IMPORT_BYTES,
  MAX_NOTES_UTF8_BYTES,
  parseImportJson,
  utf8ByteLength,
} from '../../lib/storage';

interface TelemetryState {
  cycleNumber: string;
  currentRankScore: string;
  mapRooms: string;
  chestsOpened: string;
}

const DEFAULT_TELEMETRY: TelemetryState = {
  cycleNumber: 'Cycle 1 (Playthrough 1)',
  currentRankScore: 'Normal Agent · 0 pts',
  mapRooms: '0 / 361 (Atrium max = 99%)',
  chestsOpened: '0 / 52',
};

function telemetryKey(uid?: string | null): string {
  return uid ? `vagrantStoryGuide.telemetry.v1:uid:${uid}` : 'vagrantStoryGuide.telemetry.v1';
}

function sanitizeTelemetry(raw: unknown): TelemetryState {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return { ...DEFAULT_TELEMETRY };
  const o = raw as Record<string, unknown>;
  const clamp = (v: unknown, fallback: string) => (typeof v === 'string' ? v.slice(0, 120) : fallback);
  return {
    cycleNumber: clamp(o.cycleNumber, DEFAULT_TELEMETRY.cycleNumber),
    currentRankScore: clamp(o.currentRankScore, DEFAULT_TELEMETRY.currentRankScore),
    mapRooms: clamp(o.mapRooms, DEFAULT_TELEMETRY.mapRooms),
    chestsOpened: clamp(o.chestsOpened, DEFAULT_TELEMETRY.chestsOpened),
  };
}

interface NotesViewProps {
  state: GuideStateV2;
  ownerUid?: string | null;
  onSetNotes: (notes: string) => void;
  onImportState: (next: GuideStateV2) => void;
  onResetProgress: () => void;
  onOpenAuth: () => void;
}

export function NotesView({
  state,
  ownerUid,
  onSetNotes,
  onImportState,
  onResetProgress,
  onOpenAuth,
}: NotesViewProps) {
  const [telemetry, setTelemetry] = useState<TelemetryState>(() => {
    try {
      const raw = window.localStorage.getItem(telemetryKey(ownerUid));
      return raw ? sanitizeTelemetry(JSON.parse(raw)) : { ...DEFAULT_TELEMETRY };
    } catch {
      return { ...DEFAULT_TELEMETRY };
    }
  });
  const [feedback, setFeedback] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(telemetryKey(ownerUid));
      setTelemetry(raw ? sanitizeTelemetry(JSON.parse(raw)) : { ...DEFAULT_TELEMETRY });
    } catch {
      setTelemetry({ ...DEFAULT_TELEMETRY });
    }
  }, [ownerUid]);

  const updateTelemetry = <K extends keyof TelemetryState>(key: K, val: string) => {
    setTelemetry((prev) => {
      const next = sanitizeTelemetry({ ...prev, [key]: val });
      try {
        window.localStorage.setItem(telemetryKey(ownerUid), JSON.stringify(next));
      } catch {
        // Ignore storage error
      }
      return next;
    });
  };

  const handleExport = () => {
    const json = exportStateJson(state, { telemetry });
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `vagrant-story-guide-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setFeedback({ kind: 'ok', text: 'Backup JSON exported (includes progress, notes & Riskbreaker telemetry).' });
  };

  const handleImportFile = async (file: File) => {
    if (file.size > MAX_IMPORT_BYTES) {
      setFeedback({ kind: 'err', text: 'Backup file exceeds the 512 KiB safety limit.' });
      return;
    }
    try {
      const text = await file.text();
      const res = parseImportJson(text);
      if (!res.ok || !res.state) {
        setFeedback({ kind: 'err', text: res.error ?? 'Failed to import JSON backup.' });
        return;
      }
      onImportState(res.state);
      if (res.extra && 'telemetry' in res.extra) {
        const cleanTel = sanitizeTelemetry(res.extra.telemetry);
        setTelemetry(cleanTel);
        try {
          window.localStorage.setItem(telemetryKey(ownerUid), JSON.stringify(cleanTel));
        } catch {
          // Ignore storage error
        }
      }
      setFeedback({ kind: 'ok', text: 'Backup imported and verified cleanly!' });
    } catch {
      setFeedback({ kind: 'err', text: 'Unable to read or parse the selected backup file.' });
    }
  };

  return (
    <div className="space-y-6">
      <section className="rounded-2xl vs-card p-5 space-y-4">
        <div>
          <h2 className="font-display text-xl font-bold text-[var(--ink-primary)]">
            Riskbreaker Run Telemetry (Cycle #, Score/Rank, Map Rooms & Chests)
          </h2>
          <p className="text-xs text-[var(--ink-secondary)]">
            Stored per account locally and included in JSON Backup Export/Import.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          {(
            [
              ['cycleNumber', 'Current NG+ Cycle', 'e.g. NG+ Cycle 2 (Rood Inverse)'],
              ['currentRankScore', 'Riskbreaker Rank & Score', 'e.g. Grand Paladin · 78M pts'],
              ['mapRooms', 'Current-Cycle Map Rooms', 'e.g. 359 / 361 (99% at Atrium)'],
              ['chestsOpened', 'Current-Cycle Chests', 'e.g. 52 / 52'],
            ] as const
          ).map(([field, label, placeholder]) => (
            <label key={field} className="block space-y-1">
              <span className="font-mono text-[11px] text-[var(--ink-muted)]">{label}</span>
              <input
                type="text"
                value={telemetry[field]}
                onChange={(e) => updateTelemetry(field, e.target.value)}
                placeholder={placeholder}
                className="w-full rounded-lg px-3 py-2 text-xs vs-input"
              />
            </label>
          ))}
        </div>
      </section>

      <section className="rounded-2xl vs-card p-5 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
            Synced Riskbreaker’s Notes & Weapon/Container Log
          </h2>
          <span className="text-[11px] font-mono text-[var(--ink-muted)]">
            {utf8ByteLength(state.notes).toLocaleString()} / {MAX_NOTES_UTF8_BYTES.toLocaleString()} bytes
          </span>
        </div>
        <textarea
          rows={7}
          value={state.notes}
          onChange={(e) => onSetNotes(e.target.value)}
          placeholder="Track your 6 Class weapons, Godhands Damascus crafting steps, remaining Keep Time Trial times, or weapon attack counts for Titles #22–#32…"
          aria-label="Personal Vagrant Story notes"
          className="w-full rounded-xl p-3.5 text-sm vs-input resize-y"
        />
      </section>

      <section className="rounded-2xl vs-card p-5 space-y-4">
        <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
          JSON Backup Portability & Cloud Sync
        </h2>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={handleExport} className="btn-primary min-h-9 rounded-lg px-4 py-2 text-xs font-semibold">
            Export JSON Backup
          </button>
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="btn-secondary min-h-9 rounded-lg px-4 py-2 text-xs font-semibold"
          >
            Import JSON Backup
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) void handleImportFile(file);
              e.target.value = '';
            }}
          />
          <button type="button" onClick={onOpenAuth} className="btn-secondary min-h-9 rounded-lg px-4 py-2 text-xs font-semibold">
            Open Cloud Sync
          </button>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="vs-btn-danger-soft min-h-9 rounded-lg px-4 py-2 text-xs font-semibold ml-auto"
            >
              Reset Progress
            </button>
          ) : (
            <div className="flex flex-wrap items-center gap-2 ml-auto">
              <span className="text-xs text-[var(--accent-crimson)] font-semibold">Confirm wipe?</span>
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setTelemetry({ ...DEFAULT_TELEMETRY });
                  try {
                    window.localStorage.removeItem(telemetryKey(ownerUid));
                  } catch {
                    // Ignore storage error
                  }
                  setConfirmReset(false);
                  setFeedback({ kind: 'ok', text: 'All Vagrant Story progress and local telemetry have been reset.' });
                }}
                className="vs-btn-danger-solid min-h-9 rounded-lg px-3 py-1.5 text-xs font-semibold"
              >
                Yes, Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="btn-secondary min-h-9 rounded-lg px-3 py-1.5 text-xs font-semibold"
              >
                Cancel
              </button>
            </div>
          )}
        </div>

        {feedback && (
          <p
            role="status"
            className={`text-xs font-medium ${
              feedback.kind === 'ok' ? 'text-[var(--accent-verdigris)]' : 'text-[var(--accent-crimson)]'
            }`}
          >
            {feedback.text}
          </p>
        )}
      </section>
    </div>
  );
}
