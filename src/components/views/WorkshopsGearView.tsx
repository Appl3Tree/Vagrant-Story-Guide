import { useEffect, useState } from 'react';
import type { ComponentType } from 'react';
import type { UltimateGearEntry, WorkshopEntry } from '../../types/guide';
import { WorkshopAndDamascusSchematic } from '../svg/WorkshopAndDamascusSchematic';
import { SpoilerText } from '../ui/SpoilerText';
import { formatSpoilerText } from '../../lib/spoilerText';

type ForgeDeepPanelComp = ComponentType<{
  spoilerSafe: boolean;
  focusTarget?: { id: string; seq: number };
  layoutReady?: boolean;
}>;

let cachedDeepPanel: ForgeDeepPanelComp | null = null;

interface WorkshopsGearViewProps {
  checked: Record<string, boolean>;
  spoilerSafe: boolean;
  focusTarget?: { id: string; seq: number };
  onToggleItem: (id: string) => void;
}

interface WorkshopBundle {
  workshops: WorkshopEntry[];
  recipes: { category: string; details: string }[];
  gear: UltimateGearEntry[];
}

let cachedWorkshopBundle: WorkshopBundle | null = null;

export function WorkshopsGearView({
  checked,
  spoilerSafe,
  focusTarget,
  onToggleItem,
}: WorkshopsGearViewProps) {
  const [data, setData] = useState<WorkshopBundle | null>(cachedWorkshopBundle);
  const [loadErr, setLoadErr] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [DeepPanel, setDeepPanel] = useState<ForgeDeepPanelComp | null>(() => cachedDeepPanel);
  const [deepErr, setDeepErr] = useState(false);
  const [deepAttempt, setDeepAttempt] = useState(0);

  useEffect(() => {
    if (cachedDeepPanel) {
      setDeepPanel(() => cachedDeepPanel);
      return;
    }
    let alive = true;
    setDeepErr(false);
    void import('./ForgeCombinationDeepPanel')
      .then((mod) => {
        cachedDeepPanel = mod.ForgeCombinationDeepPanel;
        if (!alive) return;
        setDeepPanel(() => mod.ForgeCombinationDeepPanel);
      })
      .catch(() => {
        if (!alive) return;
        setDeepErr(true);
      });
    return () => {
      alive = false;
    };
  }, [deepAttempt]);

  useEffect(() => {
    if (cachedWorkshopBundle) {
      setData(cachedWorkshopBundle);
      return;
    }
    let alive = true;
    setLoadErr(false);
    void import('../../data/workshopsGearData')
      .then((mod) => {
        cachedWorkshopBundle = {
          workshops: mod.WORKSHOPS_DATA,
          recipes: mod.DAMASCUS_RECIPES_SUMMARY,
          gear: mod.ULTIMATE_GEAR_DATA,
        };
        if (!alive) return;
        setData(cachedWorkshopBundle);
      })
      .catch(() => {
        if (!alive) return;
        setLoadErr(true);
      });
    return () => {
      alive = false;
    };
  }, [attempt]);

  const wsDone = data ? data.workshops.filter((w) => checked[w.id]).length : 0;
  const gearDone = data ? data.gear.filter((g) => checked[g.id]).length : 0;

  return (
    <div className="space-y-6">
      <WorkshopAndDamascusSchematic />

      {loadErr ? (
        <div role="alert" className="rounded-2xl vs-card p-8 text-center space-y-3 text-sm">
          <p className="text-[var(--accent-crimson)] font-semibold">Could not load the Workshops and crafting guide.</p>
          <button type="button" onClick={() => setAttempt((n) => n + 1)} className="btn-primary min-h-9 rounded-lg px-4 py-2 text-xs font-semibold">
            Retry Load
          </button>
        </div>
      ) : !data ? (
        <div role="status" className="rounded-2xl vs-card p-8 text-center text-sm text-[var(--ink-muted)]">
          Loading 6 Workshops, Damascus Recipes &amp; Ultimate Gear…
        </div>
      ) : (
        <>
      <section className="rounded-2xl vs-card p-5 space-y-4">
        <div>
          <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
            All 6 Workshops of Leá Monde ({wsDone} / 6)
          </h2>
          <p className="text-xs text-[var(--ink-secondary)]">
            Assemble, Repair &amp; Combine work ONLY inside workshops; Attach Gems, Disassemble &amp; Rename work anywhere. Material tags below: [W] Wood · [L] Leather · [B] Bronze · [I] Iron · [H] Hagane · [S] Silver · [D] Damascus · [0]–[3] Gem Slots.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          {data.workshops.map((w) => {
            const done = Boolean(checked[w.id]);
            return (
              <div key={w.id} className="rounded-xl bg-[var(--surface-elevated)] p-3.5 flex items-start gap-3">
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={done}
                  aria-label={`Mark ${w.name} unlocked`}
                  onClick={() => onToggleItem(w.id)}
                  className={`mt-0.5 h-9 w-9 shrink-0 rounded-lg border flex items-center justify-center font-mono text-xs font-bold ${
                    done
                      ? 'vs-badge-verdigris'
                      : 'bg-[var(--surface-card)] border-[var(--border-strong)] text-[var(--ink-secondary)]'
                  }`}
                >
                  {done ? '✓' : '⚒'}
                </button>
                <div className="space-y-1 min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-semibold text-sm text-[var(--ink-primary)]">{w.name}</p>
                    <span className="rounded px-2 py-0.5 text-[10px] font-mono font-semibold vs-badge-brass">
                      {w.location}
                    </span>
                  </div>
                  <p className="font-mono text-[11px] text-[var(--accent-steel)]">{w.materials}</p>
                  <p className="text-[var(--ink-secondary)] leading-relaxed">{w.accessAndRole}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="rounded-2xl vs-card p-5 space-y-3">
        <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
          Damascus Forging Recipes & Gem Facts
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          {data.recipes.map((r) => (
            <div key={r.category} className="rounded-xl bg-[var(--surface-elevated)] p-3.5 space-y-1">
              <p className="font-semibold text-sm text-[var(--accent-brass)]">{r.category}</p>
              <p className="text-[var(--ink-secondary)] leading-relaxed">{r.details}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl vs-card p-5 space-y-4">
        <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
          Endgame Ultimate Equipment & Low-HP Drops ({gearDone} / {data.gear.length})
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          {data.gear.map((g) => {
            const done = Boolean(checked[g.id]);
            return (
              <div key={g.id} className="rounded-xl bg-[var(--surface-elevated)] p-3.5 flex items-start gap-3">
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={done}
                  aria-label={`Mark ${formatSpoilerText(g.name, spoilerSafe)} obtained`}
                  onClick={() => onToggleItem(g.id)}
                  className={`mt-0.5 h-9 w-9 shrink-0 rounded-lg border flex items-center justify-center font-mono text-xs font-bold ${
                    done
                      ? 'vs-badge-verdigris'
                      : 'bg-[var(--surface-card)] border-[var(--border-strong)] text-[var(--ink-secondary)]'
                  }`}
                >
                  {done ? '✓' : '★'}
                </button>
                <div className="space-y-1 min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-semibold text-sm text-[var(--ink-primary)]">{g.name}</p>
                    <span className="rounded px-2 py-0.5 text-[10px] font-mono vs-badge-crimson">{g.category}</span>
                  </div>
                  <p className="font-mono text-[11px] text-[var(--accent-steel)]">
                    <SpoilerText text={g.dropOrRecipe} spoilerSafe={spoilerSafe} />
                  </p>
                  <p className="text-[var(--ink-secondary)] leading-relaxed">{g.statsAndMeta}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

        </>
      )}

      {deepErr ? (
        <div role="alert" className="rounded-2xl vs-card p-6 text-center space-y-3 text-xs">
          <p className="text-[var(--accent-crimson)] font-semibold">
            Could not load the Combination Charts and Iron Maiden reference.
          </p>
          <button
            type="button"
            onClick={() => setDeepAttempt((n) => n + 1)}
            className="btn-primary min-h-9 rounded-lg px-4 py-2 text-xs font-semibold"
          >
            Retry Load
          </button>
        </div>
      ) : !DeepPanel ? (
        <div role="status" className="rounded-2xl vs-card p-8 text-center text-xs text-[var(--ink-muted)]">
          Loading Interactive Damascus &amp; Hagane Combination Charts &amp; Iron Maiden B1–B3 Navigator…
        </div>
      ) : (
        <DeepPanel
          spoilerSafe={spoilerSafe}
          focusTarget={focusTarget}
          layoutReady={Boolean(data) || loadErr}
        />
      )}
    </div>
  );
}
