import { useEffect, useState } from 'react';
import type { SuperbossEntry } from '../../types/guide';
import { SpoilerText } from '../ui/SpoilerText';

interface BossesVersionsViewProps {
  spoilerSafe: boolean;
}

interface BossBundle {
  bosses: SuperbossEntry[];
  versions: { label: string; detail: string }[];
}

let cachedBossBundle: BossBundle | null = null;

export function BossesVersionsView({ spoilerSafe }: BossesVersionsViewProps) {
  const [data, setData] = useState<BossBundle | null>(cachedBossBundle);
  const [loadErr, setLoadErr] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (cachedBossBundle) {
      setData(cachedBossBundle);
      return;
    }
    let alive = true;
    setLoadErr(false);
    void import('../../data/encyclopediaData')
      .then((mod) => {
        cachedBossBundle = {
          bosses: mod.SUPERBOSSES_DATA,
          versions: mod.VERSIONS_AND_CONTAINER_NOTES,
        };
        if (!alive) return;
        setData(cachedBossBundle);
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
        <p className="text-[var(--accent-crimson)] font-semibold">Could not load the Superbosses and Versions guide.</p>
        <button type="button" onClick={() => setAttempt((n) => n + 1)} className="btn-primary min-h-9 rounded-lg px-4 py-2 text-xs font-semibold">
          Retry Load
        </button>
      </div>
    );
  }

  if (!data) {
    return (
      <div role="status" className="rounded-2xl vs-card p-8 text-center text-sm text-[var(--ink-muted)]">
        Loading Endgame Boss Guides & Regional Differences…
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <section className="rounded-2xl vs-card p-5 space-y-4">
        <div>
          <h2 className="font-display text-xl font-bold text-[var(--ink-primary)]">
            Endgame & Iron Maiden B2–B3 Superboss Guides
          </h2>
          <p className="text-xs text-[var(--ink-secondary)]">
            Exact HP/MP, enemy Classes, Sigils, Wyvern Queen’s 15-INT weakness, and Keep Time Trial drops.
          </p>
        </div>

        <div className="space-y-4 text-xs">
          {data.bosses.map((b) => (
            <article key={b.id} className="rounded-xl bg-[var(--surface-elevated)] p-4 space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-base font-bold text-[var(--ink-primary)]">
                  <SpoilerText text={b.name} spoilerSafe={spoilerSafe} />
                </h3>
                <span className="font-mono text-[11px] text-[var(--accent-brass)]">{b.location}</span>
              </div>
              <p className="font-mono text-[11px] text-[var(--accent-steel)]">{b.classAndDrops}</p>
              <p className="text-[var(--ink-primary)] leading-relaxed">
                <strong>Proven Strategy:</strong> <SpoilerText text={b.tactics} spoilerSafe={spoilerSafe} />
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="rounded-2xl vs-card p-5 space-y-3">
        <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
          NA vs. PAL vs. JP Differences & Memory Card Container Quirks
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          {data.versions.map((v) => (
            <div key={v.label} className="rounded-xl bg-[var(--surface-elevated)] p-3.5 space-y-1">
              <p className="font-semibold text-[var(--accent-crimson)]">{v.label}</p>
              <p className="text-[var(--ink-secondary)] leading-relaxed">{v.detail}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
