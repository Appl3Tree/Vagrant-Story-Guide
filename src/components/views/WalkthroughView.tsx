import { useEffect, useState } from 'react';
import type { GuideMode, PhaseId, StopPickup } from '../../types/guide';
import { PHASE_META } from '../../data/guideMeta';
import { TRICKY_MAP_ROOMS, WALKTHROUGH_STOPS } from '../../data/walkthroughData';
import { SpoilerText } from '../ui/SpoilerText';

const PICKUP_CATEGORY_LABELS: Record<StopPickup['category'], string> = {
  workshop: 'Workshops',
  key: 'Keys',
  sigil: 'Sigils',
  grimoire: 'Spells',
  gear: 'Gear',
  boss: 'Rewards',
};

function pickupsHeading(pickups: StopPickup[]): string {
  const seen: string[] = [];
  for (const pk of pickups) {
    const label = PICKUP_CATEGORY_LABELS[pk.category];
    if (!seen.includes(label)) seen.push(label);
  }
  if (seen.length === 0) return 'Important Pickups';
  if (seen.length === 1) return `Important ${seen[0]}`;
  return `Important ${seen.slice(0, -1).join(', ')} & ${seen[seen.length - 1]}`;
}

interface WalkthroughViewProps {
  checked: Record<string, boolean>;
  guideMode: GuideMode;
  spoilerSafe: boolean;
  phaseFilter: PhaseId | 'all';
  showOnlyMissablesAndNGPlus: boolean;
  focusTarget?: { id: string; seq: number };
  lastVisitedStopId?: string;
  onSetPhaseFilter: (f: PhaseId | 'all') => void;
  onSetShowOnlyMissablesAndNGPlus: (v: boolean) => void;
  onToggleItem: (id: string) => void;
  onVisitStop: (stopId: string) => void;
}

