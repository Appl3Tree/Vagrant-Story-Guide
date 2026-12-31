import { useEffect, useRef } from 'react';
import type { SyncConflict } from '../../types/guide';

interface SyncConflictModalProps {
  conflict: SyncConflict | null;
  labelForId: (id: string) => string;
  onResolve: (choice: 'local' | 'cloud' | 'merge') => Promise<void>;
}

export function SyncConflictModal({ conflict, labelForId, onResolve }: SyncConflictModalProps) {
  const mergeBtnRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!conflict) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    mergeBtnRef.current?.focus({ preventScroll: true });
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (!dialogRef.current.contains(document.activeElement)) {
          e.preventDefault();
          first.focus();
        } else if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      if (prevFocus && prevFocus.isConnected) prevFocus.focus({ preventScroll: true });
    };
  }, [conflict]);

  if (!conflict) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 modal-backdrop"
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="vs-conflict-title"
      aria-describedby="vs-conflict-desc"
    >
      <div
        ref={dialogRef}
        className="w-full max-w-xl max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-2xl vs-card p-6 shadow-2xl space-y-4"
      >
        <div>
          <h2 id="vs-conflict-title" className="font-display text-lg font-bold text-[var(--accent-brass)]">
            Cloud Sync Conflict Detected
          </h2>
          <p id="vs-conflict-desc" className="text-xs text-[var(--ink-secondary)] mt-1">
            This device and your cloud account both have different Vagrant Story progress or notes. Choose how to
            combine or keep them:
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="rounded-xl vs-callout-steel p-3 space-y-1.5">
            <p className="font-semibold text-[var(--accent-steel)]">
              Only on This Device ({conflict.onlyLocalIds.length})
            </p>
            <ul className="space-y-1 max-h-36 overflow-y-auto text-[var(--ink-secondary)]">
              {conflict.onlyLocalIds.slice(0, 12).map((id) => (
                <li key={id}>• {labelForId(id)}</li>
              ))}
              {conflict.onlyLocalIds.length > 12 && <li className="italic">+{conflict.onlyLocalIds.length - 12} more…</li>}
              {conflict.onlyLocalIds.length === 0 && <li className="italic">Notes differ only.</li>}
            </ul>
          </div>

          <div className="rounded-xl vs-callout-crimson p-3 space-y-1.5">
            <p className="font-semibold text-[var(--accent-crimson)]">
              Only in Cloud ({conflict.onlyCloudIds.length})
            </p>
            <ul className="space-y-1 max-h-36 overflow-y-auto text-[var(--ink-secondary)]">
              {conflict.onlyCloudIds.slice(0, 12).map((id) => (
                <li key={id}>• {labelForId(id)}</li>
              ))}
              {conflict.onlyCloudIds.length > 12 && <li className="italic">+{conflict.onlyCloudIds.length - 12} more…</li>}
              {conflict.onlyCloudIds.length === 0 && <li className="italic">Notes differ only.</li>}
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap justify-end gap-2 pt-2">
          <button type="button" onClick={() => void onResolve('local')} className="btn-secondary min-h-9 rounded-lg px-3.5 py-2 text-xs font-semibold">
            Keep Local
          </button>
          <button type="button" onClick={() => void onResolve('cloud')} className="btn-secondary min-h-9 rounded-lg px-3.5 py-2 text-xs font-semibold">
            Keep Cloud
          </button>
          <button ref={mergeBtnRef} type="button" onClick={() => void onResolve('merge')} className="btn-primary min-h-9 rounded-lg px-4 py-2 text-xs font-semibold">
            Merge Both (Recommended)
          </button>
        </div>
      </div>
    </div>
  );
}
