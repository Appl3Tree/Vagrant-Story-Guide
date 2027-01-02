import { useEffect, useMemo, useRef, useState } from 'react';
import type { NavTabId } from '../../types/guide';
import { formatSpoilerText } from '../../lib/spoilerText';
import {
  ensureForgeSearchDocsLoaded,
  getCachedForgeSearchDocs,
} from '../../lib/searchCatalogLoader';

export interface SearchDoc {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  tab: NavTabId;
  stopId?: string;
  keywords: string;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  docs: SearchDoc[];
  spoilerSafe: boolean;
  onNavigate: (tab: NavTabId, stopId?: string) => void;
}

export function CommandPalette({ open, onClose, docs, spoilerSafe, onNavigate }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [extraDocs, setExtraDocs] = useState<readonly SearchDoc[]>(() =>
    getCachedForgeSearchDocs(),
  );
  const [extraLoadErr, setExtraLoadErr] = useState(false);
  const [retryTick, setRetryTick] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const navigatedRef = useRef(false);

  useEffect(() => {
    if (!open) return;
    let alive = true;
    setExtraLoadErr(false);
    ensureForgeSearchDocsLoaded()
      .then((loaded) => {
        if (!alive) return;
        setExtraDocs(loaded);
      })
      .catch(() => {
        if (!alive) return;
        setExtraLoadErr(true);
      });
    return () => {
      alive = false;
    };
  }, [open, retryTick]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const allDocs = extraDocs.length > 0 ? [...docs, ...extraDocs] : docs;
    const visibleDocs = allDocs.map((d) => ({
      ...d,
      displayTitle: formatSpoilerText(d.title, spoilerSafe),
      displaySubtitle: formatSpoilerText(d.subtitle, spoilerSafe),
      searchable: formatSpoilerText(`${d.title} ${d.subtitle} ${d.category} ${d.keywords}`, spoilerSafe).toLowerCase(),
    }));
    if (!q) return visibleDocs.slice(0, 12);
    const terms = q.split(/\s+/).filter(Boolean);
    return visibleDocs.filter((d) => terms.every((t) => d.searchable.includes(t))).slice(0, 20);
  }, [docs, extraDocs, query, spoilerSafe]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open || !results[activeIndex]) return;
    document.getElementById(`vs-opt-${results[activeIndex].id}`)?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex, open, results]);

  useEffect(() => {
    if (!open) return;
    navigatedRef.current = false;
    const prevFocus = document.activeElement as HTMLElement | null;
    inputRef.current?.focus({ preventScroll: true });
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'input:not([disabled]), button:not([disabled])',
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
      if (navigatedRef.current) {
        document.getElementById('main-content')?.focus({ preventScroll: true });
      } else if (prevFocus && prevFocus.isConnected) {
        prevFocus.focus({ preventScroll: true });
      }
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-16 modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Global Riskbreaker's Grimoire search"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        className="w-full max-w-2xl max-h-[calc(100dvh-5rem)] flex flex-col rounded-2xl vs-card shadow-2xl overflow-hidden"
      >
        <div className="flex items-center gap-2 border-b border-[var(--border-subtle)] p-3">
          <input
            ref={inputRef}
            type="search"
            role="combobox"
            aria-label="Search Vagrant Story guide"
            aria-expanded={results.length > 0}
            aria-controls={results.length > 0 ? 'vs-search-listbox' : undefined}
            aria-activedescendant={results[activeIndex] ? `vs-opt-${results[activeIndex].id}` : undefined}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown') {
                e.preventDefault();
                setActiveIndex((i) => Math.min(i + 1, Math.max(0, results.length - 1)));
              } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                setActiveIndex((i) => Math.max(i - 1, 0));
              } else if (e.key === 'Enter' && results[activeIndex]) {
                e.preventDefault();
                const chosen = results[activeIndex];
                navigatedRef.current = true;
                onNavigate(chosen.tab, chosen.stopId);
                onClose();
              }
            }}
            placeholder="Search 361 Rooms, 52 Chests, Godhands, Damascus, Holy Win, RISK, 40 Break Arts, 32 Titles, RetroAchievements…"
            className="flex-1 rounded-lg px-3 py-2 text-sm vs-input"
          />
          <button type="button" onClick={onClose} className="btn-secondary min-h-9 rounded-lg px-3 py-2 text-xs font-mono">
            ESC
          </button>
        </div>

        {extraLoadErr && (
          <div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] px-3 py-1.5 text-[11px] text-[var(--ink-muted)]">
            <span>Some forge combination search entries did not load.</span>
            <button
              type="button"
              onClick={() => setRetryTick((n) => n + 1)}
              className="btn-secondary rounded px-2 py-0.5 text-[11px]"
            >
              Retry
            </button>
          </div>
        )}
        {results.length === 0 ? (
          <p className="p-6 text-center text-sm text-[var(--ink-muted)]" role="status">
            No matching Vagrant Story entries found.
          </p>
        ) : (
          <ul
            id="vs-search-listbox"
            role="listbox"
            aria-label="Matching Vagrant Story guide entries"
            className="overflow-y-auto divide-y divide-[var(--border-subtle)] p-2 space-y-1"
          >
            {results.map((doc, idx) => (
              <li
                key={doc.id}
                id={`vs-opt-${doc.id}`}
                role="option"
                aria-selected={idx === activeIndex}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => {
                  navigatedRef.current = true;
                  onNavigate(doc.tab, doc.stopId);
                  onClose();
                }}
                className={`cursor-pointer rounded-xl px-3 py-2.5 transition-all flex items-start justify-between gap-3 ${
                  idx === activeIndex ? 'bg-[var(--surface-elevated)]' : 'hover:bg-[var(--surface-elevated)]'
                }`}
              >
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[var(--ink-primary)] truncate">{doc.displayTitle}</p>
                  <p className="text-xs text-[var(--ink-secondary)] line-clamp-1">{doc.displaySubtitle}</p>
                </div>
                <span className="shrink-0 rounded-md px-2 py-0.5 text-[10px] font-mono font-semibold vs-badge-steel">
                  {doc.category}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
