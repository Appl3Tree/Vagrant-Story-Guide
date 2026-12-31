import { useEffect, useRef, useState } from 'react';
import type { User } from 'firebase/auth';
import type { SyncStatus } from '../../types/guide';
import {
  sendPasswordReset,
  signInWithEmail,
  signInWithGoogle,
  signOutCloud,
  signUpWithEmail,
} from '../../lib/firebase';

interface AuthSyncModalProps {
  open: boolean;
  onClose: () => void;
  user: User | null;
  syncStatus: SyncStatus;
  syncError: string | null;
  isFirebaseConfigured: boolean;
  onForceSync: () => Promise<void>;
}

function humanizeAuthError(err: unknown): string {
  const raw = err instanceof Error ? err.message : String(err);
  if (raw.includes('auth/popup-blocked')) return 'Popup was blocked — allow popups for this site and try again.';
  if (raw.includes('auth/popup-closed-by-user')) return 'Sign-in popup was closed before completing.';
  if (raw.includes('auth/weak-password')) return 'Password must be at least 8 characters.';
  if (raw.includes('auth/too-many-requests')) return 'Too many attempts — wait a moment before trying again.';
  if (raw.includes('auth/network-request-failed')) return 'Network error — check your connection and try again.';
  return 'Authentication failed — check your credentials and try again.';
}

