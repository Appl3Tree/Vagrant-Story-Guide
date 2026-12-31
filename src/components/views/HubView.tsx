import type { GuideMode, NavTabId, RegionMode } from '../../types/guide';
import { PHASE_META, REGION_META } from '../../data/guideMeta';
import { computeProgress, computeRiskGates } from '../../lib/progressAndGate';
import { LeaMondeLoopSchematic } from '../svg/LeaMondeLoopSchematic';

interface HubViewProps {
  checked: Record<string, boolean>;
  regionMode: RegionMode;
  guideMode: GuideMode;
  spoilerSafe: boolean;
  lastVisitedStopId?: string;
  onSetRegionMode: (m: RegionMode) => void;
  onSetGuideMode: (m: GuideMode) => void;
  onNavigateTab: (tab: NavTabId, stopId?: string) => void;
}

export function HubView({
  checked,
  regionMode,
  guideMode,
  spoilerSafe,
  lastVisitedStopId,
  onSetRegionMode,
  onSetGuideMode,
  onNavigateTab,
}: HubViewProps) {
  const progress = computeProgress(checked);
  const gates = computeRiskGates(checked);
  const reg = REGION_META[regionMode];

  return (
    <div className="space-y-6">
      <section className="rounded-2xl vs-hero p-5 sm:p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
              <span className="rounded-full px-2.5 py-0.5 font-semibold vs-badge-crimson">
                PS1 · IVALICE ALLIANCE · 2000
              </span>
              <span className="rounded-full px-2.5 py-0.5 font-semibold vs-badge-brass">
                361 ROOMS · 52 CHESTS · 32 TITLES
              </span>
              <span className="rounded-full px-2.5 py-0.5 font-semibold vs-badge-steel">
                RETROACHIEVEMENTS (200 / 1,290 PTS)
              </span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--ink-primary)] tracking-tight">
              Vagrant Story — 100% Riskbreaker’s Grimoire
            </h2>
            <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
              Complete North American, PAL, and Japanese 100% guide for Leá Monde: your first playthrough through New
              Game+, all 361 countable rooms and 52 chests, all 6 Workshops and Damascus forging, Iron Maiden B2–B3
              (low-HP Holy Win and Arturos drops), 40 Break Arts, 51 Spells, all 32 Titles, Grand Master Breaker (100M
              Score + Titles #01–#16), and RetroAchievements.
            </p>
          </div>

          <div className="shrink-0 rounded-2xl vs-card p-4 w-full sm:w-auto sm:min-w-[240px] space-y-2.5">
            <div className="flex items-baseline justify-between">
              <span className="text-xs font-mono uppercase text-[var(--ink-muted)]">Grimoire Completion</span>
              <span className="font-display text-2xl font-bold text-[var(--accent-brass)]">{progress.percent}%</span>
            </div>
            <progress
              className="vs-progress w-full h-2.5"
              value={progress.done}
              max={progress.total}
              aria-label="Overall Vagrant Story guide completion"
            />
            <p className="text-xs font-mono text-[var(--ink-secondary)]">
              {progress.done} / {progress.total} milestones tracked
            </p>
            <div className="flex gap-2 pt-1">
              <button
                type="button"
                onClick={() => onNavigateTab('walkthrough', lastVisitedStopId ?? 'wt-01-prologue-wine-cellar')}
                className="flex-1 btn-primary min-h-9 rounded-lg px-3 py-2 text-xs font-semibold"
              >
                {lastVisitedStopId ? 'Resume Leá Monde' : 'Start Prologue'}
              </button>
              <button
                type="button"
                onClick={() => onNavigateTab('titles-ra')}
                className="btn-secondary min-h-9 rounded-lg px-3 py-2 text-xs font-semibold"
              >
                32 Titles
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 border-t border-[var(--border-subtle)]">
          <div className="rounded-xl vs-card p-3.5 space-y-2">
            <p className="text-xs font-mono font-semibold uppercase text-[var(--accent-crimson)]">
              Game Version
            </p>
            <div className="flex flex-wrap gap-1.5">
              {(['na-ntsc', 'pal-jp'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  aria-pressed={regionMode === m}
                  onClick={() => onSetRegionMode(m)}
                  className={`min-h-9 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                    regionMode === m ? 'tab-pill-active' : 'btn-secondary'
                  }`}
                >
                  {REGION_META[m].shortLabel}
                </button>
              ))}
            </div>
            <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">{reg.summary}</p>
          </div>

          <div className="rounded-xl vs-card p-3.5 space-y-2">
            <p className="text-xs font-mono font-semibold uppercase text-[var(--accent-brass)]">
              Playstyle Focus
            </p>
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  ['completionist', 'Full 100% & New Game+'],
                  ['story', 'First Playthrough Story'],
                ] as const
              ).map(([mode, label]) => (
                <button
                  key={mode}
                  type="button"
                  aria-pressed={guideMode === mode}
                  onClick={() => onSetGuideMode(mode)}
                  className={`min-h-9 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                    guideMode === mode ? 'tab-pill-active' : 'btn-secondary'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
              {guideMode === 'completionist'
                ? 'Covers your first playthrough plus New Game+ Rood Inverse, Godhands Damascus forging, Iron Maiden B2–B3, 361 rooms, 52 chests, 32 Titles, and RetroAchievements.'
                : 'Focuses walkthrough stops on the 10 main-story zones from Bardorba’s Manor to the Great Cathedral Roof.'}
            </p>
          </div>
        </div>
      </section>

      <LeaMondeLoopSchematic
        spoilerSafe={spoilerSafe}
        checked={checked}
        onSelectStop={(stopId) => onNavigateTab('walkthrough', stopId)}
      />

      <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {(
          [
            ['walkthrough', 'Leá Monde Stops', 'walkthrough'],
            ['map', 'Map/Chest Traps', 'walkthrough'],
            ['workshop', '6 Workshops', 'workshops-gear'],
            ['gear', 'Ultimate Gear', 'workshops-gear'],
            ['combat', 'Arts & Spells', 'combat-magic'],
            ['title', 'Title Groups', 'titles-ra'],
          ] as const
        ).map(([cat, label, tab]) => {
          const stat = progress.byCategory[cat];
          return (
            <button
              key={cat}
              type="button"
              onClick={() => onNavigateTab(tab)}
              className="rounded-xl vs-card p-3.5 text-left hover:border-[var(--accent-brass)] transition-all space-y-1"
            >
              <p className="text-[11px] font-mono uppercase text-[var(--ink-muted)]">{label}</p>
              <p className="font-display text-lg font-bold text-[var(--ink-primary)]">
                {stat.done} <span className="text-xs font-mono text-[var(--ink-muted)]">/ {stat.total}</span>
              </p>
            </button>
          );
        })}
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-2xl vs-card p-5 space-y-3">
          <h3 className="font-display text-base font-bold text-[var(--ink-primary)]">
            Grand Master Breaker & NG+ Gates
          </h3>
          <ul className="space-y-2">
            {gates.map((gate) => (
              <li
                key={gate.id}
                className="flex items-center justify-between gap-3 rounded-xl bg-[var(--surface-elevated)] px-3.5 py-2.5 text-xs"
              >
                <span className="font-medium text-[var(--ink-primary)]">{gate.label}</span>
                <span
                  className={`shrink-0 rounded-md px-2 py-0.5 font-mono font-semibold ${
                    gate.cleared ? 'vs-badge-verdigris' : 'vs-badge-crimson'
                  }`}
                >
                  {gate.cleared ? 'CLEARED' : 'PENDING'}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl vs-card p-5 space-y-3">
          <h3 className="font-display text-base font-bold text-[var(--ink-primary)]">
            5 Stages of Leá Monde
          </h3>
          <ul className="space-y-2 text-xs">
            {PHASE_META.map((p) => (
              <li key={p.id} className="rounded-xl bg-[var(--surface-elevated)] p-3 space-y-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-semibold text-[var(--ink-primary)]">{p.label}</span>
                  {p.highlight && (
                    <span className="rounded px-1.5 py-0.5 text-[10px] font-mono font-semibold vs-badge-brass">
                      {p.highlight}
                    </span>
                  )}
                </div>
                <p className="text-[var(--ink-secondary)]">{p.scope}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
