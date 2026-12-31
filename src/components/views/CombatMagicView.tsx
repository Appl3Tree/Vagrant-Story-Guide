import { useEffect, useState } from 'react';
import type { BreakArtSetEntry, RareGrimoireEntry } from '../../types/guide';
import { CombatRiskAndChainSchematic } from '../svg/CombatRiskAndChainSchematic';

interface CombatMagicViewProps {
  checked: Record<string, boolean>;
  onToggleItem: (id: string) => void;
}

interface CombatBundle {
  formulas: { title: string; detail: string }[];
  breakArts: BreakArtSetEntry[];
  grimoires: RareGrimoireEntry[];
}

let cachedCombatBundle: CombatBundle | null = null;

export function CombatMagicView({ checked, onToggleItem }: CombatMagicViewProps) {
  const [data, setData] = useState<CombatBundle | null>(cachedCombatBundle);
  const [loadErr, setLoadErr] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (cachedCombatBundle) {
      setData(cachedCombatBundle);
      return;
    }
    let alive = true;
    setLoadErr(false);
    void import('../../data/combatGrimoiresData')
      .then((mod) => {
        cachedCombatBundle = {
          formulas: mod.COMBAT_FORMULAS,
          breakArts: mod.BREAK_ARTS_DATA,
          grimoires: mod.RARE_GRIMOIRES_DATA,
        };
        if (!alive) return;
        setData(cachedCombatBundle);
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
        <p className="text-[var(--accent-crimson)] font-semibold">Failed to load Combat & Grimoires data chunk.</p>
        <button type="button" onClick={() => setAttempt((n) => n + 1)} className="btn-primary min-h-9 rounded-lg px-4 py-2 text-xs font-semibold">
          Retry Load
        </button>
      </div>
    );
  }

  if (!data) {
    return (
      <div role="status" className="rounded-2xl vs-card p-8 text-center text-sm text-[var(--ink-muted)]">
        Loading RISK Formulas, 40 Break Arts & 50+1 Magic Spells…
      </div>
    );
  }

  const baDone = data.breakArts.filter((b) => checked[b.id]).length;
  const grDone = data.grimoires.filter((g) => checked[g.id]).length;

  return (
    <div className="space-y-6">
      <CombatRiskAndChainSchematic />

      <section className="rounded-2xl vs-card p-5 space-y-3">
        <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
          Core Disc Combat Formulas (RISK · PP · 28 Battle Abilities · 6 Classes / 7 Affinities)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          {data.formulas.map((f) => (
            <div key={f.title} className="rounded-xl bg-[var(--surface-elevated)] p-3.5 space-y-1">
              <p className="font-semibold text-sm text-[var(--accent-crimson)]">{f.title}</p>
              <p className="text-[var(--ink-secondary)] leading-relaxed">{f.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl vs-card p-5 space-y-4">
        <div>
          <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
            All 40 Break Arts — 10 Weapon Sets ({baDone} / 10 Sets Mastered)
          </h2>
          <p className="text-xs text-[var(--ink-secondary)]">
            Axe & Mace share 1 set of 4; Bare Hands holds the 10th set. Required for Title #15 (Hands of Might)!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          {data.breakArts.map((b) => {
            const done = Boolean(checked[b.id]);
            return (
              <div key={b.id} className="rounded-xl bg-[var(--surface-elevated)] p-3.5 flex items-start gap-3">
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={done}
                  aria-label={`Mark ${b.weaponStyle} Break Arts mastered`}
                  onClick={() => onToggleItem(b.id)}
                  className={`mt-0.5 h-9 w-9 shrink-0 rounded-lg border flex items-center justify-center font-mono text-xs font-bold ${
                    done
                      ? 'vs-badge-verdigris'
                      : 'bg-[var(--surface-card)] border-[var(--border-strong)] text-[var(--ink-secondary)]'
                  }`}
                >
                  {done ? '✓' : '4'}
                </button>
                <div className="space-y-1 min-w-0 flex-1">
                  <p className="font-semibold text-sm text-[var(--ink-primary)]">{b.weaponStyle}</p>
                  <p className="font-mono text-[11px] text-[var(--accent-brass)]">{b.artsAndKills}</p>
                  <p className="text-[var(--ink-secondary)]">{b.tacticalNote}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="rounded-2xl vs-card p-5 space-y-4">
        <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
          50 Grimoire Spells + Automatic Teleportation ({grDone} / {data.grimoires.length} key groups)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          {data.grimoires.map((g) => {
            const done = Boolean(checked[g.id]);
            return (
              <div key={g.id} className="rounded-xl bg-[var(--surface-elevated)] p-3.5 flex items-start gap-3">
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={done}
                  aria-label={`Mark ${g.spellAndGrimoire} learned`}
                  onClick={() => onToggleItem(g.id)}
                  className={`mt-0.5 h-9 w-9 shrink-0 rounded-lg border flex items-center justify-center font-mono text-xs font-bold ${
                    done
                      ? 'vs-badge-verdigris'
                      : 'bg-[var(--surface-card)] border-[var(--border-strong)] text-[var(--ink-secondary)]'
                  }`}
                >
                  {done ? '✓' : '✦'}
                </button>
                <div className="space-y-1 min-w-0 flex-1">
                  <p className="font-semibold text-sm text-[var(--ink-primary)]">{g.spellAndGrimoire}</p>
                  <p className="font-mono text-[11px] text-[var(--accent-steel)]">{g.schoolAndMp}</p>
                  <p className="text-[var(--ink-secondary)]">{g.sourceAndRate}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
