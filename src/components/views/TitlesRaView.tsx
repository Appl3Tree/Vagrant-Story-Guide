import { useEffect, useState } from 'react';
import type { TitleEntry } from '../../types/guide';
import { SpoilerText } from '../ui/SpoilerText';
import { formatSpoilerText } from '../../lib/spoilerText';

interface TitlesRaViewProps {
  checked: Record<string, boolean>;
  spoilerSafe: boolean;
  onToggleItem: (id: string) => void;
}

interface TitlesBundle {
  titles: TitleEntry[];
  notes: { title: string; detail: string }[];
}

let cachedTitlesBundle: TitlesBundle | null = null;

export function TitlesRaView({ checked, spoilerSafe, onToggleItem }: TitlesRaViewProps) {
  const [data, setData] = useState<TitlesBundle | null>(cachedTitlesBundle);
  const [loadErr, setLoadErr] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (cachedTitlesBundle) {
      setData(cachedTitlesBundle);
      return;
    }
    let alive = true;
    setLoadErr(false);
    void import('../../data/titlesRaData')
      .then((mod) => {
        cachedTitlesBundle = { titles: mod.TITLES_DATA, notes: mod.RA_AND_GMB_NOTES };
        if (!alive) return;
        setData(cachedTitlesBundle);
      })
      .catch(() => {
        if (!alive) return;
        setLoadErr(true);
      });
    return () => {
      alive = false;
    };
  }, [attempt]);

  if (loadErr) {
    return (
      <div role="alert" className="rounded-2xl vs-card p-8 text-center space-y-3 text-sm">
        <p className="text-[var(--accent-crimson)] font-semibold">Could not load the 32 Titles and Achievements guide.</p>
        <button type="button" onClick={() => setAttempt((n) => n + 1)} className="btn-primary min-h-9 rounded-lg px-4 py-2 text-xs font-semibold">
          Retry Load
        </button>
      </div>
    );
  }

  if (!data) {
    return (
      <div role="status" className="rounded-2xl vs-card p-8 text-center text-sm text-[var(--ink-muted)]">
        Loading All 32 Titles, Grand Master Breaker & RetroAchievements…
      </div>
    );
  }

  const doneCount = data.titles.filter((t) => checked[t.id]).length;

  return (
    <div className="space-y-6">
      <section className="rounded-2xl vs-card p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-xl font-bold text-[var(--ink-primary)]">
              All 32 In-Game Titles, Grand Master Breaker & RetroAchievements
            </h2>
            <p className="text-xs text-[var(--ink-secondary)]">
              Tracked: {doneCount} / {data.titles.length} groups · Grand Master Breaker requires 100,000,000 Score + Titles #01–#16 only.
            </p>
          </div>
          <span className="rounded-full px-3 py-1 font-mono text-xs font-bold vs-badge-crimson">
            RetroAchievements · NA SLUS-01040 Only
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 text-xs">
          {data.notes.map((n) => (
            <div key={n.title} className="rounded-xl bg-[var(--surface-elevated)] p-3.5 space-y-1">
              <p className="font-semibold text-sm text-[var(--accent-brass)]">{n.title}</p>
              <p className="text-[var(--ink-secondary)] leading-relaxed">{n.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
        {data.titles.map((t) => {
          const done = Boolean(checked[t.id]);
          return (
            <article key={t.id} className="rounded-2xl vs-card p-4 flex items-start gap-3">
              <button
                type="button"
                role="checkbox"
                aria-checked={done}
                aria-label={`Mark Title ${t.number} ${formatSpoilerText(t.name, spoilerSafe)} earned`}
                onClick={() => onToggleItem(t.id)}
                className={`mt-0.5 h-9 w-9 shrink-0 rounded-lg border flex items-center justify-center font-mono text-xs font-bold ${
                  done
                    ? 'vs-badge-verdigris'
                    : 'bg-[var(--surface-elevated)] border-[var(--border-strong)] text-[var(--ink-secondary)]'
                }`}
              >
                {done ? '✓' : String(t.number).padStart(2, '0')}
              </button>
              <div className="space-y-1 min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-semibold text-sm text-[var(--ink-primary)]">
                    <SpoilerText text={t.name} spoilerSafe={spoilerSafe} />
                  </h3>
                  <span className="rounded px-2 py-0.5 font-mono text-[10px] font-bold vs-badge-steel">
                    {t.group}
                  </span>
                </div>
                <p className="text-[var(--ink-secondary)]">
                  <SpoilerText text={t.requirement} spoilerSafe={spoilerSafe} />
                </p>
                <p className="text-[11px] font-mono text-[var(--ink-muted)]">{t.codeNote}</p>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