export function WalkthroughView({
  checked,
  guideMode,
  spoilerSafe,
  phaseFilter,
  showOnlyMissablesAndNGPlus,
  focusTarget,
  lastVisitedStopId,
  onSetPhaseFilter,
  onSetShowOnlyMissablesAndNGPlus,
  onToggleItem,
  onVisitStop,
}: WalkthroughViewProps) {
  const [showTrickyRooms, setShowTrickyRooms] = useState(true);

  useEffect(() => {
    if (!focusTarget) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches);
    const behavior: ScrollBehavior = prefersReduced ? 'auto' : 'smooth';
    if (focusTarget.id.startsWith('rm-')) {
      setShowTrickyRooms(true);
      window.requestAnimationFrame(() => {
        const el = document.getElementById(`room-${focusTarget.id}`);
        el?.scrollIntoView({ behavior, block: 'start' });
        el?.focus({ preventScroll: true });
      });
      return;
    }
    const el = document.getElementById(`stop-${focusTarget.id}`);
    el?.scrollIntoView({ behavior, block: 'start' });
    el?.focus({ preventScroll: true });
  }, [focusTarget]);

  const visibleStops = WALKTHROUGH_STOPS.filter((stop) => {
    if (focusTarget && stop.id === focusTarget.id) return true;
    if (phaseFilter !== 'all' && stop.phaseId !== phaseFilter) return false;
    if (guideMode === 'story' && !stop.storyModeEssential) return false;
    if (showOnlyMissablesAndNGPlus && !stop.warningNote && stop.phaseId !== 'ngplus-rood' && stop.phaseId !== 'iron-maiden') {
      return false;
    }
    return true;
  });

  const roomsDone = TRICKY_MAP_ROOMS.filter((r) => checked[r.id]).length;

  return (
    <div className="space-y-6">
      <section className="rounded-2xl vs-card p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-xl font-bold text-[var(--ink-primary)]">
              Leá Monde Step-by-Step Walkthrough (First Playthrough & New Game+)
            </h2>
            <p className="text-xs text-[var(--ink-secondary)]">
              For 100% completion in a single New Game+ run, visit all 361 countable rooms (The Atrium shows 99% at
              359/361 before the roof) and open all 52 chests.
            </p>
          </div>
          <label className="inline-flex items-center gap-2 min-h-8 py-1 px-2 rounded-lg text-xs font-medium text-[var(--ink-secondary)] cursor-pointer hover:bg-[var(--surface-elevated)]">
            <input
              type="checkbox"
              checked={showOnlyMissablesAndNGPlus}
              onChange={(e) => onSetShowOnlyMissablesAndNGPlus(e.target.checked)}
              className="h-4 w-4 rounded"
            />
            <span>Warnings & NG+ Stops Only</span>
          </label>
        </div>

        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            aria-pressed={phaseFilter === 'all'}
            onClick={() => onSetPhaseFilter('all')}
            className={`min-h-9 rounded-lg px-3 py-1.5 text-xs font-semibold ${
              phaseFilter === 'all' ? 'tab-pill-active' : 'btn-secondary'
            }`}
          >
            All Stops ({WALKTHROUGH_STOPS.length})
          </button>
          {PHASE_META.map((p) => (
            <button
              key={p.id}
              type="button"
              aria-pressed={phaseFilter === p.id}
              onClick={() => onSetPhaseFilter(p.id)}
              className={`min-h-9 rounded-lg px-3 py-1.5 text-xs font-semibold ${
                phaseFilter === p.id ? 'tab-pill-active' : 'btn-secondary'
              }`}
            >
              {p.shortLabel}
            </button>
          ))}
        </div>
      </section>

      <div className="space-y-4">
        {visibleStops.map((stop) => {
          const isDone = Boolean(checked[stop.id]);
          const headingText = spoilerSafe ? stop.title : (stop.spoilerTitle ?? stop.title);
          return (
            <article
              key={stop.id}
              id={`stop-${stop.id}`}
              tabIndex={-1}
              className={`scroll-mt-40 sm:scroll-mt-28 rounded-2xl vs-card p-5 space-y-4 transition-all outline-none ${
                isDone ? 'border-[var(--accent-verdigris-border)]' : ''
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={isDone}
                    aria-label={`Mark Stop ${stop.order} complete`}
                    onClick={() => {
                      onToggleItem(stop.id);
                      onVisitStop(stop.id);
                    }}
                    className={`mt-0.5 h-9 w-9 shrink-0 rounded-lg border flex items-center justify-center font-mono text-xs font-bold transition-all ${
                      isDone
                        ? 'vs-badge-verdigris'
                        : 'bg-[var(--surface-elevated)] border-[var(--border-strong)] text-[var(--ink-secondary)]'
                    }`}
                  >
                    {isDone ? '✓' : stop.order}
                  </button>
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
                      <span className="rounded px-2 py-0.5 font-semibold vs-badge-crimson">{stop.phaseLabel}</span>
                      <span className="rounded px-2 py-0.5 vs-badge-steel">{stop.zoneBadge}</span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-[var(--ink-primary)]">
                      <SpoilerText text={headingText} spoilerSafe={spoilerSafe} />
                    </h3>
                  </div>
                </div>
                <button
                  type="button"
                  aria-pressed={lastVisitedStopId === stop.id}
                  onClick={() => onVisitStop(stop.id)}
                  className={`min-h-8 rounded-lg px-2.5 py-1 text-[11px] font-mono shrink-0 ${
                    lastVisitedStopId === stop.id ? 'vs-badge-brass font-bold' : 'btn-ghost'
                  }`}
                >
                  {lastVisitedStopId === stop.id ? 'Bookmarked' : 'Bookmark'}
                </button>
              </div>

              {stop.warningNote && (
                <div className="rounded-xl vs-callout-crimson p-3.5 text-xs leading-relaxed text-[var(--ink-primary)]">
                  <span className="font-mono font-bold uppercase text-[var(--accent-crimson)] mr-1.5">
                    IMPORTANT NOTE:
                  </span>
                  <SpoilerText text={stop.warningNote} spoilerSafe={spoilerSafe} />
                </div>
              )}

              {stop.newMechanics && stop.newMechanics.length > 0 && (
                <div className="rounded-xl vs-callout-steel p-3.5 space-y-2 text-xs leading-relaxed">
                  <p className="font-mono font-bold uppercase text-[var(--accent-steel)]">
                    New Systems Explained Here
                  </p>
                  <ul className="space-y-1.5 text-[var(--ink-primary)]">
                    {stop.newMechanics.map((mech) => (
                      <li key={mech.name}>
                        <strong>{mech.name}:</strong>{' '}
                        <span className="text-[var(--ink-secondary)]">{mech.explanation}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                <SpoilerText text={stop.summary} spoilerSafe={spoilerSafe} />
              </p>

              <ol className="list-decimal list-inside space-y-1.5 text-xs sm:text-sm text-[var(--ink-secondary)]">
                {stop.steps.map((step, i) => (
                  <li key={i} className="leading-relaxed">
                    <SpoilerText text={step} spoilerSafe={spoilerSafe} />
                  </li>
                ))}
              </ol>

              {stop.roomRoute && stop.roomRoute.length > 0 && (
                <details className="rounded-xl bg-[var(--surface-elevated)] border border-[var(--border-subtle)] p-3.5 text-xs">
                  <summary className="cursor-pointer select-none font-mono font-semibold uppercase tracking-wide text-[var(--accent-steel)]">
                    Room-by-Room Directions ({stop.roomRoute.length} parts)
                  </summary>
                  <ol className="mt-3 list-decimal list-inside space-y-1.5 text-[var(--ink-secondary)] leading-relaxed">
                    {stop.roomRoute.map((segment, idx) => (
                      <li key={idx}>
                        <SpoilerText text={segment} spoilerSafe={spoilerSafe} />
                      </li>
                    ))}
                  </ol>
                </details>
              )}

              {stop.puzzles && stop.puzzles.length > 0 && (
                <details className="rounded-xl bg-[var(--surface-elevated)] border border-[var(--border-subtle)] p-3.5 text-xs">
                  <summary className="cursor-pointer select-none font-mono font-semibold uppercase tracking-wide text-[var(--accent-brass)]">
                    Room Puzzle Solutions ({stop.puzzles.length})
                  </summary>
                  <div className="mt-3 space-y-2.5">
                    {stop.puzzles.map((pz, idx) => (
                      <div key={idx} className="space-y-0.5">
                        <p className="font-semibold text-[var(--ink-primary)]">
                          <SpoilerText text={pz.room} spoilerSafe={spoilerSafe} />
                        </p>
                        <p className="text-[var(--ink-secondary)] leading-relaxed">
                          <SpoilerText text={pz.solution} spoilerSafe={spoilerSafe} />
                        </p>
                      </div>
                    ))}
                  </div>
                </details>
              )}

              {stop.chests && stop.chests.length > 0 && (
                <details className="rounded-xl bg-[var(--surface-elevated)] border border-[var(--border-subtle)] p-3.5 text-xs">
                  <summary className="cursor-pointer select-none font-mono font-semibold uppercase tracking-wide text-[var(--accent-verdigris)]">
                    Treasure Chests in This Stop ({stop.chests.length})
                  </summary>
                  <ul className="mt-3 space-y-2">
                    {stop.chests.map((ch, idx) => (
                      <li key={idx} className="flex flex-col gap-0.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-semibold text-[var(--ink-primary)]">
                            • <SpoilerText text={ch.room} spoilerSafe={spoilerSafe} />
                          </span>
                          {ch.lock && ch.lock !== 'Unlocked' && (
                            <span className="rounded px-1.5 py-0.5 text-[10px] font-mono vs-badge-steel">
                              {ch.lock}
                            </span>
                          )}
                        </div>
                        <p className="text-[var(--ink-secondary)] pl-3 leading-relaxed">
                          <SpoilerText text={ch.contents} spoilerSafe={spoilerSafe} />
                        </p>
                      </li>
                    ))}
                  </ul>
                </details>
              )}

              {stop.pickups.length > 0 && (
                <div className="rounded-xl bg-[var(--surface-elevated)] p-3.5 space-y-2">
                  <p className="text-[11px] font-mono font-semibold uppercase text-[var(--accent-brass)]">
                    {pickupsHeading(stop.pickups)}
                  </p>
                  <ul className="space-y-1.5 text-xs">
                    {stop.pickups.map((pk) => (
                      <li key={pk.id} className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="font-medium text-[var(--ink-primary)]">
                          • <SpoilerText text={pk.name} spoilerSafe={spoilerSafe} />
                        </span>
                        <span className="text-[11px] font-mono text-[var(--ink-muted)]">
                          <SpoilerText text={pk.location} spoilerSafe={spoilerSafe} />
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {stop.boss && (
                <div className="rounded-xl vs-callout-brass p-3.5 space-y-2 text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-display text-sm font-bold text-[var(--ink-primary)]">
                      Boss Guide: <SpoilerText text={stop.boss.name} spoilerSafe={spoilerSafe} />
                    </p>
                    <span className="font-mono text-[11px] text-[var(--accent-brass)]">{stop.boss.zoneAndClass}</span>
                  </div>
                  <p className="text-[var(--ink-secondary)]">
                    <strong>Watch Out For:</strong> <SpoilerText text={stop.boss.threats} spoilerSafe={spoilerSafe} />
                  </p>
                  <ul className="list-disc list-inside space-y-1 text-[var(--ink-secondary)]">
                    {stop.boss.strategy.map((line, idx) => (
                      <li key={idx}>
                        <SpoilerText text={line} spoilerSafe={spoilerSafe} />
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {stop.bosses && stop.bosses.length > 0 && (
                <details className="rounded-xl vs-callout-brass p-3.5 text-xs">
                  <summary className="cursor-pointer select-none font-display text-sm font-bold text-[var(--ink-primary)]">
                    Boss & Mini-Boss Guides ({stop.bosses.length})
                  </summary>
                  <div className="mt-3 space-y-3">
                    {stop.bosses.map((b, bIdx) => (
                      <div key={bIdx} className="rounded-lg bg-[var(--surface-card)]/70 p-3 space-y-1.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <p className="font-display text-sm font-bold text-[var(--ink-primary)]">
                            <SpoilerText text={b.name} spoilerSafe={spoilerSafe} />
                          </p>
                          <span className="font-mono text-[11px] text-[var(--accent-brass)]">{b.zoneAndClass}</span>
                        </div>
                        <p className="text-[var(--ink-secondary)]">
                          <strong>Threats:</strong> <SpoilerText text={b.threats} spoilerSafe={spoilerSafe} />
                        </p>
                        <ul className="list-disc list-inside space-y-1 text-[var(--ink-secondary)]">
                          {b.strategy.map((line, idx) => (
                            <li key={idx}>
                              <SpoilerText text={line} spoilerSafe={spoilerSafe} />
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </details>
              )}
            </article>
          );
        })}
      </div>

      <section className="rounded-2xl vs-card p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-lg font-bold text-[var(--ink-primary)]">
              Easy-to-Miss Map Rooms (361) & Chests (52) Checklist ({roomsDone} / {TRICKY_MAP_ROOMS.length})
            </h3>
            <p className="text-xs text-[var(--ink-secondary)]">
              Stuck at 98%–99% Map or 51/52 Chests? Check these 7 commonly missed spots first!
            </p>
          </div>
          <button
            type="button"
            aria-expanded={showTrickyRooms}
            aria-controls="vs-rooms-grid"
            onClick={() => setShowTrickyRooms((v) => !v)}
            className="btn-secondary min-h-9 rounded-lg px-3 py-1.5 text-xs font-semibold"
          >
            {showTrickyRooms ? 'Collapse Map Traps' : 'Expand Map Traps'}
          </button>
        </div>

        {showTrickyRooms && (
          <div id="vs-rooms-grid" className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {TRICKY_MAP_ROOMS.map((rm) => {
              const done = Boolean(checked[rm.id]);
              return (
                <div
                  key={rm.id}
                  id={`room-${rm.id}`}
                  tabIndex={-1}
                  className="scroll-mt-40 sm:scroll-mt-28 rounded-xl bg-[var(--surface-elevated)] p-3.5 flex items-start gap-3 text-xs outline-none"
                >
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={done}
                    aria-label={`Mark ${rm.zone} checked`}
                    onClick={() => onToggleItem(rm.id)}
                    className={`mt-0.5 h-9 w-9 shrink-0 rounded-lg border flex items-center justify-center font-mono text-xs font-bold ${
                      done
                        ? 'vs-badge-verdigris'
                        : 'bg-[var(--surface-card)] border-[var(--border-strong)] text-[var(--ink-secondary)]'
                    }`}
                  >
                    {done ? '✓' : '★'}
                  </button>
                  <div className="space-y-1 min-w-0">
                    <p className="font-semibold text-sm text-[var(--ink-primary)]">{rm.zone}</p>
                    <p className="text-[11px] font-mono text-[var(--accent-steel)]">{rm.roomOrCondition}</p>
                    <p className="text-[var(--ink-secondary)] leading-relaxed">{rm.whyMissed}</p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