export function AuthSyncModal({
  open,
  onClose,
  user,
  syncStatus,
  syncError,
  isFirebaseConfigured,
  onForceSync,
}: AuthSyncModalProps) {
  const [mode, setMode] = useState<'signin' | 'signup' | 'reset'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) {
      setPassword('');
      setError(null);
      setMessage(null);
      return;
    }
    const prevFocus = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus({ preventScroll: true });
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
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
  }, [open, onClose]);

  useEffect(() => {
    setPassword('');
  }, [user]);

  if (!open) return null;

  const handleGoogle = async () => {
    setBusy(true);
    setError(null);
    setMessage(null);
    try {
      await signInWithGoogle();
      onClose();
    } catch (err) {
      setError(humanizeAuthError(err));
      window.requestAnimationFrame(() => closeBtnRef.current?.focus({ preventScroll: true }));
    } finally {
      setBusy(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    setMessage(null);
    try {
      if (mode === 'signin') {
        await signInWithEmail(email, password);
        setPassword('');
        onClose();
      } else if (mode === 'signup') {
        await signUpWithEmail(email, password);
        setPassword('');
        onClose();
      } else {
        try {
          await sendPasswordReset(email);
        } catch (resetErr) {
          const msg = resetErr instanceof Error ? resetErr.message : String(resetErr);
          if (!msg.includes('auth/user-not-found')) throw resetErr;
        }
        setMessage('If an account exists for that email, a reset link has been sent.');
      }
    } catch (err) {
      setError(humanizeAuthError(err));
      window.requestAnimationFrame(() => closeBtnRef.current?.focus({ preventScroll: true }));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="vs-auth-modal-title"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        className="w-full max-w-md max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-2xl vs-card p-6 shadow-2xl space-y-4"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 id="vs-auth-modal-title" className="font-display text-lg font-bold text-[var(--ink-primary)]">
              Cloud Account & Sync
            </h2>
            <p className="text-xs text-[var(--ink-muted)] mt-0.5">
              Keeps your Vagrant Story checklist and notes synced across your devices.
            </p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            className="btn-secondary min-h-9 rounded-lg px-3 py-1.5 text-xs font-medium"
          >
            Close
          </button>
        </div>

        {!isFirebaseConfigured ? (
          <div className="rounded-xl vs-callout-brass p-4 text-xs space-y-2 text-[var(--ink-secondary)]">
            <p className="font-semibold text-[var(--accent-brass)]">Saved on This Device</p>
            <p>
              Cloud accounts are turned off here. Your Vagrant Story progress saves automatically on this device, and
              you can save or load a backup file anytime in the Riskbreaker’s Journal tab.
            </p>
          </div>
        ) : user ? (
          <div className="space-y-4">
            <div className="rounded-xl vs-callout-steel p-4 text-sm space-y-1">
              <p className="font-semibold text-[var(--ink-primary)]">{user.email ?? 'Signed-in account'}</p>
              <p className="text-xs text-[var(--ink-secondary)]">
                Sync Status:{' '}
                <span className="font-mono font-semibold uppercase">
                  {syncStatus === 'syncing'
                    ? 'Syncing…'
                    : syncStatus === 'synced'
                      ? 'Synced'
                      : syncStatus === 'conflict'
                        ? 'Needs Review'
                        : syncStatus === 'error'
                          ? 'Sync Issue'
                          : syncStatus === 'local-only'
                            ? 'Saved on Device'
                            : 'Ready'}
                </span>
              </p>
              {syncError && <p role="alert" className="text-xs text-[var(--accent-crimson)]">{syncError}</p>}
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                disabled={busy || syncStatus === 'syncing' || syncStatus === 'conflict'}
                onClick={() => void onForceSync()}
                className="btn-primary min-h-9 rounded-lg px-4 py-2 text-xs font-semibold disabled:opacity-50"
              >
                Sync Now
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={() => void signOutCloud()}
                className="btn-secondary min-h-9 rounded-lg px-4 py-2 text-xs font-semibold"
              >
                Sign Out
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <button
              type="button"
              disabled={busy}
              onClick={() => void handleGoogle()}
              className="w-full btn-primary min-h-10 rounded-xl px-4 py-2.5 text-sm font-semibold"
            >
              Continue with Google
            </button>

            <div className="flex items-center gap-2 text-xs text-[var(--ink-muted)]">
              <span className="h-px flex-1 bg-[var(--border-subtle)]" />
              <span>or email / password</span>
              <span className="h-px flex-1 bg-[var(--border-subtle)]" />
            </div>

            <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-[var(--surface-elevated)] p-1 text-xs">
              {(['signin', 'signup', 'reset'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  aria-pressed={mode === m}
                  onClick={() => {
                    setMode(m);
                    setError(null);
                    setMessage(null);
                  }}
                  className={`min-h-8 rounded-lg py-1.5 font-semibold transition-all ${
                    mode === m ? 'tab-pill-active' : 'text-[var(--ink-secondary)]'
                  }`}
                >
                  {m === 'signin' ? 'Sign In' : m === 'signup' ? 'Create' : 'Reset'}
                </button>
              ))}
            </div>

            <form onSubmit={(e) => void handleSubmit(e)} className="space-y-3">
              <div>
                <label htmlFor="vs-auth-email" className="block text-xs font-medium text-[var(--ink-secondary)] mb-1">
                  Email Address
                </label>
                <input
                  id="vs-auth-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="username"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-lg px-3 py-2 text-sm vs-input"
                  placeholder="ashley@valendia.example"
                />
              </div>

              {mode !== 'reset' && (
                <div>
                  <label htmlFor="vs-auth-password" className="block text-xs font-medium text-[var(--ink-secondary)] mb-1">
                    Password
                  </label>
                  <input
                    id="vs-auth-password"
                    name="password"
                    type="password"
                    required
                    minLength={mode === 'signup' ? 8 : 6}
                    autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-lg px-3 py-2 text-sm vs-input"
                    placeholder="••••••••"
                  />
                </div>
              )}

              {error && <p role="alert" className="text-xs font-medium text-[var(--accent-crimson)]">{error}</p>}
              {message && <p role="status" className="text-xs font-medium text-[var(--accent-verdigris)]">{message}</p>}

              <button
                type="submit"
                disabled={busy}
                className="w-full btn-secondary min-h-10 rounded-xl px-4 py-2 text-sm font-semibold"
              >
                {busy
                  ? 'Working…'
                  : mode === 'signin'
                    ? 'Sign In'
                    : mode === 'signup'
                      ? 'Create Account'
                      : 'Send Reset Email'}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
